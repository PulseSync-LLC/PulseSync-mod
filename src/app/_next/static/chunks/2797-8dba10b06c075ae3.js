(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2797],
    {
        // for PulseSync: BEGIN shared text for remote playback and listening rooms
        9958930: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => ControlStatus, L: () => useRoomLabel });
            const jsx = a(88800), react = a(53548);
            const deviceTypeMap = {
                UNSPECIFIED: 'Неизвестного устройства', WEB: 'Сайта', ANDROID: 'Android приложения', IOS: 'IOS приложения',
                SMART_SPEAKER: 'Умной колонки', WEB_TV: 'ТВ', ANDROID_TV: 'Android ТВ', APPLE_TV: 'Apple ТВ',
                ANDROID_WEAR: 'Android часов', WEB_DESKTOP: 'ПК приложения',
            };
            const getRoomLabel = () => window.pulseSyncListeningRole === 'host'
                ? 'Совместное прослушивание · Вы ведущий'
                : window.pulseSyncListeningRole === 'listener' ? 'Совместное прослушивание · Управляет ведущий' : null;
            const getStatusLabel = () => getRoomLabel() ?? (window.isRemoteDeviceConnected
                ? `Управление с ${deviceTypeMap[window.remoteDevice?.info?.type] ?? ''}: ${window.remoteDevice?.info?.title ?? ''}`
                : null);
            const subscribe = (listener) => {
                const connected = () => listener(), disconnected = () => listener();
                window.addEventListener('pulsesync:listening-role-change', listener);
                (window.onRemoteDeviceConnected ??= []).push(connected);
                (window.onRemoteDeviceDisconnected ??= []).push(disconnected);
                return () => {
                    window.removeEventListener('pulsesync:listening-role-change', listener);
                    window.onRemoteDeviceConnected = window.onRemoteDeviceConnected.filter(value => value !== connected);
                    window.onRemoteDeviceDisconnected = window.onRemoteDeviceDisconnected.filter(value => value !== disconnected);
                };
            };
            const getServerLabel = () => null;
            function useRoomLabel() {
                return (0, react.useSyncExternalStore)(subscribe, getRoomLabel, getServerLabel);
            }
            function ControlStatus({ fullscreen }) {
                const label = (0, react.useSyncExternalStore)(subscribe, getStatusLabel, getServerLabel);
                if (!label) return null;
                return (0, jsx.jsx)('div', {
                    role: 'status',
                    'aria-live': 'polite',
                    'data-pulsesync-listening-status': window.pulseSyncListeningRole ?? 'remote',
                    style: fullscreen
                        ? { position: 'absolute', top: '-25px', color: 'var(--ym-controls-color-primary-default-enabled)' }
                        : { position: 'absolute', bottom: 0, color: 'var(--ym-controls-color-primary-default-enabled)', fontSize: 'small' },
                    children: (0, jsx.jsx)('span', { children: label }),
                });
            }
        },
        // for PulseSync: END shared text for remote playback and listening rooms

        416: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => f });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(17392),
                l = a(7802),
                d = a(29993),
                c = a(50408),
                u = a(79070),
                _ = a(96817),
                m = a(29504),
                p = a(86462),
                h = a(78940),
                v = a(72288),
                b = a(63826),
                x = a.n(b);
            let f = (0, r.PA)((e) => {
                var t, a, r, b;
                let { anchorId: f, screenId: g, button: A, buttonSize: N, buttonClassName: C, textClassName: y, feedbackToken: T, hide: E } = e,
                    { communication: B } = (0, v.g)(),
                    [S] = (0, c.d)(),
                    { openPaymentWidgetModal: I } = (0, p.D)({
                        storeName: 'music',
                        communicationId: null != (b = null == (t = A.action) ? void 0 : t.communicationId) ? b : '',
                        offerElement: { element: S, intersectionPropertyId: 'barbellow' },
                        isEnabled: !!(null == (a = A.action) ? void 0 : a.communicationId),
                    }),
                    w = ((null == (r = A.action) ? void 0 : r.type) === l.T.LINK && A.action.value) || '',
                    P = (0, h.Z)(w),
                    j = (0, d.c)((e) => {
                        if (A.action)
                            switch ((f && g && A.action.id && B.action(f, g, A.action.id, T), A.action.type)) {
                                case l.T.PAYWALL:
                                    (I(), null == E || E());
                                    return;
                                case l.T.LINK:
                                    A.action.value && (P(e), null == E || E());
                                    return;
                                case l.T.CLOSE:
                                    null == E || E();
                                    return;
                            }
                    }),
                    k = (0, o.useMemo)(() => {
                        if (A.textColor) return { color: A.textColor };
                    }, [A.textColor]),
                    L = (0, u.L)(() => {
                        var e;
                        switch (null == (e = A.action) ? void 0 : e.type) {
                            case l.T.LINK:
                                return s.OA.communicationButton.COMMUNICATION_BUTTON_LINK;
                            case l.T.CLOSE:
                                return s.OA.communicationButton.COMMUNICATION_BUTTON_CLOSE;
                            default:
                                return s.OA.communicationButton.COMMUNICATION_BUTTON_PAYWALL;
                        }
                    });
                return (0, i.jsx)(_.$, {
                    className: (0, n.$)(x().root, x()['root_'.concat(A.color)], C),
                    role: w ? 'link' : 'button',
                    color: A.color ? A.color : void 0,
                    radius: 'xxxl',
                    onClick: j,
                    size: N,
                    'data-test-id': L,
                    children: (0, i.jsx)(m.HL, { className: (0, n.$)(x().text, y), variant: 'div', type: 'text', size: 'm', style: k, children: A.text }),
                });
            });
        },
        631: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e, t, a) => {
                var i, n, r;
                let o = null != (r = null == (n = document.getElementById(t)) || null == (i = n.querySelector('iframe')) ? void 0 : i.contentWindow) ? r : null;
                return null !== o && e.source === o && ('null' === window.location.origin || e.origin === window.location.origin) && a(e.data);
            };
        },
        2258: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { v: () => i }),
                (function (e) {
                    ((e.ON_START_BAR_BELOW = 'music-web-on-start-bar-bellow'), (e.ON_START_FULLSCREEN = 'music-web-on-start-fullscreen'));
                })(i || (i = {})));
        },
        3030: (e) => {
            e.exports = {
                root: 'NavbarDesktopAnimatedDownloadBarMinimized_root__nEPqZ',
                icon: 'NavbarDesktopAnimatedDownloadBarMinimized_icon__Y2hec',
                button: 'NavbarDesktopAnimatedDownloadBarMinimized_button__hesBw',
            };
        },
        3474: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => s });
            var i,
                n = a(40753);
            !(function (e) {
                ((e.PRIMARY = 'primary'), (e.SECONDARY = 'secondary'), (e.PLUS = 'plus'));
            })(i || (i = {}));
            var r = a(7802);
            let o = n.gK.model('CommunicationButtonAction', {
                    id: n.gK.maybeNull(n.gK.string),
                    type: n.gK.maybeNull(n.gK.enumeration(Object.values(r.T))),
                    value: n.gK.maybeNull(n.gK.string),
                    communicationId: n.gK.maybeNull(n.gK.string),
                }),
                s = n.gK.model('CommunicationButton', {
                    text: n.gK.maybeNull(n.gK.string),
                    color: n.gK.maybeNull(n.gK.enumeration(Object.values(i))),
                    action: n.gK.maybeNull(o),
                    textColor: n.gK.maybeNull(n.gK.string),
                });
        },
        4213: (e) => {
            e.exports = {
                root: 'NavbarDesktopUnauthorizedBar_root__uQZ9L',
                title: 'NavbarDesktopUnauthorizedBar_title__vf0W7',
                subtitle: 'NavbarDesktopUnauthorizedBar_subtitle__anNNQ',
                userProfile: 'NavbarDesktopUnauthorizedBar_userProfile__hAABb',
                userId: 'NavbarDesktopUnauthorizedBar_userId__m0jC6',
                buttons: 'NavbarDesktopUnauthorizedBar_buttons__94Y3N',
            };
        },
        4887: (e) => {
            e.exports = {
                root: 'PlayerBarDesktopWithBackgroundProgressBar_root__bpmwN',
                important: 'PlayerBarDesktopWithBackgroundProgressBar_important__HzXrK',
                root_interactive: 'PlayerBarDesktopWithBackgroundProgressBar_root_interactive__GcrNw',
                ripple: 'PlayerBarDesktopWithBackgroundProgressBar_ripple__FcmrF',
                progressBar: 'PlayerBarDesktopWithBackgroundProgressBar_progressBar___Q6eK',
                slider: 'PlayerBarDesktopWithBackgroundProgressBar_slider__SezFn',
                thumb: 'PlayerBarDesktopWithBackgroundProgressBar_thumb__LHPFo',
                player: 'PlayerBarDesktopWithBackgroundProgressBar_player__ASKKs',
                playerBar: 'PlayerBarDesktopWithBackgroundProgressBar_playerBar__mp0p9',
                info: 'PlayerBarDesktopWithBackgroundProgressBar_info__YnvZ_',
                infoCard: 'PlayerBarDesktopWithBackgroundProgressBar_infoCard__i0cbW',
                coverContainer: 'PlayerBarDesktopWithBackgroundProgressBar_coverContainer__dkNCG',
                cover: 'PlayerBarDesktopWithBackgroundProgressBar_cover__MKmEt',
                description: 'PlayerBarDesktopWithBackgroundProgressBar_description__5jHke',
                artists: 'PlayerBarDesktopWithBackgroundProgressBar_artists__wKsF6',
                artistLink: 'PlayerBarDesktopWithBackgroundProgressBar_artistLink__l9Bk_',
                infoButtons: 'PlayerBarDesktopWithBackgroundProgressBar_infoButtons__OxPBy',
                sonata: 'PlayerBarDesktopWithBackgroundProgressBar_sonata__mGFb_',
                sonata_withReversedControls: 'PlayerBarDesktopWithBackgroundProgressBar_sonata_withReversedControls__9TjDN',
                meta: 'PlayerBarDesktopWithBackgroundProgressBar_meta__FhKTC',
                sonataControls: 'PlayerBarDesktopWithBackgroundProgressBar_sonataControls__rSmXQ',
                settingsButton: 'PlayerBarDesktopWithBackgroundProgressBar_settingsButton__HnCgK',
                trackContextMenuIcon: 'PlayerBarDesktopWithBackgroundProgressBar_trackContextMenuIcon__xBJxI',
                triggerModal: 'PlayerBarDesktopWithBackgroundProgressBar_triggerModal__EVv5d',
            };
        },
        4941: (e) => {
            e.exports = {
                root: 'SonataFullscreenControlsMobile_root__H6MQ7',
                sonataButtons: 'SonataFullscreenControlsMobile_sonataButtons__hLf19',
                sonataButton: 'SonataFullscreenControlsMobile_sonataButton__UGQ_U',
                playPauseButtonIcon: 'SonataFullscreenControlsMobile_playPauseButtonIcon__e5ygU',
                buttonContainer: 'SonataFullscreenControlsMobile_buttonContainer__5ITqM',
            };
        },
        5866: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => f });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                o = a(50987),
                s = a(17392),
                l = a(29993),
                d = a(79070),
                c = a(54112),
                u = a(91467),
                _ = a(54965),
                m = a(97361),
                p = a(9630),
                h = a(72288),
                v = a(20674),
                b = a.n(v),
                x = a(91641);
            let f = (e) => {
                var t, a, v, f;
                let {
                        className: g,
                        sliderClassName: A,
                        disabled: N,
                        isFullscreen: C,
                        isMobile: y,
                        showThumbVariant: T,
                        withTimecode: E = !0,
                        sonataPlaybackId: B,
                        customDuration: S,
                        canMoveForward: I,
                    } = e,
                    w = (0, p.e)(),
                    P = (C || !y) && E,
                    j = (0, r.useRef)(!1),
                    { sonataState: k } = (0, h.g)(),
                    [L, R] = (0, r.useState)(null != (v = k.position) ? v : 0),
                    [D, O] = (0, r.useState)(null != (f = k.duration) ? f : 0),
                    [M, F] = (0, r.useState)(0),
                    { formatMessage: U } = (0, o.A)(),
                    { advert: z } = (0, h.g)(),
                    W = (0, u.r)(),
                    K = L && D ? (100 * Math.min(L, D)) / D : 0,
                    V = null == w ? void 0 : w.getState(B),
                    H = (0, m.P)(L),
                    Y = (0, _.E)(Math.round(L), Math.round(D)),
                    G = (0, m.P)(D),
                    $ = S && L > S,
                    q = (0, l.c)((e, t) => {
                        z.isAdvertShown || ((j.current = !t), t ? null == w || w.setProgress(e, B) : R(e));
                    }),
                    Z = (0, l.c)((e) => {
                        C && e.stopPropagation();
                    });
                (0, r.useEffect)(() => {
                    $ && (I ? null == w || w.moveForward(B) : (null == w || w.moveBackward(B), null == w || w.pause(B)));
                }, [I, $, w, B]);
                let X = (0, r.useCallback)(
                    (e) => {
                        e &&
                            (e.duration === 1 / 0
                                ? (O(0), R(0), F(0))
                                : (O(S && !z.isAdvertShown ? S : e.duration), R((t) => (j.current ? t : e.position)), F(e.loaded)));
                    },
                    [S, z.isAdvertShown],
                );
                (0, r.useEffect)(() => {
                    var e, t;
                    let a = null == W || null == (e = W.audioAdvertPlayback) ? void 0 : e.state.playerState.progress.onChange(X),
                        i = null == V || null == (t = V.playerState) ? void 0 : t.progress.onChange(X);
                    return () => {
                        (null == i || i(), null == a || a());
                    };
                }, [
                    null == W || null == (t = W.audioAdvertPlayback) ? void 0 : t.state.playerState.progress,
                    X,
                    null == V || null == (a = V.playerState) ? void 0 : a.progress,
                ]);
                let Q = (0, d.L)(() => {
                    if (0 !== D) return S && S <= D ? Math.round(S) : Math.round(D);
                });
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(b().root, { [b().root_fullscreen]: C, [b().root_mobile]: y, [b().root_withTimecode]: E }, g),
                    style: { '--track-progress': ''.concat(K, '%') },
                    'data-test-id': s.Kq.changeTimecode.TIMECODE_WRAPPER,
                    children: [
                        P && (0, i.jsx)(x.d, { role: 'text', 'aria-label': H, value: Y, variant: 'start', className: b().timecode }),
                        (0, i.jsx)(c.A, {
                            'aria-valuetext': H,
                            className: (0, n.$)(b().slider, { [b()['slider_thumbSize_'.concat(y ? 'xs' : 'm')]]: !0 }, A),
                            disabled: N,
                            thumbSize: y ? 'xs' : 's',
                            trackSize: y ? 'xs' : 's',
                            value: Math.round(L),
                            mode: 'deferred',
                            secondaryValue: Math.round(M),
                            maxValue: Q,
                            onChange: q,
                            onTouchMove: Z,
                            'aria-label': U({ id: 'player-actions.timecode-control' }),
                            showThumbVariant: T,
                            'data-test-id': s.Kq.changeTimecode.TIMECODE_SLIDER,
                        }),
                        P && (0, i.jsx)(x.d, { role: 'text', 'aria-label': G, value: (0, _.E)(Math.round(D), Math.round(D)), variant: 'end', className: b().timecode }),
                    ],
                });
            };
        },
        6259: (e) => {
            e.exports = { root: 'Timecode_root__TLT75', root_start: 'Timecode_root_start__pHG5N', root_end: 'Timecode_root_end__LLQsh' };
        },
        6322: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => o });
            var i = a(88800),
                n = a(15077),
                r = a(33719);
            let o = (e) => {
                let { playlist: t, closeToast: a } = e;
                return (0, i.jsx)(r.k, {
                    closeToast: a,
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        6462: (e) => {
            e.exports = {
                root: 'Content_root__IsH8s',
                root_newVibe: 'Content_root_newVibe__5S1qr',
                main: 'Content_main__8_wIa',
                main_newVibe: 'Content_main_newVibe__tfCx9',
                main_withSideBanner: 'Content_main_withSideBanner__JmllM',
                sideBanner_newVibe: 'Content_sideBanner_newVibe__VpnTX',
                sideBanner: 'Content_sideBanner__Na07D',
                adContainer: 'Content_adContainer__4t8fj',
                adBanner: 'Content_adBanner__hxXvf',
                withBrandedBanner: 'Content_withBrandedBanner__ipwOK',
            };
        },
        6900: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => r, o: () => n });
            var i = a(8655);
            let n = { [i.S.Dark]: 'ym-dark-theme', [i.S.Light]: 'ym-light-theme' },
                r = (e) => {
                    switch (e) {
                        case i.S.Light:
                        case i.S.Dark:
                            return n[e];
                        default:
                            return '';
                    }
                };
        },
        7554: (e) => {
            e.exports = {
                root: 'WithBrandedEntityAxeBanner_root__aXh91',
                root_withCollapsedNavbar: 'WithBrandedEntityAxeBanner_root_withCollapsedNavbar__msb7M',
                creative: 'WithBrandedEntityAxeBanner_creative__Fp6Vg',
            };
        },
        7802: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { T: () => i }),
                (function (e) {
                    ((e.CLOSE = 'close'), (e.LINK = 'link'), (e.PAYWALL = 'paywall'));
                })(i || (i = {})));
        },
        8655: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => i });
            var i = (function (e) {
                return ((e.Dark = 'dark'), (e.Light = 'light'), e);
            })({});
        },
        9184: (e) => {
            e.exports = {
                root: 'SomethingWentWrong_root__d77VJ',
                content: 'SomethingWentWrong_content__8_YkJ',
                content_shrink: 'SomethingWentWrong_content_shrink__GOR_7',
                navigation: 'SomethingWentWrong_navigation__a8eMG',
                navigation_desktop: 'SomethingWentWrong_navigation_desktop__WGGBX',
                icon: 'SomethingWentWrong_icon__f15_y',
                title: 'SomethingWentWrong_title__Kn89B',
                important: 'SomethingWentWrong_important__namIb',
                text: 'SomethingWentWrong_text__KEfGc',
                button: 'SomethingWentWrong_button__dmh7t',
            };
        },
        9889: (e) => {
            e.exports = {
                root: 'PinsList_root__LN_2Z',
                root_withScroll: 'PinsList_root_withScroll__g8x3V',
                root_hasPins: 'PinsList_root_hasPins__3LXlo',
                content: 'PinsList_content__9RG7s',
                pin_enter: 'PinsList_pin_enter__2p2_6',
                pin_enter_active: 'PinsList_pin_enter_active__eNGlc',
                'enter-fade': 'PinsList_enter-fade__G_QY8',
                'enter-move': 'PinsList_enter-move__DSAXH',
                pin_exit: 'PinsList_pin_exit__y_gcM',
                pin_exit_active: 'PinsList_pin_exit_active__rF5Je',
                'exit-fade': 'PinsList_exit-fade__M6fYX',
                'exit-move': 'PinsList_exit-move__Jtgi0',
            };
        },
        9995: (e) => {
            e.exports = {
                root: 'NavbarDesktopAnimatedPlusBar_root___wH9W',
                button: 'NavbarDesktopAnimatedPlusBar_button__IX7L4',
                important: 'NavbarDesktopAnimatedPlusBar_important__7R916',
                icon: 'NavbarDesktopAnimatedPlusBar_icon__9lTgJ',
            };
        },
        10325: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => n });
            var i = a(43522);
            let n = (e) => {
                var t, a;
                return null != (a = null == (t = (0, i.j)()) ? void 0 : t.get(e)) ? a : null;
            };
        },
        10748: (e) => {
            e.exports = {
                root: 'NavbarDesktopAnimatedDownloadBarEnlarged_root__5lnM0',
                closeButton: 'NavbarDesktopAnimatedDownloadBarEnlarged_closeButton__MSz9j',
                text: 'NavbarDesktopAnimatedDownloadBarEnlarged_text__fT36E',
                downloadButtonText: 'NavbarDesktopAnimatedDownloadBarEnlarged_downloadButtonText__3GqKa',
                textBright: 'NavbarDesktopAnimatedDownloadBarEnlarged_textBright__JA1nf',
                closeButtonIcon: 'NavbarDesktopAnimatedDownloadBarEnlarged_closeButtonIcon___xaoS',
                downloadButtonIcon: 'NavbarDesktopAnimatedDownloadBarEnlarged_downloadButtonIcon__oE_rc',
            };
        },
        11518: (e) => {
            e.exports = {
                backgroundProgressbar: 'ChangeTimecodeBackground_backgroundProgressbar__hT_QP',
                progressbar: 'ChangeTimecodeBackground_progressbar__M93Ie',
                thumb: 'ChangeTimecodeBackground_thumb__vx6J0',
                root_focusVisible: 'ChangeTimecodeBackground_root_focusVisible__RLp5i',
                root: 'ChangeTimecodeBackground_root__B89FS',
                root_isPlayingTrack: 'ChangeTimecodeBackground_root_isPlayingTrack__2naHL',
                brandedThumb: 'ChangeTimecodeBackground_brandedThumb__igXsO',
                slider: 'ChangeTimecodeBackground_slider__Jdu3l',
                important: 'ChangeTimecodeBackground_important__OSzLR',
            };
        },
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            let i = (e, t) => {
                let [a, i] = e.split('?'),
                    n = new URLSearchParams(i || '');
                for (let [e, a] of new URLSearchParams(t).entries()) n.set(e, a);
                let r = n.toString();
                return ''.concat(a).concat(r ? '?'.concat(r) : '');
            };
        },
        13315: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => n });
            var i = a(30123);
            let n = (e) => e.startsWith(i.nl);
        },
        14315: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => p });
            var i = a(88800),
                n = a(65724),
                r = a(50987),
                o = a(28692),
                s = a(29993),
                l = a(96817),
                d = a(52300),
                c = a(17392),
                u = a(7023),
                _ = a(66241),
                m = a.n(_);
            let p = (e) => {
                let {
                        isDisabled: t,
                        repeatMode: a,
                        className: _,
                        iconClassName: p,
                        size: h = 'xxxs',
                        iconSize: v = 'xs',
                        color: b,
                        variant: x = 'default',
                        onClick: f,
                    } = e,
                    { formatMessage: g } = (0, r.A)(),
                    A = t || a !== o.pM.ONE ? 'repeat' : 'repeat_one',
                    N = (0, u.z)(a, g, t),
                    C = (0, s.c)((e) => {
                        (null == f || f(), e.stopPropagation());
                    });
                return (0, i.jsx)(l.$, {
                    className: _,
                    radius: 'round',
                    size: h,
                    variant: x,
                    color: b,
                    disabled: t,
                    withRipple: !1,
                    'aria-hidden': t,
                    'aria-label': N,
                    'aria-pressed': !t && a !== o.pM.NONE,
                    onClick: C,
                    icon: (0, i.jsx)(d.I, {
                        size: v,
                        variant: A,
                        className: (0, n.$)(m().repeatIcon, m()['repeatIcon_'.concat(a)], { [m().repeatIcon_disabled]: t }, p),
                    }),
                    'data-test-id': ((e, t) =>
                        e === o.pM.NONE || t
                            ? c.Kq.sonata.REPEAT_BUTTON_NO_REPEAT
                            : e === o.pM.ONE
                              ? c.Kq.sonata.REPEAT_BUTTON_REPEAT_ONE
                              : c.Kq.sonata.REPEAT_BUTTON_REPEAT_CONTEXT)(a, t),
                });
            };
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
        14431: (e) => {
            e.exports = {
                root: 'Pin_root__UyplT',
                ripple: 'Pin_ripple__Vzpzs',
                link: 'Pin_link__nz6I7',
                root_withoutLink: 'Pin_root_withoutLink__fr1XH',
                info: 'Pin_info__x_7Zx',
                info_withContextMenu: 'Pin_info_withContextMenu__7HX5A',
                info_collapsed: 'Pin_info_collapsed__bF9ac',
                info_animated: 'Pin_info_animated__AQQZk',
                show: 'Pin_show__xSkOa',
                hide: 'Pin_hide__RCc9X',
                meta: 'Pin_meta__MzX_7',
                contextMenu: 'Pin_contextMenu__WGmhp',
                contextMenu_hidden: 'Pin_contextMenu_hidden__xksGY',
                title: 'Pin_title__Jw5WW',
                subtitle: 'Pin_subtitle__rb8Gq',
                cover: 'Pin_cover__7ofYY',
                cover_withAnimation: 'Pin_cover_withAnimation__2Z2n6',
                show_and_scale: 'Pin_show_and_scale__VdNfj',
            };
        },
        14912: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => n });
            var i = a(53548);
            let n = () =>
                (0, i.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        15232: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => T });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(50987),
                l = a(58390),
                d = a(17392),
                c = a(79070),
                u = a(17610),
                _ = a(29504),
                m = a(13946),
                p = a(55693),
                h = a(72288),
                v = a(24548),
                b = a(85587),
                x = a(90224),
                f = a(91292),
                g = a(7608),
                A = a(6667),
                N = a(85463),
                C = a(65462),
                y = a.n(C);
            let T = (0, r.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: a,
                        track: r,
                        albumArtists: C,
                        withExplicitMark: T,
                        withSecondaryColor: E,
                        captionSize: B = 'm',
                        explicitSize: S = 'xxxs',
                        withAllArtistsTitle: I,
                        textClassName: w,
                        artistsClassName: P,
                        ignoreDislikedStyles: j,
                        withCustomTooltip: k = !0,
                        hasLineClamp: L = !0,
                        withSavingQueryParams: R,
                        beforeTitle: D,
                        withArtistLink: O,
                        variant: M,
                        withTrackLink: F,
                        afterTitle: U,
                        withContextMenuArtists: z,
                    } = e,
                    { formatMessage: W } = (0, s.A)(),
                    { sendNavigateSearchFeedback: K } = (0, p.z)(),
                    {
                        settings: { isMobile: V },
                        slam: H,
                    } = (0, h.g)(),
                    Y = (0, A.$)({ withCustomTooltip: k }),
                    G = (0, l.useSearchParams)(),
                    $ = (0, g.B)(r, {
                        isMobile: V,
                        isOfflineModeEnabled: H.isOfflineModeEnabled,
                        albumArtists: C,
                        withTrackLink: F,
                        withArtistLink: O,
                        variant: M,
                        withExplicitMark: T,
                        query: R ? Object.fromEntries(G) : void 0,
                    }),
                    {
                        displayTitle: q,
                        ariaLabel: Z,
                        tooltipText: X,
                        titleAttribute: Q,
                        versionTitleAttribute: J,
                        isTooltipEnabled: ee,
                    } = ((e, t, a, i) => {
                        var n, r;
                        let { canEnableCustomTooltip: o, isMobile: s } = a,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, i),
                            d = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (n = t.version) ? n : ''),
                            c = i({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(c, ' ').concat(null != (r = e.version) ? r : ''),
                            tooltipText: d,
                            isTooltipEnabled: o && !s,
                            titleAttribute: !o && (t.shouldShowRemovedTitle || t.link) ? d : void 0,
                            versionTitleAttribute: o ? void 0 : t.version,
                        };
                    })(r, $, { canEnableCustomTooltip: Y, isMobile: V }, W),
                    et = (0, N.O)({ track: r, onNavigate: K, withSavingQueryParams: R, entityType: b.n.TRACK }),
                    ea = (0, o.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.m_, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: X,
                                hoverSettings: v.V,
                                children: (0, i.jsx)(_.HL, {
                                    className: (0, n.$)(y().text, y().title),
                                    type: 'entity',
                                    size: B,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: q,
                                }),
                            }),
                        [B, q, X, ee],
                    ),
                    ei = (0, c.L)(() =>
                        $.shouldShowRemovedTitle
                            ? (0, i.jsx)(u.m_, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: X,
                                  hoverSettings: v.V,
                                  children: (0, i.jsx)(_.HL, {
                                      className: (0, n.$)(y().text, y().title),
                                      type: 'entity',
                                      size: B,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: Q,
                                      children: q,
                                  }),
                              })
                            : $.link
                              ? (0, i.jsx)(f.N, {
                                    onClick: et,
                                    className: y().albumLink,
                                    href: $.link.href,
                                    'aria-label': Z,
                                    title: Q,
                                    'data-test-id': d.Kq.track.TRACK_TITLE,
                                    children: ea(),
                                })
                              : ea({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                    ),
                    en = (0, o.useMemo)(() => +!!L, [L]);
                return (0, i.jsx)('div', {
                    className: (0, n.$)(y().root, { [y().root_disabled]: !r.isAvailable, [y().root_disliked]: r.isDisliked && !j, [y().root_withSecondaryColor]: E }, t),
                    children: (0, i.jsxs)('div', {
                        className: y().metaContainer,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(y().titleContainer, { [y().titleContainer_withVersion]: r.version }, a),
                                children: [
                                    (0, i.jsxs)(_.HL, {
                                        className: (0, n.$)(y().text, w),
                                        type: 'entity',
                                        size: B,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            D,
                                            ei,
                                            $.version &&
                                                (0, i.jsxs)(_.HL, {
                                                    className: (0, n.$)(y().text, y().version),
                                                    type: 'entity',
                                                    size: B,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: J,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', $.version],
                                                }),
                                        ],
                                    }),
                                    $.explicitMark &&
                                        (0, i.jsx)(x.N, {
                                            containerClassName: y().explicitMarkContainer,
                                            getDescriptionTexts: r.getDescriptionTexts,
                                            size: S,
                                            variant: $.explicitMark,
                                            className: y().explicitMark,
                                            trackId: r.id,
                                        }),
                                    U,
                                ],
                            }),
                            $.artists.length > 0 &&
                                (0, i.jsx)(m.i, {
                                    className: (0, n.$)(y().text, { [y().artists]: L }, P, w),
                                    withAllArtistsTitle: I,
                                    linkClassName: (0, n.$)(y().text, y().link),
                                    captionClassName: (0, n.$)(y().text, y().artistCaption),
                                    artists: $.artists,
                                    withLink: $.withArtistLink,
                                    lineClamp: en,
                                    captionSize: B,
                                    withContextMenu: z,
                                }),
                        ],
                    }),
                });
            });
        },
        15382: (e) => {
            e.exports = {
                heading: 'BuySubscriptionBaseContent_heading__lQExw',
                buttons: 'BuySubscriptionBaseContent_buttons__1MZhL',
                button: 'BuySubscriptionBaseContent_button___DQII',
                buttonMainText: 'BuySubscriptionBaseContent_buttonMainText__kKEWL',
                buttonAdditionText: 'BuySubscriptionBaseContent_buttonAdditionText__lV_51',
            };
        },
        16112: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => E });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                o = a(50987),
                s = a(42078),
                l = a(29595),
                d = a(74965),
                c = a(72288),
                u = a(66943),
                _ = a(65724),
                m = a(84961),
                p = a(17392),
                h = a(79070),
                v = a(90688),
                b = a(97956),
                x = a(90420),
                f = a(15077),
                g = a(33719),
                A = a(55211),
                N = a(14329),
                C = a.n(N);
            let y = (0, m.PA)((e) => {
                let { vibe: t, closeToast: a } = e,
                    { experiments: n } = (0, c.g)(),
                    r = n.checkExperiment(b.z.WebNextWaveAgentExperiment, 'on'),
                    o = t.type === x.q7,
                    s = (0, h.L)(() => {
                        var e;
                        return r && t.agent
                            ? (0, i.jsx)(A.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, _.$)(C().view, { [C().multivibeContainer]: o }),
                                  coverClassName: (0, _.$)({ [C().multivibeCover]: o }),
                                  entityCoverClassName: (0, _.$)({ [C().multivibeAvatar]: o }),
                                  controlClassName: (0, _.$)({ [C().multivibeControl]: o }),
                              })
                            : (0, i.jsx)(v._V, {
                                  className: C().image,
                                  src: t.backgroundImageUrl,
                                  size: 100,
                                  fit: 'cover',
                                  withAvatarReplace: !0,
                                  'aria-hidden': !0,
                                  style: { backgroundColor: null == (e = t.colors) ? void 0 : e.average },
                                  withLoadingIndicator: !1,
                                  'data-test-id': p.S7.BASE_NOTIFICATION_PIN_VIBE_COVER,
                              });
                    }),
                    l = r && t.agent ? void 0 : 'round';
                return (0, i.jsx)(g.k, {
                    closeToast: a,
                    entityVariant: f.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: s,
                    radius: l,
                    className: C().root,
                });
            });
            var T = a(93512);
            let E = (e, t) => {
                let { user: a, pinsCollection: _ } = (0, c.g)(),
                    { notify: m } = (0, d.l)(),
                    { formatMessage: p } = (0, o.A)(),
                    [h, v] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!a.isAuthorized) return void m((0, i.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (h) return;
                    let r = { ...(0, n.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        o = (0, n.HO)(_.get(e.pinId));
                    v(!0);
                    let d = await e.togglePin();
                    (v(!1),
                        o &&
                            o.type === s._.WAVE_ITEM &&
                            o.data.backgroundImageUrl &&
                            ((r.backgroundImageUrl = o.data.backgroundImageUrl), (r.colors = o.data.colors), (r.agent = o.data.agent)),
                        d &&
                            'object' == typeof d &&
                            'data' in d &&
                            (d.data.backgroundImageUrl && (r.backgroundImageUrl = d.data.backgroundImageUrl),
                            d.data.colors && (r.colors = { average: d.data.colors.average, waveText: d.data.colors.waveText }),
                            d.data.agent && (r.agent = (0, T.K)(d.data.agent))),
                        d
                            ? m((0, i.jsx)(y, { vibe: r }), { containerId: l.u.INFO })
                            : m((0, i.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [p, m, h, _, t, a.isAuthorized, e]);
            };
        },
        16208: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => E });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(50987),
                l = a(17392),
                d = a(17610),
                c = a(29504),
                u = a(13946),
                _ = a(66264),
                m = a(72288),
                p = a(24548),
                h = a(85587),
                v = a(90224),
                b = a(91292),
                x = a(7608),
                f = a(6667),
                g = a(85463),
                A = a(32138),
                N = a(65462),
                C = a.n(N),
                y = a(81132),
                T = a.n(y);
            let E = (0, r.PA)((e) => {
                var t, a, r, N, y;
                let {
                        track: E,
                        className: B,
                        withAuthor: S,
                        withSecondaryColor: I = !1,
                        withListeningProgress: w = !1,
                        captionSize: P = 'm',
                        explicitSize: j = 'xs',
                        withExplicitMark: k,
                        titleContainerClassName: L,
                        textClassName: R,
                        playContextParams: D,
                        withTimeLeftText: O = !0,
                        ignoreDislikedStyles: M,
                        albumArtists: F,
                        withCustomTooltip: U = !0,
                        hasLineClamp: z = !0,
                        withSavingQueryParams: W,
                        beforeTitle: K,
                        afterTitle: V,
                        withContextMenuArtists: H,
                        withArtistLink: Y,
                    } = e,
                    {
                        sonataState: G,
                        slam: $,
                        settings: { isMobile: q },
                    } = (0, m.g)(),
                    { formatMessage: Z } = (0, s.A)(),
                    X = (0, f.$)({ withCustomTooltip: U }),
                    Q = (0, g.O)({ track: E, withSavingQueryParams: W, entityType: h.n.AUDIOBOOK }),
                    J = !!(w && D && E.shouldRememberPosition && E.streamProgress && E.durationMs),
                    ee =
                        E.id === (null == (t = G.entityMeta) ? void 0 : t.id) &&
                        (null == (r = G.entityMeta) || null == (a = r.streamProgress) ? void 0 : a.endPositionSec),
                    et = (0, A.d)(J, E.streamProgress, ee),
                    ea = ((e, t) => {
                        let {
                                isMobile: a,
                                isOfflineModeEnabled: i,
                                shouldHideAudiobookInfo: n,
                                albumArtists: r,
                                withAuthor: o,
                                withArtistLink: s,
                                withExplicitMark: l,
                            } = t,
                            d = (0, x.B)(e, { isMobile: a, isOfflineModeEnabled: i, albumArtists: r, withArtistLink: s, withExplicitMark: l }),
                            c = !!(o && d.artists.length > 0 && !n);
                        return { ...d, hasAuthor: c };
                    })(E, {
                        isMobile: q,
                        isOfflineModeEnabled: $.isOfflineModeEnabled,
                        shouldHideAudiobookInfo: et,
                        albumArtists: F,
                        withAuthor: S,
                        withArtistLink: Y,
                        withExplicitMark: k,
                    }),
                    ei = ((e, t, a, i) => {
                        let { canEnableCustomTooltip: n, isMobile: r } = a,
                            o = e.shouldShowRemovedTitle ? t({ id: 'track-title.audiobook-not-found' }) : e.title;
                        return {
                            displayTitle: o,
                            ariaLabel: t({ id: 'entity-names.audiobook-name' }, { bookName: i }),
                            titleAttribute: n || e.shouldShowRemovedTitle ? void 0 : o,
                            versionTitleAttribute: n ? void 0 : e.version,
                            isTooltipEnabled: n && !r,
                        };
                    })(ea, Z, { canEnableCustomTooltip: X, isMobile: q }, null == (N = E.mainAlbum) ? void 0 : N.title),
                    en = (0, o.useCallback)(
                        (e) =>
                            (0, i.jsx)(d.m_, {
                                enabled: ei.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ei.displayTitle,
                                hoverSettings: p.V,
                                children: (0, i.jsx)(c.HL, {
                                    className: C().title,
                                    type: 'entity',
                                    size: P,
                                    variant: 'span',
                                    title: ei.titleAttribute,
                                    ...e,
                                    children: ei.displayTitle,
                                }),
                            }),
                        [ei.isTooltipEnabled, ei.titleAttribute, P, ei.displayTitle],
                    ),
                    er = null == (y = ea.link) ? void 0 : y.href,
                    eo = (0, o.useMemo)(
                        () =>
                            ea.shouldShowRemovedTitle
                                ? ei.displayTitle
                                : void 0 !== er
                                  ? (0, i.jsx)(b.N, {
                                        'aria-label': ei.ariaLabel,
                                        className: C().albumLink,
                                        href: er,
                                        title: ei.titleAttribute,
                                        onClick: Q,
                                        'data-test-id': l.Kq.track.TRACK_TITLE,
                                        children: en(),
                                    })
                                  : en({ 'data-test-id': l.Kq.track.TRACK_TITLE }),
                        [ea.shouldShowRemovedTitle, er, ei.ariaLabel, ei.displayTitle, en, ei.titleAttribute, Q],
                    ),
                    es = (0, o.useMemo)(() => +!!z, [z]);
                return (0, i.jsx)('div', {
                    className: (0, n.$)(C().root, { [C().root_disabled]: !E.isAvailable, [C().root_disliked]: E.isDisliked && !M, [C().root_withSecondaryColor]: I }, B),
                    children: (0, i.jsxs)('div', {
                        className: (0, n.$)(C().metaContainer, T().metaContainer, { [T().metaContainer_oneLine]: !S }),
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(C().titleContainer, L, T().titleContainer),
                                children: [
                                    (0, i.jsxs)(c.HL, {
                                        className: (0, n.$)(C().text, R),
                                        type: 'entity',
                                        size: P,
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            K,
                                            eo,
                                            ea.version &&
                                                (0, i.jsxs)(c.HL, {
                                                    className: (0, n.$)(C().text, C().version),
                                                    type: 'entity',
                                                    size: P,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ei.versionTitleAttribute,
                                                    children: ['\xa0', ea.version],
                                                }),
                                        ],
                                    }),
                                    ea.explicitMark &&
                                        (0, i.jsx)(v.N, {
                                            containerClassName: C().explicitMarkContainer,
                                            getDescriptionTexts: E.getDescriptionTexts,
                                            variant: ea.explicitMark,
                                            className: C().explicitMark,
                                            size: j,
                                            trackId: E.id,
                                        }),
                                    V,
                                ],
                            }),
                            ea.hasAuthor &&
                                (0, i.jsx)(c.HL, {
                                    type: 'entity',
                                    size: P,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, n.$)(C().text, T().artists, R),
                                    children: (0, i.jsx)(u.i, {
                                        className: (0, n.$)(C().text, { [C().artists]: z }, R),
                                        linkClassName: (0, n.$)(C().text, C().link),
                                        captionClassName: (0, n.$)(C().text, C().artistCaption),
                                        artists: ea.artists,
                                        withLink: ea.withArtistLink,
                                        lineClamp: es,
                                        captionSize: P,
                                        withContextMenu: H,
                                    }),
                                }),
                            J &&
                                E.streamProgress &&
                                D &&
                                (0, i.jsx)(_.B, {
                                    className: (0, n.$)(T().progress, {
                                        [T().progress_withPreviousInfo]: ea.hasAuthor,
                                        [T().progress_disabled]: !E.isAvailable || E.isDisliked,
                                    }),
                                    id: E.id,
                                    albumId: E.albumId,
                                    streamProgress: E.streamProgress,
                                    durationMs: E.durationMs || 0,
                                    playContextParams: D,
                                    withTimeLeftText: O,
                                }),
                        ],
                    }),
                });
            });
        },
        16381: (e) => {
            e.exports = {
                root: 'BaseSonataControlsDesktop_root__E6wjA',
                sonataButtons: 'BaseSonataControlsDesktop_sonataButtons__7vLtw',
                sonataButton: 'BaseSonataControlsDesktop_sonataButton__GbwFt',
                playButtonIcon: 'BaseSonataControlsDesktop_playButtonIcon__TlFqv',
                buttonContainer: 'BaseSonataControlsDesktop_buttonContainer__EB404',
            };
        },
        17743: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => K });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                o = a(4638),
                s = a(29993),
                l = a(37173),
                d = a(5407),
                c = a(91467),
                u = a(86535),
                _ = a(98427),
                m = a(51318),
                p = a(17071),
                h = a(38860),
                v = a(47964),
                b = a(9630),
                x = a(72288),
                f = a(27397),
                g = a(36361),
                // for PulseSync: BEGIN imports for player store and yellow play button experiment IDs
                A = a(16704),
                pulseSyncPlayerStore = a(72288),
                yellowExperimentIds = a(97956);
            // for PulseSync: END imports for player store and yellow play button experiment IDs
            let N = (e) => {
                let { disabled: t, isPlaying: a, onClickPlayPause: n, className: r } = e;
                return (0, i.jsx)(A.D, { className: r, size: 's', iconSize: 'xs', disabled: t, isPlaying: a, onClick: n });
            };
            var C = a(51976),
                y = a(65724),
                T = a(50987),
                E = a(17392),
                B = a(96817),
                S = a(52300),
                I = a(14315),
                w = a(68039),
                P = a(86961),
                j = a.n(P);
            let k = (0, n.PA)((e) => {
                let {
                        disabled: t,
                        isPlaying: a,
                        repeatMode: n,
                        canMoveForward: r,
                        canMoveBackward: o,
                        canRewind: s,
                        canShuffle: l,
                        onClickNext: d,
                        onClickPrev: c,
                        onRewindBackwardsClick: u,
                        onRewindForwardClick: _,
                        onClickPlayPause: m,
                        canChangeRepeatMode: p,
                        shuffle: h,
                        className: v,
                        onRepeatClick: b,
                        onShuffleClick: x,
                    } = e,
                    // for PulseSync: BEGIN read the yellow fullscreen play button experiment override
                    { formatMessage: f } = (0, T.A)(),
                    { experiments: pulseSyncExperiments } = (0, pulseSyncPlayerStore.g)(),
                    pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment(yellowExperimentIds.z.WebNextPlayerBarYellowButton, 'on');
                // for PulseSync: END read the yellow fullscreen play button experiment override
                return (0, i.jsxs)('div', {
                    className: (0, y.$)(j().root, v),
                    children: [
                        (0, i.jsxs)('div', {
                            className: j().buttonContainer,
                            children: [
                                (t || l) &&
                                    (0, i.jsx)(w.u, {
                                        className: j().sonataButton,
                                        size: 's',
                                        iconSize: 'xxs',
                                        color: 'secondary',
                                        isDisabled: t,
                                        shuffle: h,
                                        onClick: x,
                                        'data-test-id': E.Kq.sonata.SHUFFLE_BUTTON,
                                    }),
                                !t &&
                                    s &&
                                    (0, i.jsx)(B.$, {
                                        className: (0, y.$)(j().sonataButton, j().rewind),
                                        color: 'secondary',
                                        size: 'm',
                                        radius: 'round',
                                        withRipple: !1,
                                        'aria-label': f({ id: 'player-actions.rewind-backwards' }),
                                        icon: (0, i.jsx)(S.I, { variant: 'rewindBackwards', size: 'xxs' }),
                                        onClick: u,
                                        'data-test-id': E.Kq.sonata.REWIND_BACKWARDS_BUTTON,
                                    }),
                            ],
                        }),
                        (0, i.jsxs)('div', {
                            className: j().sonataButtons,
                            children: [
                                (0, i.jsx)(B.$, {
                                    className: j().sonataButton,
                                    color: 'secondary',
                                    size: 'm',
                                    radius: 'round',
                                    disabled: !o,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': f({ id: 'player-actions.previous-track' }),
                                    icon: (0, i.jsx)(S.I, { variant: 'previous', size: 'xxs' }),
                                    onClick: c,
                                    'data-test-id': E.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                }),
                                (0, i.jsx)(A.D, {
                                    className: (0, y.$)(j().sonataButton, j().sonataPlayButton),
                                    iconSize: 'm',
                                    size: 'l',
                                    radius: 'round',
                                    color: 'secondary',
                                    buttonVariant: 'default',
                                    isPlaying: a,
                                    // for PulseSync: BEGIN apply the yellow fullscreen play icon class
                                    iconClassName: (0, y.$)(j().playPauseButtonIcon, { [j().playPauseButtonIcon_withYellowPlayButton]: pulseSyncYellowButtonEnabled }),
                                    // for PulseSync: END apply the yellow fullscreen play icon class
                                    onClick: m,
                                }),
                                (0, i.jsx)(B.$, {
                                    className: j().sonataButton,
                                    radius: 'round',
                                    size: 'm',
                                    color: 'secondary',
                                    disabled: !r,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': f({ id: 'player-actions.next-track' }),
                                    icon: (0, i.jsx)(S.I, { variant: 'next', size: 'xxs' }),
                                    onClick: d,
                                    'data-test-id': E.Kq.sonata.NEXT_TRACK_BUTTON,
                                }),
                            ],
                        }),
                        (0, i.jsxs)('div', {
                            className: j().buttonContainer,
                            children: [
                                !t &&
                                    s &&
                                    (0, i.jsx)(B.$, {
                                        className: (0, y.$)(j().sonataButton, j().rewind),
                                        color: 'secondary',
                                        size: 'm',
                                        radius: 'round',
                                        withRipple: !1,
                                        'aria-label': f({ id: 'player-actions.rewind-forward' }),
                                        icon: (0, i.jsx)(S.I, { variant: 'rewindForward', size: 'xxs' }),
                                        onClick: _,
                                        'data-test-id': E.Kq.sonata.REWIND_FORWARD_BUTTON,
                                    }),
                                (t || p) &&
                                    (0, i.jsx)(I.s, {
                                        className: j().sonataButton,
                                        size: 's',
                                        color: 'secondary',
                                        isDisabled: t,
                                        iconSize: 'xxs',
                                        repeatMode: n,
                                        onClick: b,
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var L = a(18593),
                R = a(99698),
                D = a(42174),
                O = a(35262),
                M = a(49738),
                F = a(64546),
                U = a(4941),
                z = a.n(U);
            let W = (0, n.PA)((e) => {
                    let {
                            isPlaying: t,
                            canMoveForward: a,
                            canMoveBackward: n,
                            canRewind: o,
                            onClickNext: s,
                            onClickPrev: l,
                            onRewindBackwardsClick: d,
                            onRewindForwardClick: c,
                            onClickPlayPause: u,
                            className: _,
                        } = e,
                        { formatMessage: v } = (0, T.A)(),
                        { user: b, sonataState: f } = (0, x.g)(),
                        g = (0, h.z)(),
                        N = f.entityMeta,
                        C = f.contextType === L.K.Generative,
                        I = b.isAuthorized && !C,
                        w = (0, D.K)(f.entityMeta),
                        P = (0, R.m)(f.entityMeta);
                    (0, r.useEffect)(() => {
                        if (!f.isGenerativeContext)
                            return (
                                null == g || g.addShortcutsListener(p.M.MAIN, m.l.LIKE, w),
                                null == g || g.addShortcutsListener(p.M.MAIN, m.l.DISLIKE, P),
                                () => {
                                    (null == g || g.removeShortcutsListener(p.M.MAIN, m.l.LIKE), null == g || g.removeShortcutsListener(p.M.MAIN, m.l.DISLIKE));
                                }
                            );
                    }, [P, w, g, f.isGenerativeContext]);
                    let j = (0, r.useMemo)(
                            () =>
                                o
                                    ? (0, i.jsx)(B.$, {
                                          className: z().sonataButton,
                                          variant: 'text',
                                          color: 'secondary',
                                          size: 'm',
                                          radius: 'round',
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.rewind-backwards' }),
                                          icon: (0, i.jsx)(S.I, { variant: 'rewindBackwards', size: 'xs' }),
                                          onClick: d,
                                          'data-test-id': E.Kq.sonata.MOBILE_REWIND_BACKWARDS_BUTTON,
                                      })
                                    : (0, i.jsx)(B.$, {
                                          className: z().sonataButton,
                                          variant: 'text',
                                          color: 'secondary',
                                          size: 'm',
                                          radius: 'round',
                                          disabled: !n,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.previous-track' }),
                                          icon: (0, i.jsx)(S.I, { variant: 'previous', size: 'xs' }),
                                          onClick: l,
                                          'data-test-id': E.Kq.sonata.MOBILE_PREVIOUS_TRACK_BUTTON,
                                      }),
                            [o, n, v, l, d],
                        ),
                        k = (0, r.useMemo)(
                            () =>
                                o
                                    ? (0, i.jsx)(B.$, {
                                          className: z().sonataButton,
                                          variant: 'text',
                                          radius: 'round',
                                          size: 'm',
                                          color: 'secondary',
                                          disabled: !a,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.rewind-forward' }),
                                          icon: (0, i.jsx)(S.I, { variant: 'rewindForward', size: 'xs' }),
                                          onClick: c,
                                          'data-test-id': E.Kq.sonata.MOBILE_REWIND_FORWARD_BUTTON,
                                      })
                                    : (0, i.jsx)(B.$, {
                                          className: z().sonataButton,
                                          variant: 'text',
                                          radius: 'round',
                                          size: 'm',
                                          color: 'secondary',
                                          disabled: !a,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.next-track' }),
                                          icon: (0, i.jsx)(S.I, { variant: 'next', size: 'xs' }),
                                          onClick: s,
                                          'data-test-id': E.Kq.sonata.MOBILE_NEXT_TRACK_BUTTON,
                                      }),
                            [o, a, v, s, c],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, y.$)(z().root, _),
                        children: [
                            (0, i.jsx)('div', {
                                className: z().buttonContainer,
                                children: N && I && (0, i.jsx)(F.WithOffline, { fallback: (0, i.jsx)(O._, { isDisliked: N.isDisliked, iconSize: 'xs', onClick: P }) }),
                            }),
                            (0, i.jsxs)('div', {
                                className: z().sonataButtons,
                                children: [
                                    j,
                                    (0, i.jsx)(A.D, {
                                        className: z().sonataButton,
                                        iconSize: 'xxl',
                                        variant: 'filled',
                                        color: 'secondary',
                                        isPlaying: t,
                                        iconClassName: z().playPauseButtonIcon,
                                        onClick: u,
                                    }),
                                    k,
                                ],
                            }),
                            (0, i.jsx)('div', {
                                className: z().buttonContainer,
                                children:
                                    N &&
                                    I &&
                                    (0, i.jsx)(F.WithOffline, {
                                        fallback: (0, i.jsx)(M.c, { isLiked: N.isLiked, iconSize: 'xs', onClick: w, disabled: !b.isAuthorized }),
                                    }),
                            }),
                        ],
                    });
                }),
                K = (0, n.PA)((e) => {
                    var t, a;
                    // for PulseSync: BEGIN access fullscreen mode and the yellow play button experiment override
                    let { isMobile: n, entityMeta: A, isFullscreen: pulseSyncIsFullscreen, className: T, withShuffle: E, withRepeat: B } = e,
                        { sonataState: S, vibe: I, advert: w, freePlayerAccess: P, experiments: pulseSyncExperiments } = (0, x.g)(),
                        pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment(yellowExperimentIds.z.WebNextPlayerBarYellowButton, 'on'),
                        // for PulseSync: END access fullscreen mode and the yellow play button experiment override
                        j = (0, h.z)(),
                        L = (0, b.e)(),
                        { rewindBackwards: R, rewindForward: D } = (() => {
                            let {
                                    sonataState: { entityMeta: e },
                                } = (0, x.g)(),
                                t = (0, b.e)();
                            return {
                                rewindBackwards: (0, r.useCallback)(() => {
                                    if (!t || !e || !e.durationMs) return;
                                    let a = t.state.playerState.progress.value.position - 15;
                                    t.setProgress(a < 0 ? 0 : a);
                                }, [e, t]),
                                rewindForward: (0, r.useCallback)(() => {
                                    if (!t || !e || !e.durationMs) return;
                                    let a = e.durationMs / 1e3,
                                        i = t.state.playerState.progress.value.position + 30;
                                    t.setProgress(i < a ? i : a);
                                }, [e, t]),
                            };
                        })(),
                        O = (0, c.r)(),
                        M = (0, o.g)(),
                        F = (null == A ? void 0 : A.isNonMusic) && !w.isAdvertShown,
                        U = (0, d.P)(),
                        { togglePlay: z } = (0, v.B)({
                            seeds: null != (a = null == (t = I.meta) ? void 0 : t.seeds) ? a : [],
                            pageIdForFrom: _.b.HOME,
                            blockIdForFrom: u.h.RUP_MAIN_RADIO,
                            onPlayInterrupted: () => P.showRestrictionModal(l.W.Interrupted),
                        }),
                        K = (0, r.useMemo)(() => (w.isAdvertShown ? w.isAdvertPlaying : S.isPlaying), [w.isAdvertShown, w.isAdvertPlaying, S.isPlaying]),
                        V = (0, s.c)(() => {
                            if (w.isAdvertShown) {
                                var e;
                                null == O || null == (e = O.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            A ? null == L || L.togglePause() : z();
                        }),
                        H = (0, s.c)(() => {
                            // for PulseSync: BEGIN handle play toggling according to fullscreen mode
                            !(pulseSyncIsFullscreen && U()) && (V(), K || M());
                            // for PulseSync: END handle play toggling according to fullscreen mode
                        }),
                        Y = (0, s.c)(() => {
                            null == L || L.moveForward();
                        }),
                        G = (0, s.c)(() => {
                            null == L || L.moveBackward();
                        }),
                        $ = (0, g.e)(),
                        q = (0, f.A)(),
                        Z = (0, s.c)(() => {
                            q(S);
                        }),
                        X = (0, s.c)(() => {
                            $(S);
                        });
                    // for PulseSync: BEGIN register main-player shortcuts only outside fullscreen controls
                    (0, r.useEffect)(() => {
                        if (!pulseSyncIsFullscreen && (null == j || j.addShortcutsListener(p.M.MAIN, m.l.TOGGLE_PLAY, V), !w.isAdvertShown))
                            return (
                                null == j || j.addShortcutsListener(p.M.MAIN, m.l.TOGGLE_REPEAT, Z),
                                null == j || j.addShortcutsListener(p.M.MAIN, m.l.TOGGLE_SHUFFLE, X),
                                () => {
                                    (null == j || j.removeShortcutsListener(p.M.MAIN, m.l.TOGGLE_PLAY),
                                        w.isAdvertShown ||
                                            (null == j || j.removeShortcutsListener(p.M.MAIN, m.l.TOGGLE_SHUFFLE),
                                            null == j || j.removeShortcutsListener(p.M.MAIN, m.l.TOGGLE_REPEAT)));
                                }
                            );
                    }, [pulseSyncIsFullscreen, V, Z, X, j, w.isAdvertShown]);
                    // for PulseSync: END register main-player shortcuts only outside fullscreen controls
                    // for PulseSync: BEGIN select player control layout using fullscreen mode
                    let Q = (0, r.useMemo)(() => (pulseSyncIsFullscreen ? (n ? W : k) : n ? N : C.Z), [n, pulseSyncIsFullscreen]);
                    // for PulseSync: END select player control layout using fullscreen mode
                    return (0, i.jsx)(Q, {
                        // for PulseSync: BEGIN apply the yellow play button root class
                        className: (0, y.$)(T, { SonataControls_root__w8uqu: pulseSyncYellowButtonEnabled }),
                        // for PulseSync: END apply the yellow play button root class
                        disabled: null === S.entityMeta || (w.isAdvertShown && !n),
                        isPlaying: K || !1,
                        canMoveBackward: S.canMoveBackward && !w.isAdvertShown,
                        canMoveForward: S.canMoveForward && !w.isAdvertShown,
                        withShuffle: E,
                        withRepeat: B,
                        canShuffle: S.canShuffle,
                        shuffle: S.shuffle,
                        onClickPlayPause: H,
                        onClickNext: Y,
                        onClickPrev: G,
                        canRewind: F,
                        onRewindBackwardsClick: R,
                        onRewindForwardClick: D,
                        canChangeRepeatMode: S.canChangeRepeatMode,
                        repeatMode: S.repeatMode,
                        onRepeatClick: Z,
                        onShuffleClick: X,
                    });
                });
        },
        19129: (e, t, a) => {
            'use strict';
            a.d(t, { ErrorBoundary: () => d });
            var i = a(9519),
                n = a(88800),
                r = a(53548),
                o = a(4086),
                s = a(41928);
            class l extends r.Component {
                static getDerivedStateFromError(e) {
                    return { hasError: !0, error: e };
                }
                componentDidCatch(e, t) {
                    this.props.logger.error(e, { additional: { ...t }, type: 'error-boundary' });
                }
                render() {
                    let { hasError: e } = this.state,
                        { fallback: t, children: a } = this.props;
                    return e ? (0, n.jsx)(t, {}) : a;
                }
                constructor(...e) {
                    (super(...e), (0, i._)(this, 'state', { hasError: !1 }));
                }
            }
            let d = (function (e) {
                let t = (t) => {
                    let a = (0, s.N)().get(o.Zf);
                    return (0, n.jsx)(e, { ...t, logger: a });
                };
                return ((t.displayName = 'withContainer('.concat(e.displayName || e.name || 'Component', ')')), t);
            })(l);
        },
        20674: (e) => {
            e.exports = {
                timecode: 'ChangeTimecode_timecode__UScFt',
                root: 'ChangeTimecode_root__QxEw_',
                root_withTimecode: 'ChangeTimecode_root_withTimecode__eJhYI',
                root_mobile: 'ChangeTimecode_root_mobile__SzOdx',
                root_fullscreen: 'ChangeTimecode_root_fullscreen__FA6r0',
                slider: 'ChangeTimecode_slider__P4qmT',
            };
        },
        20855: (e) => {
            e.exports = {
                root: 'DefaultLayout_root__7J0wo',
                root_applicationPreserveTitleBar: 'DefaultLayout_root_applicationPreserveTitleBar__ygJtq',
                root_withProductWithoutRecommendation: 'DefaultLayout_root_withProductWithoutRecommendation__6LXgR',
                root_withBarBelow: 'DefaultLayout_root_withBarBelow__jPsaV',
                rootNewVibe: 'DefaultLayout_rootNewVibe__MSDOn',
                rootNewVibe_withBarBelow: 'DefaultLayout_rootNewVibe_withBarBelow__82_qG',
                barBelow: 'DefaultLayout_barBelow__y6PFU',
                withRedAlert: 'DefaultLayout_withRedAlert__md0yB',
                navbar: 'DefaultLayout_navbar__LIQWG',
                navbar_application_macos: 'DefaultLayout_navbar_application_macos__9dj3u',
                navbar_application_linux: 'DefaultLayout_navbar_application_linux__ejlGn',
                navbar_application_windows: 'DefaultLayout_navbar_application_windows__3hDQ_',
            };
        },
        21284: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { h: () => i }),
                (function (e) {
                    ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.ARTIST = 'artist'));
                })(i || (i = {})));
        },
        24460: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => _ });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                o = a(50987),
                s = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(6322);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, o.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let o = await e.togglePin();
                    (p(!1),
                        o
                            ? a((0, i.jsx)(u.l, { playlist: r }), { containerId: s.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR }));
                }, [t.isAuthorized, m, e, a, _]);
            };
        },
        25883: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => s });
            var i = a(88800),
                n = a(84961),
                r = a(33719),
                o = a(5048);
            let s = (0, n.PA)((e) => {
                let { album: t, closeToast: a } = e,
                    n = (0, o.b)(t.type);
                return (0, i.jsx)(r.k, {
                    closeToast: a,
                    entityVariant: n,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            });
        },
        26071: (e) => {
            e.exports = {
                container: 'LayoutNotificationContainers_container__8wnWk',
                root: 'LayoutNotificationContainers_root__5HClw',
                recommendations: 'LayoutNotificationContainers_recommendations__g9p5w',
            };
        },
        26208: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            var i = (function (e) {
                return (
                    (e.VIDEO = 'VIDEO'),
                    (e.AUDIO = 'AUDIO'),
                    (e.TOP_BANNER = 'TOP_BANNER'),
                    (e.SIDE_BANNER = 'SIDE_BANNER'),
                    (e.TOUCH_BANNER = 'TOUCH_BANNER'),
                    (e.PLAYLIST_BRANDING = 'PLAYLIST_BRANDING'),
                    (e.AXE_ENTITY_BRANDING = 'AXE_ENTITY_BRANDING'),
                    (e.PLAYER_BRANDING = 'PLAYER_BRANDING'),
                    e
                );
            })({});
        },
        26645: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => n, w: () => r });
            var i = a(53548);
            let n = (0, i.createContext)({ config: [], isOnboardingOpened: null, setIsOnboardingOpened: () => {} }),
                r = () => (0, i.useContext)(n);
        },
        27817: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => u });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                o = a(74648),
                s = a(17392),
                l = a(52300),
                d = a(19934),
                c = a(72288);
            let u = (0, n.PA)((e) => {
                let { isPinned: t, onClick: a, disabled: n, className: u, iconClassName: _ } = e,
                    { user: m } = (0, c.g)(),
                    p = t ? 'unpin' : 'pin',
                    h = t ? s.S7.CONTEXT_MENU_UNPIN_BUTTON : s.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, r.useMemo)(() => (t ? (0, i.jsx)(o.A, { id: 'interface-actions.unpin' }) : (0, i.jsx)(o.A, { id: 'interface-actions.pin' })), [t]);
                return (0, i.jsx)(d.Dr, {
                    className: u,
                    onClick: a,
                    icon: (0, i.jsx)(l.I, { className: _, variant: p, size: 'xxs' }),
                    'data-test-id': h,
                    disabled: n || !m.isAuthorized,
                    children: v,
                });
            });
        },
        28870: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => n });
            var i = a(40753);
            let n = i.gK.model('CustomPlayerThumb', { href: i.gK.string, width: i.gK.number, height: i.gK.number });
        },
        29008: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => o, r: () => s });
            var i = a(53548),
                n = a(50987),
                r = a(61691),
                o = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let s = (e, t) => {
                let { formatMessage: a } = (0, n.A)();
                return (0, i.useMemo)(() => {
                    switch (e) {
                        case r._.SINGLE:
                            return a({ id: 'entity-names.single' });
                        case r._.PODCAST:
                            return a({ id: 'entity-names.podcast' });
                        case r._.AUDIOBOOK:
                            if ('pin' === t) return a({ id: 'entity-names.book' });
                            return a({ id: 'entity-names.audio' });
                        case r._.FAIRY_TALE:
                            return a({ id: 'entity-names.fairy-tale' });
                        default:
                            return a({ id: 'entity-names.album' });
                    }
                }, [e, a, t]);
            };
        },
        30283: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => l });
            var i = a(40753),
                n = a(2258),
                r = a(3474);
            let o = i.gK.model('BarBelowContent', {
                    bgUrl: i.gK.maybeNull(i.gK.string),
                    bgColor: i.gK.maybeNull(i.gK.string),
                    imageUrl: i.gK.maybeNull(i.gK.string),
                    title: i.gK.maybeNull(i.gK.string),
                    titleColor: i.gK.maybeNull(i.gK.string),
                    text: i.gK.maybeNull(i.gK.string),
                    textColor: i.gK.maybeNull(i.gK.string),
                    buttons: i.gK.array(r._),
                    advDisclaimer: i.gK.maybeNull(i.gK.string),
                }),
                s = i.gK.model('BarBelow', {
                    anchorId: i.gK.enumeration(Object.values(n.v)),
                    screenId: i.gK.string,
                    content: o,
                    feedbackToken: i.gK.maybeNull(i.gK.string),
                }),
                l = i.gK
                    .model('BarBelowMain', {
                        anchorId: i.gK.maybe(i.gK.string),
                        isVisible: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenShown: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenHidden: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenStarted: i.gK.maybe(i.gK.boolean),
                        list: i.gK.array(s),
                    })
                    .volatile(() => ({ wasShown: !1 }))
                    .views((e) => ({
                        get barBelowItem() {
                            return e.list.find((t) => t.anchorId === e.anchorId);
                        },
                        get showWithAnimation() {
                            return !e.hasAnimationAlreadyBeenShown && e.isVisible;
                        },
                        get hideWithAnimation() {
                            return e.hasAnimationAlreadyBeenShown && !e.hasAnimationAlreadyBeenHidden && !e.isVisible;
                        },
                    }))
                    .actions((e) => ({
                        setAnchorId(t) {
                            e.anchorId = t;
                        },
                        show() {
                            ((e.isVisible = !0), (e.wasShown = !0));
                        },
                        hide() {
                            e.isVisible = !1;
                        },
                        setAnimationAlreadyBeenShown() {
                            e.hasAnimationAlreadyBeenShown = !0;
                        },
                        setAnimationAlreadyBeenHidden() {
                            e.hasAnimationAlreadyBeenHidden = !0;
                        },
                        setAnimationAlreadyBeenStarted() {
                            e.hasAnimationAlreadyBeenStarted = !0;
                        },
                    }));
        },
        30990: (e) => {
            e.exports = { root: 'TopAdvertBanner_root__aAZ0o', root_hidden: 'TopAdvertBanner_root_hidden__l3FTx', advert: 'TopAdvertBanner_advert__LjAj_' };
        },
        31510: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => i });
            let i = (e) => ({ uri: e.uri, color: e.color });
        },
        31941: (e) => {
            e.exports = { root: 'CustomPlayerThumb_root__hZTw6', container: 'CustomPlayerThumb_container__lBm2j' };
        },
        32138: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => n });
            var i = a(72288);
            let n = (e, t, a) => {
                let {
                    settings: { isMobile: n },
                } = (0, i.g)();
                return !!(n && e && (((null == t ? void 0 : t.endPositionSec) && t.endPositionSec > 0) || (null == t ? void 0 : t.hasEverFinished) || (a && a > 0)));
            };
        },
        32245: (e) => {
            e.exports = {
                wrapper: 'RedAlert_wrapper__rGvGN',
                root: 'RedAlert_root__1VZOr',
                root_light: 'RedAlert_root_light__j7Kr3',
                text: 'RedAlert_text__UB_Bq',
                button: 'RedAlert_button__Ho43z',
            };
        },
        32947: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => n, L: () => r });
            let i = (e, t) => e.getDate() === t.getDate() && e.getMonth() === t.getMonth() && e.getFullYear() === t.getFullYear();
            var n = (function (e) {
                return ((e.TODAY = 'today'), (e.YESTERDAY = 'yesterday'), (e.DATE = 'date'), (e.DATE_WITH_YEAR = 'date-with-year'), e);
            })({});
            let r = (e) => {
                let t = new Date();
                if (i(t, e)) return 'today';
                let a = new Date();
                return (a.setDate(a.getDate() - 1), i(a, e)) ? 'yesterday' : t.getFullYear() !== e.getFullYear() ? 'date-with-year' : 'date';
            };
        },
        33719: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => g });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                o = a(17392),
                s = a(90688),
                l = a(73170),
                d = a(29504),
                c = a(50987),
                u = a(74648),
                _ = a(29993),
                m = a(15077),
                p = a(72288),
                h = a(97956),
                v = a(91292),
                b = a(59304),
                x = a(95641),
                f = a.n(x);
            let g = (e) => {
                let {
                        closeToast: t,
                        className: a,
                        coverUri: x,
                        entityTitle: g,
                        entityDescription: A,
                        entityVariant: N,
                        entityUrl: C,
                        customCover: y,
                        radius: T,
                        isPinned: E,
                    } = e,
                    B = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, _.c)((a) => {
                            let { entityVariant: n, values: r, entityTitle: o, entityDescription: s } = a;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(h.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, i.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: o }),
                                        };
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: o, description: s }),
                                    };
                            }
                        });
                    })(),
                    S = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, _.c)((a) => {
                            let { entityVariant: n, values: r, entityTitle: o, entityDescription: s } = a;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(h.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, i.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: o }),
                                        };
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: o, description: s }),
                                    };
                            }
                        });
                    })(),
                    I = (0, r.useMemo)(
                        () =>
                            C
                                ? (0, i.jsx)(v.N, {
                                      className: f().link,
                                      href: C,
                                      title: g,
                                      children: (0, i.jsxs)(d.HL, {
                                          className: f().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', g, '\xa0'],
                                      }),
                                  })
                                : (0, i.jsxs)(d.HL, {
                                      className: f().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: g,
                                      children: ['\xa0', g, '\xa0'],
                                  }),
                        [g, C],
                    ),
                    w = (0, r.useMemo)(
                        () => y || (0, i.jsx)(s._V, { className: f().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, y],
                    ),
                    P = (0, r.useMemo)(() => {
                        let e = { entity: I, description: A };
                        return E
                            ? B({ entityVariant: N, values: e, entityTitle: g, entityDescription: A })
                            : S({ entityVariant: N, values: e, entityTitle: g, entityDescription: A });
                    }, [I, A, E, S, N, g, B]);
                return (0, i.jsx)(b.$, {
                    className: (0, n.$)(f().root, { [f().root_withLongText]: N === m.c.AUDIOBOOK }, a),
                    closeToast: t,
                    cover: w,
                    message: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(l.q, { children: (0, i.jsx)('p', { role: 'alert', 'aria-label': P.ariaLabel }) }),
                            (0, i.jsx)(d.HL, {
                                className: f().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': o.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: P.caption,
                            }),
                        ],
                    }),
                    coverRadius: T,
                });
            };
        },
        34194: (e) => {
            e.exports = {
                root: 'BrandedPlayerModal_root__hejJx',
                modalContent: 'BrandedPlayerModal_modalContent__xcXKK',
                image: 'BrandedPlayerModal_image__paBEA',
                closeButton: 'BrandedPlayerModal_closeButton__W3QRx',
                content: 'BrandedPlayerModal_content__b9e2P',
                actions: 'BrandedPlayerModal_actions__6aeD7',
                button: 'BrandedPlayerModal_button__WZTH7',
                advDisclaimerTrigger: 'BrandedPlayerModal_advDisclaimerTrigger__60ecu',
                advDisclaimerTriggerIcon: 'BrandedPlayerModal_advDisclaimerTriggerIcon__0LYXY',
                advDisclaimerPopover: 'BrandedPlayerModal_advDisclaimerPopover__l7iKp',
                advDisclaimerText: 'BrandedPlayerModal_advDisclaimerText__B91Hs',
            };
        },
        35402: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => s });
            var i = a(13758),
                n = a(57249),
                r = a(6087),
                o = a(49124);
            let s = r.default.default(
                () =>
                    Promise.resolve()
                        .then(a.bind(a, 13758))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = o.env.USE_CDN_FOR_STATIC ? 'https://yastatic-net.ru/s3/undefined/music/vundefined' : window.location.origin;
                (0, i.setWasmUrl)(new URL(n, e).href);
            }
        },
        36303: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => r });
            var i = a(50987),
                n = a(48987);
            let r = (e, t) => {
                let { formatMessage: a } = (0, i.A)(),
                    { hours: r, minutes: o, seconds: s } = (0, n.e)(e),
                    { hours: l, minutes: d, seconds: c } = (0, n.e)(t);
                return a(
                    { id: 'non-music.non-music-progress' },
                    { progress: Math.round((e / t) * 100), beginHours: r, beginMinutes: o, beginSeconds: s, endHours: l, endMinutes: d, endSeconds: c },
                );
            };
        },
        37013: (e) => {
            e.exports = {
                shuffleIcon_off: 'ShuffleButton_shuffleIcon_off___oqrr',
                shuffleIcon_on: 'ShuffleButton_shuffleIcon_on__qFJqV',
                shuffleIcon_disabled: 'ShuffleButton_shuffleIcon_disabled__fQsOo',
            };
        },
        38147: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.EMPTY = 'empty'), (e.DIRECT = 'direct'), (e.CREATIVE = 'creative'), (e.BRANDING = 'branding'), e);
            })({});
        },
        38514: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => n });
            var i = a(67174);
            let n = (e) => (0, i.u)('/album/:albumId', { params: { albumId: e } });
        },
        38744: (e) => {
            e.exports = {
                root: 'SideAdvertBanner_root__hT1jJ',
                root_vibePage: 'SideAdvertBanner_root_vibePage__PLY_P',
                root_hidden: 'SideAdvertBanner_root_hidden__Yg__R',
                contentWrapper: 'SideAdvertBanner_contentWrapper__5255E',
                content: 'SideAdvertBanner_content__nDGWG',
            };
        },
        39661: (e) => {
            e.exports = {
                root: 'CommonLayout_root__WC_W1',
                root_withAxeBanner: 'CommonLayout_root_withAxeBanner__2_ep2',
                content: 'CommonLayout_content__zy_Ja',
                content_withPlayerBar: 'CommonLayout_content_withPlayerBar__wTpoS',
                content_withAxeBanner: 'CommonLayout_content_withAxeBanner__gmyVS',
                playerBar: 'CommonLayout_playerBar__zXRxq',
                desktopNavbarContainer: 'CommonLayout_desktopNavbarContainer__A2xjF',
                compositePlayerBar: 'CommonLayout_compositePlayerBar__hjZRp',
                compositePlayerBar_withNewVibe: 'CommonLayout_compositePlayerBar_withNewVibe__taMVb',
            };
        },
        39901: (e) => {
            e.exports = {
                timecode: 'TimecodeGroup_timecode__IJXpy',
                timecode_current: 'TimecodeGroup_timecode_current__wv9pb',
                timecode_current_animation: 'TimecodeGroup_timecode_current_animation__kZUW_',
                timecode_current_hidden: 'TimecodeGroup_timecode_current_hidden__D88_K',
                timecode_end: 'TimecodeGroup_timecode_end__kzP5g',
                timecode_end_hidden: 'TimecodeGroup_timecode_end_hidden__BxQ5h',
            };
        },
        42078: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { _: () => i }),
                (function (e) {
                    ((e.ALBUM_ITEM = 'album_item'),
                        (e.ARTIST_ITEM = 'artist_item'),
                        (e.PLAYLIST_ITEM = 'playlist_item'),
                        (e.TRACK_ITEM = 'track_item'),
                        (e.LIKED_PLAYLIST_ITEM = 'liked_playlist_item'),
                        (e.PERSONAL_PLAYLIST_ITEM = 'personal_playlist_item'),
                        (e.WAVE_ITEM = 'wave_item'),
                        (e.WAVE_AGENT_ITEM = 'wave_agent_item'),
                        (e.MIX = 'mix'),
                        (e.MIX_CARD_ITEM = 'mix_card_item'),
                        (e.LIKED_ALBUM_ITEM = 'liked_album_item'),
                        (e.PRESAVED_ALBUM_ITEM = 'presaved_album_item'),
                        (e.CHART_ALBUM_ITEM = 'chart_album_item'),
                        (e.NON_MUSIC_ALBUM_ITEM = 'non_music_album_item'),
                        (e.MENU_ITEM = 'menu_item'),
                        (e.DONATION_ITEM = 'donation_item'),
                        (e.CLIP = 'clip'),
                        (e.CLIP_ITEM = 'clip_item'),
                        (e.CONCERT_ITEM = 'concert_item'),
                        (e.QUERY_TO_VIBE_ITEM = 'q2v_item'));
                })(i || (i = {})));
        },
        43484: (e) => {
            e.exports = {
                imageContainer: 'AudioAd_imageContainer__ZmZsg',
                image: 'AudioAd_image__f6DJR',
                image_fallback: 'AudioAd_image_fallback__7ufC3',
                backgroundImage: 'AudioAd_backgroundImage__aqvQd',
                contextMenuButton: 'AudioAd_contextMenuButton__fbb47',
                contextMenuIcon: 'AudioAd_contextMenuIcon__KTxE1',
                contextMenuHeader: 'AudioAd_contextMenuHeader__97XqU',
            };
        },
        44164: (e) => {
            e.exports = { root: 'PlayerBar_root__cXUnU', adPopup: 'PlayerBar_adPopup__BrBC6' };
        },
        44230: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => n, g: () => r });
            var i = a(53548);
            let n = (0, i.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                r = () => (0, i.useContext)(n);
        },
        44440: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => i });
            let i = (e, t) => {
                let a = new URL(window.location.href),
                    i = a.searchParams;
                return (i.set(e, t), (a.search = i.toString()), a.toString());
            };
        },
        45197: (e) => {
            e.exports = { root: 'MuzmarketTitle_root___tr35', badge: 'MuzmarketTitle_badge__d3Xuz' };
        },
        45213: (e) => {
            e.exports = { root: 'PlusNavbarButton_root__kdY04', plusButtonShimmer: 'PlusNavbarButton_plusButtonShimmer__6t1go' };
        },
        46079: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            let i = (0, a(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        46312: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { p: () => i }),
                (function (e) {
                    ((e.WEB_MAIN = 'web_main'),
                        (e.MAIN = 'main'),
                        (e.WEB_COLLECTION = 'web_collection'),
                        (e.NON_MUSIC = 'non_music'),
                        (e.KIDS = 'kids'),
                        (e.MAIN_NOLOGIN = 'main_nologin'),
                        (e.SEARCH = 'Search'),
                        (e.ARTIST = 'artist_web'),
                        (e.CONCERTS = 'concerts'),
                        (e.CONCERT_PAGE = 'concert_page'));
                })(i || (i = {})));
        },
        46322: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN reuse the remote-control status location in the player bar
            const pulseSyncControlStatus = a(9958930);
            // for PulseSync: END reuse the remote-control status location in the player bar
            a.d(t, { DefaultLayout: () => rb });
            var i,
                n,
                r,
                o,
                s,
                l,
                d,
                c,
                u,
                _,
                m = a(88800),
                p = a(65724),
                h = a(84961),
                v = a(58390),
                b = a(79070),
                x = a(57496),
                f = a(53548),
                g = a.t(f, 2),
                A = a(2258);
            let N = { src: '/_next/static/media/recommendations-unavailable-logo.5f746fbb.png' };
            var C = a(30283),
                y = a(50987),
                T = a(74648),
                E = a(58096),
                B = a(17392),
                S = a(29993),
                I = a(52073),
                w = a(96817),
                P = a(52300),
                j = a(11372),
                k = a(17610),
                L = a(29504),
                R = a(44230),
                D = a(47964),
                O = a(72288),
                M = a(16462),
                F = a(55625),
                U = a.n(F);
            let z = (0, h.PA)(() => {
                var e, t;
                let { formatMessage: a } = (0, y.A)(),
                    {
                        vibe: i,
                        settings: { isMobile: n },
                        vibeSettings: r,
                    } = (0, O.g)(),
                    { screen: o, block: s } = (0, E.j)(),
                    l = null == o ? void 0 : o.pageIdForFrom,
                    { blockIdForFrom: d } = null != s ? s : {},
                    c = (0, f.useRef)(null),
                    u = (0, f.useRef)(null),
                    { resetContext: _ } = (0, D.B)({ seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [], pageIdForFrom: l, blockIdForFrom: d }),
                    { contentRef: p } = (0, R.g)();
                (0, f.useEffect)(
                    () => () => {
                        r.reset();
                    },
                    [r],
                );
                let h = !!(i.isApplying || i.isMyVibe),
                    v = (0, S.c)((e) => {
                        var t;
                        i.isApplying || (c.current && (0, I.P)(e, U().ripple, c.current), _(), null == (t = u.current) || t.focus());
                    });
                return (0, m.jsx)(j.a, {
                    size: 'fitContent',
                    placement: n ? 'default' : 'right',
                    open: r.modal.isOpened,
                    onOpenChange: r.modal.onOpenChange,
                    onClose: r.modal.close,
                    className: U().root,
                    contentClassName: U().modalContent,
                    overlayClassName: U().overlay,
                    portalNode: n ? null : p,
                    showHeader: !1,
                    restoreFocus: !0,
                    closeOnOutsidePress: !0,
                    'data-test-id': B.Kq.vibeSettings.VIBE_SETTINGS_BLOCK,
                    children: (0, m.jsxs)('div', {
                        className: U().content,
                        children: [
                            (0, m.jsxs)('div', {
                                className: U().header,
                                children: [
                                    (0, m.jsx)(L.DZ, {
                                        variant: 'h3',
                                        size: 's',
                                        weight: 'bold',
                                        'data-test-id': B.Kq.vibeSettings.VIBE_SETTINGS_TITLE,
                                        children: (0, m.jsx)(T.A, { id: 'interface-actions.my-vibe-settings' }),
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: U().actions,
                                        children: [
                                            (0, m.jsx)(k.m_, {
                                                offsetOptions: 4,
                                                placement: 'left',
                                                text: a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                children: (0, m.jsx)(w.$, {
                                                    variant: 'outline',
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    icon: (0, m.jsx)(P.I, { variant: 'reset', size: 'xxxs' }),
                                                    onClick: v,
                                                    disabled: !!i.isMyVibe,
                                                    'aria-hidden': !!i.isMyVibe,
                                                    'aria-disabled': h,
                                                    'aria-label': a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                    ref: c,
                                                    'data-test-id': B.Kq.vibeSettings.VIBE_SETTINGS_RESET_BUTTON,
                                                }),
                                            }),
                                            (0, m.jsx)(w.$, {
                                                radius: 'round',
                                                color: 'secondary',
                                                size: 'xxs',
                                                icon: (0, m.jsx)(P.I, { variant: 'close', size: 'xxs' }),
                                                onClick: r.modal.close,
                                                'aria-label': a({ id: 'interface-actions.close-my-vibe-settings' }),
                                                ref: u,
                                                'data-test-id': B.Kq.vibeSettings.VIBE_SETTINGS_CLOSE_BUTTON,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, m.jsx)(M.C, {}),
                        ],
                    }),
                });
            });
            var W = a(4370),
                K = a(8655),
                V = a(47938),
                H = a(6900),
                Y = a(69704);
            let G = function (e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                    { theme: a } = (0, Y.W)(),
                    i = (0, f.useRef)(a);
                ((0, f.useLayoutEffect)(() => {
                    i.current = a;
                }, [a]),
                    (0, f.useLayoutEffect)(() => {
                        if (!t || 'undefined' == typeof document) return;
                        let a = (0, H.J)(e),
                            n = () => {
                                document.body.classList.contains(a) || (0, V.Z)(e);
                            };
                        n();
                        let r = new MutationObserver(() => {
                            n();
                        });
                        return (
                            r.observe(document.body, { attributes: !0, attributeFilter: ['class'] }),
                            () => {
                                (r.disconnect(), (0, V.Z)(i.current));
                            }
                        );
                    }, [e, t]));
            };
            var $ = a(97956),
                q = a(39661),
                Z = a.n(q),
                X = a(7356),
                Q = a(65338);
            let J = () => {
                var e;
                let {
                    user: t,
                    settings: a,
                    advertBanners: {
                        banners: { sideAdvertBanner: i },
                    },
                    freeAccess: n,
                } = (0, O.g)();
                return !!i.isVisible && (null == (e = a.browserInfo) || !e.isTouch) && (!t.isAuthorized || n.isFreeWebUser);
            };
            var ee = a(61166),
                et = a(95850);
            let ea = { p1: 'bwvvu', p2: 'foom', puid1: '', puid2: '' };
            var ei = a(38744),
                en = a.n(ei);
            let er = (0, h.PA)((e) => {
                    let { className: t, forwardRef: a, isWavePage: i } = e,
                        {
                            advertBanners: {
                                banners: { sideAdvertBanner: n },
                            },
                        } = (0, O.g)(),
                        { formatMessage: r } = (0, y.A)();
                    return (0, m.jsx)('section', {
                        className: (0, p.$)(en().root, t, { [en().root_vibePage]: i, [en().root_hidden]: !n.isVisible }),
                        'aria-label': r({ id: 'advert.banner' }),
                        role: 'banner',
                        ref: a,
                        children: (0, m.jsx)('div', {
                            className: en().contentWrapper,
                            children: (0, m.jsx)(et.N, {
                                className: en().content,
                                ownerId: ee.P,
                                containerId: 'adfox_173831489302952769',
                                params: ea,
                                onLoad: n.setType,
                                onError: n.toggleHasErrorTrue,
                                onNoAds: n.toggleNoAdsTrue,
                            }),
                        }),
                    });
                }),
                eo = (0, f.forwardRef)((e, t) => (0, m.jsx)(er, { forwardRef: t, ...e }));
            var es = a(38147),
                el = a(65523),
                ed = a(49518),
                ec = a(60208);
            let eu = (0, h.PA)((e) => {
                let { className: t, productionBlockId: a, testBlockId: i, onRender: n, onNoAds: r, onError: o, isAsync: s } = e,
                    { experiments: l } = (0, O.g)(),
                    { render: d } = (0, ed.s)(),
                    c = (0, ec.D)(),
                    u = (0, f.useMemo)(() => {
                        let e = l.checkExperiment($.z.WebNextAdvertTest, 'on'),
                            t = 'production' === c;
                        return e || !t ? i : a;
                    }, [c, l, a, i]),
                    _ = ''.concat(ee.l, '_').concat(u);
                return (
                    (0, f.useEffect)(() => {
                        d(
                            {
                                blockId: u,
                                renderTo: _,
                                async: s,
                                onRender: () => {
                                    null == n || n(es.h.DIRECT);
                                },
                                onError: o,
                            },
                            () => {
                                null == r || r();
                            },
                        );
                    }, [u, _, d, n, o, r, s]),
                    (0, m.jsx)('div', { id: _, className: t, tabIndex: -1, 'aria-hidden': !0 })
                );
            });
            var e_ = a(61013);
            let em = () => (30 * window.innerHeight) / 100,
                ep = (e, t) => e > 0 && t > 0;
            var eh = a(6462),
                ev = a.n(eh);
            let eb = (0, h.PA)((e) => {
                let { className: t, children: a } = e,
                    i = (0, v.usePathname)(),
                    { formatMessage: n } = (0, y.A)(),
                    { setContentRef: r, setContentRootRef: o, setSideBannerRef: s, paywallRef: l, contentScrollRef: d } = (0, R.g)(),
                    c = (0, el.U)(),
                    {
                        experiments: u,
                        user: _,
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: h, topAdvertBanner: x },
                        },
                    } = (0, O.g)(),
                    g = J(),
                    A = (i === W.Z.main.href || i === W.Z.video.href) && (u.checkExperiment($.z.WebNextNewWaveTab, 'on') || u.checkExperiment($.z.WebNextNewWaveTab, 'on1')),
                    N = h.isVisible && h.type === es.h.BRANDING,
                    C = x.isTouchTopAdvertEnabled && !l && !_.hasPlus && !N,
                    T = 'R-I-16641233-2',
                    E = ((e) => {
                        let [t, a] = (0, f.useState)(em),
                            i = (0, f.useRef)(null),
                            n = (0, f.useRef)(!1),
                            r = (0, f.useRef)(em()),
                            o = (0, f.useRef)(em()),
                            s = (0, S.c)((e) => {
                                let t = e.scrollTop,
                                    a = e.scrollHeight,
                                    i = e.clientHeight,
                                    n = o.current,
                                    r = t <= 5;
                                if (!ep(a, i)) return n;
                                let s = a - i;
                                return s <= 0 ? n : s >= n ? (r ? n : 0) : r ? n : Math.max(0, n - s);
                            }),
                            l = (0, S.c)((e) => {
                                (a(Math.round(e)), (r.current = e));
                            }),
                            d = (0, S.c)(() => {
                                o.current = em();
                            }),
                            c = (0, S.c)((e) => {
                                let t = i.current;
                                (null !== t && cancelAnimationFrame(t),
                                    (i.current = requestAnimationFrame(() => {
                                        i.current = null;
                                        let t = s(e),
                                            a = Math.abs(t - r.current),
                                            n = o.current;
                                        (0 === t || t >= n || a >= 2) && l(t);
                                    })));
                            });
                        (0, f.useLayoutEffect)(() => {
                            if (!e) {
                                let e = em();
                                ((o.current = e), l(e), (n.current = !1));
                                return;
                            }
                            if (n.current) return;
                            n.current = !0;
                            let t = em();
                            return ((o.current = t), e.scrollTop <= 50) ? void l(t) : ep(e.scrollHeight, e.clientHeight) ? void l(s(e)) : void l(t);
                        }, [e, l, s]);
                        let u = (0, f.useMemo)(
                            () =>
                                e
                                    ? (0, e_.A)(() => {
                                          (d(), c(e));
                                      }, 100)
                                    : null,
                            [e, c, d],
                        );
                        return (
                            (0, f.useEffect)(() => {
                                if (!e || !u) return;
                                c(e);
                                let t = () => {
                                    c(e);
                                };
                                e.addEventListener('scroll', t, { passive: !0 });
                                let a = new ResizeObserver(u);
                                a.observe(e);
                                let n = () => {
                                    (d(), u());
                                };
                                return (
                                    window.addEventListener('resize', n, { passive: !0 }),
                                    () => {
                                        u.cancel();
                                        let s = i.current;
                                        null !== s && (cancelAnimationFrame(s), (i.current = null));
                                        let l = em();
                                        ((r.current = l), (o.current = l), e.removeEventListener('scroll', t), a.disconnect(), window.removeEventListener('resize', n));
                                    }
                                );
                            }, [e, c, u, d]),
                            t
                        );
                    })(d),
                    B = (0, S.c)(() => {
                        c.error('Cannot render advert banner', { adBlockId: T });
                    }),
                    I = (0, b.L)(() => {
                        if (C)
                            return (0, m.jsx)('div', {
                                className: ev().adContainer,
                                'aria-label': n({ id: 'advert.banner' }),
                                role: 'banner',
                                children: (0, m.jsx)(eu, { isAsync: !1, onError: B, productionBlockId: T, testBlockId: T, className: ev().adBanner }),
                            });
                    });
                return (0, m.jsxs)('div', {
                    className: (0, p.$)(ev().root, t, { [ev().root_newVibe]: A }),
                    ref: o,
                    children: [
                        I,
                        (0, m.jsx)('main', {
                            className: (0, p.$)(ev().main, { [ev().main_newVibe]: A, [ev().main_withSideBanner]: g, [ev().withBrandedBanner]: N }),
                            style: N ? { marginBlockStart: ''.concat(E, 'px') } : void 0,
                            ref: r,
                            children: (0, m.jsx)(f.Suspense, { children: a }),
                        }),
                        g && (0, m.jsx)(eo, { className: (0, p.$)(ev().sideBanner, { [ev().sideBanner_newVibe]: A }), isWavePage: A, ref: s }),
                    ],
                });
            });
            var ex = a(57072);
            let ef = ex.f.tablet,
                eg = ex.f.xl,
                eA = (e) => window.innerWidth < (e ? eg : ef),
                eN = () => {
                    let { sideBannerRef: e } = (0, R.g)(),
                        {
                            advertBanners: {
                                banners: { sideAdvertBanner: t },
                            },
                        } = (0, O.g)(),
                        a = J(),
                        i = e ? !!(t.isVisible && e.clientWidth) : a,
                        [n, r] = (0, f.useState)(eA(i)),
                        o = (0, f.useMemo)(
                            () =>
                                (0, e_.A)(
                                    () => {
                                        r(eA(i));
                                    },
                                    100,
                                    { trailing: !1 },
                                ),
                            [r, i],
                        );
                    return (
                        (0, f.useEffect)(
                            () => (
                                window.addEventListener('resize', o),
                                o(),
                                () => {
                                    window.removeEventListener('resize', o);
                                }
                            ),
                            [o],
                        ),
                        n
                    );
                };
            var eC = a(631);
            let ey = { pp: 'g', ps: 'clni', p2: 'joqc', puid1: '', puid2: '', puid3: '' },
                eT = 'adfox_175861261312993498';
            var eE = a(82712),
                eB = (function (e) {
                    return ((e.PLAYER = 'branded_player'), e);
                })({});
            let eS = (e) =>
                    (0, eE.m)(e) &&
                    e.type === eB.PLAYER &&
                    'object' == typeof e.payload &&
                    null !== e.payload &&
                    !Array.isArray(e.payload) &&
                    'thumb' in e.payload &&
                    ((e) =>
                        !!(
                            'object' == typeof e &&
                            null !== e &&
                            'href' in e &&
                            'string' == typeof e.href &&
                            'width' in e &&
                            'number' == typeof e.width &&
                            'height' in e &&
                            'number' == typeof e.height
                        ))(e.payload.thumb) &&
                    (!('progressBar' in e.payload) ||
                        null === e.payload.progressBar ||
                        ((e) => !!('object' == typeof e && null !== e && 'color' in e && 'string' == typeof e.color))(e.payload.progressBar)) &&
                    'modal' in e.payload &&
                    (null === e.payload.modal ||
                        ((e) =>
                            !!(
                                'object' == typeof e &&
                                null !== e &&
                                'imageUri' in e &&
                                'string' == typeof e.imageUri &&
                                'content' in e &&
                                'string' == typeof e.content &&
                                'primaryHref' in e &&
                                'string' == typeof e.primaryHref &&
                                'shouldShowSecondaryButton' in e &&
                                'boolean' == typeof e.shouldShowSecondaryButton &&
                                'secondaryText' in e &&
                                'string' == typeof e.secondaryText
                            ))(e.payload.modal)) &&
                    (!('disclaimer' in e.payload) ||
                        null === e.payload.disclaimer ||
                        ((e) => !!('object' == typeof e && null !== e && 'advertiser' in e && 'string' == typeof e.advertiser && 'token' in e && 'string' == typeof e.token))(
                            e.payload.disclaimer,
                        )),
                eI = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,
                ew = (0, h.PA)(() => {
                    let {
                            advertBanners: {
                                banners: { brandedPlayerBanner: e },
                            },
                        } = (0, O.g)(),
                        t = (0, S.c)(() => {
                            e.setType(es.h.BRANDING);
                        }),
                        a = (0, S.c)((t) => {
                            (0, eC.f)(t, eT, eS) &&
                                e.setData(
                                    ((e) => ({
                                        thumb: { href: e.thumb.href, width: e.thumb.width, height: e.thumb.height },
                                        progressBar: e.progressBar ? { color: ((e) => (eI.test(e) ? e : void 0))(e.progressBar.color) } : null,
                                        modal: e.modal
                                            ? {
                                                  imageUri: e.modal.imageUri,
                                                  content: e.modal.content,
                                                  primaryHref: e.modal.primaryHref,
                                                  shouldShowSecondaryButton: e.modal.shouldShowSecondaryButton,
                                                  secondaryText: e.modal.secondaryText,
                                              }
                                            : null,
                                        disclaimer: e.disclaimer ? { advertiser: e.disclaimer.advertiser, token: e.disclaimer.token } : null,
                                    }))(t.data.payload),
                                );
                        });
                    return ((0, f.useEffect)(
                        () => () => {
                            e.reset();
                        },
                        [e],
                    ),
                    (0, f.useEffect)(
                        () => (
                            window.addEventListener('message', a),
                            () => {
                                window.removeEventListener('message', a);
                            }
                        ),
                        [a],
                    ),
                    e.isVisible)
                        ? (0, m.jsx)(et.N, { ownerId: ee.P, containerId: eT, params: ey, onLoad: t, onError: e.toggleHasErrorTrue, onNoAds: e.toggleNoAdsTrue })
                        : null;
                });
            var eP = a(51318),
                ej = a(17071),
                ek = a(38860),
                eL = a(5915),
                eR = a(90688),
                eD = a(56049),
                eO = a(26208),
                eM = a(43484),
                eF = a.n(eM),
                eU = a(19934);
            let ez = (0, h.PA)((e) => {
                    let { advertData: t } = e,
                        {
                            settings: { isMobile: a },
                        } = (0, O.g)(),
                        { formatMessage: i } = (0, y.A)(),
                        n = !!t.advertiserInfoUrl || !!t.clientLegalInfo,
                        r = (0, f.useCallback)(() => {
                            window.open(t.advertiserInfoUrl, '_blank', 'noreferrer noopener');
                        }, [t.advertiserInfoUrl]);
                    return n
                        ? (0, m.jsxs)(eU.W1, {
                              className: eF().contextMenuButton,
                              size: 'xxs',
                              icon: (0, m.jsx)(P.I, { size: 'xxs', variant: 'more', className: eF().contextMenuIcon }),
                              isMobile: a,
                              ariaLabel: i({ id: 'interface-actions.context-menu' }),
                              children: [
                                  t.clientLegalInfo && (0, m.jsx)(L.HL, { variant: 'div', size: 's', className: eF().contextMenuHeader, children: t.clientLegalInfo }),
                                  t.advertiserInfoUrl &&
                                      (0, m.jsx)(eU.Dr, {
                                          onClick: r,
                                          icon: (0, m.jsx)(P.I, { variant: 'info', size: 'xxs' }),
                                          children: (0, m.jsx)(T.A, { id: 'ads.about-advertiser' }),
                                      }),
                              ],
                          })
                        : null;
                }),
                eW = (0, h.PA)((e) => {
                    var t, a, i;
                    let { className: n } = e,
                        { advert: r } = (0, O.g)();
                    return r.isAdvertDisabled(eO.f.AUDIO) || !(r.data && r.isAudioAdvert)
                        ? null
                        : (0, m.jsx)('div', {
                              className: n,
                              children: (0, m.jsx)(eD.b, {
                                  data: r.data,
                                  mediaContent: (0, m.jsxs)('div', {
                                      className: eF().imageContainer,
                                      children: [
                                          (0, m.jsx)(eR._V, {
                                              className: (0, p.$)(eF().image, { [eF().image_fallback]: !(null == (t = r.data) ? void 0 : t.iconSrc) }),
                                              'aria-hidden': !0,
                                              fit: 'cover',
                                              src: null == (a = r.data) ? void 0 : a.iconSrc,
                                              fallbackIconVariant: 'picture',
                                              alt: '',
                                          }),
                                          (0, m.jsx)(eR._V, {
                                              className: eF().backgroundImage,
                                              'aria-hidden': !0,
                                              fit: 'cover',
                                              src: null == (i = r.data) ? void 0 : i.iconSrc,
                                              fallbackIconVariant: 'picture',
                                              alt: '',
                                          }),
                                          (0, m.jsx)(ez, { advertData: r.data }),
                                      ],
                                  }),
                                  linkClassName: eF().linkButton,
                              }),
                          });
                });
            var eK = a(24437),
                eV = a(44164),
                eH = a.n(eV),
                eY = a(7555),
                eG = a(73170),
                e$ = a(78275),
                eq = a(54112),
                eZ = a(7123),
                eX = a(56425),
                eQ = a(35402),
                eJ = a(13315),
                e0 = a(31941),
                e1 = a.n(e0);
            let e2 = (0, h.PA)((e) => {
                let { className: t, thumbData: a, onThumbAction: i } = e,
                    { sonataState: n } = (0, O.g)(),
                    { formatMessage: r } = (0, y.A)(),
                    [o, s] = (0, f.useState)(null),
                    [l, d] = (0, f.useState)(null),
                    c = (0, f.useRef)(null),
                    u = (0, f.useRef)(null),
                    _ = (0, S.c)(() => {
                        n.status === eZ.MT.PLAYING ? null == o || o.play() : null == o || o.pause();
                    });
                ((0, f.useEffect)(() => {
                    if (!a) return;
                    if ((0, eJ.J)(a.href)) return void d(a.href);
                    let e = eX.z[a.href];
                    e
                        ? e().then((e) => {
                              (0, eJ.J)(e) ? d(e) : d(''.concat(window.location.origin).concat(e));
                          })
                        : d(a.href);
                }, [a]),
                    (0, f.useEffect)(() => {
                        o && (o.setUseFrameInterpolation(!1), o.setRenderConfig({ devicePixelRatio: 0.1 }));
                    }, [o]),
                    (0, f.useEffect)(() => {
                        if (o)
                            return (
                                o.addEventListener('load', _),
                                () => {
                                    o.removeEventListener('load', _);
                                }
                            );
                    }, [o, _, n.status]),
                    (0, f.useEffect)(() => {
                        _();
                    }, [o, _, n.status]),
                    (0, f.useEffect)(
                        () => () => {
                            u.current && clearTimeout(u.current);
                        },
                        [],
                    ));
                let h = (0, S.c)(() => {
                        (u.current && (clearTimeout(u.current), (u.current = null)), null == i || i());
                    }),
                    v = (0, S.c)(() => {
                        i &&
                            (u.current && clearTimeout(u.current),
                            (u.current = setTimeout(() => {
                                (null == i || i(), (u.current = null));
                            }, 800)));
                    }),
                    x = (0, S.c)(() => {
                        u.current && (clearTimeout(u.current), (u.current = null));
                    }),
                    g = (0, b.L)(() => {
                        if (a) return { '--thumb-width': ''.concat(a.width, 'px'), '--thumb-height': ''.concat(a.height, 'px'), '--thumb-cursor': i ? 'pointer' : 'auto' };
                    });
                return l
                    ? i
                        ? (0, m.jsx)('div', {
                              className: e1().root,
                              style: g,
                              children: (0, m.jsx)(w.$, {
                                  ref: c,
                                  className: (0, p.$)(e1().container, t),
                                  onClick: h,
                                  onMouseEnter: v,
                                  onMouseLeave: x,
                                  withRipple: !1,
                                  'aria-label': r({ id: 'branded-player.branding-integration' }),
                                  'data-test-id': B.OA.customPlayerThumb.CUSTOM_PLAYER_THUMB_BUTTON,
                                  children: (0, m.jsx)(eQ.j, { src: l, loop: !0, dotLottieRefCallback: s, layout: { align: [0, 1] } }, l),
                              }),
                          })
                        : (0, m.jsx)('div', {
                              className: e1().root,
                              style: g,
                              children: (0, m.jsx)('div', {
                                  ref: c,
                                  className: (0, p.$)(e1().container, t),
                                  children: (0, m.jsx)(eQ.j, { src: l, loop: !0, dotLottieRefCallback: s, layout: { align: [0, 1] } }, l),
                              }),
                          })
                    : null;
            });
            var e5 = a(34712),
                e4 = a(78940),
                e8 = a(30282),
                e9 = a(34194),
                e3 = a.n(e9);
            let e6 = (0, h.PA)((e) => {
                var t;
                let { modal: a, disclaimer: i } = e,
                    {
                        paywall: n,
                        experiments: r,
                        advertBanners: {
                            banners: { brandedPlayerBanner: o },
                        },
                    } = (0, O.g)(),
                    { contentRootRef: s } = (0, R.g)(),
                    { formatMessage: l } = (0, y.A)(),
                    [d, c] = (0, f.useState)(!1),
                    u = r.checkExperiment($.z.WebNextBrandedPlayerErids, 'on'),
                    _ = (0, e4.Z)(a.primaryHref),
                    p = (0, S.c)((e) => {
                        var t, a;
                        null == (t = (a = o.modal).onOpenChange) || t.call(a, e);
                    });
                ((e) => {
                    let { enabled: t, onChange: a } = e,
                        i = (0, v.usePathname)();
                    (0, f.useRef)(i);
                    let n = (0, S.c)(a);
                    return (
                        (0, f.useEffect)(() => {}, [t, n, i]),
                        (0, f.useEffect)(() => {
                            if (!t || !e8.NN) return;
                            let e = window.navigation;
                            if (e)
                                return (
                                    e.addEventListener('navigate', n),
                                    () => {
                                        e.removeEventListener('navigate', n);
                                    }
                                );
                        }, [t, n])
                    );
                })({ enabled: o.modal.isOpened, onChange: o.modal.close });
                let h = { '--modal-bottom-offset': ''.concat(null == (t = o.data) ? void 0 : t.thumb.height, 'px') };
                return (0, m.jsxs)(j.a, {
                    size: 'fitContent',
                    placement: 'default',
                    open: o.modal.isOpened,
                    onOpenChange: p,
                    className: e3().root,
                    contentClassName: e3().modalContent,
                    portalNode: s,
                    showHeader: !1,
                    closeOnOutsidePress: !1,
                    lockScroll: !1,
                    withOverlay: !1,
                    enableSwipe: !0,
                    style: h,
                    'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL,
                    children: [
                        (0, m.jsxs)('header', {
                            children: [
                                a.imageUri && (0, m.jsx)(eR._V, { src: a.imageUri, className: e3().image, 'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL_IMAGE }),
                                (0, m.jsx)(w.$, {
                                    className: e3().closeButton,
                                    color: 'primary',
                                    variant: 'text',
                                    radius: 'round',
                                    size: 'xxs',
                                    onClick: o.modal.close,
                                    icon: (0, m.jsx)(P.I, { variant: 'close', size: 'xs' }),
                                    'aria-label': l({ id: 'interface-actions.close' }),
                                    'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL_CLOSE_BUTTON,
                                }),
                            ],
                        }),
                        (0, m.jsx)(L.HL, {
                            variant: 'span',
                            className: e3().content,
                            lineClamp: 2,
                            'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL_CONTENT_TEXT,
                            children: a.content,
                        }),
                        u &&
                            i &&
                            (0, m.jsxs)(e5.AM, {
                                placement: 'top-start',
                                open: d,
                                onOpenChange: c,
                                offsetOptions: 8,
                                transform: !1,
                                children: [
                                    (0, m.jsxs)(w.$, {
                                        className: e3().advDisclaimerTrigger,
                                        variant: 'text',
                                        color: 'secondary',
                                        withHover: !1,
                                        withRipple: !1,
                                        'data-test-id': B.OA.playerBranding.ADVERT_DISCLAIMER_TRIGGER_BUTTON,
                                        children: [
                                            (0, m.jsx)(T.A, { id: 'ads.ad' }),
                                            (0, m.jsx)(P.I, { className: e3().advDisclaimerTriggerIcon, variant: 'moreOutlined', size: 'xxxs' }),
                                        ],
                                    }),
                                    (0, m.jsx)(e5.hl, {
                                        className: e3().advDisclaimerPopover,
                                        children: (0, m.jsx)(L.HL, {
                                            className: e3().advDisclaimerText,
                                            variant: 'p',
                                            type: 'text',
                                            size: 'xs',
                                            weight: 'medium',
                                            'data-test-id': B.OA.playerBranding.ADVERT_DISCLAIMER_TEXT,
                                            children: (0, m.jsx)(T.A, { id: 'ads.disclaimer', values: { advertiser: i.advertiser, eridToken: i.token } }),
                                        }),
                                    }),
                                ],
                            }),
                        (0, m.jsxs)('div', {
                            className: e3().actions,
                            children: [
                                (0, m.jsx)(w.$, {
                                    size: 's',
                                    color: 'primary',
                                    variant: 'default',
                                    radius: 'xxxl',
                                    onClick: _,
                                    className: e3().button,
                                    'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL_PRIMARY_BUTTON,
                                    children: (0, m.jsx)(L.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        lineClamp: 1,
                                        children: (0, m.jsx)(T.A, { id: 'branded-player.to-website' }),
                                    }),
                                }),
                                a.shouldShowSecondaryButton &&
                                    (0, m.jsx)(w.$, {
                                        size: 's',
                                        color: 'secondary',
                                        variant: 'default',
                                        radius: 'xxxl',
                                        onClick: n.openModal,
                                        className: e3().button,
                                        'data-test-id': B.OA.playerBranding.BRANDED_PLAYER_MODAL_SECONDARY_BUTTON,
                                        children: (0, m.jsx)(L.HL, {
                                            variant: 'span',
                                            size: 'm',
                                            lineClamp: 1,
                                            children: a.secondaryText || (0, m.jsx)(T.A, { id: 'branded-player.hide' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var e7 = a(91467),
                te = a(97361),
                tt = a(9630),
                ta = a(71774),
                ti = a(11518),
                tn = a.n(ti),
                tr = a(27723),
                to = a(54965),
                ts = a(91641),
                tl = a(39901),
                td = a.n(tl);
            let tc = (e) => {
                let { progress: t, position: a, duration: i, timecodeClassName: n, currentTimecodeClassName: r, progressElementWidth: o, shouldHoldTimecode: s } = e,
                    l = (0, te.P)(a),
                    d = (0, te.P)(i),
                    c = (0, f.useRef)(null),
                    [u, _] = (0, f.useState)(0),
                    h = (0, to.E)(Math.round(i), Math.round(i));
                (0, f.useEffect)(() => {
                    c.current && _(Math.round(c.current.getBoundingClientRect().width));
                }, [h.length, o]);
                let v = Math.round((t / 100) * o),
                    x = 0 !== o ? o - u : 0,
                    g = Math.min(Math.max(v - u / 2, 0), x),
                    A = (0, b.L)(() => {
                        if (!s) return { '--timecode-position': ''.concat(g, 'px') };
                    });
                return (0, m.jsxs)(m.Fragment, {
                    children: [
                        (0, m.jsx)(ts.d, {
                            role: 'text',
                            'aria-label': d,
                            value: h,
                            variant: 'end',
                            className: (0, p.$)(td().timecode, n, td().timecode_end, { [td().timecode_end_hidden]: !(v < x - u / 2) }),
                        }),
                        (0, m.jsx)(ts.d, {
                            role: 'text',
                            'aria-label': l,
                            style: A,
                            ref: c,
                            value: (0, to.E)(Math.round(a), Math.round(i)),
                            variant: 'start',
                            className: (0, p.$)(td().timecode, td().timecode_current, n, r, {
                                [td().timecode_current_animation]: u > 0,
                                [td().timecode_current_hidden]: s && !(v > 2 * u),
                            }),
                        }),
                    ],
                });
            };
            var tu = a(85737),
                t_ = a.n(tu);
            let tm = (0, h.PA)((e) => {
                    let { progress: t, position: a, duration: i, progressElementWidth: n, hasCustomThumb: r, customThumbHeight: o } = e,
                        { experiments: s } = (0, O.g)();
                    return s.checkExperiment($.z.WebNextPlayerTimecodeTooltip, 'on')
                        ? (0, m.jsx)(tr.u, {
                              className: (0, p.$)(t_().timecodeTooltip, t_().important),
                              progress: t,
                              position: a,
                              duration: i,
                              progressElementWidth: n,
                              offset: o,
                          })
                        : (0, m.jsx)(tc, {
                              currentTimecodeClassName: r ? void 0 : (0, p.$)(t_().timecodeGroupCurrent, t_().important),
                              timecodeClassName: t_().timecodeGroup,
                              progress: t,
                              position: a,
                              duration: i,
                              progressElementWidth: n,
                              shouldHoldTimecode: r,
                          });
                }),
                tp = (0, h.PA)((e) => {
                    var t, a, i, n, r, o, s;
                    let {
                            sliderClassName: l,
                            disabled: d,
                            isMobile: c,
                            progressbarClassName: u,
                            thumbClassName: _,
                            showThumbVariant: h,
                            withTimecode: v,
                            sonataPlaybackId: x,
                        } = e,
                        g = (0, tt.e)(),
                        A = null == g ? void 0 : g.getState(x),
                        N = (0, f.useRef)(!1),
                        {
                            advert: C,
                            sonataState: T,
                            settings: E,
                            advertBanners: {
                                banners: { brandedPlayerBanner: I },
                            },
                        } = (0, O.g)(),
                        { formatMessage: w } = (0, y.A)(),
                        P = (0, e7.r)(),
                        [j, k] = (0, f.useState)(T.position),
                        [L, R] = (0, f.useState)(T.duration),
                        D = (0, te.P)(Math.round(null != j ? j : 0)),
                        M = j && L ? (100 * Math.min(j, L)) / L : 0,
                        F = (0, f.useRef)(null),
                        [U, z] = (0, f.useState)(0),
                        W = U > 0,
                        { state: K, toggleTrue: V, toggleFalse: H } = (0, e$.e)(!1),
                        { state: Y, toggleTrue: G, toggleFalse: $ } = (0, e$.e)(!1),
                        { isVisibilityRestored: q } = (() => {
                            let { state: e, toggleTrue: t, toggleFalse: a } = (0, e$.e)(!1);
                            return (
                                (0, f.useEffect)(() => {
                                    let e = new AbortController();
                                    return (
                                        document.addEventListener(
                                            'visibilitychange',
                                            () => {
                                                document.hidden || t();
                                            },
                                            { signal: e.signal },
                                        ),
                                        () => {
                                            e.abort();
                                        }
                                    );
                                }, [t]),
                                (0, f.useEffect)(() => {
                                    if (!e) return;
                                    let t = requestAnimationFrame(() => {
                                        a();
                                    });
                                    return () => {
                                        cancelAnimationFrame(t);
                                    };
                                }, [e, a]),
                                { isVisibilityRestored: e }
                            );
                        })(),
                        Z = (0, b.L)(() => {
                            var e, t;
                            return I.isVisible && (null == (e = I.data) ? void 0 : e.thumb)
                                ? { thumb: I.data.thumb, onThumbAction: I.modal.open }
                                : E.selectedThumbId && E.selectedThumbId !== ta.T.DEFAULT
                                  ? { thumb: null == (t = (0, eX.r)(w).get(E.selectedThumbId)) ? void 0 : t.thumb }
                                  : void 0;
                        });
                    ((0, f.useEffect)(() => {
                        (null == g ? void 0 : g.state.playerState.status.value) === eZ.MT.PLAYING && $();
                    }, [$, null == g ? void 0 : g.state.playerState.status.value]),
                        (0, f.useEffect)(() => {
                            let e = null == g ? void 0 : g.state.queueState.currentEntity.onChange(G);
                            return (
                                $(),
                                () => {
                                    null == e || e();
                                }
                            );
                        }, [G, $, null == g ? void 0 : g.state.queueState.currentEntity]));
                    let X = (0, S.c)((e, t) => {
                            C.isAdvertShown || ((N.current = !t), t ? null == g || g.setProgress(e, x) : k(e));
                        }),
                        Q = (0, S.c)((e, t) => {
                            null !== e && null !== t && (e === 1 / 0 ? (R(0), k(0)) : (R(e), N.current || k(t)));
                        });
                    ((0, f.useEffect)(() => {
                        x || Q(T.duration, T.position);
                    }, [T.duration, T.position, Q, x]),
                        (0, f.useEffect)(() => {
                            var e;
                            if (!x) return;
                            let t =
                                null == A || null == (e = A.playerState)
                                    ? void 0
                                    : e.progress.onChange((e) => {
                                          e && Q(e.duration, e.position);
                                      });
                            return () => {
                                null == t || t();
                            };
                        }, [x, null == A || null == (t = A.playerState) ? void 0 : t.progress, Q]),
                        (0, f.useEffect)(() => {
                            var e;
                            let t =
                                null == P || null == (e = P.audioAdvertPlayback)
                                    ? void 0
                                    : e.state.playerState.progress.onChange((e) => {
                                          e && C.isAdvertShown && Q(e.duration, e.position);
                                      });
                            return () => {
                                null == t || t();
                            };
                        }, [null == P || null == (a = P.audioAdvertPlayback) ? void 0 : a.state.playerState.progress, Q, C.isAdvertShown]));
                    let J = (M / 100) * U - 6;
                    (0, f.useEffect)(() => {
                        let e = new ResizeObserver(() => {
                            var e, t;
                            z(Math.round(null != (t = null == (e = F.current) ? void 0 : e.clientWidth) ? t : 0));
                        });
                        return (
                            F.current && e.observe(F.current),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, []);
                    let ee = {
                        '--size-thumb': ''.concat(12, 'px'),
                        '--track-progress': ''.concat(M, '%'),
                        '--thumb-position': ''.concat(J, 'px'),
                        '--progress-bar-color': I.isVisible ? (null == (n = I.data) || null == (i = n.progressBar) ? void 0 : i.color) : void 0,
                        ...((Y || q) && { '--transition-disabled': 'none' }),
                    };
                    return (0, m.jsxs)('div', {
                        className: (0, p.$)(tn().root, { [tn().root_focusVisible]: K, [tn().root_isPlayingTrack]: !C.isAdvertShown }),
                        style: ee,
                        'data-test-id': B.Kq.changeTimecode.TIMECODE_WRAPPER,
                        children: [
                            !c &&
                                v &&
                                W &&
                                (0, m.jsx)(tm, {
                                    progress: M,
                                    position: null != j ? j : 0,
                                    duration: null != L ? L : 0,
                                    progressElementWidth: U,
                                    hasCustomThumb: !!Z,
                                    customThumbHeight: null != (s = null == Z || null == (r = Z.thumb) ? void 0 : r.height) ? s : 0,
                                }),
                            (0, m.jsx)('div', { ref: F, className: (0, p.$)(tn().progressbar, u) }),
                            W && !Z && (0, m.jsx)('div', { className: (0, p.$)(tn().thumb, _) }),
                            Z &&
                                (0, m.jsx)(e2, {
                                    className: tn().brandedThumb,
                                    thumbData: null == Z ? void 0 : Z.thumb,
                                    onThumbAction: null == Z ? void 0 : Z.onThumbAction,
                                }),
                            (null == (o = I.data) ? void 0 : o.modal) && (0, m.jsx)(e6, { modal: I.data.modal, disclaimer: I.data.disclaimer }),
                            (0, m.jsx)(eq.A, {
                                'aria-valuetext': D,
                                onClick: H,
                                onBlur: H,
                                onFocus: V,
                                className: (0, p.$)(tn().slider, tn().important, l),
                                disabled: d || C.isAdvertShown,
                                'aria-label': w({ id: 'player-actions.timecode-control' }),
                                showThumbVariant: h,
                                onChange: X,
                                maxValue: L ? Math.round(L) : 0,
                                mode: 'deferred',
                                value: Math.round(null != j ? j : 0),
                                trackSize: 's',
                                thumbSize: 's',
                                'data-test-id': B.Kq.changeTimecode.TIMECODE_SLIDER,
                            }),
                            (0, m.jsx)('div', { className: tn().backgroundProgressbar }),
                        ],
                    });
                });
            var th = a(59717),
                tv = a(86200),
                tb = a(8641),
                tx = a(17743),
                tf = a(16208),
                tg = a(48215),
                tA = a(15232),
                tN = a(1829),
                tC = a(52726),
                ty = a(35262),
                tT = a(81877),
                tE = a(49738),
                tB = a(63955),
                tS = a(64014),
                tI = a(64546);
            let tw = 'player-region';
            var tP = a(92644),
                tj = a(52032),
                tk = a.n(tj);
            let tL = (e) => {
                    let { className: t, ariaLabel: a, onClick: i, forwardRef: n } = e;
                    return (0, m.jsx)('div', {
                        ref: n,
                        className: (0, p.$)(tk().root, t),
                        children: (0, m.jsx)(w.$, {
                            className: tk().button,
                            radius: 'round',
                            size: 's',
                            color: 'secondary',
                            withRipple: !1,
                            'aria-label': a,
                            icon: (0, m.jsx)(P.I, { variant: 'fullscreen', size: 'xs' }),
                            onClick: i,
                            'data-test-id': B.e8.player.FULLSCREEN_PLAYER_BUTTON,
                        }),
                    });
                },
                tR = (0, f.forwardRef)((e, t) => (0, m.jsx)(tL, { forwardRef: t, ...e }));
            // for PulseSync: BEGIN native pulseSyncPlayerTooltip helper
            var pulseSyncPlayerTooltip = a(94398);
            // for PulseSync: END native pulseSyncPlayerTooltip helper
            var tD = a(58292),
                tO = a(4887),
                tM = a.n(tO);
            // for PulseSync: BEGIN native pulseSyncPlayerReact helper
            const pulseSyncPlayerReact = f;
            // for PulseSync: END native pulseSyncPlayerReact helper
            // for PulseSync: BEGIN native pulseSyncPlayerJsx helper
            const pulseSyncPlayerJsx = m;
            // for PulseSync: END native pulseSyncPlayerJsx helper
            // for PulseSync: BEGIN native pulseSyncPlayerIntl helper
            const pulseSyncPlayerIntl = y;
            // for PulseSync: END native pulseSyncPlayerIntl helper
            // for PulseSync: BEGIN native pulseSyncPlayerButton helper
            const pulseSyncPlayerButton = w;
            // for PulseSync: END native pulseSyncPlayerButton helper
            // for PulseSync: BEGIN native pulseSyncPlayerIcon helper
            const pulseSyncPlayerIcon = P;
            // for PulseSync: END native pulseSyncPlayerIcon helper
            // for PulseSync: BEGIN native pulseSyncNormalizeStationText helper
            const pulseSyncNormalizeStationText = (e) =>
                String(e ?? '')
                    .trim()
                    .toLowerCase()
                    .replace(/\s+/g, ' ');
            // for PulseSync: END native pulseSyncNormalizeStationText helper
            // for PulseSync: BEGIN native pulseSyncStationNamesMatch helper
            const pulseSyncStationNamesMatch = (e, t) => {
                const a = pulseSyncNormalizeStationText(e),
                    i = pulseSyncNormalizeStationText(t);
                return !!a && !!i && (a.includes(i) || i.includes(a));
            };
            // for PulseSync: END native pulseSyncStationNamesMatch helper
            // for PulseSync: BEGIN native pulseSyncFindLocalStation helper
            const pulseSyncFindLocalStation = (e, t, a) => {
                const i = pulseSyncNormalizeStationText(e?.configuration?.glagolDeviceId);
                if (i) {
                    const e = t.find((e) => !a.has(e) && pulseSyncNormalizeStationText(e?.deviceId) === i);
                    if (e) return e;
                }
                const n = pulseSyncNormalizeStationText(e?.configuration?.platform);
                return n
                    ? (t.find((t) => !a.has(t) && pulseSyncNormalizeStationText(t?.platform) === n && pulseSyncStationNamesMatch(e?.name, t?.name ?? t?.instanceName)) ??
                          null)
                    : null;
            };
            // for PulseSync: END native pulseSyncFindLocalStation helper
            // for PulseSync: BEGIN native pulseSyncBuildCastDeviceRows helper
            const pulseSyncBuildCastDeviceRows = (e = [], t = []) => {
                const a = new Set();
                return e.map((e) => {
                    const i = pulseSyncFindLocalStation(e, t, a);
                    return (
                        i && a.add(i),
                        {
                            accountSpeaker: e,
                            localSpeaker: i ?? void 0,
                            canUseLocal: !!i,
                        }
                    );
                });
            };
            // for PulseSync: END native pulseSyncBuildCastDeviceRows helper
            // for PulseSync: BEGIN native pulseSyncGetCastDevicePlatform helper
            const pulseSyncGetCastDevicePlatform = (e) =>
                pulseSyncNormalizeStationText(
                    e?.accountSpeaker?.configuration?.platform ??
                        e?.accountSpeaker?.configuration?.quasarInfo?.platform ??
                        e?.localSpeaker?.platform ??
                        e?.localSpeaker?.txt?.platform,
                );
            // for PulseSync: END native pulseSyncGetCastDevicePlatform helper
            // for PulseSync: BEGIN native pulseSyncGetCastDeviceIconKind helper
            const pulseSyncGetCastDeviceIconKind = (e) => {
                if (e?.isThisDevice) return 'computer';
                const t = pulseSyncGetCastDevicePlatform(e);
                const a = {
                    yandexstation: 'station',
                    yandexstation_2: 'station',
                    yandexmidi: 'station2',
                    yandexmini: 'mini',
                    yandexmini_2: 'mini',
                    yandexmicro: 'mini',
                    yandexmodule: 'module',
                    yandexmodule_2: 'module',
                    yandex_tv: 'tv',
                    saturn: 'chiron',
                    cucumber: 'cucumber',
                    bergamot: 'mini',
                    plum: 'mini',
                    orion: 'station',
                    monet: 'tv',
                    magritte: 'tv',
                    goya: 'tv',
                };
                if (a[t]) return a[t];
                if (/computer|desktop|windows|win32|darwin|mac|linux|electron/.test(t)) return 'computer';
                if (/chiron/.test(t)) return 'chiron';
                if (/cucumber/.test(t)) return 'cucumber';
                if (/mini/.test(t)) return 'mini';
                if (/station[_-]?2|station2|yandexstation[_-]?2|yandex_station[_-]?2/.test(t)) return 'station2';
                return 'station';
            };
            // for PulseSync: END native pulseSyncGetCastDeviceIconKind helper
            // for PulseSync: BEGIN native pulseSyncCastDeviceIconPath helper
            const pulseSyncCastDeviceIconPath = {
                computer:
                    'm14.6,5c1.1024,0 2.01,-0.0016 2.7373,0.0772 0.7461,0.0808 1.4215,0.2556 2.0147,0.6865 0.3394,0.2466 0.6381,0.5453 0.8847,0.8848 0.431,0.5931 0.6057,1.2686 0.6866,2.0146 0.0787,0.7273 0.0771,1.6349 0.0771,2.7373v0.1992c0,1.1024 0.0016,2.01 -0.0771,2.7373 -0.0809,0.7461 -0.2556,1.4215 -0.6866,2.0147 -0.1727,0.2377 -0.3718,0.4545 -0.5918,0.6484h3.3555v2h-22v-2h3.3555c-0.2199,-0.1939 -0.419,-0.4107 -0.5918,-0.6484 -0.4309,-0.5932 -0.6057,-1.2686 -0.6865,-2.0147 -0.0787,-0.7273 -0.0772,-1.6349 -0.0772,-2.7373v-0.1992c0,-1.1024 -0.0016,-2.01 0.0772,-2.7373 0.0808,-0.7461 0.2556,-1.4215 0.6865,-2.0146 0.2466,-0.3394 0.5453,-0.6381 0.8848,-0.8848 0.5932,-0.4309 1.2686,-0.6057 2.0146,-0.6865 0.7273,-0.0787 1.6349,-0.0772 2.7373,-0.0772h5.1992zM9.4008,7c-1.1472,0 -1.9278,0.001 -2.5225,0.0654 -0.5758,0.0624 -0.8583,0.1744 -1.0537,0.3164 -0.1697,0.1233 -0.3191,0.2727 -0.4424,0.4424 -0.142,0.1954 -0.254,0.4779 -0.3164,1.0537 -0.0644,0.5946 -0.0654,1.3754 -0.0654,2.5225v0.1992c0,1.1471 0.001,1.9278 0.0654,2.5225 0.0624,0.5758 0.1744,0.8583 0.3164,1.0537 0.1233,0.1697 0.2727,0.3191 0.4424,0.4424 0.1954,0.1419 0.4779,0.254 1.0537,0.3164 0.5947,0.0644 1.3753,0.0654 2.5225,0.0654h5.1992c1.1472,0 1.9278,-0.001 2.5225,-0.0654 0.5758,-0.0624 0.8583,-0.1745 1.0537,-0.3164 0.1697,-0.1234 0.3191,-0.2727 0.4424,-0.4424 0.1419,-0.1954 0.254,-0.4779 0.3164,-1.0537 0.0644,-0.5947 0.0654,-1.3754 0.0654,-2.5225v-0.1992c0,-1.1471 -0.001,-1.9278 -0.0654,-2.5225 -0.0624,-0.5758 -0.1745,-0.8583 -0.3164,-1.0537 -0.1233,-0.1697 -0.2727,-0.3191 -0.4424,-0.4424 -0.1954,-0.142 -0.4779,-0.254 -1.0537,-0.3164 -0.5947,-0.0644 -1.3753,-0.0654 -2.5225,-0.0654h-5.1992z',
                module: 'M15.16 3.75L1 11.3l7.84 4.25L23 8l-7.84-4.25zM1 12.95v3.3l7.84 4.25L23 12.95v-3.3L8.84 17.2l-2.6-1.41V17L3.44 15.5v-1.22L1 12.95z',
                tv: 'M19.6 6.4v7.2H4.4V6.4h15.2zM2 4h2.4h15.2H22v2.4v7.2V16h-2.4H4.4H2v-2.4v-7.2V4zm5 16.2h10v-2.4H7v2.4z',
                hub: 'M12 5.13l6.6 4.4v9.07h-4.35v-6.1h-4.5v6.1H5.4V9.53l6.6-4.4zM9.75 21H5.4H3v-2.4V8.25l9-6l9 6V18.6V21h-2.4h-4.35h-4.5z',
                station:
                    'm16.454,3.4996c0,1.23 -1.9942,2.2271 -4.4542,2.2271 -2.46,0 -4.4542,-0.9971 -4.4542,-2.2271s1.9942,-2.2271 4.4542,-2.2271c2.46,0 4.4542,0.9971 4.4542,2.2271zM18.7659,18.3616c0.2514,-0.4236 0.2331,-1.0072 0.2331,-2.236v-10.066c0,-0.1388 -0.0361,-0.2752 -0.1048,-0.3958s-0.1675,-0.2213 -0.2868,-0.2921c-0.1194,-0.0708 -0.2551,-0.1094 -0.3939,-0.112 -0.1387,-0.0025 -0.2758,0.0311 -0.3976,0.0975l-0.0704,0.0384c-3.0073,1.6403 -4.3768,2.4605 -5.7462,2.4605 -1.3695,0 -2.739,-0.8202 -5.7463,-2.4605l-0.0704,-0.0384c-0.1218,-0.0665 -0.2589,-0.1001 -0.3976,-0.0975 -0.1388,0.0025 -0.2745,0.0411 -0.3938,0.112 -0.1193,0.0708 -0.2182,0.1715 -0.2869,0.2921 -0.0687,0.1206 -0.1048,0.257 -0.1048,0.3958v10.066c0,1.229 -0.0183,1.8126 0.2331,2.2361 0.2514,0.4235 0.7725,0.6869 1.8514,1.2754 2.5725,1.4032 3.7439,2.1048 4.9153,2.1047 1.1712,0 2.3425,-0.7015 4.9142,-2.1043 1.0795,-0.5888 1.6008,-0.8523 1.8523,-1.2759z',
                station2:
                    'm8.4897,3.8078c-0.4164,0.1864 -0.7401,0.3313 -0.9898,0.4862 -0.5817,0.3609 -0.0566,0.6464 0.2313,0.7626 3.6409,1.4686 5.111,2.0123 6.4594,1.7962 0.7603,-0.1218 1.4819,-0.4853 2.5322,-1.0608 0.6573,-0.3602 0.9884,-0.5985 0.1269,-1.0421 -0.312,-0.1607 -0.7566,-0.3262 -1.3895,-0.5574 -4.3376,-1.5844 -4.807,-1.3701 -6.4444,-0.6224 -0.1744,0.0796 -0.3623,0.1644 -0.5261,0.2377h-0zM16.7201,20.8098c1.8489,-0.8276 2.2799,-1.0205 2.2799,-3.2928v-10.022c0,-0.1382 -0.0473,-0.274 -0.1373,-0.3941s-0.2195,-0.2203 -0.3759,-0.2908c-0.1564,-0.0705 -0.3343,-0.1089 -0.5161,-0.1115 -0.1819,-0.0025 -0.3614,0.031 -0.5211,0.0971l-0.0923,0.0382c-1.502,0.842 -2.3794,1.3667 -3.3171,1.5181 -1.4591,0.2356 -3.0642,-0.433 -7.3956,-2.2173l-0.0923,-0.0382c-0.1597,-0.0662 -0.3392,-0.0996 -0.5211,-0.0971 -0.1819,0.0025 -0.3597,0.0409 -0.5161,0.1115 -0.1564,0.0705 -0.2859,0.1708 -0.3759,0.2909 -0.09,0.1201 -0.1373,0.2559 -0.1373,0.3941v10.022c0,0.1362 -0.0005,0.2648 -0.001,0.3863 -0.0085,2.0629 -0.0087,2.1084 2.7328,3.1098 5.5921,2.0427 6.1973,1.7663 8.3082,0.8024 0.0732,-0.0334 0.1483,-0.0677 0.2254,-0.1027 0.1597,-0.0725 0.3105,-0.14 0.4529,-0.2038z',
                chiron: 'm8.4,3h-0.0557c-1.0775,-0 -1.9665,-0 -2.6817,0.0774 -0.7461,0.0808 -1.4206,0.2555 -2.0138,0.6865 -0.3396,0.2467 -0.6382,0.5454 -0.8849,0.8849 -0.431,0.5932 -0.6057,1.2677 -0.6865,2.0138 -0.0775,0.7151 -0.0775,1.6041 -0.0774,2.6817v1.3114c-0,1.0775 -0,1.9665 0.0774,2.6817 0.0808,0.7461 0.2555,1.4206 0.6865,2.0137 0.2467,0.3396 0.5454,0.6383 0.8849,0.885 0.4135,0.3004 0.8665,0.4763 1.3557,0.5826 0.0183,1.4667 0.1098,2.3134 0.5684,2.9447 0.185,0.2546 0.409,0.4786 0.6637,0.6637 0.7886,0.5729 1.9135,0.5729 4.1634,0.5729h3.2c2.2498,0 3.3748,0 4.1634,-0.5729 0.2546,-0.1851 0.4786,-0.4091 0.6637,-0.6637 0.4586,-0.6313 0.5501,-1.478 0.5683,-2.9447 0.4893,-0.1063 0.9423,-0.2822 1.3557,-0.5826 0.3396,-0.2467 0.6383,-0.5454 0.885,-0.885 0.4309,-0.5931 0.6056,-1.2676 0.6865,-2.0137 0.0774,-0.7152 0.0774,-1.6042 0.0774,-2.6817v-1.3114c0,-1.0775 0,-1.9665 -0.0774,-2.6817 -0.0809,-0.7461 -0.2556,-1.4206 -0.6865,-2.0138 -0.2467,-0.3396 -0.5454,-0.6382 -0.885,-0.8849 -0.5931,-0.431 -1.2676,-0.6057 -2.0137,-0.6865 -0.7152,-0.0775 -1.6042,-0.0775 -2.6817,-0.0774h-7.2557zM15.665,15c1.1118,-0.0001 1.8736,-0.0026 2.4569,-0.0658 0.576,-0.0624 0.8583,-0.1742 1.0537,-0.3162 0.1698,-0.1233 0.3191,-0.2726 0.4424,-0.4424 0.142,-0.1954 0.2538,-0.4777 0.3162,-1.0537 0.0644,-0.5946 0.0658,-1.3747 0.0658,-2.5219v-1.2c0,-1.1472 -0.0014,-1.9273 -0.0658,-2.5219 -0.0624,-0.576 -0.1742,-0.8582 -0.3162,-1.0536 -0.1233,-0.1698 -0.2726,-0.3191 -0.4424,-0.4425 -0.1954,-0.142 -0.4777,-0.2538 -1.0537,-0.3162 -0.5946,-0.0644 -1.3747,-0.0658 -2.5219,-0.0658h-7.2c-1.1472,0 -1.9273,0.0014 -2.5219,0.0658 -0.576,0.0624 -0.8582,0.1742 -1.0536,0.3162 -0.1698,0.1234 -0.3191,0.2727 -0.4425,0.4425 -0.142,0.1954 -0.2538,0.4777 -0.3162,1.0536 -0.0644,0.5947 -0.0658,1.3747 -0.0658,2.5219v1.2c0,1.1472 0.0014,1.9273 0.0658,2.5219 0.0624,0.576 0.1742,0.8583 0.3162,1.0537 0.1234,0.1698 0.2727,0.3191 0.4425,0.4424 0.1954,0.142 0.4777,0.2538 1.0536,0.3162 0.5834,0.0632 1.3452,0.0657 2.457,0.0658h7.33z',
                cucumber:
                    'm8.2522,6.6265 l2.4062,1.2031c0.8445,0.4223 1.8387,0.4223 2.6832,0l2.4062,-1.2031c0.5159,-0.258 0.5159,-0.9942 0,-1.2522l-2.4062,-1.2031c-0.8445,-0.4223 -1.8387,-0.4223 -2.6832,0l-2.4062,1.2031c-0.5159,0.258 -0.5159,0.9942 0,1.2522zM12,10.2496c-1.4143,0 -3.3087,-0.7801 -5.6832,-2.3403 -0.1386,-0.0911 -0.3009,-0.1396 -0.4668,-0.1396 -0.4694,0 -0.85,0.3806 -0.85,0.85v6.6321c0,0.8018 0.3845,1.5549 1.0339,2.025 2.5073,1.8153 4.4961,2.7229 5.9661,2.7229s3.4587,-0.9076 5.9661,-2.7229c0.6494,-0.4701 1.0339,-1.2232 1.0339,-2.025v-6.632c0,-0.1659 -0.0485,-0.3282 -0.1396,-0.4668 -0.2578,-0.3923 -0.7849,-0.5014 -1.1772,-0.2436 -2.3745,1.5602 -4.2689,2.3403 -5.6832,2.3403z',
                mini: 'm17.939,8.0749c0,1.64 -2.659,2.9695 -5.939,2.9695 -3.2799,0 -5.9389,-1.3295 -5.9389,-2.9695s2.6589,-2.9695 5.9389,-2.9695c3.28,0 5.939,1.3295 5.939,2.9695zM19.8807,11.0635c0.0781,0.1264 0.1194,0.272 0.1194,0.4206v4.3451c0,2.2093 -3.5817,4 -7.9999,4 -4.4183,0 -8.0001,-1.7908 -8.0001,-4v-4.3451c-0.0002,-0.1486 0.0411,-0.2944 0.1191,-0.4208 0.0781,-0.1265 0.1898,-0.2287 0.3227,-0.2952s0.2817,-0.0946 0.4298,-0.0813c0.148,0.0134 0.2894,0.0678 0.4082,0.1571 2.005,1.2692 4.3492,1.8975 6.7203,1.8011 2.371,0.0964 4.7151,-0.5319 6.7201,-1.8011 0.1189,-0.0891 0.2602,-0.1433 0.4081,-0.1566 0.148,-0.0133 0.2967,0.0148 0.4296,0.0813 0.1329,0.0664 0.2446,0.1686 0.3227,0.2949z',
            };
            // for PulseSync: END native pulseSyncCastDeviceIconPath helper
            // for PulseSync: BEGIN native pulseSyncRenderCastDeviceIcon helper
            const pulseSyncRenderCastDeviceIcon = (e, t = '') =>
                (0, pulseSyncPlayerJsx.jsx)('span', {
                    className: 'PulseSync_castPopoverItemIcon'.concat(t ? ' '.concat(t) : ''),
                    'aria-hidden': !0,
                    children: (0, pulseSyncPlayerJsx.jsx)('svg', {
                        width: '32',
                        height: '32',
                        viewBox: '0 0 24 24',
                        fill: 'none',
                        xmlns: 'http://www.w3.org/2000/svg',
                        children: (0, pulseSyncPlayerJsx.jsx)('path', {
                            d: pulseSyncCastDeviceIconPath[pulseSyncGetCastDeviceIconKind(e)] ?? pulseSyncCastDeviceIconPath.station,
                            fill: 'currentColor',
                            fillRule: 'evenodd',
                            clipRule: 'evenodd',
                        }),
                    }),
                });
            // for PulseSync: END native pulseSyncRenderCastDeviceIcon helper
            // for PulseSync: BEGIN native pulseSyncGetActiveCastDeviceRow helper
            const pulseSyncGetActiveCastDeviceRow = (e, t) => (t ? e.find((e) => !e.isThisDevice && e.accountSpeaker?.id === t) : null);
            // for PulseSync: END native pulseSyncGetActiveCastDeviceRow helper
            // for PulseSync: BEGIN native pulseSyncSelectYandexStationSpeaker helper
            const pulseSyncSelectYandexStationSpeaker = (e) =>
                window.pulseSyncYandexStationCast?.activate
                    ? window.pulseSyncYandexStationCast.activate(e)
                    : window.musicDesktop?.pulsesync.station.selectSpeaker?.(e);
            // for PulseSync: END native pulseSyncSelectYandexStationSpeaker helper
            // for PulseSync: BEGIN native pulseSyncIsYandexStationCastEnabled helper
            const pulseSyncIsYandexStationCastEnabled = () => {
                try {
                    return window.__pulseSyncYandexStationCastEnabled ?? window.ENABLE_YANDEX_STATION_CAST?.() ?? !0;
                } catch (e) {
                    return !0;
                }
            };
            // for PulseSync: END native pulseSyncIsYandexStationCastEnabled helper
            // for PulseSync: BEGIN native pulseSyncApplyYandexStationState helper
            const pulseSyncApplyYandexStationState = (e, t) => {
                const a = Array.isArray(e?.accountSpeakers) ? e.accountSpeakers : [],
                    i = Array.isArray(e?.localSpeakers) ? e.localSpeakers : [];
                t.setActiveSpeakerId(e?.activeSpeaker?.accountSpeaker?.id ?? window.pulseSyncYandexStationCast?.activeSpeakerId ?? null);
                t.setDeviceRows([
                    {
                        isThisDevice: !0,
                    },
                    ...pulseSyncBuildCastDeviceRows(a, i),
                ]);
                t.setDevicesLoaded(Boolean(e?.firstFlowCompleted));
                t.setDevicesLoading(Boolean(e?.refreshing));
            };
            // for PulseSync: END native pulseSyncApplyYandexStationState helper
            // for PulseSync: BEGIN native pulseSyncGetCastPopoverShift helper
            const pulseSyncGetCastPopoverShift = (e) => {
                const t = e?.getBoundingClientRect?.();
                if (!t) return 0;
                const a = 320,
                    i = 12,
                    n = window.innerWidth || document.documentElement?.clientWidth || a,
                    r = t.left + t.width / 2,
                    l = r - a / 2,
                    s = r + a / 2;
                if (l < i) return i - l;
                if (s > n - i) return n - i - s;
                return 0;
            };
            // for PulseSync: END native pulseSyncGetCastPopoverShift helper
            // for PulseSync: BEGIN native pulseSyncYandexStationCastControl helper
            const pulseSyncYandexStationCastControl = (0, h.PA)((e) => {
                let { buttonClassName: t, disabled: a } = e,
                    { formatMessage: i } = (0, pulseSyncPlayerIntl.A)(),
                    [r, l] = (0, pulseSyncPlayerReact.useState)(!1),
                    [s, d] = (0, pulseSyncPlayerReact.useState)(!1),
                    [_, m] = (0, pulseSyncPlayerReact.useState)(0),
                    [v, y] = (0, pulseSyncPlayerReact.useState)([]),
                    [g, b] = (0, pulseSyncPlayerReact.useState)(window.pulseSyncYandexStationCast?.activeSpeakerId ?? null),
                    [x, A] = (0, pulseSyncPlayerReact.useState)(null),
                    [f, C] = (0, pulseSyncPlayerReact.useState)(null),
                    [k, P] = (0, pulseSyncPlayerReact.useState)(!1),
                    [j, S] = (0, pulseSyncPlayerReact.useState)(!1),
                    [castHoveredDeviceKey, setCastHoveredDeviceKey] = (0, pulseSyncPlayerReact.useState)(null),
                    [castEnabled, setCastEnabled] = (0, pulseSyncPlayerReact.useState)(pulseSyncIsYandexStationCastEnabled()),
                    castSelectionRef = (0, pulseSyncPlayerReact.useRef)(0),
                    I = (0, pulseSyncPlayerReact.useRef)(null),
                    w = (0, pulseSyncPlayerReact.useRef)(null),
                    L = (0, pulseSyncPlayerReact.useCallback)(async () => {
                        if (!castEnabled) {
                            y([]);
                            S(!1);
                            P(!1);
                            return;
                        }
                        try {
                            P(!0);
                            const e = await (window.musicDesktop?.pulsesync.station.getState?.() ?? Promise.resolve(null));
                            pulseSyncApplyYandexStationState(e, {
                                setActiveSpeakerId: b,
                                setDeviceRows: y,
                                setDevicesLoaded: S,
                                setDevicesLoading: P,
                            });
                        } catch (e) {
                            (console.warn('Failed to load Yandex Station cast devices', e), y([]), S(!1), P(!1));
                        }
                    }, [castEnabled]),
                    M = (0, pulseSyncPlayerReact.useCallback)(() => {
                        l(!1);
                        clearTimeout(w.current);
                        w.current = setTimeout(() => {
                            d(!1);
                            setCastHoveredDeviceKey(null);
                        }, 160);
                    }, []),
                    B = (0, pulseSyncPlayerReact.useCallback)(() => {
                        m(pulseSyncGetCastPopoverShift(I.current));
                    }, []),
                    O = (0, pulseSyncPlayerReact.useCallback)(() => {
                        clearTimeout(w.current);
                        d(!0);
                        requestAnimationFrame(() => {
                            B();
                            l(!0);
                        });
                    }, [B]),
                    V = (0, pulseSyncPlayerReact.useCallback)(() => {
                        r ? M() : O();
                    }, [r, M, O]);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    void L();
                }, [L]);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    const e = (t) => {
                        pulseSyncApplyYandexStationState(t, {
                            setActiveSpeakerId: b,
                            setDeviceRows: y,
                            setDevicesLoaded: S,
                            setDevicesLoading: P,
                        });
                    };
                    return window.musicDesktop?.pulsesync.station.onState?.(e);
                }, []);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    const e = (e) => {
                        b(e.detail?.activeSpeakerId ?? null);
                    };
                    return (
                        window.addEventListener('pulse-sync-yandex-station-cast-change', e),
                        () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-change', e);
                        }
                    );
                }, []);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    const e = (e) => {
                        const t = e.detail?.enabled ?? pulseSyncIsYandexStationCastEnabled();
                        setCastEnabled(t);
                        if (!t) {
                            castSelectionRef.current += 1;
                            A(null);
                            C(null);
                            M();
                            y([]);
                            b(null);
                            S(!1);
                            P(!1);
                        }
                    };
                    return (
                        window.addEventListener('pulse-sync-yandex-station-cast-setting-change', e),
                        () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', e);
                        }
                    );
                }, [M]);
                (0, pulseSyncPlayerReact.useEffect)(() => () => clearTimeout(w.current), []);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    if (!s) return;
                    const e = (e) => {
                        I.current?.contains?.(e.target) || M();
                    };
                    return (
                        document.addEventListener('pointerdown', e, !0),
                        () => {
                            document.removeEventListener('pointerdown', e, !0);
                        }
                    );
                }, [s, M]);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    if (!s) return;
                    const e = () => B();
                    return (
                        B(),
                        window.addEventListener('resize', e),
                        () => {
                            window.removeEventListener('resize', e);
                        }
                    );
                }, [s, B]);
                return a || !castEnabled
                    ? null
                    : (0, pulseSyncPlayerJsx.jsxs)('div', {
                          ref: I,
                          style: {
                              position: 'relative',
                              display: 'flex',
                              alignItems: 'center',
                          },
                          children: [
                              (0, pulseSyncPlayerJsx.jsx)(pulseSyncPlayerButton.$, {
                                  className: t,
                                  radius: 'round',
                                  size: 'xxxs',
                                  variant: 'text',
                                  withRipple: !1,
                                  'aria-label': i({
                                      id: 'player-actions.cast',
                                  }),
                                  icon: g
                                      ? pulseSyncRenderCastDeviceIcon(pulseSyncGetActiveCastDeviceRow(v, g), 'PulseSync_castPlayerButtonIcon')
                                      : (0, pulseSyncPlayerJsx.jsx)(pulseSyncPlayerIcon.I, {
                                            variant: 'cast',
                                            size: 'xs',
                                        }),
                                  onClick: V,
                                  style: g
                                      ? {
                                            color: 'var(--ym-controls-color-primary-text-hovered)',
                                        }
                                      : void 0,
                              }),
                              s &&
                                  (0, pulseSyncPlayerJsx.jsx)('div', {
                                      className: 'PulseSync_castPopover',
                                      style: {
                                          opacity: r ? 1 : 0,
                                          transform: 'translateX('.concat(_, 'px) ').concat(r ? 'translateY(0)' : 'translateY(10px)'),
                                          pointerEvents: r ? 'auto' : 'none',
                                      },
                                      children: !j
                                          ? (0, pulseSyncPlayerJsx.jsx)('div', {
                                                className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_shimmer',
                                                children: 'Поиск устройств...',
                                            })
                                          : (0, pulseSyncPlayerJsx.jsxs)(
                                                'div',
                                                {
                                                    className: 'PulseSync_castPopoverContent',
                                                    children: [
                                                        (0, pulseSyncPlayerJsx.jsx)(
                                                            'div',
                                                            {
                                                                className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_refreshing'.concat(
                                                                    k ? ' PulseSync_castPopoverStatus_visible' : '',
                                                                ),
                                                                children: 'Обновляем список устройств...',
                                                            },
                                                            'cast-refreshing',
                                                        ),
                                                        v.length
                                                            ? v.map((e) => {
                                                                  const t = !e.isThisDevice && !e.canUseLocal,
                                                                      a = e.isThisDevice ? void 0 : (e.accountSpeaker?.roomName ?? e.accountSpeaker?.householdName),
                                                                      r = e.accountSpeaker?.id,
                                                                      selectionTarget = e.isThisDevice ? 'pulse-sync-this-device' : r,
                                                                      isConnecting = x === selectionTarget && (e.isThisDevice || g !== r),
                                                                      hasConnectionError = f === selectionTarget && (e.isThisDevice ? !!g : g !== r),
                                                                      isDisabled = t || !!x,
                                                                      isConnected = (e.isThisDevice && !g) || (!e.isThisDevice && g === r),
                                                                      i = e.isThisDevice
                                                                          ? isConnecting
                                                                              ? 'Отключение...'
                                                                              : hasConnectionError
                                                                                ? 'Не удалось отключить колонку'
                                                                                : g
                                                                                  ? 'Отключить колонку'
                                                                                  : 'Сейчас выбрано'
                                                                          : isConnecting
                                                                            ? 'Подключение...'
                                                                            : hasConnectionError
                                                                              ? 'Ошибка подключения'
                                                                              : g === r
                                                                                ? 'Подключено'
                                                                                : e.canUseLocal
                                                                                  ? 'В сети'
                                                                                  : 'Вне локальной сети',
                                                                      n = e.isThisDevice
                                                                          ? 'pulse-sync-this-device'
                                                                          : (e.accountSpeaker?.id ?? e.accountSpeaker?.name ?? e.localSpeaker?.deviceId);
                                                                  return (0, pulseSyncPlayerJsx.jsxs)('button', {
                                                                      key: n,
                                                                      type: 'button',
                                                                      className: 'PulseSync_castPopoverItem'.concat(
                                                                          isConnected || (!isDisabled && castHoveredDeviceKey === n)
                                                                              ? ' PulseSync_castPopoverItem_active'
                                                                              : '',
                                                                      ),
                                                                      disabled: isDisabled,
                                                                      onClick: isDisabled
                                                                          ? void 0
                                                                          : async () => {
                                                                                if (!selectionTarget || !pulseSyncIsYandexStationCastEnabled()) return;
                                                                                const selectionId = ++castSelectionRef.current;
                                                                                A(selectionTarget);
                                                                                C(null);
                                                                                try {
                                                                                    const result = e.isThisDevice
                                                                                        ? await (window.pulseSyncYandexStationCast?.clear
                                                                                              ? window.pulseSyncYandexStationCast.clear()
                                                                                              : window.musicDesktop?.pulsesync.station.clearSpeaker?.())
                                                                                        : await pulseSyncSelectYandexStationSpeaker(selectionTarget);
                                                                                    if (
                                                                                        selectionId !== castSelectionRef.current ||
                                                                                        result?.code === 'STATION_SELECTION_SUPERSEDED'
                                                                                    )
                                                                                        return;
                                                                                    if (!result?.ok) {
                                                                                        C(selectionTarget);
                                                                                        console.warn('Failed to select Yandex Station cast output', result);
                                                                                        return;
                                                                                    }
                                                                                    b(e.isThisDevice ? null : selectionTarget);
                                                                                    M();
                                                                                } catch (error) {
                                                                                    if (selectionId !== castSelectionRef.current) return;
                                                                                    C(selectionTarget);
                                                                                    console.warn('Failed to select Yandex Station cast output', error);
                                                                                } finally {
                                                                                    if (selectionId === castSelectionRef.current) A(null);
                                                                                }
                                                                            },
                                                                      onMouseEnter: isDisabled ? void 0 : () => setCastHoveredDeviceKey(n),
                                                                      onMouseLeave: isDisabled ? void 0 : () => setCastHoveredDeviceKey(null),
                                                                      children: [
                                                                          pulseSyncRenderCastDeviceIcon(e),
                                                                          (0, pulseSyncPlayerJsx.jsx)('div', {
                                                                              style: {
                                                                                  display: 'flex',
                                                                                  alignItems: 'flex-start',
                                                                                  flexDirection: 'column',
                                                                                  minWidth: 0,
                                                                                  flex: '1 1 auto',
                                                                              },
                                                                              children: [
                                                                                  (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                      style: {
                                                                                          display: 'flex',
                                                                                          gap: '5px',
                                                                                          alignItems: 'baseline',
                                                                                          minWidth: 0,
                                                                                          maxWidth: '100%',
                                                                                      },
                                                                                      children: [
                                                                                          (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                              className: 'PulseSync_castPopoverItemTitle',
                                                                                              children: e.isThisDevice
                                                                                                  ? 'Это устройство'
                                                                                                  : (e.accountSpeaker?.name ?? e.accountSpeaker?.id ?? 'Yandex Station'),
                                                                                          }),
                                                                                          a &&
                                                                                              (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                                  className: 'PulseSync_castPopoverItemMeta PulseSync_castPopoverItemRoom',
                                                                                                  children: (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                                      className: 'PulseSync_castPopoverItemRoomText',
                                                                                                      children: a,
                                                                                                  }),
                                                                                              }),
                                                                                      ],
                                                                                  }),
                                                                                  (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                      className: 'PulseSync_castPopoverItemMeta'
                                                                                          .concat(isConnecting ? ' PulseSync_castPopoverItemMeta_shimmer' : '')
                                                                                          .concat(hasConnectionError ? ' PulseSync_castPopoverItemMeta_error' : ''),
                                                                                      children: i,
                                                                                  }),
                                                                              ],
                                                                          }),
                                                                          isConnected &&
                                                                              (0, pulseSyncPlayerJsx.jsx)('span', {
                                                                                  children: (0, pulseSyncPlayerJsx.jsx)('svg', {
                                                                                      width: '16',
                                                                                      height: '16',
                                                                                      fill: 'currentColor',
                                                                                      xmlns: 'http://www.w3.org/2000/svg',
                                                                                      children: (0, pulseSyncPlayerJsx.jsx)('path', {
                                                                                          d: 'M6.5 11.5l-3.5-3.5 1.4-1.4L6.5 8.7l5.1-5.1 1.4 1.4z',
                                                                                      }),
                                                                                  }),
                                                                              }),
                                                                      ],
                                                                  });
                                                              })
                                                            : (0, pulseSyncPlayerJsx.jsx)(
                                                                  'div',
                                                                  {
                                                                      className: 'PulseSync_castPopoverStatus',
                                                                      children: 'Устройства не найдены',
                                                                  },
                                                                  'cast-empty',
                                                              ),
                                                    ],
                                                },
                                                'cast-content',
                                            ),
                                  }),
                          ],
                      });
            });
            // for PulseSync: END native pulseSyncYandexStationCastControl helper
            // for PulseSync: BEGIN native pulseSyncPlayerBarRefreshers helper
            const pulseSyncPlayerBarRefreshers = new Set();
            // for PulseSync: END native pulseSyncPlayerBarRefreshers helper
            // for PulseSync: BEGIN native pulseSyncRefreshPlayerBars helper
            const pulseSyncRefreshPlayerBars = () => pulseSyncPlayerBarRefreshers.forEach((refresh) => refresh());
            // for PulseSync: END native pulseSyncRefreshPlayerBars helper
            let // for PulseSync: BEGIN ported tF behavior
                tF = (0, h.PA)((e) => {
                    var t;
                    // for PulseSync: BEGIN register player-bar rerender callbacks for live mod preferences
                    const [, forcePlayerBarRerender] = (0, f.useReducer)((revision) => revision + 1, 0);
                    (0, f.useEffect)(() => {
                        pulseSyncPlayerBarRefreshers.add(forcePlayerBarRerender);
                        window.forcePlayerBarRerender = pulseSyncRefreshPlayerBars;
                        window.addEventListener('pulse-sync-yandex-station-cast-setting-change', forcePlayerBarRerender);
                        return () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', forcePlayerBarRerender);
                            pulseSyncPlayerBarRefreshers.delete(forcePlayerBarRerender);
                            if (!pulseSyncPlayerBarRefreshers.size && window.forcePlayerBarRerender === pulseSyncRefreshPlayerBars) delete window.forcePlayerBarRerender;
                        };
                    }, [forcePlayerBarRerender]);
                    // for PulseSync: END register player-bar rerender callbacks for live mod preferences
                    let {
                            className: a,
                            entityMeta: i,
                            isLiked: n,
                            isDisliked: r,
                            onLikeClick: o,
                            onDislikeClick: s,
                            renderSonataControls: l,
                            withLike: d,
                            withDislike: c,
                            withExtraControls: u,
                            withFullscreen: _,
                            withContextMenu: h = !0,
                            withTrackAndArtistLinks: v = !0,
                            sonataPlaybackId: x,
                            sonataVolume: g,
                        } = e,
                        {
                            user: A,
                            sonataState: N,
                            fullscreenPlayer: C,
                            settings: { isMobileLandscapeHeight: E },
                            advert: j,
                            track: R,
                            experiments: D,
                        } = (0, O.g)(),
                        [M, F] = (0, f.useState)(!1),
                        [U, z] = (0, f.useState)(!1),
                        // for PulseSync: BEGIN player download filename, progress state and desktop download action
                        [downloadProgress, setDownloadProgress] = (0, f.useState)(0),
                        trackDownloadName = (0, f.useMemo)(() => {
                            const artists = (i?.artists ?? [])
                                .map((artist) => artist.name)
                                .filter(Boolean)
                                .join(', ');
                            return [artists, i?.title].filter(Boolean).join(' — ');
                        }, [i]),
                        onDownloadClick = (0, f.useCallback)(() => {
                            i?.id && window.musicDesktop?.pulsesync.downloads.track?.(i.id, trackDownloadName);
                        }, [i, trackDownloadName]),
                        // for PulseSync: END player download filename, progress state and desktop download action
                        { formatMessage: W } = (0, y.A)(),
                        K = _ && !N.isGenerativeContext,
                        V = N.canSpeed && (null == i ? void 0 : i.isNonMusic),
                        H = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (t = i.mainAlbum) ? void 0 : t.isPodcast),
                        Y = null == i ? void 0 : i.isTrackAudiobook,
                        G = (0, tb.d)(),
                        q = (0, tP.K)(i),
                        Z = (0, S.c)(() => {
                            R.open({ trackId: null == i ? void 0 : i.id, albumId: null == i ? void 0 : i.albumId });
                        }),
                        X = (0, S.c)((e) => {
                            e.stopPropagation();
                        }),
                        Q = (0, S.c)(async (e) => {
                            await G(N, e, x);
                        }),
                        J = (0, S.c)((e) => {
                            let t = e.target,
                                a = t instanceof Element && ['DIV', 'SECTION', 'SPAN'].includes(t.tagName);
                            i && K && a && !j.isAdvertShown && C.showFullscreenPlayerModal();
                        }),
                        ee = (0, S.c)((e) => {
                            if (!N.isGenerativeContext && i) {
                                if (((0, I.P)(e, tM().ripple), 2 === e.detail)) {
                                    (R.close(), J(e));
                                    return;
                                }
                                _ && 1 === e.detail && (null == i ? void 0 : i.hasTrackLink) && !C.isOpened && Z();
                            }
                        }),
                        // for PulseSync: BEGIN load, prefetch and restore fallback synchronized lyrics in the player bar
                        sonataRuntimeState = (0, tt.e)(),
                        lrclibSyncLyricsEffect =
                            ((0, f.useEffect)(() => {
                                const trackId = null == i ? void 0 : i.id;
                                const nativeAvailable =
                                    (null == i ? void 0 : i.isSyncLyricsAvailable) ||
                                    (null == i ? void 0 : i.isSyncLyricsAvailableWithOfflineFeature) ||
                                    (null == i ? void 0 : i.hasSyncLyrics);
                                let lrclibEnabled = !0;
                                try {
                                    lrclibEnabled = window.nativeSettings?.get('modSettings.lrclib.useText') !== !1;
                                } catch (_error) {}
                                if (
                                    trackId &&
                                    !(null == i ? void 0 : i.isNonMusic) &&
                                    C.syncLyrics.currentTrackId !== trackId &&
                                    (nativeAvailable || lrclibEnabled || i.trackSource === 'UGC')
                                ) {
                                    C.syncLyrics.getData(trackId);
                                }
                                C.syncLyrics.prefetchNextTrack(sonataRuntimeState);
                            }, [
                                null == i ? void 0 : i.id,
                                null == i ? void 0 : i.isSyncLyricsAvailable,
                                null == i ? void 0 : i.isSyncLyricsAvailableWithOfflineFeature,
                                null == i ? void 0 : i.hasSyncLyrics,
                                null == i ? void 0 : i.isNonMusic,
                                null == i ? void 0 : i.trackSource,
                                C.syncLyrics.currentTrackId,
                                C.syncLyrics,
                                sonataRuntimeState,
                            ]),
                            null),
                        restoreSyncLyricsEffect =
                            ((0, f.useEffect)(() => {
                                const trackId = null == i ? void 0 : i.id;
                                if (!trackId || String(C.syncLyrics.currentTrackId) !== String(trackId) || C.syncLyrics.isLoadingForTrack(trackId)) return;
                                if (C.syncLyrics.isRejected || C.syncLyrics.hasInvalidLyrics) {
                                    C.autoHideSyncLyrics(trackId);
                                    return;
                                }
                                if (trackId && C.syncLyrics.hasLyricsForTrack(trackId)) C.restoreSyncLyricsForTrack(trackId);
                            }, [
                                null == i ? void 0 : i.id,
                                C.syncLyrics.currentTrackId,
                                C.syncLyrics.lines,
                                C.syncLyrics.isLoading,
                                C.syncLyrics.isRejected,
                                C.syncLyrics.hasInvalidLyrics,
                                C.syncLyrics.isResolved,
                                C.syncLyrics,
                                C.autoHideSyncLyrics,
                                C.restoreSyncLyricsForTrack,
                            ]),
                            null),
                        syncLyricsAvailable =
                            !!(null == i ? void 0 : i.isSyncLyricsAvailable) ||
                            !!(null == i ? void 0 : i.isSyncLyricsAvailableWithOfflineFeature) ||
                            !!(null == i ? void 0 : i.hasSyncLyrics) ||
                            (!!(null == i ? void 0 : i.id) &&
                                'function' == typeof (null == C.syncLyrics ? void 0 : C.syncLyrics.hasLyricsForTrack) &&
                                C.syncLyrics.hasLyricsForTrack(i.id)),
                        // for PulseSync: END load, prefetch and restore fallback synchronized lyrics in the player bar
                        et = (0, f.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: t } = e,
                                    a = ''.concat(W({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(W({ id: 'warning-messages.can-break-accessibility' })),
                                    n = t ? void 0 : C.showSyncLyrics;
                                return (0, m.jsx)(w.$, {
                                    radius: 'round',
                                    size: 'xxxs',
                                    variant: 'text',
                                    // for PulseSync: BEGIN enable and expose the player-bar lyrics button for fallback results
                                    disabled: !syncLyricsAvailable || E,
                                    'aria-hidden': !syncLyricsAvailable,
                                    // for PulseSync: END enable and expose the player-bar lyrics button for fallback results
                                    withRipple: !1,
                                    'aria-label': a,
                                    icon: (0, m.jsx)(P.I, { variant: 'syncLyrics', size: 'xs' }),
                                    onClick: n,
                                    'data-test-id': B.e8.player.PLAYERBAR_DESKTOP_SYNC_LYRICS_BUTTON,
                                });
                            },
                            // for PulseSync: BEGIN refresh player-bar lyrics controls when fallback availability changes
                            [W, C.showSyncLyrics, syncLyricsAvailable, E],
                            // for PulseSync: END refresh player-bar lyrics controls when fallback availability changes
                        ),
                        ea = (0, f.useMemo)(
                            () =>
                                (null == i ? void 0 : i.isNonMusic) || j.isAdvertShown
                                    ? null
                                    : A.isAuthorized && !A.hasPlus
                                      ? (0, m.jsx)(tC.S, { placement: 'top', textVariant: 'sync-lyrics', renderChildren: et })
                                      : (0, m.jsx)(tB.Z, { isEnabled: !A.isAuthorized, placement: 'top', textVariant: 'sync-lyrics', renderChildren: et }),
                            [null == i ? void 0 : i.isNonMusic, j.isAdvertShown, A.isAuthorized, et, A.hasPlus],
                        ),
                        ei = (0, f.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: t } = e,
                                    a = t ? void 0 : C.showPlayQueue;
                                return (0, m.jsx)(w.$, {
                                    radius: 'round',
                                    size: 'xxxs',
                                    variant: 'text',
                                    disabled: !i,
                                    withRipple: !1,
                                    'aria-label': W({ id: 'play-queue.title' }),
                                    icon: (0, m.jsx)(P.I, { variant: 'playQueue', size: 'xs' }),
                                    onClick: a,
                                    'data-test-id': B.e8.player.PLAYERBAR_DESKTOP_PLAY_QUEUE_BUTTON,
                                });
                            },
                            [i, C.showPlayQueue, W],
                        ),
                        en = (0, f.useMemo)(
                            () => (j.isAdvertShown ? null : (0, m.jsx)(tB.Z, { isEnabled: !A.isAuthorized, placement: 'top', textVariant: 'openQueue', renderChildren: ei })),
                            [j.isAdvertShown, A.isAuthorized, ei],
                        ),
                        er = (0, f.useMemo)(() => {
                            if (h && i && !N.isGenerativeContext && !j.isAdvertShown)
                                return (0, m.jsx)('div', {
                                    onDoubleClick: X,
                                    children: (0, m.jsx)(tN._, {
                                        track: i,
                                        placement: 'top',
                                        className: tM().trackContextMenuIcon,
                                        open: M,
                                        onOpenChange: F,
                                        icon: (0, m.jsx)(P.I, { size: 'xxs', variant: 'more' }),
                                        size: 'xs',
                                        'data-test-id': B.e8.player.PLAYERBAR_DESKTOP_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [j.isAdvertShown, i, X, M, N.isGenerativeContext, h]),
                        eo = (0, f.useMemo)(
                            () =>
                                i
                                    ? Y
                                        ? (0, m.jsx)(tf.Z, {
                                              afterTitle: er,
                                              explicitSize: 'xxxs',
                                              track: i,
                                              withAuthor: !0,
                                              withSecondaryColor: !0,
                                              withArtistLink: v,
                                              withContextMenuArtists: !0,
                                          })
                                        : H
                                          ? (0, m.jsx)(tg.w, {
                                                afterTitle: er,
                                                explicitSize: 'xxxs',
                                                track: i,
                                                withDate: !1,
                                                withSecondaryColor: !0,
                                                withPodcastName: !0,
                                                withAlbumTitleLink: v,
                                            })
                                          : (0, m.jsx)(tA.j, {
                                                afterTitle: er,
                                                track: i,
                                                withSecondaryColor: !0,
                                                withAlbumLink: !1,
                                                withTrackLink: v && !N.isGenerativeContext,
                                                withArtistLink: v,
                                                withContextMenuArtists: !0,
                                            })
                                    : null,
                            [er, i, Y, H, N.isGenerativeContext, v],
                        ),
                        es = (0, b.L)(() =>
                            l
                                ? l({ isMobile: !1, entityMeta: i })
                                : (0, m.jsx)(tx.$, {
                                      className: (0, p.$)(tM().sonataControls, tM().important),
                                      withRepeat: !0,
                                      withShuffle: !0,
                                      isMobile: !1,
                                      entityMeta: i,
                                  }),
                        ),
                        // for PulseSync WebHost: BEGIN player button layout, addon slots, download progress and audio quality state
                        el = window.CHANGE_DISLIKE_BUTTON_POS?.() ?? true;
                    const pulseSyncInjectPlayerBarButtons = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playerBarButtons', items, {
                            eventDetail: null,
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    description = String(payload?.description ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, m.jsx)(
                                    pulseSyncPlayerTooltip.k,
                                    {
                                        title: label,
                                        ...(description
                                            ? {
                                                  description,
                                              }
                                            : {}),
                                        children: (0, m.jsx)(w.$, {
                                            className: tM().settingsButton,
                                            radius: 'round',
                                            size: 'xxxs',
                                            variant: 'text',
                                            withRipple: !1,
                                            'aria-label': label,
                                            icon: (0, m.jsx)(P.I, {
                                                variant: icon,
                                                size: 'xs',
                                            }),
                                            onClick: activate,
                                            'data-pulsesync-addon-player-button': '',
                                        }),
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    (0, f.useEffect)(() => {
                        setDownloadProgress(0);
                        const unsubscribe = window.musicDesktop?.pulsesync.downloads.onProgress?.((progressId, progress) => {
                            if (i?.id && progressId === `trackDownload|${i.id}`) setDownloadProgress(progress);
                        });
                        return () => {
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, [i?.id]);
                    // for PulseSync: BEGIN subscribe to the current track quality
                    const qualityPlayer = (0, tt.e)(),
                        [qualitySnapshot, setQualitySnapshot] = (0, f.useState)(null),
                        parsedTrackQualityInfo = i?.id != null && qualitySnapshot?.trackId === i.id ? qualitySnapshot.info : null,
                        trackQualityMark = window?.SHOW_CODEC_INSTEAD_OF_QUALITY_MARK?.() ? parsedTrackQualityInfo?.codec : parsedTrackQualityInfo?.quality;
                    (0, f.useEffect)(
                        () => window.PulseSyncTrackQuality?.subscribeToCurrentTrack(qualityPlayer, (info, trackId) => setQualitySnapshot({ info, trackId })),
                        [qualityPlayer],
                    );
                    // for PulseSync: END subscribe to the current track quality
                    // for PulseSync WebHost: END player button layout, addon slots, download progress and audio quality state
                    return (0, m.jsx)('section', {
                        style: j.isAdvertShown ? void 0 : q,
                        className: (0, p.$)(tM().root, tM().important, a, { [tM().root_interactive]: _ }),
                        'data-test-id': B.e8.player.PLAYERBAR_DESKTOP,
                        'aria-labelledby': tw,
                        children: (0, m.jsxs)('div', {
                            className: tM().playerBar,
                            children: [
                                !N.isGenerativeContext &&
                                    (0, m.jsx)(tp, {
                                        sliderClassName: tM().slider,
                                        progressbarClassName: tM().progressBar,
                                        thumbClassName: tM().thumb,
                                        disabled: !i,
                                        isMobile: !1,
                                        withTimecode: !0,
                                        sonataPlaybackId: x,
                                    }),
                                (0, m.jsxs)('div', {
                                    className: (0, p.$)(tM().player, { [tM().player_disabled]: !i }),
                                    children: [
                                        _ && (0, m.jsx)('div', { onClick: ee, className: tM().triggerModal }),
                                        (0, m.jsx)(eG.q, { children: (0, m.jsx)(L.DZ, { variant: 'h3', id: tw, children: (0, m.jsx)(T.A, { id: 'a11y-regions.player' }) }) }),
                                        (0, m.jsx)('div', {
                                            className: tM().info,
                                            children: (0, m.jsx)('div', {
                                                className: tM().infoCard,
                                                children:
                                                    i &&
                                                    !j.isAdvertShown &&
                                                    (0, m.jsxs)(m.Fragment, {
                                                        children: [
                                                            (0, m.jsxs)(eY.t, {
                                                                radius: 's',
                                                                className: tM().coverContainer,
                                                                'data-test-id': B.e8.player.PLAYERBAR_DESKTOP_COVER_CONTAINER,
                                                                children: [
                                                                    (0, m.jsx)(tT.B, {
                                                                        className: tM().cover,
                                                                        src: i.coverUri,
                                                                        size: 100,
                                                                        fit: 'cover',
                                                                        withAvatarReplace: !0,
                                                                    }),
                                                                    K &&
                                                                        (0, m.jsxs)(k.m_, {
                                                                            placement: 'top',
                                                                            offsetOptions: 4,
                                                                            children: [
                                                                                (0, m.jsx)(tR, {
                                                                                    ariaLabel: W({ id: 'player-actions.fullscreen-button' }),
                                                                                    onClick: C.showFullscreenPlayerModal,
                                                                                }),
                                                                                (0, m.jsx)(k.ZI, { children: (0, m.jsx)(T.A, { id: 'player-actions.fullscreen' }) }),
                                                                            ],
                                                                        }),
                                                                ],
                                                            }),
                                                            (0, m.jsx)('div', { className: tM().description, children: eo }),
                                                        ],
                                                    }),
                                            }),
                                        }),
                                        (0, m.jsxs)('div', {
                                            className: (0, p.$)(tM().sonata, { [tM().sonata_withReversedControls]: el }),
                                            children: [
                                                d &&
                                                    (0, m.jsx)(tI.WithOffline, {
                                                        fallback: (0, m.jsx)(tE.c, { disabled: !i || j.isAdvertShown, isLiked: n, onClick: o, iconSize: 'xs' }),
                                                    }),
                                                es,
                                                c &&
                                                    (0, m.jsx)(tI.WithOffline, {
                                                        fallback: (0, m.jsx)(ty._, { disabled: !i || j.isAdvertShown, isDisliked: r, onClick: s, iconSize: 'xs' }),
                                                    }),
                                                // for PulseSync: BEGIN show room or remote-device text in the existing player status position
                                                (0, m.jsx)(pulseSyncControlStatus.S, {}),
                                                // for PulseSync: END show room or remote-device text in the existing player status position
                                            ],
                                        }),
                                        (0, m.jsxs)('div', {
                                            className: tM().meta,
                                            children: [
                                                u &&
                                                    !N.isGenerativeContext &&
                                                    !j.isAdvertShown &&
                                                    (0, m.jsxs)(m.Fragment, {
                                                        // for PulseSync WebHost: BEGIN inject native addon items into the player-bar button group
                                                        children: pulseSyncInjectPlayerBarButtons([
                                                            V && (0, m.jsx)(tS.i, { iconSize: 'l' }),
                                                            ea,
                                                            // for PulseSync: BEGIN player-bar cast, download and audio quality controls
                                                            (0, m.jsx)(pulseSyncYandexStationCastControl, {
                                                                buttonClassName: tM().settingsButton,
                                                                disabled: j.isAdvertShown,
                                                            }),
                                                            en,
                                                            (0, m.jsx)(pulseSyncPlayerTooltip.k, {
                                                                title: 'Скачать трек в файл',
                                                                description: (null == i ? void 0 : i.id)
                                                                    ? 'Скачать трек в читаемый файл на вашем ПК'
                                                                    : 'Не удалось получить данные о треке',
                                                                children: (0, m.jsxs)('button', {
                                                                    disabled: !(null == i ? void 0 : i.id),
                                                                    className: 'cpeagBA1_PblpJn8Xgtv UDMYhpDjiAFT3xUx268O '.concat(
                                                                        (null == i ? void 0 : i.id) ? 'HbaqudSqu7Q3mv3zMPGr' : '',
                                                                        ' qU2apWBO1yyEK0lZ3lPO',
                                                                    ),
                                                                    style: {
                                                                        display: 'flex',
                                                                        flexDirection: 'column',
                                                                        gap: '2px',
                                                                        alignSelf: 'center',
                                                                        paddingTop: '5px',
                                                                        paddingInline: '2px',
                                                                    },
                                                                    children: [
                                                                        (0, m.jsx)('span', {
                                                                            className: 'JjlbHZ4FaP9EAcR_1DxF',
                                                                            children: (0, m.jsx)(P.I, {
                                                                                variant: 'download',
                                                                                size: 'xxs',
                                                                                style: {
                                                                                    width: '24px',
                                                                                    height: '24px',
                                                                                },
                                                                            }),
                                                                        }),
                                                                        (0, m.jsx)('div', {
                                                                            style: {
                                                                                backgroundColor: 'var(--ym-controls-color-secondary-text-enabled)',
                                                                                width: ''.concat(-100 === downloadProgress ? 0 : downloadProgress, '%'),
                                                                                transition:
                                                                                    downloadProgress >= 0 && downloadProgress < 100
                                                                                        ? 'width 0.3s'
                                                                                        : 'width 0.3s, opacity 0.3s linear 0.5s',
                                                                                opacity: downloadProgress >= 0 && downloadProgress < 100 ? '1' : '0',
                                                                                height: '2px',
                                                                                borderRadius: '10px',
                                                                            },
                                                                        }),
                                                                    ],
                                                                    onClick: onDownloadClick,
                                                                }),
                                                            }),
                                                            (0, m.jsx)(pulseSyncPlayerTooltip.k, {
                                                                title: 'Качество трека',
                                                                description:
                                                                    (null == parsedTrackQualityInfo ? void 0 : parsedTrackQualityInfo.label) ??
                                                                    'Не удалось получить качество трека',
                                                                children: (0, m.jsx)('div', {
                                                                    className: 'cpeagBA1_PblpJn8Xgtv HbaqudSqu7Q3mv3zMPGr',
                                                                    children: (0, m.jsx)(tD.p$, {
                                                                        placement: 'bottom',
                                                                        open: U,
                                                                        onOpenChange: z,
                                                                        // for PulseSync: BEGIN display the configured codec or quality mark in player settings
                                                                        icon: trackQualityMark
                                                                            ? (0, m.jsx)('span', {
                                                                                  className: tM().settingsButton,
                                                                                  style: {
                                                                                      width: 'auto',
                                                                                      height: 'auto',
                                                                                      'align-content': 'center',
                                                                                  },
                                                                                  children: trackQualityMark,
                                                                              })
                                                                            : (0, m.jsx)(P.I, {
                                                                                  variant: 'settings',
                                                                                  size: 'xs',
                                                                              }),
                                                                        // for PulseSync: END display the configured codec or quality mark in player settings
                                                                        size: 'xxxs',
                                                                        referenceClassName: tM().settingsButton,
                                                                    }),
                                                                }),
                                                            }),
                                                            // for PulseSync: END player-bar cast, download and audio quality controls
                                                        ]),
                                                        // for PulseSync WebHost: END inject native addon items into the player-bar button group
                                                    }),
                                                (0, m.jsx)(tv.r, { variant: th.q.VERTICAL, sonataVolume: null != g ? g : N.volume, onVolumeClick: Q, playbackId: x }),
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    });
                });
            // for PulseSync: END ported tF behavior
            var tU = a(19994),
                tz = a(5866),
                tW = a(69547),
                tK = a.n(tW);
            let tV = (0, h.PA)((e) => {
                    var t;
                    let { className: a, entityMeta: i, isLiked: n, onLikeClick: r, renderSonataControls: o, withLike: s, withFullscreen: l, sonataPlaybackId: d } = e,
                        { user: c, sonataState: u, fullscreenPlayer: _, advert: h } = (0, O.g)(),
                        v = c.isAuthorized && i && !h.isAdvertShown,
                        x = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (t = i.mainAlbum) ? void 0 : t.isPodcast),
                        g = null == i ? void 0 : i.isTrackAudiobook,
                        A = (0, tP.K)(i),
                        N = (0, f.useCallback)(
                            (e) => {
                                if (h.isAdvertShown || !l) return;
                                let t = e.target,
                                    a = t instanceof Element && ['DIV', 'SECTION', 'IMG', 'SPAN'].includes(t.tagName);
                                i && a && !u.isGenerativeContext && _.showFullscreenPlayerModal();
                            },
                            [i, _, u.isGenerativeContext, h.isAdvertShown, l],
                        ),
                        C = (0, f.useMemo)(
                            () =>
                                h.isAdvertShown
                                    ? null
                                    : i
                                      ? g
                                          ? (0, m.jsx)(tf.Z, { explicitSize: 'xxxs', track: i, withAuthor: !0, withSecondaryColor: !0, withArtistLink: !1 })
                                          : x
                                            ? (0, m.jsx)(tg.w, {
                                                  explicitSize: 'xxxs',
                                                  track: i,
                                                  withDate: !1,
                                                  withSecondaryColor: !0,
                                                  withPodcastName: !0,
                                                  withAlbumTitleLink: !1,
                                              })
                                            : (0, m.jsx)(tA.j, { withArtistLink: !1, track: i, withSecondaryColor: !0, withAlbumLink: !1 })
                                      : (0, m.jsxs)('div', {
                                            className: tK().shimmerMeta,
                                            children: [(0, m.jsx)(tU.W, { className: tK().shimmerMetaTitle }), (0, m.jsx)(tU.W, { className: tK().shimmerMetaDescription })],
                                        }),
                            [h.isAdvertShown, i, g, x],
                        ),
                        y = (0, b.L)(() =>
                            h.isAdvertShown
                                ? (0, m.jsx)('div', { className: tK().infoCard })
                                : i
                                  ? (0, m.jsxs)('div', {
                                        className: tK().infoCard,
                                        children: [
                                            (0, m.jsx)(eY.t, {
                                                radius: 's',
                                                className: tK().coverContainer,
                                                children: (0, m.jsx)(tT.B, { className: tK().cover, src: i.coverUri, size: 50, fit: 'cover', withAvatarReplace: !0 }),
                                            }),
                                            (0, m.jsx)('div', { className: tK().description, children: C }),
                                        ],
                                    })
                                  : (0, m.jsxs)('div', {
                                        className: tK().infoCard,
                                        children: [
                                            (0, m.jsx)(eY.t, {
                                                radius: 's',
                                                className: tK().coverContainer,
                                                children: (0, m.jsx)(tU.W, { className: tK().shimmerCover }),
                                            }),
                                            (0, m.jsx)('div', { className: tK().description, children: C }),
                                        ],
                                    }),
                        ),
                        E = (0, b.L)(() => (o ? o({ isMobile: !0, entityMeta: i }) : (0, m.jsx)(tx.$, { isMobile: !0, entityMeta: i })));
                    return (0, m.jsxs)('section', {
                        style: h.isAdvertShown ? void 0 : A,
                        className: (0, p.$)(tK().root, a),
                        onClick: N,
                        'data-test-id': B.e8.player.MOBILE_PLAYERBAR,
                        children: [
                            (0, m.jsx)(eG.q, { children: (0, m.jsx)(L.DZ, { variant: 'h3', id: tw, children: (0, m.jsx)(T.A, { id: 'a11y-regions.player' }) }) }),
                            !u.isGenerativeContext &&
                                (0, m.jsx)(tz.v, {
                                    className: tK().backgroundProgress,
                                    sliderClassName: tK().sliderChangeTimeCode,
                                    isMobile: !0,
                                    isFullscreen: !1,
                                    disabled: !i,
                                    sonataPlaybackId: d,
                                }),
                            (0, m.jsxs)('div', {
                                className: tK().info,
                                children: [
                                    y,
                                    (0, m.jsxs)('div', {
                                        className: tK().infoButtons,
                                        children: [
                                            s &&
                                                i &&
                                                v &&
                                                !h.isAdvertShown &&
                                                (0, m.jsx)(tI.WithOffline, {
                                                    fallback: (0, m.jsx)(tE.c, { isLiked: n, iconSize: 'xs', onClick: r, disabled: !c.isAuthorized }),
                                                }),
                                            E,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                tH = (0, h.PA)((e) => {
                    let { className: t } = e,
                        {
                            settings: { isMobile: a },
                            sonataState: i,
                            fullscreenPlayer: n,
                        } = (0, O.g)(),
                        { isLiked: r, handleLike: o, isDisliked: s, handleDislike: l } = (0, eL.f)(),
                        d = (0, ek.z)(),
                        c = (0, S.c)(() => {
                            if (i.entityMeta) {
                                if (n.isOpened) return void n.close();
                                n.open();
                            }
                        });
                    (0, f.useEffect)(() => {
                        if (!i.isGenerativeContext)
                            return (
                                null == d || d.addShortcutsListener(ej.M.MAIN, eP.l.TOGGLE_FULLSCREEN_PLAYER, c),
                                null == d || d.addShortcutsListener(ej.M.MAIN, eP.l.LIKE, o),
                                null == d || d.addShortcutsListener(ej.M.MAIN, eP.l.DISLIKE, l),
                                () => {
                                    (null == d || d.removeShortcutsListener(ej.M.MAIN, eP.l.TOGGLE_FULLSCREEN_PLAYER),
                                        null == d || d.removeShortcutsListener(ej.M.MAIN, eP.l.LIKE),
                                        null == d || d.removeShortcutsListener(ej.M.MAIN, eP.l.DISLIKE));
                                }
                            );
                    }, [l, o, d, i.isGenerativeContext, i.entityMeta, c]);
                    let u = (0, b.L)(() =>
                        a
                            ? (0, m.jsx)(tV, {
                                  className: (0, p.$)(t, eH().root),
                                  entityMeta: i.entityMeta,
                                  isLiked: r,
                                  onLikeClick: o,
                                  withLike: !0,
                                  withFullscreen: !0,
                              })
                            : (0, m.jsx)(tF, {
                                  className: (0, p.$)(t, eH().root),
                                  entityMeta: i.entityMeta,
                                  isLiked: r,
                                  isDisliked: s,
                                  onDislikeClick: l,
                                  onLikeClick: o,
                                  withLike: !0,
                                  withDislike: !0,
                                  withExtraControls: !0,
                                  withFullscreen: !0,
                              }),
                    );
                    return (0, m.jsxs)(m.Fragment, { children: [u, (0, m.jsx)(eW, { className: eH().adPopup }), (0, m.jsx)(ew, {}), (0, m.jsx)(eK.e, {})] });
                });
            var tY = a(32245),
                tG = a.n(tY);
            let t$ = (0, h.PA)((e) => {
                let { className: t } = e,
                    {
                        redAlert: { text: a, buttonText: i, href: n },
                    } = (0, O.g)(),
                    r = (0, e4.Z)(n),
                    { theme: o } = (0, Y.W)();
                return (0, m.jsx)('div', {
                    className: (0, p.$)(tG().wrapper, t),
                    'data-test-id': B.e8.redAlert.RED_ALERT,
                    children: (0, m.jsxs)('div', {
                        className: (0, p.$)(tG().root, { [tG().root_light]: o === K.S.Light }),
                        children: [
                            (0, m.jsx)(L.HL, {
                                className: tG().text,
                                type: 'controls',
                                variant: 'p',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': B.e8.redAlert.RED_ALERT_TEXT,
                                children: a,
                            }),
                            (0, m.jsx)(w.$, {
                                className: tG().button,
                                color: 'secondary',
                                size: 'm',
                                radius: 'xxxl',
                                onClick: r,
                                'data-test-id': B.e8.redAlert.RED_ALERT_BUTTON,
                                children: (0, m.jsx)(L.HL, { type: 'controls', variant: 'span', size: 'm', weight: 'medium', children: i }),
                            }),
                        ],
                    }),
                });
            });
            var tq = a(99279),
                tZ = a(416),
                tX = a(44450),
                tQ = a(26e3),
                tJ = a(40210),
                t0 = a(91292),
                t1 = a(73856),
                t2 = a.n(t1);
            let t5 = (0, h.PA)((e) => {
                var t, a, i, n, r, o;
                let { className: s, barBelow: l } = e,
                    d = (0, v.usePathname)(),
                    { experiments: c, paywall: u, user: _ } = (0, O.g)(),
                    h = _.hasPlus && d === W.Z.main.href && c.checkExperiment($.z.WebNextProductWithoutRecommendation, 'on') && u.isPassed,
                    { formatMessage: b } = (0, y.A)(),
                    [x, g] = (0, f.useState)(!1),
                    A = null == (t = l.barBelowItem) ? void 0 : t.content.advDisclaimer,
                    N = { 'data-test-id': h ? B.Kq.barBelow.BAR_BELOW_RECOMMENDATIONS_UNAVAILABLE_CONTENT : B.Kq.barBelow.BAR_BELOW_CONTENT },
                    C = (0, f.useMemo)(() => {
                        let e = { title: {}, text: {}, bg: {}, disclaimerTrigger: {} };
                        if (!l.barBelowItem) return e;
                        let { titleColor: t, textColor: a, bgColor: i, bgUrl: n } = l.barBelowItem.content;
                        (t && (e.title.color = t), a && (e.text.color = a), i && (e.bg.backgroundColor = i), n && (e.bg.backgroundImage = 'url("'.concat(n, '")')));
                        let r = a || t;
                        return (r && (e.disclaimerTrigger['--adv-disclaimer-color'] = r), e);
                    }, [l]),
                    E = (0, f.useMemo)(() => {
                        var e;
                        return null == (e = l.barBelowItem)
                            ? void 0
                            : e.content.buttons.map((e) => {
                                  var t, a;
                                  return (0, m.jsx)(
                                      tZ.t,
                                      {
                                          anchorId: null == (t = l.barBelowItem) ? void 0 : t.anchorId,
                                          screenId: null == (a = l.barBelowItem) ? void 0 : a.screenId,
                                          button: e,
                                          buttonSize: 'xs',
                                          buttonClassName: t2().button,
                                          hide: l.hide,
                                          feedbackToken: l.barBelowItem ? l.barBelowItem.feedbackToken : null,
                                      },
                                      e.text,
                                  );
                              });
                    }, [l]),
                    S = (0, f.useCallback)(
                        (e) => {
                            e.animationName.includes('show') ? l.setAnimationAlreadyBeenShown() : e.animationName.includes('hide') && l.setAnimationAlreadyBeenHidden();
                        },
                        [l],
                    ),
                    I = (0, f.useCallback)(
                        (e) => {
                            e.animationName.includes('show') && l.setAnimationAlreadyBeenStarted();
                        },
                        [l],
                    );
                return (0, m.jsx)(tX.r, {
                    page: tQ.l.MUSIC_DEEPLINK_SCREEN,
                    places: [tJ.R.TOP_BUTTON],
                    children: (0, m.jsxs)('section', {
                        className: (0, p.$)(
                            t2().root,
                            {
                                [t2().root_hidden]: !l.isVisible && !l.hideWithAnimation,
                                [t2().root_show]: l.showWithAnimation,
                                [t2().root_hide]: l.hideWithAnimation,
                                [t2().root_productWithoutRecommendation]: h,
                            },
                            s,
                        ),
                        style: C.bg,
                        onAnimationStart: I,
                        onAnimationEnd: S,
                        'aria-label': b({ id: 'bar-below.section-name' }),
                        'data-test-id': B.Kq.barBelow.BAR_BELOW,
                        children: [
                            (null == (a = l.barBelowItem) ? void 0 : a.content.imageUrl) &&
                                (0, m.jsx)(eR._V, {
                                    className: t2().image,
                                    'aria-hidden': !0,
                                    src: null == (i = l.barBelowItem) ? void 0 : i.content.imageUrl,
                                    fit: 'contain',
                                    withAvatarReplace: !h,
                                    withAspectRatio: !0,
                                    'data-test-id': B.Kq.barBelow.BAR_BELOW_IMAGE,
                                }),
                            (0, m.jsxs)('div', {
                                className: t2().content,
                                ...N,
                                children: [
                                    (h || (null == (n = l.barBelowItem) ? void 0 : n.content.title)) &&
                                        (0, m.jsx)(L.DZ, {
                                            className: t2().title,
                                            variant: 'h3',
                                            style: C.title,
                                            lineClamp: h ? void 0 : 2,
                                            'data-test-id': B.Kq.barBelow.BAR_BELOW_TITLE_TEXT,
                                            children: h
                                                ? (0, m.jsx)(T.A, {
                                                      id: 'bar-below.recommendations-unavailable',
                                                      values: {
                                                          collection: (e) =>
                                                              (0, m.jsx)(t0.N, {
                                                                  className: t2().collectionLink,
                                                                  href: W.Z.collection.href,
                                                                  'data-test-id': B.Kq.barBelow.BAR_BELOW_COLLECTION_LINK,
                                                                  children: e,
                                                              }),
                                                      },
                                                  })
                                                : null == (r = l.barBelowItem)
                                                  ? void 0
                                                  : r.content.title,
                                        }),
                                    (null == (o = l.barBelowItem) ? void 0 : o.content.text) &&
                                        (0, m.jsx)(L.DZ, {
                                            className: t2().text,
                                            variant: 'h4',
                                            size: 'xs',
                                            style: C.text,
                                            lineClamp: l.barBelowItem.content.title ? 1 : 2,
                                            'data-test-id': B.Kq.barBelow.BAR_BELOW_SECONDARY_TEXT,
                                            children: l.barBelowItem.content.text,
                                        }),
                                ],
                            }),
                            (0, m.jsx)('div', { className: t2().buttons, children: E }),
                            A &&
                                (0, m.jsx)('div', {
                                    className: t2().advDisclaimer,
                                    children: (0, m.jsxs)(e5.AM, {
                                        placement: 'left-end',
                                        open: x,
                                        onOpenChange: g,
                                        offsetOptions: { mainAxis: 8 },
                                        transform: !1,
                                        children: [
                                            (0, m.jsx)('button', {
                                                type: 'button',
                                                className: t2().advDisclaimerTrigger,
                                                style: C.disclaimerTrigger,
                                                'data-test-id': B.Kq.barBelow.BAR_BELOW_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                children: (0, m.jsx)(T.A, { id: 'ads.ad' }),
                                            }),
                                            (0, m.jsx)(e5.hl, {
                                                className: t2().advDisclaimerContent,
                                                children: (0, m.jsx)('div', {
                                                    className: t2().advDisclaimerInner,
                                                    children: (0, m.jsx)(L.HL, {
                                                        className: t2().advDisclaimerText,
                                                        type: 'text',
                                                        variant: 'p',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': B.Kq.barBelow.BAR_BELOW_ADV_DISCLAIMER_TEXT,
                                                        children: A,
                                                    }),
                                                }),
                                            }),
                                        ],
                                    }),
                                }),
                        ],
                    }),
                });
            });
            var t4 = a(50408),
                t8 = a(86462),
                t9 = a(4086),
                t3 = a(41928),
                t6 = a(91051),
                t7 = a(15382),
                ae = a.n(t7);
            let at = 'buy-subscription-modal',
                aa = (0, h.PA)((e) => {
                    let { modal: t } = e,
                        a = (0, v.useRouter)(),
                        i = (0, t3.N)().get(t9.QG),
                        { user: n } = (0, O.g)(),
                        [r, o] = (0, t4.d)(),
                        {
                            openPaymentWidgetModal: s,
                            isShimmerActive: l,
                            isShimmerVisible: d,
                            mainText: c,
                            mainTextA11y: u,
                            additionText: _,
                            saveOfferAndAuthorize: p,
                        } = (0, t8.D)({ storeName: 'music', offerElement: { element: r, intersectionPropertyId: at } }),
                        h = (0, S.c)(() => {
                            if ((t.close(), !n.isAuthorized)) return void p();
                            s();
                        }),
                        b = (0, S.c)(() => {
                            (t.close(), i.authorizationUrl && a.push(i.authorizationUrl));
                        });
                    return (0, m.jsxs)(m.Fragment, {
                        children: [
                            (0, m.jsx)(L.HL, {
                                className: ae().heading,
                                variant: 'div',
                                weight: 'bold',
                                'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_TITLE,
                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.listen-without-restrictions', values: { nbsp: ' ' } }),
                            }),
                            (0, m.jsxs)('div', {
                                className: ae().buttons,
                                children: [
                                    (0, m.jsx)(t6.b, {
                                        ref: o,
                                        'data-intersection-property-id': at,
                                        mainText: c,
                                        ariaLabel: u,
                                        additionText: _,
                                        isShimmerActive: l,
                                        isShimmerVisible: d,
                                        onClick: h,
                                        className: ae().button,
                                        mainTextClassName: ae().buttonMainText,
                                        additionTextClassName: ae().buttonAdditionText,
                                        'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_SUBSCRIPTION_BUTTON,
                                    }),
                                    (0, m.jsx)(w.$, {
                                        onClick: b,
                                        className: ae().button,
                                        isBlock: !0,
                                        color: 'secondary',
                                        variant: 'default',
                                        size: 'l',
                                        radius: 'xxxl',
                                        'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ALREADY_IN_PLUS_BUTTON,
                                        children: (0, m.jsx)(L.HL, {
                                            className: ae().buttonMainText,
                                            variant: 'span',
                                            weight: 'bold',
                                            children: (0, m.jsx)(T.A, { id: 'buy-subscription.already-in-plus', values: { nbsp: '\xa0' } }),
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var ai = a(98148),
                an = a(7628),
                ar = a(52620),
                ao = a.n(ar);
            let as = 'buy-subscription-benefits-modal',
                al = (0, h.PA)((e) => {
                    let { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, withRoundCover: r } = e,
                        { user: o } = (0, O.g)(),
                        [s, l] = (0, t4.d)(),
                        {
                            openPaymentWidgetModal: d,
                            isShimmerActive: c,
                            isShimmerVisible: u,
                            mainText: _,
                            mainTextA11y: p,
                            additionText: h,
                            oneClickAvailable: v,
                            oneClickDisclaimerText: b,
                            oneClickDisclaimerTextA11y: x,
                            buttonText: f,
                        } = (0, t8.D)({ storeName: 'music', offerElement: { element: s, intersectionPropertyId: as } }),
                        g = !!f && o.isAuthorized,
                        A = !o.isAuthorized,
                        N = o.isAuthorized && !o.hasPlus,
                        C = (0, S.c)(() => {
                            (t.close(), d());
                        });
                    return (0, m.jsxs)(m.Fragment, {
                        children: [
                            (0, m.jsx)(eY.t, {
                                radius: r ? 'round' : 'm',
                                className: ao().entityCover,
                                children: (0, m.jsx)(tT.B, {
                                    fit: 'cover',
                                    src: i || 'https://avatars.mds.yandex.net/get-music-misc/30221/img.69b3f718179e1659eceb7a5c/orig',
                                    size: 110,
                                    withAvatarReplace: !0,
                                    isAvailable: !i || n,
                                }),
                            }),
                            !!a &&
                                (0, m.jsx)(L.HL, {
                                    variant: 'span',
                                    className: ao().entityTitle,
                                    lineClamp: 2,
                                    'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ENTITY_TITLE,
                                    children: a,
                                }),
                            (0, m.jsxs)('div', {
                                className: ao().headingContainer,
                                children: [
                                    (0, m.jsx)(L.HL, {
                                        className: ao().heading,
                                        variant: 'div',
                                        weight: 'bold',
                                        size: 's',
                                        'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_TITLE,
                                        children: (0, m.jsx)(T.A, { id: 'buy-subscription.listen-without-restrictions', values: { nbsp: '\xa0' } }),
                                    }),
                                    g &&
                                        (0, m.jsx)(L.HL, {
                                            className: ao().offerHeading,
                                            variant: 'div',
                                            weight: 'bold',
                                            size: 's',
                                            'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_OFFER_TITLE,
                                            children: (0, m.jsx)(T.A, {
                                                id: 'buy-subscription.offer-for-you',
                                                values: { offerText: null == f ? void 0 : f.toLowerCase() },
                                            }),
                                        }),
                                ],
                            }),
                            (0, m.jsxs)('div', {
                                className: ao().benefits,
                                'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_BENEFITS,
                                children: [
                                    (0, m.jsxs)('div', {
                                        className: ao().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: ao().benefitIcon,
                                                children: (0, m.jsx)(eR._V, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.69a6b052d268e8685d597e08/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.69a6b0e4563d4e7d5eadc110/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: ao().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(L.HL, {
                                                variant: 'span',
                                                className: ao().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-recommendations' }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: ao().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: ao().benefitIcon,
                                                children: (0, m.jsx)(eR._V, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14722da017d15a4f2ec/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.69a6b14722da017d15a4f2eb/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: ao().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(L.HL, {
                                                variant: 'span',
                                                className: ao().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-non-music', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsx)(ai.c, { className: ao().benefitDivider }),
                                    (0, m.jsx)(ai.c, { className: ao().benefitDivider }),
                                    (0, m.jsxs)('div', {
                                        className: ao().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: ao().benefitIcon,
                                                children: (0, m.jsx)(eR._V, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14822da017d15a4f2ee/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14722da017d15a4f2ed/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: ao().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(L.HL, {
                                                variant: 'span',
                                                className: ao().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-offline', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: ao().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: ao().benefitIcon,
                                                children: (0, m.jsx)(eR._V, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b1510974f922f316a6df/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.69a6b1510974f922f316a6de/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: ao().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(L.HL, {
                                                variant: 'span',
                                                className: ao().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-other-services', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            A &&
                                (0, m.jsxs)('div', {
                                    className: ao().loginContainer,
                                    children: [
                                        (0, m.jsx)(an.H, {
                                            size: 'l',
                                            variant: 'default',
                                            buttonText: (0, m.jsx)(L.HL, {
                                                variant: 'span',
                                                size: 'l',
                                                children: (0, m.jsx)(T.A, { id: 'authorization.enter-and-listen-button' }),
                                            }),
                                            className: ao().button,
                                            'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ALREADY_IN_PLUS_BUTTON,
                                        }),
                                        (0, m.jsxs)(L.HL, {
                                            variant: 'div',
                                            size: 'm',
                                            weight: 'medium',
                                            className: ao().bonusText,
                                            'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_BONUS_TEXT,
                                            children: [
                                                (0, m.jsx)(P.I, { variant: 'gift', size: 'xxs', className: ao().giftIcon }),
                                                (0, m.jsx)(T.A, { id: 'payment.learn-personal-bonus' }),
                                            ],
                                        }),
                                    ],
                                }),
                            N &&
                                (0, m.jsxs)(m.Fragment, {
                                    children: [
                                        (0, m.jsx)(t6.b, {
                                            ref: l,
                                            'data-intersection-property-id': as,
                                            mainText: _,
                                            ariaLabel: p,
                                            additionText: h,
                                            isShimmerActive: c,
                                            isShimmerVisible: u,
                                            onClick: C,
                                            className: ao().button,
                                            mainTextClassName: ao().buttonMainText,
                                            additionTextClassName: ao().buttonAdditionText,
                                            color: 'primary',
                                            'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_SUBSCRIPTION_BUTTON,
                                        }),
                                        v &&
                                            (0, m.jsx)(L.HL, {
                                                variant: 'div',
                                                size: 's',
                                                weight: 'normal',
                                                'aria-label': x,
                                                className: ao().oneClickDisclaimerText,
                                                'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_DISCLAIMER_TEXT,
                                                children: b,
                                            }),
                                    ],
                                }),
                        ],
                    });
                });
            var ad = a(75641),
                ac = a.n(ad);
            let au = (0, h.PA)((e) => {
                let { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, isLegalRejected: r, withRoundCover: o } = e,
                    s = (0, b.L)(() =>
                        r ? (0, m.jsx)(aa, { modal: t }) : (0, m.jsx)(al, { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, withRoundCover: o }),
                    );
                return (0, m.jsx)(j.a, {
                    className: ac().root,
                    headerClassName: ac().header,
                    contentClassName: ac().content,
                    size: 'fitContent',
                    placement: 'default',
                    open: t.isOpened,
                    onOpenChange: t.onOpenChange,
                    onClose: t.close,
                    lockScroll: !0,
                    closeButtonDataTestId: B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_CLOSE_BUTTON,
                    'data-test-id': B.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET,
                    children: s,
                });
            });
            au.displayName = 'BuySubscriptionModal';
            let a_ = (0, f.createContext)(null);
            var am = a(80527),
                ap = a(92847),
                ah = a(74973),
                av = a(53158),
                ab = a(7554),
                ax = a.n(ab);
            let af = (0, h.PA)((e) => {
                    var t, a;
                    let { children: i, className: n } = e,
                        { formatMessage: r } = (0, y.A)(),
                        {
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: o },
                            },
                        } = (0, O.g)(),
                        s = (0, ah.Q)(),
                        l = (0, f.useContext)(a_),
                        d = null != (a = null == l ? void 0 : l.isCollapsed) && a,
                        c = (0, S.c)(() => {
                            o.setType(es.h.BRANDING);
                        });
                    return ((0, f.useEffect)(
                        () => () => {
                            o.reset();
                        },
                        [o],
                    ),
                    o.isVisible)
                        ? (0, m.jsxs)('div', {
                              'aria-label': r({ id: 'advert.banner' }),
                              role: 'banner',
                              children: [
                                  (0, m.jsx)(et.N, {
                                      ownerId: ee.P,
                                      containerId: am.E9,
                                      params: am.$,
                                      onLoad: c,
                                      onError: o.toggleHasErrorTrue,
                                      onNoAds: o.toggleNoAdsTrue,
                                      className: (0, p.$)(ax().creative, { [ax().creative_withCollapsedNavbar]: d }),
                                  }),
                                  (0, m.jsx)(et.N, {
                                      ownerId: ee.P,
                                      containerId: am.r_,
                                      params: am.kz,
                                      onLoad: c,
                                      onError: o.toggleHasErrorTrue,
                                      onNoAds: o.toggleNoAdsTrue,
                                  }),
                                  (0, m.jsx)('div', {
                                      className: (0, p.$)(ax().root, n, { [ax().root_withCollapsedNavbar]: d }),
                                      style: null == (t = s.data) ? void 0 : t.style,
                                      children: i,
                                  }),
                              ],
                          })
                        : i;
                }),
                ag = (0, h.PA)((e) => {
                    let { children: t, className: a } = e;
                    return (0, m.jsx)(av.A, { containerId: am.r_, expectedType: ap.k.AXE_GRADIENT, children: (0, m.jsx)(af, { className: a, children: t }) });
                });
            var aA = a(98427),
                aN = a(59304),
                aC = a(49288),
                ay = a.n(aC);
            let aT = (e) => {
                let { refetchRequests: t, closeToast: a } = e,
                    { formatMessage: i } = (0, y.A)(),
                    n = (0, f.useMemo)(
                        () =>
                            (0, m.jsxs)('div', {
                                className: ay().message,
                                children: [
                                    (0, m.jsx)(L.HL, {
                                        className: ay().text,
                                        variant: 'div',
                                        type: 'controls',
                                        size: 'm',
                                        children: (0, m.jsx)(T.A, { id: 'error-messages.error-during-initial-loading' }),
                                    }),
                                    (0, m.jsx)(w.$, {
                                        className: ay().button,
                                        onClick: t,
                                        variant: 'text',
                                        'aria-label': i({ id: 'interface-actions.reload-part-page' }),
                                        icon: (0, m.jsx)(P.I, { variant: 'reset', size: 'xxs', className: ay().icon }),
                                    }),
                                ],
                            }),
                        [i, t],
                    );
                return (0, m.jsx)(aN.$, { className: (0, p.$)(ay().root, ay().important), message: n, closeToast: a });
            };
            var aE = a(29595),
                aB = a(74965),
                aS = a(70787),
                aI = a(74773),
                aw = a(15253),
                aP = a(28166),
                aj = a(94144),
                ak = a(67174);
            let aL = (e) => {
                let { children: t, isEnabled: a } = e,
                    [i, n] = (0, f.useState)(aP.ov),
                    r = (0, S.c)((e) => {
                        let { href: t } = (0, ak.u)(null != e ? e : '', { options: { host: aP.ov } });
                        n(t);
                    }),
                    o = (0, f.useMemo)(() => ({ deeplink: i, setDeeplink: r, isEnabled: a }), [a, r, i]);
                return a ? (0, m.jsx)(aj.H.Provider, { value: o, children: t }) : t;
            };
            var aR = a(19129),
                aD = a(54486);
            let aO = { p1: 'czmwt', p2: 'hsnu', puid1: '', puid2: '' };
            var aM = a(30990),
                aF = a.n(aM);
            let aU = (0, h.PA)((e) => {
                    let { className: t, forwardRef: a, onAdvertChange: i, ...n } = e,
                        {
                            advertBanners: {
                                banners: { topAdvertBanner: r },
                            },
                        } = (0, O.g)(),
                        { formatMessage: o } = (0, y.A)(),
                        s = (0, S.c)((e) => {
                            (void 0 !== e && r.setType(e), i());
                        });
                    return (0, m.jsx)('section', {
                        ref: a,
                        className: (0, p.$)(aF().root, t, { [aF().root_hidden]: !r.isVisible }),
                        'aria-label': o({ id: 'advert.banner' }),
                        role: 'banner',
                        ...n,
                        children: (0, m.jsx)(et.N, {
                            className: aF().advert,
                            ownerId: ee.P,
                            containerId: 'adfox_173831489272852769',
                            params: aO,
                            onLoad: r.setType,
                            onRender: s,
                            onError: r.toggleHasErrorTrue,
                            onNoAds: r.toggleNoAdsTrue,
                        }),
                    });
                }),
                az = (0, f.forwardRef)((e, t) => (0, m.jsx)(aU, { forwardRef: t, ...e }));
            var aW = a(50227),
                aK = a.n(aW);
            let aV = (0, h.PA)((e) => {
                let { children: t } = e,
                    [a, i] = (0, f.useState)(!1),
                    [n, r] = (0, f.useState)(!0),
                    [o, s] = (0, f.useState)(!1),
                    { contentRef: l, contentScrollRef: d } = (0, R.g)(),
                    c = (0, f.useRef)(null),
                    {
                        user: u,
                        settings: { isMobile: _ },
                        advertBanners: {
                            banners: { topAdvertBanner: h },
                        },
                        freeAccess: v,
                    } = (0, O.g)(),
                    b = (!u.isAuthorized || v.isFreeWebUser) && h.isVisible,
                    x = (0, f.useCallback)(() => {
                        (r(!1), i(!0));
                    }, [r, i]),
                    g = (0, f.useCallback)(() => {
                        (r(!0), i(!1));
                    }, [r, i]),
                    A = (0, f.useCallback)(() => {
                        s(!1);
                    }, [s]),
                    N = (0, f.useMemo)(
                        () =>
                            b ? (0, m.jsx)(az, { className: (0, p.$)(aK().banner, { [aK().banner_canShow]: a }), onFocus: x, onBlur: g, onAdvertChange: A, ref: c }) : null,
                        [b, a, x, g, A],
                    ),
                    C = (0, f.useCallback)(() => (_ ? window.scrollY : null == d ? void 0 : d.scrollTop), [d, _]),
                    y = (0, f.useCallback)(() => {
                        if (!N) return;
                        let e = C();
                        if (void 0 === e) return void i(!0);
                        let t = e > 0;
                        if (!_ && l && d) {
                            var a;
                            let e = l.clientHeight + ((null == (a = c.current) ? void 0 : a.offsetHeight) || 0) < d.scrollHeight;
                            e ? r(!0) : !e && t && r(!1);
                        }
                        if (!n || (!t && o)) return;
                        let u = !t;
                        (i(u), u && s(!0));
                    }, [l, d, N, n, C, _, o, i, r, s]);
                (0, f.useEffect)(() => {
                    y();
                }, [y, d]);
                let T = (0, f.useMemo)(() => (0, e_.A)(y, 200), [y]);
                return (
                    (0, aD.L)(_ ? { onScroll: T } : { onScroll: T, elementRef: d }),
                    (0, m.jsxs)('div', { className: aK().root, children: [N, (0, m.jsx)('div', { className: aK().content, children: t })] })
                );
            });
            var aH = a(85838),
                aY = a(50943),
                aG = a.n(aY);
            let a$ = (e) => {
                    let { onDismiss: t, closeToast: a } = e,
                        i = (0, S.c)(() => {
                            (t(), null == a || a());
                        });
                    return (0, m.jsx)(aN.$, {
                        className: aG().root,
                        cover: (0, m.jsx)(eR._V, { className: aG().logo, src: N.src, alt: '', fit: 'contain', withAvatarReplace: !1 }),
                        coverClassName: aG().cover,
                        message: (0, m.jsx)(L.HL, {
                            variant: 'span',
                            type: 'controls',
                            size: 's',
                            'data-test-id': B.S7.NOTIFICATION_RECOMMENDATIONS_UNAVAILABLE_TEXT,
                            children: (0, m.jsx)(T.A, { id: 'notifications-info.recommendations-unavailable' }),
                        }),
                        closeToast: i,
                    });
                },
                aq = (0, h.PA)(() => {
                    let e = (0, v.usePathname)(),
                        { experiments: t, communication: a, user: i } = (0, O.g)(),
                        { notify: n, dismiss: r } = (0, aB.l)(),
                        o = a.isRecommendationsNotificationDismissed,
                        s = i.hasPlus && t.checkExperiment($.z.WebNextProductWithoutRecommendation, 'on'),
                        l = e === W.Z.main.href;
                    return (
                        (0, f.useEffect)(() => {
                            if (!s || l || o) return;
                            let e = n((0, m.jsx)(a$, { onDismiss: a.dismissRecommendationsNotification }), {
                                containerId: aE.u.PRODUCT_WITHOUT_RECOMMENDATION,
                                autoClose: !1,
                                important: !0,
                                single: !1,
                                toastId: 'product-without-recommendation',
                            });
                            return () => r({ notificationId: e, forceClose: !0 });
                        }, [a, r, o, s, l, n]),
                        null
                    );
                });
            var aZ = a(26071),
                aX = a.n(aZ);
            // for PulseSync: BEGIN native NativeAddonNotification helper
            const NativeAddonNotification = ({ notification, iconProps, closeToast }) => {
                const { message, kind, coverUrl, link, isActive } = notification;
                if (kind === 'error' && !iconProps && !coverUrl && !link)
                    return (0, m.jsx)(a(66943).h, {
                        error: message,
                        closeToast,
                    });
                const caption = (0, m.jsxs)(a(29504).HL, {
                    className: kind === 'error' ? a(49397).message : undefined,
                    variant: 'div',
                    type: 'controls',
                    size: 'm',
                    role: kind === 'error' ? 'alert' : 'status',
                    children: [
                        message,
                        link && ' ',
                        link &&
                            (0, m.jsx)(a(91292).N, {
                                href: link.href,
                                className: a(95641).link,
                                onClick: (event) => {
                                    if (!isActive()) return event.preventDefault();
                                    closeToast?.();
                                },
                                children: (0, m.jsx)(a(29504).HL, {
                                    className: a(95641).title,
                                    variant: 'span',
                                    type: 'controls',
                                    size: 'm',
                                    children: link.label,
                                }),
                            }),
                    ],
                });
                return (0, m.jsx)(a(59304).$, {
                    className: kind === 'error' ? a(49397).root : undefined,
                    message: caption,
                    cover: coverUrl
                        ? (0, m.jsx)(a(90688)._V, {
                              src: coverUrl,
                              size: 100,
                              fit: 'cover',
                              className: a(95641).image,
                              'aria-hidden': true,
                          })
                        : iconProps
                          ? (0, m.jsx)(a(52300).I, iconProps)
                          : undefined,
                    coverRadius: 's',
                    closeToast,
                });
            };
            // for PulseSync: END native NativeAddonNotification helper
            let aQ = [{ id: aE.u.INFO }, { id: aE.u.ERROR, limit: 1 }, { id: aE.u.PRODUCT_WITHOUT_RECOMMENDATION }],
                // for PulseSync: BEGIN ported aJ behavior
                aJ = () => {
                    // for PulseSync WebHost: BEGIN register native addon notifications
                    const { notify, dismiss } = (0, aB.l)();
                    (0, f.useEffect)(() => {
                        let unregister;
                        const register = () => {
                            const api = window.pulsesyncApi;
                            if (unregister || !api?.registerNativeNotifications) return;
                            unregister = api.registerNativeNotifications({
                                show: (notification) => {
                                    const { id, icon, kind, durationMs, onClose } = notification;
                                    const iconProps = icon ? a(52300).resolveIcon(icon) : undefined;
                                    if (icon && !iconProps) throw new TypeError('Notification icon is not in the native catalog');
                                    const content = (0, m.jsx)(NativeAddonNotification, {
                                        notification,
                                        iconProps,
                                    });
                                    notify(content, {
                                        containerId: kind === 'error' ? aE.u.ERROR : aE.u.INFO,
                                        toastId: id,
                                        autoClose: durationMs,
                                        single: false,
                                        onClose,
                                    });
                                },
                                dismiss: (id) =>
                                    dismiss({
                                        notificationId: id,
                                        forceClose: true,
                                    }),
                            });
                        };
                        document.addEventListener('pulsesync:runtime-ready', register);
                        register();
                        return () => {
                            document.removeEventListener('pulsesync:runtime-ready', register);
                            unregister?.();
                        };
                    }, [notify, dismiss]);
                    // for PulseSync WebHost: END register native addon notifications

                    let e = (0, f.useRef)(null);
                    return (
                        (0, f.useEffect)(() => {
                            let t = e.current;
                            if (!t) return;
                            let a = '.'.concat(aX().root, ':not(.').concat(aX().recommendations, ')'),
                                i = () => {
                                    let e = Math.max(0, ...Array.from(t.querySelectorAll(a), (e) => e.getBoundingClientRect().height));
                                    t.style.setProperty('--transient-offset', e > 0 ? 'calc(-'.concat(e, 'px - var(--ym-spacer-size-m))') : '0px');
                                },
                                n = new ResizeObserver(i),
                                r = () => {
                                    (n.disconnect(), t.querySelectorAll(a).forEach((e) => n.observe(e)), i());
                                },
                                s = new MutationObserver(r);
                            return (
                                s.observe(t, { childList: !0, subtree: !0 }),
                                r(),
                                () => {
                                    (s.disconnect(), n.disconnect());
                                }
                            );
                        }, []),
                        (0, m.jsxs)('div', {
                            ref: e,
                            className: aX().container,
                            children: [
                                aQ.map((e) => {
                                    let { id: t, limit: a } = e;
                                    return (0, m.jsx)(
                                        aH.Notification,
                                        {
                                            className: (0, p.$)(aX().root, { [aX().recommendations]: t === aE.u.PRODUCT_WITHOUT_RECOMMENDATION }),
                                            enableMultiContainer: !0,
                                            containerId: t,
                                            position: 'bottom-center',
                                            limit: a,
                                        },
                                        t,
                                    );
                                }),
                                (0, m.jsx)(aq, {}),
                            ],
                        })
                    );
                },
                // for PulseSync: END ported aJ behavior
                a0 = a(6087).default.default(
                    () =>
                        Promise.all([
                            a.e(42),
                            a.e(9904),
                            a.e(6075),
                            a.e(1910),
                            a.e(5047),
                            a.e(2828),
                            a.e(9541),
                            a.e(1109),
                            a.e(6740),
                            a.e(9625),
                            a.e(2441),
                            a.e(6580),
                            a.e(1829),
                            a.e(2124),
                            a.e(2803),
                            a.e(8546),
                            a.e(8963),
                            a.e(9202),
                            a.e(9380),
                            a.e(8872),
                            a.e(7618),
                            a.e(4683),
                            a.e(2690),
                            a.e(2671),
                            a.e(617),
                            a.e(4385),
                            a.e(9880),
                        ])
                            .then(a.bind(a, 30016))
                            .then((e) => e.ProductLayoutClientOnlyModalsContent),
                    { ssr: !1 },
                );
            var a1 = a(15816),
                a2 = a(72997),
                a5 = a.n(a2),
                a4 = a(50049),
                a8 = a(19025),
                a9 = a(95694),
                a3 = a(68211),
                a6 = {
                    5881: (e, t, a) => {
                        function i() {
                            for (var e, t, a = 0, i = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            i,
                                            n = '';
                                        if ('string' == typeof t || 'number' == typeof t) n += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (i = e(t[a])) && (n && (n += ' '), (n += i));
                                            else for (a in t) t[a] && (n && (n += ' '), (n += a));
                                        return n;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (a.r(t), a.d(t, { clsx: () => i, default: () => n }));
                        let n = i;
                    },
                    2678: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            root: 'NGdj0oZ2Bt8qdZhP2Tzt',
                            root_collapsed: 'rece5errcONnjJeX0YW8',
                            root_direction_vertical: 'QilmoKKJwk6f0BdkYgrA',
                            root_direction_horizontal: 'AO4rWY4RLVh48fwQw5Qs',
                        };
                    },
                    8946: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = { root: 'yuyI2hMAT7qyL1N14MAQ', root_direction_vertical: 'xfFtKQpgAYvC2jI1tBtS', root_direction_horizontal: 'OGlYJO0lZgpSOhfU2Iru' };
                    },
                    450: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            root: 'Bp1d3U6W8Nrbqi3MRQS_',
                            root_direction_vertical: 'hYfgO_Y8c4rrQsZJWTDZ',
                            ripple: 'UiZ4QyGEVzfvZ3QfQqqA',
                            root_direction_horizontal: 'X_Lr5kqrhzMO6kX8v92s',
                            root_collapsed: 'Q3gGGaIXiJ_oQTiVZBfl',
                            root_variant_main: 'H4trq_Zx2d9qOnQgxmxr',
                            root_animate: 'Kr9rXeXGlqHee2euqH0u',
                            animation_width: 'k8zKIZRDy6LmoaIcEpo8',
                            item: 'A4bDkbQHkwWNGqxO9qhW',
                            item_selected: 'mAd9pgMkWVX5ktCgYINQ',
                            item_direction_vertical: 'Xx9Tg5ugzg1pkf8Zh421',
                            item_direction_horizontal: 'fQVXazc9HwT3NQ8dywCh',
                            iconContainer: 'zpkgiiHgDpbBThy6gavq',
                            textContainer: 'ZrkG6gNYcr4h3hfkhyT1',
                            textContainer_selected: 'xENlRAFvRskKnt8LUObC',
                            textContainer_direction_horizontal: 'xE5fIMRnjd8oSm5BOhpI',
                        };
                    },
                    9432: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            root: 'HcfYy4VfnRHqgXzIdL7w',
                            root_direction_vertical: 'kRmUIkcHKD5AgtpPo8wT',
                            ripple: 'aHtf5XL4YejhYEJNUkYi',
                            root_direction_horizontal: 'ZxlCWb78gIBQ8izioAXa',
                            root_collapsed: 'e1KYSvMXXv0FD4s_yCuw',
                            item: 'ZfF8mQ3Iftpwu0aZgDtG',
                            item_selected: 'Eg3pt5lTL33sOlxorSbN',
                            item_direction_vertical: 'yWJHrpNsBvchs9Jjyokk',
                            item_direction_horizontal: 'bJ7YpssStK5UnpbuTtf2',
                            item_collapsed_vertical: 'uw57VJ37U4rAAHDs0zJR',
                            iconContainer: '_YzsXZGNK8KeaUFC4Ja1',
                            textContainer: 'nxMXCBiVfgH4oxds3f2y',
                            textContainer_selected: 'jhnLSZpmG69Hlxi8n6IO',
                            textContainer_direction_horizontal: 'FH36Kh9OP4VHc2Yv3bIc',
                        };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var n = null;
                            if ((void 0 !== i && (n = '' + i), void 0 !== t.key && (n = '' + t.key), 'key' in t)) for (var r in ((i = {}), t)) 'key' !== r && (i[r] = t[r]);
                            else i = t;
                            return { $$typeof: a, type: e, key: n, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    6384: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.findColorBucketByLightness = t.findColorBucketByHue = t.findColorBucketByName = t.LIGHTNESS_COLOR_BUCKETS = t.COLOR_BUCKETS = void 0),
                            (t.COLOR_BUCKETS = [
                                { name: 'coral', start: 2, end: 19, primary: '#F53700', secondary: '#FFD7CC' },
                                { name: 'tangerine', start: 20, end: 64, primary: '#F56E00', secondary: '#FFE3CC' },
                                { name: 'clover', start: 65, end: 149, primary: '#34C03E', secondary: '#D7F4D9' },
                                { name: 'emerald', start: 150, end: 164, primary: '#00C789', secondary: '#CCFFEF' },
                                { name: 'turquoise', start: 165, end: 179, primary: '#00C7A6', secondary: '#CCFFF7' },
                                { name: 'aquamarine', start: 180, end: 189, primary: '#00B2CC', secondary: '#CCF9FF' },
                                { name: 'glacier', start: 190, end: 204, primary: '#5C8E9B', secondary: '#DFE9EC' },
                                { name: 'slate', start: 205, end: 219, primary: '#4F6C9B', secondary: '#DDE4EE' },
                                { name: 'sapphire', start: 220, end: 234, primary: '#0C41E8', secondary: '#CFDAFC' },
                                { name: 'indigo', start: 235, end: 249, primary: '#160CE8', secondary: '#D1CFFC' },
                                { name: 'amethyst', start: 250, end: 259, primary: '#5035C0', secondary: '#DDD7F4' },
                                { name: 'plum', start: 260, end: 269, primary: '#7C35C0', secondary: '#E6D7F4' },
                                { name: 'orchid', start: 270, end: 299, primary: '#BB1ADB', secondary: '#F3D1FA' },
                                { name: 'raspberry', start: 300, end: 329, primary: '#DB1A7D', secondary: '#FAD1E6' },
                                { name: 'fuchsia', start: 330, end: 339, primary: '#F5007C', secondary: '#FFCCE6' },
                                { name: 'carmine', start: 340, end: 1, primary: '#F5002E', secondary: '#FFCCD6' },
                            ]),
                            (t.LIGHTNESS_COLOR_BUCKETS = [
                                { name: 'amethyst', start: 0, end: 22 },
                                { name: 'indigo', start: 22, end: 32 },
                                { name: 'clover', start: 32, end: 42 },
                                { name: 'raspberry', start: 42, end: 51 },
                                { name: 'aquamarine', start: 51, end: 100 },
                            ]),
                            (t.findColorBucketByName = (e) => t.COLOR_BUCKETS.find((t) => t.name === e)),
                            (t.findColorBucketByHue = (e) =>
                                t.COLOR_BUCKETS.find((t) => ((e, t) => (e.start > e.end ? t >= e.start || t <= e.end : t >= e.start && t <= e.end))(t, e))),
                            (t.findColorBucketByLightness = (e) => {
                                let a = t.LIGHTNESS_COLOR_BUCKETS.find((a, i) =>
                                    ((e, a, i) => (i === t.LIGHTNESS_COLOR_BUCKETS.length - 1 ? a >= e.start && a <= e.end : a >= e.start && a < e.end))(a, e, i),
                                );
                                return (0, t.findColorBucketByName)(null == a ? void 0 : a.name);
                            }));
                    },
                    2633: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.createRipple = void 0),
                            (t.createRipple = function (e, t, a) {
                                let i = null != a ? a : e.currentTarget,
                                    n = document.createElement('span'),
                                    r = Math.max(i.clientWidth, i.clientHeight),
                                    o = r / 2,
                                    s = i.getBoundingClientRect(),
                                    l = 0 === e.clientX ? Math.round(s.width / 2) : e.clientX - s.left,
                                    d = 0 === e.clientY ? Math.round(s.height / 2) : e.clientY - s.top;
                                ((n.style.width = ''.concat(r, 'px')),
                                    (n.style.height = ''.concat(r, 'px')),
                                    (n.style.left = 0 === e.clientX ? '0px' : ''.concat(l - o, 'px')),
                                    (n.style.top = ''.concat(d - o, 'px')),
                                    n.classList.add(t));
                                let c = i.getElementsByClassName(t)[0];
                                (c && c.remove(), i.insertBefore(n, i.firstChild));
                            }));
                    },
                    1848: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getElementFromRefOrElement = void 0),
                            (t.getElementFromRefOrElement = (e) => {
                                if (void 0 !== e) {
                                    if (null === e || e instanceof HTMLElement) return e;
                                    if (null === e.current || e.current instanceof HTMLElement) return e.current;
                                }
                            }));
                    },
                    1888: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getVibePaletteColors =
                                t.getVibeColorBucketSelection =
                                t.getVibePaletteByBucketName =
                                t.FALLBACK_PALETTE =
                                t.FALLBACK_NAME =
                                t.SECONDARY_GRADIENT_STOPS =
                                t.PRIMARY_GRADIENT_STOPS =
                                t.PRIMARY_DARK_IDLE_STOPS =
                                    void 0));
                        let i = a(2660),
                            n = a(6384);
                        ((t.PRIMARY_DARK_IDLE_STOPS = Array.from({ length: 16 }, () => '#000000')),
                            (t.PRIMARY_GRADIENT_STOPS = {
                                carmine: [
                                    '#F5002E',
                                    '#CF0027',
                                    '#AF0021',
                                    '#94001C',
                                    '#7C0017',
                                    '#690014',
                                    '#590011',
                                    '#4B000E',
                                    '#40000C',
                                    '#36000A',
                                    '#2D0008',
                                    '#250007',
                                    '#1D0005',
                                    '#140004',
                                    '#0B0002',
                                    '#000000',
                                ],
                                fuchsia: [
                                    '#F5007C',
                                    '#CF0069',
                                    '#AF0059',
                                    '#94004B',
                                    '#7C003F',
                                    '#690035',
                                    '#59002D',
                                    '#4B0026',
                                    '#400020',
                                    '#36001B',
                                    '#2D0017',
                                    '#250013',
                                    '#1D000F',
                                    '#14000A',
                                    '#0B0006',
                                    '#000000',
                                ],
                                coral: [
                                    '#F53700',
                                    '#CF2F00',
                                    '#AF2700',
                                    '#942100',
                                    '#7C1C00',
                                    '#691800',
                                    '#591400',
                                    '#4B1100',
                                    '#400E00',
                                    '#360C00',
                                    '#2D0A00',
                                    '#250800',
                                    '#1D0700',
                                    '#140400',
                                    '#0B0200',
                                    '#000000',
                                ],
                                tangerine: [
                                    '#F56E00',
                                    '#CF5D00',
                                    '#AF4F00',
                                    '#944200',
                                    '#7C3800',
                                    '#692F00',
                                    '#592800',
                                    '#4B2200',
                                    '#401D00',
                                    '#361800',
                                    '#2D1400',
                                    '#251100',
                                    '#1D0D00',
                                    '#140900',
                                    '#0B0500',
                                    '#000000',
                                ],
                                clover: [
                                    '#34C03E',
                                    '#2CA334',
                                    '#25892C',
                                    '#1F7425',
                                    '#1A621F',
                                    '#16521B',
                                    '#134516',
                                    '#103B13',
                                    '#0D3210',
                                    '#0B2A0E',
                                    '#0A230B',
                                    '#081D09',
                                    '#061707',
                                    '#041005',
                                    '#020903',
                                    '#000000',
                                ],
                                emerald: [
                                    '#00C789',
                                    '#00A874',
                                    '#008E62',
                                    '#007853',
                                    '#006545',
                                    '#00553B',
                                    '#004832',
                                    '#003D2A',
                                    '#003424',
                                    '#002C1E',
                                    '#002519',
                                    '#001E15',
                                    '#001810',
                                    '#00100B',
                                    '#000906',
                                    '#000000',
                                ],
                                turquoise: [
                                    '#00C7A6',
                                    '#00A88C',
                                    '#008E77',
                                    '#007864',
                                    '#006554',
                                    '#005547',
                                    '#00483C',
                                    '#003D33',
                                    '#00342B',
                                    '#002C25',
                                    '#00251E',
                                    '#001E19',
                                    '#001814',
                                    '#00100E',
                                    '#000907',
                                    '#000000',
                                ],
                                aquamarine: [
                                    '#00B2CC',
                                    '#0096AC',
                                    '#007F92',
                                    '#006C7B',
                                    '#005A67',
                                    '#004C57',
                                    '#00414A',
                                    '#00363E',
                                    '#002E35',
                                    '#00272D',
                                    '#002125',
                                    '#001B1F',
                                    '#001518',
                                    '#000F11',
                                    '#000809',
                                    '#000000',
                                ],
                                glacier: [
                                    '#5C8E9B',
                                    '#4E7883',
                                    '#42666F',
                                    '#37565D',
                                    '#2F484F',
                                    '#273D42',
                                    '#213338',
                                    '#1C2B2F',
                                    '#182528',
                                    '#141F22',
                                    '#111A1C',
                                    '#0E1517',
                                    '#0B1112',
                                    '#080C0D',
                                    '#040607',
                                    '#000000',
                                ],
                                slate: [
                                    '#4F6C9B',
                                    '#435B83',
                                    '#384D6F',
                                    '#30415D',
                                    '#28374F',
                                    '#222E42',
                                    '#1D2738',
                                    '#18212F',
                                    '#141C28',
                                    '#111822',
                                    '#0F141C',
                                    '#0C1017',
                                    '#090D12',
                                    '#07090D',
                                    '#040507',
                                    '#000000',
                                ],
                                sapphire: [
                                    '#0C41E8',
                                    '#0A37C4',
                                    '#092EA6',
                                    '#07278C',
                                    '#062176',
                                    '#051C63',
                                    '#041854',
                                    '#041447',
                                    '#03113C',
                                    '#030E33',
                                    '#020C2B',
                                    '#020A23',
                                    '#01081B',
                                    '#010513',
                                    '#01030A',
                                    '#000000',
                                ],
                                indigo: [
                                    '#160CE8',
                                    '#130AC4',
                                    '#1009A6',
                                    '#0D078C',
                                    '#0B0676',
                                    '#090563',
                                    '#080454',
                                    '#070447',
                                    '#06033C',
                                    '#050333',
                                    '#04022B',
                                    '#030223',
                                    '#03011B',
                                    '#020113',
                                    '#01010A',
                                    '#000000',
                                ],
                                amethyst: [
                                    '#5035C0',
                                    '#442DA3',
                                    '#392689',
                                    '#302074',
                                    '#291B62',
                                    '#221752',
                                    '#1D1345',
                                    '#18103B',
                                    '#150E32',
                                    '#120C2A',
                                    '#0F0A23',
                                    '#0C081D',
                                    '#090617',
                                    '#070410',
                                    '#040209',
                                    '#000000',
                                ],
                                plum: [
                                    '#7C35C0',
                                    '#692DA3',
                                    '#592689',
                                    '#4B2074',
                                    '#3F1B62',
                                    '#351752',
                                    '#2D1345',
                                    '#26103B',
                                    '#200E32',
                                    '#1B0C2A',
                                    '#170A23',
                                    '#13081D',
                                    '#0F0617',
                                    '#0A0410',
                                    '#060209',
                                    '#000000',
                                ],
                                orchid: [
                                    '#BB1ADB',
                                    '#9E16B9',
                                    '#86139D',
                                    '#711084',
                                    '#5F0D6F',
                                    '#500B5E',
                                    '#44094F',
                                    '#390843',
                                    '#310739',
                                    '#290630',
                                    '#220528',
                                    '#1C0421',
                                    '#16031A',
                                    '#100212',
                                    '#08010A',
                                    '#000000',
                                ],
                                raspberry: [
                                    '#DB1A7D',
                                    '#B9166A',
                                    '#9D1359',
                                    '#84104B',
                                    '#6F0D40',
                                    '#5E0B36',
                                    '#4F092D',
                                    '#430826',
                                    '#390720',
                                    '#30061B',
                                    '#280517',
                                    '#210413',
                                    '#1A030F',
                                    '#12020A',
                                    '#0A0106',
                                    '#000000',
                                ],
                            }),
                            (t.SECONDARY_GRADIENT_STOPS = {
                                carmine: [
                                    '#FFCCD6',
                                    '#D8ADB5',
                                    '#B69299',
                                    '#9A7B81',
                                    '#82686D',
                                    '#6D575C',
                                    '#5C4A4D',
                                    '#4E3E42',
                                    '#423538',
                                    '#382D2F',
                                    '#2F2527',
                                    '#261F20',
                                    '#1E1819',
                                    '#151112',
                                    '#0B090A',
                                    '#000000',
                                ],
                                fuchsia: [
                                    '#FFCCE6',
                                    '#D8ADC3',
                                    '#B692A4',
                                    '#9A7B8B',
                                    '#826875',
                                    '#6D5763',
                                    '#5C4A53',
                                    '#4E3E46',
                                    '#42353C',
                                    '#382D32',
                                    '#2F252A',
                                    '#261F23',
                                    '#1E181B',
                                    '#151113',
                                    '#0B090A',
                                    '#000000',
                                ],
                                coral: [
                                    '#FFD7CC',
                                    '#D8B6AD',
                                    '#B69A92',
                                    '#9A827B',
                                    '#826D68',
                                    '#6D5C57',
                                    '#5C4E4A',
                                    '#4E423E',
                                    '#423835',
                                    '#382F2D',
                                    '#2F2825',
                                    '#26201F',
                                    '#1E1918',
                                    '#151211',
                                    '#0B0A09',
                                    '#000000',
                                ],
                                tangerine: [
                                    '#FFE3CC',
                                    '#D8C0AD',
                                    '#B6A292',
                                    '#9A897B',
                                    '#827368',
                                    '#6D6157',
                                    '#5C524A',
                                    '#4E463E',
                                    '#423B35',
                                    '#38322D',
                                    '#2F2A25',
                                    '#26221F',
                                    '#1E1B18',
                                    '#151311',
                                    '#0B0A09',
                                    '#000000',
                                ],
                                clover: [
                                    '#D7F4D9',
                                    '#B6CFB8',
                                    '#9AAE9B',
                                    '#829383',
                                    '#6D7C6E',
                                    '#5C695D',
                                    '#4E584F',
                                    '#424B42',
                                    '#383F38',
                                    '#2F3630',
                                    '#282D28',
                                    '#202521',
                                    '#191D1A',
                                    '#121412',
                                    '#0A0B0A',
                                    '#000000',
                                ],
                                emerald: [
                                    '#CCFFEF',
                                    '#ADD8CA',
                                    '#92B6AB',
                                    '#7B9A90',
                                    '#688279',
                                    '#576D66',
                                    '#4A5C56',
                                    '#3E4E49',
                                    '#35423E',
                                    '#2D3834',
                                    '#252F2C',
                                    '#1F2624',
                                    '#181E1C',
                                    '#111514',
                                    '#090B0B',
                                    '#000000',
                                ],
                                turquoise: [
                                    '#CCFFF7',
                                    '#ADD8D1',
                                    '#92B6B1',
                                    '#7B9A95',
                                    '#68827D',
                                    '#576D6A',
                                    '#4A5C59',
                                    '#3E4E4C',
                                    '#354240',
                                    '#2D3836',
                                    '#252F2D',
                                    '#1F2625',
                                    '#181E1D',
                                    '#111515',
                                    '#090B0B',
                                    '#000000',
                                ],
                                aquamarine: [
                                    '#CCF9FF',
                                    '#ADD3D8',
                                    '#92B2B6',
                                    '#7B969A',
                                    '#687F82',
                                    '#576B6D',
                                    '#4A5A5C',
                                    '#3E4C4E',
                                    '#354142',
                                    '#2D3738',
                                    '#252E2F',
                                    '#1F2626',
                                    '#181D1E',
                                    '#111515',
                                    '#090B0B',
                                    '#000000',
                                ],
                                glacier: [
                                    '#DFE9EC',
                                    '#BDC5C8',
                                    '#9FA7A9',
                                    '#868C8E',
                                    '#717678',
                                    '#606465',
                                    '#515455',
                                    '#444748',
                                    '#3A3C3D',
                                    '#313334',
                                    '#292B2B',
                                    '#222324',
                                    '#1A1B1C',
                                    '#131314',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                slate: [
                                    '#DDE4EE',
                                    '#BBC1CA',
                                    '#9EA3AA',
                                    '#85898F',
                                    '#707479',
                                    '#5F6266',
                                    '#505256',
                                    '#444649',
                                    '#393B3E',
                                    '#303234',
                                    '#292A2C',
                                    '#212224',
                                    '#1A1B1C',
                                    '#121314',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                sapphire: [
                                    '#CFDAFC',
                                    '#AFB9D5',
                                    '#949CB4',
                                    '#7D8398',
                                    '#696F80',
                                    '#595D6C',
                                    '#4B4F5B',
                                    '#3F434D',
                                    '#363941',
                                    '#2D3037',
                                    '#26282E',
                                    '#1F2126',
                                    '#181A1E',
                                    '#111215',
                                    '#090A0B',
                                    '#000000',
                                ],
                                indigo: [
                                    '#D1CFFC',
                                    '#B1AFD5',
                                    '#9594B4',
                                    '#7E7D98',
                                    '#6A6980',
                                    '#5A596C',
                                    '#4C4B5B',
                                    '#403F4D',
                                    '#363641',
                                    '#2E2D37',
                                    '#26262E',
                                    '#1F1F26',
                                    '#19181E',
                                    '#111115',
                                    '#09090B',
                                    '#000000',
                                ],
                                amethyst: [
                                    '#DDD7F4',
                                    '#BBB6CF',
                                    '#9E9AAE',
                                    '#858293',
                                    '#706D7C',
                                    '#5F5C69',
                                    '#504E58',
                                    '#44424B',
                                    '#39383F',
                                    '#302F36',
                                    '#29282D',
                                    '#212025',
                                    '#1A191D',
                                    '#121214',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                plum: [
                                    '#E6D7F4',
                                    '#C3B6CF',
                                    '#A49AAE',
                                    '#8B8293',
                                    '#756D7C',
                                    '#635C69',
                                    '#534E58',
                                    '#46424B',
                                    '#3C383F',
                                    '#322F36',
                                    '#2A282D',
                                    '#232025',
                                    '#1B191D',
                                    '#131214',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                orchid: [
                                    '#F3D1FA',
                                    '#CEB1D4',
                                    '#AE95B3',
                                    '#937E97',
                                    '#7B6A7F',
                                    '#685A6B',
                                    '#584C5A',
                                    '#4A404D',
                                    '#3F3641',
                                    '#352E37',
                                    '#2D262E',
                                    '#251F26',
                                    '#1D191D',
                                    '#141115',
                                    '#0B090B',
                                    '#000000',
                                ],
                                raspberry: [
                                    '#FAD1E6',
                                    '#D4B1C3',
                                    '#B395A4',
                                    '#977E8B',
                                    '#7F6A75',
                                    '#6B5A63',
                                    '#5A4C53',
                                    '#4D4046',
                                    '#41363C',
                                    '#372E32',
                                    '#2E262A',
                                    '#261F23',
                                    '#1D191B',
                                    '#151113',
                                    '#0B090A',
                                    '#000000',
                                ],
                            }),
                            (t.FALLBACK_NAME = 'slate'),
                            (t.FALLBACK_PALETTE = {
                                primary: '#4F6C9B',
                                secondary: '#DDE4EE',
                                primaryStops: t.PRIMARY_GRADIENT_STOPS[t.FALLBACK_NAME],
                                secondaryStops: t.SECONDARY_GRADIENT_STOPS[t.FALLBACK_NAME],
                                primaryDarkIdleStops: t.PRIMARY_DARK_IDLE_STOPS,
                            }));
                        let r = (e) => ({
                            primary: e.primary,
                            secondary: e.secondary,
                            primaryStops: t.PRIMARY_GRADIENT_STOPS[e.name],
                            secondaryStops: t.SECONDARY_GRADIENT_STOPS[e.name],
                            primaryDarkIdleStops: t.PRIMARY_DARK_IDLE_STOPS,
                        });
                        ((t.getVibePaletteByBucketName = (e) => {
                            let a = (0, n.findColorBucketByName)(e);
                            return a ? r(a) : t.FALLBACK_PALETTE;
                        }),
                            (t.getVibeColorBucketSelection = (e) => {
                                let t = (0, i.hexToHsl)(e),
                                    a = t.s > 0 ? 'hue' : 'lightness';
                                return { bucket: 'hue' === a ? (0, n.findColorBucketByHue)(t.h) : (0, n.findColorBucketByLightness)(t.l), hsl: t, mode: a };
                            }),
                            (t.getVibePaletteColors = (e) => {
                                if (!e) return t.FALLBACK_PALETTE;
                                let { bucket: a } = (0, t.getVibeColorBucketSelection)(e);
                                return a ? r(a) : t.FALLBACK_PALETTE;
                            }));
                    },
                    6882: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.getVibePaletteColors = t.getElementFromRefOrElement = t.createRipple = void 0));
                        var i = a(2633);
                        Object.defineProperty(t, 'createRipple', {
                            enumerable: !0,
                            get: function () {
                                return i.createRipple;
                            },
                        });
                        var n = a(1848);
                        Object.defineProperty(t, 'getElementFromRefOrElement', {
                            enumerable: !0,
                            get: function () {
                                return n.getElementFromRefOrElement;
                            },
                        });
                        var r = a(1888);
                        Object.defineProperty(t, 'getVibePaletteColors', {
                            enumerable: !0,
                            get: function () {
                                return r.getVibePaletteColors;
                            },
                        });
                    },
                    8122: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Navigation = void 0));
                        let n = a(4377),
                            r = a(5881),
                            o = a(9779),
                            s = i(a(2678));
                        t.Navigation = function (e) {
                            let { className: t, children: a, collapsed: i = !1, direction: l = 'vertical', ...d } = e;
                            return (0, n.jsx)(o.NavigationProvider, {
                                collapsed: i,
                                direction: l,
                                children: (0, n.jsx)('nav', {
                                    className: (0, r.clsx)(s.default.root, s.default['root_direction_'.concat(l)], { [s.default.root_collapsed]: i }, t),
                                    'aria-label': d['aria-label'],
                                    ...d,
                                    children: a,
                                }),
                            });
                        };
                    },
                    9779: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.NavigationProvider = t.NavigationContext = void 0));
                        let i = a(4377),
                            n = a(810);
                        ((t.NavigationContext = (0, n.createContext)({ collapsed: !1, direction: 'vertical' })),
                            (t.NavigationProvider = (e) => {
                                let { collapsed: a, direction: r, children: o } = e,
                                    s = (0, n.useMemo)(() => ({ collapsed: a, direction: r }), [a, r]);
                                return (0, i.jsx)(t.NavigationContext.Provider, { value: s, children: o });
                            }));
                    },
                    2676: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.NavigationGroup = void 0));
                        let n = a(4377),
                            r = a(810),
                            o = a(5881),
                            s = a(9779),
                            l = i(a(8946));
                        t.NavigationGroup = function (e) {
                            let { className: t, children: a, ...i } = e,
                                d = (0, r.createRef)(),
                                { direction: c } = (0, r.useContext)(s.NavigationContext);
                            return (0, n.jsx)('ol', { ref: d, className: (0, o.clsx)(l.default.root, l.default['root_direction_'.concat(c)], t), ...i, children: a });
                        };
                    },
                    9699: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.NavigationItem = t.NavigationItemComponent = void 0));
                        let n = a(4377),
                            r = a(810),
                            o = a(5881),
                            s = a(9779),
                            l = a(6882),
                            d = i(a(450)),
                            c = i(a(9432));
                        function u(e) {
                            let {
                                    className: t = '',
                                    forwardRef: a,
                                    children: i,
                                    selected: u = !1,
                                    shownAnimation: _,
                                    withRipple: m = !1,
                                    variant: p = 'default',
                                    isNewVisualVersion: h,
                                    ...v
                                } = e,
                                { collapsed: b, direction: x } = (0, r.useContext)(s.NavigationContext),
                                f = h ? c.default : d.default,
                                g = (0, r.useCallback)(
                                    (e) => {
                                        m && (0, l.createRipple)(e, f.ripple);
                                    },
                                    [f.ripple, m],
                                ),
                                [A, N] = r.Children.toArray(i.props.children),
                                C = (0, r.useMemo)(
                                    () =>
                                        (0, n.jsxs)(n.Fragment, {
                                            children: [
                                                (0, n.jsx)('div', { className: f.iconContainer, children: A }),
                                                (0, n.jsx)('div', {
                                                    className: (0, o.clsx)(f.textContainer, f['textContainer_direction_'.concat(x)], { [f.textContainer_selected]: u }),
                                                    children: N,
                                                }),
                                            ],
                                        }),
                                    [f, A, x, u, N],
                                ),
                                y = (0, r.cloneElement)(i, {
                                    className: (0, o.clsx)(
                                        f.item,
                                        f['item_direction_'.concat(x)],
                                        { [f.item_selected]: u, [f['item_collapsed_'.concat(x)]]: b },
                                        i.props.className,
                                    ),
                                    children: C,
                                });
                            return (0, n.jsx)('li', {
                                ref: a,
                                className: (0, o.clsx)(
                                    f.root,
                                    f['root_direction_'.concat(x)],
                                    f['root_variant_'.concat(p)],
                                    { [f.root_animate]: _, [f.root_collapsed]: b },
                                    t,
                                ),
                                'aria-current': !!u && 'page',
                                onClick: g,
                                ...v,
                                children: y,
                            });
                        }
                        ((t.NavigationItemComponent = u), (t.NavigationItem = (0, r.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }))));
                    },
                    2660: (e) => {
                        e.exports = a3;
                    },
                    810: (e) => {
                        e.exports = g;
                    },
                },
                a7 = {};
            function ie(e) {
                var t = a7[e];
                if (void 0 !== t) return t.exports;
                var a = (a7[e] = { exports: {} });
                return (a6[e].call(a.exports, a, a.exports, ie), a.exports);
            }
            ((ie.d = (e, t) => {
                for (var a in t) ie.o(t, a) && !ie.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (ie.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (ie.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var it = {};
            (() => {
                (Object.defineProperty(it, 'X$', { value: !0 }), (it.Dx = it.KB = it.W_ = void 0));
                var e = ie(8122);
                Object.defineProperty(it, 'W_', {
                    enumerable: !0,
                    get: function () {
                        return e.Navigation;
                    },
                });
                var t = ie(2676);
                Object.defineProperty(it, 'KB', {
                    enumerable: !0,
                    get: function () {
                        return t.NavigationGroup;
                    },
                });
                var a = ie(9699);
                Object.defineProperty(it, 'Dx', {
                    enumerable: !0,
                    get: function () {
                        return a.NavigationItem;
                    },
                });
            })();
            var ia = it.W_,
                ii = it.KB,
                ir = it.Dx;
            it.X$;
            var io = a(53643),
                // for PulseSync: BEGIN ported is behavior
                is = (function (e) {
                    return (
                        (e.SEARCH = 'SEARCH'),
                        (e.HOME = 'HOME'),
                        (e.FOR_YOU_AND_TRENDS = 'FOR_YOU_AND_TRENDS'),
                        (e.CONCERTS = 'CONCERTS'),
                        (e.NON_MUSIC = 'NON_MUSIC'),
                        (e.KIDS = 'KIDS'),
                        (e.COLLECTION = 'COLLECTION'),
                        (e.PLUS = 'PLUS'),
                        (e.MUZMARKET = 'MUZMARKET'),
                        // for PulseSync: BEGIN settings sidebar navigation item ID
                        (e.SETTINGS = 'SETTINGS'),
                        // for PulseSync: END settings sidebar navigation item ID
                        e
                    );
                })({}),
                // for PulseSync: END ported is behavior
                il = a(77356),
                id = a(46312);
            let // for PulseSync: BEGIN ported ic behavior
                ic = () => {
                    let { user: e, experiments: t, location: a, slam: i, settings: n } = (0, O.g)(),
                        { formatMessage: r } = (0, y.A)(),
                        o = ((e) => {
                            let {
                                    checkExperiment: t,
                                    formatMessage: a,
                                    hasPlus: i,
                                    isAuthorized: n,
                                    isChildModeEnabled: r,
                                    isMobile: o,
                                    isOfflineModeEnabled: s,
                                    isWebApplication: l,
                                    tld: d,
                                } = e,
                                c = [],
                                u = t($.z.WebNextNewWaveTab, 'on') || t($.z.WebNextNewWaveTab, 'on1');
                            if (
                                (t($.z.WebNextDisableSearch, 'on') ||
                                    c.push({ id: is.SEARCH, path: W.Z.search.href, availablePaths: [W.Z.search.href], title: a({ id: 'navigation.search' }), isEnabled: !s }),
                                c.push({
                                    id: is.HOME,
                                    path: W.Z.main.href,
                                    availablePaths: [W.Z.main.href],
                                    title: a(u ? { id: 'navigation.page-my-vibe' } : { id: 'navigation.page-main' }),
                                    isEnabled: !s,
                                }),
                                u)
                            ) {
                                let e = n ? id.p.MAIN : id.p.MAIN_NOLOGIN,
                                    t = (0, ak.u)('/landing/:skeleton', { params: { skeleton: e } }).href;
                                c.push({ id: is.FOR_YOU_AND_TRENDS, path: t, availablePaths: [t], title: a({ id: 'navigation.page-for-you-and-trends' }), isEnabled: !s });
                            }
                            return (
                                t($.z.WebNextConcertsTab, 'on') &&
                                    !t($.z.WebNextDisableConcertsTab, 'on') &&
                                    i &&
                                    c.push({
                                        id: is.CONCERTS,
                                        path: W.Z.concerts.href,
                                        availablePaths: [W.Z.concerts.href],
                                        title: a({ id: 'entity-names.concerts' }),
                                        isEnabled: !s,
                                    }),
                                t($.z.WebNextDisableNonMusic, 'on') ||
                                    c.push({
                                        id: is.NON_MUSIC,
                                        path: '/non-music',
                                        availablePaths: ['/non-music'],
                                        title: a({ id: 'entity-names.podcasts-and-books' }),
                                        isEnabled: !s,
                                    }),
                                !t($.z.WebNextDisableKids, 'on') &&
                                    r &&
                                    c.push({ id: is.KIDS, path: W.Z.kids.href, availablePaths: [W.Z.kids.href], title: a({ id: 'kids.for-kids' }), isEnabled: !s }),
                                !t($.z.WebNextDisableCollection, 'on') &&
                                    n &&
                                    c.push({
                                        id: is.COLLECTION,
                                        path: W.Z.collection.href,
                                        availablePaths: [W.Z.collection.href, W.Z.mymusic.href],
                                        title: a({ id: 'navigation.page-collection' }),
                                        isEnabled: !0,
                                    }),
                                // for PulseSync: BEGIN add the desktop settings sidebar navigation item
                                n &&
                                    c.push({
                                        id: is.SETTINGS,
                                        path: W.Z.settings.href,
                                        availablePaths: [W.Z.settings.href],
                                        title: a({ id: 'page.settings' }),
                                        isEnabled: !0,
                                    }),
                                // for PulseSync: END add the desktop settings sidebar navigation item
                                !t($.z.WebNextDisablePlus, 'on') &&
                                    t($.z.WebNextPlusOptionsMarketplace, 'on') &&
                                    l &&
                                    !o &&
                                    i &&
                                    c.push({ id: is.PLUS, path: '/plus', availablePaths: ['/plus'], title: a({ id: 'navigation.page-plus' }), isEnabled: !0 }),
                                t($.z.WebNextMarketLanding, 'on') &&
                                    'ru' === d &&
                                    !o &&
                                    n &&
                                    c.push({
                                        id: is.MUZMARKET,
                                        path: W.Z.muzmarket.href,
                                        availablePaths: [W.Z.muzmarket.href],
                                        title: a({ id: 'navigation.page-muzmarket' }),
                                        isEnabled: !s,
                                    }),
                                c
                            );
                        })({
                            checkExperiment: (e, a) => t.checkExperiment(e, a),
                            formatMessage: r,
                            hasPlus: e.hasPlus,
                            isAuthorized: e.isAuthorized,
                            isChildModeEnabled: e.settings.isChildModeEnabled,
                            isMobile: !!n.isMobile,
                            isOfflineModeEnabled: !!i.isOfflineModeEnabled,
                            isWebApplication: e8.$3,
                            tld: a.tld,
                        }),
                        s = t.checkExperiment($.z.WebNextNewWaveTab, 'on') || t.checkExperiment($.z.WebNextNewWaveTab, 'on1'),
                        l = {
                            [is.SEARCH]: () => ({
                                icon: 'search',
                                iconSelected: 'search_selected',
                                iconNewVersion: 'navigationSearch',
                                iconNewVersionSelected: 'navigationSearch',
                                analyticsParams: { to: X.AppScreen.SearchScreen, entityType: X.EntityTypes.Search },
                            }),
                            [is.HOME]: () => {
                                let e = s && t.checkExperiment($.z.WebNextNdaLabelOnWaveTab, 'on') ? 'navigationMyVibeNDA' : 'navigationMyVibe';
                                return {
                                    icon: 'home',
                                    iconSelected: 'home_selected',
                                    iconNewVersion: s ? e : 'navigationForYouAndTrends',
                                    iconNewVersionSelected: s ? e : 'navigationForYouAndTrends_selected',
                                    analyticsParams: { to: s ? X.AppScreen.WaveLandingScreen : X.AppScreen.MainScreen, entityType: X.EntityTypes.Home },
                                };
                            },
                            [is.FOR_YOU_AND_TRENDS]: () => ({
                                icon: 'home',
                                iconSelected: 'home_selected',
                                iconNewVersion: 'navigationForYouAndTrends',
                                iconNewVersionSelected: 'navigationForYouAndTrends_selected',
                                analyticsParams: { to: X.AppScreen.ForYouScreen, entityType: X.EntityTypes.Home },
                            }),
                            [is.CONCERTS]: () => ({
                                icon: 'ticket',
                                iconSelected: 'ticket_selected',
                                iconNewVersion: 'navigationConcerts',
                                iconNewVersionSelected: 'navigationConcerts_selected',
                                analyticsParams: { to: X.AppScreen.ConcertsLandingScreen, entityType: X.EntityTypes.Concerts },
                                onboardingConfig: {
                                    id: il.h.CONCERTS_TAB,
                                    text: r({ id: 'concerts.onboarding' }, { nbsp: '\xa0' }),
                                    isEnabled: t.checkExperiment($.z.WebNextConcertTabOnboarding, 'on'),
                                },
                            }),
                            [is.NON_MUSIC]: () => ({
                                icon: 'non_music',
                                iconSelected: 'non_music_selected',
                                iconNewVersion: 'navigationNonMusic',
                                iconNewVersionSelected: 'navigationNonMusic_selected',
                                analyticsParams: { to: X.AppScreen.NonmusicLandingScreen, entityType: X.EntityTypes.NonMusic },
                            }),
                            [is.KIDS]: () => ({
                                icon: 'kids',
                                iconSelected: 'kids_selected',
                                iconNewVersion: 'navigationKids',
                                iconNewVersionSelected: 'navigationKids_selected',
                                analyticsParams: { to: X.AppScreen.KidsLandingScreen, entityType: X.EntityTypes.Kids },
                            }),
                            [is.COLLECTION]: () => ({
                                icon: 'collections',
                                iconSelected: 'collections_selected',
                                iconNewVersion: 'navigationCollection',
                                iconNewVersionSelected: 'navigationCollection_selected',
                                analyticsParams: { to: X.AppScreen.CollectionLandingScreen, entityType: X.EntityTypes.Collection },
                            }),
                            // for PulseSync: BEGIN settings sidebar icon and analytics metadata
                            [is.SETTINGS]: () => ({
                                icon: 'settingsGear',
                                iconSelected: 'settingsGear',
                                iconNewVersion: 'settingsGear',
                                iconNewVersionSelected: 'settingsGear',
                                analyticsParams: { to: X.AppScreen.SettingsScreen, entityType: X.EntityTypes.Profile },
                            }),
                            // for PulseSync: END settings sidebar icon and analytics metadata
                            [is.PLUS]: () => ({
                                icon: 'plusOutlined',
                                iconSelected: 'plusOutlined',
                                iconNewVersion: 'navigationPlus',
                                iconNewVersionSelected: 'navigationPlus',
                                analyticsParams: { to: X.AppScreen.PlusScreen, entityType: X.EntityTypes.Plus },
                            }),
                            [is.MUZMARKET]: () => ({
                                icon: 'navigationMuzmarket',
                                iconSelected: 'navigationMuzmarket',
                                iconNewVersion: 'navigationMuzmarket',
                                iconNewVersionSelected: 'navigationMuzmarket',
                                analyticsParams: { to: X.AppScreen.MuzmarketScreen, entityType: X.EntityTypes.Muzmarket },
                            }),
                        };
                    return o.map((e) => ({ ...e, ...l[e.id]() }));
                };
            // for PulseSync: END ported ic behavior
            var iu = a(92192);
            let i_ = () => {
                    let e = (0, iu.D)(),
                        t = (0, v.usePathname)();
                    return (0, f.useCallback)((a) => a.some((a) => (a === W.Z.main.href ? a === t : e.startsWith(a))), [e, t]);
                },
                im = {
                    [is.SEARCH]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_SEARCH,
                    [is.HOME]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_HOME,
                    [is.FOR_YOU_AND_TRENDS]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_FOR_YOU_AND_TRENDS,
                    [is.CONCERTS]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_CONCERTS,
                    [is.NON_MUSIC]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_NON_MUSIC,
                    [is.KIDS]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_KIDS,
                    [is.COLLECTION]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_COLLECTION,
                    [is.PLUS]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_PLUS,
                    [is.MUZMARKET]: B.e8.navbar.NAVBAR_NAVIGATION_ITEM_MUZMARKET,
                },
                ip = {
                    entityType: X.EntityTypes.Error,
                    entityId: X.EntityTypes.Error,
                    pageId: X.AppScreen.PageNotFoundScreen,
                    pageStyle: X.PageStyles.Fullscreen,
                    pagePlacement: X.PagePlacements.Fullscreen,
                    mainObjectType: X.DomainObjectType.NonApplicable,
                    mainObjectId: X.DomainObjectType.NonApplicable,
                    from: X.AppScreen.PageNotFoundScreen,
                },
                ih = (e, t) => {
                    let { entityType: a, to: i } = e;
                    return t ? { ...ip, to: i } : { entityType: a, entityId: a, pageStyle: X.PageStyles.Bar, pagePlacement: X.PagePlacements.Left, to: i };
                },
                iv = (e) => {
                    let { padding: t, placement: a } = e;
                    return { shiftOptions: { padding: t }, offsetOptions: t, flipOptions: { fallbackAxisSideDirection: 'start', padding: t }, placement: a };
                },
                ib = iv({ placement: 'right', padding: 8 });
            var ix = a(45197),
                ig = a.n(ix);
            let iA = (e) => {
                let { children: t } = e;
                return (0, m.jsxs)('span', {
                    className: ig().root,
                    children: [t, (0, m.jsx)(L.HL, { variant: 'span', type: 'controls', size: 'xxs', weight: 'medium', className: ig().badge, children: 'BETA' })],
                });
            };
            var iN = a(45149),
                iC = a(19996),
                iy = a(23248),
                iT = a(83295),
                iE = a(49034),
                iB = a(26645),
                iS = a(95547),
                iI = a.n(iS);
            let iw = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                iP = (0, h.PA)((e) => {
                    let { config: t, children: a, intersectionPropertyId: i, referenceRef: n } = e,
                        { formatMessage: r } = (0, y.A)(),
                        {
                            settings: { isMobile: o },
                        } = (0, O.g)(),
                        { compositePlayerBarRef: s } = (0, R.g)(),
                        { setIsOnboardingOpened: l } = (0, iB.w)(),
                        [d, c] = (0, t4.d)(),
                        u = (0, iT.S)([c, n]),
                        _ = (0, iE.z)({ id: t.id, ref: d, intersectionPropertyId: i }),
                        [p, h] = (0, f.useState)(_ && t.isEnabled),
                        v = (0, S.c)((e) => {
                            (null == e || e.stopPropagation(), h(!1), l(!1));
                        }),
                        b = (0, S.c)((e) => {
                            e || v();
                        });
                    return (0, m.jsxs)(k.m_, {
                        placement: o ? 'top' : 'right',
                        arrowProps: iw,
                        offsetOptions: o ? 15 : -10,
                        isHoverEnabled: !1,
                        open: p,
                        onOpenChange: b,
                        enableAriaDescribedby: !0,
                        referenceRef: null != u ? u : void 0,
                        children: [
                            a,
                            (0, m.jsxs)(k.ZI, {
                                className: iI().tooltip,
                                rootNode: o ? s : void 0,
                                children: [
                                    (0, m.jsx)(w.$, {
                                        icon: (0, m.jsx)(P.I, { variant: 'close', size: 'xxs' }),
                                        onClick: v,
                                        variant: 'text',
                                        withRipple: !1,
                                        className: iI().button,
                                        'aria-label': r({ id: 'interface-actions.close' }),
                                    }),
                                    (0, m.jsx)(L.HL, { className: iI().text, variant: 'span', children: t.text }),
                                ],
                            }),
                        ],
                    });
                }),
                ij = (e) => {
                    let { config: t, children: a, intersectionPropertyId: i, referenceRef: n } = e;
                    return t ? (0, m.jsx)(iP, { config: t, intersectionPropertyId: i, referenceRef: n, children: a }) : a;
                },
                ik = (e) => {
                    let { route: t, ref: a, ...i } = e,
                        n = (0, iN.D)(),
                        r = (0, f.useId)(),
                        o = (0, iT.S)([n, a]);
                    return (0, m.jsx)(ij, {
                        config: t.onboardingConfig,
                        intersectionPropertyId: r,
                        referenceRef: o,
                        children: (0, m.jsx)(ir, { ...i, ref: o, 'data-intersection-property-id': r }),
                    });
                },
                iL = (e) => {
                    let { route: t, ...a } = e;
                    return (0, m.jsx)(iC.F, {
                        blockType: t.analyticsParams.entityType,
                        blockId: t.analyticsParams.entityType,
                        blockPosX: 1,
                        blockPosY: 1,
                        objectsCount: 1,
                        children: (0, m.jsx)(iy.B, {
                            objectType: X.DomainObjectType.Shortcut,
                            objectId: t.path,
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, m.jsx)(ik, { route: t, ...a }),
                        }),
                    });
                };
            var iR = a(92893),
                iD = a(16967),
                iO = a(42078),
                iM = a(61691),
                iF = a(60757),
                iU = a(29008),
                iz = a(46474),
                iW = a(18610),
                iK = a(56651),
                iV = a(8990),
                iH = a(14431),
                iY = a.n(iH);
            let iG = (e) => {
                    let { children: t, entityUrl: a, ariaLabel: i, ...n } = e;
                    return a ? (0, m.jsx)(t0.N, { href: a, className: iY().link, 'aria-label': i, ...n, children: t }) : t;
                },
                i$ = (e) => {
                    let {
                            className: t,
                            cover: a,
                            title: i,
                            subtitle: n,
                            contextMenu: r,
                            isCollapsed: o,
                            withCollapseAnimation: s,
                            entityUrl: l,
                            onDoubleClick: d,
                            onClick: c,
                            forwardRef: u,
                            ariaLabel: _,
                        } = e,
                        h = i_(),
                        v = (0, f.useCallback)(
                            (e) => {
                                2 === e.detail
                                    ? null == d || d()
                                    : (e.target instanceof HTMLElement && 'IMG' !== e.target.tagName && (0, I.P)(e, iY().ripple), null == c || c(e));
                            },
                            [c, d],
                        ),
                        b = l && h([l]) ? void 0 : l;
                    return (0, m.jsxs)(iV.C, {
                        ref: u,
                        className: (0, p.$)(iY().root, { [iY().root_withoutLink]: !b }, t),
                        role: 'listitem',
                        'aria-label': b ? void 0 : _,
                        'data-test-id': B.e8.navbar.PIN_ITEM,
                        children: [
                            (0, m.jsxs)(iG, {
                                entityUrl: b,
                                ariaLabel: _,
                                onClick: v,
                                children: [
                                    (0, m.jsx)('div', { className: iY().cover, 'data-test-id': B.e8.navbar.PIN_COVER, children: a }),
                                    (0, m.jsx)('div', {
                                        className: iY().meta,
                                        children: (0, m.jsxs)('div', {
                                            className: (0, p.$)(iY().info, {
                                                [iY().info_collapsed]: o,
                                                [iY().info_animated]: s,
                                                [iY().info_withContextMenu]: (0, f.isValidElement)(r),
                                            }),
                                            children: [
                                                (0, m.jsx)(L.HL, {
                                                    'aria-hidden': !0,
                                                    className: iY().title,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    lineClamp: 1,
                                                    'data-test-id': B.e8.navbar.PIN_TITLE,
                                                    children: i,
                                                }),
                                                (0, m.jsx)(L.HL, {
                                                    'aria-hidden': !0,
                                                    className: iY().subtitle,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    lineClamp: 1,
                                                    'data-test-id': B.e8.navbar.PIN_SUBTITLE,
                                                    children: n,
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            }),
                            (0, f.isValidElement)(r) &&
                                (0, m.jsx)('div', {
                                    className: (0, p.$)(iY().contextMenu, { [iY().contextMenu_hidden]: o }),
                                    'data-test-id': B.e8.navbar.PIN_CONTEXT_MENU_BUTTON,
                                    children: r,
                                }),
                        ],
                    });
                },
                iq = (0, f.forwardRef)((e, t) => (0, m.jsx)(i$, { forwardRef: t, ...e })),
                iZ = (0, f.createContext)(null);
            var iX = a(82640),
                iQ = a.n(iX),
                iJ = a(94159),
                i0 = a(95210),
                i1 = a(27817);
            let i2 = (e) => {
                    let { onPinClick: t, isPinned: a } = e,
                        { formatMessage: i } = (0, y.A)(),
                        { isCollapsed: n } = (0, f.useContext)(iZ) || {},
                        [r, o] = (0, f.useState)(!1),
                        s = (0, iJ.I)(),
                        l = (0, f.useCallback)((e) => {
                            (e.preventDefault(), e.stopPropagation());
                        }, []),
                        d = (0, f.useCallback)(() => {
                            (t(),
                                s({
                                    actionType: a ? X.ActionType.Unpin : X.ActionType.Pin,
                                    userInteractionType: X.UserInteractionType.Tap,
                                    entityType: X.EntityTypes.Menu,
                                    entityId: X.EntityTypes.Menu,
                                }));
                        }, [a, t, s]);
                    return (
                        (0, i0.N)(r),
                        (0, m.jsx)(eU.W1, {
                            className: (0, p.$)(iQ().contextMenu, { [iQ().contextMenu_visible]: r }),
                            onClick: l,
                            icon: (0, m.jsx)(P.I, { size: 'xxs', variant: 'more' }),
                            tabIndex: n ? -1 : 0,
                            'aria-hidden': n,
                            variant: 'text',
                            offsetOptions: 3,
                            open: r,
                            onOpenChange: o,
                            ariaLabel: i({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: B.e8.navbar.PIN_CONTEXT_MENU,
                            children: (0, m.jsx)(i1.L, { onClick: d, isPinned: a }),
                        })
                    );
                },
                i5 = (0, h.PA)((e) => {
                    var t;
                    let { className: a, album: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: o } = (0, y.A)(),
                        { isCollapsed: s, withCollapseAnimation: l } = null != (t = (0, f.useContext)(iZ)) ? t : {},
                        d = (0, iK.A)(i),
                        c = (0, iU.r)(i.type, iU.c.PIN),
                        u = (0, a4.l)(),
                        _ = ((e) =>
                            (0, f.useMemo)(() => {
                                switch (e) {
                                    case iM._.PODCAST:
                                        return X.AppScreen.PodcastScreen;
                                    case iM._.AUDIOBOOK:
                                        return X.AppScreen.AudiobookScreen;
                                    default:
                                        return X.AppScreen.AlbumScreen;
                                }
                            }, [e]))(i.type),
                        h = (0, e4.Z)(i.url),
                        v = ((e) => {
                            let { albumId: t, albumUrl: a, callback: i } = e,
                                { getAlbumUrlWithSavedClid: n, checkIsCurrentAlbumPage: r } = (0, iz.I)(),
                                o = (0, iW.p)();
                            return (0, S.c)((e) => {
                                if (!t || !a) {
                                    null == i || i(e);
                                    return;
                                }
                                if (r(t)) {
                                    (null == e || e.preventDefault(), o(n(t, a)));
                                    return;
                                }
                                null == i || i(e);
                            });
                        })({ albumId: i.id, albumUrl: i.url, callback: h }),
                        b = (0, iF.c)({ album: i, callback: v }),
                        x = (0, S.c)((e) => {
                            (u({ to: _, entityType: X.EntityTypes.List, entityId: X.EntityTypes.List }), b(e));
                        }),
                        g = (0, f.useMemo)(
                            () =>
                                (0, m.jsx)(eY.t, {
                                    className: iQ().cover,
                                    radius: 'xs',
                                    children: (0, m.jsxs)(k.m_, {
                                        ...r,
                                        enabled: s,
                                        children: [
                                            (0, m.jsx)(eR._V, {
                                                className: iQ().image,
                                                'aria-hidden': !0,
                                                src: i.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                            (0, m.jsx)(k.ZI, {
                                                className: iQ().tooltip,
                                                children: (0, m.jsx)(L.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 's',
                                                    weight: 'medium',
                                                    lineClamp: 1,
                                                    children: i.title,
                                                }),
                                            }),
                                        ],
                                    }),
                                }),
                            [i.coverUri, i.title, s, r],
                        );
                    return (0, m.jsx)(iq, {
                        ref: n,
                        ariaLabel: o({ id: 'entity-names.album-name' }, { albumName: i.title }),
                        className: (0, p.$)(iQ().root, a),
                        title: i.title,
                        entityUrl: i.url,
                        subtitle: c,
                        cover: g,
                        isCollapsed: !!s,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i2, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: x,
                    });
                }),
                i4 = (0, f.forwardRef)((e, t) => (0, m.jsx)(i5, { forwardRef: t, ...e }));
            var i8 = a(91959),
                i9 = a(77455);
            let i3 = (0, h.PA)((e) => {
                    var t;
                    let { className: a, artist: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: o } = (0, y.A)(),
                        { isCollapsed: s, withCollapseAnimation: l } = null != (t = (0, f.useContext)(iZ)) ? t : {},
                        d = (0, i9.A)(i),
                        c = (0, a4.l)(),
                        u = (0, e4.Z)(i.url),
                        _ = (0, i8.S)({ artist: i, callback: u }),
                        h = (0, S.c)((e) => {
                            (c({ to: X.AppScreen.ArtistScreen, entityType: X.EntityTypes.List, entityId: X.EntityTypes.List }), _(e));
                        }),
                        v = (0, f.useMemo)(
                            () =>
                                (0, m.jsx)(eY.t, {
                                    className: iQ().cover,
                                    radius: 'round',
                                    children: (0, m.jsxs)(k.m_, {
                                        ...r,
                                        enabled: s,
                                        children: [
                                            (0, m.jsx)(eR._V, {
                                                className: iQ().image,
                                                'aria-hidden': !0,
                                                src: i.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                            (0, m.jsx)(k.ZI, {
                                                className: iQ().tooltip,
                                                children: (0, m.jsx)(L.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 's',
                                                    weight: 'medium',
                                                    lineClamp: 1,
                                                    children: i.name,
                                                }),
                                            }),
                                        ],
                                    }),
                                }),
                            [i.coverUri, i.name, s, r],
                        );
                    return (0, m.jsx)(iq, {
                        ref: n,
                        ariaLabel: o({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                        className: (0, p.$)(iQ().root, a),
                        title: i.name,
                        entityUrl: i.url,
                        subtitle: (0, m.jsx)(T.A, { id: 'entity-names.artist' }),
                        cover: v,
                        isCollapsed: !!s,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i2, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: h,
                    });
                }),
                i6 = (0, f.forwardRef)((e, t) => (0, m.jsx)(i3, { forwardRef: t, ...e }));
            var i7 = a(24460);
            let ne = (e) => {
                    var t;
                    let { className: a, playlist: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: o } = (0, y.A)(),
                        { isCollapsed: s, withCollapseAnimation: l } = null != (t = (0, f.useContext)(iZ)) ? t : {},
                        d = (0, i7.A)(i),
                        c = (0, a4.l)(),
                        u = (0, S.c)(() => {
                            c({ to: X.AppScreen.PlaylistScreen, entityType: X.EntityTypes.List, entityId: X.EntityTypes.List });
                        }),
                        _ = (0, f.useMemo)(
                            () =>
                                (0, m.jsx)(eY.t, {
                                    className: iQ().cover,
                                    radius: 'xs',
                                    children: (0, m.jsxs)(k.m_, {
                                        ...r,
                                        enabled: s,
                                        children: [
                                            (0, m.jsx)(eR._V, {
                                                'aria-hidden': !0,
                                                className: iQ().image,
                                                src: i.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                            (0, m.jsx)(k.ZI, {
                                                className: iQ().tooltip,
                                                children: (0, m.jsx)(L.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 's',
                                                    weight: 'medium',
                                                    lineClamp: 1,
                                                    children: i.title,
                                                }),
                                            }),
                                        ],
                                    }),
                                }),
                            [s, i.coverUri, i.title, r],
                        );
                    return (0, m.jsx)(iq, {
                        ref: n,
                        ariaLabel: o({ id: 'entity-names.playlist-name' }, { playlistName: i.title }),
                        className: (0, p.$)(iQ().root, a),
                        title: i.title,
                        entityUrl: i.url,
                        subtitle: (0, m.jsx)(T.A, { id: 'entity-names.playlist' }),
                        cover: _,
                        isCollapsed: !!s,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i2, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: u,
                    });
                },
                nt = (0, f.forwardRef)((e, t) => (0, m.jsx)(ne, { forwardRef: t, ...e }));
            var na = a(94854),
                ni = a(4638),
                nn = a(16112),
                nr = a(55211),
                no = a(5407),
                ns = a(64284),
                nl = a(90420),
                nd = a(39267);
            let nc = (0, h.PA)((e) => {
                    var t;
                    let { className: a, vibe: i, forwardRef: n, tooltipOptions: r } = e,
                        o = (0, f.useId)(),
                        { formatMessage: s } = (0, y.A)(),
                        { isCollapsed: l, withCollapseAnimation: d } = null != (t = (0, f.useContext)(iZ)) ? t : {},
                        [c, u] = (0, f.useState)(!1),
                        _ = (0, nn.A)(i),
                        { freeAccess: h } = (0, O.g)(),
                        { state: v, setState: x } = (0, e$.e)(!1),
                        g = (0, na.D)(),
                        A = (0, ni.g)(),
                        N = (0, no.P)(),
                        C = i.stationType === nl.q7,
                        { isPlaying: T, togglePlay: E, isCurrent: B } = (0, D.B)({ seeds: i.seeds, pageIdForFrom: aA.b.SIDEBAR, blockIdForFrom: ns.U.RADIO }),
                        I = (0, S.c)(async () =>
                            h.isVibeStartRestricted ? void x(!0) : (T ? g({ actionType: X.ActionType.Pause, userInteractionType: X.UserInteractionType.Tap }) : A(), E()),
                        ),
                        w = (0, S.c)(() => {
                            N() ||
                                (u(!0),
                                I().finally(() => {
                                    u(!1);
                                }));
                        }),
                        P = (0, f.useMemo)(() => (0, m.jsx)(L.HL, { id: o, variant: 'span', type: 'controls', size: 's', lineClamp: 1, children: i.title }), [o, i.title]),
                        j = (0, b.L)(() => {
                            var e;
                            return i.shouldShowAgent && i.agent
                                ? (0, m.jsx)(nr.n, {
                                      agent: i.agent,
                                      isCurrent: B,
                                      isPlaying: T,
                                      onPlayButtonClick: w,
                                      className: (0, p.$)({ [iQ().multivibeContainer]: C }),
                                      coverClassName: (0, p.$)({ [iQ().multivibeCover]: C }),
                                      entityCoverClassName: (0, p.$)({ [iQ().multivibeAvatar]: C }),
                                      controlClassName: (0, p.$)({ [iQ().multivibeControl]: C }),
                                  })
                                : (0, m.jsx)(nd.q, {
                                      isCurrent: B,
                                      isPlaying: T,
                                      isAvailable: !0,
                                      isPlayButtonLoading: c,
                                      onPlayButtonClick: w,
                                      title: i.title,
                                      entityCoverStyle: { backgroundColor: null == (e = i.colors) ? void 0 : e.average },
                                      ariaDescribedBy: o,
                                      coverUri: i.backgroundImageUrl,
                                      radius: 'round',
                                      className: (0, p.$)({ [iQ().multivibeContainer]: C }),
                                      withLoadingIndicator: !1,
                                      coverClassName: (0, p.$)({ [iQ().multivibeCover]: C }),
                                      entityCoverClassName: (0, p.$)({ [iQ().multivibeAvatar]: C }),
                                      controlClassName: (0, p.$)({ [iQ().multivibeControl]: C }),
                                  });
                        }),
                        R = (0, b.L)(() =>
                            (0, m.jsxs)(k.m_, {
                                ...r,
                                enabled: l,
                                children: [
                                    j,
                                    (0, m.jsx)(k.ZI, {
                                        className: iQ().tooltip,
                                        children: (0, m.jsx)(L.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: i.title }),
                                    }),
                                ],
                            }),
                        ),
                        M = (0, f.useCallback)(
                            () =>
                                (0, m.jsx)(iq, {
                                    ref: n,
                                    ariaLabel: s({ id: 'entity-names.vibe-name' }, { vibeName: i.title }),
                                    onDoubleClick: I,
                                    className: (0, p.$)(iQ().root, a),
                                    isCollapsed: !!l,
                                    contextMenu: (0, m.jsx)(i2, { onPinClick: _, isPinned: i.isPinned }),
                                    withCollapseAnimation: !!d,
                                    title: P,
                                    subtitle: i.getDescription(s({ id: 'entity-names.my-vibe' })),
                                    cover: R,
                                }),
                            [n, I, a, l, _, i, d, P, s, R],
                        );
                    return (0, m.jsx)(tC.S, {
                        isEnabled: h.isVibeStartRestricted,
                        isOpened: v,
                        onOpenChange: x,
                        placement: 'right',
                        textVariant: 'vibe',
                        vibeTextVariant: i.stationType,
                        renderChildren: M,
                    });
                }),
                nu = (0, f.forwardRef)((e, t) => (0, m.jsx)(nc, { forwardRef: t, ...e }));
            var n_ = a(9889),
                nm = a.n(n_);
            let np = iv({ placement: 'right', padding: 20 }),
                nh = { enter: nm().pin_enter, enterActive: nm().pin_enter_active, exit: nm().pin_exit, exitActive: nm().pin_exit_active },
                nv = (0, h.PA)((e) => {
                    var t;
                    let { className: a, withCollapseAnimation: i, isCollapsed: n, style: r } = e,
                        { formatMessage: o } = (0, y.A)(),
                        { pinsCollection: s } = (0, O.g)(),
                        l = s.filteredItems,
                        d = null == l ? void 0 : l.map(() => (0, f.createRef)()),
                        c = (0, f.useMemo)(() => ({ withCollapseAnimation: i, isCollapsed: n }), [n, i]),
                        u = l && l.length > 0,
                        _ = l && l.length >= 3;
                    return (0, m.jsx)(iZ.Provider, {
                        value: c,
                        children: (0, m.jsx)('div', {
                            className: (0, p.$)(nm().root, { [nm().root_withScroll]: _, [nm().root_hasPins]: u }, a),
                            style: r,
                            'data-test-id': B.e8.navbar.PIN_LIST,
                            children: (0, m.jsx)('div', {
                                role: 'list',
                                'aria-label': o({ id: 'navigation.pins-list' }),
                                className: nm().content,
                                children: (0, m.jsx)(iC.F, {
                                    blockId: X.EntityTypes.List,
                                    blockType: X.EntityTypes.List,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: null != (t = null == l ? void 0 : l.length) ? t : 0,
                                    children: (0, m.jsx)(iR.A, {
                                        component: null,
                                        children:
                                            null == l
                                                ? void 0
                                                : l.map((e, t) => {
                                                      switch (e.type) {
                                                          case iO._.ALBUM_ITEM:
                                                              return (0, m.jsx)(
                                                                  iD.A,
                                                                  {
                                                                      classNames: nh,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(i4, {
                                                                          className: nm().pin,
                                                                          tooltipOptions: np,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          album: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iO._.ARTIST_ITEM:
                                                              return (0, m.jsx)(
                                                                  iD.A,
                                                                  {
                                                                      classNames: nh,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(i6, {
                                                                          className: nm().pin,
                                                                          tooltipOptions: np,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          artist: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iO._.PLAYLIST_ITEM:
                                                              return (0, m.jsx)(
                                                                  iD.A,
                                                                  {
                                                                      classNames: nh,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(nt, {
                                                                          className: nm().pin,
                                                                          tooltipOptions: np,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          playlist: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iO._.WAVE_ITEM:
                                                              var a;
                                                              return (0, m.jsx)(
                                                                  iD.A,
                                                                  {
                                                                      classNames: nh,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(iy.B, {
                                                                          objectType: X.DomainObjectType.Wave,
                                                                          objectId: null != (a = e.data.seeds[0]) ? a : '',
                                                                          objectPosX: 1,
                                                                          objectPosY: t + 1,
                                                                          children: (0, m.jsx)(nu, {
                                                                              className: nm().pin,
                                                                              tooltipOptions: np,
                                                                              ref: null == d ? void 0 : d[t],
                                                                              vibe: e.data,
                                                                          }),
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                      }
                                                  }),
                                    }),
                                }),
                            }),
                        }),
                    });
                }),
                nb = { src: '/_next/static/media/ticket_dark.4e1b9044.png' },
                nx = { src: '/_next/static/media/ticket_dark_selected.2b929060.png' },
                nf = { src: '/_next/static/media/ticket_light.6b4bb4f7.png' },
                ng = { src: '/_next/static/media/ticket_light_selected.648fa420.png' };
            var nA = a(98675),
                nN = a.n(nA);
            let nC = (e) => {
                    let { isSelected: t, forwardRef: a } = e,
                        { theme: i } = (0, Y.W)(),
                        n = (0, b.L)(() => {
                            switch (i) {
                                case K.S.Dark:
                                    if (t) return nx.src;
                                    return nb.src;
                                case K.S.Light:
                                    if (t) return ng.src;
                                    return nf.src;
                            }
                        });
                    return (0, m.jsx)(eR._V, { ref: a, className: nN().root, fit: 'contain', withLoadingIndicator: !1, src: n });
                },
                ny = (0, f.forwardRef)((e, t) => (0, m.jsx)(nC, { forwardRef: t, ...e }));
            var nT = a(66294),
                nE = a.n(nT),
                nB = a(72131),
                nS = (function (e) {
                    return ((e.WINDOWS = 'WINDOWS'), (e.MACOS = 'MACOS'), (e.UNKNOWN = 'UNKNOWN'), e);
                })({}),
                nI = a(79275),
                nw = a.n(nI);
            let nP = { exit: nw().bar_exit, exitActive: nw().bar_exit_active, enter: nw().bar_enter, enterActive: nw().bar_enter_active },
                nj = { exit: nw().button_exit, exitActive: nw().button_exit_active, enter: nw().button_enter, enterActive: nw().button_enter_active },
                nk = (e) => {
                    let { className: t, children: a, button: i, isCollapsed: n, barClassName: r } = e,
                        o = (0, f.useRef)(null),
                        s = (0, f.useRef)(null);
                    return (0, m.jsxs)('div', {
                        className: (0, p.$)(nw().root, t),
                        children: [
                            (0, m.jsx)(iD.A, {
                                nodeRef: s,
                                in: n,
                                timeout: 150,
                                classNames: nj,
                                unmountOnExit: !0,
                                children: (0, m.jsx)('div', { className: (0, p.$)(nw().button), ref: s, children: i }),
                            }),
                            (0, m.jsx)(iD.A, {
                                nodeRef: o,
                                in: !n,
                                timeout: 150,
                                classNames: nP,
                                unmountOnExit: !0,
                                children: (0, m.jsx)('div', { className: (0, p.$)(nw().bar, r), ref: o, children: a }),
                            }),
                        ],
                    });
                },
                nL = (e) => {
                    switch (e) {
                        case nS.MACOS:
                            return 'macos';
                        case nS.WINDOWS:
                            return 'windows';
                        default:
                            return 'musicLogo';
                    }
                },
                nR = (e) => {
                    let { formatMessage: t } = (0, y.A)();
                    switch (e) {
                        case nS.MACOS:
                            return t({ id: 'sidebar.download-macos' });
                        case nS.WINDOWS:
                            return t({ id: 'sidebar.download-windows' });
                        default:
                            return t({ id: 'sidebar.download-app' });
                    }
                };
            var nD = a(10748),
                nO = a.n(nD);
            let nM = (e) => {
                    let { variant: t, forwardRef: a, onDownloadClick: i, onCloseClick: n } = e,
                        { formatMessage: r } = (0, y.A)(),
                        o = nR(t),
                        s = (0, f.useMemo)(() => {
                            let e = { span: (e) => (0, m.jsx)('span', { className: nO().textBright, children: e }) };
                            switch (t) {
                                case nS.MACOS:
                                    return r({ id: 'sidebar.download-macos-formatted' }, e);
                                case nS.WINDOWS:
                                    return r({ id: 'sidebar.download-windows-formatted' }, e);
                                default:
                                    return r({ id: 'sidebar.download-app-formatted' }, e);
                            }
                        }, [r, t]);
                    return (0, m.jsx)('section', {
                        ref: a,
                        'aria-label': o,
                        children: (0, m.jsxs)(eY.t, {
                            radius: 'm',
                            className: nO().root,
                            children: [
                                (0, m.jsx)(w.$, {
                                    color: 'secondary',
                                    radius: 'round',
                                    variant: 'text',
                                    size: 'xxxs',
                                    className: nO().closeButton,
                                    icon: (0, m.jsx)(P.I, { variant: 'close', size: 'xxs', className: nO().closeButtonIcon }),
                                    withRipple: !1,
                                    onClick: n,
                                    'aria-label': r({ id: 'interface-actions.close' }),
                                }),
                                (0, m.jsx)(L.HL, { variant: 'div', className: nO().text, size: 'm', children: s }),
                                (0, m.jsx)(w.$, {
                                    color: 'secondary',
                                    radius: 'xxxl',
                                    size: 'xs',
                                    variant: 'default',
                                    role: 'link',
                                    withRipple: !0,
                                    flexIcon: !0,
                                    'aria-label': o,
                                    onClick: i,
                                    icon: (0, m.jsx)(P.I, { variant: nL(t), size: 'xxs', className: nO().downloadButtonIcon }),
                                    'data-test-id': B.e8.navbar.DOWNLOAD_APP_BUTTON_ENLARGED,
                                    children: (0, m.jsx)(L.HL, {
                                        variant: 'span',
                                        className: nO().downloadButtonText,
                                        size: 'm',
                                        children: (0, m.jsx)(T.A, { id: 'offline.download' }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                nF = (0, f.forwardRef)((e, t) => (0, m.jsx)(nM, { forwardRef: t, ...e }));
            var nU = a(3030),
                nz = a.n(nU);
            let nW = (e) => {
                    let { variant: t, onDownloadClick: a } = e,
                        i = nR(t),
                        n = (0, f.useMemo)(() => nL(t), [t]);
                    return (0, m.jsxs)(eY.t, {
                        radius: 'm',
                        className: nz().root,
                        children: [
                            (0, m.jsx)(P.I, { variant: n, className: nz().icon }),
                            (0, m.jsxs)(k.m_, {
                                placement: 'left',
                                offsetOptions: 4,
                                children: [
                                    (0, m.jsx)(w.$, {
                                        className: nz().button,
                                        color: 'secondary',
                                        radius: 'round',
                                        size: 'xs',
                                        variant: 'default',
                                        role: 'link',
                                        withRipple: !0,
                                        flexIcon: !0,
                                        onClick: a,
                                        icon: (0, m.jsx)(P.I, { variant: 'download', size: 'xxs', className: nz().buttonIcon }),
                                        'aria-label': i,
                                        'data-test-id': B.e8.navbar.DOWNLOAD_APP_BUTTON_MINIMIZED,
                                    }),
                                    (0, m.jsx)(k.ZI, {
                                        children: (0, m.jsx)(L.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: i }),
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                nK = (0, h.PA)((e) => {
                    var t;
                    let { isCollapsed: a } = e,
                        { settings: i } = (0, O.g)(),
                        n = (0, t3.N)(),
                        r = n.get(t9.oo),
                        o = n.get(t9.V4),
                        [s, l] = (0, f.useState)(!1),
                        d = (0, a4.l)(),
                        { hash: c } = (0, a8.g)(),
                        u = (0, f.useMemo)(() => {
                            var e;
                            switch (null == (e = i.browserInfo) ? void 0 : e.OSFamily) {
                                case 'MacOS':
                                    return nS.MACOS;
                                case 'Windows':
                                    return nS.WINDOWS;
                                default:
                                    return nS.UNKNOWN;
                            }
                        }, [null == (t = i.browserInfo) ? void 0 : t.OSFamily]),
                        _ = (0, nB._)(o.downloadDesktop.url),
                        p = (0, f.useCallback)(() => {
                            (c && d({ ...ip, to: X.AppScreen.AppDownloadScreen }), window.open(_, '_blank', 'noreferrer noopener'));
                        }, [d, c, _]),
                        h = (0, f.useCallback)(() => {
                            (r.set(aw.c.NavbarDownloadBarIsHidden, !0, { expires: 30 }), l(!0));
                        }, [r]);
                    return s
                        ? null
                        : (0, m.jsx)(nk, {
                              isCollapsed: a,
                              button: (0, m.jsx)(nW, { variant: u, onDownloadClick: p }),
                              children: (0, m.jsx)(nF, { variant: u, onDownloadClick: p, onCloseClick: h }),
                          });
                });
            var nV = a(45213),
                nH = a.n(nV);
            let nY = 'PLUSBAR_BUTTON_INTERSECTION_PROPERTY_ID',
                nG = (0, h.PA)((e) => {
                    let { shouldFetchOffers: t, ...a } = e,
                        { user: i } = (0, O.g)(),
                        [n, r] = (0, t4.d)(),
                        { formatMessage: o } = (0, y.A)(),
                        {
                            mainText: s,
                            isShimmerVisible: l,
                            isShimmerActive: d,
                            openPaymentWidgetModal: c,
                            saveOfferAndAuthorize: u,
                        } = (0, t8.D)({ storeName: 'music', isEnabled: t, offerElement: { element: n, intersectionPropertyId: nY } }),
                        _ = (0, b.L)(() => s || o({ id: 'authorization.start-button' })),
                        p = (0, S.c)(() => {
                            if (!i.isAuthorized) return void u();
                            c();
                        });
                    return l
                        ? (0, m.jsx)(tU.W, { className: nH().plusButtonShimmer, isActive: d, radius: 'xxxl' })
                        : (0, m.jsx)(w.$, {
                              className: nH().root,
                              isBlock: !0,
                              radius: 'xxxl',
                              size: 'm',
                              color: 'plus',
                              onClick: p,
                              ref: r,
                              'data-intersection-property-id': nY,
                              ...a,
                              children: (0, m.jsx)(L.HL, { variant: 'div', size: 's', lineClamp: 2, children: _ }),
                          });
                });
            function n$() {
                return (n$ = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            nG.displayName = 'PlusNavbarButton';
            let nq = function (e) {
                return f.createElement(
                    'svg',
                    n$({ viewBox: '0 0 58 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    f.createElement(
                        'g',
                        { clipPath: 'url(#clip0_2521_25547)' },
                        f.createElement(
                            'g',
                            { clipPath: 'url(#clip1_2521_25547)' },
                            i || (i = f.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' })),
                            n ||
                                (n = f.createElement('path', {
                                    d: 'M40.4184 5.14279C41.6821 4.20644 43.1756 3.6404 44.7322 3.49976V6.07553C43.726 6.20598 42.765 6.59121 41.943 7.20031C40.9138 7.96298 40.1569 9.03624 39.7839 10.2618C39.411 11.4873 39.4419 12.8003 39.8719 14.007C40.3019 15.2137 41.1084 16.2502 42.1723 16.9637C43.2362 17.6773 44.5013 18.03 45.7809 17.9698C47.0605 17.9097 48.2869 17.4399 49.2792 16.6298C50.2716 15.8197 50.9773 14.712 51.2922 13.4703C51.5119 12.6042 51.5334 11.7049 51.3613 10.8378L53.5243 9.09892L53.5229 9.0849C54.1067 10.691 54.1959 12.4383 53.7744 14.1C53.3245 15.8738 52.3163 17.4561 50.8987 18.6135C49.4811 19.7708 47.7291 20.4419 45.9011 20.5278C44.0731 20.6137 42.2658 20.1099 40.7459 19.0906C39.2261 18.0713 38.074 16.5905 37.4597 14.8666C36.8453 13.1428 36.8013 11.2671 37.334 9.51633C37.8668 7.76555 38.948 6.23231 40.4184 5.14279Z',
                                    fill: '#FCCA00',
                                })),
                            r ||
                                (r = f.createElement('path', {
                                    d: 'M51.8934 6.34507L51.9025 6.36777L50.457 8.66347C49.9314 7.88453 49.227 7.23618 48.4027 6.77726V12.0016C48.4027 13.6044 47.1033 14.9038 45.5004 14.9038C43.8975 14.9038 42.5981 13.6044 42.5981 12.0016C42.5981 10.3987 43.8975 9.09931 45.5004 9.09931C46.1011 9.09931 46.6592 9.28181 47.1223 9.59441V3.61938C49.0065 3.98181 50.6703 4.96381 51.8934 6.34507Z',
                                    fill: '#FC3F1D',
                                })),
                            f.createElement(
                                'mask',
                                { id: 'mask0_2521_25547', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: 33, y: 0, width: 25, height: 24 },
                                o || (o = f.createElement('circle', { cx: 45.5005, cy: 12, r: 12, fill: 'white' })),
                            ),
                            s || (s = f.createElement('g', { mask: 'url(#mask0_2521_25547)' })),
                            l ||
                                (l = f.createElement(
                                    'g',
                                    { clipPath: 'url(#clip2_2521_25547)' },
                                    f.createElement('rect', { width: 24, height: 24, transform: 'translate(33.5005)', fill: 'black' }),
                                    f.createElement('path', {
                                        d: 'M57.5002 3.59937L45.121 10.2255L51.5722 3.59937L47.9962 3.59937L43.6042 9.6956V3.59937L40.7002 3.59937V20.3994H43.6042V14.313L47.9962 20.3994H51.5722L45.2885 13.9815L57.5002 20.3994V17.2794L46.3623 12.811L57.5002 13.5594V10.4394L46.4328 11.1589L57.5002 6.71936V3.59937Z',
                                        fill: 'url(#paint0_radial_2521_25547)',
                                    }),
                                )),
                        ),
                    ),
                    d ||
                        (d = f.createElement(
                            'g',
                            { clipPath: 'url(#clip3_2521_25547)' },
                            f.createElement('rect', { x: 17.0005, width: 24, height: 24, rx: 12, fill: 'white' }),
                            f.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M41.0005 12C41.0005 18.6274 35.6279 24 29.0005 24C22.3731 24 17.0005 18.6274 17.0005 12C17.0005 5.37258 22.3731 0 29.0005 0C30.2956 0 31.5427 0.205154 32.7112 0.584736L29.9763 9H21.9892L21.0132 12H29.0013L26.6613 19.2H29.9613L32.3013 12L41.0005 12ZM40.6224 9H33.2763L35.5662 1.95391C38.0324 3.56896 39.8677 6.06758 40.6224 9Z',
                                fill: 'url(#paint1_linear_2521_25547)',
                            }),
                        )),
                    c ||
                        (c = f.createElement('path', {
                            d: 'M12.5 24C19.1274 24 24.5 18.6274 24.5 12C24.5 5.37258 19.1274 0 12.5 0C5.87258 0 0.5 5.37258 0.5 12C0.5 18.6274 5.87258 24 12.5 24Z',
                            fill: 'black',
                        })),
                    u ||
                        (u = f.createElement('path', {
                            d: 'M18.2943 10.6431C18.2943 10.6431 21.283 14.8271 21.2703 14.8639C21.2143 15.024 21.154 15.1821 21.0895 15.338C21.0747 15.3735 17.35 12.1585 17.35 12.1585C17.35 12.1585 18.3728 19.0145 18.3525 19.0314C18.2041 19.1531 18.0528 19.2706 17.8972 19.383C17.8757 19.3986 15.6594 12.6669 15.6594 12.6669C15.6594 12.6669 12.5603 21.1641 12.5342 21.1646C12.4861 21.1654 12.4376 21.1658 12.3896 21.1658C12.2277 21.1658 12.0671 21.1616 11.9069 21.1536C11.8828 21.1523 13.7581 12.101 13.7581 12.101C13.7581 12.101 4.94181 17.5004 4.92916 17.4839C4.80269 17.3199 4.68169 17.1517 4.56617 16.9789C4.55395 16.9607 12.2686 10.4711 12.2686 10.4711C12.269 10.4716 3.15343 9.90658 3.15723 9.88756C3.19601 9.69233 3.2407 9.49879 3.29129 9.30821C3.29593 9.29003 12.0532 8.60038 12.0532 8.60038C12.0532 8.60038 5.65977 5.13649 5.67495 5.12085C5.80606 4.98689 5.94139 4.85674 6.08052 4.73039C6.09738 4.71517 13.1383 7.06726 13.1383 7.06726C13.1383 7.06726 10.9718 2.40366 11.011 2.39774C11.1691 2.3745 11.328 2.35506 11.4886 2.33985C11.5224 2.33689 15.1704 6.63623 15.1704 6.63623C15.1704 6.63623 16.3365 3.16388 16.3711 3.18036C16.5363 3.25811 16.6991 3.34009 16.8588 3.42672C16.8888 3.44278 16.9891 7.20502 16.9891 7.20502C16.9891 7.20502 19.8066 5.92333 19.8133 5.93178C19.9116 6.05814 20.0068 6.18702 20.0987 6.31887C20.1046 6.32732 18.0401 8.74829 18.0401 8.74829C18.0401 8.74829 21.6506 10.0397 21.6565 10.0735C21.6835 10.2261 21.7071 10.3794 21.7265 10.5341C21.7303 10.5658 18.2943 10.6431 18.2943 10.6431Z',
                            fill: '#FED42B',
                        })),
                    _ ||
                        (_ = f.createElement(
                            'defs',
                            null,
                            f.createElement(
                                'radialGradient',
                                {
                                    id: 'paint0_radial_2521_25547',
                                    cx: 0,
                                    cy: 0,
                                    r: 1,
                                    gradientUnits: 'userSpaceOnUse',
                                    gradientTransform: 'translate(40.7002 3.59937) rotate(45) scale(23.7588)',
                                },
                                f.createElement('stop', { offset: 0.5, stopColor: '#FF5500' }),
                                f.createElement('stop', { offset: 1, stopColor: '#BBFF00' }),
                            ),
                            f.createElement(
                                'linearGradient',
                                { id: 'paint1_linear_2521_25547', x1: 17.0005, y1: 10.4, x2: 41.0005, y2: 10.4, gradientUnits: 'userSpaceOnUse' },
                                f.createElement('stop', { stopColor: '#FF5C4D' }),
                                f.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                f.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            f.createElement('clipPath', { id: 'clip0_2521_25547' }, f.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' })),
                            f.createElement('clipPath', { id: 'clip1_2521_25547' }, f.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' })),
                            f.createElement(
                                'clipPath',
                                { id: 'clip2_2521_25547' },
                                f.createElement('rect', { width: 24, height: 24, fill: 'white', transform: 'translate(33.5005)' }),
                            ),
                            f.createElement('clipPath', { id: 'clip3_2521_25547' }, f.createElement('rect', { x: 17.0005, width: 24, height: 24, rx: 12, fill: 'white' })),
                        )),
                );
            };
            var nZ = a(89057),
                nX = a.n(nZ);
            let nQ = (e) => {
                    let { className: t, forwardRef: a, shouldFetchOffers: i } = e,
                        {
                            paywall: { modal: n },
                        } = (0, O.g)(),
                        { formatMessage: r } = (0, y.A)();
                    return (0, m.jsxs)('section', {
                        className: (0, p.$)(nX().root, t),
                        ref: a,
                        'aria-label': r({ id: 'plusbar.subscription-activation' }),
                        'data-test-id': B.e8.plusBar.PLUS_BAR,
                        children: [
                            (0, m.jsx)(nq, { className: nX().logos, 'aria-hidden': 'true' }),
                            (0, m.jsx)(L.HL, {
                                className: nX().title,
                                variant: 'div',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': B.e8.plusBar.PLUS_BAR_TITLE,
                                children: (0, m.jsx)(T.A, { id: 'plusbar.title', values: { br: '\n', nbsp: '\xa0' } }),
                            }),
                            (0, m.jsx)(L.HL, {
                                className: nX().addition,
                                variant: 'div',
                                size: 'xs',
                                weight: 'normal',
                                'data-test-id': B.e8.plusBar.PLUS_BAR_ADDITION,
                                children: (0, m.jsx)(T.A, { id: 'plusbar.text', values: { br: '\n', nbsp: '\xa0' } }),
                            }),
                            (0, m.jsxs)('div', {
                                className: nX().buttons,
                                children: [
                                    (0, m.jsx)(nG, { shouldFetchOffers: i, 'data-test-id': B.e8.plusBar.PLUS_BAR_OFFER_BUTTON }),
                                    (0, m.jsx)(w.$, {
                                        className: nX().button,
                                        isBlock: !0,
                                        radius: 'xxxl',
                                        size: 'm',
                                        variant: 'text',
                                        color: 'primary',
                                        withRipple: !1,
                                        onClick: n.open,
                                        'data-test-id': B.e8.plusBar.PLUS_BAR_PAYWALL_BUTTON,
                                        children: (0, m.jsx)(T.A, { id: 'interface-actions.more-details' }),
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                nJ = (0, f.forwardRef)((e, t) => (0, m.jsx)(tX.r, { page: tQ.l.SIDEBAR, places: [tJ.R.SIDEBAR_BANNER], children: (0, m.jsx)(nQ, { forwardRef: t, ...e }) }));
            var n0 = a(9995),
                n1 = a.n(n0);
            let n2 = (0, h.PA)((e) => {
                let { isCollapsed: t, shouldFetchOffers: a } = e,
                    { formatMessage: i } = (0, y.A)(),
                    {
                        paywall: { modal: n },
                    } = (0, O.g)();
                return (0, m.jsx)(nk, {
                    className: n1().root,
                    isCollapsed: t,
                    button: (0, m.jsxs)(k.m_, {
                        ...ib,
                        enabled: t,
                        children: [
                            (0, m.jsx)(w.$, {
                                variant: 'text',
                                withRipple: !1,
                                size: 'xxs',
                                icon: (0, m.jsx)(P.I, { className: n1().icon, variant: 'plusOutlined' }),
                                className: (0, p.$)(n1().button, n1().important),
                                'aria-label': i({ id: 'plusbar.subscription-activation' }),
                                onClick: n.open,
                                'data-test-id': B.e8.navbar.PAYWALL_BUTTON_MINIMIZED,
                            }),
                            (0, m.jsx)(k.ZI, {
                                children: (0, m.jsx)(L.HL, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: (0, m.jsx)(T.A, { id: 'plusbar.subscription-activation' }),
                                }),
                            }),
                        ],
                    }),
                    children: (0, m.jsx)(nJ, { shouldFetchOffers: a }),
                });
            });
            n2.displayName = 'NavbarDesktopAnimatedPlusBar';
            var n5 = a(2946),
                n4 = a(4213),
                n8 = a.n(n4);
            let n9 = () => {
                let { formatMessage: e } = (0, y.A)(),
                    t = e({ id: 'authorization.enter-title' }),
                    a = e({ id: 'authorization.enter-subtitle' });
                return (0, m.jsxs)('div', {
                    className: n8().root,
                    'data-test-id': B.e8.unauthBar.UNAUTH_BAR,
                    children: [
                        (0, m.jsx)(f.Suspense, { children: (0, m.jsx)(n5.F, { className: n8().userProfile, userIdClassName: n8().userId, variant: 'desktop' }) }),
                        (0, m.jsx)(L.HL, {
                            className: n8().title,
                            size: 'm',
                            variant: 'div',
                            weight: 'bold',
                            'data-test-id': B.e8.unauthBar.UNAUTH_BAR_TITLE,
                            children: t,
                        }),
                        (0, m.jsx)(L.HL, {
                            className: n8().subtitle,
                            size: 'xs',
                            variant: 'div',
                            weight: 'medium',
                            'data-test-id': B.e8.unauthBar.UNAUTH_BAR_ADDITION,
                            children: a,
                        }),
                        (0, m.jsx)(an.H, { size: 's', isBlock: !0 }),
                    ],
                });
            };
            var n3 = a(91129),
                n6 = a.n(n3);
            let n7 = (0, h.PA)((e) => {
                let { isCollapsed: t, withUserProfileAnimation: a } = e,
                    { user: i } = (0, O.g)();
                return i.isAuthorized
                    ? (0, m.jsx)('div', {
                          className: n6().userProfileContainer,
                          children: (0, m.jsx)(n5.F, {
                              className: n6().userProfile,
                              userIdClassName: n6().userId,
                              metaClassName: (0, p.$)(n6().userMeta, { [n6().userMeta_withAnimation]: a, [n6().userMeta_collapsed]: t }),
                              withMeta: !0,
                          }),
                      })
                    : (0, m.jsx)(nk, {
                          barClassName: n6().unauthorizedBar,
                          isCollapsed: t,
                          button: (0, m.jsxs)(k.m_, {
                              ...ib,
                              enabled: t,
                              children: [
                                  (0, m.jsx)('div', { className: n6().userProfileContainer, children: (0, m.jsx)(n5.F, { className: n6().userProfile }) }),
                                  (0, m.jsx)(k.ZI, {
                                      children: (0, m.jsx)(L.HL, {
                                          variant: 'span',
                                          type: 'text',
                                          size: 's',
                                          weight: 'medium',
                                          children: (0, m.jsx)(T.A, { id: 'authorization.enter-tooltip' }),
                                      }),
                                  }),
                              ],
                          }),
                          children: (0, m.jsx)(n9, {}),
                      });
            });
            n7.displayName = 'NavbarDesktopUserWidget';
            let // for PulseSync: BEGIN ported re behavior
                re = (0, h.PA)((e) => {
                    var t, a, i, n, r;
                    let { className: o, isCollapsed: s, shownAnimation: l, handleClick: d } = e,
                        c = eN(),
                        u = i_(),
                        { formatMessage: _ } = (0, y.A)(),
                        h = (0, io.j)(),
                        {
                            user: v,
                            experiments: b,
                            settings: x,
                            location: g,
                            modals: { bestRecommedationModal: A },
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: N },
                            },
                        } = (0, O.g)(),
                        C = ic(),
                        E = (0, t3.N)().get(t9.oo),
                        B = (0, a4.l)(),
                        { hash: I } = (0, a8.g)(),
                        R = ((e) => {
                            let t = (0, t3.N)().get(t9.oo),
                                a = eN(),
                                [i, n] = (0, f.useState)(!1);
                            return (
                                (0, f.useEffect)(() => {
                                    !0 !== t.get(aw.c.NavbarCollapsed) && (((e || a) && !1 !== t.get(aw.c.NavbarCollapsed)) || n(!0));
                                }, [e, a, t]),
                                i
                            );
                        })(s),
                        D = v.isAuthorized && !v.hasPlus,
                        M = (0, ah.Q)(),
                        F = N.isVisible && N.type === es.h.BRANDING && M.isEnabled ? (null == (t = M.data) ? void 0 : t.style) : void 0,
                        U = b.checkExperiment($.z.WebNextPromoVeryBestRecommendations, 'on'),
                        z = b.checkExperiment($.z.WebNextNavbarExplicit, 'on'),
                        W = !s && z;
                    null == (a = x.browserInfo) || a.isTouch;
                    let K = E.get(aw.c.NavbarDownloadBarIsHidden),
                        V = b.checkExperiment($.z.WebNextNewWaveTab, 'on') || b.checkExperiment($.z.WebNextNewWaveTab, 'on1'),
                        H =
                            !(null == (i = x.browserInfo) ? void 0 : i.isTouch) &&
                            v.isAuthorized &&
                            !v.hasPlus &&
                            (null == (r = b.getExperiment($.z.WebNextDesktopWebFreemium)) || null == (n = r.value) ? void 0 : n.closeCollection) === 'on',
                        [Y, G] = (0, f.useState)(!1),
                        [q, Z] = (0, f.useState)(null),
                        X = (0, f.useMemo)(() => C.some((e) => e.id === is.COLLECTION && e.isEnabled), [C]),
                        Q = H && X;
                    (0, f.useEffect)(() => {
                        H || G(!1);
                    }, [H]);
                    let J = (0, S.c)(() => (0, m.jsx)('span', { 'aria-hidden': !0 })),
                        ee = !K && e8.$3 && 0,
                        et = (0, f.useMemo)(() => (s ? _({ id: 'sidebar.uncollapse' }) : _({ id: 'sidebar.collapse' })), [s, _]),
                        ea = (0, f.useCallback)(
                            (e, t) =>
                                e.id === is.SETTINGS
                                    ? (0, m.jsx)(P.I, { variant: 'settingsGear', size: 'xs' })
                                    : e.id === is.CONCERTS && b.checkExperiment($.z.WebNextConcertsTicketIcon, 'on')
                                      ? (0, m.jsx)(ny, { isSelected: t })
                                      : V
                                        ? (0, m.jsx)(P.I, { variant: t ? e.iconNewVersionSelected : e.iconNewVersion, size: 'xs' })
                                        : (0, m.jsx)(P.I, { variant: t ? e.iconSelected : e.icon, size: 'm' }),
                            [b, V],
                        ),
                        ei = (0, S.c)(() => {
                            W && A.open();
                        }),
                        en = (0, S.c)((e) => {
                            I && void 0 !== e.to && (g.isNotFound || void 0 !== e.entityType) && B(ih(e, g.isNotFound));
                        }),
                        er = (0, f.useCallback)(
                            (items) =>
                                (0, m.jsx)(
                                    ii,
                                    {
                                        className: (0, p.$)({ [nE().navigationGroup]: V }),
                                        children: items.map((e) => {
                                            let t = u(e.availablePaths),
                                                a = ((e) => (e.id === is.MUZMARKET ? (0, m.jsx)(iA, { children: e.title }) : e.title))(e),
                                                i = e.id === is.COLLECTION && !!H && e.isEnabled,
                                                n = () => en(e.analyticsParams),
                                                r = !i && e.isEnabled && !t;
                                            return (0, m.jsx)(
                                                iL,
                                                {
                                                    route: e,
                                                    selected: t,
                                                    shownAnimation: l,
                                                    variant: 'main',
                                                    isNewVisualVersion: V,
                                                    withRipple: V && e.isEnabled && !t,
                                                    children: (0, m.jsxs)(t0.N, {
                                                        ref: i ? Z : void 0,
                                                        href: r ? e.path : void 0,
                                                        role: 'link',
                                                        'aria-disabled': !e.isEnabled,
                                                        tabIndex: e.isEnabled ? 0 : -1,
                                                        className: (0, p.$)({ [nE().disabledNavigationItem]: !e.isEnabled }),
                                                        onClick: i
                                                            ? (e) => {
                                                                  (e.preventDefault(), n(), G((e) => !e));
                                                              }
                                                            : n,
                                                        'data-test-id': im[e.id],
                                                        children: [
                                                            (0, m.jsxs)(k.m_, {
                                                                ...ib,
                                                                enabled: s,
                                                                children: [
                                                                    ea(e, t),
                                                                    (0, m.jsx)(k.ZI, {
                                                                        children: (0, m.jsx)(L.HL, {
                                                                            variant: 'span',
                                                                            type: 'text',
                                                                            size: 's',
                                                                            weight: 'medium',
                                                                            children: a,
                                                                        }),
                                                                    }),
                                                                ],
                                                            }),
                                                            (0, m.jsx)(L.HL, {
                                                                variant: 'span',
                                                                type: 'controls',
                                                                size: 'm',
                                                                weight: 'medium',
                                                                lineClamp: 1,
                                                                className: (0, p.$)({ [nE().title_animate]: l, [nE().title_collapsed]: s }),
                                                                children: a,
                                                            }),
                                                        ],
                                                    }),
                                                },
                                                e.id,
                                            );
                                        }),
                                    },
                                    'main',
                                ),
                            [u, s, b, b.loadingState, l, C, en, ea, H, G],
                        ),
                        eo = (0, f.useMemo)(
                            () =>
                                c
                                    ? null
                                    : (0, f.createElement)(k.m_, {
                                          ...ib,
                                          key: 'collapseTooltip',
                                          enabled: s,
                                          isFocusEnabled: !1,
                                          children: [
                                              (0, m.jsx)(w.$, {
                                                  className: nE().collapseButton,
                                                  'aria-label': et,
                                                  radius: 'round',
                                                  color: 'secondary',
                                                  size: 'xs',
                                                  icon: (0, m.jsx)(P.I, { variant: s ? 'arrowRight' : 'arrowLeft', size: 'xxs' }),
                                                  onClick: d,
                                              }),
                                              (0, m.jsx)(k.ZI, { className: (0, p.$)({ [nE().collapseButtonTooltip_hidden]: !s }), children: et }),
                                          ],
                                      }),
                            [s, et, d, c],
                        );
                    return (0, m.jsxs)('div', {
                        className: (0, p.$)(nE().root, o),
                        style: F,
                        children: [
                            (0, m.jsxs)('div', {
                                className: nE().logoWrapper,
                                children: [
                                    (0, m.jsx)(t0.N, {
                                        href: '/',
                                        className: nE().logoLink,
                                        'aria-label': _({ id: 'navigation.page-main' }),
                                        children: (0, m.jsx)(a9.gu, { className: nE().logo, collapsed: s, shownAnimation: l, lang: h }),
                                    }),
                                    eo,
                                ],
                            }),
                            U &&
                                (0, m.jsx)(L.HL, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 'xs',
                                    weight: 'medium',
                                    className: (0, p.$)(nE().subTitle, { [nE().title_animate]: l, [nE().title_collapsed]: s, [nE().subTitle_withCursorPointer]: W }),
                                    onClick: ei,
                                    children: (0, m.jsx)(T.A, { id: 'navigation.best-recommendations' }),
                                }),
                            (0, m.jsx)('div', {
                                className: nE().scrollableContainer,
                                children: (0, m.jsxs)('div', {
                                    className: nE().scrollableContent,
                                    children: [
                                        (0, m.jsx)(ia, {
                                            className: (0, p.$)(nE().navigation, { [nE().navigation_new]: V, [nE().navigation_gapFill]: !1 }),
                                            collapsed: s,
                                            'aria-label': _({ id: 'navigation.main-menu' }),
                                            children: er(C.filter((item) => item.id !== is.SETTINGS)),
                                        }),
                                        (0, m.jsx)(tI.WithOffline, {
                                            fallback: (0, m.jsx)(nv, { style: F, isCollapsed: s, withCollapseAnimation: !!l, className: nE().pinsList }),
                                        }),
                                        D && (0, m.jsx)(n2, { shouldFetchOffers: R, isCollapsed: s }),
                                        ee && (0, m.jsx)(nK, { isCollapsed: s }),
                                    ],
                                }),
                            }),
                            v.isAuthorized &&
                                (0, m.jsx)(ia, {
                                    className: (0, p.$)(nE().navigation, { [nE().navigation_new]: V }),
                                    collapsed: s,
                                    'aria-label': _({ id: 'page.settings' }),
                                    children: er(C.filter((item) => item.id === is.SETTINGS)),
                                }),
                            (0, m.jsx)(n7, { withUserProfileAnimation: l, isCollapsed: s }),
                            Q &&
                                null !== q &&
                                (0, m.jsx)(tC.S, {
                                    isOpened: Y,
                                    onOpenChange: G,
                                    placement: 'right',
                                    positionElement: q,
                                    textVariant: 'collectionFreemium',
                                    renderChildren: J,
                                }),
                            z &&
                                (0, m.jsxs)(j.a, {
                                    className: nE().bestRecommendationsModal,
                                    headerClassName: nE().bestRecommendationsModalHeader,
                                    contentClassName: nE().bestRecommendationsModalContent,
                                    open: A.isOpened,
                                    onOpenChange: A.onOpenChange,
                                    onClose: A.close,
                                    size: 'fitContent',
                                    placement: 'center',
                                    overlayColor: 'full',
                                    labelClose: _({ id: 'interface-actions.close' }),
                                    children: [
                                        (0, m.jsx)(P.I, { variant: 'musicLogo', className: nE().bestRecommendationsModalLogo }),
                                        (0, m.jsx)(L.HL, {
                                            className: nE().bestRecommendationsModalText,
                                            variant: 'div',
                                            size: 'm',
                                            weight: 'normal',
                                            dangerouslySetInnerHTML: { __html: _({ id: 'about-app.explicit-content' }) },
                                        }),
                                    ],
                                }),
                        ],
                    });
                });
            // for PulseSync: END ported re behavior
            var rt = a(97572),
                ra = a.n(rt);
            let // for PulseSync: BEGIN ported ri behavior
                ri = (0, h.PA)((e) => {
                    let { className: t } = e,
                        { experiments: a, location: i } = (0, O.g)(),
                        n = i_(),
                        { formatMessage: r } = (0, y.A)(),
                        o = ic(),
                        s = r({ id: 'navigation.main-menu' }),
                        l = (0, a4.l)(),
                        { hash: d } = (0, a8.g)(),
                        c = a.checkExperiment($.z.WebNextNewWaveTab, 'on') || a.checkExperiment($.z.WebNextNewWaveTab, 'on1'),
                        u = (0, f.useCallback)(
                            (e, t) =>
                                e.id === is.CONCERTS && a.checkExperiment($.z.WebNextConcertsTicketIcon, 'on')
                                    ? (0, m.jsx)(ny, { isSelected: t || c })
                                    : c
                                      ? (0, m.jsx)(P.I, { variant: t ? e.iconNewVersionSelected : e.iconNewVersion, size: 'xs' })
                                      : (0, m.jsx)(P.I, { variant: t ? e.iconSelected : e.icon, size: 'm' }),
                            [a, c],
                        ),
                        _ = (0, S.c)((e) => {
                            d && void 0 !== e.to && (i.isNotFound || void 0 !== e.entityType) && l(ih(e, i.isNotFound));
                        });
                    return (0, m.jsx)('div', {
                        className: (0, p.$)(ra().root, t),
                        children: (0, m.jsx)(ia, {
                            collapsed: !0,
                            direction: 'horizontal',
                            'aria-label': s,
                            children: (0, m.jsx)(ii, {
                                children: (0, m.jsxs)(m.Fragment, {
                                    children: [
                                        o
                                            .filter((item) => item.id !== is.SETTINGS)
                                            .map((e) => {
                                                let t,
                                                    a = n(e.availablePaths);
                                                return (0, m.jsx)(
                                                    iL,
                                                    {
                                                        route: e,
                                                        selected: a,
                                                        isNewVisualVersion: c,
                                                        children: (0, m.jsxs)(t0.N, {
                                                            href: e.isEnabled && !a ? e.path : void 0,
                                                            role: 'link',
                                                            'aria-disabled': !e.isEnabled,
                                                            tabIndex: e.isEnabled ? 0 : -1,
                                                            className: (0, p.$)({ [ra().disabledNavigationItem]: !e.isEnabled }),
                                                            onClick: ((t = e.analyticsParams), () => _(t)),
                                                            'data-test-id': im[e.id],
                                                            children: [
                                                                u(e, a),
                                                                (0, m.jsx)(L.HL, {
                                                                    variant: 'span',
                                                                    type: 'controls',
                                                                    size: 'm',
                                                                    weight: 'medium',
                                                                    lineClamp: 1,
                                                                    children: e.title,
                                                                }),
                                                            ],
                                                        }),
                                                    },
                                                    e.id,
                                                );
                                            }),
                                        !c && (0, m.jsx)(ir, { children: (0, m.jsx)(n5.F, { className: ra().user, variant: 'mobile' }) }),
                                    ],
                                }),
                            }),
                        }),
                    });
                }),
                // for PulseSync: END ported ri behavior
                rn = (0, h.PA)((e) => {
                    var t;
                    let { className: a, externalIsCollapsed: i, externalSetIsCollapsed: n } = e;
                    (0, a1.u)();
                    let r = (0, t3.N)().get(t9.oo),
                        o = eN(),
                        {
                            settings: { isMobile: s },
                        } = (0, O.g)(),
                        [l, d] = (0, f.useState)(null != (t = r.get(aw.c.NavbarCollapsed)) ? t : o),
                        [c, u] = (0, f.useState)(!1),
                        _ = null != i ? i : l,
                        h = null != n ? n : d,
                        v = (0, f.useMemo)(() => (s ? ri : re), [s]),
                        b = (0, S.c)((e) => {
                            (e.stopPropagation(), e.preventDefault());
                            let t = !_;
                            (r.set(aw.c.NavbarCollapsed, t, { expires: 180 }), h(t), u(!0));
                        });
                    return (0, m.jsx)('aside', {
                        className: (0, p.$)(a5().root, { [a5().root_collapsed]: _ || o }, a),
                        'data-test-id': B.e8.navbar.NAVBAR,
                        children: (0, m.jsx)(v, { handleClick: b, isCollapsed: _ || o, shownAnimation: c }),
                    });
                });
            var rr = a(79272),
                ro = a(88626),
                rs = a(12533),
                rl = a(34303),
                rd = a(58360),
                rc = a.n(rd);
            let ru = 'noreferrer noopener',
                r_ = (0, h.PA)(() => {
                    var e;
                    let {
                            settings: { browserInfo: t },
                            user: { account: a },
                        } = (0, O.g)(),
                        { deeplink: i } = null != (e = (0, aj.P)()) ? e : {},
                        n = (0, rr.q)({ browserInfo: t, login: a.data.login }),
                        { shouldShow: r } = ((e) => {
                            let {
                                    enabled: t = !0,
                                    searchParamKey: a,
                                    storageKey: i,
                                    storageValue: n = 'true',
                                    storageMatcher: r = (e) => 'true' === e,
                                    useSessionStorage: o = !0,
                                    searchParamHideValue: s,
                                    shouldHideChecker: l,
                                } = e,
                                [d, c] = (0, f.useState)(!1),
                                [u, _] = (0, f.useState)(!1),
                                m = (0, v.useSearchParams)(),
                                p = (0, t3.N)(),
                                h = p.get(t9.vH),
                                b = p.get(t9.Zf),
                                x = (0, S.c)(l || (() => !1)),
                                g = ((e) => {
                                    switch (e.length) {
                                        case 0:
                                            return;
                                        case 1:
                                            return e[0];
                                        default:
                                            return e;
                                    }
                                })(m.getAll(a)),
                                A = (0, S.c)(() => {
                                    if (!o) return !1;
                                    try {
                                        let e = h.get(i);
                                        return r('string' == typeof e ? e : null);
                                    } catch (e) {
                                        return (b.error('Failed to get sessionStorage', { type: 'useSearchParamVisibility', storageKey: i }), !1);
                                    }
                                }),
                                N = (0, S.c)(() => {
                                    if (o)
                                        try {
                                            h.set(i, n);
                                        } catch (e) {
                                            b.error('Failed to set sessionStorage', { type: 'useSearchParamVisibility', storageKey: i });
                                        }
                                });
                            return (
                                (0, f.useEffect)(() => {
                                    c(!0);
                                }, []),
                                (0, f.useEffect)(() => {
                                    if (!d || !t) return void _(!1);
                                    let e =
                                            (!!s &&
                                                ((e, t) => {
                                                    if (!e || !t) return !1;
                                                    let a = t.toLowerCase();
                                                    return Array.isArray(e) ? e.some((e) => e.toLowerCase() === a) : e.toLowerCase() === a;
                                                })(g, s)) ||
                                            x(g),
                                        a = A();
                                    (e && N(), _(!(e || a)));
                                }, [g, s, o, d, t, x, A, N]),
                                { shouldShow: !!d && u, searchParamValue: g }
                            );
                        })({ searchParamKey: rl.K.UTM_SOURCE, storageKey: aw.c.HideDeeplinkAndOnelink, searchParamHideValue: 'bottomsheet' }),
                        o = (0, b.L)(() =>
                            (null == t ? void 0 : t.hasHuaweiAppGallery) ? 'huaweiAppGallery' : (null == t ? void 0 : t.OSFamily) === ro.j.IOS ? 'macos' : 'googlePlay',
                        ),
                        s = (0, b.L)(() =>
                            (null == t ? void 0 : t.hasHuaweiAppGallery)
                                ? (0, m.jsx)(T.A, { id: 'deeplinks.download-from-app-gallery' })
                                : (null == t ? void 0 : t.OSFamily) === ro.j.IOS
                                  ? (0, m.jsx)(T.A, { id: 'deeplinks.download-from-app-store' })
                                  : (0, m.jsx)(T.A, { id: 'deeplinks.download-from-google-play' }),
                        ),
                        l = (0, S.c)(() => {
                            if (!i) return;
                            let e = new URLSearchParams(window.location.search);
                            window.open((0, rs.C)(i, e), '_self', ru);
                        }),
                        d = (0, S.c)(() => {
                            let e = new URLSearchParams(window.location.search),
                                t = n(i && (0, rs.C)(i, e));
                            window.open(t, '_blank', ru);
                        });
                    return r
                        ? (0, m.jsxs)('div', {
                              className: rc().root,
                              children: [
                                  (0, m.jsx)(w.$, {
                                      withRipple: !1,
                                      withHover: !1,
                                      onClick: l,
                                      radius: 'xxxl',
                                      className: rc().button,
                                      role: 'link',
                                      icon: (0, m.jsx)(P.I, { className: (0, p.$)(rc().buttonIcon, rc().musicIcon), variant: 'musicLogo' }),
                                      children: (0, m.jsx)(L.HL, {
                                          className: rc().buttonTitle,
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'normal',
                                          children: (0, m.jsx)(T.A, { id: 'deeplinks.listen-in-app' }),
                                      }),
                                  }),
                                  (0, m.jsx)(w.$, {
                                      withRipple: !1,
                                      withHover: !1,
                                      onClick: d,
                                      radius: 'xxxl',
                                      className: rc().button,
                                      role: 'link',
                                      icon: (0, m.jsx)(P.I, { className: (0, p.$)(rc().buttonIcon, rc().onelinkIcon), variant: o }),
                                      children: (0, m.jsx)(L.HL, { className: rc().buttonTitle, variant: 'div', type: 'text', size: 'm', weight: 'normal', children: s }),
                                  }),
                              ],
                          })
                        : null;
                }),
                rm = (e) => {
                    let { isMobile: t, isNewWaveMainTabActive: a, isDeeplinkAndOnelinkEnabled: i, navbarClassName: n, isCollapsed: r, setIsCollapsed: o } = e,
                        { setCompositePlayerBarRef: s } = (0, R.g)();
                    return (0, m.jsxs)('div', {
                        ref: t ? s : void 0,
                        className: (0, p.$)({ [Z().desktopNavbarContainer]: !t, [Z().compositePlayerBar]: t, [Z().compositePlayerBar_withNewVibe]: t && a }),
                        children: [
                            t && i && (0, m.jsx)(r_, {}),
                            // for PulseSync: BEGIN render the legacy mobile player bar on the wave page when requested
                            t &&
                                (!a || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()) &&
                                (0, m.jsx)(Q.a, {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: X.AppScreen.ExpandedPlayerScreen,
                                    pageIdForFrom: aA.b.PLAYER,
                                    children: (0, m.jsx)(tH, { className: Z().playerBar }),
                                }),
                            // for PulseSync: END render the legacy mobile player bar on the wave page when requested
                            (0, m.jsx)(Q.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: X.AppScreen.Sidebar,
                                pageIdForFrom: aA.b.SIDEBAR,
                                children: (0, m.jsx)(rn, { className: n, externalIsCollapsed: r, externalSetIsCollapsed: o }),
                            }),
                        ],
                    });
                },
                // for PulseSync: BEGIN ported rp behavior
                rp = (0, h.PA)((e) => {
                    var t, a, i;
                    let { children: n, barBelow: r, isNewWaveMainTabActive: o, layoutChromeStyles: s, rootClassName: l, rootStyle: d } = e,
                        c = (0, v.usePathname)(),
                        u = (0, t3.N)().get(t9.oo),
                        _ = eN(),
                        {
                            settings: { browserInfo: h, isMobile: b, isWindowsApplication: x, isMacOSApplication: g, isLinuxApplication: A },
                            experiments: N,
                            user: C,
                            redAlert: y,
                            album: T,
                            albumCPA: { isPlusCPAPlayerBarEnabled: E, isHidePlusModalEnabled: B },
                            modals: { buySubscriptionModal: S },
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: I },
                            },
                            freeAccess: w,
                        } = (0, O.g)(),
                        [P, j] = (0, f.useState)(null != (i = u.get(aw.c.NavbarCollapsed)) ? i : _),
                        k = (0, f.useMemo)(() => ({ isCollapsed: P || _, setIsCollapsed: j }), [P, _]);
                    (() => {
                        let { notify: e, dismiss: t } = (0, aB.l)(),
                            a = (0, f.useRef)(void 0),
                            { library: i, user: n } = (0, O.g)(),
                            r = (0, t3.N)().get(t9.U2),
                            [o, s] = (0, f.useState)(!0),
                            l = (0, f.useCallback)(async () => {
                                s(!1);
                                let e = [];
                                (n.settings.loadingState === aI.G.REJECT && e.push(n.getSettings()),
                                    i.loadingState === aI.G.REJECT && e.push(i.getData()),
                                    t({ notificationId: a.current, forceClose: !0 }),
                                    await Promise.allSettled(e),
                                    s(!0));
                            }, [t, i, n]);
                        ((0, f.useEffect)(() => {
                            let t = [n.settings.loadingState];
                            (0, aS.g)(r) || t.push(i.loadingState);
                            let s = t.every((e) => e !== aI.G.PENDING);
                            o && s && t.includes(aI.G.REJECT) && (a.current = e((0, m.jsx)(aT, { refetchRequests: l }), { containerId: aE.u.IMPORTANT, autoClose: !1 }));
                        }, [e, l, o, i.loadingState, n.settings.loadingState, r]),
                            (0, f.useEffect)(
                                () => () => {
                                    t({ notificationId: a.current, forceClose: !0 });
                                },
                                [t],
                            ));
                    })();
                    let L = (!C.isAuthorized || w.isFreeWebUser) && (null == h ? void 0 : h.isTouch),
                        D = N.checkExperiment($.z.WebNextDeeplinksToMobile, 'on') && C.hasPlus && !!(null == h ? void 0 : h.isMobile) && !1,
                        { setDefaultLayoutRef: M } = (0, R.g)(),
                        F = E(null == T ? void 0 : T.id, null == T || null == (t = T.meta) ? void 0 : t.isNonMusic),
                        U = B(null == T ? void 0 : T.id, null == T || null == (a = T.meta) ? void 0 : a.isNonMusic),
                        z = !L || F,
                        W = F && (null == h ? void 0 : h.isTouch);
                    (0, f.useEffect)(() => {
                        U && S.close();
                    }, [U, S]);
                    let K =
                            z &&
                            (0, m.jsx)(
                                rm,
                                {
                                    isMobile: b,
                                    isNewWaveMainTabActive: o,
                                    isDeeplinkAndOnelinkEnabled: D && !o,
                                    navbarClassName: (0, p.$)(s.navbar, {
                                        [s.navbar_application_windows]: x,
                                        [s.navbar_application_macos]: g,
                                        [s.navbar_application_linux]: A,
                                    }),
                                    isCollapsed: P,
                                    setIsCollapsed: j,
                                },
                                'navigation',
                            ),
                        V = (0, m.jsx)(
                            eb,
                            {
                                className: (0, p.$)(Z().content, {
                                    [Z().content_withPlayerBar]: b && (!o || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()),
                                    [Z().content_withAxeBanner]: I.isVisible,
                                }),
                                children: (0, m.jsxs)(aR.ErrorBoundary, { fallback: tq.SomethingWentWrong, children: [n, (0, m.jsx)(aJ, {})] }, c),
                            },
                            'content',
                        );
                    return (0, m.jsx)(a_.Provider, {
                        value: k,
                        children: (0, m.jsx)(aV, {
                            children: (0, m.jsx)(aL, {
                                isEnabled: D,
                                children: (0, m.jsx)(ag, {
                                    children: (0, m.jsxs)('div', {
                                        ref: M,
                                        className: l,
                                        style: d,
                                        children: [
                                            W && (0, m.jsx)(au, { modal: S }),
                                            b ? [V, K] : [K, V],
                                            !b &&
                                                z &&
                                                (!o || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()) &&
                                                (0, m.jsx)(Q.a, {
                                                    shouldTrackIncomingDeeplink: !1,
                                                    pageId: X.AppScreen.ExpandedPlayerScreen,
                                                    pageIdForFrom: aA.b.PLAYER,
                                                    children: (0, m.jsx)(tH, { className: Z().playerBar }),
                                                }),
                                            y.isVisible && (0, m.jsx)(t$, { className: s.barBelow }),
                                            !y.isVisible && r && (0, m.jsx)(t5, { className: s.barBelow, barBelow: r }),
                                            (0, m.jsx)(a0, {}),
                                        ],
                                    }),
                                }),
                            }),
                        }),
                    });
                });
            // for PulseSync: END ported rp behavior
            var rh = a(20855),
                rv = a.n(rh);
            let // for PulseSync: BEGIN ported rb behavior
                rb = (0, h.PA)((e) => {
                    let t,
                        { className: a, children: i } = e,
                        n = (0, v.usePathname)(),
                        {
                            settings: { isMobile: r, isWindowsApplication: o, isLinuxApplication: s, isMacOSApplication: isMacOS },
                            redAlert: l,
                            communication: d,
                            paywall: c,
                            user: u,
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: _ },
                            },
                            sonataState: h,
                            experiments: g,
                            vibe: y,
                            words: T,
                        } = (0, O.g)(),
                        E = !r && u.hasPlus && n === W.Z.main.href && g.checkExperiment($.z.WebNextProductWithoutRecommendation, 'on') && c.isPassed,
                        B = ((e) =>
                            (0, f.useMemo)(() => {
                                if (e)
                                    return C.t.create({
                                        anchorId: A.v.ON_START_BAR_BELOW,
                                        isVisible: !0,
                                        hasAnimationAlreadyBeenShown: !0,
                                        hasAnimationAlreadyBeenStarted: !0,
                                        list: [
                                            {
                                                anchorId: A.v.ON_START_BAR_BELOW,
                                                screenId: 'product-without-recommendation',
                                                feedbackToken: null,
                                                content: { imageUrl: N.src, buttons: [] },
                                            },
                                        ],
                                    });
                            }, [e]))(E),
                        S = (0, b.L)(() => {
                            if (E) return B;
                            if (!r) {
                                var e;
                                return null == (e = d.list) ? void 0 : e.barBelow;
                            }
                        }),
                        I = n === W.Z.main.href || n === W.Z.video.href;
                    G(K.S.Dark, I);
                    let w = l.isVisible || ((null == S ? void 0 : S.isVisible) && S.hasAnimationAlreadyBeenStarted),
                        P = {
                            barBelow: rv().barBelow,
                            navbar: rv().navbar,
                            navbar_application_linux: rv().navbar_application_linux,
                            navbar_application_macos: rv().navbar_application_macos,
                            navbar_application_windows: rv().navbar_application_windows,
                        },
                        j = rv().root_withBarBelow,
                        k = rv().root;
                    if (I) {
                        var L;
                        let e = y.isShuffleVibe && h.isVibeContext;
                        ((t = ((e) => {
                            let { palette: t, isPlaying: a } = e;
                            return (a ? t.primaryStops : t.primaryDarkIdleStops).reduce((e, t, a) => ((e['--vibe-gradient-stop-'.concat(a)] = t), e), {});
                        })({ palette: (0, x.OH)(e || null == (L = h.entityMeta) ? void 0 : L.averageColor), isPlaying: h.isPlaying && !T.bigCardPanel.isOpened })),
                            (j = rv().rootNewVibe_withBarBelow),
                            (k = rv().rootNewVibe));
                    }
                    let R = (0, p.$)(
                        Z().root,
                        k,
                        {
                            [rv().root_applicationPreserveTitleBar]: o || s || isMacOS,
                            [rv().root_withProductWithoutRecommendation]: E,
                            [j]: w,
                            [rv().withRedAlert]: l.isVisible,
                            [Z().root_withAxeBanner]: _.isVisible,
                            modSettings_alwaysWideBar: window.ALWAYS_WIDE_BAR?.(),
                            modSettings_showOldPlayerBarOnNewWave: window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.(),
                        },
                        a,
                    );
                    return (0, m.jsxs)(rp, {
                        barBelow: S,
                        isNewWaveMainTabActive: I,
                        layoutChromeStyles: P,
                        rootClassName: R,
                        rootStyle: t,
                        children: [i, I && (0, m.jsx)(z, {})],
                    });
                });
            // for PulseSync: END ported rb behavior
        },
        46474: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => c });
            var i = a(53548),
                n = a(29993),
                r = a(72288);
            a(97956);
            var o = a(34303),
                s = a(67174),
                l = (a(10325), a(43522)),
                d = (a(44440), a(14912));
            let c = () => {
                let {
                        experiments: e,
                        user: {
                            account: {
                                data: { hasPlus: t },
                            },
                        },
                    } = (0, r.g)(),
                    a = (0, d.X)(),
                    c = (0, i.useCallback)(() => {}, [!1]),
                    u = (0, n.c)((e, t) => {}),
                    _ = (0, n.c)(() => {
                        let e = (0, l.j)();
                        if (null === e) return;
                        e.delete(o.K.CLID);
                        let t = new URL(window.location.href);
                        ((t.search = e.toString()), a(t.toString()));
                    }),
                    m = (0, n.c)((e, t) => {
                        if (!e || !t) return;
                        let a = c();
                        if (!a) return;
                        let { parsedClid: i } = a;
                        return t === i.albumId && e.clid === i.cpa.clid && e.artistId === i.cpa.artistId;
                    }),
                    p = (0, n.c)((e) => {
                        let t = c();
                        return (null == t ? void 0 : t.parsedClid.albumId) === e;
                    }),
                    h = (0, n.c)((e, t) => {
                        let a = c();
                        if (!a || a.parsedClid.albumId !== e) return t;
                        let { href: i } = (0, s.u)(t, { query: { [o.K.CLID]: a.queryClid } });
                        return i;
                    });
                return {
                    isCPAEnabled: !1,
                    getClidFromQuery: c,
                    setClidToQuery: u,
                    deleteClidFromQuery: _,
                    checkIsValidClid: m,
                    getAlbumUrlWithSavedClid: h,
                    checkIsCurrentAlbumPage: p,
                };
            };
        },
        47938: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => r });
            var i = a(6900),
                n = a(8655);
            let r = (e) => {
                (document.body.classList.remove(...Object.values(i.o)), e && Object.values(n.S).includes(e) && document.body.classList.add(i.o[e]));
            };
        },
        48215: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => k });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(50987),
                l = a(58390),
                d = a(17392),
                c = a(29993),
                u = a(79070),
                _ = a(17610),
                m = a(29504),
                p = a(66264),
                h = a(58217),
                v = a(78940),
                b = a(72288),
                x = a(24548),
                f = a(85587),
                g = a(90224),
                A = a(91292),
                N = a(32947),
                C = a(62837),
                y = a(38514),
                T = a(69553),
                E = a(6667),
                B = a(85463),
                S = a(32138),
                I = a(65462),
                w = a.n(I),
                P = a(87724),
                j = a.n(P);
            let k = (0, r.PA)((e) => {
                var t, a, r, I, P, k, L;
                let {
                        track: R,
                        className: D,
                        withPodcastName: O,
                        withDate: M,
                        withSecondaryColor: F = !1,
                        withListeningProgress: U = !1,
                        captionSize: z = 'm',
                        explicitSize: W = 'xs',
                        withExplicitMark: K,
                        titleContainerClassName: V,
                        textClassName: H,
                        playContextParams: Y,
                        withTimeLeftText: G = !0,
                        ignoreDislikedStyles: $,
                        withCustomTooltip: q = !0,
                        withSavingQueryParams: Z,
                        beforeTitle: X,
                        afterTitle: Q,
                        titleLineClamp: J = 1,
                        podcastMetaClassName: ee,
                        progressClassName: et,
                        withAlbumTitleLink: ea,
                    } = e,
                    {
                        fullscreenPlayer: ei,
                        sonataState: en,
                        slam: er,
                        settings: { isMobile: eo },
                    } = (0, b.g)(),
                    { formatMessage: es, formatDate: el } = (0, s.A)(),
                    ed = (0, E.$)({ withCustomTooltip: q }),
                    ec = (0, l.useSearchParams)(),
                    eu = (0, v.Z)(null != (k = null == (t = R.mainAlbum) ? void 0 : t.url) ? k : ''),
                    e_ = !!(U && Y && R.shouldRememberPosition && R.streamProgress && R.durationMs),
                    em =
                        R.id === (null == (a = en.entityMeta) ? void 0 : a.id) &&
                        (null == (I = en.entityMeta) || null == (r = I.streamProgress) ? void 0 : r.endPositionSec),
                    ep = (0, S.d)(e_, R.streamProgress, em),
                    eh = ((e, t) => {
                        let {
                                isMobile: a,
                                isOfflineModeEnabled: i,
                                mainAlbum: n,
                                shouldHidePodcastInfo: r,
                                withPodcastName: o,
                                withDate: s,
                                withExplicitMark: l,
                                withAlbumTitleLink: d,
                                query: c,
                            } = t,
                            u = (0, T.q)(e, { isMobile: a, isOfflineModeEnabled: i, query: c }),
                            _ = (null == l || l) && e.disclaimers ? (0, C.DQ)(e.disclaimers) : null,
                            m = null != o && o && !r ? n : null,
                            p = m && (null == d || d) ? (0, y.L)(m.id) : null,
                            h = (null == s || s) && !r ? e.pubDate : void 0,
                            v = e.pubDate ? new Date(e.pubDate) : new Date(),
                            b = (0, N.L)(v),
                            x = !!(h && [N.r.TODAY, N.r.YESTERDAY].includes(b));
                        return { ...u, explicitMark: _, album: m, albumLink: p, pubDate: h, dateType: b, isSoonDate: x };
                    })(R, {
                        isMobile: eo,
                        isOfflineModeEnabled: er.isOfflineModeEnabled,
                        mainAlbum: R.mainAlbum,
                        shouldHidePodcastInfo: ep,
                        withPodcastName: O,
                        withDate: M,
                        withExplicitMark: K,
                        withAlbumTitleLink: ea,
                        query: Z ? Object.fromEntries(ec) : void 0,
                    }),
                    ev = ((e, t, a, i, n) => {
                        var r, o;
                        let { canEnableCustomTooltip: s, isMobile: l } = n,
                            d = t.shouldShowRemovedTitle ? a({ id: 'track-title.podcast-not-found' }) : t.title,
                            c = a({ id: 'entity-names.podcast-name' }, { podcastName: e.title }),
                            u = ''.concat(c, ' ').concat(null != (o = e.version) ? o : ''),
                            _ = t.album ? a({ id: 'entity-names.podcast-name' }, { podcastName: t.album.title }) : void 0,
                            m = null;
                        if (t.pubDate)
                            switch (t.dateType) {
                                case N.r.TODAY:
                                    m = a({ id: 'interface-actions.date-today' });
                                    break;
                                case N.r.YESTERDAY:
                                    m = a({ id: 'interface-actions.date-yesterday' });
                                    break;
                                case N.r.DATE_WITH_YEAR:
                                    m = i(t.pubDate, { month: 'long', day: 'numeric', year: 'numeric' });
                                    break;
                                default:
                                    m = i(t.pubDate, { month: 'long', day: 'numeric' });
                            }
                        return {
                            displayTitle: d,
                            ariaLabel: u,
                            titleAttribute: s || t.shouldShowRemovedTitle ? void 0 : d,
                            versionTitleAttribute: s ? void 0 : t.version,
                            isTooltipEnabled: s && !l,
                            albumAriaLabel: _,
                            albumTitleAttribute: s || null == (r = t.album) ? void 0 : r.title,
                            dateText: m,
                            withSecondaryInfo: !!(t.album || t.pubDate),
                        };
                    })(R, eh, es, el, { canEnableCustomTooltip: ed, isMobile: eo }),
                    eb = (0, h.l)({ entity: null != (L = R.mainAlbum) ? L : null, entityType: f.n.PODCAST, callback: eu }),
                    ex = (0, c.c)((e) => {
                        (ei.isOpened && ei.close(), eb(e));
                    }),
                    ef = (0, B.O)({ track: R, withSavingQueryParams: Z, entityType: f.n.PODCAST }),
                    eg = (0, o.useCallback)(
                        (e) =>
                            (0, i.jsx)(_.m_, {
                                enabled: ev.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ev.displayTitle,
                                hoverSettings: x.V,
                                children: (0, i.jsx)(m.HL, {
                                    className: w().title,
                                    type: 'entity',
                                    size: z,
                                    variant: 'span',
                                    title: ev.titleAttribute,
                                    ...e,
                                    children: ev.displayTitle,
                                }),
                            }),
                        [ev.isTooltipEnabled, ev.titleAttribute, z, ev.displayTitle],
                    ),
                    eA = null == (P = eh.link) ? void 0 : P.href,
                    eN = (0, o.useMemo)(
                        () =>
                            eh.shouldShowRemovedTitle
                                ? (0, i.jsx)(_.m_, {
                                      enabled: ev.isTooltipEnabled,
                                      offsetOptions: 4,
                                      placement: 'top',
                                      text: ev.displayTitle,
                                      hoverSettings: x.V,
                                      children: (0, i.jsx)('span', { children: ev.displayTitle }),
                                  })
                                : void 0 !== eA
                                  ? (0, i.jsx)(A.N, {
                                        onClick: ef,
                                        className: w().albumLink,
                                        href: eA,
                                        'aria-label': ev.ariaLabel,
                                        title: ev.titleAttribute,
                                        'data-test-id': d.Kq.track.TRACK_TITLE,
                                        children: eg(),
                                    })
                                  : eg({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                        [ev.isTooltipEnabled, eh.shouldShowRemovedTitle, eA, ev.displayTitle, eg, ev.titleAttribute, ef, ev.ariaLabel],
                    ),
                    eC = (0, u.L)(() => {
                        let e = eh.album;
                        if (!e) return;
                        let t = (0, i.jsx)(_.m_, {
                            enabled: ev.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: e.title,
                            hoverSettings: x.V,
                            children: (0, i.jsx)(m.HL, { variant: 'span', type: 'entity', size: z, className: w().albumTitle, children: e.title }),
                        });
                        return eh.albumLink
                            ? (0, i.jsx)(A.N, {
                                  'aria-label': ev.albumAriaLabel,
                                  className: w().link,
                                  href: eh.albumLink.href,
                                  title: ev.albumTitleAttribute,
                                  onClick: ex,
                                  'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE,
                                  children: t,
                              })
                            : (0, i.jsx)('span', { 'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE, children: t });
                    });
                return (0, i.jsx)('div', {
                    className: (0, n.$)(w().root, { [w().root_disabled]: !R.isAvailable, [w().root_disliked]: R.isDisliked && !$, [w().root_withSecondaryColor]: F }, D),
                    children: (0, i.jsxs)('div', {
                        className: (0, n.$)(w().metaContainer, j().podcastMetaContainer, ee),
                        children: [
                            e_ &&
                                Y &&
                                R.streamProgress &&
                                (0, i.jsx)(p.B, {
                                    className: (0, n.$)(j().progress, et, {
                                        [j().progress_withPreviousInfo]: eh.album || eh.pubDate,
                                        [j().progress_disabled]: !R.isAvailable || R.isDisliked,
                                    }),
                                    id: R.id,
                                    albumId: R.albumId,
                                    streamProgress: R.streamProgress,
                                    durationMs: R.durationMs || 0,
                                    playContextParams: Y,
                                    withTimeLeftText: G,
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(w().titleContainer, V, j().podcastTitleContainer),
                                children: [
                                    (0, i.jsxs)(m.HL, {
                                        className: (0, n.$)(w().text, H),
                                        type: 'entity',
                                        size: z,
                                        variant: 'div',
                                        lineClamp: J,
                                        children: [
                                            X,
                                            eN,
                                            eh.version &&
                                                (0, i.jsxs)(m.HL, {
                                                    className: (0, n.$)(w().text, w().version),
                                                    type: 'entity',
                                                    size: z,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ev.versionTitleAttribute,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', eh.version],
                                                }),
                                        ],
                                    }),
                                    eh.explicitMark &&
                                        (0, i.jsx)(g.N, {
                                            containerClassName: w().explicitMarkContainer,
                                            getDescriptionTexts: R.getDescriptionTexts,
                                            variant: eh.explicitMark,
                                            className: w().explicitMark,
                                            size: W,
                                            trackId: R.id,
                                        }),
                                    Q,
                                ],
                            }),
                            ev.withSecondaryInfo &&
                                (0, i.jsxs)(m.HL, {
                                    type: 'entity',
                                    size: z,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, n.$)(w().text, j().podcastName, H),
                                    children: [
                                        eC,
                                        null !== ev.dateText &&
                                            (0, i.jsx)(m.HL, {
                                                variant: 'span',
                                                type: 'entity',
                                                size: z,
                                                className: (0, n.$)({
                                                    [j().dateWithName]: !!eh.album,
                                                    [j().soonDate]: eh.isSoonDate,
                                                    [j().dateDisabled]: !R.isAvailable,
                                                    [j().dateDisliked]: R.isDisliked && !$,
                                                }),
                                                children: ev.dateText,
                                            }),
                                    ],
                                }),
                        ],
                    }),
                });
            });
        },
        49034: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => d });
            var i = a(53548),
                n = a(8840),
                r = a(4086),
                o = a(41928),
                s = a(39318),
                l = a(26645);
            let d = (e) => {
                var t;
                let { id: a, ref: d, intersectionPropertyId: c = s.N } = e,
                    { config: u, isOnboardingOpened: _, setIsOnboardingOpened: m } = (0, l.w)(),
                    p = (0, i.useRef)(!1),
                    h = (0, n.BL)([{ current: d }], !d),
                    { isIntersecting: v } = null != (t = h[c]) ? t : {},
                    b = (0, o.N)().get(r.U2);
                for (let { id: e, storageKey: t, enabled: n } of ((0, i.useEffect)(() => {
                    if (p.current && v) {
                        let e = u.find((e) => {
                            let { id: t } = e;
                            return t === a;
                        });
                        e && b.set(e.storageKey, !0, { expires: e.expires });
                    }
                }, [u, a, v, b, h, d]),
                u)) {
                    let i = b.get(t);
                    if (n) {
                        if (null == _ ? void 0 : _.current) return !1;
                        if (a === e) {
                            if (i) return !1;
                            return ((p.current = !0), m(!0), !0);
                        }
                        if (!i) break;
                    }
                }
                return !1;
            };
        },
        49288: (e) => {
            e.exports = {
                root: 'NotificationReloadPrefetchedRequests_root__90_4R',
                important: 'NotificationReloadPrefetchedRequests_important__ews9K',
                text: 'NotificationReloadPrefetchedRequests_text__oXCop',
                icon: 'NotificationReloadPrefetchedRequests_icon__Pg1_X',
                button: 'NotificationReloadPrefetchedRequests_button__lSehi',
                message: 'NotificationReloadPrefetchedRequests_message__i9Tx6',
            };
        },
        49518: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => _ });
            var i = a(53548),
                n = a(29993);
            let r = null,
                o = [],
                s = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void o.push((e) => {
                            e.context.AdvManager.render(...t);
                        });
                    r.context.AdvManager.render(...t);
                },
                l = function () {
                    for (var e, t = arguments.length, a = Array(t), i = 0; i < t; i++) a[i] = arguments[i];
                    let [n, ...s] = a;
                    if (null === r)
                        return void o.push((e) => {
                            var t;
                            e.code.create({ cspNonce: null != (t = null == r ? void 0 : r.cspNonce) ? t : void 0, ...n }, ...s);
                        });
                    r.code.create({ cspNonce: null != (e = r.cspNonce) ? e : void 0, ...n }, ...s);
                },
                d = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void o.push((e) => {
                            e.code.reload(...t);
                        });
                    r.code.reload(...t);
                },
                c = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void o.push((e) => {
                            e.code.destroy(...t);
                        });
                    r.code.destroy(...t);
                },
                u = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void o.push((e) => {
                            e.code.initialize(...t);
                        });
                    r.code.initialize(...t);
                },
                _ = () => {
                    let [e, t] = (0, i.useState)(null !== r),
                        a = (0, n.c)((a) => {
                            var i, n, s;
                            let { cspNonce: l } = a;
                            void 0 === (null == (i = window) ? void 0 : i.Ya.Context) ||
                                void 0 === (null == (n = window) ? void 0 : n.Ya.adfoxCode) ||
                                e ||
                                ((window.yaContextCb = window.yaContextCb || []),
                                (r = { context: window.Ya.Context, code: window.Ya.adfoxCode, cspNonce: l }),
                                t(!0),
                                (s = r),
                                o.forEach((e) => {
                                    e(s);
                                }),
                                (o = []));
                        });
                    return { isLoaded: e, init: a, render: s, create: l, reload: d, destroy: c, initialize: u };
                };
        },
        50227: (e) => {
            e.exports = {
                root: 'WithTopBanner_root__P__x3',
                banner: 'WithTopBanner_banner__x1Ia2',
                banner_canShow: 'WithTopBanner_banner_canShow__5KA30',
                content: 'WithTopBanner_content__6Vh7a',
            };
        },
        50943: (e) => {
            e.exports = {
                root: 'ProductWithoutRecommendationNotificationInitializer_root__YcanW',
                cover: 'ProductWithoutRecommendationNotificationInitializer_cover__Gr2nS',
                logo: 'ProductWithoutRecommendationNotificationInitializer_logo__xpJYk',
            };
        },
        51231: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => r });
            var i = a(40753),
                n = a(31510);
            let r = (e) => {
                let t = (0, n.e)(e);
                return (0, i.wg)(t);
            };
        },
        51976: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => T });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                o = a(29993),
                s = a(79070),
                l = a(12670),
                d = a(72288),
                c = a(52726),
                u = a(63955),
                _ = a(16704),
                m = a(19376),
                p = a(65724),
                h = a(50987),
                v = a(17392),
                b = a(96817),
                x = a(52300),
                f = a(14315),
                g = a(68039),
                A = a(16381),
                N = a.n(A);
            let C = (0, n.PA)((e) => {
                    let {
                            className: t,
                            withShuffle: a,
                            shuffle: n,
                            canMoveBackward: r,
                            canMoveForward: s,
                            onClickNext: l,
                            onClickPrev: d,
                            withRepeat: c,
                            repeatMode: u,
                            playButton: _,
                            isDisabledShuffle: m,
                            isDisabledRepeat: A,
                            onRepeatClick: C,
                            onShuffleClick: y,
                        } = e,
                        { formatMessage: T } = (0, h.A)(),
                        E = (0, o.c)(() => {
                            l();
                        }),
                        B = (0, o.c)(() => {
                            d();
                        });
                    return (0, i.jsxs)('div', {
                        className: (0, p.$)(N().root, t),
                        children: [
                            a &&
                                (0, i.jsx)('div', {
                                    className: N().buttonContainer,
                                    children: (0, i.jsx)(g.u, {
                                        className: N().sonataButton,
                                        size: 'xxxs',
                                        variant: 'text',
                                        iconSize: 'xs',
                                        isDisabled: m,
                                        shuffle: n,
                                        onClick: y,
                                        'data-test-id': v.Kq.sonata.SHUFFLE_BUTTON,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: N().sonataButtons,
                                children: [
                                    (0, i.jsx)(b.$, {
                                        className: N().sonataButton,
                                        variant: 'text',
                                        size: 'm',
                                        radius: 'round',
                                        disabled: !r,
                                        focusableWhenDisabled: !0,
                                        withRipple: !1,
                                        'aria-label': T({ id: 'player-actions.previous-track' }),
                                        icon: (0, i.jsx)(x.I, { variant: 'previous', size: 'xxs' }),
                                        onClick: B,
                                        'data-test-id': v.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                    }),
                                    _,
                                    (0, i.jsx)(b.$, {
                                        className: N().sonataButton,
                                        radius: 'round',
                                        size: 'm',
                                        variant: 'text',
                                        disabled: !s,
                                        focusableWhenDisabled: !0,
                                        withRipple: !1,
                                        'aria-label': T({ id: 'player-actions.next-track' }),
                                        icon: (0, i.jsx)(x.I, { variant: 'next', size: 'xxs' }),
                                        onClick: E,
                                        'data-test-id': v.Kq.sonata.NEXT_TRACK_BUTTON,
                                    }),
                                ],
                            }),
                            c &&
                                (0, i.jsx)('div', {
                                    className: N().buttonContainer,
                                    children: (0, i.jsx)(f.s, {
                                        className: N().sonataButton,
                                        size: 'xxxs',
                                        variant: 'text',
                                        isDisabled: A,
                                        iconSize: 'xs',
                                        repeatMode: u,
                                        onClick: C,
                                    }),
                                }),
                        ],
                    });
                }),
                y = { mainAxis: 44 },
                T = (0, n.PA)((e) => {
                    let {
                            disabled: t,
                            isPlaying: a,
                            repeatMode: n,
                            canMoveForward: p,
                            canMoveBackward: h,
                            canShuffle: v,
                            shuffle: b,
                            onClickNext: x,
                            onClickPrev: f,
                            onClickPlayPause: g,
                            canChangeRepeatMode: A,
                            className: T,
                            withShuffle: E,
                            withRepeat: B,
                            onRepeatClick: S,
                            onShuffleClick: I,
                        } = e,
                        { advert: w, freePlayerAccess: P, freeAccess: j, user: k, paymentWidgetModal: L } = (0, d.g)();
                    (0, m.e)();
                    let R = (0, r.useCallback)(
                            () =>
                                (0, i.jsx)(_.D, {
                                    className: N().sonataButton,
                                    iconSize: 'l',
                                    variant: 'filled',
                                    isPlaying: a,
                                    iconClassName: N().playButtonIcon,
                                    onClick: g,
                                }),
                            [a, g],
                        ),
                        D = (0, o.c)((e) => {
                            e || P.hideRestrictionModal();
                        }),
                        O = (0, s.L)(() => {
                            let e = j.isFreeWebUser && k.isAuthorized && !j.limitedFreePlayback ? 'vibe' : 'fullTracks';
                            return P.shownRestrictionModal === l.h.PlayerAuthorization
                                ? (0, i.jsx)(u.Z, { isOpened: !0, placement: 'top', onOpenChange: D, offsetOptions: y, textVariant: e, renderChildren: R })
                                : L.modal.isOpened || P.shownRestrictionModal !== l.h.PlayerSubscription
                                  ? R()
                                  : (0, i.jsx)(c.S, { isOpened: !0, placement: 'top', onOpenChange: D, offsetOptions: y, textVariant: e, renderChildren: R });
                        });
                    return (0, i.jsx)(C, {
                        isDisabledRepeat: !A || t,
                        isDisabledShuffle: !v || t,
                        withShuffle: ((t || v) && !(null == w ? void 0 : w.isAdvertShown)) || !!E,
                        shuffle: b,
                        canMoveBackward: h,
                        canMoveForward: p,
                        onClickNext: x,
                        onClickPrev: f,
                        withRepeat: ((t || A) && !(null == w ? void 0 : w.isAdvertShown)) || !!B,
                        repeatMode: n,
                        className: T,
                        playButton: O,
                        onRepeatClick: S,
                        onShuffleClick: I,
                    });
                });
        },
        52032: (e) => {
            e.exports = { root: 'FullscreenPlayerDesktopButton_root__qGgoC', button: 'FullscreenPlayerDesktopButton_button__7NEl6' };
        },
        52455: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => d });
            var i,
                n = a(53548),
                r = {
                    1848: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getElementFromRefOrElement = void 0),
                            (t.getElementFromRefOrElement = (e) => {
                                if (void 0 !== e) {
                                    if (null === e || e instanceof HTMLElement) return e;
                                    if (null === e.current || e.current instanceof HTMLElement) return e.current;
                                }
                            }));
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(n, 2));
                    },
                },
                o = {};
            function s(e) {
                var t = o[e];
                if (void 0 !== t) return t.exports;
                var a = (o[e] = { exports: {} });
                return (r[e](a, a.exports, s), a.exports);
            }
            var l = {};
            ((() => {
                (Object.defineProperty(l, '__esModule', { value: !0 }), (l.useResize = void 0));
                let e = s(810),
                    t = s(1848);
                l.useResize = (a, i) => {
                    (0, e.useEffect)(() => {
                        let e = (0, t.getElementFromRefOrElement)(i);
                        if (null === e) return;
                        let n = null != e ? e : document.documentElement,
                            r = new ResizeObserver(a);
                        return (r.observe(n), () => r.disconnect());
                    }, [i, a]);
                };
            })(),
                l.__esModule);
            var d = l.useResize;
        },
        52456: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => c });
            var i,
                n = a(46257),
                r = a(53548),
                o = {
                    352: (e) => {
                        e.exports = n;
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(r, 2));
                    },
                },
                s = {};
            function l(e) {
                var t = s[e];
                if (void 0 !== t) return t.exports;
                var a = (s[e] = { exports: {} });
                return (o[e](a, a.exports, l), a.exports);
            }
            var d = {};
            ((() => {
                (Object.defineProperty(d, '__esModule', { value: !0 }), (d.useDebouncedToggle = void 0));
                let e = l(352),
                    t = l(810);
                d.useDebouncedToggle = (a) => {
                    let { delay: i, initialState: n, throttleTimeout: r } = a,
                        o = (0, t.useRef)(null),
                        [s, l] = (0, t.useState)(!!n),
                        d = (0, t.useMemo)(
                            () =>
                                (0, e.throttle)(() => {
                                    (l(!n),
                                        o.current && window.clearTimeout(o.current),
                                        (o.current = window.setTimeout(() => {
                                            l(!!n);
                                        }, i)));
                                }, r),
                            [i, n, r],
                        ),
                        c = (0, t.useCallback)(() => {
                            (l(!!n), o.current && window.clearTimeout(o.current));
                        }, [n]);
                    return (
                        (0, t.useEffect)(
                            () => () => {
                                o.current && window.clearTimeout(o.current);
                            },
                            [],
                        ),
                        { state: s, handleDebouncedToggle: d, reset: c }
                    );
                };
            })(),
                d.__esModule);
            var c = d.useDebouncedToggle;
        },
        52620: (e) => {
            e.exports = {
                headingContainer: 'BuySubscriptionBenefitsContent_headingContainer__euBSr',
                heading: 'BuySubscriptionBenefitsContent_heading__xx64Z',
                offerHeading: 'BuySubscriptionBenefitsContent_offerHeading__58HWj',
                entityCover: 'BuySubscriptionBenefitsContent_entityCover__0zowc',
                entityTitle: 'BuySubscriptionBenefitsContent_entityTitle__gA8J2',
                benefits: 'BuySubscriptionBenefitsContent_benefits__HK41W',
                benefitItem: 'BuySubscriptionBenefitsContent_benefitItem__sYkCL',
                benefitIcon: 'BuySubscriptionBenefitsContent_benefitIcon__VczZK',
                benefitImage: 'BuySubscriptionBenefitsContent_benefitImage__LVU2a',
                benefitText: 'BuySubscriptionBenefitsContent_benefitText__stotu',
                benefitDivider: 'BuySubscriptionBenefitsContent_benefitDivider__uELk3',
                button: 'BuySubscriptionBenefitsContent_button__vNi8i',
                loginContainer: 'BuySubscriptionBenefitsContent_loginContainer__ov5gH',
                bonusText: 'BuySubscriptionBenefitsContent_bonusText__nzIej',
                giftIcon: 'BuySubscriptionBenefitsContent_giftIcon__1bL51',
                oneClickDisclaimerText: 'BuySubscriptionBenefitsContent_oneClickDisclaimerText__k5W_A',
            };
        },
        53158: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => x });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                o = a(29993),
                s = a(631),
                l = a(38147),
                d = a(72288),
                c = a(69704),
                u = a(78101),
                _ = a(8655);
            let m = (e, t) => (t === _.S.Dark ? Math.floor(0.8 * e) : Math.min(255, Math.floor(e + (255 - e) * 0.3))),
                p = (e) => e.toString(16).padStart(2, '0');
            var h = a(82712),
                v = a(92847);
            let b = (e) =>
                    (0, h.m)(e) &&
                    (e.type === v.k.PLAYLIST_GRADIENT || e.type === v.k.AXE_GRADIENT) &&
                    'object' == typeof e.payload &&
                    null !== e.payload &&
                    !Array.isArray(e.payload) &&
                    'color' in e.payload,
                x = (0, n.PA)((e) => {
                    let { children: t, containerId: a, expectedType: n } = e,
                        {
                            advertBanners: {
                                banners: { brandedPlaylistBanner: _, brandedEntityAxeBanner: h },
                            },
                        } = (0, d.g)(),
                        { theme: x } = (0, c.W)(),
                        f = (0, r.useContext)(u.G),
                        [g, A] = (0, r.useState)(null),
                        N = (0, o.c)((e) => {
                            (0, s.f)(e, a, b) && e.data.type === n && A(e.data);
                        });
                    (0, r.useEffect)(
                        () => (
                            window.addEventListener('message', N),
                            () => {
                                window.removeEventListener('message', N);
                            }
                        ),
                        [N],
                    );
                    let C = n === v.k.PLAYLIST_GRADIENT && _.isVisible && _.type !== l.h.EMPTY,
                        y = n === v.k.AXE_GRADIENT && h.isVisible && h.type !== l.h.EMPTY,
                        T = C || y,
                        E = (0, r.useMemo)(() => {
                            if ((null == g ? void 0 : g.payload.color) === void 0) return {};
                            let e = {
                                '--entity-branding-gradient-color-from':
                                    h.isVisible && h.type !== l.h.EMPTY && x
                                        ? ((e, t) => {
                                              let a = e.replace('#', '');
                                              if (
                                                  (3 === a.length &&
                                                      (a = a
                                                          .split('')
                                                          .map((e) => e + e)
                                                          .join('')),
                                                  6 !== a.length)
                                              )
                                                  return e;
                                              let i = parseInt(a.substring(0, 2), 16),
                                                  n = parseInt(a.substring(2, 4), 16),
                                                  r = parseInt(a.substring(4, 6), 16),
                                                  o = m(i, t),
                                                  s = m(n, t),
                                                  l = m(r, t);
                                              return '#'.concat(p(o)).concat(p(s)).concat(p(l));
                                          })(g.payload.color, x)
                                        : g.payload.color,
                                '--entity-branding-gradient-color-to': 'transparent',
                            };
                            return null === g.payload.button
                                ? e
                                : {
                                      ...e,
                                      '--entity-branding-button-background-color': g.payload.button.backgroundColor,
                                      '--entity-branding-button-text-color': g.payload.button.textColor,
                                  };
                        }, [null == g ? void 0 : g.payload.color, null == g ? void 0 : g.payload.button, x, h.isVisible, h.type]),
                        B = (0, r.useMemo)(() => (T && null !== g ? { data: { type: g.type, style: E, button: g.payload.button }, isEnabled: T } : f), [g, E, T, f]);
                    return (0, i.jsx)(u.G.Provider, { value: B, children: t });
                });
        },
        54486: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => c });
            var i,
                n = a(46257),
                r = a(53548),
                o = {
                    8612: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useDebouncedToggle = void 0));
                        let i = a(352),
                            n = a(810);
                        t.useDebouncedToggle = (e) => {
                            let { delay: t, initialState: a, throttleTimeout: r } = e,
                                o = (0, n.useRef)(null),
                                [s, l] = (0, n.useState)(!!a),
                                d = (0, n.useMemo)(
                                    () =>
                                        (0, i.throttle)(() => {
                                            (l(!a),
                                                o.current && window.clearTimeout(o.current),
                                                (o.current = window.setTimeout(() => {
                                                    l(!!a);
                                                }, t)));
                                        }, r),
                                    [t, a, r],
                                ),
                                c = (0, n.useCallback)(() => {
                                    (l(!!a), o.current && window.clearTimeout(o.current));
                                }, [a]);
                            return (
                                (0, n.useEffect)(
                                    () => () => {
                                        o.current && window.clearTimeout(o.current);
                                    },
                                    [],
                                ),
                                { state: s, handleDebouncedToggle: d, reset: c }
                            );
                        };
                    },
                    1848: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getElementFromRefOrElement = void 0),
                            (t.getElementFromRefOrElement = (e) => {
                                if (void 0 !== e) {
                                    if (null === e || e instanceof HTMLElement) return e;
                                    if (null === e.current || e.current instanceof HTMLElement) return e.current;
                                }
                            }));
                    },
                    352: (e) => {
                        e.exports = n;
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(r, 2));
                    },
                },
                s = {};
            function l(e) {
                var t = s[e];
                if (void 0 !== t) return t.exports;
                var a = (s[e] = { exports: {} });
                return (o[e](a, a.exports, l), a.exports);
            }
            var d = {};
            ((() => {
                (Object.defineProperty(d, '__esModule', { value: !0 }), (d.useScroll = void 0));
                let e = l(810),
                    t = l(1848),
                    a = l(8612);
                d.useScroll = (i) => {
                    let { onScroll: n, listenIsScrolling: r, elementRef: o } = i,
                        { state: s, handleDebouncedToggle: l } = (0, a.useDebouncedToggle)({ delay: 1e3, throttleTimeout: 100 }),
                        d = (0, e.useCallback)(() => {
                            (r && l(), null == n || n());
                        }, [r, l, n]);
                    return (
                        (0, e.useEffect)(() => {
                            let e = (0, t.getElementFromRefOrElement)(o);
                            if (null === e) return;
                            let a = null != e ? e : window,
                                i = { capture: !0, passive: !0 };
                            return (a.addEventListener('scroll', d, i), () => a.removeEventListener('scroll', d, i));
                        }, [o, d]),
                        s
                    );
                };
            })(),
                d.__esModule);
            var c = d.useScroll;
        },
        55211: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => c });
            var i = a(88800),
                n = a(65724),
                r = a(21284),
                o = a(79070),
                s = a(39267),
                l = a(85925),
                d = a.n(l);
            let c = (e) => {
                let {
                        agent: t,
                        isPlaying: a,
                        isCurrent: l,
                        onPlayButtonClick: c,
                        shouldShowControl: u = !0,
                        playButtonIconSize: _,
                        alt: m,
                        className: p,
                        coverClassName: h,
                        entityCoverClassName: v,
                        controlClassName: b,
                        fallbackIconSize: x,
                    } = e,
                    f = (0, o.L)(() => {
                        if (t.entityType) return t.entityType === r.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, i.jsx)(s.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, n.$)(d().root, d()['root_radius_'.concat(f)], { [d().root_withShadow]: !!t.entityType }, p),
                    radius: f,
                    onPlayButtonClick: c,
                    isPlaying: a,
                    isCurrent: l,
                    alt: m,
                    withLoadingIndicator: !1,
                    shouldShowControl: u,
                    playButtonIconSize: _,
                    fallbackIconSize: x,
                    coverClassName: h,
                    entityCoverClassName: v,
                    controlClassName: b,
                });
            };
        },
        55625: (e) => {
            e.exports = {
                root: 'VibeSettingsModal_root__oX6Av',
                modalContent: 'VibeSettingsModal_modalContent__KObkt',
                overlay: 'VibeSettingsModal_overlay__qKFx_',
                content: 'VibeSettingsModal_content__Uchn7',
                header: 'VibeSettingsModal_header__J4FUk',
                actions: 'VibeSettingsModal_actions__hCGT7',
                ripple: 'VibeSettingsModal_ripple__zQXGo',
            };
        },
        56049: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => v });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(74648),
                l = a(96817),
                d = a(90688),
                c = a(29504),
                u = a(91467),
                _ = a(72288),
                m = a(91292),
                p = a(78999),
                h = a.n(p);
            let v = (0, r.PA)((e) => {
                let { className: t, data: a, mediaContent: r, linkClassName: p } = e,
                    {
                        settings: { isMobile: v },
                    } = (0, _.g)(),
                    b = (0, u.r)(),
                    x = (0, o.useMemo)(
                        () =>
                            (null == b ? void 0 : b.state.clickThrough)
                                ? (0, i.jsx)(l.$, {
                                      className: (0, n.$)(h().button, p),
                                      variant: 'default',
                                      radius: 'xxxl',
                                      onClick: b.state.clickThrough,
                                      children: (0, i.jsx)(s.A, { id: 'ads.learn-more' }),
                                  })
                                : (null == a ? void 0 : a.clickThroughUrl)
                                  ? (0, i.jsx)(m.N, {
                                        target: '_blank',
                                        href: a.clickThroughUrl,
                                        className: (0, n.$)(h().button, h().linkButton, p),
                                        children: (0, i.jsx)(s.A, { id: 'ads.learn-more' }),
                                    })
                                  : (0, i.jsx)(l.$, {
                                        className: (0, n.$)(h().button, p),
                                        variant: 'default',
                                        radius: 'xxxl',
                                        disabled: !0,
                                        children: (0, i.jsx)(s.A, { id: 'ads.learn-more' }),
                                    }),
                        [null == a ? void 0 : a.clickThroughUrl, null == b ? void 0 : b.state.clickThrough, p],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(h().root, t),
                    children: [
                        r,
                        (0, i.jsxs)('div', {
                            className: h().container,
                            children: [
                                (0, i.jsxs)('div', {
                                    className: h().info,
                                    children: [
                                        (0, i.jsx)(d._V, {
                                            className: h().favicon,
                                            withAspectRatio: !0,
                                            'aria-hidden': !0,
                                            fit: 'cover',
                                            src: (null == a ? void 0 : a.iconSrc) || '',
                                            alt: '',
                                            fallbackIconVariant: 'picture',
                                        }),
                                        (0, i.jsxs)('div', {
                                            className: h().text,
                                            children: [
                                                (0, i.jsx)(c.HL, {
                                                    variant: 'div',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    className: h().title,
                                                    lineClamp: v ? 5 : void 0,
                                                    children: null == a ? void 0 : a.adTitle,
                                                }),
                                                (0, i.jsx)(c.HL, {
                                                    variant: 'div',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: h().subtitle,
                                                    children: (0, i.jsx)(s.A, { id: 'ads.ad' }),
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                (0, i.jsx)('div', { className: h().buttonContainer, children: x }),
                            ],
                        }),
                    ],
                });
            });
        },
        56425: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => s, r: () => l });
            var i = a(71774),
                n = a(40753),
                r = a(28870);
            let o = n.gK.model('CustomPlayerThumbItem', { id: n.gK.enumeration(Object.values(i.T)), name: n.gK.string, thumb: r.K }),
                s = {
                    [i.T.DUCK]: () =>
                        a
                            .e(8962)
                            .then(a.t.bind(a, 68962, 17))
                            .then((e) => e.default),
                    [i.T.CAR]: () =>
                        a
                            .e(8765)
                            .then(a.t.bind(a, 68765, 17))
                            .then((e) => e.default),
                },
                l = (e) =>
                    new Map([
                        [i.T.DUCK, o.create({ id: i.T.DUCK, name: e({ id: 'branded-player.duck' }), thumb: { href: i.T.DUCK, width: 50, height: 50 } })],
                        [i.T.CAR, o.create({ id: i.T.CAR, name: e({ id: 'branded-player.car' }), thumb: { href: i.T.CAR, width: 143, height: 38 } })],
                    ]);
        },
        56651: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => _ });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                o = a(50987),
                s = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(25883);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, o.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let o = await e.togglePin();
                    (p(!1),
                        o
                            ? a((0, i.jsx)(u.l, { album: r }), { containerId: s.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR }));
                }, [e, _, a, m, t.isAuthorized]);
            };
        },
        57072: (e, t) => {
            'use strict';
            t.f = Object.freeze({ xxxxs: 320, xxxs: 480, xxs: 768, xs: 960, s: 1060, m: 1280, l: 1366, xl: 1920, xxl: 2560, xxxl: 3840, tablet: 1024 });
        },
        58360: (e) => {
            e.exports = {
                root: 'DeeplinkAndOnelinkContainer_root__69SNc',
                button: 'DeeplinkAndOnelinkContainer_button__QzMwG',
                buttonTitle: 'DeeplinkAndOnelinkContainer_buttonTitle__KmdNV',
                buttonIcon: 'DeeplinkAndOnelinkContainer_buttonIcon__U6JJv',
                musicIcon: 'DeeplinkAndOnelinkContainer_musicIcon__jIu2m',
                onelinkIcon: 'DeeplinkAndOnelinkContainer_onelinkIcon__ELZLH',
            };
        },
        60757: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => n });
            var i = a(58217);
            let n = (e) => {
                let { album: t, callback: a, shouldHistoryBack: n } = e;
                return (0, i.l)({ entity: t, callback: a, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        61166: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => n, l: () => i });
            let i = 'yandex_rtb',
                n = 256152;
        },
        63826: (e) => {
            e.exports = {
                root_primary: 'CommunicationButton_root_primary__rrmax',
                root_plus: 'CommunicationButton_root_plus__d48MV',
                root_secondary: 'CommunicationButton_root_secondary__YQujH',
                text: 'CommunicationButton_text__kObnq',
            };
        },
        64014: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => m });
            var i = a(88800),
                n = a(53548),
                r = a(50987),
                o = a(17392),
                s = a(29993),
                l = a(96817),
                d = a(52300),
                c = a(9630),
                u = a(39185);
            let _ = (e) => {
                    var t, a, _;
                    let {
                            className: m,
                            variant: p = 'text',
                            iconSize: h,
                            onClick: v,
                            iconClassName: b,
                            withRipple: x = !1,
                            size: f = 's',
                            forwardRef: g,
                            children: A,
                            color: N,
                            disabled: C = !1,
                            isIconCentered: y = !1,
                        } = e,
                        T = (0, c.e)(),
                        { formatMessage: E } = (0, r.A)(),
                        B = null != (t = null == T ? void 0 : T.state.playerState.speed.value) ? t : 1,
                        S = null != (a = u.f_[B]) ? a : 0,
                        [I, w] = (0, n.useState)(S),
                        P = null != (_ = u.pp[I]) ? _ : 1,
                        j = (0, s.c)(() => {
                            var e;
                            let t = (I + 1) % u.pp.length;
                            (w(t), null == T || T.setSpeed(Number(null != (e = u.pp[t]) ? e : 1)), null == v || v());
                        });
                    return (
                        (0, n.useEffect)(() => {
                            let e =
                                null == T
                                    ? void 0
                                    : T.state.playerState.speed.onChange(() => {
                                          var e;
                                          let t = T.state.playerState.speed.value;
                                          w(null != (e = u.f_[t]) ? e : 0);
                                      });
                            return () => {
                                null == e || e();
                            };
                        }, [T]),
                        (0, i.jsx)(l.$, {
                            className: m,
                            color: N,
                            withRipple: x,
                            variant: p,
                            size: f,
                            radius: 'xxxl',
                            'aria-label': E({ id: 'interface-actions.speed' }, { speed: P }),
                            onClick: j,
                            icon: (0, i.jsx)(d.I, { size: h, className: b, variant: (0, u.CU)(P, y) }),
                            ref: g,
                            disabled: C,
                            'data-test-id': o.S7.SPEED_BUTTON,
                            children: A,
                        })
                    );
                },
                m = (0, n.forwardRef)((e, t) => (0, i.jsx)(_, { forwardRef: t, ...e }));
        },
        64247: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => o });
            var i = a(88800),
                n = a(15077),
                r = a(33719);
            let o = (e) => {
                let { artist: t, closeToast: a } = e;
                return (0, i.jsx)(r.k, {
                    closeToast: a,
                    entityVariant: n.c.ARTIST,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    entityTitle: t.name,
                    isPinned: t.isPinned,
                    radius: 'round',
                });
            };
        },
        65453: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => d });
            var i,
                n = a(53548),
                r = {
                    5881: (e, t, a) => {
                        function i() {
                            for (var e, t, a = 0, i = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            i,
                                            n = '';
                                        if ('string' == typeof t || 'number' == typeof t) n += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (i = e(t[a])) && (n && (n += ' '), (n += i));
                                            else for (a in t) t[a] && (n && (n += ' '), (n += a));
                                        return n;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (a.r(t), a.d(t, { clsx: () => i, default: () => n }));
                        let n = i;
                    },
                    7354: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            root: 'buOTZq_TKQOVyjMLrXvB',
                            block: 'BSPmaubc8UL2KHOMLV4A',
                            iconContainer: 'VUb2BxfgkGQhG1RDQGwF',
                            iconOnly: 'WhDaA5aAfZSjxalYb_Ex',
                            flexIcon: 'vIGeuYz4Cf60Cnuq3WKA',
                            icon_position_left: 'GoUQfg7mJlSkcbAZ28Rj',
                            icon_position_right: 'TXa2RKc_Hf0QPdmUDMwI',
                        };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var n = null;
                            if ((void 0 !== i && (n = '' + i), void 0 !== t.key && (n = '' + t.key), 'key' in t))
                                for (var r in ((i = {}), t)) 'key' !== r && (i[r] = t[r]);
                            else i = t;
                            return { $$typeof: a, type: e, key: n, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    3616: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Link = void 0));
                        let n = a(4377),
                            r = a(810),
                            o = a(5881),
                            s = i(a(7354)),
                            l = (e) => {
                                let {
                                        component: t = (0, n.jsx)('a', {}),
                                        block: a,
                                        target: i,
                                        rel: l,
                                        href: d,
                                        forwardRef: c,
                                        iconPosition: u = 'left',
                                        flexIcon: _,
                                        icon: m,
                                        className: p,
                                        children: h,
                                        textClassName: v = '',
                                        containerClassName: b,
                                        ...x
                                    } = e,
                                    f = (0, r.useId)(),
                                    g = !r.Children.count(h),
                                    A = 'left' === u,
                                    N = null;
                                if (void 0 !== m) {
                                    var C;
                                    N = (0, r.cloneElement)(m, {
                                        className: (0, o.clsx)(
                                            s.default.icon,
                                            { [s.default['icon_position_'.concat(u)]]: !g && u },
                                            null == (C = m.props) ? void 0 : C.className,
                                        ),
                                        key: f,
                                    });
                                }
                                let y = (0, r.useMemo)(
                                    () =>
                                        m
                                            ? (0, n.jsxs)('div', {
                                                  className: (0, o.clsx)(s.default.iconContainer, b),
                                                  children: [A && N, !g && (0, n.jsx)('span', { className: v, children: h }), !A && N],
                                              })
                                            : h,
                                    [h, b, m, A, g, N, v],
                                );
                                return (0, r.cloneElement)(
                                    t,
                                    {
                                        ref: c,
                                        target: i,
                                        rel: '_blank' === i && void 0 === l ? 'noopener noreferrer' : l,
                                        href: d,
                                        className: (0, o.clsx)(s.default.root, { [s.default.block]: a, [s.default.flexIcon]: m && _, [s.default.iconOnly]: m && g }, p),
                                        ...x,
                                        ...t.props,
                                    },
                                    y,
                                );
                            };
                        t.Link = (0, r.forwardRef)((e, t) => (0, n.jsx)(l, { forwardRef: t, ...e }));
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(n, 2));
                    },
                },
                o = {};
            function s(e) {
                var t = o[e];
                if (void 0 !== t) return t.exports;
                var a = (o[e] = { exports: {} });
                return (r[e].call(a.exports, a, a.exports, s), a.exports);
            }
            ((s.d = (e, t) => {
                for (var a in t) s.o(t, a) && !s.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (s.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var l = {};
            (() => {
                (Object.defineProperty(l, 'X', { value: !0 }), (l.r = void 0));
                var e = s(3616);
                Object.defineProperty(l, 'r', {
                    enumerable: !0,
                    get: function () {
                        return e.Link;
                    },
                });
            })();
            var d = l.r;
            l.X;
        },
        65523: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => s });
            var i = a(4086),
                n = a(41928),
                r = a(44084);
            let o = new WeakMap(),
                s = () =>
                    ((e) => {
                        if (e instanceof r.r) return e;
                        let t = o.get(e);
                        if (t) return t;
                        let a = {
                            log: (t, a) => e.info(t, a),
                            trace: (t, a) => e.trace(t, a),
                            debug: (t, a) => e.debug(t, a),
                            info: (t, a) => e.info(t, a),
                            warn: (t, a) => e.warn(t, a),
                            error: (t, a) => e.error(t, a),
                            fatal: (t, a) => e.fatal(t, a),
                            child: (t) => e.child(t),
                        };
                        return (o.set(e, a), a);
                    })((0, n.N)().get(i.Zf));
        },
        66241: (e) => {
            e.exports = {
                repeatIcon_none: 'RepeatButton_repeatIcon_none__2nb1J',
                repeatIcon_context: 'RepeatButton_repeatIcon_context__QwVY9',
                repeatIcon_one: 'RepeatButton_repeatIcon_one___mSkU',
                repeatIcon_disabled: 'RepeatButton_repeatIcon_disabled__LwHV_',
            };
        },
        66264: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => g });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(74648),
                l = a(17392),
                d = a(68254),
                c = a(52300),
                u = a(29504),
                _ = a(7123),
                m = a(39079),
                p = a(9630),
                h = a(72288),
                v = a(36303),
                b = a(91106),
                x = a(92152),
                f = a.n(x);
            let g = (0, r.PA)((e) => {
                var t, a, r, x, g, A, N, C, y;
                let { className: T, id: E, albumId: B, streamProgress: S, durationMs: I, playContextParams: w, withTimeLeftText: P = !0, isFinishedLabelHidden: j } = e,
                    k = (0, p.e)(),
                    { sonataState: L, album: R } = (0, h.g)(),
                    D = Math.floor(I / 1e3),
                    [O, M] = (0, o.useState)(!1),
                    F = (0, b.$)(),
                    { isPlaying: U, isCurrent: z } = (0, m.D)({ playContextParams: w, entityId: B ? ''.concat(E, ':').concat(B) : E });
                ((0, o.useEffect)(() => {
                    if (!z) return void M(!1);
                    let e =
                        null == k
                            ? void 0
                            : k.state.playerState.status.onChange(() => {
                                  (null == k ? void 0 : k.state.playerState.status.value) === _.MT.BUFFERING && M(!0);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [k, S, z, U]),
                    (0, o.useEffect)(() => {
                        var e;
                        (null == R || null == (e = R.meta) ? void 0 : e.listeningFinished)
                            ? (S.updateEndPositionSec(0), S.updateEverFinished(!0))
                            : (null == R ? void 0 : R.allTracksUnfinished) && S.updateEverFinished(!1);
                    }, [S, null == R ? void 0 : R.allTracksUnfinished, null == R || null == (t = R.meta) ? void 0 : t.listeningFinished]),
                    (0, o.useEffect)(() => {
                        var e, t;
                        (z &&
                            (null == L || null == (e = L.entityMeta) ? void 0 : e.streamProgress) &&
                            S &&
                            L.entityMeta.streamProgress.hasEverFinished !== S.hasEverFinished &&
                            S.updateEverFinished(!!L.entityMeta.streamProgress.hasEverFinished),
                            D - ((null == S ? void 0 : S.endPositionSec) || 0) < 1 &&
                                ((null == L || null == (t = L.entityMeta) ? void 0 : t.streamProgress) &&
                                    z &&
                                    (L.entityMeta.streamProgress.updateEverFinished(!0), L.entityMeta.streamProgress.updateEndPositionSec(0)),
                                null == S || S.updateEverFinished(!0)));
                    }, [
                        z,
                        null == L || null == (a = L.entityMeta) ? void 0 : a.streamProgress,
                        null == L || null == (x = L.entityMeta) || null == (r = x.streamProgress) ? void 0 : r.hasEverFinished,
                        S,
                        S.hasEverFinished,
                        S.endPositionSec,
                        D,
                    ]),
                    (0, o.useEffect)(() => {
                        if (!z) return;
                        let e =
                            null == k
                                ? void 0
                                : k.state.playerState.progress.onChange(() => {
                                      var e;
                                      let t = k.state.playerState.progress.value,
                                          a = null == L || null == (e = L.entityMeta) ? void 0 : e.streamProgress;
                                      (0 !== t.position && O && S.updateEndPositionSec(t.position),
                                          z &&
                                              parseInt(''.concat(null == a ? void 0 : a.endPositionSec), 10) !== parseInt(''.concat(t.position), 10) &&
                                              (null == a || a.updateEndPositionSec(t.position)));
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [k, S, z, U, O, E, null == L ? void 0 : L.entityMeta]));
                let W = (z && (null == L || null == (A = L.entityMeta) || null == (g = A.streamProgress) ? void 0 : g.endPositionSec)) || S.endPositionSec,
                    K = (0, v.m)(null != W ? W : 0, D),
                    V = (0, o.useMemo)(() => {
                        var e, t, a;
                        if (
                            ((z && (null == L || null == (t = L.entityMeta) || null == (e = t.streamProgress) ? void 0 : e.hasEverFinished)) ||
                                (null == S ? void 0 : S.hasEverFinished) ||
                                (null == R || null == (a = R.meta) ? void 0 : a.listeningFinished)) &&
                            !j
                        )
                            return (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(u.HL, {
                                        lineClamp: 1,
                                        variant: 'div',
                                        className: (0, n.$)(f().text, { [f().text_withoutTimeLeft]: !P }),
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_TEXT,
                                        children: (0, i.jsx)(s.A, { id: 'time.finished' }),
                                    }),
                                    (0, i.jsx)(c.I, {
                                        size: 'xxs',
                                        variant: 'check',
                                        className: f().checkIcon,
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_ICON,
                                    }),
                                ],
                            });
                        if (!W || 0 === W) return;
                        let r = D - W,
                            o = F(r);
                        return (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(u.HL, {
                                    lineClamp: 1,
                                    variant: 'div',
                                    className: (0, n.$)(f().text, { [f().text_withoutTimeLeft]: !P }),
                                    'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_TEXT,
                                    children: o,
                                }),
                                r > 1 || j
                                    ? (0, i.jsx)(d.q, {
                                          'aria-valuetext': K,
                                          'aria-busy': z && U,
                                          value: W,
                                          max: D,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_PROGRESS,
                                      })
                                    : (0, i.jsx)(c.I, {
                                          size: 'xxs',
                                          variant: 'check',
                                          className: f().checkIcon,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_ICON,
                                      }),
                            ],
                        });
                    }, [
                        D,
                        null == S ? void 0 : S.hasEverFinished,
                        P,
                        F,
                        z,
                        U,
                        null == L || null == (C = L.entityMeta) || null == (N = C.streamProgress) ? void 0 : N.hasEverFinished,
                        null == R || null == (y = R.meta) ? void 0 : y.listeningFinished,
                        j,
                        W,
                        K,
                    ]);
                return (0, i.jsx)('div', { className: (0, n.$)(f().root, T), 'data-test-id': l.OA.track.LISTENING_PROGRESS, children: V });
            });
        },
        66294: (e) => {
            e.exports = {
                collapseButton: 'NavbarDesktop_collapseButton__XQh9d',
                root: 'NavbarDesktop_root__scYzp',
                logoWrapper: 'NavbarDesktop_logoWrapper__89ce6',
                navigation: 'NavbarDesktop_navigation__dLUGW',
                navigation_new: 'NavbarDesktop_navigation_new__0j8W5',
                navigation_gapFill: 'NavbarDesktop_navigation_gapFill__SsWxA',
                navigationGroup: 'NavbarDesktop_navigationGroup__eexLF',
                logoLink: 'NavbarDesktop_logoLink__KR0Dk',
                logo: 'NavbarDesktop_logo__Z4jGx',
                collapseButtonTooltip_hidden: 'NavbarDesktop_collapseButtonTooltip_hidden__tFoZZ',
                subTitle: 'NavbarDesktop_subTitle__Fqvr4',
                subTitle_withCursorPointer: 'NavbarDesktop_subTitle_withCursorPointer__VYJOh',
                title: 'NavbarDesktop_title__OrnHN',
                title_animate: 'NavbarDesktop_title_animate__XLxaQ',
                animation_show: 'NavbarDesktop_animation_show__pRFj9',
                title_collapsed: 'NavbarDesktop_title_collapsed__IH9Bc',
                animation_hide: 'NavbarDesktop_animation_hide__8VxPs',
                pinsList: 'NavbarDesktop_pinsList___jXIM',
                scrollableContainer: 'NavbarDesktop_scrollableContainer__HLc9D',
                scrollableContent: 'NavbarDesktop_scrollableContent__OyU4P',
                disabledNavigationItem: 'NavbarDesktop_disabledNavigationItem__Qp_hs',
                bestRecommendationsModal: 'NavbarDesktop_bestRecommendationsModal__l7GD2',
                bestRecommendationsModalHeader: 'NavbarDesktop_bestRecommendationsModalHeader__VSi5Y',
                bestRecommendationsModalContent: 'NavbarDesktop_bestRecommendationsModalContent__WhwfK',
                bestRecommendationsModalLogo: 'NavbarDesktop_bestRecommendationsModalLogo__QnXgm',
                bestRecommendationsModalText: 'NavbarDesktop_bestRecommendationsModalText__05Z3M',
            };
        },
        68039: (e, t, a) => {
            'use strict';
            a.d(t, { u: () => _ });
            var i = a(88800),
                n = a(65724),
                r = a(50987),
                o = a(29993),
                s = a(96817),
                l = a(52300),
                d = a(17392),
                c = a(37013),
                u = a.n(c);
            let _ = (e) => {
                let { isDisabled: t, shuffle: a, className: c, size: _ = 'xxxs', variant: m = 'default', iconSize: p = 'xs', color: h, onClick: v } = e,
                    { formatMessage: b } = (0, r.A)(),
                    x = (0, o.c)((e) => {
                        (null == v || v(), e.stopPropagation());
                    });
                return (0, i.jsx)(s.$, {
                    className: c,
                    radius: 'round',
                    size: _,
                    variant: m,
                    color: h,
                    withRipple: !1,
                    disabled: t,
                    'aria-label': b({ id: 'player-actions.shuffle' }),
                    'aria-pressed': !t && a,
                    'aria-hidden': t,
                    icon: (0, i.jsx)(l.I, {
                        variant: 'shuffle',
                        size: p,
                        className: (0, n.$)(u().shuffleIcon, { [u().shuffleIcon_disabled]: t, [u().shuffleIcon_on]: !t && a, [u().shuffleIcon_off]: !t && !a }),
                    }),
                    onClick: x,
                    'data-test-id': !a || t ? d.Kq.sonata.SHUFFLE_BUTTON : d.Kq.sonata.SHUFFLE_BUTTON_ON,
                });
            };
        },
        69547: (e) => {
            e.exports = {
                root: 'PlayerBarMobile_root__cdKy_',
                progressBar: 'PlayerBarMobile_progressBar___DmH8',
                info: 'PlayerBarMobile_info__WmdhZ',
                infoCard: 'PlayerBarMobile_infoCard__DCATu',
                coverContainer: 'PlayerBarMobile_coverContainer__a3JDF',
                cover: 'PlayerBarMobile_cover__pnJd1',
                description: 'PlayerBarMobile_description__IxQ9L',
                artists: 'PlayerBarMobile_artists__XVSBV',
                artistLink: 'PlayerBarMobile_artistLink__pieMq',
                infoButtons: 'PlayerBarMobile_infoButtons__JXxfv',
                sliderChangeTimeCode: 'PlayerBarMobile_sliderChangeTimeCode___2Vpu',
                backgroundProgress: 'PlayerBarMobile_backgroundProgress__jevhK',
                shimmerCover: 'PlayerBarMobile_shimmerCover__q1eXc',
                shimmerMeta: 'PlayerBarMobile_shimmerMeta__4vDEK',
                shimmerMetaTitle: 'PlayerBarMobile_shimmerMetaTitle__TsIb2',
                shimmerMetaDescription: 'PlayerBarMobile_shimmerMetaDescription__pIeAr',
            };
        },
        69704: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => n, W: () => r });
            var i = a(53548);
            let n = (0, i.createContext)({ theme: null, setTheme: () => {} }),
                r = () => (0, i.useContext)(n);
        },
        71774: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => i });
            var i = (function (e) {
                return ((e.BRANDED = 'branded'), (e.DEFAULT = 'default'), (e.DUCK = 'duck'), (e.CAR = 'car'), e);
            })({});
        },
        72997: (e) => {
            e.exports = { root: 'Navbar_root__chF4R', root_collapsed: 'Navbar_root_collapsed__pozJX' };
        },
        73856: (e) => {
            e.exports = {
                root: 'BarBelow_root__KFexT',
                root_hidden: 'BarBelow_root_hidden__eTKvU',
                root_show: 'BarBelow_root_show__yIQBX',
                show: 'BarBelow_show__5GQBP',
                root_hide: 'BarBelow_root_hide__d1a_5',
                hide: 'BarBelow_hide__a0dwD',
                image: 'BarBelow_image__GfExj',
                content: 'BarBelow_content__GWWbR',
                title: 'BarBelow_title__hBNPY',
                text: 'BarBelow_text__tU_Rm',
                buttons: 'BarBelow_buttons__XGwDQ',
                button: 'BarBelow_button__4l6dO',
                advDisclaimer: 'BarBelow_advDisclaimer__ZbpQU',
                advDisclaimerTrigger: 'BarBelow_advDisclaimerTrigger___O0bh',
                advDisclaimerContent: 'BarBelow_advDisclaimerContent__lKKit',
                advDisclaimerInner: 'BarBelow_advDisclaimerInner__1CyNr',
                advDisclaimerText: 'BarBelow_advDisclaimerText__wJgZZ',
                root_productWithoutRecommendation: 'BarBelow_root_productWithoutRecommendation__aOkOm',
                collectionLink: 'BarBelow_collectionLink__qXt9B',
            };
        },
        74973: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => r });
            var i = a(53548),
                n = a(78101);
            let r = () => (0, i.useContext)(n.G);
        },
        75641: (e) => {
            e.exports = { root: 'BuySubscriptionModal_root__5LvlX', content: 'BuySubscriptionModal_content__v06Ju', header: 'BuySubscriptionModal_header__ho5hr' };
        },
        77356: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var i = (function (e) {
                return ((e.ARTIST_DONATION_BUTTON = 'artist_donation_button'), (e.TRAILER_BUTTON = 'trailer_button'), (e.CONCERTS_TAB = 'concerts_tab'), e);
            })({});
        },
        77455: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => _ });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                o = a(50987),
                s = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(64247);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, o.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), isPinned: !e.isPinned };
                    p(!0);
                    let o = await e.togglePin();
                    (p(!1),
                        o
                            ? a((0, i.jsx)(u.l, { artist: r }), { containerId: s.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR }));
                }, [e, t.isAuthorized, m, _, a]);
            };
        },
        78101: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            let i = (0, a(53548).createContext)({ data: null, isEnabled: !1 });
        },
        78275: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => l });
            var i,
                n = a(53548),
                r = {
                    810: (e) => {
                        e.exports = i || (i = a.t(n, 2));
                    },
                },
                o = {},
                s = {};
            ((() => {
                (Object.defineProperty(s, '__esModule', { value: !0 }), (s.useToggle = void 0));
                let e = (function e(t) {
                    var a = o[t];
                    if (void 0 !== a) return a.exports;
                    var i = (o[t] = { exports: {} });
                    return (r[t](i, i.exports, e), i.exports);
                })(810);
                s.useToggle = (t) => {
                    let [a, i] = (0, e.useState)(t);
                    (0, e.useEffect)(() => {
                        i(t);
                    }, [t]);
                    let n = (0, e.useCallback)(() => {
                            i((e) => !e);
                        }, []),
                        r = (0, e.useCallback)(() => {
                            i(!0);
                        }, []),
                        o = (0, e.useCallback)(() => {
                            i(!1);
                        }, []);
                    return { state: a, toggle: n, setState: i, toggleTrue: r, toggleFalse: o };
                };
            })(),
                s.__esModule);
            var l = s.useToggle;
        },
        78999: (e) => {
            e.exports = {
                root: 'AdContainer_root__ti4rk',
                container: 'AdContainer_container__DLRij',
                title: 'AdContainer_title__AsPky',
                subtitle: 'AdContainer_subtitle__LIOif',
                info: 'AdContainer_info__EKKWS',
                favicon: 'AdContainer_favicon__ry_3I',
                buttonContainer: 'AdContainer_buttonContainer__SvDt3',
                button: 'AdContainer_button__nQcMg',
                linkButton: 'AdContainer_linkButton__rabLN',
            };
        },
        79272: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => c });
            var i = a(58390),
                n = a(28166),
                r = a(29993),
                o = a(79070),
                s = a(88626),
                l = a(67174);
            let d = /[^\w\-./:?=&[\]%]/gi,
                c = (e) => {
                    let { browserInfo: t, login: a } = e,
                        c = (0, i.useSearchParams)(),
                        u = (0, o.L)(() => {
                            var e;
                            let a = parseFloat(null != (e = null == t ? void 0 : t.version) ? e : '');
                            return (null == t ? void 0 : t.OSFamily) === s.j.IOS
                                ? a >= 16
                                : (null == t ? void 0 : t.OSFamily) === s.j.ANDROID
                                  ? a >= 7
                                  : null == t
                                    ? void 0
                                    : t.inAppBrowser;
                        });
                    return (0, r.c)((e) =>
                        u && e
                            ? ((e, t, a) => {
                                  let i = e.get('deeplink_url'),
                                      r = e.get('channel'),
                                      o = e.get('tags'),
                                      s = { campaign: 'yamusicweb', channel: null != r ? r : 'musicmain', deep_link_value: t, af_dp: t };
                                  if ((a && (s.login = a), i)) {
                                      let e = ''.concat(n.ov).concat(i);
                                      ((s.deep_link_value = e), (s.af_dp = e), (s.deeplink_url = i));
                                  }
                                  o && (s.pid = o);
                                  let c = Object.keys(s).reduce((e, t) => {
                                          let a = s[t];
                                          if (void 0 !== a) {
                                              let i = ((e) => ('string' == typeof e ? e.replace(d, '') : ''))(a);
                                              i && (e[t] = i);
                                          }
                                          return e;
                                      }, {}),
                                      { href: u } = (0, l.u)('/', { query: c, options: { host: 'https://music.onelink.me/VkDa' } });
                                  return u;
                              })(c, e, a)
                            : ((e) => {
                                  if (e === s.j.IOS) {
                                      let { href: e } = (0, l.u)('/ru/app/andeks.muzyka/id520797969', {
                                          query: { mt: 8, uo: 4, at: '1000lqjf', ct: 'music' },
                                          options: { host: 'https://itunes.apple.com' },
                                      });
                                      return e;
                                  }
                                  if (e === s.j.ANDROID) {
                                      let { href: e } = (0, l.u)('/store/apps/details', {
                                          query: { id: 'ru.yandex.music' },
                                          options: { host: 'https://play.google.com' },
                                      });
                                      return e;
                                  }
                                  let { href: t } = (0, l.u)('/apps', { options: { host: 'https://music.yandex.ru' } });
                                  return t;
                              })(null == t ? void 0 : t.OSFamily),
                    );
                };
        },
        79275: (e) => {
            e.exports = {
                root: 'NavbarDesktopAnimatedBar_root__tTyvO',
                bar: 'NavbarDesktopAnimatedBar_bar__Wge_o',
                bar_enter: 'NavbarDesktopAnimatedBar_bar_enter__pUWOV',
                bar_enter_active: 'NavbarDesktopAnimatedBar_bar_enter_active__cYAzl',
                animation_show: 'NavbarDesktopAnimatedBar_animation_show__oAMq1',
                animation_scale: 'NavbarDesktopAnimatedBar_animation_scale__iOhup',
                bar_exit: 'NavbarDesktopAnimatedBar_bar_exit__Wq1AL',
                bar_exit_active: 'NavbarDesktopAnimatedBar_bar_exit_active__EZFDU',
                animation_hide: 'NavbarDesktopAnimatedBar_animation_hide__Eiu1e',
                animation_unscale: 'NavbarDesktopAnimatedBar_animation_unscale__gyZb6',
                button: 'NavbarDesktopAnimatedBar_button__T7n21',
                button_enter: 'NavbarDesktopAnimatedBar_button_enter__6v5a5',
                button_enter_active: 'NavbarDesktopAnimatedBar_button_enter_active__jZmtw',
                button_exit: 'NavbarDesktopAnimatedBar_button_exit__j8qXO',
                button_exit_active: 'NavbarDesktopAnimatedBar_button_exit_active__D5JJp',
            };
        },
        80527: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => o, E9: () => d, KZ: () => l, LB: () => s, RA: () => n, kz: () => r, r_: () => c, w_: () => i });
            let i = { pp: 'g', ps: 'clni', p2: 'jjwl', puid1: '', puid2: '', puid3: '' },
                n = { pp: 'g', ps: 'clni', p2: 'jjzh', puid1: '', puid2: '', puid3: '' },
                r = { p1: 'dkreo', p2: 'jozm', puid1: '', puid2: '', puid3: '' },
                o = { p1: 'dlnfl', p2: 'jpzb', puid1: '', puid2: '', puid3: '' },
                s = 'adfox_173998931315812570',
                l = 'adfox_174043316511852570',
                d = 'adfox_176504636866914259',
                c = 'adfox_176053846725924259';
        },
        81132: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                explicitMark: 'AudiobookMeta_explicitMark__1rN7x',
                metaContainer: 'AudiobookMeta_metaContainer__F7d9X',
                metaContainer_oneLine: 'AudiobookMeta_metaContainer_oneLine__D9CQh',
                titleContainer: 'AudiobookMeta_titleContainer__GIY6Q',
                artists: 'AudiobookMeta_artists__ScMoq',
                progress: 'AudiobookMeta_progress__i3_kS',
                progress_disabled: 'AudiobookMeta_progress_disabled__D_7E9',
                progress_withPreviousInfo: 'AudiobookMeta_progress_withPreviousInfo__97Hxr',
            };
        },
        82640: (e) => {
            e.exports = {
                contextMenu: 'PinItem_contextMenu__VwiFp',
                contextMenu_visible: 'PinItem_contextMenu_visible__Zgwkh',
                root: 'PinItem_root__WSoCn',
                image: 'PinItem_image__Ow56U',
                cover: 'PinItem_cover__9TcjE',
                tooltip: 'PinItem_tooltip__BGwBw',
                multivibeContainer: 'PinItem_multivibeContainer__M3tj_',
                multivibeCover: 'PinItem_multivibeCover__QykrX',
                multivibeAvatar: 'PinItem_multivibeAvatar__2WWq4',
                multivibeControl: 'PinItem_multivibeControl__uw80u',
            };
        },
        82712: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = (e) => 'object' == typeof e && null !== e && !Array.isArray(e) && 'source' in e && 'adfox' === e.source && 'type' in e && 'payload' in e;
        },
        83295: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => s });
            var i = a(87819),
                n = {
                    1964: (e) => {
                        e.exports = i;
                    },
                },
                r = {},
                o = {};
            ((() => {
                (Object.defineProperty(o, '__esModule', { value: !0 }), (o.useMergeRefs = void 0));
                var e = (function e(t) {
                    var a = r[t];
                    if (void 0 !== a) return a.exports;
                    var i = (r[t] = { exports: {} });
                    return (n[t](i, i.exports, e), i.exports);
                })(1964);
                Object.defineProperty(o, 'useMergeRefs', {
                    enumerable: !0,
                    get: function () {
                        return e.useMergeRefs;
                    },
                });
            })(),
                o.__esModule);
            var s = o.useMergeRefs;
        },
        85737: (e) => {
            e.exports = {
                timecodeGroup: 'ProgressTimecode_timecodeGroup__UcY0H',
                timecodeGroupCurrent: 'ProgressTimecode_timecodeGroupCurrent__qINpH',
                important: 'ProgressTimecode_important__t2lRe',
                timecodeTooltip: 'ProgressTimecode_timecodeTooltip__UIhuB',
            };
        },
        85925: (e) => {
            e.exports = {
                root: 'VibeSmallView_root__6IYFM',
                root_radius_xs: 'VibeSmallView_root_radius_xs__hrEG3',
                root_radius_round: 'VibeSmallView_root_radius_round__t4uAR',
                root_withShadow: 'VibeSmallView_root_withShadow__HU7NP',
            };
        },
        86535: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => n });
            var i = a(64284),
                n = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(i.U.RUP, '_').concat(i.U.MAIN, '-').concat(i.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(i.U.DISCOGRAPHY, '_').concat(i.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(i.U.ALBUMS, '_').concat(i.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(i.U.COMPILATIONS, '_').concat(i.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(i.U.ARTISTS, '_').concat(i.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(i.U.CLIPS, '_').concat(i.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(i.U.DISCOVERY, '_').concat(i.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(i.U.SEARCH, '_').concat(i.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR, '_').concat(i.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        86961: (e) => {
            e.exports = {
                root: 'SonataFullscreenControlsDesktop_root__ZCIGk',
                sonataButtons: 'SonataFullscreenControlsDesktop_sonataButtons__9y89g',
                sonataButton: 'SonataFullscreenControlsDesktop_sonataButton__69FFc',
                sonataPlayButton: 'SonataFullscreenControlsDesktop_sonataPlayButton__QXEEp',
                playPauseButtonIcon: 'SonataFullscreenControlsDesktop_playPauseButtonIcon__IkUNX',
                // for PulseSync: BEGIN yellow fullscreen play icon CSS class binding
                playPauseButtonIcon_withYellowPlayButton: 'SonataFullscreenControlsDesktop_playPauseButtonIcon_withYellowPlayButton__osz8_',
                // for PulseSync: END yellow fullscreen play icon CSS class binding
                buttonContainer: 'SonataFullscreenControlsDesktop_buttonContainer__SpXWc',
            };
        },
        87724: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                dateWithName: 'PodcastMeta_dateWithName__cKy0o',
                podcastMetaContainer: 'PodcastMeta_podcastMetaContainer__pFASj',
                podcastTitleContainer: 'PodcastMeta_podcastTitleContainer__p9Zja',
                podcastName: 'PodcastMeta_podcastName__iQeNK',
                progress: 'PodcastMeta_progress__5DqlO',
                progress_disabled: 'PodcastMeta_progress_disabled__KX04q',
                progress_withPreviousInfo: 'PodcastMeta_progress_withPreviousInfo__eOrCi',
                soonDate: 'PodcastMeta_soonDate__zGuG9',
                dateDisabled: 'PodcastMeta_dateDisabled__DxjtJ',
                dateDisliked: 'PodcastMeta_dateDisliked__95MlL',
            };
        },
        88626: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            var i = (function (e) {
                return ((e.ANDROID = 'Android'), (e.IOS = 'iOS'), (e.MACOS = 'MacOS'), (e.WINDOWS = 'Windows'), e);
            })({});
        },
        89057: (e) => {
            e.exports = {
                root: 'NavbarDesktopPlusBar_root__QgKqJ',
                logos: 'NavbarDesktopPlusBar_logos__kKKEl',
                addition: 'NavbarDesktopPlusBar_addition__vluXf',
                title: 'NavbarDesktopPlusBar_title__mMdem',
                buttons: 'NavbarDesktopPlusBar_buttons__40_1A',
            };
        },
        90109: (e, t, a) => {
            'use strict';
            a.d(t, { Q8: () => n, Y: () => r });
            var i = a(57072);
            let n = '(max-width: '.concat(i.f.xxxs - 0.02, 'px)'),
                r = '(max-width: '.concat(i.f.xs - 0.02, 'px)');
            i.f.xs;
        },
        91106: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => r });
            var i = a(53548),
                n = a(50987);
            let r = () => {
                let { formatMessage: e } = (0, n.A)();
                return (0, i.useCallback)(
                    function (t) {
                        let a = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            i = Math.floor(t / 60),
                            n = function (t) {
                                let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    i = e({ id: 'time.minutes-left' }, { minutes: t });
                                return a ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(i) : i;
                            };
                        if (t < 1) return e({ id: 'time.finished' });
                        if (t < 60)
                            return (function (t) {
                                let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    i = e({ id: 'time.seconds-left' }, { seconds: t });
                                return a ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(i) : i;
                            })(Math.floor(t), a);
                        if (i < 60) return n(i, a);
                        let r = Math.floor(i / 60),
                            o = i % 60,
                            s = (function (t) {
                                let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return a ? e({ id: 'time.hours-left' }, { hours: t }) : e({ id: 'time.hours' }, { hours: t });
                            })(r, a);
                        return o > 0 ? ''.concat(s, ' ').concat(n(o)) : s;
                    },
                    [e],
                );
            };
        },
        91129: (e) => {
            e.exports = {
                userProfileContainer: 'NavbarDesktopUserWidget_userProfileContainer__ha3Tm',
                userProfile: 'NavbarDesktopUserWidget_userProfile__vqeMC',
                userId: 'NavbarDesktopUserWidget_userId__ihL7U',
                userMeta_withAnimation: 'NavbarDesktopUserWidget_userMeta_withAnimation__rrz0Y',
                animation_show: 'NavbarDesktopUserWidget_animation_show__fadL3',
                userMeta_collapsed: 'NavbarDesktopUserWidget_userMeta_collapsed__cSARy',
                animation_hide: 'NavbarDesktopUserWidget_animation_hide__tO81o',
                unauthorizedBar: 'NavbarDesktopUserWidget_unauthorizedBar__HE5Yu',
            };
        },
        91292: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => m });
            var i = a(88800),
                n = a(53548),
                r = a(12389),
                o = a.n(r),
                s = a(29993),
                l = a(65453),
                d = a(46079),
                c = a(67174);
            let u = (e) => {
                    let [t, a] = (0, n.useState)(!1),
                        r = (0, s.c)(() => {
                            a(!0);
                        });
                    return (0, i.jsx)(o(), { prefetch: t, ...e, onMouseEnter: r });
                },
                _ = (e) => {
                    let { forwardedRef: t, href: a, component: r, ...s } = e,
                        { isPrefetchDisabled: _, isPrefetchOnHover: m } = (0, n.useContext)(d.j),
                        { href: p, target: h, rel: v } = (0, c.u)(null != a ? a : ''),
                        b = (0, n.isValidElement)(r)
                            ? r
                            : (function (e, t, a) {
                                  return e ? (t ? (0, i.jsx)(o(), { prefetch: !1 }) : a ? (0, i.jsx)(u, { href: e }) : (0, i.jsx)(o(), {})) : (0, i.jsx)('a', {});
                              })(a, _, m);
                    return (0, i.jsx)(l.N, { ref: t, component: b, href: a ? p : void 0, target: h, rel: v, ...s });
                },
                m = (0, n.forwardRef)((e, t) => (0, i.jsx)(_, { ...e, forwardedRef: t }));
        },
        91641: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => u });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                o = a(17392),
                s = a(29504),
                l = a(6259),
                // for PulseSync: BEGIN React binding for player timestamp preferences
                d = a.n(l),
                pulseSyncTimestampReact = r;
            // for PulseSync: END React binding for player timestamp preferences
            let c = (e) => {
                    let { value: t, variant: a, className: r, forwardRef: l, ...c } = e,
                        // for PulseSync: BEGIN read and subscribe to the always-show-timestamps preference
                        u = 'start' === a ? o.Kq.changeTimecode.TIMECODE_TIME_START : o.Kq.changeTimecode.TIMECODE_TIME_END,
                        [pulseSyncShowTimestamps, setPulseSyncShowTimestamps] = (0, pulseSyncTimestampReact.useState)(() =>
                            Boolean(window.ALWAYS_SHOW_PLAYER_TIMESTAMPS?.()),
                        );
                    (0, pulseSyncTimestampReact.useEffect)(() => {
                        const unsubscribe = window.musicDesktop?.pulsesync.settings.onChange?.((key, value) => {
                            if (key === 'modSettings.playerBarEnhancement.alwaysShowTimestamps') setPulseSyncShowTimestamps(Boolean(value));
                        });
                        return () => {
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, []);
                    // for PulseSync: END read and subscribe to the always-show-timestamps preference
                    return (0, i.jsx)(s.HL, {
                        ref: l,
                        tabIndex: 0,
                        className: (0, n.$)(d().root, d()['root_'.concat(a)], r),
                        variant: 'span',
                        size: 's',
                        type: 'entity',
                        weight: 'medium',
                        ...c,
                        // for PulseSync: BEGIN keep player timestamps visible when requested
                        style: pulseSyncShowTimestamps ? { ...c.style, opacity: 1 } : c.style,
                        // for PulseSync: END keep player timestamps visible when requested
                        'data-test-id': u,
                        children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: t }),
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, i.jsx)(c, { forwardRef: t, ...e }));
        },
        91959: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => n });
            var i = a(58217);
            let n = (e) => {
                let { artist: t, callback: a, shouldHistoryBack: n } = e;
                return (0, i.l)({ entity: t, callback: a, modalBehavior: void 0 === n ? void 0 : { shouldHistoryBack: n }, preventDefaultWhenSafe: !0 });
            };
        },
        92152: (e) => {
            e.exports = {
                root: 'ListeningProgress_root__Rvlcn',
                text_withoutTimeLeft: 'ListeningProgress_text_withoutTimeLeft__eAmOF',
                checkIcon: 'ListeningProgress_checkIcon___yh49',
            };
        },
        92644: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => n });
            var i = a(35412);
            let n = (e) => ({
                // for PulseSync: BEGIN ignore per-track colors when disabled in mod settings
                '--player-average-color-background': ((e) => {
                    if (!e) return;
                    let { h: t, s: a } = (0, i.g8)(e);
                    return 'hsl('.concat(t, ', ').concat(a, '%, 20%)');
                })(null == e || (window.DISABLE_PER_TRACK_COLORS?.() ?? false) ? void 0 : e.averageColor),
                // for PulseSync: END ignore per-track colors when disabled in mod settings
            });
        },
        92847: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            var i = (function (e) {
                return ((e.PLAYLIST_GRADIENT = 'branded_playlist_gradient'), (e.AXE_GRADIENT = 'branded_axe_gradient'), e);
            })({});
        },
        92867: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => d });
            var i = a(53548),
                n = a.t(i, 2),
                r = {
                    810: (e) => {
                        e.exports = n;
                    },
                },
                o = {},
                s = {};
            ((() => {
                (Object.defineProperty(s, '__esModule', { value: !0 }), (s.useIsomorphicEffect = void 0));
                let e = (function e(t) {
                    var a = o[t];
                    if (void 0 !== a) return a.exports;
                    var i = (o[t] = { exports: {} });
                    return (r[t](i, i.exports, e), i.exports);
                })(810);
                s.useIsomorphicEffect = 'undefined' != typeof document ? e.useLayoutEffect : e.useEffect;
            })(),
                s.__esModule);
            var l = s.useIsomorphicEffect;
            let d = (e) => {
                let [t, a] = (0, i.useState)(!1);
                return (
                    l(() => {
                        let t = window.matchMedia(e),
                            i = () => a(t.matches);
                        return (
                            i(),
                            t.addEventListener('change', i),
                            () => {
                                t.removeEventListener('change', i);
                            }
                        );
                    }, [e]),
                    t
                );
            };
        },
        93512: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => n });
            var i = a(51231);
            let n = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, i.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        94144: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => n, P: () => r });
            var i = a(53548);
            let n = (0, i.createContext)(null),
                r = () => (0, i.useContext)(n);
        },
        95547: (e) => {
            e.exports = { tooltip: 'NavigationOnboarding_tooltip___xZni', text: 'NavigationOnboarding_text__YW93F', button: 'NavigationOnboarding_button__Vc_Ka' };
        },
        95641: (e) => {
            e.exports = {
                root_withLongText: 'BaseNotificationPin_root_withLongText__BKqhi',
                title: 'BaseNotificationPin_title__46xmX',
                link: 'BaseNotificationPin_link__4EvPj',
                capitalizedEntity: 'BaseNotificationPin_capitalizedEntity__HePYm',
                text: 'BaseNotificationPin_text__LF3L_',
                image: 'BaseNotificationPin_image__O7ptT',
            };
        },
        95850: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => m });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                o = a(58390),
                s = a(38147),
                l = a(49518),
                d = a(65523),
                c = a(72288),
                u = a(8655),
                _ = a(69704);
            let m = (0, n.PA)((e) => {
                let { className: t, ownerId: a, containerId: n, params: m, onLoad: p, onRender: h, onNoAds: v, onError: b } = e,
                    { user: x } = (0, c.g)(),
                    f = (0, o.usePathname)(),
                    g = (0, o.useSearchParams)(),
                    { create: A, destroy: N, initialize: C } = (0, l.s)(),
                    { theme: y } = (0, _.W)(),
                    T = (0, d.U)(),
                    E = (0, r.useRef)(!0),
                    B = { ...m };
                return (
                    (B.puid1 = x.advertRole),
                    (0, r.useEffect)(() => {
                        A({
                            ownerId: a,
                            containerId: n,
                            params: B,
                            insertionCodeParams: { darkTheme: y === u.S.Dark, additionalClasses: y ? [y] : [] },
                            onClose: () => {
                                T.log('[AdvertBanner] Close');
                            },
                            onLoad: (e) => {
                                if ((T.log('[AdvertBanner] Load', { data: e }), void 0 === e)) {
                                    null == p || p(s.h.EMPTY);
                                    return;
                                }
                                if ((null == e ? void 0 : e.bundleName) === 'banner.direct') {
                                    null == p || p(s.h.DIRECT);
                                    return;
                                }
                                null == p || p(s.h.CREATIVE);
                            },
                            onRender: () => {
                                (T.log('[AdvertBanner] Render'), null == h || h());
                            },
                            onStub: () => {
                                (T.log('[AdvertBanner] Stub'), null == v || v());
                            },
                            onError: (e) => {
                                (T.log('[AdvertBanner] Error', { error: e }), null == b || b());
                            },
                        });
                    }, []),
                    (0, r.useEffect)(() => {
                        if (E.current) {
                            E.current = !1;
                            return;
                        }
                        (T.log('[AdvertBanner] Destroy'), N(n), T.log('[AdvertBanner] Initialize'), C(n));
                    }, [f, g, n, N, C, T]),
                    (0, i.jsx)('div', { id: n, className: t, tabIndex: -1, 'aria-hidden': !0 })
                );
            });
        },
        96856: (e) => {
            e.exports = {
                root: 'UnstableMusicScreen_root__YblW2',
                content: 'UnstableMusicScreen_content__VnJFc',
                content_shrink: 'UnstableMusicScreen_content_shrink__0bG5x',
                navigation: 'UnstableMusicScreen_navigation___dOLr',
                navigation_desktop: 'UnstableMusicScreen_navigation_desktop__mM97H',
                image: 'UnstableMusicScreen_image__85q4P',
                message: 'UnstableMusicScreen_message__Z0HNs',
                title: 'UnstableMusicScreen_title__EdP6Y',
                text: 'UnstableMusicScreen_text__Bc7HH',
                button: 'UnstableMusicScreen_button__UQBy2',
                buttonText: 'UnstableMusicScreen_buttonText__kM_WM',
            };
        },
        97361: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => r });
            var i = a(50987),
                n = a(29831);
            let r = (e) => {
                let { formatMessage: t } = (0, i.A)();
                return (0, n.j)(e, t);
            };
        },
        97572: (e) => {
            e.exports = { root: 'NavbarMobile_root__NhKBQ', user: 'NavbarMobile_user__vTEb2', disabledNavigationItem: 'NavbarMobile_disabledNavigationItem__PA3EE' };
        },
        98675: (e) => {
            e.exports = { root: 'TicketImage_root__vTgWd' };
        },
        99279: (e, t, a) => {
            'use strict';
            a.d(t, { SomethingWentWrong: () => I });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                o = a(53548),
                s = a(74648);
            a(30282);
            var l = a(7356),
                d = a(15816),
                c = a(94159),
                u = a(65338),
                _ = a(96817),
                m = a(52300),
                p = a(29504),
                h = a(44230),
                v = a(4370),
                b = a(72288),
                x = a(97956),
                f = a(56248),
                g = a(90688),
                A = a(78940);
            let N = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var C = a(96856),
                y = a.n(C);
            let T = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                    { slam: o } = (0, b.g)(),
                    { contentRef: l } = (0, h.g)(),
                    d = (0, A.Z)(v.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(y().root, t),
                    children: [
                        a &&
                            (0, i.jsx)(f.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(y().navigation, { [y().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: r,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, n.$)(y().content, { [y().content_shrink]: !a }),
                            children: [
                                (0, i.jsx)(g._V, { className: y().image, src: N.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: y().message,
                                    children: [
                                        (0, i.jsx)(p.DZ, {
                                            className: y().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(p.HL, {
                                            className: y().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, i.jsx)(_.$, {
                                        className: y().button,
                                        onClick: d,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(p.HL, {
                                            className: y().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(s.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = a(9184),
                B = a.n(E);
            let S = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                        u = (0, o.useContext)(b.P),
                        { contentRef: g } = (0, h.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(x.z.WebNextUnstableMusicScreen, 'on');
                    (0, d.u)();
                    let N = (0, c.I)(),
                        C = (0, o.useCallback)(() => {
                            (N({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = v.Z.main.href));
                        }, [N]);
                    return A
                        ? (0, i.jsx)(T, { className: t, withBackwardControl: a, onBack: r })
                        : (0, i.jsxs)('div', {
                              className: (0, n.$)(B().root, t),
                              children: [
                                  a &&
                                      (0, i.jsx)(f.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(B().navigation, { [B().navigation_desktop]: !g }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, n.$)(B().content, { [B().content_shrink]: !a }),
                                      children: [
                                          (0, i.jsx)(m.I, { className: B().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(p.DZ, {
                                              className: (0, n.$)(B().title, B().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(s.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(p.HL, {
                                              className: (0, n.$)(B().text, B().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(s.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(_.$, {
                                              onClick: C,
                                              className: B().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(p.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(s.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                I = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(S, { ...e }),
                    });
            I.displayName = 'SomethingWentWrong';
        },
    },
]);

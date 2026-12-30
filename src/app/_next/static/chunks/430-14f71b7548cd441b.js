(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [430],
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

        108: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => r });
            var i = a(50987),
                n = a(64485);
            let r = (e, t) => {
                let { formatMessage: a } = (0, i.A)();
                if (e)
                    switch (t) {
                        case n._.AUDIOBOOK:
                            return a({ id: 'non-music.shelf-unsubscribe' });
                        case n._.FAIRY_TALE:
                            return a({ id: 'interface-actions.do-not-like' });
                        default:
                            return a({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case n._.AUDIOBOOK:
                        return a({ id: 'non-music.shelf-subscribe' });
                    case n._.FAIRY_TALE:
                        return a({ id: 'interface-actions.like' });
                    default:
                        return a({ id: 'interface-actions.subscribe' });
                }
            };
        },
        416: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => g });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(17392),
                l = a(41476),
                d = a(18755),
                c = a(88542),
                u = a(65840),
                _ = a(31006),
                m = a(24767),
                p = a(86462),
                h = a(78940),
                v = a(72288),
                b = a(63826),
                x = a.n(b);
            let g = (0, r.PA)((e) => {
                var t, a, r, b;
                let { anchorId: g, screenId: f, button: N, buttonSize: A, buttonClassName: C, textClassName: T, feedbackToken: y, hide: S } = e,
                    { communication: E } = (0, v.g)(),
                    [w] = (0, c.d)(),
                    { openPaymentWidgetModal: B } = (0, p.D)({
                        storeName: 'music',
                        communicationId: null != (b = null == (t = N.action) ? void 0 : t.communicationId) ? b : '',
                        offerElement: { element: w, intersectionPropertyId: 'barbellow' },
                        isEnabled: !!(null == (a = N.action) ? void 0 : a.communicationId),
                    }),
                    I = ((null == (r = N.action) ? void 0 : r.type) === l.T.LINK && N.action.value) || '',
                    k = (0, h.Z)(I),
                    j = (0, d.c)((e) => {
                        if (N.action)
                            switch ((g && f && N.action.id && E.action(g, f, N.action.id, y), N.action.type)) {
                                case l.T.PAYWALL:
                                    (B(), null == S || S());
                                    return;
                                case l.T.LINK:
                                    N.action.value && (k(e), null == S || S());
                                    return;
                                case l.T.CLOSE:
                                    null == S || S();
                                    return;
                            }
                    }),
                    P = (0, s.useMemo)(() => {
                        if (N.textColor) return { color: N.textColor };
                    }, [N.textColor]),
                    R = (0, u.L)(() => {
                        var e;
                        switch (null == (e = N.action) ? void 0 : e.type) {
                            case l.T.LINK:
                                return o.OA.communicationButton.COMMUNICATION_BUTTON_LINK;
                            case l.T.CLOSE:
                                return o.OA.communicationButton.COMMUNICATION_BUTTON_CLOSE;
                            default:
                                return o.OA.communicationButton.COMMUNICATION_BUTTON_PAYWALL;
                        }
                    });
                return (0, i.jsx)(_.t, {
                    className: (0, n.$)(x().root, x()['root_'.concat(N.color)], C),
                    role: I ? 'link' : 'button',
                    color: N.color ? N.color : void 0,
                    radius: 'xxxl',
                    onClick: j,
                    size: A,
                    'data-test-id': R,
                    children: (0, i.jsx)(m.t, { className: (0, n.$)(x().text, T), variant: 'div', type: 'text', size: 'm', style: P, children: N.text }),
                });
            });
        },
        631: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e, t, a) => {
                var i, n, r;
                let s = null != (r = null == (n = document.getElementById(t)) || null == (i = n.querySelector('iframe')) ? void 0 : i.contentWindow) ? r : null;
                return null !== s && e.source === s && ('null' === window.location.origin || e.origin === window.location.origin) && a(e.data);
            };
        },
        3030: (e) => {
            e.exports = {
                root: 'NavbarDesktopAnimatedDownloadBarMinimized_root__nEPqZ',
                icon: 'NavbarDesktopAnimatedDownloadBarMinimized_icon__Y2hec',
                button: 'NavbarDesktopAnimatedDownloadBarMinimized_button__hesBw',
            };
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
        4685: (e, t, a) => {
            'use strict';
            (a.d(t, { R: () => o }), a(30282));
            var i = a(12149),
                n = a(44702),
                r = a(55956);
            let s = { WINDOWS: '95673843', MACOS: '95673848', LINUX: '98548790', WEB: '95673834', QA: '114341839' },
                o = (e) => {
                    if ('qa' === e) return s.QA;
                    switch ((0, n.$)((0, i.u)())) {
                        case r.V.WINDOWS:
                            return s.WINDOWS;
                        case r.V.MACOS:
                            return s.MACOS;
                        case r.V.LINUX:
                            return s.LINUX;
                    }
                    return s.WEB;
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
        5048: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => r });
            var i = a(64485),
                n = a(15077);
            let r = (e) => {
                switch (e) {
                    case i._.PODCAST:
                        return n.c.PODCAST;
                    case i._.AUDIOBOOK:
                        return n.c.AUDIOBOOK;
                    case i._.FAIRY_TALE:
                        return n.c.FAIRY_TALE;
                    default:
                        return n.c.ALBUM;
                }
            };
        },
        5866: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => g });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                s = a(50987),
                o = a(17392),
                l = a(18755),
                d = a(65840),
                c = a(41994),
                u = a(91467),
                _ = a(54965),
                m = a(97361),
                p = a(9630),
                h = a(72288),
                v = a(20674),
                b = a.n(v),
                x = a(91641);
            let g = (e) => {
                var t, a, v, g;
                let {
                        className: f,
                        sliderClassName: N,
                        disabled: A,
                        isFullscreen: C,
                        isMobile: T,
                        showThumbVariant: y,
                        withTimecode: S = !0,
                        sonataPlaybackId: E,
                        customDuration: w,
                        canMoveForward: B,
                    } = e,
                    I = (0, p.e)(),
                    k = (C || !T) && S,
                    j = (0, r.useRef)(!1),
                    { sonataState: P } = (0, h.g)(),
                    [R, O] = (0, r.useState)(null != (v = P.position) ? v : 0),
                    [L, M] = (0, r.useState)(null != (g = P.duration) ? g : 0),
                    [D, U] = (0, r.useState)(0),
                    { formatMessage: z } = (0, s.A)(),
                    { advert: W } = (0, h.g)(),
                    F = (0, u.r)(),
                    K = R && L ? (100 * Math.min(R, L)) / L : 0,
                    V = null == I ? void 0 : I.getState(E),
                    G = (0, m.P)(R),
                    H = (0, _.E)(Math.round(R), Math.round(L)),
                    Y = (0, m.P)(L),
                    q = w && R > w,
                    $ = (0, l.c)((e, t) => {
                        W.isAdvertShown || ((j.current = !t), t ? null == I || I.setProgress(e, E) : O(e));
                    }),
                    Z = (0, l.c)((e) => {
                        C && e.stopPropagation();
                    });
                (0, r.useEffect)(() => {
                    q && (B ? null == I || I.moveForward(E) : (null == I || I.moveBackward(E), null == I || I.pause(E)));
                }, [B, q, I, E]);
                let X = (0, r.useCallback)(
                    (e) => {
                        e &&
                            (e.duration === 1 / 0
                                ? (M(0), O(0), U(0))
                                : (M(w && !W.isAdvertShown ? w : e.duration), O((t) => (j.current ? t : e.position)), U(e.loaded)));
                    },
                    [w, W.isAdvertShown],
                );
                (0, r.useEffect)(() => {
                    var e, t;
                    let a = null == F || null == (e = F.audioAdvertPlayback) ? void 0 : e.state.playerState.progress.onChange(X),
                        i = null == V || null == (t = V.playerState) ? void 0 : t.progress.onChange(X);
                    return () => {
                        (null == i || i(), null == a || a());
                    };
                }, [
                    null == F || null == (t = F.audioAdvertPlayback) ? void 0 : t.state.playerState.progress,
                    X,
                    null == V || null == (a = V.playerState) ? void 0 : a.progress,
                ]);
                let Q = (0, d.L)(() => {
                    if (0 !== L) return w && w <= L ? Math.round(w) : Math.round(L);
                });
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(b().root, { [b().root_fullscreen]: C, [b().root_mobile]: T, [b().root_withTimecode]: S }, f),
                    style: { '--track-progress': ''.concat(K, '%') },
                    'data-test-id': o.Kq.changeTimecode.TIMECODE_WRAPPER,
                    children: [
                        k && (0, i.jsx)(x.d, { role: 'text', 'aria-label': G, value: H, variant: 'start', className: b().timecode }),
                        (0, i.jsx)(c.A, {
                            'aria-valuetext': G,
                            className: (0, n.$)(b().slider, { [b()['slider_thumbSize_'.concat(T ? 'xs' : 'm')]]: !0 }, N),
                            disabled: A,
                            thumbSize: T ? 'xs' : 's',
                            trackSize: T ? 'xs' : 's',
                            value: Math.round(R),
                            mode: 'deferred',
                            secondaryValue: Math.round(D),
                            maxValue: Q,
                            onChange: $,
                            onTouchMove: Z,
                            'aria-label': z({ id: 'player-actions.timecode-control' }),
                            showThumbVariant: y,
                            'data-test-id': o.Kq.changeTimecode.TIMECODE_SLIDER,
                        }),
                        k && (0, i.jsx)(x.d, { role: 'text', 'aria-label': Y, value: (0, _.E)(Math.round(L), Math.round(L)), variant: 'end', className: b().timecode }),
                    ],
                });
            };
        },
        6259: (e) => {
            e.exports = { root: 'Timecode_root__TLT75', root_start: 'Timecode_root_start__pHG5N', root_end: 'Timecode_root_end__LLQsh' };
        },
        6322: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => s });
            var i = a(88800),
                n = a(15077),
                r = a(33719);
            let s = (e) => {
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
        12149: (e, t, a) => {
            'use strict';
            function i() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.platform;
            }
            a.d(t, { u: () => i });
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
        13946: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => F });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(65840),
                l = a(24792),
                d = a(24548),
                c = a(18755),
                u = a(72288),
                _ = a(35994);
            let m = (e, t) => {
                let { withLink: a, separator: i } = t,
                    n = a && !e.various ? (0, _.R)(e.id) : null;
                return { artist: e, name: e.name, separator: i, link: n };
            };
            var p = a(21010),
                h = a.n(p),
                v = a(17392),
                b = a(24767),
                x = a(91292),
                g = a(50987),
                f = a(80822),
                N = a(7600),
                A = a(78940),
                C = a(55693),
                T = a(58217);
            let y = (0, r.PA)((e) => {
                    let { item: t, linkClassName: a, captionClassName: n, captionSize: r = 'm', allArtistsTitle: s, withCustomTooltip: o, hoverSettings: d } = e,
                        {
                            name: _,
                            link: m,
                            title: p,
                            ariaLabel: h,
                            tooltipText: y,
                            isTooltipEnabled: S,
                            handleNavigate: E,
                        } = ((e) => {
                            var t, a;
                            let { item: i, allArtistsTitle: n, withCustomTooltip: r } = e,
                                { formatMessage: s } = (0, g.A)(),
                                o = ((e, t) => {
                                    let { item: a, allArtistsTitle: i, withCustomTooltip: n } = e,
                                        r = i || a.name;
                                    return {
                                        ...a,
                                        title: n ? void 0 : r,
                                        ariaLabel: a.link ? t({ id: 'entity-names.artist-name' }, { artistName: a.name }) : void 0,
                                        tooltipText: r,
                                        isTooltipEnabled: !i && n,
                                    };
                                })({ item: i, allArtistsTitle: n, withCustomTooltip: r }, s),
                                {
                                    track: l,
                                    settings: { isMobile: d },
                                } = (0, u.g)(),
                                _ = (0, A.Z)(null != (a = null == (t = o.link) ? void 0 : t.href) ? a : o.artist.url),
                                { sendNavigateSearchFeedback: m } = (0, C.z)(),
                                p = (0, N.S)(),
                                h = (0, c.c)((e) => {
                                    (d && l.isOpened && l.close(), _(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: a } = e,
                                        { currentTrackInfo: i, fullscreenPlayer: n, fullscreenVideoPlayer: r } = (0, u.g)(),
                                        { modal: s } = i;
                                    return (0, T.l)({
                                        entity: t,
                                        callback: a,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), s.isOpened && (i.reset(), s.close()), n.isOpened && n.close());
                                        },
                                        onAfterHandled: () => {
                                            r.modal.isOpened && r.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: h }),
                                b = (0, c.c)((e) => {
                                    (p({ to: f.AppScreen.ArtistScreen }), null == m || m(), v(e));
                                });
                            return { ...o, handleNavigate: b };
                        })({ item: t, allArtistsTitle: s, withCustomTooltip: o });
                    return m
                        ? (0, i.jsx)(x.N, {
                              ...m,
                              'aria-label': h,
                              className: a,
                              onClick: E,
                              title: p,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, i.jsx)(l.m, {
                                  enabled: S,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: y,
                                  hoverSettings: d,
                                  children: (0, i.jsx)(b.t, { variant: 'span', type: 'entity', size: r, weight: 'medium', className: n, children: _ }),
                              }),
                          })
                        : (0, i.jsx)(l.m, {
                              enabled: S,
                              offsetOptions: 4,
                              placement: 'top',
                              text: y,
                              hoverSettings: d,
                              children: (0, i.jsx)(b.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: r,
                                  weight: 'medium',
                                  className: n,
                                  title: p,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: _,
                              }),
                          });
                }),
                S = (e) => {
                    let { group: t, linkClassName: a, captionClassName: n, captionSize: r, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: d } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, i.jsx)(y, {
                                item: t.primary,
                                linkClassName: a,
                                captionClassName: n,
                                captionSize: r,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: d,
                            }),
                            t.decomposed.map((e) =>
                                (0, i.jsxs)(
                                    s.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, i.jsx)(y, {
                                                item: e,
                                                linkClassName: a,
                                                captionClassName: n,
                                                captionSize: r,
                                                allArtistsTitle: o,
                                                withCustomTooltip: l,
                                                hoverSettings: d,
                                            }),
                                        ],
                                    },
                                    e.artist.id,
                                ),
                            ),
                        ],
                    });
                };
            var E = a(74648),
                w = a(59583);
            let B = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: a, handleOnSpoilerClick: r } = e;
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        ' ',
                        (0, i.jsx)(w.N, {
                            role: 'button',
                            href: '',
                            className: (0, n.$)(h().spoiler, a),
                            onClick: r,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, i.jsx)(E.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var I = a(61013),
                k = a(87819),
                j = a(40634),
                P = a(48468),
                R = a.n(P);
            let O = (0, r.PA)((e) => {
                    let { label: t, artists: a, forwardRef: n } = e;
                    return (0, i.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, k.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, i.jsx)('div', { ref: n, children: t }),
                            (0, i.jsx)(l.Z, { className: R().tooltipContent, children: a.map((e) => (0, i.jsx)(j.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                L = (0, s.forwardRef)((e, t) => (0, i.jsx)(O, { forwardRef: t, ...e }));
            var M = a(42551),
                D = a(70396),
                U = a.n(D);
            let z = (0, r.PA)((e) => {
                    let { label: t, artists: a } = e,
                        { formatMessage: r } = (0, g.A)();
                    return (0, i.jsx)(M.W1, {
                        isMobile: !0,
                        className: (0, n.$)(U().root, U().important),
                        label: t,
                        ariaLabel: r({ id: 'interface-actions.context-menu-artists' }),
                        children: a.map((e) => (0, i.jsx)(j.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, r.PA)((e) => {
                    let { artists: t = [], label: a, labelRef: n } = e,
                        [r, l] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: d },
                        } = (0, u.g)(),
                        _ = (0, c.c)(() => {
                            let e = n.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        m = (0, o.L)(() =>
                            (0, I.A)(() => {
                                _();
                            }, 100),
                        );
                    if (
                        ((0, s.useEffect)(
                            () => (
                                window.addEventListener('resize', m),
                                _(),
                                () => {
                                    window.removeEventListener('resize', m);
                                }
                            ),
                            [m, _],
                        ),
                        (0, s.useEffect)(() => {
                            _();
                        }, [t, _]),
                        0 !== t.length)
                    )
                        return (r || d) && (!d || 1 !== t.length) ? (d ? (0, i.jsx)(z, { artists: t, label: a }) : (0, i.jsx)(L, { artists: t, label: a })) : a;
                }),
                F = (0, r.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: a,
                            spoilerClassName: r,
                            linkClassName: _,
                            captionClassName: p,
                            captionSize: v,
                            variant: b = 'breakAll',
                            spoilerComponent: x,
                            ...g
                        } = e,
                        f = ((e) => {
                            var t, a, i;
                            let { separator: n, visibleArtistsCount: r, withLink: o, withComposer: l, artistIdWithoutLink: d, withContextMenu: _ } = e,
                                p = null != (t = e.artists) ? t : [],
                                h = null == (a = e.withAllArtistsTitle) || a,
                                v = null == (i = e.withCustomTooltip) || i,
                                b = (0, s.useRef)(null),
                                [x, g] = (0, s.useState)(!1),
                                {
                                    settings: { isMobile: f },
                                } = (0, u.g)(),
                                N = ((!f || 1 === p.length) && _) || !_,
                                A = ((e, t) => {
                                    var a, i, n;
                                    let r = null == (a = null == t ? void 0 : t.withComposer) || a,
                                        s = null == (i = null == t ? void 0 : t.withLink) || i,
                                        o = null != (n = null == t ? void 0 : t.separator) ? n : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let a = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...a];
                                            })
                                            .join(o),
                                        { visibleArtists: d, hiddenArtistsCount: c } = ((e, t) => {
                                            let { visibleArtistsCount: a, withComposer: i } = t;
                                            return {
                                                visibleArtists: (a ? e.slice(0, a) : e).filter((e) => i || !e.isComposer),
                                                hiddenArtistsCount: a && a < e.length ? e.length - a : 0,
                                            };
                                        })(e, { withComposer: r, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: d.map((e, a) =>
                                            ((e, t) => {
                                                var a;
                                                let { withLink: i, separator: n, isFirst: r } = t;
                                                return {
                                                    primary: m(e, { withLink: i, separator: r ? void 0 : n }),
                                                    decomposed: (null != (a = e.decomposed) ? a : []).map((e) => {
                                                        let t = n ? e.separator : '';
                                                        return m(e, { withLink: i, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: s && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === a }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: c,
                                    };
                                })(p, { separator: n, visibleArtistsCount: x ? void 0 : r, withComposer: l, withLink: !!N && o, artistIdWithoutLink: d }),
                                C = h ? A.allArtistsTitle : '',
                                T = (0, c.c)((e) => {
                                    (g(!0), e.preventDefault());
                                });
                            return {
                                artists: p,
                                groups: A.groups,
                                hiddenArtistsCount: A.hiddenArtistsCount,
                                allArtistsTitle: C,
                                withCustomTooltip: v,
                                withContextMenu: _,
                                labelRef: b,
                                handleOnSpoilerClick: T,
                                isTooltipEnabled: !!C && v && !_ && !f,
                                title: !C || v || _ ? void 0 : C,
                            };
                        })(g),
                        N = (0, o.L)(() =>
                            f.hiddenArtistsCount <= 0
                                ? null
                                : (0, s.isValidElement)(x)
                                  ? x
                                  : (0, i.jsx)(B, { spoilerClassName: r, spoilerArtistsCount: f.hiddenArtistsCount, handleOnSpoilerClick: f.handleOnSpoilerClick }),
                        ),
                        A = (0, i.jsx)(l.m, {
                            referenceRef: f.labelRef,
                            enabled: f.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: f.allArtistsTitle,
                            hoverSettings: d.V,
                            children: (0, i.jsxs)('div', {
                                style: a ? { WebkitLineClamp: a } : void 0,
                                className: (0, n.$)(h().root, h()['root_variant_'.concat(b)], { [h().root_clamp]: a && a > 0, [h().ellipsis]: !a }, t),
                                title: f.title,
                                children: [
                                    f.groups.map((e) =>
                                        (0, i.jsx)(
                                            S,
                                            {
                                                group: e,
                                                linkClassName: _,
                                                captionClassName: p,
                                                captionSize: v,
                                                allArtistsTitle: f.allArtistsTitle,
                                                withCustomTooltip: f.withCustomTooltip,
                                                hoverSettings: d.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    N,
                                ],
                            }),
                        });
                    return f.withContextMenu ? (0, i.jsx)(W, { labelRef: f.labelRef, artists: f.artists, label: A }) : A;
                });
        },
        14315: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => p });
            var i = a(88800),
                n = a(65724),
                r = a(50987),
                s = a(28692),
                o = a(18755),
                l = a(31006),
                d = a(19696),
                c = a(17392),
                u = a(7023),
                _ = a(66241),
                m = a.n(_);
            let p = (e) => {
                let {
                        isDisabled: t,
                        repeatMode: a,
                        iconVariant: _,
                        className: p,
                        iconClassName: h,
                        size: v = 'xxxs',
                        iconSize: b = 'xs',
                        color: x,
                        variant: g = 'default',
                        onClick: f,
                    } = e,
                    { formatMessage: N } = (0, r.A)(),
                    A = (0, u.z)(a, N, t),
                    C = (0, o.c)((e) => {
                        (null == f || f(), e.stopPropagation());
                    });
                return (0, i.jsx)(l.t, {
                    className: p,
                    radius: 'round',
                    size: v,
                    variant: g,
                    color: x,
                    disabled: t,
                    withRipple: !1,
                    'aria-hidden': t,
                    'aria-label': A,
                    'aria-pressed': !t && a !== s.pM.NONE,
                    onClick: C,
                    icon: (0, i.jsx)(d.t, {
                        size: b,
                        variant: _,
                        className: (0, n.$)(m().repeatIcon, m()['repeatIcon_'.concat(a)], { [m().repeatIcon_disabled]: t }, h),
                    }),
                    'data-test-id': ((e, t) =>
                        e === s.pM.NONE || t
                            ? c.Kq.sonata.REPEAT_BUTTON_NO_REPEAT
                            : e === s.pM.ONE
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
        14847: (e, t, a) => {
            'use strict';
            a.d(t, { SomethingWentWrong: () => I });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(74648);
            a(30282);
            var l = a(80822),
                d = a(78126),
                c = a(17533),
                u = a(37848),
                _ = a(31006),
                m = a(19696),
                p = a(97674),
                h = a(24767),
                v = a(44230),
                b = a(4370),
                x = a(72288),
                g = a(97956),
                f = a(16689),
                N = a(74402),
                A = a(78940);
            let C = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var T = a(96856),
                y = a.n(T);
            let S = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                    { slam: s } = (0, x.g)(),
                    { contentRef: l } = (0, v.g)(),
                    d = (0, A.Z)(b.Z.mymusicDownloadsTracks.href);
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
                                (0, i.jsx)(N._, { className: y().image, src: C.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: y().message,
                                    children: [
                                        (0, i.jsx)(p.t, {
                                            className: y().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(h.t, {
                                            className: y().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                s.hasDownloadedTracks &&
                                    (0, i.jsx)(_.t, {
                                        className: y().button,
                                        onClick: d,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(h.t, {
                                            className: y().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = a(9184),
                w = a.n(E);
            let B = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: a = !0, onBack: r } = e,
                        u = (0, s.useContext)(x.P),
                        { contentRef: N } = (0, v.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(g.z.WebNextUnstableMusicScreen, 'on');
                    (0, d.u)();
                    let C = (0, c.I)(),
                        T = (0, s.useCallback)(() => {
                            (C({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = b.Z.main.href));
                        }, [C]);
                    return A
                        ? (0, i.jsx)(S, { className: t, withBackwardControl: a, onBack: r })
                        : (0, i.jsxs)('div', {
                              className: (0, n.$)(w().root, t),
                              children: [
                                  a &&
                                      (0, i.jsx)(f.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(w().navigation, { [w().navigation_desktop]: !N }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, n.$)(w().content, { [w().content_shrink]: !a }),
                                      children: [
                                          (0, i.jsx)(m.t, { className: w().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(p.t, {
                                              className: (0, n.$)(w().title, w().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(h.t, {
                                              className: (0, n.$)(w().text, w().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(_.t, {
                                              onClick: T,
                                              className: w().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(h.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(o.A, { id: 'page-error.restart-app-button' })],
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
                        children: (0, i.jsx)(B, { ...e }),
                    });
            I.displayName = 'SomethingWentWrong';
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
            a.d(t, { j: () => y });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(58390),
                d = a(17392),
                c = a(65840),
                u = a(24792),
                _ = a(24767),
                m = a(13946),
                p = a(55693),
                h = a(72288),
                v = a(24548),
                b = a(85587),
                x = a(90224),
                g = a(91292),
                f = a(7608),
                N = a(6667),
                A = a(85463),
                C = a(65462),
                T = a.n(C);
            let y = (0, r.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: a,
                        track: r,
                        albumArtists: C,
                        withExplicitMark: y,
                        withSecondaryColor: S,
                        captionSize: E = 'm',
                        explicitSize: w = 'xxxs',
                        withAllArtistsTitle: B,
                        textClassName: I,
                        artistsClassName: k,
                        ignoreDislikedStyles: j,
                        withCustomTooltip: P = !0,
                        hasLineClamp: R = !0,
                        withSavingQueryParams: O,
                        beforeTitle: L,
                        withArtistLink: M,
                        variant: D,
                        withTrackLink: U,
                        afterTitle: z,
                        withContextMenuArtists: W,
                    } = e,
                    { formatMessage: F } = (0, o.A)(),
                    { sendNavigateSearchFeedback: K } = (0, p.z)(),
                    {
                        settings: { isMobile: V },
                        slam: G,
                    } = (0, h.g)(),
                    H = (0, N.$)({ withCustomTooltip: P }),
                    Y = (0, l.useSearchParams)(),
                    q = (0, f.B)(r, {
                        isMobile: V,
                        isOfflineModeEnabled: G.isOfflineModeEnabled,
                        albumArtists: C,
                        withTrackLink: U,
                        withArtistLink: M,
                        variant: D,
                        withExplicitMark: y,
                        query: O ? Object.fromEntries(Y) : void 0,
                    }),
                    {
                        displayTitle: $,
                        ariaLabel: Z,
                        tooltipText: X,
                        titleAttribute: Q,
                        versionTitleAttribute: J,
                        isTooltipEnabled: ee,
                    } = ((e, t, a, i) => {
                        var n, r;
                        let { canEnableCustomTooltip: s, isMobile: o } = a,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, i),
                            d = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (n = t.version) ? n : ''),
                            c = i({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(c, ' ').concat(null != (r = e.version) ? r : ''),
                            tooltipText: d,
                            isTooltipEnabled: s && !o,
                            titleAttribute: !s && (t.shouldShowRemovedTitle || t.link) ? d : void 0,
                            versionTitleAttribute: s ? void 0 : t.version,
                        };
                    })(r, q, { canEnableCustomTooltip: H, isMobile: V }, F),
                    et = (0, A.O)({ track: r, onNavigate: K, withSavingQueryParams: O, entityType: b.n.TRACK }),
                    ea = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: X,
                                hoverSettings: v.V,
                                children: (0, i.jsx)(_.t, {
                                    className: (0, n.$)(T().text, T().title),
                                    type: 'entity',
                                    size: E,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: $,
                                }),
                            }),
                        [E, $, X, ee],
                    ),
                    ei = (0, c.L)(() =>
                        q.shouldShowRemovedTitle
                            ? (0, i.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: X,
                                  hoverSettings: v.V,
                                  children: (0, i.jsx)(_.t, {
                                      className: (0, n.$)(T().text, T().title),
                                      type: 'entity',
                                      size: E,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: Q,
                                      children: $,
                                  }),
                              })
                            : q.link
                              ? (0, i.jsx)(g.N, {
                                    onClick: et,
                                    className: T().albumLink,
                                    href: q.link.href,
                                    'aria-label': Z,
                                    title: Q,
                                    'data-test-id': d.Kq.track.TRACK_TITLE,
                                    children: ea(),
                                })
                              : ea({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                    ),
                    en = (0, s.useMemo)(() => +!!R, [R]);
                return (0, i.jsx)('div', {
                    className: (0, n.$)(
                        T().root,
                        { [T().root_disabled]: !r.isAvailableForInteraction, [T().root_disliked]: r.isDisliked && !j, [T().root_withSecondaryColor]: S },
                        t,
                    ),
                    children: (0, i.jsxs)('div', {
                        className: T().metaContainer,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(T().titleContainer, { [T().titleContainer_withVersion]: r.version }, a),
                                children: [
                                    (0, i.jsxs)(_.t, {
                                        className: (0, n.$)(T().text, I),
                                        type: 'entity',
                                        size: E,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            L,
                                            ei,
                                            q.version &&
                                                (0, i.jsxs)(_.t, {
                                                    className: (0, n.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: E,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: J,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', q.version],
                                                }),
                                        ],
                                    }),
                                    q.explicitMark &&
                                        (0, i.jsx)(x.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: r.getDescriptionTexts,
                                            size: w,
                                            variant: q.explicitMark,
                                            className: T().explicitMark,
                                            trackId: r.id,
                                        }),
                                    z,
                                ],
                            }),
                            q.artists.length > 0 &&
                                (0, i.jsx)(m.i, {
                                    className: (0, n.$)(T().text, { [T().artists]: R }, k, I),
                                    withAllArtistsTitle: B,
                                    linkClassName: (0, n.$)(T().text, T().link),
                                    captionClassName: (0, n.$)(T().text, T().artistCaption),
                                    artists: q.artists,
                                    withLink: q.withArtistLink,
                                    lineClamp: en,
                                    captionSize: E,
                                    withContextMenu: W,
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
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        16112: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => S });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                s = a(50987),
                o = a(88572),
                l = a(29595),
                d = a(74965),
                c = a(72288),
                u = a(66943),
                _ = a(65724),
                m = a(84961),
                p = a(17392),
                h = a(65840),
                v = a(74402),
                b = a(97956),
                x = a(90420),
                g = a(15077),
                f = a(33719),
                N = a(55211),
                A = a(14329),
                C = a.n(A);
            let T = (0, m.PA)((e) => {
                let { vibe: t, closeToast: a } = e,
                    { experiments: n } = (0, c.g)(),
                    r = n.checkExperiment(b.z.WebNextWaveAgentExperiment, 'on'),
                    s = t.type === x.q7,
                    o = (0, h.L)(() => {
                        var e;
                        return r && t.agent
                            ? (0, i.jsx)(N.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, _.$)(C().view, { [C().multivibeContainer]: s }),
                                  coverClassName: (0, _.$)({ [C().multivibeCover]: s }),
                                  entityCoverClassName: (0, _.$)({ [C().multivibeAvatar]: s }),
                                  controlClassName: (0, _.$)({ [C().multivibeControl]: s }),
                              })
                            : (0, i.jsx)(v._, {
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
                return (0, i.jsx)(f.k, {
                    closeToast: a,
                    entityVariant: g.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: o,
                    radius: l,
                    className: C().root,
                });
            });
            var y = a(93512);
            let S = (e, t) => {
                let { user: a, pinsCollection: _ } = (0, c.g)(),
                    { notify: m } = (0, d.l)(),
                    { formatMessage: p } = (0, s.A)(),
                    [h, v] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!a.isAuthorized) return void m((0, i.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (h) return;
                    let r = { ...(0, n.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        s = (0, n.HO)(_.get(e.pinId));
                    v(!0);
                    let d = await e.togglePin();
                    (v(!1),
                        s &&
                            s.type === o._.WAVE_ITEM &&
                            s.data.backgroundImageUrl &&
                            ((r.backgroundImageUrl = s.data.backgroundImageUrl), (r.colors = s.data.colors), (r.agent = s.data.agent)),
                        d &&
                            'object' == typeof d &&
                            'data' in d &&
                            (d.data.backgroundImageUrl && (r.backgroundImageUrl = d.data.backgroundImageUrl),
                            d.data.colors && (r.colors = { average: d.data.colors.average, waveText: d.data.colors.waveText }),
                            d.data.agent && (r.agent = (0, y.K)(d.data.agent))),
                        d
                            ? m((0, i.jsx)(T, { vibe: r }), { containerId: l.u.INFO })
                            : m((0, i.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [p, m, h, _, t, a.isAuthorized, e]);
            };
        },
        16208: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => S });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(17392),
                d = a(24792),
                c = a(24767),
                u = a(13946),
                _ = a(66264),
                m = a(72288),
                p = a(24548),
                h = a(85587),
                v = a(90224),
                b = a(91292),
                x = a(7608),
                g = a(6667),
                f = a(85463),
                N = a(32138),
                A = a(65462),
                C = a.n(A),
                T = a(81132),
                y = a.n(T);
            let S = (0, r.PA)((e) => {
                var t, a, r, A, T;
                let {
                        track: S,
                        className: E,
                        withAuthor: w,
                        withSecondaryColor: B = !1,
                        withListeningProgress: I = !1,
                        captionSize: k = 'm',
                        explicitSize: j = 'xs',
                        withExplicitMark: P,
                        titleContainerClassName: R,
                        textClassName: O,
                        playContextParams: L,
                        withTimeLeftText: M = !0,
                        ignoreDislikedStyles: D,
                        albumArtists: U,
                        withCustomTooltip: z = !0,
                        hasLineClamp: W = !0,
                        withSavingQueryParams: F,
                        beforeTitle: K,
                        afterTitle: V,
                        withContextMenuArtists: G,
                        withArtistLink: H,
                    } = e,
                    {
                        sonataState: Y,
                        slam: q,
                        settings: { isMobile: $ },
                    } = (0, m.g)(),
                    { formatMessage: Z } = (0, o.A)(),
                    X = (0, g.$)({ withCustomTooltip: z }),
                    Q = (0, f.O)({ track: S, withSavingQueryParams: F, entityType: h.n.AUDIOBOOK }),
                    J = !!(I && L && S.shouldRememberPosition && S.streamProgress && S.durationMs),
                    ee =
                        S.id === (null == (t = Y.entityMeta) ? void 0 : t.id) &&
                        (null == (r = Y.entityMeta) || null == (a = r.streamProgress) ? void 0 : a.endPositionSec),
                    et = (0, N.d)(J, S.streamProgress, ee),
                    ea = ((e, t) => {
                        let {
                                isMobile: a,
                                isOfflineModeEnabled: i,
                                shouldHideAudiobookInfo: n,
                                albumArtists: r,
                                withAuthor: s,
                                withArtistLink: o,
                                withExplicitMark: l,
                            } = t,
                            d = (0, x.B)(e, { isMobile: a, isOfflineModeEnabled: i, albumArtists: r, withArtistLink: o, withExplicitMark: l }),
                            c = !!(s && d.artists.length > 0 && !n);
                        return { ...d, hasAuthor: c };
                    })(S, {
                        isMobile: $,
                        isOfflineModeEnabled: q.isOfflineModeEnabled,
                        shouldHideAudiobookInfo: et,
                        albumArtists: U,
                        withAuthor: w,
                        withArtistLink: H,
                        withExplicitMark: P,
                    }),
                    ei = ((e, t, a, i) => {
                        let { canEnableCustomTooltip: n, isMobile: r } = a,
                            s = e.shouldShowRemovedTitle ? t({ id: 'track-title.audiobook-not-found' }) : e.title;
                        return {
                            displayTitle: s,
                            ariaLabel: t({ id: 'entity-names.audiobook-name' }, { bookName: i }),
                            titleAttribute: n || e.shouldShowRemovedTitle ? void 0 : s,
                            versionTitleAttribute: n ? void 0 : e.version,
                            isTooltipEnabled: n && !r,
                        };
                    })(ea, Z, { canEnableCustomTooltip: X, isMobile: $ }, null == (A = S.mainAlbum) ? void 0 : A.title),
                    en = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(d.m, {
                                enabled: ei.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ei.displayTitle,
                                hoverSettings: p.V,
                                children: (0, i.jsx)(c.t, {
                                    className: C().title,
                                    type: 'entity',
                                    size: k,
                                    variant: 'span',
                                    title: ei.titleAttribute,
                                    ...e,
                                    children: ei.displayTitle,
                                }),
                            }),
                        [ei.isTooltipEnabled, ei.titleAttribute, k, ei.displayTitle],
                    ),
                    er = null == (T = ea.link) ? void 0 : T.href,
                    es = (0, s.useMemo)(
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
                    eo = (0, s.useMemo)(() => +!!W, [W]);
                return (0, i.jsx)('div', {
                    className: (0, n.$)(
                        C().root,
                        { [C().root_disabled]: !S.isAvailableForInteraction, [C().root_disliked]: S.isDisliked && !D, [C().root_withSecondaryColor]: B },
                        E,
                    ),
                    children: (0, i.jsxs)('div', {
                        className: (0, n.$)(C().metaContainer, y().metaContainer, { [y().metaContainer_oneLine]: !w }),
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(C().titleContainer, R, y().titleContainer),
                                children: [
                                    (0, i.jsxs)(c.t, {
                                        className: (0, n.$)(C().text, O),
                                        type: 'entity',
                                        size: k,
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            K,
                                            es,
                                            ea.version &&
                                                (0, i.jsxs)(c.t, {
                                                    className: (0, n.$)(C().text, C().version),
                                                    type: 'entity',
                                                    size: k,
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
                                            getDescriptionTexts: S.getDescriptionTexts,
                                            variant: ea.explicitMark,
                                            className: C().explicitMark,
                                            size: j,
                                            trackId: S.id,
                                        }),
                                    V,
                                ],
                            }),
                            ea.hasAuthor &&
                                (0, i.jsx)(c.t, {
                                    type: 'entity',
                                    size: k,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, n.$)(C().text, y().artists, O),
                                    children: (0, i.jsx)(u.i, {
                                        className: (0, n.$)(C().text, { [C().artists]: W }, O),
                                        linkClassName: (0, n.$)(C().text, C().link),
                                        captionClassName: (0, n.$)(C().text, C().artistCaption),
                                        artists: ea.artists,
                                        withLink: ea.withArtistLink,
                                        lineClamp: eo,
                                        captionSize: k,
                                        withContextMenu: G,
                                    }),
                                }),
                            J &&
                                S.streamProgress &&
                                L &&
                                (0, i.jsx)(_.B, {
                                    className: (0, n.$)(y().progress, {
                                        [y().progress_withPreviousInfo]: ea.hasAuthor,
                                        [y().progress_disabled]: !S.isAvailableForInteraction || S.isDisliked,
                                    }),
                                    id: S.id,
                                    albumId: S.albumId,
                                    streamProgress: S.streamProgress,
                                    durationMs: S.durationMs || 0,
                                    playContextParams: L,
                                    withTimeLeftText: M,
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
        16689: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => v });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(17392),
                d = a(18755),
                c = a(31006),
                u = a(19696),
                _ = a(11689),
                m = a(46422),
                p = a(50320),
                h = a.n(p);
            let v = (0, r.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: a = !0,
                        shouldFocusOnMount: r = !0,
                        className: p,
                        withBackwardFallback: v,
                        buttonSize: b = 'xxs',
                        onBackwardClick: x,
                    } = e,
                    { formatMessage: g } = (0, o.A)(),
                    {
                        canBack: f,
                        canForward: N,
                        moveBack: A,
                        moveForward: C,
                    } = ((e) => {
                        let t = (0, m.W)(),
                            a = (0, s.useMemo)(
                                () =>
                                    (0, _.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            i = (0, s.useMemo)(
                                () =>
                                    (0, _.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: a, moveForward: i };
                    })(v),
                    T = (0, s.useRef)(null),
                    y = (0, d.c)((e) => {
                        if ((e.stopPropagation(), x)) return void x();
                        A();
                    }),
                    S = (0, d.c)((e) => {
                        (e.stopPropagation(), C());
                    });
                return (
                    (0, s.useEffect)(() => {
                        r && T.current && f && T.current.focus();
                    }, [f]),
                    (0, i.jsxs)('div', {
                        className: (0, n.$)(h().root, p),
                        'data-test-id': l.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, i.jsx)(c.t, {
                                    ref: T,
                                    'aria-label': g({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !f,
                                    size: b,
                                    icon: (0, i.jsx)(u.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: y,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            a &&
                                (0, i.jsx)(c.t, {
                                    'aria-label': g({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !N,
                                    size: b,
                                    icon: (0, i.jsx)(u.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: S,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        17743: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => V });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                s = a(52104),
                o = a(18755),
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
                g = a(78522),
                f = a(27397),
                N = a(36361),
                // for PulseSync: BEGIN imports for player store and yellow play button experiment IDs
                A = a(16704),
                pulseSyncPlayerStore = x,
                yellowExperimentIds = a(97956);
            // for PulseSync: END imports for player store and yellow play button experiment IDs
            let C = (e) => {
                let { disabled: t, isPlaying: a, onClickPlayPause: n, className: r } = e;
                return (0, i.jsx)(A.D, { className: r, size: 's', iconSize: 'xs', disabled: t, isPlaying: a, onClick: n });
            };
            var T = a(51976),
                y = a(65724),
                S = a(50987),
                E = a(17392),
                w = a(31006),
                B = a(19696),
                I = a(14315),
                k = a(68039),
                j = a(86961),
                P = a.n(j);
            let R = (0, n.PA)((e) => {
                let {
                        disabled: t,
                        isPlaying: a,
                        repeatButtonProps: n,
                        canMoveForward: r,
                        canMoveBackward: s,
                        canRewind: o,
                        canShuffle: l,
                        onClickNext: d,
                        onClickPrev: c,
                        onRewindBackwardsClick: u,
                        onRewindForwardClick: _,
                        onClickPlayPause: m,
                        shuffle: p,
                        className: h,
                        onRepeatClick: v,
                        onShuffleClick: b,
                    } = e,
                    // for PulseSync: BEGIN read the yellow fullscreen play button experiment override
                    { formatMessage: x } = (0, S.A)(),
                    { experiments: pulseSyncExperiments } = (0, pulseSyncPlayerStore.g)(),
                    pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment(yellowExperimentIds.z.WebNextPlayerBarYellowButton, 'on');
                // for PulseSync: END read the yellow fullscreen play button experiment override
                return (0, i.jsxs)('div', {
                    className: (0, y.$)(P().root, h),
                    children: [
                        (0, i.jsxs)('div', {
                            className: P().buttonContainer,
                            children: [
                                (t || l) &&
                                    (0, i.jsx)(k.u, {
                                        className: P().sonataButton,
                                        size: 's',
                                        iconSize: 'xxs',
                                        color: 'secondary',
                                        isDisabled: t,
                                        shuffle: p,
                                        onClick: b,
                                        'data-test-id': E.Kq.sonata.SHUFFLE_BUTTON,
                                    }),
                                !t &&
                                    o &&
                                    (0, i.jsx)(w.t, {
                                        className: (0, y.$)(P().sonataButton, P().rewind),
                                        color: 'secondary',
                                        size: 'm',
                                        radius: 'round',
                                        withRipple: !1,
                                        'aria-label': x({ id: 'player-actions.rewind-backwards' }),
                                        icon: (0, i.jsx)(B.t, { variant: 'rewindBackwards', size: 'xxs' }),
                                        onClick: u,
                                        'data-test-id': E.Kq.sonata.REWIND_BACKWARDS_BUTTON,
                                    }),
                            ],
                        }),
                        (0, i.jsxs)('div', {
                            className: P().sonataButtons,
                            children: [
                                (0, i.jsx)(w.t, {
                                    className: P().sonataButton,
                                    color: 'secondary',
                                    size: 'm',
                                    radius: 'round',
                                    disabled: !s,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': x({ id: 'player-actions.previous-track' }),
                                    icon: (0, i.jsx)(B.t, { variant: 'previous', size: 'xxs' }),
                                    onClick: c,
                                    'data-test-id': E.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                }),
                                (0, i.jsx)(A.D, {
                                    className: (0, y.$)(P().sonataButton, P().sonataPlayButton),
                                    iconSize: 'm',
                                    size: 'l',
                                    radius: 'round',
                                    color: 'secondary',
                                    buttonVariant: 'default',
                                    isPlaying: a,
                                    // for PulseSync: BEGIN apply the yellow fullscreen play icon class
                                    iconClassName: (0, y.$)(P().playPauseButtonIcon, { [P().playPauseButtonIcon_withYellowPlayButton]: pulseSyncYellowButtonEnabled }),
                                    // for PulseSync: END apply the yellow fullscreen play icon class
                                    onClick: m,
                                }),
                                (0, i.jsx)(w.t, {
                                    className: P().sonataButton,
                                    radius: 'round',
                                    size: 'm',
                                    color: 'secondary',
                                    disabled: !r,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': x({ id: 'player-actions.next-track' }),
                                    icon: (0, i.jsx)(B.t, { variant: 'next', size: 'xxs' }),
                                    onClick: d,
                                    'data-test-id': E.Kq.sonata.NEXT_TRACK_BUTTON,
                                }),
                            ],
                        }),
                        (0, i.jsxs)('div', {
                            className: P().buttonContainer,
                            children: [
                                !t &&
                                    o &&
                                    (0, i.jsx)(w.t, {
                                        className: (0, y.$)(P().sonataButton, P().rewind),
                                        color: 'secondary',
                                        size: 'm',
                                        radius: 'round',
                                        withRipple: !1,
                                        'aria-label': x({ id: 'player-actions.rewind-forward' }),
                                        icon: (0, i.jsx)(B.t, { variant: 'rewindForward', size: 'xxs' }),
                                        onClick: _,
                                        'data-test-id': E.Kq.sonata.REWIND_FORWARD_BUTTON,
                                    }),
                                n && (0, i.jsx)(I.s, { ...n, className: P().sonataButton, size: 's', color: 'secondary', iconSize: 'xxs', onClick: v }),
                            ],
                        }),
                    ],
                });
            });
            var O = a(18593),
                L = a(99698),
                M = a(42174),
                D = a(35262),
                U = a(49738),
                z = a(64546),
                W = a(4941),
                F = a.n(W);
            let K = (0, n.PA)((e) => {
                    let {
                            isPlaying: t,
                            canMoveForward: a,
                            canMoveBackward: n,
                            canRewind: s,
                            onClickNext: o,
                            onClickPrev: l,
                            onRewindBackwardsClick: d,
                            onRewindForwardClick: c,
                            onClickPlayPause: u,
                            className: _,
                        } = e,
                        { formatMessage: v } = (0, S.A)(),
                        { user: b, sonataState: g } = (0, x.g)(),
                        f = (0, h.z)(),
                        N = g.entityMeta,
                        C = g.contextType === O.K.Generative,
                        T = b.isAuthorized && !C,
                        I = (0, M.K)(g.entityMeta),
                        k = (0, L.m)(g.entityMeta);
                    (0, r.useEffect)(() => {
                        if (!g.isGenerativeContext)
                            return (
                                null == f || f.addShortcutsListener(p.M.MAIN, m.l.LIKE, I),
                                null == f || f.addShortcutsListener(p.M.MAIN, m.l.DISLIKE, k),
                                () => {
                                    (null == f || f.removeShortcutsListener(p.M.MAIN, m.l.LIKE), null == f || f.removeShortcutsListener(p.M.MAIN, m.l.DISLIKE));
                                }
                            );
                    }, [k, I, f, g.isGenerativeContext]);
                    let j = (0, r.useMemo)(
                            () =>
                                s
                                    ? (0, i.jsx)(w.t, {
                                          className: F().sonataButton,
                                          variant: 'text',
                                          color: 'secondary',
                                          size: 'm',
                                          radius: 'round',
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.rewind-backwards' }),
                                          icon: (0, i.jsx)(B.t, { variant: 'rewindBackwards', size: 'xs' }),
                                          onClick: d,
                                          'data-test-id': E.Kq.sonata.MOBILE_REWIND_BACKWARDS_BUTTON,
                                      })
                                    : (0, i.jsx)(w.t, {
                                          className: F().sonataButton,
                                          variant: 'text',
                                          color: 'secondary',
                                          size: 'm',
                                          radius: 'round',
                                          disabled: !n,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.previous-track' }),
                                          icon: (0, i.jsx)(B.t, { variant: 'previous', size: 'xs' }),
                                          onClick: l,
                                          'data-test-id': E.Kq.sonata.MOBILE_PREVIOUS_TRACK_BUTTON,
                                      }),
                            [s, n, v, l, d],
                        ),
                        P = (0, r.useMemo)(
                            () =>
                                s
                                    ? (0, i.jsx)(w.t, {
                                          className: F().sonataButton,
                                          variant: 'text',
                                          radius: 'round',
                                          size: 'm',
                                          color: 'secondary',
                                          disabled: !a,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.rewind-forward' }),
                                          icon: (0, i.jsx)(B.t, { variant: 'rewindForward', size: 'xs' }),
                                          onClick: c,
                                          'data-test-id': E.Kq.sonata.MOBILE_REWIND_FORWARD_BUTTON,
                                      })
                                    : (0, i.jsx)(w.t, {
                                          className: F().sonataButton,
                                          variant: 'text',
                                          radius: 'round',
                                          size: 'm',
                                          color: 'secondary',
                                          disabled: !a,
                                          focusableWhenDisabled: !0,
                                          withRipple: !1,
                                          'aria-label': v({ id: 'player-actions.next-track' }),
                                          icon: (0, i.jsx)(B.t, { variant: 'next', size: 'xs' }),
                                          onClick: o,
                                          'data-test-id': E.Kq.sonata.MOBILE_NEXT_TRACK_BUTTON,
                                      }),
                            [s, a, v, o, c],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, y.$)(F().root, _),
                        children: [
                            (0, i.jsx)('div', {
                                className: F().buttonContainer,
                                children: N && T && (0, i.jsx)(z.WithOffline, { fallback: (0, i.jsx)(D._, { isDisliked: N.isDisliked, iconSize: 'xs', onClick: k }) }),
                            }),
                            (0, i.jsxs)('div', {
                                className: F().sonataButtons,
                                children: [
                                    j,
                                    (0, i.jsx)(A.D, {
                                        className: F().sonataButton,
                                        iconSize: 'xxl',
                                        variant: 'filled',
                                        color: 'secondary',
                                        isPlaying: t,
                                        iconClassName: F().playPauseButtonIcon,
                                        onClick: u,
                                    }),
                                    P,
                                ],
                            }),
                            (0, i.jsx)('div', {
                                className: F().buttonContainer,
                                children:
                                    N &&
                                    T &&
                                    (0, i.jsx)(z.WithOffline, {
                                        fallback: (0, i.jsx)(U.c, { isLiked: N.isLiked, iconSize: 'xs', onClick: I, disabled: !b.isAuthorized }),
                                    }),
                            }),
                        ],
                    });
                }),
                V = (0, n.PA)((e) => {
                    var t, a;
                    // for PulseSync: BEGIN access fullscreen mode and the yellow play button experiment override
                    let { isMobile: n, entityMeta: A, isFullscreen: pulseSyncIsFullscreen, className: S, withShuffle: E, withRepeat: w } = e,
                        { sonataState: B, vibe: I, advert: k, freePlayerAccess: j, experiments: pulseSyncExperiments } = (0, x.g)(),
                        pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment(yellowExperimentIds.z.WebNextPlayerBarYellowButton, 'on'),
                        // for PulseSync: END access fullscreen mode and the yellow play button experiment override
                        P = (0, h.z)(),
                        O = (0, b.e)(),
                        { rewindBackwards: L, rewindForward: M } = (() => {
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
                        D = (0, c.r)(),
                        U = (0, s.g)(),
                        z = (null == A ? void 0 : A.isNonMusic) && !k.isAdvertShown,
                        W = (0, d.P)(),
                        { togglePlay: F } = (0, v.B)({
                            seeds: null != (a = null == (t = I.meta) ? void 0 : t.seeds) ? a : [],
                            pageIdForFrom: _.b.HOME,
                            blockIdForFrom: u.h.RUP_MAIN_RADIO,
                            onPlayInterrupted: () => j.showRestrictionModal(l.W.Interrupted),
                        }),
                        V = (0, r.useMemo)(() => (k.isAdvertShown ? k.isAdvertPlaying : B.isPlaying), [k.isAdvertShown, k.isAdvertPlaying, B.isPlaying]),
                        G = (0, o.c)(() => {
                            if (k.isAdvertShown) {
                                var e;
                                null == D || null == (e = D.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            A ? null == O || O.togglePause() : F();
                        }),
                        H = (0, o.c)(() => {
                            // for PulseSync: BEGIN handle play toggling according to fullscreen mode
                            !(pulseSyncIsFullscreen && W()) && (G(), V || U());
                            // for PulseSync: END handle play toggling according to fullscreen mode
                        }),
                        Y = (0, o.c)(() => {
                            null == O || O.moveForward();
                        }),
                        q = (0, o.c)(() => {
                            null == O || O.moveBackward();
                        }),
                        $ = (0, N.e)(),
                        Z = (0, f.A)(),
                        X = (0, o.c)(() => {
                            Z(B);
                        }),
                        Q = (0, o.c)(() => {
                            $(B);
                        });
                    // for PulseSync: BEGIN register main-player shortcuts only outside fullscreen controls
                    (0, r.useEffect)(() => {
                        if (pulseSyncIsFullscreen || !P) return;
                        const shortcuts = [[m.l.TOGGLE_PLAY, G]];
                        if (!k.isAdvertShown) shortcuts.push([m.l.TOGGLE_REPEAT, X], [m.l.TOGGLE_SHUFFLE, Q]);
                        for (const [action, handler] of shortcuts) P.addShortcutsListener(p.M.MAIN, action, handler);
                        return () => {
                            for (const [action, handler] of shortcuts) {
                                if (P.listenersGroups[p.M.MAIN][action]?.handler === handler) P.removeShortcutsListener(p.M.MAIN, action);
                            }
                        };
                    }, [pulseSyncIsFullscreen, G, X, Q, P, k.isAdvertShown]);
                    // for PulseSync: END register main-player shortcuts only outside fullscreen controls
                    // for PulseSync: BEGIN select player control layout using fullscreen mode
                    let J = (0, r.useMemo)(() => (pulseSyncIsFullscreen ? (n ? K : R) : n ? C : T.Z), [n, pulseSyncIsFullscreen]),
                        ee = null === B.entityMeta || (k.isAdvertShown && !n),
                        et = ee || B.canChangeRepeatMode,
                        ea = pulseSyncIsFullscreen ? et : w || (et && !k.isAdvertShown);
                    // for PulseSync: END select player control layout using fullscreen mode
                    return (0, i.jsx)(J, {
                        // for PulseSync: BEGIN apply the yellow play button root class
                        className: (0, y.$)(S, { SonataControls_root__w8uqu: pulseSyncYellowButtonEnabled }),
                        // for PulseSync: END apply the yellow play button root class
                        disabled: ee,
                        isPlaying: V || !1,
                        canMoveBackward: B.canMoveBackward && !k.isAdvertShown,
                        canMoveForward: B.canMoveForward && !k.isAdvertShown,
                        withShuffle: E,
                        canShuffle: B.canShuffle,
                        shuffle: B.shuffle,
                        onClickPlayPause: H,
                        onClickNext: Y,
                        onClickPrev: q,
                        canRewind: z,
                        onRewindBackwardsClick: L,
                        onRewindForwardClick: M,
                        repeatButtonProps: ea ? (0, g.C)(B, ee || !B.canChangeRepeatMode) : void 0,
                        onRepeatClick: X,
                        onShuffleClick: Q,
                    });
                });
        },
        18278: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => d });
            var i = a(88800),
                n = a(53548),
                r = a(17392),
                s = a(24767),
                o = a(15526),
                l = a.n(o);
            let d = (e) => {
                let { getDescriptionTexts: t, entityId: a } = e,
                    [o, d] = (0, n.useState)(null);
                if (
                    ((0, n.useEffect)(() => {
                        t && t().then(d);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, i.jsx)(
                            s.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': r.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(a, '-descpription-text-').concat(t),
                        ),
                    );
            };
        },
        19129: (e, t, a) => {
            'use strict';
            a.d(t, { ErrorBoundary: () => d });
            var i = a(9519),
                n = a(88800),
                r = a(53548),
                s = a(4086),
                o = a(41928);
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
                    let a = (0, o.N)().get(s.Zf);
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
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        23192: (e, t, a) => {
            'use strict';
            a.d(t, { $Y: () => _, fR: () => r, mQ: () => u, vU: () => n });
            var i = a(8655);
            let n = 'withLumen',
                r = 'withoutLumen',
                s = '#63c9d9',
                o = '#106573',
                l = '#0097ba',
                d = '#0097ba00',
                c = '#b239f3',
                u = {
                    [i.S.Dark]: {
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
                        '--q2v-suggestion-end-color': d,
                    },
                    [i.S.Light]: {
                        '--q2v-accent-color': o,
                        '--q2v-glow-color': o,
                        '--q2v-intro-glow-start-color': o,
                        '--q2v-intro-glow-end-color': o,
                        '--q2v-intro-stroke-start-color': o,
                        '--q2v-intro-stroke-middle-color': o,
                        '--q2v-intro-stroke-end-color': o,
                        '--q2v-haze-start-color': s,
                        '--q2v-haze-end-color': l,
                        '--q2v-suggestion-start-color': '#087f94',
                        '--q2v-suggestion-end-color': d,
                    },
                },
                _ = {
                    '--q2v-accent-color': c,
                    '--q2v-glow-color': c,
                    '--q2v-intro-glow-start-color': '#9100df',
                    '--q2v-intro-glow-end-color': '#b900b7',
                    '--q2v-intro-stroke-start-color': '#da95ff',
                    '--q2v-intro-stroke-middle-color': '#f44dbb',
                    '--q2v-intro-stroke-end-color': '#ff309f',
                    '--q2v-haze-start-color': c,
                    '--q2v-haze-end-color': c,
                    '--q2v-suggestion-start-color': c,
                    '--q2v-suggestion-end-color': 'transparent',
                };
        },
        23703: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => _ });
            var i = a(35452),
                n = a(53548),
                r = a(30688),
                s = a(4086),
                o = a(41928),
                l = a(51611),
                d = a(72288),
                c = a(55399);
            let u = null,
                _ = function () {
                    var e;
                    let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                        a = (0, o.N)(),
                        { payment: _ } = a.get(s.V4),
                        { environment: m } = _,
                        { user: p, location: h } = (0, d.g)(),
                        { language: v } = (0, l.h)(),
                        { widgetServiceName: b } = (0, r.j)(),
                        { request_id: x } = null != (e = a.get(s.Zi).getStore()) ? e : {},
                        { geoRegionIso: g, userSessionRegionIso: f } = p.account.data;
                    return {
                        pwTools: (0, n.useMemo)(() => {
                            if (!t || 'undefined' == typeof document) return null;
                            if (u) return u;
                            let { PLATFORM: e, MODE: a, AUTH_METHOD: n } = c.Y,
                                r = void 0 !== p.puid ? String(p.puid) : null;
                            return (u = i.pp.from({
                                platform: e,
                                widgetServiceName: b,
                                mode: a,
                                authMethod: n,
                                lang: v,
                                environment: m,
                                puid: r,
                                serviceSessionId: null,
                                etld: 'yandex.'.concat(h.tld),
                                preloadManager: !0,
                                rumOptions: { requestId: x, additional: { geoRegionIso: g, userSessionRegionIso: f } },
                            }));
                        }, [v, m, p.puid, h.tld, t, x, g, f, b]),
                    };
                };
        },
        24460: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => _ });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                s = a(50987),
                o = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(6322);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, s.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let s = await e.togglePin();
                    (p(!1),
                        s
                            ? a((0, i.jsx)(u.l, { playlist: r }), { containerId: o.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, m, e, a, _]);
            };
        },
        24548: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => i });
            let i = { delay: { open: 1e3, close: 0 } };
        },
        25883: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => o });
            var i = a(88800),
                n = a(84961),
                r = a(33719),
                s = a(5048);
            let o = (0, n.PA)((e) => {
                let { album: t, closeToast: a } = e,
                    n = (0, s.b)(t.type);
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
        26e3: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => i });
            var i = (function (e) {
                return (
                    (e.MUSIC_PAYWALL_SCREEN = 'music_paywall_screen'),
                    (e.MUSIC_LANDING_SCREEN_PAY = 'music_landing_screen_pay'),
                    (e.HOME_SCREEN = 'home_screen'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.CRACKDOWN_SCREEN = 'crackdown_screen'),
                    (e.MOBILE_POPUP = 'mobile_popup'),
                    (e.NO_VALUE = 'NO_VALUE'),
                    (e.MUSIC_CPA_ALBUM = 'music_cpa_album'),
                    (e.HEADER = 'music_header'),
                    (e.MUSIC_DEEPLINK_SCREEN = 'music_deeplink_screen'),
                    (e.ARTIST_PAGE = 'artist_page'),
                    (e.ALBUM_PAGE = 'album_page'),
                    (e.PLAYLIST_PAGE = 'playlist_page'),
                    (e.LABEL_PAGE = 'label_page'),
                    (e.TRACK_PAGE = 'track_page'),
                    (e.ENTITY_HEADER = 'entity_header'),
                    e
                );
            })({});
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
                s = a(74648),
                o = a(17392),
                l = a(19696),
                d = a(42551),
                c = a(72288);
            let u = (0, n.PA)((e) => {
                let { isPinned: t, onClick: a, disabled: n, className: u, iconClassName: _ } = e,
                    { user: m } = (0, c.g)(),
                    p = t ? 'unpin' : 'pin',
                    h = t ? o.S7.CONTEXT_MENU_UNPIN_BUTTON : o.S7.CONTEXT_MENU_PIN_BUTTON,
                    v = (0, r.useMemo)(() => (t ? (0, i.jsx)(s.A, { id: 'interface-actions.unpin' }) : (0, i.jsx)(s.A, { id: 'interface-actions.pin' })), [t]);
                return (0, i.jsx)(d.Dr, {
                    className: u,
                    onClick: a,
                    icon: (0, i.jsx)(l.t, { className: _, variant: p, size: 'xxs' }),
                    'data-test-id': h,
                    disabled: n || !m.isAuthorized,
                    children: v,
                });
            });
        },
        28416: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => o });
            var i = a(53548),
                n = a(26e3),
                r = a(93020);
            let s = { page: n.l.NO_VALUE, places: void 0, shouldFetchOffers: !0, isContextDefined: !1, widgetServiceName: r.z.MUSIC },
                o = (0, i.createContext)(s);
        },
        28870: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => n });
            var i = a(40753);
            let n = i.gK.model('CustomPlayerThumb', { href: i.gK.string, width: i.gK.number, height: i.gK.number });
        },
        29008: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => s, r: () => o });
            var i = a(53548),
                n = a(50987),
                r = a(64485),
                s = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let o = (e, t) => {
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
                n = a(3008),
                r = a(43001);
            let s = i.gK.model('BarBelowContent', {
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
                o = i.gK.model('BarBelow', {
                    anchorId: i.gK.enumeration(Object.values(n.v)),
                    screenId: i.gK.string,
                    content: s,
                    feedbackToken: i.gK.maybeNull(i.gK.string),
                }),
                l = i.gK
                    .model('BarBelowMain', {
                        anchorId: i.gK.maybe(i.gK.string),
                        isVisible: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenShown: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenHidden: i.gK.maybe(i.gK.boolean),
                        hasAnimationAlreadyBeenStarted: i.gK.maybe(i.gK.boolean),
                        list: i.gK.array(o),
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
        30688: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => s });
            var i = a(53548),
                n = a(28416),
                r = a(26e3);
            function s() {
                let e = (0, i.useContext)(n.x);
                return (0, i.useMemo)(() => ({ ...e, isContextDefined: e.page !== r.l.NO_VALUE }), [e]);
            }
        },
        30990: (e) => {
            e.exports = { root: 'TopAdvertBanner_root__aAZ0o', root_hidden: 'TopAdvertBanner_root_hidden__l3FTx', advert: 'TopAdvertBanner_advert__LjAj_' };
        },
        31320: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => i });
            var i = (function (e) {
                return ((e.IntroPlan = 'IntroPlan'), (e.IntroUntilPlan = 'IntroUntilPlan'), (e.TrialPlan = 'TrialPlan'), (e.TrialUntilPlan = 'TrialUntilPlan'), e);
            })({});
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
            a.d(t, { k: () => f });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                s = a(17392),
                o = a(74402),
                l = a(12737),
                d = a(24767),
                c = a(50987),
                u = a(74648),
                _ = a(18755),
                m = a(15077),
                p = a(72288),
                h = a(97956),
                v = a(91292),
                b = a(59304),
                x = a(95641),
                g = a.n(x);
            let f = (e) => {
                let {
                        closeToast: t,
                        className: a,
                        coverUri: x,
                        entityTitle: f,
                        entityDescription: N,
                        entityVariant: A,
                        entityUrl: C,
                        customCover: T,
                        radius: y,
                        isPinned: S,
                    } = e,
                    E = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, _.c)((a) => {
                            let { entityVariant: n, values: r, entityTitle: s, entityDescription: o } = a;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.album-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.podcast-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.playlist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.artist-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: s }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(h.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, i.jsx)(u.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.entity-pinned-in-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    w = (() => {
                        let { formatMessage: e } = (0, c.A)(),
                            { experiments: t } = (0, p.g)();
                        return (0, _.c)((a) => {
                            let { entityVariant: n, values: r, entityTitle: s, entityDescription: o } = a;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.album-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.artist-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: s }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(h.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, i.jsx)(u.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: r }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: s }),
                                        };
                                    return {
                                        caption: (0, i.jsx)(u.A, { id: 'notifications-info.entity-unpinned-from-menu', values: r }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: s, description: o }),
                                    };
                            }
                        });
                    })(),
                    B = (0, r.useMemo)(
                        () =>
                            C
                                ? (0, i.jsx)(v.N, {
                                      className: g().link,
                                      href: C,
                                      title: f,
                                      children: (0, i.jsxs)(d.t, {
                                          className: g().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', f, '\xa0'],
                                      }),
                                  })
                                : (0, i.jsxs)(d.t, {
                                      className: g().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: f,
                                      children: ['\xa0', f, '\xa0'],
                                  }),
                        [f, C],
                    ),
                    I = (0, r.useMemo)(
                        () => T || (0, i.jsx)(o._, { className: g().image, src: x, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [x, T],
                    ),
                    k = (0, r.useMemo)(() => {
                        let e = { entity: B, description: N };
                        return S
                            ? E({ entityVariant: A, values: e, entityTitle: f, entityDescription: N })
                            : w({ entityVariant: A, values: e, entityTitle: f, entityDescription: N });
                    }, [B, N, S, w, A, f, E]);
                return (0, i.jsx)(b.$, {
                    className: (0, n.$)(g().root, { [g().root_withLongText]: A === m.c.AUDIOBOOK }, a),
                    closeToast: t,
                    cover: I,
                    message: (0, i.jsxs)(i.Fragment, {
                        children: [
                            (0, i.jsx)(l.t, { children: (0, i.jsx)('p', { role: 'alert', 'aria-label': k.ariaLabel }) }),
                            (0, i.jsx)(d.t, {
                                className: g().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: k.caption,
                            }),
                        ],
                    }),
                    coverRadius: y,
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
            a.d(t, { j: () => n });
            var i = a(63674);
            let n = a(6087).default.default(
                () =>
                    Promise.resolve()
                        .then(a.bind(a, 63674))
                        .then((e) => e.DotLottieWorkerReact),
                { ssr: !1 },
            );
            {
                let e = new a.U(a(72546)).href;
                (0, i.setWasmUrl)(new URL(e, window.location.href).href);
            }
        },
        35994: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => n });
            var i = a(67174);
            let n = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        36303: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => r });
            var i = a(50987),
                n = a(48987);
            let r = (e, t) => {
                let { formatMessage: a } = (0, i.A)(),
                    { hours: r, minutes: s, seconds: o } = (0, n.e)(e),
                    { hours: l, minutes: d, seconds: c } = (0, n.e)(t);
                return a(
                    { id: 'non-music.non-music-progress' },
                    { progress: Math.round((e / t) * 100), beginHours: r, beginMinutes: s, beginSeconds: o, endHours: l, endMinutes: d, endSeconds: c },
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
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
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
        40186: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN reuse the remote-control status location in the player bar
            const pulseSyncControlStatus = a(9958930);
            // for PulseSync: END reuse the remote-control status location in the player bar
            a.d(t, { DefaultLayout: () => rc });
            var i,
                n,
                r,
                s,
                o,
                l,
                d,
                c,
                u,
                _,
                m = a(88800),
                p = a(65724),
                h = a(84961),
                v = a(58390),
                b = a(65840),
                x = a(11438),
                g = a(53548),
                f = a(3008);
            let N = { src: '/_next/static/media/recommendations-unavailable-logo.24730bd4.webp' };
            var A = a(30283),
                C = a(50987),
                T = a(74648),
                y = a(21646),
                S = a(17392),
                E = a(18755),
                w = a(70471),
                B = a(31006),
                I = a(19696),
                k = a(85873),
                j = a(24792),
                P = a(97674),
                R = a(44230),
                O = a(47964),
                L = a(72288),
                M = a(16462),
                D = a(55625),
                U = a.n(D);
            let z = (0, h.PA)(() => {
                var e, t;
                let { formatMessage: a } = (0, C.A)(),
                    {
                        vibe: i,
                        settings: { isMobile: n },
                        vibeSettings: r,
                    } = (0, L.g)(),
                    { screen: s, block: o } = (0, y.j)(),
                    l = null == s ? void 0 : s.pageIdForFrom,
                    { blockIdForFrom: d } = null != o ? o : {},
                    c = (0, g.useRef)(null),
                    u = (0, g.useRef)(null),
                    { resetContext: _ } = (0, O.B)({ seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [], pageIdForFrom: l, blockIdForFrom: d }),
                    { contentRef: p } = (0, R.g)();
                (0, g.useEffect)(
                    () => () => {
                        r.reset();
                    },
                    [r],
                );
                let h = !!(i.isApplying || i.isMyVibe),
                    v = (0, E.c)((e) => {
                        var t;
                        i.isApplying || (c.current && (0, w.P)(e, U().ripple, c.current), _(), null == (t = u.current) || t.focus());
                    });
                return (0, m.jsx)(k.a, {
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
                    'data-test-id': S.Kq.vibeSettings.VIBE_SETTINGS_BLOCK,
                    children: (0, m.jsxs)('div', {
                        className: U().content,
                        children: [
                            (0, m.jsxs)('div', {
                                className: U().header,
                                children: [
                                    (0, m.jsx)(P.t, {
                                        variant: 'h3',
                                        size: 's',
                                        weight: 'bold',
                                        'data-test-id': S.Kq.vibeSettings.VIBE_SETTINGS_TITLE,
                                        children: (0, m.jsx)(T.A, { id: 'interface-actions.my-vibe-settings' }),
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: U().actions,
                                        children: [
                                            (0, m.jsx)(j.m, {
                                                offsetOptions: 4,
                                                placement: 'left',
                                                text: a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                children: (0, m.jsx)(B.t, {
                                                    variant: 'outline',
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    icon: (0, m.jsx)(I.t, { variant: 'reset', size: 'xxxs' }),
                                                    onClick: v,
                                                    disabled: !!i.isMyVibe,
                                                    'aria-hidden': !!i.isMyVibe,
                                                    'aria-disabled': h,
                                                    'aria-label': a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                    ref: c,
                                                    'data-test-id': S.Kq.vibeSettings.VIBE_SETTINGS_RESET_BUTTON,
                                                }),
                                            }),
                                            (0, m.jsx)(B.t, {
                                                radius: 'round',
                                                color: 'secondary',
                                                size: 'xxs',
                                                icon: (0, m.jsx)(I.t, { variant: 'close', size: 'xxs' }),
                                                onClick: r.modal.close,
                                                'aria-label': a({ id: 'interface-actions.close-my-vibe-settings' }),
                                                ref: u,
                                                'data-test-id': S.Kq.vibeSettings.VIBE_SETTINGS_CLOSE_BUTTON,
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
                F = a(8655),
                K = a(47938),
                V = a(6900),
                G = a(69704);
            let H = function (e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                    { theme: a } = (0, G.W)(),
                    i = (0, g.useRef)(a);
                ((0, g.useLayoutEffect)(() => {
                    i.current = a;
                }, [a]),
                    (0, g.useLayoutEffect)(() => {
                        if (!t || 'undefined' == typeof document) return;
                        let a = (0, V.J)(e),
                            n = () => {
                                document.body.classList.contains(a) || (0, K.Z)(e);
                            };
                        n();
                        let r = new MutationObserver(() => {
                            n();
                        });
                        return (
                            r.observe(document.body, { attributes: !0, attributeFilter: ['class'] }),
                            () => {
                                (r.disconnect(), (0, K.Z)(i.current));
                            }
                        );
                    }, [e, t]));
            };
            var Y = a(97956),
                q = a(39661),
                $ = a.n(q),
                Z = a(80822),
                X = a(37848);
            let Q = () => {
                var e;
                let {
                    user: t,
                    settings: a,
                    advertBanners: {
                        banners: { sideAdvertBanner: i },
                    },
                    freeAccess: n,
                } = (0, L.g)();
                return !!i.isVisible && (null == (e = a.browserInfo) || !e.isTouch) && (!t.isAuthorized || n.isFreeWebUser);
            };
            var J = a(61166),
                ee = a(95850);
            let et = { p1: 'bwvvu', p2: 'foom', puid1: '', puid2: '' };
            var ea = a(38744),
                ei = a.n(ea);
            let en = (0, h.PA)((e) => {
                    let { className: t, forwardRef: a, isWavePage: i } = e,
                        {
                            advertBanners: {
                                banners: { sideAdvertBanner: n },
                            },
                        } = (0, L.g)(),
                        { formatMessage: r } = (0, C.A)();
                    return (0, m.jsx)('section', {
                        className: (0, p.$)(ei().root, t, { [ei().root_vibePage]: i, [ei().root_hidden]: !n.isVisible }),
                        'aria-label': r({ id: 'advert.banner' }),
                        role: 'banner',
                        ref: a,
                        children: (0, m.jsx)('div', {
                            className: ei().contentWrapper,
                            children: (0, m.jsx)(ee.N, {
                                className: ei().content,
                                ownerId: J.P,
                                containerId: 'adfox_173831489302952769',
                                params: et,
                                onLoad: n.setType,
                                onError: n.toggleHasErrorTrue,
                                onNoAds: n.toggleNoAdsTrue,
                            }),
                        }),
                    });
                }),
                er = (0, g.forwardRef)((e, t) => (0, m.jsx)(en, { forwardRef: t, ...e }));
            var es = a(38147),
                eo = a(65523),
                el = a(49518),
                ed = a(60208);
            let ec = (0, h.PA)((e) => {
                let { className: t, productionBlockId: a, testBlockId: i, onRender: n, onNoAds: r, onError: s, isAsync: o } = e,
                    { experiments: l } = (0, L.g)(),
                    { render: d } = (0, el.s)(),
                    c = (0, ed.D)(),
                    u = (0, g.useMemo)(() => {
                        let e = l.checkExperiment(Y.z.WebNextAdvertTest, 'on'),
                            t = 'production' === c;
                        return e || !t ? i : a;
                    }, [c, l, a, i]),
                    _ = ''.concat(J.l, '_').concat(u);
                return (
                    (0, g.useEffect)(() => {
                        d(
                            {
                                blockId: u,
                                renderTo: _,
                                async: o,
                                onRender: () => {
                                    null == n || n(es.h.DIRECT);
                                },
                                onError: s,
                            },
                            () => {
                                null == r || r();
                            },
                        );
                    }, [u, _, d, n, s, r, o]),
                    (0, m.jsx)('div', { id: _, className: t, tabIndex: -1, 'aria-hidden': !0 })
                );
            });
            var eu = a(61013);
            let e_ = () => (30 * window.innerHeight) / 100,
                em = (e, t) => e > 0 && t > 0;
            var ep = a(6462),
                eh = a.n(ep);
            let ev = (0, h.PA)((e) => {
                let { className: t, children: a } = e,
                    i = (0, v.usePathname)(),
                    { formatMessage: n } = (0, C.A)(),
                    { setContentRef: r, setContentRootRef: s, setSideBannerRef: o, paywallRef: l, contentScrollRef: d } = (0, R.g)(),
                    c = (0, eo.U)(),
                    {
                        experiments: u,
                        user: _,
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: h, topAdvertBanner: x },
                        },
                    } = (0, L.g)(),
                    f = Q(),
                    N =
                        (i === W.Z.main.href || i === W.Z.video.href) &&
                        (u.checkExperiment(Y.z.WebNextNewWaveTab, 'on') || u.checkExperiment(Y.z.WebNextNewWaveTab, 'on1')),
                    A = h.isVisible && h.type === es.h.BRANDING,
                    T = x.isTouchTopAdvertEnabled && !l && !_.hasPlus && !A,
                    y = 'R-I-16641233-2',
                    S = ((e) => {
                        let [t, a] = (0, g.useState)(e_),
                            i = (0, g.useRef)(null),
                            n = (0, g.useRef)(!1),
                            r = (0, g.useRef)(e_()),
                            s = (0, g.useRef)(e_()),
                            o = (0, E.c)((e) => {
                                let t = e.scrollTop,
                                    a = e.scrollHeight,
                                    i = e.clientHeight,
                                    n = s.current,
                                    r = t <= 5;
                                if (!em(a, i)) return n;
                                let o = a - i;
                                return o <= 0 ? n : o >= n ? (r ? n : 0) : r ? n : Math.max(0, n - o);
                            }),
                            l = (0, E.c)((e) => {
                                (a(Math.round(e)), (r.current = e));
                            }),
                            d = (0, E.c)(() => {
                                s.current = e_();
                            }),
                            c = (0, E.c)((e) => {
                                let t = i.current;
                                (null !== t && cancelAnimationFrame(t),
                                    (i.current = requestAnimationFrame(() => {
                                        i.current = null;
                                        let t = o(e),
                                            a = Math.abs(t - r.current),
                                            n = s.current;
                                        (0 === t || t >= n || a >= 2) && l(t);
                                    })));
                            });
                        (0, g.useLayoutEffect)(() => {
                            if (!e) {
                                let e = e_();
                                ((s.current = e), l(e), (n.current = !1));
                                return;
                            }
                            if (n.current) return;
                            n.current = !0;
                            let t = e_();
                            return ((s.current = t), e.scrollTop <= 50) ? void l(t) : em(e.scrollHeight, e.clientHeight) ? void l(o(e)) : void l(t);
                        }, [e, l, o]);
                        let u = (0, g.useMemo)(
                            () =>
                                e
                                    ? (0, eu.A)(() => {
                                          (d(), c(e));
                                      }, 100)
                                    : null,
                            [e, c, d],
                        );
                        return (
                            (0, g.useEffect)(() => {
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
                                        let o = i.current;
                                        null !== o && (cancelAnimationFrame(o), (i.current = null));
                                        let l = e_();
                                        ((r.current = l), (s.current = l), e.removeEventListener('scroll', t), a.disconnect(), window.removeEventListener('resize', n));
                                    }
                                );
                            }, [e, c, u, d]),
                            t
                        );
                    })(d),
                    w = (0, E.c)(() => {
                        c.error('Cannot render advert banner', { adBlockId: y });
                    }),
                    B = (0, b.L)(() => {
                        if (T)
                            return (0, m.jsx)('div', {
                                className: eh().adContainer,
                                'aria-label': n({ id: 'advert.banner' }),
                                role: 'banner',
                                children: (0, m.jsx)(ec, { isAsync: !1, onError: w, productionBlockId: y, testBlockId: y, className: eh().adBanner }),
                            });
                    });
                return (0, m.jsxs)('div', {
                    className: (0, p.$)(eh().root, t, { [eh().root_newVibe]: N }),
                    ref: s,
                    children: [
                        B,
                        (0, m.jsx)('main', {
                            className: (0, p.$)(eh().main, { [eh().main_newVibe]: N, [eh().main_withSideBanner]: f, [eh().withBrandedBanner]: A }),
                            style: A ? { marginBlockStart: ''.concat(S, 'px') } : void 0,
                            ref: r,
                            children: (0, m.jsx)(g.Suspense, { children: a }),
                        }),
                        f && (0, m.jsx)(er, { className: (0, p.$)(eh().sideBanner, { [eh().sideBanner_newVibe]: N }), isWavePage: N, ref: o }),
                    ],
                });
            });
            var eb = a(87588);
            let ex = eb.f.tablet,
                eg = eb.f.xl,
                ef = (e) => window.innerWidth < (e ? eg : ex),
                eN = () => {
                    let { sideBannerRef: e } = (0, R.g)(),
                        {
                            advertBanners: {
                                banners: { sideAdvertBanner: t },
                            },
                        } = (0, L.g)(),
                        a = Q(),
                        i = e ? !!(t.isVisible && e.clientWidth) : a,
                        [n, r] = (0, g.useState)(ef(i)),
                        s = (0, g.useMemo)(
                            () =>
                                (0, eu.A)(
                                    () => {
                                        r(ef(i));
                                    },
                                    100,
                                    { trailing: !1 },
                                ),
                            [r, i],
                        );
                    return (
                        (0, g.useEffect)(
                            () => (
                                window.addEventListener('resize', s),
                                s(),
                                () => {
                                    window.removeEventListener('resize', s);
                                }
                            ),
                            [s],
                        ),
                        n
                    );
                };
            var eA = a(631);
            let eC = { pp: 'g', ps: 'clni', p2: 'joqc', puid1: '', puid2: '', puid3: '' },
                eT = 'adfox_175861261312993498';
            var ey = a(82712),
                eS = (function (e) {
                    return ((e.PLAYER = 'branded_player'), e);
                })({});
            let eE = (e) =>
                    (0, ey.m)(e) &&
                    e.type === eS.PLAYER &&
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
                        ((e) =>
                            !!('object' == typeof e && null !== e && 'advertiser' in e && 'string' == typeof e.advertiser && 'token' in e && 'string' == typeof e.token))(
                            e.payload.disclaimer,
                        )),
                ew = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i,
                eB = (0, h.PA)(() => {
                    let {
                            advertBanners: {
                                banners: { brandedPlayerBanner: e },
                            },
                        } = (0, L.g)(),
                        t = (0, E.c)(() => {
                            e.setType(es.h.BRANDING);
                        }),
                        a = (0, E.c)((t) => {
                            (0, eA.f)(t, eT, eE) &&
                                e.setData(
                                    ((e) => ({
                                        thumb: { href: e.thumb.href, width: e.thumb.width, height: e.thumb.height },
                                        progressBar: e.progressBar ? { color: ((e) => (ew.test(e) ? e : void 0))(e.progressBar.color) } : null,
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
                    return ((0, g.useEffect)(
                        () => () => {
                            e.reset();
                        },
                        [e],
                    ),
                    (0, g.useEffect)(
                        () => (
                            window.addEventListener('message', a),
                            () => {
                                window.removeEventListener('message', a);
                            }
                        ),
                        [a],
                    ),
                    e.isVisible)
                        ? (0, m.jsx)(ee.N, { ownerId: J.P, containerId: eT, params: eC, onLoad: t, onError: e.toggleHasErrorTrue, onNoAds: e.toggleNoAdsTrue })
                        : null;
                });
            var eI = a(51318),
                ek = a(17071),
                ej = a(38860),
                eP = a(5915),
                eR = a(74402),
                eO = a(56049),
                eL = a(26208),
                eM = a(43484),
                eD = a.n(eM),
                eU = a(42551),
                ez = a(24767);
            let eW = (0, h.PA)((e) => {
                    let { advertData: t } = e,
                        {
                            settings: { isMobile: a },
                        } = (0, L.g)(),
                        { formatMessage: i } = (0, C.A)(),
                        n = !!t.advertiserInfoUrl || !!t.clientLegalInfo,
                        r = (0, g.useCallback)(() => {
                            window.open(t.advertiserInfoUrl, '_blank', 'noreferrer noopener');
                        }, [t.advertiserInfoUrl]);
                    return n
                        ? (0, m.jsxs)(eU.W1, {
                              className: eD().contextMenuButton,
                              size: 'xxs',
                              icon: (0, m.jsx)(I.t, { size: 'xxs', variant: 'more', className: eD().contextMenuIcon }),
                              isMobile: a,
                              ariaLabel: i({ id: 'interface-actions.context-menu' }),
                              children: [
                                  t.clientLegalInfo && (0, m.jsx)(ez.t, { variant: 'div', size: 's', className: eD().contextMenuHeader, children: t.clientLegalInfo }),
                                  t.advertiserInfoUrl &&
                                      (0, m.jsx)(eU.Dr, {
                                          onClick: r,
                                          icon: (0, m.jsx)(I.t, { variant: 'info', size: 'xxs' }),
                                          children: (0, m.jsx)(T.A, { id: 'ads.about-advertiser' }),
                                      }),
                              ],
                          })
                        : null;
                }),
                eF = (0, h.PA)((e) => {
                    var t, a, i;
                    let { className: n } = e,
                        { advert: r } = (0, L.g)();
                    return r.isAdvertDisabled(eL.f.AUDIO) || !(r.data && r.isAudioAdvert)
                        ? null
                        : (0, m.jsx)('div', {
                              className: n,
                              children: (0, m.jsx)(eO.b, {
                                  data: r.data,
                                  mediaContent: (0, m.jsxs)('div', {
                                      className: eD().imageContainer,
                                      children: [
                                          (0, m.jsx)(eR._, {
                                              className: (0, p.$)(eD().image, { [eD().image_fallback]: !(null == (t = r.data) ? void 0 : t.iconSrc) }),
                                              'aria-hidden': !0,
                                              fit: 'cover',
                                              src: null == (a = r.data) ? void 0 : a.iconSrc,
                                              fallbackIconVariant: 'picture',
                                              alt: '',
                                          }),
                                          (0, m.jsx)(eR._, {
                                              className: eD().backgroundImage,
                                              'aria-hidden': !0,
                                              fit: 'cover',
                                              src: null == (i = r.data) ? void 0 : i.iconSrc,
                                              fallbackIconVariant: 'picture',
                                              alt: '',
                                          }),
                                          (0, m.jsx)(eW, { advertData: r.data }),
                                      ],
                                  }),
                                  linkClassName: eD().linkButton,
                              }),
                          });
                });
            var eK = a(24437),
                eV = a(44164),
                eG = a.n(eV),
                eH = a(15757),
                eY = a(12737),
                eq = a(25005),
                e$ = a(41994),
                eZ = a(27277),
                eX = a(56425),
                eQ = a(35402),
                eJ = a(13315),
                e0 = a(31941),
                e1 = a.n(e0);
            let e2 = (0, h.PA)((e) => {
                let { className: t, thumbData: a, onThumbAction: i } = e,
                    { sonataState: n } = (0, L.g)(),
                    { formatMessage: r } = (0, C.A)(),
                    [s, o] = (0, g.useState)(null),
                    [l, d] = (0, g.useState)(null),
                    c = (0, g.useRef)(null),
                    u = (0, g.useRef)(null),
                    _ = (0, E.c)(() => {
                        n.status === eZ.MT.PLAYING ? null == s || s.play() : null == s || s.pause();
                    });
                ((0, g.useEffect)(() => {
                    if (!a) return;
                    if ((0, eJ.J)(a.href)) return void d(a.href);
                    let e = eX.z[a.href];
                    e
                        ? e().then((e) => {
                              (0, eJ.J)(e) ? d(e) : d(''.concat(window.location.origin).concat(e));
                          })
                        : d(a.href);
                }, [a]),
                    (0, g.useEffect)(() => {
                        s && (s.setUseFrameInterpolation(!1), s.setRenderConfig({ devicePixelRatio: 0.1 }));
                    }, [s]),
                    (0, g.useEffect)(() => {
                        if (s)
                            return (
                                s.addEventListener('load', _),
                                () => {
                                    s.removeEventListener('load', _);
                                }
                            );
                    }, [s, _, n.status]),
                    (0, g.useEffect)(() => {
                        _();
                    }, [s, _, n.status]),
                    (0, g.useEffect)(
                        () => () => {
                            u.current && clearTimeout(u.current);
                        },
                        [],
                    ));
                let h = (0, E.c)(() => {
                        (u.current && (clearTimeout(u.current), (u.current = null)), null == i || i());
                    }),
                    v = (0, E.c)(() => {
                        i &&
                            (u.current && clearTimeout(u.current),
                            (u.current = setTimeout(() => {
                                (null == i || i(), (u.current = null));
                            }, 800)));
                    }),
                    x = (0, E.c)(() => {
                        u.current && (clearTimeout(u.current), (u.current = null));
                    }),
                    f = (0, b.L)(() => {
                        if (a)
                            return { '--thumb-width': ''.concat(a.width, 'px'), '--thumb-height': ''.concat(a.height, 'px'), '--thumb-cursor': i ? 'pointer' : 'auto' };
                    });
                return l
                    ? i
                        ? (0, m.jsx)('div', {
                              className: e1().root,
                              style: f,
                              children: (0, m.jsx)(B.t, {
                                  ref: c,
                                  className: (0, p.$)(e1().container, t),
                                  onClick: h,
                                  onMouseEnter: v,
                                  onMouseLeave: x,
                                  withRipple: !1,
                                  'aria-label': r({ id: 'branded-player.branding-integration' }),
                                  'data-test-id': S.OA.customPlayerThumb.CUSTOM_PLAYER_THUMB_BUTTON,
                                  children: (0, m.jsx)(eQ.j, { src: l, loop: !0, dotLottieRefCallback: o, layout: { align: [0, 1] } }, l),
                              }),
                          })
                        : (0, m.jsx)('div', {
                              className: e1().root,
                              style: f,
                              children: (0, m.jsx)('div', {
                                  ref: c,
                                  className: (0, p.$)(e1().container, t),
                                  children: (0, m.jsx)(eQ.j, { src: l, loop: !0, dotLottieRefCallback: o, layout: { align: [0, 1] } }, l),
                              }),
                          })
                    : null;
            });
            var e5 = a(23299),
                e8 = a(78940),
                e4 = a(30282),
                e6 = a(34194),
                e9 = a.n(e6);
            let e7 = (0, h.PA)((e) => {
                var t;
                let { modal: a, disclaimer: i } = e,
                    {
                        paywall: n,
                        experiments: r,
                        advertBanners: {
                            banners: { brandedPlayerBanner: s },
                        },
                    } = (0, L.g)(),
                    { contentRootRef: o } = (0, R.g)(),
                    { formatMessage: l } = (0, C.A)(),
                    [d, c] = (0, g.useState)(!1),
                    u = r.checkExperiment(Y.z.WebNextBrandedPlayerErids, 'on'),
                    _ = (0, e8.Z)(a.primaryHref),
                    p = (0, E.c)((e) => {
                        var t, a;
                        null == (t = (a = s.modal).onOpenChange) || t.call(a, e);
                    });
                ((e) => {
                    let { enabled: t, onChange: a } = e,
                        i = (0, v.usePathname)();
                    (0, g.useRef)(i);
                    let n = (0, E.c)(a);
                    return (
                        (0, g.useEffect)(() => {}, [t, n, i]),
                        (0, g.useEffect)(() => {
                            if (!t || !e4.NN) return;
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
                })({ enabled: s.modal.isOpened, onChange: s.modal.close });
                let h = { '--modal-bottom-offset': ''.concat(null == (t = s.data) ? void 0 : t.thumb.height, 'px') };
                return (0, m.jsxs)(k.a, {
                    size: 'fitContent',
                    placement: 'default',
                    open: s.modal.isOpened,
                    onOpenChange: p,
                    className: e9().root,
                    contentClassName: e9().modalContent,
                    portalNode: o,
                    showHeader: !1,
                    closeOnOutsidePress: !1,
                    lockScroll: !1,
                    withOverlay: !1,
                    enableSwipe: !0,
                    style: h,
                    'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL,
                    children: [
                        (0, m.jsxs)('header', {
                            children: [
                                a.imageUri &&
                                    (0, m.jsx)(eR._, { src: a.imageUri, className: e9().image, 'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL_IMAGE }),
                                (0, m.jsx)(B.t, {
                                    className: e9().closeButton,
                                    color: 'primary',
                                    variant: 'text',
                                    radius: 'round',
                                    size: 'xxs',
                                    onClick: s.modal.close,
                                    icon: (0, m.jsx)(I.t, { variant: 'close', size: 'xs' }),
                                    'aria-label': l({ id: 'interface-actions.close' }),
                                    'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL_CLOSE_BUTTON,
                                }),
                            ],
                        }),
                        (0, m.jsx)(ez.t, {
                            variant: 'span',
                            className: e9().content,
                            lineClamp: 2,
                            'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL_CONTENT_TEXT,
                            children: a.content,
                        }),
                        u &&
                            i &&
                            (0, m.jsxs)(e5.n, {
                                placement: 'top-start',
                                open: d,
                                onOpenChange: c,
                                offsetOptions: 8,
                                transform: !1,
                                children: [
                                    (0, m.jsxs)(B.t, {
                                        className: e9().advDisclaimerTrigger,
                                        variant: 'text',
                                        color: 'secondary',
                                        withHover: !1,
                                        withRipple: !1,
                                        'data-test-id': S.OA.playerBranding.ADVERT_DISCLAIMER_TRIGGER_BUTTON,
                                        children: [
                                            (0, m.jsx)(T.A, { id: 'ads.ad' }),
                                            (0, m.jsx)(I.t, { className: e9().advDisclaimerTriggerIcon, variant: 'moreOutlined', size: 'xxxs' }),
                                        ],
                                    }),
                                    (0, m.jsx)(e5.t, {
                                        className: e9().advDisclaimerPopover,
                                        children: (0, m.jsx)(ez.t, {
                                            className: e9().advDisclaimerText,
                                            variant: 'p',
                                            type: 'text',
                                            size: 'xs',
                                            weight: 'medium',
                                            'data-test-id': S.OA.playerBranding.ADVERT_DISCLAIMER_TEXT,
                                            children: (0, m.jsx)(T.A, { id: 'ads.disclaimer', values: { advertiser: i.advertiser, eridToken: i.token } }),
                                        }),
                                    }),
                                ],
                            }),
                        (0, m.jsxs)('div', {
                            className: e9().actions,
                            children: [
                                (0, m.jsx)(B.t, {
                                    size: 's',
                                    color: 'primary',
                                    variant: 'default',
                                    radius: 'xxxl',
                                    onClick: _,
                                    className: e9().button,
                                    'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL_PRIMARY_BUTTON,
                                    children: (0, m.jsx)(ez.t, {
                                        variant: 'span',
                                        size: 'm',
                                        lineClamp: 1,
                                        children: (0, m.jsx)(T.A, { id: 'branded-player.to-website' }),
                                    }),
                                }),
                                a.shouldShowSecondaryButton &&
                                    (0, m.jsx)(B.t, {
                                        size: 's',
                                        color: 'secondary',
                                        variant: 'default',
                                        radius: 'xxxl',
                                        onClick: n.openModal,
                                        className: e9().button,
                                        'data-test-id': S.OA.playerBranding.BRANDED_PLAYER_MODAL_SECONDARY_BUTTON,
                                        children: (0, m.jsx)(ez.t, {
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
            var e3 = a(91467),
                te = a(97361),
                tt = a(9630),
                ta = a(49393),
                ti = a(11518),
                tn = a.n(ti),
                tr = a(27723),
                ts = a(54965),
                to = a(91641),
                tl = a(39901),
                td = a.n(tl);
            let tc = (e) => {
                let { progress: t, position: a, duration: i, timecodeClassName: n, currentTimecodeClassName: r, progressElementWidth: s, shouldHoldTimecode: o } = e,
                    l = (0, te.P)(a),
                    d = (0, te.P)(i),
                    c = (0, g.useRef)(null),
                    [u, _] = (0, g.useState)(0),
                    h = (0, ts.E)(Math.round(i), Math.round(i));
                (0, g.useEffect)(() => {
                    c.current && _(Math.round(c.current.getBoundingClientRect().width));
                }, [h.length, s]);
                let v = Math.round((t / 100) * s),
                    x = 0 !== s ? s - u : 0,
                    f = Math.min(Math.max(v - u / 2, 0), x),
                    N = (0, b.L)(() => {
                        if (!o) return { '--timecode-position': ''.concat(f, 'px') };
                    });
                return (0, m.jsxs)(m.Fragment, {
                    children: [
                        (0, m.jsx)(to.d, {
                            role: 'text',
                            'aria-label': d,
                            value: h,
                            variant: 'end',
                            className: (0, p.$)(td().timecode, n, td().timecode_end, { [td().timecode_end_hidden]: !(v < x - u / 2) }),
                        }),
                        (0, m.jsx)(to.d, {
                            role: 'text',
                            'aria-label': l,
                            style: N,
                            ref: c,
                            value: (0, ts.E)(Math.round(a), Math.round(i)),
                            variant: 'start',
                            className: (0, p.$)(td().timecode, td().timecode_current, n, r, {
                                [td().timecode_current_animation]: u > 0,
                                [td().timecode_current_hidden]: o && !(v > 2 * u),
                            }),
                        }),
                    ],
                });
            };
            var tu = a(85737),
                t_ = a.n(tu);
            let tm = (0, h.PA)((e) => {
                    let { progress: t, position: a, duration: i, progressElementWidth: n, hasCustomThumb: r, customThumbHeight: s } = e,
                        { experiments: o } = (0, L.g)();
                    return o.checkExperiment(Y.z.WebNextPlayerTimecodeTooltip, 'on')
                        ? (0, m.jsx)(tr.u, {
                              className: (0, p.$)(t_().timecodeTooltip, t_().important),
                              progress: t,
                              position: a,
                              duration: i,
                              progressElementWidth: n,
                              offset: s,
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
                    var t, a, i, n, r, s, o;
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
                        f = (0, tt.e)(),
                        N = null == f ? void 0 : f.getState(x),
                        A = (0, g.useRef)(!1),
                        {
                            advert: T,
                            sonataState: y,
                            settings: w,
                            advertBanners: {
                                banners: { brandedPlayerBanner: B },
                            },
                        } = (0, L.g)(),
                        { formatMessage: I } = (0, C.A)(),
                        k = (0, e3.r)(),
                        [j, P] = (0, g.useState)(y.position),
                        [R, O] = (0, g.useState)(y.duration),
                        M = (0, te.P)(Math.round(null != j ? j : 0)),
                        D = j && R ? (100 * Math.min(j, R)) / R : 0,
                        U = (0, g.useRef)(null),
                        [z, W] = (0, g.useState)(0),
                        F = z > 0,
                        { state: K, toggleTrue: V, toggleFalse: G } = (0, eq.e)(!1),
                        { state: H, toggleTrue: Y, toggleFalse: q } = (0, eq.e)(!1),
                        { isVisibilityRestored: $ } = (() => {
                            let { state: e, toggleTrue: t, toggleFalse: a } = (0, eq.e)(!1);
                            return (
                                (0, g.useEffect)(() => {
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
                                (0, g.useEffect)(() => {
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
                            return B.isVisible && (null == (e = B.data) ? void 0 : e.thumb)
                                ? { thumb: B.data.thumb, onThumbAction: B.modal.open }
                                : w.selectedThumbId && w.selectedThumbId !== ta.T.DEFAULT
                                  ? { thumb: null == (t = (0, eX.r)(I).get(w.selectedThumbId)) ? void 0 : t.thumb }
                                  : void 0;
                        });
                    ((0, g.useEffect)(() => {
                        (null == f ? void 0 : f.state.playerState.status.value) === eZ.MT.PLAYING && q();
                    }, [q, null == f ? void 0 : f.state.playerState.status.value]),
                        (0, g.useEffect)(() => {
                            let e = null == f ? void 0 : f.state.queueState.currentEntity.onChange(Y);
                            return (
                                q(),
                                () => {
                                    null == e || e();
                                }
                            );
                        }, [Y, q, null == f ? void 0 : f.state.queueState.currentEntity]));
                    let X = (0, E.c)((e, t) => {
                            T.isAdvertShown || ((A.current = !t), t ? null == f || f.setProgress(e, x) : P(e));
                        }),
                        Q = (0, E.c)((e, t) => {
                            null !== e && null !== t && (e === 1 / 0 ? (O(0), P(0)) : (O(e), A.current || P(t)));
                        });
                    ((0, g.useEffect)(() => {
                        x || Q(y.duration, y.position);
                    }, [y.duration, y.position, Q, x]),
                        (0, g.useEffect)(() => {
                            var e;
                            if (!x) return;
                            let t =
                                null == N || null == (e = N.playerState)
                                    ? void 0
                                    : e.progress.onChange((e) => {
                                          e && Q(e.duration, e.position);
                                      });
                            return () => {
                                null == t || t();
                            };
                        }, [x, null == N || null == (t = N.playerState) ? void 0 : t.progress, Q]),
                        (0, g.useEffect)(() => {
                            var e;
                            let t =
                                null == k || null == (e = k.audioAdvertPlayback)
                                    ? void 0
                                    : e.state.playerState.progress.onChange((e) => {
                                          e && T.isAdvertShown && Q(e.duration, e.position);
                                      });
                            return () => {
                                null == t || t();
                            };
                        }, [null == k || null == (a = k.audioAdvertPlayback) ? void 0 : a.state.playerState.progress, Q, T.isAdvertShown]));
                    let J = (D / 100) * z - 6;
                    (0, g.useEffect)(() => {
                        let e = new ResizeObserver(() => {
                            var e, t;
                            W(Math.round(null != (t = null == (e = U.current) ? void 0 : e.clientWidth) ? t : 0));
                        });
                        return (
                            U.current && e.observe(U.current),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, []);
                    let ee = {
                        '--size-thumb': ''.concat(12, 'px'),
                        '--track-progress': ''.concat(D, '%'),
                        '--thumb-position': ''.concat(J, 'px'),
                        '--progress-bar-color': B.isVisible ? (null == (n = B.data) || null == (i = n.progressBar) ? void 0 : i.color) : void 0,
                        ...((H || $) && { '--transition-disabled': 'none' }),
                    };
                    return (0, m.jsxs)('div', {
                        className: (0, p.$)(tn().root, { [tn().root_focusVisible]: K, [tn().root_isPlayingTrack]: !T.isAdvertShown }),
                        style: ee,
                        'data-test-id': S.Kq.changeTimecode.TIMECODE_WRAPPER,
                        children: [
                            !c &&
                                v &&
                                F &&
                                (0, m.jsx)(tm, {
                                    progress: D,
                                    position: null != j ? j : 0,
                                    duration: null != R ? R : 0,
                                    progressElementWidth: z,
                                    hasCustomThumb: !!Z,
                                    customThumbHeight: null != (o = null == Z || null == (r = Z.thumb) ? void 0 : r.height) ? o : 0,
                                }),
                            (0, m.jsx)('div', { ref: U, className: (0, p.$)(tn().progressbar, u) }),
                            F && !Z && (0, m.jsx)('div', { className: (0, p.$)(tn().thumb, _) }),
                            Z &&
                                (0, m.jsx)(e2, {
                                    className: tn().brandedThumb,
                                    thumbData: null == Z ? void 0 : Z.thumb,
                                    onThumbAction: null == Z ? void 0 : Z.onThumbAction,
                                }),
                            (null == (s = B.data) ? void 0 : s.modal) && (0, m.jsx)(e7, { modal: B.data.modal, disclaimer: B.data.disclaimer }),
                            (0, m.jsx)(e$.A, {
                                'aria-valuetext': M,
                                onClick: G,
                                onBlur: G,
                                onFocus: V,
                                className: (0, p.$)(tn().slider, tn().important, l),
                                disabled: d || T.isAdvertShown,
                                'aria-label': I({ id: 'player-actions.timecode-control' }),
                                showThumbVariant: h,
                                onChange: X,
                                maxValue: R ? Math.round(R) : 0,
                                mode: 'deferred',
                                value: Math.round(null != j ? j : 0),
                                trackSize: 's',
                                thumbSize: 's',
                                'data-test-id': S.Kq.changeTimecode.TIMECODE_SLIDER,
                            }),
                            (0, m.jsx)('div', { className: tn().backgroundProgressbar }),
                        ],
                    });
                });
            var th = a(59717),
                tv = a(86200),
                tb = a(8641),
                tx = a(17743),
                tg = a(16208),
                tf = a(48215),
                tN = a(15232),
                tA = a(11534),
                tC = a(52726),
                tT = a(35262),
                ty = a(81877),
                tS = a(49738),
                tE = a(63955),
                tw = a(64014),
                tB = a(64546),
                tI = a(23985),
                tk = a(92644),
                tj = a(52032),
                tP = a.n(tj);
            let tR = (e) => {
                    let { className: t, ariaLabel: a, onClick: i, forwardRef: n } = e;
                    return (0, m.jsx)('div', {
                        ref: n,
                        className: (0, p.$)(tP().root, t),
                        children: (0, m.jsx)(B.t, {
                            className: tP().button,
                            radius: 'round',
                            size: 's',
                            color: 'secondary',
                            withRipple: !1,
                            'aria-label': a,
                            icon: (0, m.jsx)(I.t, { variant: 'fullscreen', size: 'xs' }),
                            onClick: i,
                            'data-test-id': S.e8.player.FULLSCREEN_PLAYER_BUTTON,
                        }),
                    });
                },
                tO = (0, g.forwardRef)((e, t) => (0, m.jsx)(tR, { forwardRef: t, ...e }));
            // for PulseSync: BEGIN native pulseSyncPlayerTooltip helper
            var pulseSyncPlayerTooltip = a(94398);
            // for PulseSync: END native pulseSyncPlayerTooltip helper
            var tL = a(58292),
                tM = a(4887),
                tD = a.n(tM);
            // for PulseSync: BEGIN native pulseSyncPlayerReact helper
            const pulseSyncPlayerReact = g;
            // for PulseSync: END native pulseSyncPlayerReact helper
            // for PulseSync: BEGIN native pulseSyncPlayerJsx helper
            const pulseSyncPlayerJsx = m;
            // for PulseSync: END native pulseSyncPlayerJsx helper
            // for PulseSync: BEGIN native pulseSyncPlayerIntl helper
            const pulseSyncPlayerIntl = C;
            // for PulseSync: END native pulseSyncPlayerIntl helper
            // for PulseSync: BEGIN native pulseSyncPlayerButton helper
            const pulseSyncPlayerButton = B;
            // for PulseSync: END native pulseSyncPlayerButton helper
            // for PulseSync: BEGIN native pulseSyncPlayerIcon helper
            const pulseSyncPlayerIcon = I;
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
                    : window.musicDesktop?.pulsesync?.station?.selectSpeaker?.(e);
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
                    [castEnabled, setCastEnabled] = (0, pulseSyncPlayerReact.useState)(pulseSyncIsYandexStationCastEnabled),
                    castSelectionRef = (0, pulseSyncPlayerReact.useRef)(0),
                    I = (0, pulseSyncPlayerReact.useRef)(null),
                    w = (0, pulseSyncPlayerReact.useRef)(null),
                    castFrameRef = (0, pulseSyncPlayerReact.useRef)(null),
                    M = (0, pulseSyncPlayerReact.useCallback)(() => {
                        cancelAnimationFrame(castFrameRef.current);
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
                        cancelAnimationFrame(castFrameRef.current);
                        castFrameRef.current = requestAnimationFrame(() => {
                            if (!I.current || !pulseSyncIsYandexStationCastEnabled()) return;
                            B();
                            l(!0);
                        });
                    }, [B]),
                    V = (0, pulseSyncPlayerReact.useCallback)(() => {
                        r ? M() : O();
                    }, [r, M, O]);
                (0, pulseSyncPlayerReact.useEffect)(() => {
                    if (!castEnabled) return;
                    const station = window.musicDesktop?.pulsesync?.station;
                    let current = true,
                        receivedState = false,
                        activeSpeakerId;
                    const applyState = (state) => {
                        if (!current || !pulseSyncIsYandexStationCastEnabled()) return;
                        receivedState = true;
                        pulseSyncApplyYandexStationState(state, {
                            setActiveSpeakerId: b,
                            setDeviceRows: y,
                            setDevicesLoaded: S,
                            setDevicesLoading: P,
                        });
                    };
                    const onConnectionChange = (event) => {
                        if (!current || !pulseSyncIsYandexStationCastEnabled()) return;
                        activeSpeakerId = event.detail?.activeSpeakerId ?? null;
                        b(activeSpeakerId);
                    };
                    window.addEventListener('pulse-sync-yandex-station-cast-change', onConnectionChange);
                    const unsubscribe = station?.onState?.(applyState);
                    const loadDevices = async () => {
                        try {
                            const state = await station?.getState?.();
                            if (!current || receivedState || !pulseSyncIsYandexStationCastEnabled()) return;
                            applyState(state);
                            if (activeSpeakerId !== undefined) b(activeSpeakerId);
                            if (!state) S(true);
                        } catch (error) {
                            if (!current || receivedState || !pulseSyncIsYandexStationCastEnabled()) return;
                            console.warn('Failed to load Yandex Station cast devices', error);
                            S(true);
                            P(false);
                        }
                    };
                    void loadDevices();
                    return () => {
                        current = false;
                        castSelectionRef.current += 1;
                        window.removeEventListener('pulse-sync-yandex-station-cast-change', onConnectionChange);
                        unsubscribe?.();
                    };
                }, [castEnabled]);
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
                        e({}),
                        () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', e);
                        }
                    );
                }, [M]);
                (0, pulseSyncPlayerReact.useEffect)(() => () => {
                    clearTimeout(w.current);
                    cancelAnimationFrame(castFrameRef.current);
                }, []);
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
                              (0, pulseSyncPlayerJsx.jsx)(pulseSyncPlayerButton.t, {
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
                                      : (0, pulseSyncPlayerJsx.jsx)(pulseSyncPlayerIcon.t, {
                                            variant: 'cast',
                                            size: 'xs',
                                        }),
                                  'aria-expanded': r,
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
                                                                      isDisabled = t || !!x || !selectionTarget,
                                                                      isConnected = e.isThisDevice ? !g : !!r && g === r,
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
                                                                                              : window.musicDesktop?.pulsesync?.station?.clearSpeaker?.())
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
                                                                          (0, pulseSyncPlayerJsx.jsxs)('div', {
                                                                              style: {
                                                                                  display: 'flex',
                                                                                  alignItems: 'flex-start',
                                                                                  flexDirection: 'column',
                                                                                  minWidth: 0,
                                                                                  flex: '1 1 auto',
                                                                              },
                                                                              children: [
                                                                                  (0, pulseSyncPlayerJsx.jsxs)('span', {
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
            let tU = (0, h.PA)((e) => {
                var t;
                // for PulseSync: BEGIN register player-bar rerender callbacks for live mod preferences
                const [, forcePlayerBarRerender] = (0, g.useReducer)((revision) => revision + 1, 0);
                (0, g.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'playerBarButtons') forcePlayerBarRerender();
                    };
                    pulseSyncPlayerBarRefreshers.add(forcePlayerBarRerender);
                    window.forcePlayerBarRerender = pulseSyncRefreshPlayerBars;
                    window.addEventListener('pulse-sync-yandex-station-cast-setting-change', forcePlayerBarRerender);
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    document.addEventListener('pulsesync:runtime-ready', forcePlayerBarRerender);
                    forcePlayerBarRerender();
                    return () => {
                        document.removeEventListener('pulsesync:runtime-ready', forcePlayerBarRerender);
                        document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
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
                        onLikeClick: s,
                        onDislikeClick: o,
                        renderSonataControls: l,
                        withLike: d,
                        withDislike: c,
                        withExtraControls: u,
                        withFullscreen: _,
                        withContextMenu: h = !0,
                        withTrackAndArtistLinks: v = !0,
                        sonataPlaybackId: x,
                        sonataVolume: f,
                    } = e,
                    {
                        user: N,
                        sonataState: A,
                        fullscreenPlayer: y,
                        settings: { isMobileLandscapeHeight: k },
                        advert: R,
                        track: O,
                        experiments: M,
                    } = (0, L.g)(),
                    [D, U] = (0, g.useState)(!1),
                    [z, W] = (0, g.useState)(!1),
                    // for PulseSync: BEGIN player download filename, progress state and desktop download action
                    [downloadSnapshot, setDownloadSnapshot] = (0, g.useState)(null),
                    downloadProgress = i?.id != null && downloadSnapshot?.trackId === i.id ? downloadSnapshot.progress : 0,
                    trackDownloadName = (0, g.useMemo)(() => {
                        const artists = (i?.artists ?? []).map((artist) => artist.name).filter(Boolean).join(', ');
                        return [artists, i?.title].filter(Boolean).join(' — ');
                    }, [i]),
                    onDownloadClick = (0, g.useCallback)(() => {
                        if (i?.id) window.musicDesktop?.pulsesync?.downloads?.track?.(i.id, trackDownloadName);
                    }, [i, trackDownloadName]),
                    // for PulseSync: END player download filename, progress state and desktop download action
                    { formatMessage: F } = (0, C.A)(),
                    K = _ && !A.isGenerativeContext,
                    V = A.canSpeed && (null == i ? void 0 : i.supportsSpeedControl),
                    G = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (t = i.mainAlbum) ? void 0 : t.isPodcast),
                    H = null == i ? void 0 : i.isTrackAudiobook,
                    q = (0, tb.d)(),
                    $ = (0, tk.K)(i),
                    Z = (0, E.c)(() => {
                        O.open({ trackId: null == i ? void 0 : i.id, albumId: null == i ? void 0 : i.albumId });
                    }),
                    X = (0, E.c)((e) => {
                        e.stopPropagation();
                    }),
                    Q = (0, E.c)(async (e) => {
                        await q(A, e, x);
                    }),
                    J = (0, E.c)((e) => {
                        let t = e.target,
                            a = t instanceof Element && ['DIV', 'SECTION', 'SPAN'].includes(t.tagName);
                        i && K && a && !R.isAdvertShown && y.showFullscreenPlayerModal();
                    }),
                    ee = (0, E.c)((e) => {
                        if (!A.isGenerativeContext && i) {
                            if (((0, w.P)(e, tD().ripple), 2 === e.detail)) {
                                (O.close(), J(e));
                                return;
                            }
                            _ && 1 === e.detail && (null == i ? void 0 : i.hasTrackLink) && !y.isOpened && Z();
                        }
                    }),
                    // for PulseSync: BEGIN load, prefetch and restore fallback synchronized lyrics in the player bar
                    sonataRuntimeState = (0, tt.e)(),
                    syncLyrics = y.syncLyrics,
                    trackId = i?.id,
                    nativeLyricsAvailable = !!(i?.isSyncLyricsAvailable || i?.isSyncLyricsAvailableWithOfflineFeature || i?.hasSyncLyrics),
                    cachedLyricsAvailable = !!trackId && syncLyrics.hasLyricsForTrack(trackId),
                    syncLyricsAvailable = nativeLyricsAvailable || cachedLyricsAvailable,
                    isCurrentLyricsTrack = !!trackId && String(syncLyrics.currentTrackId) === String(trackId),
                    hasDisplayedLyrics = isCurrentLyricsTrack && syncLyrics.isResolved && !!syncLyrics.lines?.length,
                    lrclibSyncLyricsEffect =
                        ((0, g.useEffect)(() => {
                            if (!trackId || i?.isNonMusic) return;
                            let lrclibEnabled = true;
                            try {
                                lrclibEnabled = window.nativeSettings?.get('modSettings.lrclib.useText') !== false;
                            } catch (_error) {}
                            if (!isCurrentLyricsTrack && (syncLyricsAvailable || lrclibEnabled || i.trackSource === 'UGC')) {
                                void syncLyrics.getData(trackId);
                            } else if (cachedLyricsAvailable && !hasDisplayedLyrics && !syncLyrics.isLoadingForTrack(trackId)) {
                                void syncLyrics.getData(trackId);
                            }
                        }, [trackId, i?.isNonMusic, i?.trackSource, isCurrentLyricsTrack, syncLyricsAvailable, cachedLyricsAvailable, hasDisplayedLyrics, syncLyrics]),
                        null),
                    prefetchSyncLyricsEffect =
                        ((0, g.useEffect)(() => {
                            void syncLyrics.prefetchNextTrack(sonataRuntimeState);
                        }, [trackId, syncLyrics, sonataRuntimeState]),
                        null),
                    restoreSyncLyricsEffect =
                        ((0, g.useEffect)(() => {
                            if (!isCurrentLyricsTrack || syncLyrics.isLoadingForTrack(trackId)) return;
                            if (syncLyrics.isRejected || syncLyrics.hasInvalidLyrics) {
                                y.autoHideSyncLyrics(trackId);
                            } else if (hasDisplayedLyrics) {
                                y.restoreSyncLyricsForTrack(trackId);
                            }
                        }, [trackId, isCurrentLyricsTrack, syncLyrics.isLoading, syncLyrics.isRejected, syncLyrics.hasInvalidLyrics, hasDisplayedLyrics, syncLyrics, y]),
                        null),
                    // for PulseSync: END load, prefetch and restore fallback synchronized lyrics in the player bar
                    et = (0, g.useCallback)(
                        (e) => {
                            let { isPopoverEnabled: t } = e,
                                a = ''.concat(F({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(F({ id: 'warning-messages.can-break-accessibility' })),
                                n = t ? void 0 : y.showSyncLyrics;
                            return (0, m.jsx)(B.t, {
                                radius: 'round',
                                size: 'xxxs',
                                variant: 'text',
                                // for PulseSync: BEGIN enable and expose the player-bar lyrics button for fallback results
                                disabled: !syncLyricsAvailable || k,
                                'aria-hidden': !syncLyricsAvailable,
                                // for PulseSync: END enable and expose the player-bar lyrics button for fallback results
                                withRipple: !1,
                                'aria-label': a,
                                icon: (0, m.jsx)(I.t, { variant: 'syncLyrics', size: 'xs' }),
                                onClick: n,
                                'data-test-id': S.e8.player.PLAYERBAR_DESKTOP_SYNC_LYRICS_BUTTON,
                            });
                        },
                        // for PulseSync: BEGIN refresh player-bar lyrics controls when fallback availability changes
                        [F, y.showSyncLyrics, syncLyricsAvailable, k],
                        // for PulseSync: END refresh player-bar lyrics controls when fallback availability changes
                    ),
                    ea = (0, g.useMemo)(
                        () =>
                            (null == i ? void 0 : i.isNonMusic) || R.isAdvertShown
                                ? null
                                : N.isAuthorized && !N.hasPlus
                                  ? (0, m.jsx)(tC.S, { placement: 'top', textVariant: 'sync-lyrics', renderChildren: et })
                                  : (0, m.jsx)(tE.Z, { isEnabled: !N.isAuthorized, placement: 'top', textVariant: 'sync-lyrics', renderChildren: et }),
                        [null == i ? void 0 : i.isNonMusic, R.isAdvertShown, N.isAuthorized, et, N.hasPlus],
                    ),
                    ei = (0, g.useCallback)(
                        (e) => {
                            let { isPopoverEnabled: t } = e,
                                a = t ? void 0 : y.showPlayQueue;
                            return (0, m.jsx)(B.t, {
                                radius: 'round',
                                size: 'xxxs',
                                variant: 'text',
                                disabled: !i,
                                withRipple: !1,
                                'aria-label': F({ id: 'play-queue.title' }),
                                icon: (0, m.jsx)(I.t, { variant: 'playQueue', size: 'xs' }),
                                onClick: a,
                                'data-test-id': S.e8.player.PLAYERBAR_DESKTOP_PLAY_QUEUE_BUTTON,
                            });
                        },
                        [i, y.showPlayQueue, F],
                    ),
                    en = (0, g.useMemo)(
                        () => (R.isAdvertShown ? null : (0, m.jsx)(tE.Z, { isEnabled: !N.isAuthorized, placement: 'top', textVariant: 'openQueue', renderChildren: ei })),
                        [R.isAdvertShown, N.isAuthorized, ei],
                    ),
                    er = (0, g.useMemo)(() => {
                        if (h && i && !A.isGenerativeContext && !R.isAdvertShown)
                            return (0, m.jsx)('div', {
                                onDoubleClick: X,
                                children: (0, m.jsx)(tA._, {
                                    track: i,
                                    placement: 'top',
                                    className: tD().trackContextMenuIcon,
                                    open: D,
                                    onOpenChange: U,
                                    icon: (0, m.jsx)(I.t, { size: 'xxs', variant: 'more' }),
                                    size: 'xs',
                                    'data-test-id': S.e8.player.PLAYERBAR_DESKTOP_CONTEXT_MENU_BUTTON,
                                }),
                            });
                    }, [R.isAdvertShown, i, X, D, A.isGenerativeContext, h]),
                    es = (0, g.useMemo)(
                        () =>
                            i
                                ? H
                                    ? (0, m.jsx)(tg.Z, {
                                          afterTitle: er,
                                          explicitSize: 'xxxs',
                                          track: i,
                                          withAuthor: !0,
                                          withSecondaryColor: !0,
                                          withArtistLink: v,
                                          withContextMenuArtists: !0,
                                      })
                                    : G
                                      ? (0, m.jsx)(tf.w, {
                                            afterTitle: er,
                                            explicitSize: 'xxxs',
                                            track: i,
                                            withDate: !1,
                                            withSecondaryColor: !0,
                                            withPodcastName: !0,
                                            withAlbumTitleLink: v,
                                        })
                                      : (0, m.jsx)(tN.j, {
                                            afterTitle: er,
                                            track: i,
                                            withSecondaryColor: !0,
                                            withAlbumLink: !1,
                                            withTrackLink: v && !A.isGenerativeContext,
                                            withArtistLink: v,
                                            withContextMenuArtists: !0,
                                        })
                                : null,
                        [er, i, H, G, A.isGenerativeContext, v],
                    ),
                    eo = (0, b.L)(() =>
                        l
                            ? l({ isMobile: !1, entityMeta: i })
                            : (0, m.jsx)(tx.$, {
                                  className: (0, p.$)(tD().sonataControls, tD().important),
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
                                    children: (0, m.jsx)(B.t, {
                                        className: tD().settingsButton,
                                        radius: 'round',
                                        size: 'xxxs',
                                        variant: 'text',
                                        withRipple: !1,
                                        'aria-label': label,
                                        icon: (0, m.jsx)(I.t, {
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
                (0, g.useEffect)(() => {
                    setDownloadSnapshot(null);
                    if (!trackId) return;
                    const unsubscribe = window.musicDesktop?.pulsesync?.downloads?.onProgress?.((progressId, progress) => {
                        if (progressId === `trackDownload|${trackId}`) setDownloadSnapshot({ trackId, progress });
                    });
                    return () => unsubscribe?.();
                }, [trackId]);
                // for PulseSync: BEGIN subscribe to the current track quality
                const [qualitySnapshot, setQualitySnapshot] = (0, g.useState)(null),
                    parsedTrackQualityInfo =
                        trackId != null && String(qualitySnapshot?.trackId) === String(trackId) ? qualitySnapshot.info : null,
                    trackQualityMark = window.SHOW_CODEC_INSTEAD_OF_QUALITY_MARK?.() ? parsedTrackQualityInfo?.codec : parsedTrackQualityInfo?.quality;
                (0, g.useEffect)(() => {
                    let unsubscribe;
                    const subscribe = () => {
                        if (unsubscribe || !sonataRuntimeState) return;
                        unsubscribe = window.PulseSyncTrackQuality?.subscribeToCurrentTrack(sonataRuntimeState, (info, trackId) => {
                            setQualitySnapshot({ info, trackId });
                        });
                    };
                    document.addEventListener('pulsesync:runtime-ready', subscribe);
                    subscribe();
                    return () => {
                        document.removeEventListener('pulsesync:runtime-ready', subscribe);
                        unsubscribe?.();
                    };
                }, [sonataRuntimeState]);
                // for PulseSync: END subscribe to the current track quality
                // for PulseSync WebHost: END player button layout, addon slots, download progress and audio quality state
                return (0, m.jsx)('section', {
                    style: R.isAdvertShown ? void 0 : $,
                    className: (0, p.$)(tD().root, tD().important, a, { [tD().root_interactive]: _ }),
                    'data-test-id': S.e8.player.PLAYERBAR_DESKTOP,
                    'aria-labelledby': tI.Dc,
                    children: (0, m.jsxs)('div', {
                        className: tD().playerBar,
                        children: [
                            !A.isGenerativeContext &&
                                (0, m.jsx)(tp, {
                                    sliderClassName: tD().slider,
                                    progressbarClassName: tD().progressBar,
                                    thumbClassName: tD().thumb,
                                    disabled: !i,
                                    isMobile: !1,
                                    withTimecode: !0,
                                    sonataPlaybackId: x,
                                }),
                            (0, m.jsxs)('div', {
                                className: (0, p.$)(tD().player, { [tD().player_disabled]: !i }),
                                children: [
                                    _ && (0, m.jsx)('div', { onClick: ee, className: tD().triggerModal }),
                                    (0, m.jsx)(eY.t, {
                                        children: (0, m.jsx)(P.t, { variant: 'h3', id: tI.Dc, children: (0, m.jsx)(T.A, { id: 'a11y-regions.player' }) }),
                                    }),
                                    (0, m.jsx)('div', {
                                        className: tD().info,
                                        children: (0, m.jsx)('div', {
                                            className: tD().infoCard,
                                            children:
                                                i &&
                                                !R.isAdvertShown &&
                                                (0, m.jsxs)(m.Fragment, {
                                                    children: [
                                                        (0, m.jsxs)(eH.t, {
                                                            radius: 's',
                                                            className: tD().coverContainer,
                                                            'data-test-id': S.e8.player.PLAYERBAR_DESKTOP_COVER_CONTAINER,
                                                            children: [
                                                                (0, m.jsx)(ty.B, {
                                                                    className: tD().cover,
                                                                    src: i.coverUri,
                                                                    size: 100,
                                                                    fit: 'cover',
                                                                    withAvatarReplace: !0,
                                                                }),
                                                                K &&
                                                                    (0, m.jsxs)(j.m, {
                                                                        placement: 'top',
                                                                        offsetOptions: 4,
                                                                        children: [
                                                                            (0, m.jsx)(tO, {
                                                                                ariaLabel: F({ id: 'player-actions.fullscreen-button' }),
                                                                                onClick: y.showFullscreenPlayerModal,
                                                                            }),
                                                                            (0, m.jsx)(j.Z, { children: (0, m.jsx)(T.A, { id: 'player-actions.fullscreen' }) }),
                                                                        ],
                                                                    }),
                                                            ],
                                                        }),
                                                        (0, m.jsx)('div', { className: tD().description, children: es }),
                                                    ],
                                                }),
                                        }),
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: (0, p.$)(tD().sonata, { [tD().sonata_withReversedControls]: el }),
                                        children: [
                                            d &&
                                                (0, m.jsx)(tB.WithOffline, {
                                                    fallback: (0, m.jsx)(tS.c, { disabled: !i || R.isAdvertShown, isLiked: n, onClick: s, iconSize: 'xs' }),
                                                }),
                                            eo,
                                            c &&
                                                (0, m.jsx)(tB.WithOffline, {
                                                    fallback: (0, m.jsx)(tT._, { disabled: !i || R.isAdvertShown, isDisliked: r, onClick: o, iconSize: 'xs' }),
                                                }),
                                            // for PulseSync: BEGIN show room or remote-device text in the existing player status position
                                            (0, m.jsx)(pulseSyncControlStatus.S, {}),
                                            // for PulseSync: END show room or remote-device text in the existing player status position
                                        ],
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: tD().meta,
                                        children: [
                                            u &&
                                                !A.isGenerativeContext &&
                                                !R.isAdvertShown &&
                                                (0, m.jsxs)(m.Fragment, {
                                                    // for PulseSync WebHost: BEGIN inject native addon items into the player-bar button group
                                                    children: pulseSyncInjectPlayerBarButtons([
                                                        V && (0, m.jsx)(tw.i, { iconSize: 'l' }),
                                                        ea,
                                                        // for PulseSync: BEGIN player-bar cast, download and audio quality controls
                                                        (0, m.jsx)(pulseSyncYandexStationCastControl, {
                                                            buttonClassName: tD().settingsButton,
                                                            disabled: R.isAdvertShown,
                                                        }),
                                                        en,
                                                        (0, m.jsx)(pulseSyncPlayerTooltip.k, {
                                                            title: 'Скачать трек в файл',
                                                            description: trackId
                                                                ? 'Скачать трек в читаемый файл на вашем ПК'
                                                                : 'Не удалось получить данные о треке',
                                                            children: (0, m.jsx)(B.t, {
                                                                className: tD().settingsButton,
                                                                radius: 'round',
                                                                size: 'xxxs',
                                                                variant: 'text',
                                                                withRipple: !1,
                                                                'aria-label': 'Скачать трек в файл',
                                                                disabled: !trackId,
                                                                onClick: onDownloadClick,
                                                                icon: (0, m.jsxs)('span', {
                                                                    style: { display: 'flex', position: 'relative' },
                                                                    children: [
                                                                        (0, m.jsx)(I.t, { variant: 'download', size: 'xxs', style: { width: '100%', height: '100%' } }),
                                                                        (0, m.jsx)('span', {
                                                                            style: {
                                                                                position: 'absolute',
                                                                                insetInline: '0.125rem',
                                                                                insetBlockEnd: 0,
                                                                                pointerEvents: 'none',
                                                                                backgroundColor: 'var(--ym-controls-color-secondary-text-enabled)',
                                                                                transformOrigin: 'left',
                                                                                transform: `scaleX(${Math.min(100, Math.max(0, downloadProgress)) / 100})`,
                                                                                transition: 'transform 0.3s, opacity 0.3s linear 0.5s',
                                                                                opacity: downloadProgress >= 0 && downloadProgress < 100 ? 1 : 0,
                                                                                height: '0.125rem',
                                                                                borderRadius: '10px',
                                                                            },
                                                                        }),
                                                                    ],
                                                                }),
                                                            }),
                                                        }),
                                                        (0, m.jsx)(pulseSyncPlayerTooltip.k, {
                                                            title: 'Качество трека',
                                                            description: parsedTrackQualityInfo?.label ?? 'Не удалось получить качество трека',
                                                            children: (0, m.jsx)('div', {
                                                                children: (0, m.jsx)(tL.p$, {
                                                                    placement: 'bottom',
                                                                    open: z,
                                                                    onOpenChange: W,
                                                                    // for PulseSync: BEGIN display the configured codec or quality mark in player settings
                                                                    icon: trackQualityMark
                                                                        ? (0, m.jsx)('span', {
                                                                              className: tD().settingsButton,
                                                                              style: { width: 'auto', height: 'auto', alignContent: 'center' },
                                                                              children: trackQualityMark,
                                                                          })
                                                                        : (0, m.jsx)(I.t, { variant: 'settings', size: 'xs' }),
                                                                    // for PulseSync: END display the configured codec or quality mark in player settings
                                                                    size: 'xxxs',
                                                                    referenceClassName: tD().settingsButton,
                                                                }),
                                                            }),
                                                        }),
                                                        // for PulseSync: END player-bar cast, download and audio quality controls
                                                    ]),
                                                    // for PulseSync WebHost: END inject native addon items into the player-bar button group
                                                }),
                                            (0, m.jsx)(tv.r, { variant: th.q.VERTICAL, sonataVolume: null != f ? f : A.volume, onVolumeClick: Q, playbackId: x }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            });
            var tz = a(1952),
                tW = a(5866),
                tF = a(69547),
                tK = a.n(tF);
            let tV = (0, h.PA)((e) => {
                    var t;
                    let { className: a, entityMeta: i, isLiked: n, onLikeClick: r, renderSonataControls: s, withLike: o, withFullscreen: l, sonataPlaybackId: d } = e,
                        { user: c, sonataState: u, fullscreenPlayer: _, advert: h } = (0, L.g)(),
                        v = c.isAuthorized && i && !h.isAdvertShown,
                        x = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (t = i.mainAlbum) ? void 0 : t.isPodcast),
                        f = null == i ? void 0 : i.isTrackAudiobook,
                        N = (0, tk.K)(i),
                        A = (0, g.useCallback)(
                            (e) => {
                                if (h.isAdvertShown || !l) return;
                                let t = e.target,
                                    a = t instanceof Element && ['DIV', 'SECTION', 'IMG', 'SPAN'].includes(t.tagName);
                                i && a && !u.isGenerativeContext && _.showFullscreenPlayerModal();
                            },
                            [i, _, u.isGenerativeContext, h.isAdvertShown, l],
                        ),
                        C = (0, g.useMemo)(
                            () =>
                                h.isAdvertShown
                                    ? null
                                    : i
                                      ? f
                                          ? (0, m.jsx)(tg.Z, { explicitSize: 'xxxs', track: i, withAuthor: !0, withSecondaryColor: !0, withArtistLink: !1 })
                                          : x
                                            ? (0, m.jsx)(tf.w, {
                                                  explicitSize: 'xxxs',
                                                  track: i,
                                                  withDate: !1,
                                                  withSecondaryColor: !0,
                                                  withPodcastName: !0,
                                                  withAlbumTitleLink: !1,
                                              })
                                            : (0, m.jsx)(tN.j, { withArtistLink: !1, track: i, withSecondaryColor: !0, withAlbumLink: !1 })
                                      : (0, m.jsxs)('div', {
                                            className: tK().shimmerMeta,
                                            children: [
                                                (0, m.jsx)(tz.W, { className: tK().shimmerMetaTitle }),
                                                (0, m.jsx)(tz.W, { className: tK().shimmerMetaDescription }),
                                            ],
                                        }),
                            [h.isAdvertShown, i, f, x],
                        ),
                        y = (0, b.L)(() =>
                            h.isAdvertShown
                                ? (0, m.jsx)('div', { className: tK().infoCard })
                                : i
                                  ? (0, m.jsxs)('div', {
                                        className: tK().infoCard,
                                        children: [
                                            (0, m.jsx)(eH.t, {
                                                radius: 's',
                                                className: tK().coverContainer,
                                                children: (0, m.jsx)(ty.B, { className: tK().cover, src: i.coverUri, size: 50, fit: 'cover', withAvatarReplace: !0 }),
                                            }),
                                            (0, m.jsx)('div', { className: tK().description, children: C }),
                                        ],
                                    })
                                  : (0, m.jsxs)('div', {
                                        className: tK().infoCard,
                                        children: [
                                            (0, m.jsx)(eH.t, {
                                                radius: 's',
                                                className: tK().coverContainer,
                                                children: (0, m.jsx)(tz.W, { className: tK().shimmerCover }),
                                            }),
                                            (0, m.jsx)('div', { className: tK().description, children: C }),
                                        ],
                                    }),
                        ),
                        E = (0, b.L)(() => (s ? s({ isMobile: !0, entityMeta: i }) : (0, m.jsx)(tx.$, { isMobile: !0, entityMeta: i })));
                    return (0, m.jsxs)('section', {
                        style: h.isAdvertShown ? void 0 : N,
                        className: (0, p.$)(tK().root, a),
                        onClick: A,
                        'data-test-id': S.e8.player.MOBILE_PLAYERBAR,
                        children: [
                            (0, m.jsx)(eY.t, { children: (0, m.jsx)(P.t, { variant: 'h3', id: tI.Dc, children: (0, m.jsx)(T.A, { id: 'a11y-regions.player' }) }) }),
                            !u.isGenerativeContext &&
                                (0, m.jsx)(tW.v, {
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
                                            o &&
                                                i &&
                                                v &&
                                                !h.isAdvertShown &&
                                                (0, m.jsx)(tB.WithOffline, {
                                                    fallback: (0, m.jsx)(tS.c, { isLiked: n, iconSize: 'xs', onClick: r, disabled: !c.isAuthorized }),
                                                }),
                                            E,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                tG = (0, h.PA)((e) => {
                    let { className: t } = e,
                        {
                            settings: { isMobile: a },
                            sonataState: i,
                            fullscreenPlayer: n,
                        } = (0, L.g)(),
                        { isLiked: r, handleLike: s, isDisliked: o, handleDislike: l } = (0, eP.f)(),
                        d = (0, ej.z)(),
                        c = (0, E.c)(() => {
                            if (i.entityMeta) {
                                if (n.isOpened) return void n.close();
                                n.open();
                            }
                        });
                    (0, g.useEffect)(() => {
                        if (!i.isGenerativeContext)
                            return (
                                null == d || d.addShortcutsListener(ek.M.MAIN, eI.l.TOGGLE_FULLSCREEN_PLAYER, c),
                                null == d || d.addShortcutsListener(ek.M.MAIN, eI.l.LIKE, s),
                                null == d || d.addShortcutsListener(ek.M.MAIN, eI.l.DISLIKE, l),
                                () => {
                                    (null == d || d.removeShortcutsListener(ek.M.MAIN, eI.l.TOGGLE_FULLSCREEN_PLAYER),
                                        null == d || d.removeShortcutsListener(ek.M.MAIN, eI.l.LIKE),
                                        null == d || d.removeShortcutsListener(ek.M.MAIN, eI.l.DISLIKE));
                                }
                            );
                    }, [l, s, d, i.isGenerativeContext, i.entityMeta, c]);
                    let u = (0, b.L)(() =>
                        a
                            ? (0, m.jsx)(tV, {
                                  className: (0, p.$)(t, eG().root),
                                  entityMeta: i.entityMeta,
                                  isLiked: r,
                                  onLikeClick: s,
                                  withLike: !0,
                                  withFullscreen: !0,
                              })
                            : (0, m.jsx)(tU, {
                                  className: (0, p.$)(t, eG().root),
                                  entityMeta: i.entityMeta,
                                  isLiked: r,
                                  isDisliked: o,
                                  onDislikeClick: l,
                                  onLikeClick: s,
                                  withLike: !0,
                                  withDislike: !0,
                                  withExtraControls: !0,
                                  withFullscreen: !0,
                              }),
                    );
                    return (0, m.jsxs)(m.Fragment, { children: [u, (0, m.jsx)(eF, { className: eG().adPopup }), (0, m.jsx)(eB, {}), (0, m.jsx)(eK.e, {})] });
                });
            var tH = a(32245),
                tY = a.n(tH);
            let tq = (0, h.PA)((e) => {
                let { className: t } = e,
                    {
                        redAlert: { text: a, buttonText: i, href: n },
                    } = (0, L.g)(),
                    r = (0, e8.Z)(n),
                    { theme: s } = (0, G.W)();
                return (0, m.jsx)('div', {
                    className: (0, p.$)(tY().wrapper, t),
                    'data-test-id': S.e8.redAlert.RED_ALERT,
                    children: (0, m.jsxs)('div', {
                        className: (0, p.$)(tY().root, { [tY().root_light]: s === F.S.Light }),
                        children: [
                            (0, m.jsx)(ez.t, {
                                className: tY().text,
                                type: 'controls',
                                variant: 'p',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': S.e8.redAlert.RED_ALERT_TEXT,
                                children: a,
                            }),
                            (0, m.jsx)(B.t, {
                                className: tY().button,
                                color: 'secondary',
                                size: 'm',
                                radius: 'xxxl',
                                onClick: r,
                                'data-test-id': S.e8.redAlert.RED_ALERT_BUTTON,
                                children: (0, m.jsx)(ez.t, { type: 'controls', variant: 'span', size: 'm', weight: 'medium', children: i }),
                            }),
                        ],
                    }),
                });
            });
            var t$ = a(14847),
                tZ = a(416),
                tX = a(44450),
                tQ = a(26e3),
                tJ = a(40210),
                t0 = a(91292),
                t1 = a(73856),
                t2 = a.n(t1);
            let t5 = (0, h.PA)((e) => {
                var t, a, i, n, r, s;
                let { className: o, barBelow: l } = e,
                    d = (0, v.usePathname)(),
                    { experiments: c, paywall: u, user: _ } = (0, L.g)(),
                    h = _.hasPlus && d === W.Z.main.href && c.checkExperiment(Y.z.WebNextProductWithoutRecommendation, 'on') && u.isPassed,
                    { formatMessage: b } = (0, C.A)(),
                    [x, f] = (0, g.useState)(!1),
                    N = null == (t = l.barBelowItem) ? void 0 : t.content.advDisclaimer,
                    A = { 'data-test-id': h ? S.Kq.barBelow.BAR_BELOW_RECOMMENDATIONS_UNAVAILABLE_CONTENT : S.Kq.barBelow.BAR_BELOW_CONTENT },
                    y = (0, g.useMemo)(() => {
                        let e = { title: {}, text: {}, bg: {}, disclaimerTrigger: {} };
                        if (!l.barBelowItem) return e;
                        let { titleColor: t, textColor: a, bgColor: i, bgUrl: n } = l.barBelowItem.content;
                        (t && (e.title.color = t), a && (e.text.color = a), i && (e.bg.backgroundColor = i), n && (e.bg.backgroundImage = 'url("'.concat(n, '")')));
                        let r = a || t;
                        return (r && (e.disclaimerTrigger['--adv-disclaimer-color'] = r), e);
                    }, [l]),
                    E = (0, g.useMemo)(() => {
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
                    w = (0, g.useCallback)(
                        (e) => {
                            e.animationName.includes('show') ? l.setAnimationAlreadyBeenShown() : e.animationName.includes('hide') && l.setAnimationAlreadyBeenHidden();
                        },
                        [l],
                    ),
                    B = (0, g.useCallback)(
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
                            o,
                        ),
                        style: y.bg,
                        onAnimationStart: B,
                        onAnimationEnd: w,
                        'aria-label': b({ id: 'bar-below.section-name' }),
                        'data-test-id': S.Kq.barBelow.BAR_BELOW,
                        children: [
                            (null == (a = l.barBelowItem) ? void 0 : a.content.imageUrl) &&
                                (0, m.jsx)(eR._, {
                                    className: t2().image,
                                    'aria-hidden': !0,
                                    src: null == (i = l.barBelowItem) ? void 0 : i.content.imageUrl,
                                    fit: 'contain',
                                    withFallback: !1,
                                    withAvatarReplace: !h,
                                    withAspectRatio: !0,
                                    'data-test-id': S.Kq.barBelow.BAR_BELOW_IMAGE,
                                }),
                            (0, m.jsxs)('div', {
                                className: t2().content,
                                ...A,
                                children: [
                                    (h || (null == (n = l.barBelowItem) ? void 0 : n.content.title)) &&
                                        (0, m.jsx)(P.t, {
                                            className: t2().title,
                                            variant: 'h3',
                                            style: y.title,
                                            lineClamp: h ? void 0 : 2,
                                            'data-test-id': S.Kq.barBelow.BAR_BELOW_TITLE_TEXT,
                                            children: h
                                                ? (0, m.jsx)(T.A, {
                                                      id: 'bar-below.recommendations-unavailable',
                                                      values: {
                                                          collection: (e) =>
                                                              (0, m.jsx)(t0.N, {
                                                                  className: t2().collectionLink,
                                                                  href: W.Z.collection.href,
                                                                  'data-test-id': S.Kq.barBelow.BAR_BELOW_COLLECTION_LINK,
                                                                  children: e,
                                                              }),
                                                      },
                                                  })
                                                : null == (r = l.barBelowItem)
                                                  ? void 0
                                                  : r.content.title,
                                        }),
                                    (null == (s = l.barBelowItem) ? void 0 : s.content.text) &&
                                        (0, m.jsx)(P.t, {
                                            className: t2().text,
                                            variant: 'h4',
                                            size: 'xs',
                                            style: y.text,
                                            lineClamp: l.barBelowItem.content.title ? 1 : 2,
                                            'data-test-id': S.Kq.barBelow.BAR_BELOW_SECONDARY_TEXT,
                                            children: l.barBelowItem.content.text,
                                        }),
                                ],
                            }),
                            (0, m.jsx)('div', { className: t2().buttons, children: E }),
                            N &&
                                (0, m.jsx)('div', {
                                    className: t2().advDisclaimer,
                                    children: (0, m.jsxs)(e5.n, {
                                        placement: 'left-end',
                                        open: x,
                                        onOpenChange: f,
                                        offsetOptions: { mainAxis: 8 },
                                        transform: !1,
                                        children: [
                                            (0, m.jsx)('button', {
                                                type: 'button',
                                                className: t2().advDisclaimerTrigger,
                                                style: y.disclaimerTrigger,
                                                'data-test-id': S.Kq.barBelow.BAR_BELOW_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                children: (0, m.jsx)(T.A, { id: 'ads.ad' }),
                                            }),
                                            (0, m.jsx)(e5.t, {
                                                className: t2().advDisclaimerContent,
                                                children: (0, m.jsx)('div', {
                                                    className: t2().advDisclaimerInner,
                                                    children: (0, m.jsx)(ez.t, {
                                                        className: t2().advDisclaimerText,
                                                        type: 'text',
                                                        variant: 'p',
                                                        size: 'xs',
                                                        weight: 'medium',
                                                        'data-test-id': S.Kq.barBelow.BAR_BELOW_ADV_DISCLAIMER_TEXT,
                                                        children: N,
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
            var t8 = a(88542),
                t4 = a(86462),
                t6 = a(4086),
                t9 = a(41928),
                t7 = a(91051),
                t3 = a(15382),
                ae = a.n(t3);
            let at = 'buy-subscription-modal',
                aa = (0, h.PA)((e) => {
                    let { modal: t } = e,
                        a = (0, v.useRouter)(),
                        i = (0, t9.N)().get(t6.QG),
                        { user: n } = (0, L.g)(),
                        [r, s] = (0, t8.d)(),
                        {
                            openPaymentWidgetModal: o,
                            isShimmerActive: l,
                            isShimmerVisible: d,
                            mainText: c,
                            mainTextA11y: u,
                            additionText: _,
                            saveOfferAndAuthorize: p,
                        } = (0, t4.D)({ storeName: 'music', offerElement: { element: r, intersectionPropertyId: at } }),
                        h = (0, E.c)(() => {
                            if ((t.close(), !n.isAuthorized)) return void p();
                            o();
                        }),
                        b = (0, E.c)(() => {
                            (t.close(), i.authorizationUrl && a.push(i.authorizationUrl));
                        });
                    return (0, m.jsxs)(m.Fragment, {
                        children: [
                            (0, m.jsx)(ez.t, {
                                className: ae().heading,
                                variant: 'div',
                                weight: 'bold',
                                'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_TITLE,
                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.listen-without-restrictions', values: { nbsp: ' ' } }),
                            }),
                            (0, m.jsxs)('div', {
                                className: ae().buttons,
                                children: [
                                    (0, m.jsx)(t7.b, {
                                        ref: s,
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
                                        'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_SUBSCRIPTION_BUTTON,
                                    }),
                                    (0, m.jsx)(B.t, {
                                        onClick: b,
                                        className: ae().button,
                                        isBlock: !0,
                                        color: 'secondary',
                                        variant: 'default',
                                        size: 'l',
                                        radius: 'xxxl',
                                        'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ALREADY_IN_PLUS_BUTTON,
                                        children: (0, m.jsx)(ez.t, {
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
            var ai = a(14902),
                an = a(7628),
                ar = a(52620),
                as = a.n(ar);
            let ao = 'buy-subscription-benefits-modal',
                al = (0, h.PA)((e) => {
                    let { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, withRoundCover: r } = e,
                        { user: s } = (0, L.g)(),
                        [o, l] = (0, t8.d)(),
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
                            buttonText: g,
                        } = (0, t4.D)({ storeName: 'music', offerElement: { element: o, intersectionPropertyId: ao } }),
                        f = !!g && s.isAuthorized,
                        N = !s.isAuthorized,
                        A = s.isAuthorized && !s.hasPlus,
                        C = (0, E.c)(() => {
                            (t.close(), d());
                        });
                    return (0, m.jsxs)(m.Fragment, {
                        children: [
                            (0, m.jsx)(eH.t, {
                                radius: r ? 'round' : 'm',
                                className: as().entityCover,
                                children: (0, m.jsx)(ty.B, {
                                    fit: 'cover',
                                    src: i || 'https://avatars.mds.yandex.net/get-music-misc/30221/img.69b3f718179e1659eceb7a5c/orig',
                                    size: 110,
                                    withAvatarReplace: !0,
                                    isAvailable: !i || n,
                                }),
                            }),
                            !!a &&
                                (0, m.jsx)(ez.t, {
                                    variant: 'span',
                                    className: as().entityTitle,
                                    lineClamp: 2,
                                    'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ENTITY_TITLE,
                                    children: a,
                                }),
                            (0, m.jsxs)('div', {
                                className: as().headingContainer,
                                children: [
                                    (0, m.jsx)(ez.t, {
                                        className: as().heading,
                                        variant: 'div',
                                        weight: 'bold',
                                        size: 's',
                                        'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_TITLE,
                                        children: (0, m.jsx)(T.A, { id: 'buy-subscription.listen-without-restrictions', values: { nbsp: '\xa0' } }),
                                    }),
                                    f &&
                                        (0, m.jsx)(ez.t, {
                                            className: as().offerHeading,
                                            variant: 'div',
                                            weight: 'bold',
                                            size: 's',
                                            'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_OFFER_TITLE,
                                            children: (0, m.jsx)(T.A, {
                                                id: 'buy-subscription.offer-for-you',
                                                values: { offerText: null == g ? void 0 : g.toLowerCase() },
                                            }),
                                        }),
                                ],
                            }),
                            (0, m.jsxs)('div', {
                                className: as().benefits,
                                'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_BENEFITS,
                                children: [
                                    (0, m.jsxs)('div', {
                                        className: as().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: as().benefitIcon,
                                                children: (0, m.jsx)(eR._, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.69a6b052d268e8685d597e08/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.69a6b0e4563d4e7d5eadc110/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: as().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(ez.t, {
                                                variant: 'span',
                                                className: as().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-recommendations' }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: as().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: as().benefitIcon,
                                                children: (0, m.jsx)(eR._, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14722da017d15a4f2ec/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.69a6b14722da017d15a4f2eb/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: as().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(ez.t, {
                                                variant: 'span',
                                                className: as().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-non-music', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsx)(ai.t, { className: as().benefitDivider }),
                                    (0, m.jsx)(ai.t, { className: as().benefitDivider }),
                                    (0, m.jsxs)('div', {
                                        className: as().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: as().benefitIcon,
                                                children: (0, m.jsx)(eR._, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14822da017d15a4f2ee/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b14722da017d15a4f2ed/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: as().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(ez.t, {
                                                variant: 'span',
                                                className: as().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-offline', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                    (0, m.jsxs)('div', {
                                        className: as().benefitItem,
                                        children: [
                                            (0, m.jsx)('div', {
                                                className: as().benefitIcon,
                                                children: (0, m.jsx)(eR._, {
                                                    src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.69a6b1510974f922f316a6df/orig',
                                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.69a6b1510974f922f316a6de/orig',
                                                    size: 30,
                                                    fit: 'cover',
                                                    className: as().benefitImage,
                                                }),
                                            }),
                                            (0, m.jsx)(ez.t, {
                                                variant: 'span',
                                                className: as().benefitText,
                                                children: (0, m.jsx)(T.A, { id: 'buy-subscription.plus-benefit-other-services', values: { nbsp: ' ' } }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            N &&
                                (0, m.jsxs)('div', {
                                    className: as().loginContainer,
                                    children: [
                                        (0, m.jsx)(an.H, {
                                            size: 'l',
                                            variant: 'default',
                                            buttonText: (0, m.jsx)(ez.t, {
                                                variant: 'span',
                                                size: 'l',
                                                children: (0, m.jsx)(T.A, { id: 'authorization.enter-and-listen-button' }),
                                            }),
                                            className: as().button,
                                            'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_ALREADY_IN_PLUS_BUTTON,
                                        }),
                                        (0, m.jsxs)(ez.t, {
                                            variant: 'div',
                                            size: 'm',
                                            weight: 'medium',
                                            className: as().bonusText,
                                            'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_BONUS_TEXT,
                                            children: [
                                                (0, m.jsx)(I.t, { variant: 'gift', size: 'xxs', className: as().giftIcon }),
                                                (0, m.jsx)(T.A, { id: 'payment.learn-personal-bonus' }),
                                            ],
                                        }),
                                    ],
                                }),
                            A &&
                                (0, m.jsxs)(m.Fragment, {
                                    children: [
                                        (0, m.jsx)(t7.b, {
                                            ref: l,
                                            'data-intersection-property-id': ao,
                                            mainText: _,
                                            ariaLabel: p,
                                            additionText: h,
                                            isShimmerActive: c,
                                            isShimmerVisible: u,
                                            onClick: C,
                                            className: as().button,
                                            mainTextClassName: as().buttonMainText,
                                            additionTextClassName: as().buttonAdditionText,
                                            color: 'primary',
                                            'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_SUBSCRIPTION_BUTTON,
                                        }),
                                        v &&
                                            (0, m.jsx)(ez.t, {
                                                variant: 'div',
                                                size: 's',
                                                weight: 'normal',
                                                'aria-label': x,
                                                className: as().oneClickDisclaimerText,
                                                'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_DISCLAIMER_TEXT,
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
                let { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, isLegalRejected: r, withRoundCover: s } = e,
                    o = (0, b.L)(() =>
                        r ? (0, m.jsx)(aa, { modal: t }) : (0, m.jsx)(al, { modal: t, entityTitle: a, entityCoverUri: i, isEntityAvailable: n, withRoundCover: s }),
                    );
                return (0, m.jsx)(k.a, {
                    className: ac().root,
                    headerClassName: ac().header,
                    contentClassName: ac().content,
                    size: 'fitContent',
                    placement: 'default',
                    open: t.isOpened,
                    onOpenChange: t.onOpenChange,
                    onClose: t.close,
                    lockScroll: !0,
                    closeButtonDataTestId: S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET_CLOSE_BUTTON,
                    'data-test-id': S.Kq.buySubscriptionModal.BUY_SUBSCRIPTION_BOTTOMSHEET,
                    children: o,
                });
            });
            au.displayName = 'BuySubscriptionModal';
            let a_ = (0, g.createContext)(null);
            var am = a(80527),
                ap = a(92847),
                ah = a(74973),
                av = a(53158),
                ab = a(7554),
                ax = a.n(ab);
            let ag = (0, h.PA)((e) => {
                    var t, a;
                    let { children: i, className: n } = e,
                        { formatMessage: r } = (0, C.A)(),
                        {
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: s },
                            },
                        } = (0, L.g)(),
                        o = (0, ah.Q)(),
                        l = (0, g.useContext)(a_),
                        d = null != (a = null == l ? void 0 : l.isCollapsed) && a,
                        c = (0, E.c)(() => {
                            s.setType(es.h.BRANDING);
                        });
                    return ((0, g.useEffect)(
                        () => () => {
                            s.reset();
                        },
                        [s],
                    ),
                    s.isVisible)
                        ? (0, m.jsxs)('div', {
                              'aria-label': r({ id: 'advert.banner' }),
                              role: 'banner',
                              children: [
                                  (0, m.jsx)(ee.N, {
                                      ownerId: J.P,
                                      containerId: am.E9,
                                      params: am.$,
                                      onLoad: c,
                                      onError: s.toggleHasErrorTrue,
                                      onNoAds: s.toggleNoAdsTrue,
                                      className: (0, p.$)(ax().creative, { [ax().creative_withCollapsedNavbar]: d }),
                                  }),
                                  (0, m.jsx)(ee.N, {
                                      ownerId: J.P,
                                      containerId: am.r_,
                                      params: am.kz,
                                      onLoad: c,
                                      onError: s.toggleHasErrorTrue,
                                      onNoAds: s.toggleNoAdsTrue,
                                  }),
                                  (0, m.jsx)('div', {
                                      className: (0, p.$)(ax().root, n, { [ax().root_withCollapsedNavbar]: d }),
                                      style: null == (t = o.data) ? void 0 : t.style,
                                      children: i,
                                  }),
                              ],
                          })
                        : i;
                }),
                af = (0, h.PA)((e) => {
                    let { children: t, className: a } = e;
                    return (0, m.jsx)(av.A, { containerId: am.r_, expectedType: ap.k.AXE_GRADIENT, children: (0, m.jsx)(ag, { className: a, children: t }) });
                });
            var aN = a(98427),
                aA = a(59304),
                aC = a(49288),
                aT = a.n(aC);
            let ay = (e) => {
                let { refetchRequests: t, closeToast: a } = e,
                    { formatMessage: i } = (0, C.A)(),
                    n = (0, g.useMemo)(
                        () =>
                            (0, m.jsxs)('div', {
                                className: aT().message,
                                'data-test-id': S.S7.NOTIFICATION_RELOAD_PREFETCHED_REQUESTS,
                                children: [
                                    (0, m.jsx)(ez.t, {
                                        className: aT().text,
                                        variant: 'div',
                                        type: 'controls',
                                        size: 'm',
                                        children: (0, m.jsx)(T.A, { id: 'error-messages.error-during-initial-loading' }),
                                    }),
                                    (0, m.jsx)(B.t, {
                                        className: aT().button,
                                        onClick: t,
                                        variant: 'text',
                                        'aria-label': i({ id: 'interface-actions.reload-part-page' }),
                                        icon: (0, m.jsx)(I.t, { variant: 'reset', size: 'xxs', className: aT().icon }),
                                    }),
                                ],
                            }),
                        [i, t],
                    );
                return (0, m.jsx)(aA.$, { className: (0, p.$)(aT().root, aT().important), message: n, closeToast: a });
            };
            var aS = a(29595),
                aE = a(74965),
                aw = a(70787),
                aB = a(74773),
                aI = a(15253),
                ak = a(28166),
                aj = a(94144),
                aP = a(67174);
            let aR = (e) => {
                let { children: t, isEnabled: a } = e,
                    [i, n] = (0, g.useState)(ak.ov),
                    r = (0, E.c)((e) => {
                        let { href: t } = (0, aP.u)(null != e ? e : '', { options: { host: ak.ov } });
                        n(t);
                    }),
                    s = (0, g.useMemo)(() => ({ deeplink: i, setDeeplink: r, isEnabled: a }), [a, r, i]);
                return a ? (0, m.jsx)(aj.H.Provider, { value: s, children: t }) : t;
            };
            var aO = a(19129),
                aL = a(5332);
            let aM = { p1: 'czmwt', p2: 'hsnu', puid1: '', puid2: '' };
            var aD = a(30990),
                aU = a.n(aD);
            let az = (0, h.PA)((e) => {
                    let { className: t, forwardRef: a, onAdvertChange: i, ...n } = e,
                        {
                            advertBanners: {
                                banners: { topAdvertBanner: r },
                            },
                        } = (0, L.g)(),
                        { formatMessage: s } = (0, C.A)(),
                        o = (0, E.c)((e) => {
                            (void 0 !== e && r.setType(e), i());
                        });
                    return (0, m.jsx)('section', {
                        ref: a,
                        className: (0, p.$)(aU().root, t, { [aU().root_hidden]: !r.isVisible }),
                        'aria-label': s({ id: 'advert.banner' }),
                        role: 'banner',
                        ...n,
                        children: (0, m.jsx)(ee.N, {
                            className: aU().advert,
                            ownerId: J.P,
                            containerId: 'adfox_173831489272852769',
                            params: aM,
                            onLoad: r.setType,
                            onRender: o,
                            onError: r.toggleHasErrorTrue,
                            onNoAds: r.toggleNoAdsTrue,
                        }),
                    });
                }),
                aW = (0, g.forwardRef)((e, t) => (0, m.jsx)(az, { forwardRef: t, ...e }));
            var aF = a(50227),
                aK = a.n(aF);
            let aV = (0, h.PA)((e) => {
                let { children: t } = e,
                    [a, i] = (0, g.useState)(!1),
                    [n, r] = (0, g.useState)(!0),
                    [s, o] = (0, g.useState)(!1),
                    { contentRef: l, contentScrollRef: d } = (0, R.g)(),
                    c = (0, g.useRef)(null),
                    {
                        user: u,
                        settings: { isMobile: _ },
                        advertBanners: {
                            banners: { topAdvertBanner: h },
                        },
                        freeAccess: v,
                    } = (0, L.g)(),
                    b = (!u.isAuthorized || v.isFreeWebUser) && h.isVisible,
                    x = (0, g.useCallback)(() => {
                        (r(!1), i(!0));
                    }, [r, i]),
                    f = (0, g.useCallback)(() => {
                        (r(!0), i(!1));
                    }, [r, i]),
                    N = (0, g.useCallback)(() => {
                        o(!1);
                    }, [o]),
                    A = (0, g.useMemo)(
                        () =>
                            b
                                ? (0, m.jsx)(aW, { className: (0, p.$)(aK().banner, { [aK().banner_canShow]: a }), onFocus: x, onBlur: f, onAdvertChange: N, ref: c })
                                : null,
                        [b, a, x, f, N],
                    ),
                    C = (0, g.useCallback)(() => (_ ? window.scrollY : null == d ? void 0 : d.scrollTop), [d, _]),
                    T = (0, g.useCallback)(() => {
                        if (!A) return;
                        let e = C();
                        if (void 0 === e) return void i(!0);
                        let t = e > 0;
                        if (!_ && l && d) {
                            var a;
                            let e = l.clientHeight + ((null == (a = c.current) ? void 0 : a.offsetHeight) || 0) < d.scrollHeight;
                            e ? r(!0) : !e && t && r(!1);
                        }
                        if (!n || (!t && s)) return;
                        let u = !t;
                        (i(u), u && o(!0));
                    }, [l, d, A, n, C, _, s, i, r, o]);
                (0, g.useEffect)(() => {
                    T();
                }, [T, d]);
                let y = (0, g.useMemo)(() => (0, eu.A)(T, 200), [T]);
                return (
                    (0, aL.L)(_ ? { onScroll: y } : { onScroll: y, elementRef: d }),
                    (0, m.jsxs)('div', { className: aK().root, children: [A, (0, m.jsx)('div', { className: aK().content, children: t })] })
                );
            });
            var aG = a(95232),
                aH = a(50943),
                aY = a.n(aH);
            let aq = (e) => {
                    let { onDismiss: t, closeToast: a } = e,
                        i = (0, E.c)(() => {
                            (t(), null == a || a());
                        });
                    return (0, m.jsx)(aA.$, {
                        className: aY().root,
                        cover: (0, m.jsx)(eR._, { className: aY().logo, src: N.src, alt: '', fit: 'contain', withAvatarReplace: !1 }),
                        coverClassName: aY().cover,
                        message: (0, m.jsx)(ez.t, {
                            variant: 'span',
                            type: 'controls',
                            size: 's',
                            'data-test-id': S.S7.NOTIFICATION_RECOMMENDATIONS_UNAVAILABLE_TEXT,
                            children: (0, m.jsx)(T.A, { id: 'notifications-info.recommendations-unavailable' }),
                        }),
                        closeToast: i,
                    });
                },
                a$ = (0, h.PA)(() => {
                    let e = (0, v.usePathname)(),
                        { experiments: t, communication: a, user: i } = (0, L.g)(),
                        { notify: n, dismiss: r } = (0, aE.l)(),
                        s = a.isRecommendationsNotificationDismissed,
                        o = i.hasPlus && t.checkExperiment(Y.z.WebNextProductWithoutRecommendation, 'on'),
                        l = e === W.Z.main.href;
                    return (
                        (0, g.useEffect)(() => {
                            if (!o || l || s) return;
                            let e = n((0, m.jsx)(aq, { onDismiss: a.dismissRecommendationsNotification }), {
                                containerId: aS.u.PRODUCT_WITHOUT_RECOMMENDATION,
                                autoClose: !1,
                                important: !0,
                                single: !1,
                                toastId: 'product-without-recommendation',
                            });
                            return () => r({ notificationId: e, forceClose: !0 });
                        }, [a, r, s, o, l, n]),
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
                const caption = (0, m.jsxs)(ez.t, {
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
                                children: (0, m.jsx)(ez.t, {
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
                        ? (0, m.jsx)(eR._, {
                              src: coverUrl,
                              size: 100,
                              fit: 'cover',
                              className: a(95641).image,
                              'aria-hidden': true,
                          })
                        : iconProps
                          ? (0, m.jsx)(I.t, iconProps)
                          : undefined,
                    coverRadius: 's',
                    closeToast,
                });
            };
            // for PulseSync: END native NativeAddonNotification helper
            let aQ = [{ id: aS.u.INFO }, { id: aS.u.ERROR, limit: 1 }, { id: aS.u.PRODUCT_WITHOUT_RECOMMENDATION }],
                aJ = () => {
                    // for PulseSync WebHost: BEGIN register native addon notifications
                    const { notify, dismiss } = (0, aE.l)();
                    (0, g.useEffect)(() => {
                        let unregister;
                        const register = () => {
                            const api = window.pulsesyncApi;
                            if (unregister || !api?.registerNativeNotifications) return;
                            unregister = api.registerNativeNotifications({
                                show: (notification) => {
                                    const { id, icon, kind, durationMs, onClose } = notification;
                                    const iconProps = icon ? I.resolveIcon(icon) : undefined;
                                    if (icon && !iconProps) throw new TypeError('Notification icon is not in the native catalog');
                                    const content = (0, m.jsx)(NativeAddonNotification, {
                                        notification,
                                        iconProps,
                                    });
                                    notify(content, {
                                        containerId: kind === 'error' ? aS.u.ERROR : aS.u.INFO,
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
                    let e = (0, g.useRef)(null);
                    return (
                        (0, g.useEffect)(() => {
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
                                        aG.Notification,
                                        {
                                            className: (0, p.$)(aX().root, { [aX().recommendations]: t === aS.u.PRODUCT_WITHOUT_RECOMMENDATION }),
                                            enableMultiContainer: !0,
                                            containerId: t,
                                            position: 'bottom-center',
                                            limit: a,
                                        },
                                        t,
                                    );
                                }),
                                (0, m.jsx)(a$, {}),
                            ],
                        })
                    );
                },
                a0 = a(6087).default.default(
                    () =>
                        Promise.all([
                            a.e(42),
                            a.e(4262),
                            a.e(3776),
                            a.e(692),
                            a.e(4119),
                            a.e(5389),
                            a.e(7170),
                            a.e(7565),
                            a.e(6740),
                            a.e(9625),
                            a.e(4534),
                            a.e(9150),
                            a.e(3418),
                            a.e(3089),
                            a.e(7859),
                            a.e(8010),
                            a.e(8203),
                            a.e(9202),
                            a.e(7618),
                            a.e(8872),
                            a.e(1527),
                            a.e(9304),
                            a.e(6076),
                        ])
                            .then(a.bind(a, 26076))
                            .then((e) => e.ProductLayoutClientOnlyModalsContent),
                    { ssr: !1 },
                );
            var a1 = a(78126),
                a2 = a(72997),
                a5 = a.n(a2),
                a8 = a(82499),
                a4 = a(64179),
                a6 = a(84188),
                a9 = a(59321),
                a7 = a(53643),
                a3 = (function (e) {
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
                ie = a(77356),
                it = a(23706);
            let ia = () => {
                let { user: e, experiments: t, location: a, slam: i, settings: n } = (0, L.g)(),
                    { formatMessage: r } = (0, C.A)(),
                    s = ((e) => {
                        let {
                                checkExperiment: t,
                                formatMessage: a,
                                hasPlus: i,
                                isAuthorized: n,
                                isChildModeEnabled: r,
                                isMobile: s,
                                isOfflineModeEnabled: o,
                                isWebApplication: l,
                                tld: d,
                            } = e,
                            c = [],
                            u = t(Y.z.WebNextNewWaveTab, 'on') || t(Y.z.WebNextNewWaveTab, 'on1');
                        if (
                            (t(Y.z.WebNextDisableSearch, 'on') ||
                                c.push({ id: a3.SEARCH, path: W.Z.search.href, availablePaths: [W.Z.search.href], title: a({ id: 'navigation.search' }), isEnabled: !o }),
                            c.push({
                                id: a3.HOME,
                                path: W.Z.main.href,
                                availablePaths: [W.Z.main.href],
                                title: a(u ? { id: 'navigation.page-my-vibe' } : { id: 'navigation.page-main' }),
                                isEnabled: !o,
                            }),
                            u)
                        ) {
                            let e = n ? it.p.MAIN : it.p.MAIN_NOLOGIN,
                                t = (0, aP.u)('/landing/:skeleton', { params: { skeleton: e } }).href;
                            c.push({ id: a3.FOR_YOU_AND_TRENDS, path: t, availablePaths: [t], title: a({ id: 'navigation.page-for-you-and-trends' }), isEnabled: !o });
                        }
                        return (
                            t(Y.z.WebNextConcertsTab, 'on') &&
                                !t(Y.z.WebNextDisableConcertsTab, 'on') &&
                                i &&
                                c.push({
                                    id: a3.CONCERTS,
                                    path: W.Z.concerts.href,
                                    availablePaths: [W.Z.concerts.href],
                                    title: a({ id: 'entity-names.concerts' }),
                                    isEnabled: !o,
                                }),
                            t(Y.z.WebNextDisableNonMusic, 'on') ||
                                c.push({
                                    id: a3.NON_MUSIC,
                                    path: '/non-music',
                                    availablePaths: ['/non-music'],
                                    title: a({ id: 'entity-names.podcasts-and-books' }),
                                    isEnabled: !o,
                                }),
                            !t(Y.z.WebNextDisableKids, 'on') &&
                                r &&
                                c.push({ id: a3.KIDS, path: W.Z.kids.href, availablePaths: [W.Z.kids.href], title: a({ id: 'kids.for-kids' }), isEnabled: !o }),
                            !t(Y.z.WebNextDisableCollection, 'on') &&
                                n &&
                                c.push({
                                    id: a3.COLLECTION,
                                    path: W.Z.collection.href,
                                    availablePaths: [W.Z.collection.href, W.Z.mymusic.href],
                                    title: a({ id: 'navigation.page-collection' }),
                                    isEnabled: !0,
                                }),
                            !t(Y.z.WebNextDisablePlus, 'on') &&
                                t(Y.z.WebNextPlusOptionsMarketplace, 'on') &&
                                l &&
                                !s &&
                                i &&
                                c.push({ id: a3.PLUS, path: '/plus', availablePaths: ['/plus'], title: a({ id: 'navigation.page-plus' }), isEnabled: !0 }),
                            t(Y.z.WebNextMarketLanding, 'on') &&
                                'ru' === d &&
                                !s &&
                                n &&
                                c.push({
                                    id: a3.MUZMARKET,
                                    path: W.Z.muzmarket.href,
                                    availablePaths: [W.Z.muzmarket.href],
                                    title: a({ id: 'navigation.page-muzmarket' }),
                                    isEnabled: !o,
                                }),
                            // for PulseSync: BEGIN add the desktop settings sidebar navigation item
                            n &&
                                c.push({
                                    id: a3.SETTINGS,
                                    path: W.Z.settings.href,
                                    availablePaths: [W.Z.settings.href],
                                    title: a({ id: 'page.settings' }),
                                    isEnabled: !0,
                                }),
                            // for PulseSync: END add the desktop settings sidebar navigation item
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
                        isWebApplication: e4.$3,
                        tld: a.tld,
                    }),
                    o = t.checkExperiment(Y.z.WebNextNewWaveTab, 'on') || t.checkExperiment(Y.z.WebNextNewWaveTab, 'on1'),
                    l = {
                        [a3.SEARCH]: () => ({
                            icon: 'search',
                            iconSelected: 'search_selected',
                            iconNewVersion: 'navigationSearch',
                            iconNewVersionSelected: 'navigationSearch',
                            analyticsParams: { to: Z.AppScreen.SearchScreen, entityType: Z.EntityTypes.Search },
                        }),
                        [a3.HOME]: () => {
                            let e = o && t.checkExperiment(Y.z.WebNextNdaLabelOnWaveTab, 'on') ? 'navigationMyVibeNDA' : 'navigationMyVibe';
                            return {
                                icon: 'home',
                                iconSelected: 'home_selected',
                                iconNewVersion: o ? e : 'navigationForYouAndTrends',
                                iconNewVersionSelected: o ? e : 'navigationForYouAndTrends_selected',
                                analyticsParams: { to: o ? Z.AppScreen.WaveLandingScreen : Z.AppScreen.MainScreen, entityType: Z.EntityTypes.Home },
                            };
                        },
                        [a3.FOR_YOU_AND_TRENDS]: () => ({
                            icon: 'home',
                            iconSelected: 'home_selected',
                            iconNewVersion: 'navigationForYouAndTrends',
                            iconNewVersionSelected: 'navigationForYouAndTrends_selected',
                            analyticsParams: { to: Z.AppScreen.ForYouScreen, entityType: Z.EntityTypes.Home },
                        }),
                        [a3.CONCERTS]: () => ({
                            icon: 'ticket',
                            iconSelected: 'ticket_selected',
                            iconNewVersion: 'navigationConcerts',
                            iconNewVersionSelected: 'navigationConcerts_selected',
                            analyticsParams: { to: Z.AppScreen.ConcertsLandingScreen, entityType: Z.EntityTypes.Concerts },
                            onboardingConfig: {
                                id: ie.h.CONCERTS_TAB,
                                text: r({ id: 'concerts.onboarding' }, { nbsp: '\xa0' }),
                                isEnabled: t.checkExperiment(Y.z.WebNextConcertTabOnboarding, 'on'),
                            },
                        }),
                        [a3.NON_MUSIC]: () => ({
                            icon: 'non_music',
                            iconSelected: 'non_music_selected',
                            iconNewVersion: 'navigationNonMusic',
                            iconNewVersionSelected: 'navigationNonMusic_selected',
                            analyticsParams: { to: Z.AppScreen.NonmusicLandingScreen, entityType: Z.EntityTypes.NonMusic },
                        }),
                        [a3.KIDS]: () => ({
                            icon: 'kids',
                            iconSelected: 'kids_selected',
                            iconNewVersion: 'navigationKids',
                            iconNewVersionSelected: 'navigationKids_selected',
                            analyticsParams: { to: Z.AppScreen.KidsLandingScreen, entityType: Z.EntityTypes.Kids },
                        }),
                        [a3.COLLECTION]: () => ({
                            icon: 'collections',
                            iconSelected: 'collections_selected',
                            iconNewVersion: 'navigationCollection',
                            iconNewVersionSelected: 'navigationCollection_selected',
                            analyticsParams: { to: Z.AppScreen.CollectionLandingScreen, entityType: Z.EntityTypes.Collection },
                        }),
                        [a3.PLUS]: () => ({
                            icon: 'plusOutlined',
                            iconSelected: 'plusOutlined',
                            iconNewVersion: 'navigationPlus',
                            iconNewVersionSelected: 'navigationPlus',
                            analyticsParams: { to: Z.AppScreen.PlusScreen, entityType: Z.EntityTypes.Plus },
                        }),
                        [a3.MUZMARKET]: () => ({
                            icon: 'navigationMuzmarket',
                            iconSelected: 'navigationMuzmarket',
                            iconNewVersion: 'navigationMuzmarket',
                            iconNewVersionSelected: 'navigationMuzmarket',
                            analyticsParams: { to: Z.AppScreen.MuzmarketScreen, entityType: Z.EntityTypes.Muzmarket },
                        }),
                        // for PulseSync: BEGIN settings sidebar icon and analytics metadata
                        [a3.SETTINGS]: () => ({
                            icon: 'settingsGear',
                            iconSelected: 'settingsGear',
                            iconNewVersion: 'settingsGear',
                            iconNewVersionSelected: 'settingsGear',
                            analyticsParams: { to: Z.AppScreen.SettingsScreen, entityType: Z.EntityTypes.Profile },
                        }),
                        // for PulseSync: END settings sidebar icon and analytics metadata
                    };
                return s.map((e) => ({ ...e, ...l[e.id]() }));
            };
            var ii = a(92192);
            let ir = () => {
                    let e = (0, ii.D)(),
                        t = (0, v.usePathname)();
                    return (0, g.useCallback)((a) => a.some((a) => (a === W.Z.main.href ? a === t : e.startsWith(a))), [e, t]);
                },
                is = {
                    [a3.SEARCH]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_SEARCH,
                    [a3.HOME]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_HOME,
                    [a3.FOR_YOU_AND_TRENDS]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_FOR_YOU_AND_TRENDS,
                    [a3.CONCERTS]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_CONCERTS,
                    [a3.NON_MUSIC]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_NON_MUSIC,
                    [a3.KIDS]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_KIDS,
                    [a3.COLLECTION]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_COLLECTION,
                    [a3.PLUS]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_PLUS,
                    [a3.MUZMARKET]: S.e8.navbar.NAVBAR_NAVIGATION_ITEM_MUZMARKET,
                },
                io = {
                    entityType: Z.EntityTypes.Error,
                    entityId: Z.EntityTypes.Error,
                    pageId: Z.AppScreen.PageNotFoundScreen,
                    pageStyle: Z.PageStyles.Fullscreen,
                    pagePlacement: Z.PagePlacements.Fullscreen,
                    mainObjectType: Z.DomainObjectType.NonApplicable,
                    mainObjectId: Z.DomainObjectType.NonApplicable,
                    from: Z.AppScreen.PageNotFoundScreen,
                },
                il = (e, t) => {
                    let { entityType: a, to: i } = e;
                    return t ? { ...io, to: i } : { entityType: a, entityId: a, pageStyle: Z.PageStyles.Bar, pagePlacement: Z.PagePlacements.Left, to: i };
                },
                id = (e) => {
                    let { padding: t, placement: a } = e;
                    return { shiftOptions: { padding: t }, offsetOptions: t, flipOptions: { fallbackAxisSideDirection: 'start', padding: t }, placement: a };
                },
                ic = id({ placement: 'right', padding: 8 });
            var iu = a(45197),
                i_ = a.n(iu);
            let im = (e) => {
                let { children: t } = e;
                return (0, m.jsxs)('span', {
                    className: i_().root,
                    children: [t, (0, m.jsx)(ez.t, { variant: 'span', type: 'controls', size: 'xxs', weight: 'medium', className: i_().badge, children: 'BETA' })],
                });
            };
            var ip = a(84807),
                ih = a(31266),
                iv = a(94394),
                ib = a(87819),
                ix = a(49034),
                ig = a(26645),
                iN = a(95547),
                iA = a.n(iN);
            let iC = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                iT = (0, h.PA)((e) => {
                    let { config: t, children: a, intersectionPropertyId: i, referenceRef: n } = e,
                        { formatMessage: r } = (0, C.A)(),
                        {
                            settings: { isMobile: s },
                        } = (0, L.g)(),
                        { compositePlayerBarRef: o } = (0, R.g)(),
                        { setIsOnboardingOpened: l } = (0, ig.w)(),
                        [d, c] = (0, t8.d)(),
                        u = (0, ib.SV)([c, n]),
                        _ = (0, ix.z)({ id: t.id, ref: d, intersectionPropertyId: i }),
                        [p, h] = (0, g.useState)(_ && t.isEnabled),
                        v = (0, E.c)((e) => {
                            (null == e || e.stopPropagation(), h(!1), l(!1));
                        }),
                        b = (0, E.c)((e) => {
                            e || v();
                        });
                    return (0, m.jsxs)(j.m, {
                        placement: s ? 'top' : 'right',
                        arrowProps: iC,
                        offsetOptions: s ? 15 : -10,
                        isHoverEnabled: !1,
                        open: p,
                        onOpenChange: b,
                        enableAriaDescribedby: !0,
                        referenceRef: null != u ? u : void 0,
                        children: [
                            a,
                            (0, m.jsxs)(j.Z, {
                                className: iA().tooltip,
                                rootNode: s ? o : void 0,
                                children: [
                                    (0, m.jsx)(B.t, {
                                        icon: (0, m.jsx)(I.t, { variant: 'close', size: 'xxs' }),
                                        onClick: v,
                                        variant: 'text',
                                        withRipple: !1,
                                        className: iA().button,
                                        'aria-label': r({ id: 'interface-actions.close' }),
                                    }),
                                    (0, m.jsx)(ez.t, { className: iA().text, variant: 'span', children: t.text }),
                                ],
                            }),
                        ],
                    });
                }),
                iy = (e) => {
                    let { config: t, children: a, intersectionPropertyId: i, referenceRef: n } = e;
                    return t ? (0, m.jsx)(iT, { config: t, intersectionPropertyId: i, referenceRef: n, children: a }) : a;
                },
                iS = (e) => {
                    let { route: t, ref: a, ...i } = e,
                        n = (0, ip.D)(),
                        r = (0, g.useId)(),
                        s = (0, ib.SV)([n, a]);
                    return (0, m.jsx)(iy, {
                        config: t.onboardingConfig,
                        intersectionPropertyId: r,
                        referenceRef: s,
                        children: (0, m.jsx)(a9.s$, { ...i, ref: s, 'data-intersection-property-id': r }),
                    });
                },
                iE = (e) => {
                    let { route: t, ...a } = e;
                    return (0, m.jsx)(ih.F, {
                        blockType: t.analyticsParams.entityType,
                        blockId: t.analyticsParams.entityType,
                        blockPosX: 1,
                        blockPosY: 1,
                        objectsCount: 1,
                        children: (0, m.jsx)(iv.B, {
                            objectType: Z.DomainObjectType.Shortcut,
                            objectId: t.path,
                            objectPosX: 1,
                            objectPosY: 1,
                            children: (0, m.jsx)(iS, { route: t, ...a }),
                        }),
                    });
                };
            var iw = a(92893),
                iB = a(16967),
                iI = a(88572),
                ik = a(64485),
                ij = a(60757),
                iP = a(29008),
                iR = a(46474),
                iO = a(18610),
                iL = a(56651),
                iM = a(8990),
                iD = a(14431),
                iU = a.n(iD);
            let iz = (e) => {
                    let { children: t, entityUrl: a, ariaLabel: i, ...n } = e;
                    return a ? (0, m.jsx)(t0.N, { href: a, className: iU().link, 'aria-label': i, ...n, children: t }) : t;
                },
                iW = (e) => {
                    let {
                            className: t,
                            cover: a,
                            title: i,
                            subtitle: n,
                            contextMenu: r,
                            isCollapsed: s,
                            withCollapseAnimation: o,
                            entityUrl: l,
                            onDoubleClick: d,
                            onClick: c,
                            forwardRef: u,
                            ariaLabel: _,
                        } = e,
                        h = ir(),
                        v = (0, g.useCallback)(
                            (e) => {
                                2 === e.detail
                                    ? null == d || d()
                                    : (e.target instanceof HTMLElement && 'IMG' !== e.target.tagName && (0, w.P)(e, iU().ripple), null == c || c(e));
                            },
                            [c, d],
                        ),
                        b = l && h([l]) ? void 0 : l;
                    return (0, m.jsxs)(iM.C, {
                        ref: u,
                        className: (0, p.$)(iU().root, { [iU().root_withoutLink]: !b }, t),
                        role: 'listitem',
                        'aria-label': b ? void 0 : _,
                        'data-test-id': S.e8.navbar.PIN_ITEM,
                        children: [
                            (0, m.jsxs)(iz, {
                                entityUrl: b,
                                ariaLabel: _,
                                onClick: v,
                                children: [
                                    (0, m.jsx)('div', { className: iU().cover, 'data-test-id': S.e8.navbar.PIN_COVER, children: a }),
                                    (0, m.jsx)('div', {
                                        className: iU().meta,
                                        children: (0, m.jsxs)('div', {
                                            className: (0, p.$)(iU().info, {
                                                [iU().info_collapsed]: s,
                                                [iU().info_animated]: o,
                                                [iU().info_withContextMenu]: (0, g.isValidElement)(r),
                                            }),
                                            children: [
                                                (0, m.jsx)(ez.t, {
                                                    'aria-hidden': !0,
                                                    className: iU().title,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    lineClamp: 1,
                                                    'data-test-id': S.e8.navbar.PIN_TITLE,
                                                    children: i,
                                                }),
                                                (0, m.jsx)(ez.t, {
                                                    'aria-hidden': !0,
                                                    className: iU().subtitle,
                                                    variant: 'span',
                                                    type: 'controls',
                                                    size: 's',
                                                    lineClamp: 1,
                                                    'data-test-id': S.e8.navbar.PIN_SUBTITLE,
                                                    children: n,
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            }),
                            (0, g.isValidElement)(r) &&
                                (0, m.jsx)('div', {
                                    className: (0, p.$)(iU().contextMenu, { [iU().contextMenu_hidden]: s }),
                                    'data-test-id': S.e8.navbar.PIN_CONTEXT_MENU_BUTTON,
                                    children: r,
                                }),
                        ],
                    });
                },
                iF = (0, g.forwardRef)((e, t) => (0, m.jsx)(iW, { forwardRef: t, ...e })),
                iK = (0, g.createContext)(null);
            var iV = a(82640),
                iG = a.n(iV),
                iH = a(17533),
                iY = a(95210),
                iq = a(27817);
            let i$ = (e) => {
                    let { onPinClick: t, isPinned: a } = e,
                        { formatMessage: i } = (0, C.A)(),
                        { isCollapsed: n } = (0, g.useContext)(iK) || {},
                        [r, s] = (0, g.useState)(!1),
                        o = (0, iH.I)(),
                        l = (0, g.useCallback)((e) => {
                            (e.preventDefault(), e.stopPropagation());
                        }, []),
                        d = (0, g.useCallback)(() => {
                            (t(),
                                o({
                                    actionType: a ? Z.ActionType.Unpin : Z.ActionType.Pin,
                                    userInteractionType: Z.UserInteractionType.Tap,
                                    entityType: Z.EntityTypes.Menu,
                                    entityId: Z.EntityTypes.Menu,
                                }));
                        }, [a, t, o]);
                    return (
                        (0, iY.N)(r),
                        (0, m.jsx)(eU.W1, {
                            className: (0, p.$)(iG().contextMenu, { [iG().contextMenu_visible]: r }),
                            onClick: l,
                            icon: (0, m.jsx)(I.t, { size: 'xxs', variant: 'more' }),
                            tabIndex: n ? -1 : 0,
                            'aria-hidden': n,
                            variant: 'text',
                            offsetOptions: 3,
                            open: r,
                            onOpenChange: s,
                            ariaLabel: i({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: S.e8.navbar.PIN_CONTEXT_MENU,
                            children: (0, m.jsx)(iq.L, { onClick: d, isPinned: a }),
                        })
                    );
                },
                iZ = (0, h.PA)((e) => {
                    var t;
                    let { className: a, album: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: s } = (0, C.A)(),
                        { isCollapsed: o, withCollapseAnimation: l } = null != (t = (0, g.useContext)(iK)) ? t : {},
                        d = (0, iL.A)(i),
                        c = (0, iP.r)(i.type, iP.c.PIN),
                        u = (0, a8.l)(),
                        _ = ((e) =>
                            (0, g.useMemo)(() => {
                                switch (e) {
                                    case ik._.PODCAST:
                                        return Z.AppScreen.PodcastScreen;
                                    case ik._.AUDIOBOOK:
                                        return Z.AppScreen.AudiobookScreen;
                                    default:
                                        return Z.AppScreen.AlbumScreen;
                                }
                            }, [e]))(i.type),
                        h = (0, e8.Z)(i.url),
                        v = ((e) => {
                            let { albumId: t, albumUrl: a, callback: i } = e,
                                { getAlbumUrlWithSavedClid: n, checkIsCurrentAlbumPage: r } = (0, iR.I)(),
                                s = (0, iO.p)();
                            return (0, E.c)((e) => {
                                if (!t || !a) {
                                    null == i || i(e);
                                    return;
                                }
                                if (r(t)) {
                                    (null == e || e.preventDefault(), s(n(t, a)));
                                    return;
                                }
                                null == i || i(e);
                            });
                        })({ albumId: i.id, albumUrl: i.url, callback: h }),
                        b = (0, ij.c)({ album: i, callback: v }),
                        x = (0, E.c)((e) => {
                            (u({ to: _, entityType: Z.EntityTypes.List, entityId: Z.EntityTypes.List }), b(e));
                        }),
                        f = !i.isCoverRestrictedByContentSettings,
                        N = (0, g.useMemo)(
                            () =>
                                (0, m.jsxs)(j.m, {
                                    ...r,
                                    enabled: o,
                                    children: [
                                        (0, m.jsx)(eH.t, {
                                            className: iG().cover,
                                            radius: 'xs',
                                            children: (0, m.jsx)(ty.B, {
                                                className: iG().image,
                                                'aria-hidden': !0,
                                                src: i.coverUri,
                                                isAvailable: f,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                        }),
                                        (0, m.jsx)(j.Z, {
                                            className: iG().tooltip,
                                            children: (0, m.jsx)(ez.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: i.title }),
                                        }),
                                    ],
                                }),
                            [i.coverUri, i.title, o, f, r],
                        );
                    return (0, m.jsx)(iF, {
                        ref: n,
                        ariaLabel: s({ id: 'entity-names.album-name' }, { albumName: i.title }),
                        className: (0, p.$)(iG().root, a),
                        title: i.title,
                        entityUrl: i.url,
                        subtitle: c,
                        cover: N,
                        isCollapsed: !!o,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i$, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: x,
                    });
                }),
                iX = (0, g.forwardRef)((e, t) => (0, m.jsx)(iZ, { forwardRef: t, ...e }));
            var iQ = a(91959),
                iJ = a(77455);
            let i0 = (0, h.PA)((e) => {
                    var t;
                    let { className: a, artist: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: s } = (0, C.A)(),
                        { isCollapsed: o, withCollapseAnimation: l } = null != (t = (0, g.useContext)(iK)) ? t : {},
                        d = (0, iJ.A)(i),
                        c = (0, a8.l)(),
                        u = (0, e8.Z)(i.url),
                        _ = (0, iQ.S)({ artist: i, callback: u }),
                        h = (0, E.c)((e) => {
                            (c({ to: Z.AppScreen.ArtistScreen, entityType: Z.EntityTypes.List, entityId: Z.EntityTypes.List }), _(e));
                        }),
                        v = (0, g.useMemo)(
                            () =>
                                (0, m.jsx)(eH.t, {
                                    className: iG().cover,
                                    radius: 'round',
                                    children: (0, m.jsxs)(j.m, {
                                        ...r,
                                        enabled: o,
                                        children: [
                                            (0, m.jsx)(eR._, {
                                                className: iG().image,
                                                'aria-hidden': !0,
                                                src: i.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                            (0, m.jsx)(j.Z, {
                                                className: iG().tooltip,
                                                children: (0, m.jsx)(ez.t, {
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
                            [i.coverUri, i.name, o, r],
                        );
                    return (0, m.jsx)(iF, {
                        ref: n,
                        ariaLabel: s({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                        className: (0, p.$)(iG().root, a),
                        title: i.name,
                        entityUrl: i.url,
                        subtitle: (0, m.jsx)(T.A, { id: 'entity-names.artist' }),
                        cover: v,
                        isCollapsed: !!o,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i$, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: h,
                    });
                }),
                i1 = (0, g.forwardRef)((e, t) => (0, m.jsx)(i0, { forwardRef: t, ...e }));
            var i2 = a(24460);
            let i5 = (e) => {
                    var t;
                    let { className: a, playlist: i, forwardRef: n, tooltipOptions: r } = e,
                        { formatMessage: s } = (0, C.A)(),
                        { isCollapsed: o, withCollapseAnimation: l } = null != (t = (0, g.useContext)(iK)) ? t : {},
                        d = (0, i2.A)(i),
                        c = (0, a8.l)(),
                        u = (0, E.c)(() => {
                            c({ to: Z.AppScreen.PlaylistScreen, entityType: Z.EntityTypes.List, entityId: Z.EntityTypes.List });
                        }),
                        _ = (0, g.useMemo)(
                            () =>
                                (0, m.jsx)(eH.t, {
                                    className: iG().cover,
                                    radius: 'xs',
                                    children: (0, m.jsxs)(j.m, {
                                        ...r,
                                        enabled: o,
                                        children: [
                                            (0, m.jsx)(eR._, {
                                                'aria-hidden': !0,
                                                className: iG().image,
                                                src: i.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                            (0, m.jsx)(j.Z, {
                                                className: iG().tooltip,
                                                children: (0, m.jsx)(ez.t, {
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
                            [o, i.coverUri, i.title, r],
                        );
                    return (0, m.jsx)(iF, {
                        ref: n,
                        ariaLabel: s({ id: 'entity-names.playlist-name' }, { playlistName: i.title }),
                        className: (0, p.$)(iG().root, a),
                        title: i.title,
                        entityUrl: i.url,
                        subtitle: (0, m.jsx)(T.A, { id: 'entity-names.playlist' }),
                        cover: _,
                        isCollapsed: !!o,
                        withCollapseAnimation: !!l,
                        contextMenu: (0, m.jsx)(i$, { onPinClick: d, isPinned: i.isPinned }),
                        onClick: u,
                    });
                },
                i8 = (0, g.forwardRef)((e, t) => (0, m.jsx)(i5, { forwardRef: t, ...e }));
            var i4 = a(46640),
                i6 = a(52104),
                i9 = a(16112),
                i7 = a(55211),
                i3 = a(5407),
                ne = a(64284),
                nt = a(90420),
                na = a(39267);
            let ni = (0, h.PA)((e) => {
                    var t;
                    let { className: a, vibe: i, forwardRef: n, tooltipOptions: r } = e,
                        s = (0, g.useId)(),
                        { formatMessage: o } = (0, C.A)(),
                        { isCollapsed: l, withCollapseAnimation: d } = null != (t = (0, g.useContext)(iK)) ? t : {},
                        [c, u] = (0, g.useState)(!1),
                        _ = (0, i9.A)(i),
                        { freeAccess: h } = (0, L.g)(),
                        { state: v, setState: x } = (0, eq.e)(!1),
                        f = (0, i4.D)(),
                        N = (0, i6.g)(),
                        A = (0, i3.P)(),
                        T = i.stationType === nt.q7,
                        { isPlaying: y, togglePlay: S, isCurrent: w } = (0, O.B)({ seeds: i.seeds, pageIdForFrom: aN.b.SIDEBAR, blockIdForFrom: ne.U.RADIO }),
                        B = (0, E.c)(async () =>
                            h.isVibeStartRestricted ? void x(!0) : (y ? f({ actionType: Z.ActionType.Pause, userInteractionType: Z.UserInteractionType.Tap }) : N(), S()),
                        ),
                        I = (0, E.c)(() => {
                            A() ||
                                (u(!0),
                                B().finally(() => {
                                    u(!1);
                                }));
                        }),
                        k = (0, g.useMemo)(
                            () => (0, m.jsx)(ez.t, { id: s, variant: 'span', type: 'controls', size: 's', lineClamp: 1, children: i.title }),
                            [s, i.title],
                        ),
                        P = (0, b.L)(() => {
                            var e;
                            return i.shouldShowAgent && i.agent
                                ? (0, m.jsx)(i7.n, {
                                      agent: i.agent,
                                      isCurrent: w,
                                      isPlaying: y,
                                      onPlayButtonClick: I,
                                      className: (0, p.$)({ [iG().multivibeContainer]: T }),
                                      coverClassName: (0, p.$)({ [iG().multivibeCover]: T }),
                                      entityCoverClassName: (0, p.$)({ [iG().multivibeAvatar]: T }),
                                      controlClassName: (0, p.$)({ [iG().multivibeControl]: T }),
                                  })
                                : (0, m.jsx)(na.q, {
                                      isCurrent: w,
                                      isPlaying: y,
                                      isAvailable: !0,
                                      isPlayButtonLoading: c,
                                      onPlayButtonClick: I,
                                      title: i.title,
                                      entityCoverStyle: { backgroundColor: null == (e = i.colors) ? void 0 : e.average },
                                      ariaDescribedBy: s,
                                      coverUri: i.backgroundImageUrl,
                                      radius: 'round',
                                      className: (0, p.$)({ [iG().multivibeContainer]: T }),
                                      withLoadingIndicator: !1,
                                      coverClassName: (0, p.$)({ [iG().multivibeCover]: T }),
                                      entityCoverClassName: (0, p.$)({ [iG().multivibeAvatar]: T }),
                                      controlClassName: (0, p.$)({ [iG().multivibeControl]: T }),
                                  });
                        }),
                        R = (0, b.L)(() =>
                            (0, m.jsxs)(j.m, {
                                ...r,
                                enabled: l,
                                children: [
                                    P,
                                    (0, m.jsx)(j.Z, {
                                        className: iG().tooltip,
                                        children: (0, m.jsx)(ez.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: i.title }),
                                    }),
                                ],
                            }),
                        ),
                        M = (0, g.useCallback)(
                            () =>
                                (0, m.jsx)(iF, {
                                    ref: n,
                                    ariaLabel: o({ id: 'entity-names.vibe-name' }, { vibeName: i.title }),
                                    onDoubleClick: B,
                                    className: (0, p.$)(iG().root, a),
                                    isCollapsed: !!l,
                                    contextMenu: (0, m.jsx)(i$, { onPinClick: _, isPinned: i.isPinned }),
                                    withCollapseAnimation: !!d,
                                    title: k,
                                    subtitle: i.getDescription(o({ id: 'entity-names.my-vibe' })),
                                    cover: R,
                                }),
                            [n, B, a, l, _, i, d, k, o, R],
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
                nn = (0, g.forwardRef)((e, t) => (0, m.jsx)(ni, { forwardRef: t, ...e }));
            var nr = a(9889),
                ns = a.n(nr);
            let no = id({ placement: 'right', padding: 20 }),
                nl = { enter: ns().pin_enter, enterActive: ns().pin_enter_active, exit: ns().pin_exit, exitActive: ns().pin_exit_active },
                nd = (0, h.PA)((e) => {
                    var t;
                    let { className: a, withCollapseAnimation: i, isCollapsed: n, style: r } = e,
                        { formatMessage: s } = (0, C.A)(),
                        { pinsCollection: o } = (0, L.g)(),
                        l = o.filteredItems,
                        d = null == l ? void 0 : l.map(() => (0, g.createRef)()),
                        c = (0, g.useMemo)(() => ({ withCollapseAnimation: i, isCollapsed: n }), [n, i]),
                        u = l && l.length > 0,
                        _ = l && l.length >= 3;
                    return (0, m.jsx)(iK.Provider, {
                        value: c,
                        children: (0, m.jsx)('div', {
                            className: (0, p.$)(ns().root, { [ns().root_withScroll]: _, [ns().root_hasPins]: u }, a),
                            style: r,
                            'data-test-id': S.e8.navbar.PIN_LIST,
                            children: (0, m.jsx)('div', {
                                role: 'list',
                                'aria-label': s({ id: 'navigation.pins-list' }),
                                className: ns().content,
                                children: (0, m.jsx)(ih.F, {
                                    blockId: Z.EntityTypes.List,
                                    blockType: Z.EntityTypes.List,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: null != (t = null == l ? void 0 : l.length) ? t : 0,
                                    children: (0, m.jsx)(iw.A, {
                                        component: null,
                                        children:
                                            null == l
                                                ? void 0
                                                : l.map((e, t) => {
                                                      switch (e.type) {
                                                          case iI._.ALBUM_ITEM:
                                                              return (0, m.jsx)(
                                                                  iB.A,
                                                                  {
                                                                      classNames: nl,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(iX, {
                                                                          className: ns().pin,
                                                                          tooltipOptions: no,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          album: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iI._.ARTIST_ITEM:
                                                              return (0, m.jsx)(
                                                                  iB.A,
                                                                  {
                                                                      classNames: nl,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(i1, {
                                                                          className: ns().pin,
                                                                          tooltipOptions: no,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          artist: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iI._.PLAYLIST_ITEM:
                                                              return (0, m.jsx)(
                                                                  iB.A,
                                                                  {
                                                                      classNames: nl,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(i8, {
                                                                          className: ns().pin,
                                                                          tooltipOptions: no,
                                                                          ref: null == d ? void 0 : d[t],
                                                                          playlist: e.data,
                                                                      }),
                                                                  },
                                                                  e.data.pinId,
                                                              );
                                                          case iI._.WAVE_ITEM:
                                                              var a;
                                                              return (0, m.jsx)(
                                                                  iB.A,
                                                                  {
                                                                      classNames: nl,
                                                                      nodeRef: null == d ? void 0 : d[t],
                                                                      timeout: 270,
                                                                      children: (0, m.jsx)(iv.B, {
                                                                          objectType: Z.DomainObjectType.Wave,
                                                                          objectId: null != (a = e.data.seeds[0]) ? a : '',
                                                                          objectPosX: 1,
                                                                          objectPosY: t + 1,
                                                                          children: (0, m.jsx)(nn, {
                                                                              className: ns().pin,
                                                                              tooltipOptions: no,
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
                nc = { src: '/_next/static/media/ticket_dark.e3f71083.webp' },
                nu = { src: '/_next/static/media/ticket_dark_selected.5dae649d.webp' },
                n_ = { src: '/_next/static/media/ticket_light.b4d7c8f5.webp' },
                nm = { src: '/_next/static/media/ticket_light_selected.d040592e.webp' };
            var np = a(98675),
                nh = a.n(np);
            let nv = (e) => {
                    let { isSelected: t, forwardRef: a } = e,
                        { theme: i } = (0, G.W)(),
                        n = (0, b.L)(() => {
                            switch (i) {
                                case F.S.Dark:
                                    if (t) return nu.src;
                                    return nc.src;
                                case F.S.Light:
                                    if (t) return nm.src;
                                    return n_.src;
                            }
                        });
                    return (0, m.jsx)(eR._, { ref: a, className: nh().root, fit: 'contain', withLoadingIndicator: !1, src: n });
                },
                nb = (0, g.forwardRef)((e, t) => (0, m.jsx)(nv, { forwardRef: t, ...e }));
            var nx = a(66294),
                ng = a.n(nx),
                nf = a(72131),
                nN = (function (e) {
                    return ((e.WINDOWS = 'WINDOWS'), (e.MACOS = 'MACOS'), (e.UNKNOWN = 'UNKNOWN'), e);
                })({}),
                nA = a(79275),
                nC = a.n(nA);
            let nT = { exit: nC().bar_exit, exitActive: nC().bar_exit_active, enter: nC().bar_enter, enterActive: nC().bar_enter_active },
                ny = { exit: nC().button_exit, exitActive: nC().button_exit_active, enter: nC().button_enter, enterActive: nC().button_enter_active },
                nS = (e) => {
                    let { className: t, children: a, button: i, isCollapsed: n, barClassName: r } = e,
                        s = (0, g.useRef)(null),
                        o = (0, g.useRef)(null);
                    return (0, m.jsxs)('div', {
                        className: (0, p.$)(nC().root, t),
                        children: [
                            (0, m.jsx)(iB.A, {
                                nodeRef: o,
                                in: n,
                                timeout: 150,
                                classNames: ny,
                                unmountOnExit: !0,
                                children: (0, m.jsx)('div', { className: (0, p.$)(nC().button), ref: o, children: i }),
                            }),
                            (0, m.jsx)(iB.A, {
                                nodeRef: s,
                                in: !n,
                                timeout: 150,
                                classNames: nT,
                                unmountOnExit: !0,
                                children: (0, m.jsx)('div', { className: (0, p.$)(nC().bar, r), ref: s, children: a }),
                            }),
                        ],
                    });
                },
                nE = (e) => {
                    switch (e) {
                        case nN.MACOS:
                            return 'macos';
                        case nN.WINDOWS:
                            return 'windows';
                        default:
                            return 'musicLogo';
                    }
                },
                nw = (e) => {
                    let { formatMessage: t } = (0, C.A)();
                    switch (e) {
                        case nN.MACOS:
                            return t({ id: 'sidebar.download-macos' });
                        case nN.WINDOWS:
                            return t({ id: 'sidebar.download-windows' });
                        default:
                            return t({ id: 'sidebar.download-app' });
                    }
                };
            var nB = a(10748),
                nI = a.n(nB);
            let nk = (e) => {
                    let { variant: t, forwardRef: a, onDownloadClick: i, onCloseClick: n } = e,
                        { formatMessage: r } = (0, C.A)(),
                        s = nw(t),
                        o = (0, g.useMemo)(() => {
                            let e = { span: (e) => (0, m.jsx)('span', { className: nI().textBright, children: e }) };
                            switch (t) {
                                case nN.MACOS:
                                    return r({ id: 'sidebar.download-macos-formatted' }, e);
                                case nN.WINDOWS:
                                    return r({ id: 'sidebar.download-windows-formatted' }, e);
                                default:
                                    return r({ id: 'sidebar.download-app-formatted' }, e);
                            }
                        }, [r, t]);
                    return (0, m.jsx)('section', {
                        ref: a,
                        'aria-label': s,
                        children: (0, m.jsxs)(eH.t, {
                            radius: 'm',
                            className: nI().root,
                            children: [
                                (0, m.jsx)(B.t, {
                                    color: 'secondary',
                                    radius: 'round',
                                    variant: 'text',
                                    size: 'xxxs',
                                    className: nI().closeButton,
                                    icon: (0, m.jsx)(I.t, { variant: 'close', size: 'xxs', className: nI().closeButtonIcon }),
                                    withRipple: !1,
                                    onClick: n,
                                    'aria-label': r({ id: 'interface-actions.close' }),
                                }),
                                (0, m.jsx)(ez.t, { variant: 'div', className: nI().text, size: 'm', children: o }),
                                (0, m.jsx)(B.t, {
                                    color: 'secondary',
                                    radius: 'xxxl',
                                    size: 'xs',
                                    variant: 'default',
                                    role: 'link',
                                    withRipple: !0,
                                    flexIcon: !0,
                                    'aria-label': s,
                                    onClick: i,
                                    icon: (0, m.jsx)(I.t, { variant: nE(t), size: 'xxs', className: nI().downloadButtonIcon }),
                                    'data-test-id': S.e8.navbar.DOWNLOAD_APP_BUTTON_ENLARGED,
                                    children: (0, m.jsx)(ez.t, {
                                        variant: 'span',
                                        className: nI().downloadButtonText,
                                        size: 'm',
                                        children: (0, m.jsx)(T.A, { id: 'offline.download' }),
                                    }),
                                }),
                            ],
                        }),
                    });
                },
                nj = (0, g.forwardRef)((e, t) => (0, m.jsx)(nk, { forwardRef: t, ...e }));
            var nP = a(3030),
                nR = a.n(nP);
            let nO = (e) => {
                    let { variant: t, onDownloadClick: a } = e,
                        i = nw(t),
                        n = (0, g.useMemo)(() => nE(t), [t]);
                    return (0, m.jsxs)(eH.t, {
                        radius: 'm',
                        className: nR().root,
                        children: [
                            (0, m.jsx)(I.t, { variant: n, className: nR().icon }),
                            (0, m.jsxs)(j.m, {
                                placement: 'left',
                                offsetOptions: 4,
                                children: [
                                    (0, m.jsx)(B.t, {
                                        className: nR().button,
                                        color: 'secondary',
                                        radius: 'round',
                                        size: 'xs',
                                        variant: 'default',
                                        role: 'link',
                                        withRipple: !0,
                                        flexIcon: !0,
                                        onClick: a,
                                        icon: (0, m.jsx)(I.t, { variant: 'download', size: 'xxs', className: nR().buttonIcon }),
                                        'aria-label': i,
                                        'data-test-id': S.e8.navbar.DOWNLOAD_APP_BUTTON_MINIMIZED,
                                    }),
                                    (0, m.jsx)(j.Z, {
                                        children: (0, m.jsx)(ez.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', lineClamp: 1, children: i }),
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                nL = (0, h.PA)((e) => {
                    var t;
                    let { isCollapsed: a } = e,
                        { settings: i } = (0, L.g)(),
                        n = (0, t9.N)(),
                        r = n.get(t6.oo),
                        s = n.get(t6.V4),
                        [o, l] = (0, g.useState)(!1),
                        d = (0, a8.l)(),
                        { hash: c } = (0, a4.g)(),
                        u = (0, g.useMemo)(() => {
                            var e;
                            switch (null == (e = i.browserInfo) ? void 0 : e.OSFamily) {
                                case 'MacOS':
                                    return nN.MACOS;
                                case 'Windows':
                                    return nN.WINDOWS;
                                default:
                                    return nN.UNKNOWN;
                            }
                        }, [null == (t = i.browserInfo) ? void 0 : t.OSFamily]),
                        _ = (0, nf._)(s.downloadDesktop.url),
                        p = (0, g.useCallback)(() => {
                            (c && d({ ...io, to: Z.AppScreen.AppDownloadScreen }), window.open(_, '_blank', 'noreferrer noopener'));
                        }, [d, c, _]),
                        h = (0, g.useCallback)(() => {
                            (r.set(aI.c.NavbarDownloadBarIsHidden, !0, { expires: 30 }), l(!0));
                        }, [r]);
                    return o
                        ? null
                        : (0, m.jsx)(nS, {
                              isCollapsed: a,
                              button: (0, m.jsx)(nO, { variant: u, onDownloadClick: p }),
                              children: (0, m.jsx)(nj, { variant: u, onDownloadClick: p, onCloseClick: h }),
                          });
                });
            var nM = a(45213),
                nD = a.n(nM);
            let nU = 'PLUSBAR_BUTTON_INTERSECTION_PROPERTY_ID',
                nz = (0, h.PA)((e) => {
                    let { shouldFetchOffers: t, ...a } = e,
                        { user: i } = (0, L.g)(),
                        [n, r] = (0, t8.d)(),
                        { formatMessage: s } = (0, C.A)(),
                        {
                            mainText: o,
                            isShimmerVisible: l,
                            isShimmerActive: d,
                            openPaymentWidgetModal: c,
                            saveOfferAndAuthorize: u,
                        } = (0, t4.D)({ storeName: 'music', isEnabled: t, offerElement: { element: n, intersectionPropertyId: nU } }),
                        _ = (0, b.L)(() => o || s({ id: 'authorization.start-button' })),
                        p = (0, E.c)(() => {
                            if (!i.isAuthorized) return void u();
                            c();
                        });
                    return l
                        ? (0, m.jsx)(tz.W, { className: nD().plusButtonShimmer, isActive: d, radius: 'xxxl' })
                        : (0, m.jsx)(B.t, {
                              className: nD().root,
                              isBlock: !0,
                              radius: 'xxxl',
                              size: 'm',
                              color: 'plus',
                              onClick: p,
                              ref: r,
                              'data-intersection-property-id': nU,
                              ...a,
                              children: (0, m.jsx)(ez.t, { variant: 'div', size: 's', lineClamp: 2, children: _ }),
                          });
                });
            function nW() {
                return (nW = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            nz.displayName = 'PlusNavbarButton';
            let nF = function (e) {
                return g.createElement(
                    'svg',
                    nW({ viewBox: '0 0 58 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    g.createElement(
                        'g',
                        { clipPath: 'url(#clip0_2521_25547)' },
                        g.createElement(
                            'g',
                            { clipPath: 'url(#clip1_2521_25547)' },
                            i || (i = g.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' })),
                            n ||
                                (n = g.createElement('path', {
                                    d: 'M40.4184 5.14279C41.6821 4.20644 43.1756 3.6404 44.7322 3.49976V6.07553C43.726 6.20598 42.765 6.59121 41.943 7.20031C40.9138 7.96298 40.1569 9.03624 39.7839 10.2618C39.411 11.4873 39.4419 12.8003 39.8719 14.007C40.3019 15.2137 41.1084 16.2502 42.1723 16.9637C43.2362 17.6773 44.5013 18.03 45.7809 17.9698C47.0605 17.9097 48.2869 17.4399 49.2792 16.6298C50.2716 15.8197 50.9773 14.712 51.2922 13.4703C51.5119 12.6042 51.5334 11.7049 51.3613 10.8378L53.5243 9.09892L53.5229 9.0849C54.1067 10.691 54.1959 12.4383 53.7744 14.1C53.3245 15.8738 52.3163 17.4561 50.8987 18.6135C49.4811 19.7708 47.7291 20.4419 45.9011 20.5278C44.0731 20.6137 42.2658 20.1099 40.7459 19.0906C39.2261 18.0713 38.074 16.5905 37.4597 14.8666C36.8453 13.1428 36.8013 11.2671 37.334 9.51633C37.8668 7.76555 38.948 6.23231 40.4184 5.14279Z',
                                    fill: '#FCCA00',
                                })),
                            r ||
                                (r = g.createElement('path', {
                                    d: 'M51.8934 6.34507L51.9025 6.36777L50.457 8.66347C49.9314 7.88453 49.227 7.23618 48.4027 6.77726V12.0016C48.4027 13.6044 47.1033 14.9038 45.5004 14.9038C43.8975 14.9038 42.5981 13.6044 42.5981 12.0016C42.5981 10.3987 43.8975 9.09931 45.5004 9.09931C46.1011 9.09931 46.6592 9.28181 47.1223 9.59441V3.61938C49.0065 3.98181 50.6703 4.96381 51.8934 6.34507Z',
                                    fill: '#FC3F1D',
                                })),
                            g.createElement(
                                'mask',
                                { id: 'mask0_2521_25547', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: 33, y: 0, width: 25, height: 24 },
                                s || (s = g.createElement('circle', { cx: 45.5005, cy: 12, r: 12, fill: 'white' })),
                            ),
                            o || (o = g.createElement('g', { mask: 'url(#mask0_2521_25547)' })),
                            l ||
                                (l = g.createElement(
                                    'g',
                                    { clipPath: 'url(#clip2_2521_25547)' },
                                    g.createElement('rect', { width: 24, height: 24, transform: 'translate(33.5005)', fill: 'black' }),
                                    g.createElement('path', {
                                        d: 'M57.5002 3.59937L45.121 10.2255L51.5722 3.59937L47.9962 3.59937L43.6042 9.6956V3.59937L40.7002 3.59937V20.3994H43.6042V14.313L47.9962 20.3994H51.5722L45.2885 13.9815L57.5002 20.3994V17.2794L46.3623 12.811L57.5002 13.5594V10.4394L46.4328 11.1589L57.5002 6.71936V3.59937Z',
                                        fill: 'url(#paint0_radial_2521_25547)',
                                    }),
                                )),
                        ),
                    ),
                    d ||
                        (d = g.createElement(
                            'g',
                            { clipPath: 'url(#clip3_2521_25547)' },
                            g.createElement('rect', { x: 17.0005, width: 24, height: 24, rx: 12, fill: 'white' }),
                            g.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M41.0005 12C41.0005 18.6274 35.6279 24 29.0005 24C22.3731 24 17.0005 18.6274 17.0005 12C17.0005 5.37258 22.3731 0 29.0005 0C30.2956 0 31.5427 0.205154 32.7112 0.584736L29.9763 9H21.9892L21.0132 12H29.0013L26.6613 19.2H29.9613L32.3013 12L41.0005 12ZM40.6224 9H33.2763L35.5662 1.95391C38.0324 3.56896 39.8677 6.06758 40.6224 9Z',
                                fill: 'url(#paint1_linear_2521_25547)',
                            }),
                        )),
                    c ||
                        (c = g.createElement('path', {
                            d: 'M12.5 24C19.1274 24 24.5 18.6274 24.5 12C24.5 5.37258 19.1274 0 12.5 0C5.87258 0 0.5 5.37258 0.5 12C0.5 18.6274 5.87258 24 12.5 24Z',
                            fill: 'black',
                        })),
                    u ||
                        (u = g.createElement('path', {
                            d: 'M18.2943 10.6431C18.2943 10.6431 21.283 14.8271 21.2703 14.8639C21.2143 15.024 21.154 15.1821 21.0895 15.338C21.0747 15.3735 17.35 12.1585 17.35 12.1585C17.35 12.1585 18.3728 19.0145 18.3525 19.0314C18.2041 19.1531 18.0528 19.2706 17.8972 19.383C17.8757 19.3986 15.6594 12.6669 15.6594 12.6669C15.6594 12.6669 12.5603 21.1641 12.5342 21.1646C12.4861 21.1654 12.4376 21.1658 12.3896 21.1658C12.2277 21.1658 12.0671 21.1616 11.9069 21.1536C11.8828 21.1523 13.7581 12.101 13.7581 12.101C13.7581 12.101 4.94181 17.5004 4.92916 17.4839C4.80269 17.3199 4.68169 17.1517 4.56617 16.9789C4.55395 16.9607 12.2686 10.4711 12.2686 10.4711C12.269 10.4716 3.15343 9.90658 3.15723 9.88756C3.19601 9.69233 3.2407 9.49879 3.29129 9.30821C3.29593 9.29003 12.0532 8.60038 12.0532 8.60038C12.0532 8.60038 5.65977 5.13649 5.67495 5.12085C5.80606 4.98689 5.94139 4.85674 6.08052 4.73039C6.09738 4.71517 13.1383 7.06726 13.1383 7.06726C13.1383 7.06726 10.9718 2.40366 11.011 2.39774C11.1691 2.3745 11.328 2.35506 11.4886 2.33985C11.5224 2.33689 15.1704 6.63623 15.1704 6.63623C15.1704 6.63623 16.3365 3.16388 16.3711 3.18036C16.5363 3.25811 16.6991 3.34009 16.8588 3.42672C16.8888 3.44278 16.9891 7.20502 16.9891 7.20502C16.9891 7.20502 19.8066 5.92333 19.8133 5.93178C19.9116 6.05814 20.0068 6.18702 20.0987 6.31887C20.1046 6.32732 18.0401 8.74829 18.0401 8.74829C18.0401 8.74829 21.6506 10.0397 21.6565 10.0735C21.6835 10.2261 21.7071 10.3794 21.7265 10.5341C21.7303 10.5658 18.2943 10.6431 18.2943 10.6431Z',
                            fill: '#FED42B',
                        })),
                    _ ||
                        (_ = g.createElement(
                            'defs',
                            null,
                            g.createElement(
                                'radialGradient',
                                {
                                    id: 'paint0_radial_2521_25547',
                                    cx: 0,
                                    cy: 0,
                                    r: 1,
                                    gradientUnits: 'userSpaceOnUse',
                                    gradientTransform: 'translate(40.7002 3.59937) rotate(45) scale(23.7588)',
                                },
                                g.createElement('stop', { offset: 0.5, stopColor: '#FF5500' }),
                                g.createElement('stop', { offset: 1, stopColor: '#BBFF00' }),
                            ),
                            g.createElement(
                                'linearGradient',
                                { id: 'paint1_linear_2521_25547', x1: 17.0005, y1: 10.4, x2: 41.0005, y2: 10.4, gradientUnits: 'userSpaceOnUse' },
                                g.createElement('stop', { stopColor: '#FF5C4D' }),
                                g.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                g.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            g.createElement(
                                'clipPath',
                                { id: 'clip0_2521_25547' },
                                g.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' }),
                            ),
                            g.createElement(
                                'clipPath',
                                { id: 'clip1_2521_25547' },
                                g.createElement('rect', { x: 33.5005, width: 24, height: 24, rx: 12, fill: 'white' }),
                            ),
                            g.createElement(
                                'clipPath',
                                { id: 'clip2_2521_25547' },
                                g.createElement('rect', { width: 24, height: 24, fill: 'white', transform: 'translate(33.5005)' }),
                            ),
                            g.createElement(
                                'clipPath',
                                { id: 'clip3_2521_25547' },
                                g.createElement('rect', { x: 17.0005, width: 24, height: 24, rx: 12, fill: 'white' }),
                            ),
                        )),
                );
            };
            var nK = a(89057),
                nV = a.n(nK);
            let nG = (e) => {
                    let { className: t, forwardRef: a, shouldFetchOffers: i } = e,
                        {
                            paywall: { modal: n },
                        } = (0, L.g)(),
                        { formatMessage: r } = (0, C.A)();
                    return (0, m.jsxs)('section', {
                        className: (0, p.$)(nV().root, t),
                        ref: a,
                        'aria-label': r({ id: 'plusbar.subscription-activation' }),
                        'data-test-id': S.e8.plusBar.PLUS_BAR,
                        children: [
                            (0, m.jsx)(nF, { className: nV().logos, 'aria-hidden': 'true' }),
                            (0, m.jsx)(ez.t, {
                                className: nV().title,
                                variant: 'div',
                                size: 'm',
                                weight: 'medium',
                                'data-test-id': S.e8.plusBar.PLUS_BAR_TITLE,
                                children: (0, m.jsx)(T.A, { id: 'plusbar.title', values: { br: '\n', nbsp: '\xa0' } }),
                            }),
                            (0, m.jsx)(ez.t, {
                                className: nV().addition,
                                variant: 'div',
                                size: 'xs',
                                weight: 'normal',
                                'data-test-id': S.e8.plusBar.PLUS_BAR_ADDITION,
                                children: (0, m.jsx)(T.A, { id: 'plusbar.text', values: { br: '\n', nbsp: '\xa0' } }),
                            }),
                            (0, m.jsxs)('div', {
                                className: nV().buttons,
                                children: [
                                    (0, m.jsx)(nz, { shouldFetchOffers: i, 'data-test-id': S.e8.plusBar.PLUS_BAR_OFFER_BUTTON }),
                                    (0, m.jsx)(B.t, {
                                        className: nV().button,
                                        isBlock: !0,
                                        radius: 'xxxl',
                                        size: 'm',
                                        variant: 'text',
                                        color: 'primary',
                                        withRipple: !1,
                                        onClick: n.open,
                                        'data-test-id': S.e8.plusBar.PLUS_BAR_PAYWALL_BUTTON,
                                        children: (0, m.jsx)(T.A, { id: 'interface-actions.more-details' }),
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                nH = (0, g.forwardRef)((e, t) =>
                    (0, m.jsx)(tX.r, { page: tQ.l.SIDEBAR, places: [tJ.R.SIDEBAR_BANNER], children: (0, m.jsx)(nG, { forwardRef: t, ...e }) }),
                );
            var nY = a(9995),
                nq = a.n(nY);
            let n$ = (0, h.PA)((e) => {
                let { isCollapsed: t, shouldFetchOffers: a } = e,
                    { formatMessage: i } = (0, C.A)(),
                    {
                        paywall: { modal: n },
                    } = (0, L.g)();
                return (0, m.jsx)(nS, {
                    className: nq().root,
                    isCollapsed: t,
                    button: (0, m.jsxs)(j.m, {
                        ...ic,
                        enabled: t,
                        children: [
                            (0, m.jsx)(B.t, {
                                variant: 'text',
                                withRipple: !1,
                                size: 'xxs',
                                icon: (0, m.jsx)(I.t, { className: nq().icon, variant: 'plusOutlined' }),
                                className: (0, p.$)(nq().button, nq().important),
                                'aria-label': i({ id: 'plusbar.subscription-activation' }),
                                onClick: n.open,
                                'data-test-id': S.e8.navbar.PAYWALL_BUTTON_MINIMIZED,
                            }),
                            (0, m.jsx)(j.Z, {
                                children: (0, m.jsx)(ez.t, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: (0, m.jsx)(T.A, { id: 'plusbar.subscription-activation' }),
                                }),
                            }),
                        ],
                    }),
                    children: (0, m.jsx)(nH, { shouldFetchOffers: a }),
                });
            });
            n$.displayName = 'NavbarDesktopAnimatedPlusBar';
            var nZ = a(22383),
                nX = a(4213),
                nQ = a.n(nX);
            let nJ = () => {
                let { formatMessage: e } = (0, C.A)(),
                    t = e({ id: 'authorization.enter-title' }),
                    a = e({ id: 'authorization.enter-subtitle' });
                return (0, m.jsxs)('div', {
                    className: nQ().root,
                    'data-test-id': S.e8.unauthBar.UNAUTH_BAR,
                    children: [
                        (0, m.jsx)(g.Suspense, { children: (0, m.jsx)(nZ.F, { className: nQ().userProfile, userIdClassName: nQ().userId, variant: 'desktop' }) }),
                        (0, m.jsx)(ez.t, {
                            className: nQ().title,
                            size: 'm',
                            variant: 'div',
                            weight: 'bold',
                            'data-test-id': S.e8.unauthBar.UNAUTH_BAR_TITLE,
                            children: t,
                        }),
                        (0, m.jsx)(ez.t, {
                            className: nQ().subtitle,
                            size: 'xs',
                            variant: 'div',
                            weight: 'medium',
                            'data-test-id': S.e8.unauthBar.UNAUTH_BAR_ADDITION,
                            children: a,
                        }),
                        (0, m.jsx)(an.H, { size: 's', isBlock: !0 }),
                    ],
                });
            };
            var n0 = a(91129),
                n1 = a.n(n0);
            let n2 = (0, h.PA)((e) => {
                let { isCollapsed: t, withUserProfileAnimation: a } = e,
                    { user: i } = (0, L.g)();
                return i.isAuthorized
                    ? (0, m.jsx)('div', {
                          className: n1().userProfileContainer,
                          children: (0, m.jsx)(nZ.F, {
                              className: n1().userProfile,
                              userIdClassName: n1().userId,
                              metaClassName: (0, p.$)(n1().userMeta, { [n1().userMeta_withAnimation]: a, [n1().userMeta_collapsed]: t }),
                              withMeta: !0,
                          }),
                      })
                    : (0, m.jsx)(nS, {
                          barClassName: n1().unauthorizedBar,
                          isCollapsed: t,
                          button: (0, m.jsxs)(j.m, {
                              ...ic,
                              enabled: t,
                              children: [
                                  (0, m.jsx)('div', { className: n1().userProfileContainer, children: (0, m.jsx)(nZ.F, { className: n1().userProfile }) }),
                                  (0, m.jsx)(j.Z, {
                                      children: (0, m.jsx)(ez.t, {
                                          variant: 'span',
                                          type: 'text',
                                          size: 's',
                                          weight: 'medium',
                                          children: (0, m.jsx)(T.A, { id: 'authorization.enter-tooltip' }),
                                      }),
                                  }),
                              ],
                          }),
                          children: (0, m.jsx)(nJ, {}),
                      });
            });
            n2.displayName = 'NavbarDesktopUserWidget';
            let n5 = (0, h.PA)((e) => {
                var t, a, i, n, r;
                let { className: s, isCollapsed: o, shownAnimation: l, handleClick: d } = e,
                    c = eN(),
                    u = ir(),
                    { formatMessage: _ } = (0, C.A)(),
                    h = (0, a7.j)(),
                    {
                        user: v,
                        experiments: b,
                        settings: x,
                        location: f,
                        modals: { bestRecommedationModal: N },
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: A },
                        },
                    } = (0, L.g)(),
                    y = ia(),
                    S = (0, t9.N)().get(t6.oo),
                    w = (0, a8.l)(),
                    { hash: P } = (0, a4.g)(),
                    R = ((e) => {
                        let t = (0, t9.N)().get(t6.oo),
                            a = eN(),
                            [i, n] = (0, g.useState)(!1);
                        return (
                            (0, g.useEffect)(() => {
                                !0 !== t.get(aI.c.NavbarCollapsed) && (((e || a) && !1 !== t.get(aI.c.NavbarCollapsed)) || n(!0));
                            }, [e, a, t]),
                            i
                        );
                    })(o),
                    O = v.isAuthorized && !v.hasPlus,
                    M = (0, ah.Q)(),
                    D = A.isVisible && A.type === es.h.BRANDING && M.isEnabled ? (null == (t = M.data) ? void 0 : t.style) : void 0,
                    U = b.checkExperiment(Y.z.WebNextPromoVeryBestRecommendations, 'on'),
                    z = b.checkExperiment(Y.z.WebNextNavbarExplicit, 'on'),
                    W = !o && z;
                null == (a = x.browserInfo) || a.isTouch;
                let F = S.get(aI.c.NavbarDownloadBarIsHidden),
                    K = b.checkExperiment(Y.z.WebNextNewWaveTab, 'on') || b.checkExperiment(Y.z.WebNextNewWaveTab, 'on1'),
                    V =
                        !(null == (i = x.browserInfo) ? void 0 : i.isTouch) &&
                        v.isAuthorized &&
                        !v.hasPlus &&
                        (null == (r = b.getExperiment(Y.z.WebNextDesktopWebFreemium)) || null == (n = r.value) ? void 0 : n.closeCollection) === 'on',
                    [G, H] = (0, g.useState)(!1),
                    [q, $] = (0, g.useState)(null),
                    Z = (0, g.useMemo)(() => y.some((e) => e.id === a3.COLLECTION && e.isEnabled), [y]),
                    X = V && Z;
                (0, g.useEffect)(() => {
                    V || H(!1);
                }, [V]);
                let Q = (0, E.c)(() => (0, m.jsx)('span', { 'aria-hidden': !0 })),
                    J = !F && e4.$3 && 0,
                    ee = (0, g.useMemo)(() => (o ? _({ id: 'sidebar.uncollapse' }) : _({ id: 'sidebar.collapse' })), [o, _]),
                    et = (0, g.useCallback)(
                        (e, t) =>
                            // for PulseSync: BEGIN render the desktop settings icon at its native size
                            e.id === a3.SETTINGS
                                ? (0, m.jsx)(I.t, { variant: 'settingsGear', size: 'xs' })
                                : e.id === a3.CONCERTS && b.checkExperiment(Y.z.WebNextConcertsTicketIcon, 'on')
                                  ? (0, m.jsx)(nb, { isSelected: t })
                                  : K
                                    ? (0, m.jsx)(I.t, { variant: t ? e.iconNewVersionSelected : e.iconNewVersion, size: 'xs' })
                                    : (0, m.jsx)(I.t, { variant: t ? e.iconSelected : e.icon, size: 'm' }),
                            // for PulseSync: END render the desktop settings icon at its native size
                        [b, K],
                    ),
                    ea = (0, E.c)(() => {
                        W && N.open();
                    }),
                    ei = (0, E.c)((e) => {
                        P && void 0 !== e.to && (f.isNotFound || void 0 !== e.entityType) && w(il(e, f.isNotFound));
                    }),
                    // for PulseSync: BEGIN share desktop navigation rendering with the settings row
                    en = (0, g.useCallback)(
                        (items, key) =>
                            (0, m.jsx)(
                                a9.Me,
                                {
                                    className: (0, p.$)({ [ng().navigationGroup]: K }),
                                    children: items.map((e) => {
                                        let t = u(e.availablePaths),
                                            a = ((e) => (e.id === a3.MUZMARKET ? (0, m.jsx)(im, { children: e.title }) : e.title))(e),
                                            i = e.id === a3.COLLECTION && !!V && e.isEnabled,
                                            n = () => ei(e.analyticsParams),
                                            r = !i && e.isEnabled && !t;
                                        return (0, m.jsx)(
                                            iE,
                                            {
                                                route: e,
                                                selected: t,
                                                shownAnimation: l,
                                                variant: 'main',
                                                isNewVisualVersion: K,
                                                withRipple: K && e.isEnabled && !t,
                                                children: (0, m.jsxs)(t0.N, {
                                                    ref: i ? $ : void 0,
                                                    href: r ? e.path : void 0,
                                                    role: 'link',
                                                    'aria-disabled': !e.isEnabled,
                                                    tabIndex: e.isEnabled ? 0 : -1,
                                                    className: (0, p.$)({ [ng().disabledNavigationItem]: !e.isEnabled }),
                                                    onClick: i
                                                        ? (e) => {
                                                              (e.preventDefault(), n(), H((e) => !e));
                                                          }
                                                        : n,
                                                    'data-test-id': is[e.id],
                                                    children: [
                                                        (0, m.jsxs)(j.m, {
                                                            ...ic,
                                                            enabled: o,
                                                            children: [
                                                                et(e, t),
                                                                (0, m.jsx)(j.Z, {
                                                                    children: (0, m.jsx)(ez.t, {
                                                                        variant: 'span',
                                                                        type: 'text',
                                                                        size: 's',
                                                                        weight: 'medium',
                                                                        children: a,
                                                                    }),
                                                                }),
                                                            ],
                                                        }),
                                                        (0, m.jsx)(ez.t, {
                                                            variant: 'span',
                                                            type: 'controls',
                                                            size: 'm',
                                                            weight: 'medium',
                                                            lineClamp: 1,
                                                            className: (0, p.$)({ [ng().title_animate]: l, [ng().title_collapsed]: o }),
                                                            children: a,
                                                        }),
                                                    ],
                                                }),
                                            },
                                            e.id,
                                        );
                                    }),
                                },
                                key,
                            ),
                        [u, o, b, b.loadingState, l, ei, et, V, H, K],
                    ),
                    // for PulseSync: END share desktop navigation rendering with the settings row
                    er = (0, g.useMemo)(
                        () =>
                            c
                                ? null
                                : (0, g.createElement)(j.m, {
                                      ...ic,
                                      key: 'collapseTooltip',
                                      enabled: o,
                                      isFocusEnabled: !1,
                                      children: [
                                          (0, m.jsx)(B.t, {
                                              className: ng().collapseButton,
                                              'aria-label': ee,
                                              radius: 'round',
                                              color: 'secondary',
                                              size: 'xs',
                                              icon: (0, m.jsx)(I.t, { variant: o ? 'arrowRight' : 'arrowLeft', size: 'xxs' }),
                                              onClick: d,
                                          }),
                                          (0, m.jsx)(j.Z, { className: (0, p.$)({ [ng().collapseButtonTooltip_hidden]: !o }), children: ee }),
                                      ],
                                  }),
                        [o, ee, d, c],
                    );
                return (0, m.jsxs)('div', {
                    className: (0, p.$)(ng().root, s),
                    style: D,
                    children: [
                        (0, m.jsxs)('div', {
                            className: ng().logoWrapper,
                            children: [
                                (0, m.jsx)(t0.N, {
                                    href: '/',
                                    className: ng().logoLink,
                                    'aria-label': _({ id: 'navigation.page-main' }),
                                    children: (0, m.jsx)(a6.gu, { className: ng().logo, collapsed: o, shownAnimation: l, lang: h }),
                                }),
                                er,
                            ],
                        }),
                        U &&
                            (0, m.jsx)(ez.t, {
                                variant: 'div',
                                type: 'text',
                                size: 'xs',
                                weight: 'medium',
                                className: (0, p.$)(ng().subTitle, { [ng().title_animate]: l, [ng().title_collapsed]: o, [ng().subTitle_withCursorPointer]: W }),
                                onClick: ea,
                                children: (0, m.jsx)(T.A, { id: 'navigation.best-recommendations' }),
                            }),
                        (0, m.jsx)('div', {
                            className: ng().scrollableContainer,
                            children: (0, m.jsxs)('div', {
                                className: ng().scrollableContent,
                                children: [
                                    (0, m.jsx)(a9.Vx, {
                                        className: (0, p.$)(ng().navigation, { [ng().navigation_new]: K, [ng().navigation_gapFill]: !1 }),
                                        collapsed: o,
                                        'aria-label': _({ id: 'navigation.main-menu' }),
                                        // for PulseSync: BEGIN keep desktop settings below the scrollable navigation
                                        children: en(y.filter((item) => item.id !== a3.SETTINGS), 'main'),
                                        // for PulseSync: END keep desktop settings below the scrollable navigation
                                    }),
                                    (0, m.jsx)(tB.WithOffline, {
                                        fallback: (0, m.jsx)(nd, { style: D, isCollapsed: o, withCollapseAnimation: !!l, className: ng().pinsList }),
                                    }),
                                    O && (0, m.jsx)(n$, { shouldFetchOffers: R, isCollapsed: o }),
                                    J && (0, m.jsx)(nL, { isCollapsed: o }),
                                ],
                            }),
                        }),
                        // for PulseSync: BEGIN show settings above the desktop profile
                        v.isAuthorized &&
                            (0, m.jsx)(a9.Vx, {
                                className: (0, p.$)(ng().navigation, { [ng().navigation_new]: K }),
                                collapsed: o,
                                'aria-label': _({ id: 'page.settings' }),
                                children: en(y.filter((item) => item.id === a3.SETTINGS), 'settings'),
                            }),
                        // for PulseSync: END show settings above the desktop profile
                        (0, m.jsx)(n2, { withUserProfileAnimation: l, isCollapsed: o }),
                        X &&
                            null !== q &&
                            (0, m.jsx)(tC.S, {
                                isOpened: G,
                                onOpenChange: H,
                                placement: 'right',
                                positionElement: q,
                                textVariant: 'collectionFreemium',
                                renderChildren: Q,
                            }),
                        z &&
                            (0, m.jsxs)(k.a, {
                                className: ng().bestRecommendationsModal,
                                headerClassName: ng().bestRecommendationsModalHeader,
                                contentClassName: ng().bestRecommendationsModalContent,
                                open: N.isOpened,
                                onOpenChange: N.onOpenChange,
                                onClose: N.close,
                                size: 'fitContent',
                                placement: 'center',
                                overlayColor: 'full',
                                labelClose: _({ id: 'interface-actions.close' }),
                                children: [
                                    (0, m.jsx)(I.t, { variant: 'musicLogo', className: ng().bestRecommendationsModalLogo }),
                                    (0, m.jsx)(ez.t, {
                                        className: ng().bestRecommendationsModalText,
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
            var n8 = a(97572),
                n4 = a.n(n8);
            let n6 = (0, h.PA)((e) => {
                    let { className: t } = e,
                        { experiments: a, location: i } = (0, L.g)(),
                        n = ir(),
                        { formatMessage: r } = (0, C.A)(),
                        s = ia(),
                        o = r({ id: 'navigation.main-menu' }),
                        l = (0, a8.l)(),
                        { hash: d } = (0, a4.g)(),
                        c = a.checkExperiment(Y.z.WebNextNewWaveTab, 'on') || a.checkExperiment(Y.z.WebNextNewWaveTab, 'on1'),
                        u = (0, g.useCallback)(
                            (e, t) =>
                                e.id === a3.CONCERTS && a.checkExperiment(Y.z.WebNextConcertsTicketIcon, 'on')
                                    ? (0, m.jsx)(nb, { isSelected: t || c })
                                    : c
                                      ? (0, m.jsx)(I.t, { variant: t ? e.iconNewVersionSelected : e.iconNewVersion, size: 'xs' })
                                      : (0, m.jsx)(I.t, { variant: t ? e.iconSelected : e.icon, size: 'm' }),
                            [a, c],
                        ),
                        _ = (0, E.c)((e) => {
                            d && void 0 !== e.to && (i.isNotFound || void 0 !== e.entityType) && l(il(e, i.isNotFound));
                        });
                    return (0, m.jsx)('div', {
                        className: (0, p.$)(n4().root, t),
                        children: (0, m.jsx)(a9.Vx, {
                            collapsed: !0,
                            direction: 'horizontal',
                            'aria-label': o,
                            children: (0, m.jsx)(a9.Me, {
                                children: (0, m.jsxs)(m.Fragment, {
                                    children: [
                                        // for PulseSync: BEGIN exclude desktop settings from the mobile navigation
                                        s.filter((item) => item.id !== a3.SETTINGS).map((e) => {
                                        // for PulseSync: END exclude desktop settings from the mobile navigation
                                            let t,
                                                a = n(e.availablePaths);
                                            return (0, m.jsx)(
                                                iE,
                                                {
                                                    route: e,
                                                    selected: a,
                                                    isNewVisualVersion: c,
                                                    children: (0, m.jsxs)(t0.N, {
                                                        href: e.isEnabled && !a ? e.path : void 0,
                                                        role: 'link',
                                                        'aria-disabled': !e.isEnabled,
                                                        tabIndex: e.isEnabled ? 0 : -1,
                                                        className: (0, p.$)({ [n4().disabledNavigationItem]: !e.isEnabled }),
                                                        onClick: ((t = e.analyticsParams), () => _(t)),
                                                        'data-test-id': is[e.id],
                                                        children: [
                                                            u(e, a),
                                                            (0, m.jsx)(ez.t, {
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
                                        !c && (0, m.jsx)(a9.s$, { children: (0, m.jsx)(nZ.F, { className: n4().user, variant: 'mobile' }) }),
                                    ],
                                }),
                            }),
                        }),
                    });
                }),
                n9 = (0, h.PA)((e) => {
                    var t;
                    let { className: a, externalIsCollapsed: i, externalSetIsCollapsed: n } = e;
                    (0, a1.u)();
                    let r = (0, t9.N)().get(t6.oo),
                        s = eN(),
                        {
                            settings: { isMobile: o },
                        } = (0, L.g)(),
                        [l, d] = (0, g.useState)(null != (t = r.get(aI.c.NavbarCollapsed)) ? t : s),
                        [c, u] = (0, g.useState)(!1),
                        _ = null != i ? i : l,
                        h = null != n ? n : d,
                        v = (0, g.useMemo)(() => (o ? n6 : n5), [o]),
                        b = (0, E.c)((e) => {
                            (e.stopPropagation(), e.preventDefault());
                            let t = !_;
                            (r.set(aI.c.NavbarCollapsed, t, { expires: 180 }), h(t), u(!0));
                        });
                    return (0, m.jsx)('aside', {
                        className: (0, p.$)(a5().root, { [a5().root_collapsed]: _ || s }, a),
                        'data-test-id': S.e8.navbar.NAVBAR,
                        children: (0, m.jsx)(v, { handleClick: b, isCollapsed: _ || s, shownAnimation: c }),
                    });
                });
            var n7 = a(79272),
                n3 = a(88626),
                re = a(12533),
                rt = a(34303),
                ra = a(58360),
                ri = a.n(ra);
            let rn = 'noreferrer noopener',
                rr = (0, h.PA)(() => {
                    var e;
                    let {
                            settings: { browserInfo: t },
                            user: { account: a },
                        } = (0, L.g)(),
                        { deeplink: i } = null != (e = (0, aj.P)()) ? e : {},
                        n = (0, n7.q)({ browserInfo: t, login: a.data.login }),
                        { shouldShow: r } = ((e) => {
                            let {
                                    enabled: t = !0,
                                    searchParamKey: a,
                                    storageKey: i,
                                    storageValue: n = 'true',
                                    storageMatcher: r = (e) => 'true' === e,
                                    useSessionStorage: s = !0,
                                    searchParamHideValue: o,
                                    shouldHideChecker: l,
                                } = e,
                                [d, c] = (0, g.useState)(!1),
                                [u, _] = (0, g.useState)(!1),
                                m = (0, v.useSearchParams)(),
                                p = (0, t9.N)(),
                                h = p.get(t6.vH),
                                b = p.get(t6.Zf),
                                x = (0, E.c)(l || (() => !1)),
                                f = ((e) => {
                                    switch (e.length) {
                                        case 0:
                                            return;
                                        case 1:
                                            return e[0];
                                        default:
                                            return e;
                                    }
                                })(m.getAll(a)),
                                N = (0, E.c)(() => {
                                    if (!s) return !1;
                                    try {
                                        let e = h.get(i);
                                        return r('string' == typeof e ? e : null);
                                    } catch (e) {
                                        return (b.error('Failed to get sessionStorage', { type: 'useSearchParamVisibility', storageKey: i }), !1);
                                    }
                                }),
                                A = (0, E.c)(() => {
                                    if (s)
                                        try {
                                            h.set(i, n);
                                        } catch (e) {
                                            b.error('Failed to set sessionStorage', { type: 'useSearchParamVisibility', storageKey: i });
                                        }
                                });
                            return (
                                (0, g.useEffect)(() => {
                                    c(!0);
                                }, []),
                                (0, g.useEffect)(() => {
                                    if (!d || !t) return void _(!1);
                                    let e =
                                            (!!o &&
                                                ((e, t) => {
                                                    if (!e || !t) return !1;
                                                    let a = t.toLowerCase();
                                                    return Array.isArray(e) ? e.some((e) => e.toLowerCase() === a) : e.toLowerCase() === a;
                                                })(f, o)) ||
                                            x(f),
                                        a = N();
                                    (e && A(), _(!(e || a)));
                                }, [f, o, s, d, t, x, N, A]),
                                { shouldShow: !!d && u, searchParamValue: f }
                            );
                        })({ searchParamKey: rt.K.UTM_SOURCE, storageKey: aI.c.HideDeeplinkAndOnelink, searchParamHideValue: 'bottomsheet' }),
                        s = (0, b.L)(() =>
                            (null == t ? void 0 : t.hasHuaweiAppGallery) ? 'huaweiAppGallery' : (null == t ? void 0 : t.OSFamily) === n3.j.IOS ? 'macos' : 'googlePlay',
                        ),
                        o = (0, b.L)(() =>
                            (null == t ? void 0 : t.hasHuaweiAppGallery)
                                ? (0, m.jsx)(T.A, { id: 'deeplinks.download-from-app-gallery' })
                                : (null == t ? void 0 : t.OSFamily) === n3.j.IOS
                                  ? (0, m.jsx)(T.A, { id: 'deeplinks.download-from-app-store' })
                                  : (0, m.jsx)(T.A, { id: 'deeplinks.download-from-google-play' }),
                        ),
                        l = (0, E.c)(() => {
                            if (!i) return;
                            let e = new URLSearchParams(window.location.search);
                            window.open((0, re.C)(i, e), '_self', rn);
                        }),
                        d = (0, E.c)(() => {
                            let e = new URLSearchParams(window.location.search),
                                t = n(i && (0, re.C)(i, e));
                            window.open(t, '_blank', rn);
                        });
                    return r
                        ? (0, m.jsxs)('div', {
                              className: ri().root,
                              children: [
                                  (0, m.jsx)(B.t, {
                                      withRipple: !1,
                                      withHover: !1,
                                      onClick: l,
                                      radius: 'xxxl',
                                      className: ri().button,
                                      role: 'link',
                                      icon: (0, m.jsx)(I.t, { className: (0, p.$)(ri().buttonIcon, ri().musicIcon), variant: 'musicLogo' }),
                                      children: (0, m.jsx)(ez.t, {
                                          className: ri().buttonTitle,
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'normal',
                                          children: (0, m.jsx)(T.A, { id: 'deeplinks.listen-in-app' }),
                                      }),
                                  }),
                                  (0, m.jsx)(B.t, {
                                      withRipple: !1,
                                      withHover: !1,
                                      onClick: d,
                                      radius: 'xxxl',
                                      className: ri().button,
                                      role: 'link',
                                      icon: (0, m.jsx)(I.t, { className: (0, p.$)(ri().buttonIcon, ri().onelinkIcon), variant: s }),
                                      children: (0, m.jsx)(ez.t, { className: ri().buttonTitle, variant: 'div', type: 'text', size: 'm', weight: 'normal', children: o }),
                                  }),
                              ],
                          })
                        : null;
                }),
                rs = (e) => {
                    let { isMobile: t, isNewWaveMainTabActive: a, isDeeplinkAndOnelinkEnabled: i, navbarClassName: n, isCollapsed: r, setIsCollapsed: s } = e,
                        { setCompositePlayerBarRef: o } = (0, R.g)();
                    return (0, m.jsxs)('div', {
                        ref: t ? o : void 0,
                        className: (0, p.$)({ [$().desktopNavbarContainer]: !t, [$().compositePlayerBar]: t, [$().compositePlayerBar_withNewVibe]: t && a }),
                        children: [
                            t && i && (0, m.jsx)(rr, {}),
                            // for PulseSync: BEGIN render the legacy mobile player bar on the wave page when requested
                            t &&
                                (!a || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()) &&
                                (0, m.jsx)(X.a, {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: Z.AppScreen.ExpandedPlayerScreen,
                                    pageIdForFrom: aN.b.PLAYER,
                                    children: (0, m.jsx)(tG, { className: $().playerBar }),
                                }),
                            // for PulseSync: END render the legacy mobile player bar on the wave page when requested
                            (0, m.jsx)(X.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: Z.AppScreen.Sidebar,
                                pageIdForFrom: aN.b.SIDEBAR,
                                children: (0, m.jsx)(n9, { className: n, externalIsCollapsed: r, externalSetIsCollapsed: s }),
                            }),
                        ],
                    });
                },
                ro = (0, h.PA)((e) => {
                    var t, a, i;
                    let { children: n, barBelow: r, isNewWaveMainTabActive: s, layoutChromeStyles: o, rootClassName: l, rootStyle: d } = e,
                        c = (0, v.usePathname)(),
                        u = (0, t9.N)().get(t6.oo),
                        _ = eN(),
                        {
                            settings: { browserInfo: h, isMobile: b, isWindowsApplication: x, isMacOSApplication: f, isLinuxApplication: N },
                            experiments: A,
                            user: C,
                            redAlert: T,
                            album: y,
                            albumCPA: { isPlusCPAPlayerBarEnabled: S, isHidePlusModalEnabled: E },
                            modals: { buySubscriptionModal: w },
                            advertBanners: {
                                banners: { brandedEntityAxeBanner: B },
                            },
                            freeAccess: I,
                        } = (0, L.g)(),
                        [k, j] = (0, g.useState)(null != (i = u.get(aI.c.NavbarCollapsed)) ? i : _),
                        P = (0, g.useMemo)(() => ({ isCollapsed: k || _, setIsCollapsed: j }), [k, _]);
                    (() => {
                        let { notify: e, dismiss: t } = (0, aE.l)(),
                            a = (0, g.useRef)(void 0),
                            { library: i, user: n } = (0, L.g)(),
                            r = (0, t9.N)().get(t6.U2),
                            [s, o] = (0, g.useState)(!0),
                            l = (0, g.useCallback)(async () => {
                                o(!1);
                                let e = [];
                                (n.settings.loadingState === aB.G.REJECT && e.push(n.getSettings()),
                                    i.loadingState === aB.G.REJECT && e.push(i.getData()),
                                    t({ notificationId: a.current, forceClose: !0 }),
                                    await Promise.allSettled(e),
                                    o(!0));
                            }, [t, i, n]);
                        ((0, g.useEffect)(() => {
                            let t = [n.settings.loadingState];
                            (0, aw.g)(r) || t.push(i.loadingState);
                            let o = t.every((e) => e !== aB.G.PENDING);
                            s && o && t.includes(aB.G.REJECT) && (a.current = e((0, m.jsx)(ay, { refetchRequests: l }), { containerId: aS.u.IMPORTANT, autoClose: !1 }));
                        }, [e, l, s, i.loadingState, n.settings.loadingState, r]),
                            (0, g.useEffect)(
                                () => () => {
                                    t({ notificationId: a.current, forceClose: !0 });
                                },
                                [t],
                            ));
                    })();
                    let O = (!C.isAuthorized || I.isFreeWebUser) && (null == h ? void 0 : h.isTouch),
                        M = A.checkExperiment(Y.z.WebNextDeeplinksToMobile, 'on') && C.hasPlus && !!(null == h ? void 0 : h.isMobile) && !1,
                        { setDefaultLayoutRef: D } = (0, R.g)(),
                        U = S(null == y ? void 0 : y.id, null == y || null == (t = y.meta) ? void 0 : t.isNonMusic),
                        z = E(null == y ? void 0 : y.id, null == y || null == (a = y.meta) ? void 0 : a.isNonMusic),
                        W = !O || U,
                        F = U && (null == h ? void 0 : h.isTouch);
                    (0, g.useEffect)(() => {
                        z && w.close();
                    }, [z, w]);
                    let K =
                            W &&
                            (0, m.jsx)(
                                rs,
                                {
                                    isMobile: b,
                                    isNewWaveMainTabActive: s,
                                    isDeeplinkAndOnelinkEnabled: M && !s,
                                    navbarClassName: (0, p.$)(o.navbar, {
                                        [o.navbar_application_windows]: x,
                                        [o.navbar_application_macos]: f,
                                        [o.navbar_application_linux]: N,
                                    }),
                                    isCollapsed: k,
                                    setIsCollapsed: j,
                                },
                                'navigation',
                            ),
                        V = (0, m.jsx)(
                            ev,
                            {
                                // for PulseSync: BEGIN reserve space for the legacy mobile player bar on the wave page
                                className: (0, p.$)($().content, {
                                    [$().content_withPlayerBar]: b && (!s || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()),
                                    [$().content_withAxeBanner]: B.isVisible,
                                }),
                                // for PulseSync: END reserve space for the legacy mobile player bar on the wave page
                                children: (0, m.jsxs)(aO.ErrorBoundary, { fallback: t$.SomethingWentWrong, children: [n, (0, m.jsx)(aJ, {})] }, c),
                            },
                            'content',
                        );
                    return (0, m.jsx)(a_.Provider, {
                        value: P,
                        children: (0, m.jsx)(aV, {
                            children: (0, m.jsx)(aR, {
                                isEnabled: M,
                                children: (0, m.jsx)(af, {
                                    children: (0, m.jsxs)('div', {
                                        ref: D,
                                        className: l,
                                        style: d,
                                        children: [
                                            F && (0, m.jsx)(au, { modal: w }),
                                            b ? [V, K] : [K, V],
                                            !b &&
                                                W &&
                                                // for PulseSync: BEGIN render the legacy desktop player bar on the wave page when requested
                                                (!s || window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.()) &&
                                                // for PulseSync: END render the legacy desktop player bar on the wave page when requested
                                                (0, m.jsx)(X.a, {
                                                    shouldTrackIncomingDeeplink: !1,
                                                    pageId: Z.AppScreen.ExpandedPlayerScreen,
                                                    pageIdForFrom: aN.b.PLAYER,
                                                    children: (0, m.jsx)(tG, { className: $().playerBar }),
                                                }),
                                            T.isVisible && (0, m.jsx)(tq, { className: o.barBelow }),
                                            !T.isVisible && r && (0, m.jsx)(t5, { className: o.barBelow, barBelow: r }),
                                            (0, m.jsx)(a0, {}),
                                        ],
                                    }),
                                }),
                            }),
                        }),
                    });
                });
            var rl = a(20855),
                rd = a.n(rl);
            let rc = (0, h.PA)((e) => {
                let t,
                    { className: a, children: i } = e,
                    n = (0, v.usePathname)(),
                    {
                        // for PulseSync: BEGIN detect macOS for the title bar inset
                        settings: { isMobile: r, isWindowsApplication: s, isLinuxApplication: o, isMacOSApplication: isMacOS },
                        // for PulseSync: END detect macOS for the title bar inset
                        redAlert: l,
                        communication: d,
                        paywall: c,
                        user: u,
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: _ },
                        },
                        sonataState: h,
                        experiments: C,
                        words: y,
                    } = (0, L.g)(),
                    S = !r && u.hasPlus && n === W.Z.main.href && C.checkExperiment(Y.z.WebNextProductWithoutRecommendation, 'on') && c.isPassed,
                    E = ((e) =>
                        (0, g.useMemo)(() => {
                            if (e)
                                return A.t.create({
                                    anchorId: f.v.ON_START_BAR_BELOW,
                                    isVisible: !0,
                                    hasAnimationAlreadyBeenShown: !0,
                                    hasAnimationAlreadyBeenStarted: !0,
                                    list: [
                                        {
                                            anchorId: f.v.ON_START_BAR_BELOW,
                                            screenId: 'product-without-recommendation',
                                            feedbackToken: null,
                                            content: { imageUrl: N.src, buttons: [] },
                                        },
                                    ],
                                });
                        }, [e]))(S),
                    w = (0, b.L)(() => {
                        if (S) return E;
                        if (!r) {
                            var e;
                            return null == (e = d.list) ? void 0 : e.barBelow;
                        }
                    }),
                    // for PulseSync: BEGIN use the Wave layout on the main and video pages
                    B = n === W.Z.main.href || n === W.Z.video.href;
                // for PulseSync: END use the Wave layout on the main and video pages
                H(F.S.Dark, B);
                let I = (0, x.w)(),
                    k = l.isVisible || ((null == w ? void 0 : w.isVisible) && w.hasAnimationAlreadyBeenStarted),
                    j = {
                        barBelow: rd().barBelow,
                        navbar: rd().navbar,
                        navbar_application_linux: rd().navbar_application_linux,
                        navbar_application_macos: rd().navbar_application_macos,
                        navbar_application_windows: rd().navbar_application_windows,
                    },
                    P = rd().root_withBarBelow,
                    R = rd().root;
                B &&
                    ((t = ((e) => {
                        let { palette: t, isPlaying: a } = e;
                        return (a ? t.primaryStops : t.primaryDarkIdleStops).reduce((e, t, a) => ((e['--vibe-gradient-stop-'.concat(a)] = t), e), {});
                    })({ palette: I, isPlaying: h.isPlaying && !y.bigCardPanel.isOpened })),
                    (P = rd().rootNewVibe_withBarBelow),
                    (R = rd().rootNewVibe));
                let O = (0, p.$)(
                    $().root,
                    R,
                    {
                        // for PulseSync: BEGIN preserve the title bar inset on macOS
                        [rd().root_applicationPreserveTitleBar]: s || o || isMacOS,
                        // for PulseSync: END preserve the title bar inset on macOS
                        [rd().root_withProductWithoutRecommendation]: S,
                        [P]: k,
                        [rd().withRedAlert]: l.isVisible,
                        [$().root_withAxeBanner]: _.isVisible,
                        // for PulseSync: BEGIN apply player bar layout preferences
                        modSettings_alwaysWideBar: window.ALWAYS_WIDE_BAR?.(),
                        modSettings_showOldPlayerBarOnNewWave: window.SHOW_OLD_PLAYER_BAR_ON_NEW_WAVE?.(),
                        // for PulseSync: END apply player bar layout preferences
                    },
                    a,
                );
                return (0, m.jsxs)(ro, {
                    barBelow: w,
                    isNewWaveMainTabActive: B,
                    layoutChromeStyles: j,
                    rootClassName: O,
                    rootStyle: t,
                    children: [i, B && (0, m.jsx)(z, {})],
                });
            });
        },
        40210: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => i });
            var i = (function (e) {
                return (
                    (e.MY_WAVE = 'my_wave'),
                    (e.BLOCK_1 = 'block_1'),
                    (e.BLOCK_2 = 'block_2'),
                    (e.TOP_BUTTON = 'top_button'),
                    (e.BOTTOM_BUTTON = 'bottom_button'),
                    (e.SIDEBAR_BANNER = 'sidebar_banner'),
                    (e.BANNER_BUTTON = 'banner_button'),
                    (e.BUTTON = 'button'),
                    e
                );
            })({});
        },
        40634: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => g });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(80822),
                l = a(7600),
                d = a(17392),
                c = a(18755),
                u = a(74402),
                _ = a(42551),
                m = a(15757),
                p = a(24767),
                h = a(78940),
                v = a(72288),
                b = a(80932),
                x = a.n(b);
            let g = (0, r.PA)((e) => {
                let { artist: t, className: a } = e,
                    { fullscreenPlayer: r } = (0, v.g)(),
                    b = (0, h.Z)(t.url),
                    f = (0, l.S)(),
                    N = (0, s.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, i.jsx)(g, { artist: t, className: a }, t.id)), e), []))
                        );
                    }, [t, a]),
                    A = (0, c.c)((e) => {
                        (r.isOpened && r.close(), f({ to: o.AppScreen.ArtistScreen }), b(e));
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)(_.Dr, {
                            className: (0, n.$)(x().root, a),
                            onClick: A,
                            'data-test-id': d.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, i.jsx)(m.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, i.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, i.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        N,
                    ],
                });
            });
        },
        43001: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => o });
            var i = a(40753),
                n = a(40739),
                r = a(41476);
            let s = i.gK.model('CommunicationButtonAction', {
                    id: i.gK.maybeNull(i.gK.string),
                    type: i.gK.maybeNull(i.gK.enumeration(Object.values(r.T))),
                    value: i.gK.maybeNull(i.gK.string),
                    communicationId: i.gK.maybeNull(i.gK.string),
                }),
                o = i.gK.model('CommunicationButton', {
                    text: i.gK.maybeNull(i.gK.string),
                    color: i.gK.maybeNull(i.gK.enumeration(Object.values(n.m))),
                    action: i.gK.maybeNull(s),
                    textColor: i.gK.maybeNull(i.gK.string),
                });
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
        44440: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => i });
            let i = (e, t) => {
                let a = new URL(window.location.href),
                    i = a.searchParams;
                return (i.set(e, t), (a.search = i.toString()), a.toString());
            };
        },
        44450: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => l });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                s = a(28416),
                o = a(93020);
            let l = (0, n.PA)((e) => {
                let { page: t, places: a, shouldFetchOffers: n = !0, widgetServiceName: l = o.z.MUSIC, children: d } = e,
                    c = (0, r.useRef)(a),
                    u = (0, r.useMemo)(() => ({ page: t, places: c.current, shouldFetchOffers: n, widgetServiceName: l }), [t, n, l]);
                return (0, i.jsx)(s.x.Provider, { value: u, children: d });
            });
        },
        44702: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => n });
            var i = a(55956);
            let n = (e) => {
                switch (e) {
                    case 'win32':
                        return i.V.WINDOWS;
                    case 'darwin':
                        return i.V.MACOS;
                    case 'linux':
                        return i.V.LINUX;
                }
                return null;
            };
        },
        44988: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => c });
            var i = a(88800),
                n = a(84961),
                r = a(17392),
                s = a(19696),
                o = a(42551),
                l = a(108),
                d = a(72288);
            let c = (0, n.PA)((e) => {
                let { isLiked: t, onClick: a, className: n, iconClassName: c, albumType: u, disabled: _ } = e,
                    { user: m } = (0, d.g)(),
                    p = t ? 'liked' : 'like',
                    h = (0, l.$)(t, u);
                return (0, i.jsx)(o.Dr, {
                    className: n,
                    onClick: a,
                    icon: (0, i.jsx)(s.t, { className: c, variant: p, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: _ || !m.isAuthorized,
                    'data-test-id': r.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: h,
                });
            });
        },
        45197: (e) => {
            e.exports = { root: 'MuzmarketTitle_root___tr35', badge: 'MuzmarketTitle_badge__d3Xuz' };
        },
        45213: (e) => {
            e.exports = { root: 'PlusNavbarButton_root__kdY04', plusButtonShimmer: 'PlusNavbarButton_plusButtonShimmer__6t1go' };
        },
        46422: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => n, W: () => r });
            var i = a(53548);
            let n = (0, i.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function r() {
                return (0, i.useContext)(n);
            }
        },
        46474: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => c });
            var i = a(53548),
                n = a(18755),
                r = a(72288);
            a(97956);
            var s = a(34303),
                o = a(67174),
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
                        e.delete(s.K.CLID);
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
                        let { href: i } = (0, o.u)(t, { query: { [s.K.CLID]: a.queryClid } });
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
            a.d(t, { w: () => P });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(58390),
                d = a(17392),
                c = a(18755),
                u = a(65840),
                _ = a(24792),
                m = a(24767),
                p = a(66264),
                h = a(58217),
                v = a(78940),
                b = a(72288),
                x = a(24548),
                g = a(85587),
                f = a(90224),
                N = a(91292),
                A = a(32947),
                C = a(62837),
                T = a(38514),
                y = a(69553),
                S = a(6667),
                E = a(85463),
                w = a(32138),
                B = a(65462),
                I = a.n(B),
                k = a(87724),
                j = a.n(k);
            let P = (0, r.PA)((e) => {
                var t, a, r, B, k, P, R;
                let {
                        track: O,
                        className: L,
                        withPodcastName: M,
                        withDate: D,
                        withSecondaryColor: U = !1,
                        withListeningProgress: z = !1,
                        captionSize: W = 'm',
                        explicitSize: F = 'xs',
                        withExplicitMark: K,
                        titleContainerClassName: V,
                        textClassName: G,
                        playContextParams: H,
                        withTimeLeftText: Y = !0,
                        ignoreDislikedStyles: q,
                        withCustomTooltip: $ = !0,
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
                        settings: { isMobile: es },
                    } = (0, b.g)(),
                    { formatMessage: eo, formatDate: el } = (0, o.A)(),
                    ed = (0, S.$)({ withCustomTooltip: $ }),
                    ec = (0, l.useSearchParams)(),
                    eu = (0, v.Z)(null != (P = null == (t = O.mainAlbum) ? void 0 : t.url) ? P : ''),
                    e_ = !!(z && H && O.shouldRememberPosition && O.streamProgress && O.durationMs),
                    em =
                        O.id === (null == (a = en.entityMeta) ? void 0 : a.id) &&
                        (null == (B = en.entityMeta) || null == (r = B.streamProgress) ? void 0 : r.endPositionSec),
                    ep = (0, w.d)(e_, O.streamProgress, em),
                    eh = ((e, t) => {
                        let {
                                isMobile: a,
                                isOfflineModeEnabled: i,
                                mainAlbum: n,
                                shouldHidePodcastInfo: r,
                                withPodcastName: s,
                                withDate: o,
                                withExplicitMark: l,
                                withAlbumTitleLink: d,
                                query: c,
                            } = t,
                            u = (0, y.q)(e, { isMobile: a, isOfflineModeEnabled: i, query: c }),
                            _ = (null == l || l) && e.disclaimers ? (0, C.DQ)(e.disclaimers) : null,
                            m = null != s && s && !r ? n : null,
                            p = m && (null == d || d) ? (0, T.L)(m.id) : null,
                            h = (null == o || o) && !r ? e.pubDate : void 0,
                            v = e.pubDate ? new Date(e.pubDate) : new Date(),
                            b = (0, A.L)(v),
                            x = !!(h && [A.r.TODAY, A.r.YESTERDAY].includes(b));
                        return { ...u, explicitMark: _, album: m, albumLink: p, pubDate: h, dateType: b, isSoonDate: x };
                    })(O, {
                        isMobile: es,
                        isOfflineModeEnabled: er.isOfflineModeEnabled,
                        mainAlbum: O.mainAlbum,
                        shouldHidePodcastInfo: ep,
                        withPodcastName: M,
                        withDate: D,
                        withExplicitMark: K,
                        withAlbumTitleLink: ea,
                        query: Z ? Object.fromEntries(ec) : void 0,
                    }),
                    ev = ((e, t, a, i, n) => {
                        var r, s;
                        let { canEnableCustomTooltip: o, isMobile: l } = n,
                            d = t.shouldShowRemovedTitle ? a({ id: 'track-title.podcast-not-found' }) : t.title,
                            c = a({ id: 'entity-names.podcast-name' }, { podcastName: e.title }),
                            u = ''.concat(c, ' ').concat(null != (s = e.version) ? s : ''),
                            _ = t.album ? a({ id: 'entity-names.podcast-name' }, { podcastName: t.album.title }) : void 0,
                            m = null;
                        if (t.pubDate)
                            switch (t.dateType) {
                                case A.r.TODAY:
                                    m = a({ id: 'interface-actions.date-today' });
                                    break;
                                case A.r.YESTERDAY:
                                    m = a({ id: 'interface-actions.date-yesterday' });
                                    break;
                                case A.r.DATE_WITH_YEAR:
                                    m = i(t.pubDate, { month: 'long', day: 'numeric', year: 'numeric' });
                                    break;
                                default:
                                    m = i(t.pubDate, { month: 'long', day: 'numeric' });
                            }
                        return {
                            displayTitle: d,
                            ariaLabel: u,
                            titleAttribute: o || t.shouldShowRemovedTitle ? void 0 : d,
                            versionTitleAttribute: o ? void 0 : t.version,
                            isTooltipEnabled: o && !l,
                            albumAriaLabel: _,
                            albumTitleAttribute: o || null == (r = t.album) ? void 0 : r.title,
                            dateText: m,
                            withSecondaryInfo: !!(t.album || t.pubDate),
                        };
                    })(O, eh, eo, el, { canEnableCustomTooltip: ed, isMobile: es }),
                    eb = (0, h.l)({ entity: null != (R = O.mainAlbum) ? R : null, entityType: g.n.PODCAST, callback: eu }),
                    ex = (0, c.c)((e) => {
                        (ei.isOpened && ei.close(), eb(e));
                    }),
                    eg = (0, E.O)({ track: O, withSavingQueryParams: Z, entityType: g.n.PODCAST }),
                    ef = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(_.m, {
                                enabled: ev.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ev.displayTitle,
                                hoverSettings: x.V,
                                children: (0, i.jsx)(m.t, {
                                    className: I().title,
                                    type: 'entity',
                                    size: W,
                                    variant: 'span',
                                    title: ev.titleAttribute,
                                    ...e,
                                    children: ev.displayTitle,
                                }),
                            }),
                        [ev.isTooltipEnabled, ev.titleAttribute, W, ev.displayTitle],
                    ),
                    eN = null == (k = eh.link) ? void 0 : k.href,
                    eA = (0, s.useMemo)(
                        () =>
                            eh.shouldShowRemovedTitle
                                ? (0, i.jsx)(_.m, {
                                      enabled: ev.isTooltipEnabled,
                                      offsetOptions: 4,
                                      placement: 'top',
                                      text: ev.displayTitle,
                                      hoverSettings: x.V,
                                      children: (0, i.jsx)('span', { children: ev.displayTitle }),
                                  })
                                : void 0 !== eN
                                  ? (0, i.jsx)(N.N, {
                                        onClick: eg,
                                        className: I().albumLink,
                                        href: eN,
                                        'aria-label': ev.ariaLabel,
                                        title: ev.titleAttribute,
                                        'data-test-id': d.Kq.track.TRACK_TITLE,
                                        children: ef(),
                                    })
                                  : ef({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                        [ev.isTooltipEnabled, eh.shouldShowRemovedTitle, eN, ev.displayTitle, ef, ev.titleAttribute, eg, ev.ariaLabel],
                    ),
                    eC = (0, u.L)(() => {
                        let e = eh.album;
                        if (!e) return;
                        let t = (0, i.jsx)(_.m, {
                            enabled: ev.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: e.title,
                            hoverSettings: x.V,
                            children: (0, i.jsx)(m.t, { variant: 'span', type: 'entity', size: W, className: I().albumTitle, children: e.title }),
                        });
                        return eh.albumLink
                            ? (0, i.jsx)(N.N, {
                                  'aria-label': ev.albumAriaLabel,
                                  className: I().link,
                                  href: eh.albumLink.href,
                                  title: ev.albumTitleAttribute,
                                  onClick: ex,
                                  'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE,
                                  children: t,
                              })
                            : (0, i.jsx)('span', { 'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE, children: t });
                    });
                return (0, i.jsx)('div', {
                    className: (0, n.$)(
                        I().root,
                        { [I().root_disabled]: !O.isAvailableForInteraction, [I().root_disliked]: O.isDisliked && !q, [I().root_withSecondaryColor]: U },
                        L,
                    ),
                    children: (0, i.jsxs)('div', {
                        className: (0, n.$)(I().metaContainer, j().podcastMetaContainer, ee),
                        children: [
                            e_ &&
                                H &&
                                O.streamProgress &&
                                (0, i.jsx)(p.B, {
                                    className: (0, n.$)(j().progress, et, {
                                        [j().progress_withPreviousInfo]: eh.album || eh.pubDate,
                                        [j().progress_disabled]: !O.isAvailableForInteraction || O.isDisliked,
                                    }),
                                    id: O.id,
                                    albumId: O.albumId,
                                    streamProgress: O.streamProgress,
                                    durationMs: O.durationMs || 0,
                                    playContextParams: H,
                                    withTimeLeftText: Y,
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(I().titleContainer, V, j().podcastTitleContainer),
                                children: [
                                    (0, i.jsxs)(m.t, {
                                        className: (0, n.$)(I().text, G),
                                        type: 'entity',
                                        size: W,
                                        variant: 'div',
                                        lineClamp: J,
                                        children: [
                                            X,
                                            eA,
                                            eh.version &&
                                                (0, i.jsxs)(m.t, {
                                                    className: (0, n.$)(I().text, I().version),
                                                    type: 'entity',
                                                    size: W,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ev.versionTitleAttribute,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', eh.version],
                                                }),
                                        ],
                                    }),
                                    eh.explicitMark &&
                                        (0, i.jsx)(f.N, {
                                            containerClassName: I().explicitMarkContainer,
                                            getDescriptionTexts: O.getDescriptionTexts,
                                            variant: eh.explicitMark,
                                            className: I().explicitMark,
                                            size: F,
                                            trackId: O.id,
                                        }),
                                    Q,
                                ],
                            }),
                            ev.withSecondaryInfo &&
                                (0, i.jsxs)(m.t, {
                                    type: 'entity',
                                    size: W,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, n.$)(I().text, j().podcastName, G),
                                    children: [
                                        eC,
                                        null !== ev.dateText &&
                                            (0, i.jsx)(m.t, {
                                                variant: 'span',
                                                type: 'entity',
                                                size: W,
                                                className: (0, n.$)({
                                                    [j().dateWithName]: !!eh.album,
                                                    [j().soonDate]: eh.isSoonDate,
                                                    [j().dateDisabled]: !O.isAvailableForInteraction,
                                                    [j().dateDisliked]: O.isDisliked && !q,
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
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        49034: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => d });
            var i = a(53548),
                n = a(662),
                r = a(4086),
                s = a(41928),
                o = a(39318),
                l = a(26645);
            let d = (e) => {
                var t;
                let { id: a, ref: d, intersectionPropertyId: c = o.N } = e,
                    { config: u, isOnboardingOpened: _, setIsOnboardingOpened: m } = (0, l.w)(),
                    p = (0, i.useRef)(!1),
                    h = (0, n.BL)([{ current: d }], !d),
                    { isIntersecting: v } = null != (t = h[c]) ? t : {},
                    b = (0, s.N)().get(r.U2);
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
        49393: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => i });
            var i = (function (e) {
                return ((e.BRANDED = 'branded'), (e.DEFAULT = 'default'), (e.DUCK = 'duck'), (e.CAR = 'car'), e);
            })({});
        },
        49518: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => _ });
            var i = a(53548),
                n = a(18755);
            let r = null,
                s = [],
                o = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.context.AdvManager.render(...t);
                        });
                    r.context.AdvManager.render(...t);
                },
                l = function () {
                    for (var e, t = arguments.length, a = Array(t), i = 0; i < t; i++) a[i] = arguments[i];
                    let [n, ...o] = a;
                    if (null === r)
                        return void s.push((e) => {
                            var t;
                            e.code.create({ cspNonce: null != (t = null == r ? void 0 : r.cspNonce) ? t : void 0, ...n }, ...o);
                        });
                    r.code.create({ cspNonce: null != (e = r.cspNonce) ? e : void 0, ...n }, ...o);
                },
                d = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.reload(...t);
                        });
                    r.code.reload(...t);
                },
                c = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.destroy(...t);
                        });
                    r.code.destroy(...t);
                },
                u = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === r)
                        return void s.push((e) => {
                            e.code.initialize(...t);
                        });
                    r.code.initialize(...t);
                },
                _ = () => {
                    let [e, t] = (0, i.useState)(null !== r),
                        a = (0, n.c)((a) => {
                            var i, n, o;
                            let { cspNonce: l } = a;
                            void 0 === (null == (i = window) ? void 0 : i.Ya.Context) ||
                                void 0 === (null == (n = window) ? void 0 : n.Ya.adfoxCode) ||
                                e ||
                                ((window.yaContextCb = window.yaContextCb || []),
                                (r = { context: window.Ya.Context, code: window.Ya.adfoxCode, cspNonce: l }),
                                t(!0),
                                (o = r),
                                s.forEach((e) => {
                                    e(o);
                                }),
                                (s = []));
                        });
                    return { isLoaded: e, init: a, render: o, create: l, reload: d, destroy: c, initialize: u };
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
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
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
        51611: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => s });
            var i = a(53548),
                n = a(4086),
                r = a(41928);
            let s = () => {
                let e = (0, r.N)().get(n.Xc),
                    t = e.getLanguage(),
                    a = e.getDefaultLanguage(),
                    s = e.getDictionary(),
                    o = e.getAvailableLanguages(),
                    l = (0, i.useCallback)(
                        (t) => {
                            e.setLanguage(t);
                        },
                        [t],
                    );
                return (0, i.useMemo)(() => ({ dictionary: s, language: t, defaultLanguage: a, availableLanguages: o, setLanguage: l }), [t, l]);
            };
        },
        51976: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => y });
            var i = a(88800),
                n = a(84961),
                r = a(53548),
                s = a(18755),
                o = a(65840),
                l = a(12670),
                d = a(72288),
                c = a(52726),
                u = a(63955),
                _ = a(16704),
                m = a(19376),
                p = a(65724),
                h = a(50987),
                v = a(17392),
                b = a(31006),
                x = a(19696),
                g = a(14315),
                f = a(68039),
                N = a(16381),
                A = a.n(N);
            let C = (0, n.PA)((e) => {
                    let {
                            className: t,
                            withShuffle: a,
                            shuffle: n,
                            canMoveBackward: r,
                            canMoveForward: o,
                            onClickNext: l,
                            onClickPrev: d,
                            repeatButtonProps: c,
                            playButton: u,
                            isDisabledShuffle: _,
                            onRepeatClick: m,
                            onShuffleClick: N,
                        } = e,
                        { formatMessage: C } = (0, h.A)(),
                        T = (0, s.c)(() => {
                            l();
                        }),
                        y = (0, s.c)(() => {
                            d();
                        });
                    return (0, i.jsxs)('div', {
                        className: (0, p.$)(A().root, t),
                        children: [
                            a &&
                                (0, i.jsx)('div', {
                                    className: A().buttonContainer,
                                    children: (0, i.jsx)(f.u, {
                                        className: A().sonataButton,
                                        size: 'xxxs',
                                        variant: 'text',
                                        iconSize: 'xs',
                                        isDisabled: _,
                                        shuffle: n,
                                        onClick: N,
                                        'data-test-id': v.Kq.sonata.SHUFFLE_BUTTON,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: A().sonataButtons,
                                children: [
                                    (0, i.jsx)(b.t, {
                                        className: A().sonataButton,
                                        variant: 'text',
                                        size: 'm',
                                        radius: 'round',
                                        disabled: !r,
                                        focusableWhenDisabled: !0,
                                        withRipple: !1,
                                        'aria-label': C({ id: 'player-actions.previous-track' }),
                                        icon: (0, i.jsx)(x.t, { variant: 'previous', size: 'xxs' }),
                                        onClick: y,
                                        'data-test-id': v.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                    }),
                                    u,
                                    (0, i.jsx)(b.t, {
                                        className: A().sonataButton,
                                        radius: 'round',
                                        size: 'm',
                                        variant: 'text',
                                        disabled: !o,
                                        focusableWhenDisabled: !0,
                                        withRipple: !1,
                                        'aria-label': C({ id: 'player-actions.next-track' }),
                                        icon: (0, i.jsx)(x.t, { variant: 'next', size: 'xxs' }),
                                        onClick: T,
                                        'data-test-id': v.Kq.sonata.NEXT_TRACK_BUTTON,
                                    }),
                                ],
                            }),
                            c &&
                                (0, i.jsx)('div', {
                                    className: A().buttonContainer,
                                    children: (0, i.jsx)(g.s, { ...c, className: A().sonataButton, size: 'xxxs', variant: 'text', iconSize: 'xs', onClick: m }),
                                }),
                        ],
                    });
                }),
                T = { mainAxis: 44 },
                y = (0, n.PA)((e) => {
                    let {
                            disabled: t,
                            isPlaying: a,
                            repeatButtonProps: n,
                            canMoveForward: p,
                            canMoveBackward: h,
                            canShuffle: v,
                            shuffle: b,
                            onClickNext: x,
                            onClickPrev: g,
                            onClickPlayPause: f,
                            className: N,
                            withShuffle: y,
                            onRepeatClick: S,
                            onShuffleClick: E,
                        } = e,
                        { advert: w, freePlayerAccess: B, freeAccess: I, user: k, paymentWidgetModal: j } = (0, d.g)();
                    (0, m.e)();
                    let P = (0, r.useCallback)(
                            () =>
                                (0, i.jsx)(_.D, {
                                    className: A().sonataButton,
                                    iconSize: 'l',
                                    variant: 'filled',
                                    isPlaying: a,
                                    iconClassName: A().playButtonIcon,
                                    onClick: f,
                                }),
                            [a, f],
                        ),
                        R = (0, s.c)((e) => {
                            e || B.hideRestrictionModal();
                        }),
                        O = (0, o.L)(() => {
                            let e = I.isFreeWebUser && k.isAuthorized && !I.limitedFreePlayback ? 'vibe' : 'fullTracks';
                            return B.shownRestrictionModal === l.h.PlayerAuthorization
                                ? (0, i.jsx)(u.Z, { isOpened: !0, placement: 'top', onOpenChange: R, offsetOptions: T, textVariant: e, renderChildren: P })
                                : j.modal.isOpened || B.shownRestrictionModal !== l.h.PlayerSubscription
                                  ? P()
                                  : (0, i.jsx)(c.S, { isOpened: !0, placement: 'top', onOpenChange: R, offsetOptions: T, textVariant: e, renderChildren: P });
                        });
                    return (0, i.jsx)(C, {
                        isDisabledShuffle: !v || t,
                        withShuffle: ((t || v) && !(null == w ? void 0 : w.isAdvertShown)) || !!y,
                        shuffle: b,
                        canMoveBackward: h,
                        canMoveForward: p,
                        onClickNext: x,
                        onClickPrev: g,
                        repeatButtonProps: n,
                        className: N,
                        playButton: O,
                        onRepeatClick: S,
                        onShuffleClick: E,
                    });
                });
        },
        52032: (e) => {
            e.exports = { root: 'FullscreenPlayerDesktopButton_root__qGgoC', button: 'FullscreenPlayerDesktopButton_button__7NEl6' };
        },
        52150: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            let i = (0, a(53548).createContext)({ pageAlbumId: void 0 });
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
                s = a(18755),
                o = a(631),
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
                        g = (0, r.useContext)(u.G),
                        [f, N] = (0, r.useState)(null),
                        A = (0, s.c)((e) => {
                            (0, o.f)(e, a, b) && e.data.type === n && N(e.data);
                        });
                    (0, r.useEffect)(
                        () => (
                            window.addEventListener('message', A),
                            () => {
                                window.removeEventListener('message', A);
                            }
                        ),
                        [A],
                    );
                    let C = n === v.k.PLAYLIST_GRADIENT && _.isVisible && _.type !== l.h.EMPTY,
                        T = n === v.k.AXE_GRADIENT && h.isVisible && h.type !== l.h.EMPTY,
                        y = C || T,
                        S = (0, r.useMemo)(() => {
                            if (void 0 === (null == f ? void 0 : f.payload.color)) return {};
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
                                                  s = m(i, t),
                                                  o = m(n, t),
                                                  l = m(r, t);
                                              return '#'.concat(p(s)).concat(p(o)).concat(p(l));
                                          })(f.payload.color, x)
                                        : f.payload.color,
                                '--entity-branding-gradient-color-to': 'transparent',
                            };
                            return null === f.payload.button
                                ? e
                                : {
                                      ...e,
                                      '--entity-branding-button-background-color': f.payload.button.backgroundColor,
                                      '--entity-branding-button-text-color': f.payload.button.textColor,
                                  };
                        }, [null == f ? void 0 : f.payload.color, null == f ? void 0 : f.payload.button, x, h.isVisible, h.type]),
                        E = (0, r.useMemo)(() => (y && null !== f ? { data: { type: f.type, style: S, button: f.payload.button }, isEnabled: y } : g), [f, S, y, g]);
                    return (0, i.jsx)(u.G.Provider, { value: E, children: t });
                });
        },
        53643: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => o });
            var i = a(53470),
                n = a(84188),
                r = a(72288),
                s = a(51611);
            let o = () => {
                let { language: e } = (0, s.h)(),
                    {
                        user: {
                            account: {
                                data: { userSessionRegionIso: t },
                            },
                        },
                    } = (0, r.g)();
                return 'kz' === t ? (e === i.$.RU || e === i.$.KK ? n.Sz.RU : n.Sz.EN) : 'uz' === t ? n.Sz.EN : e === i.$.RU ? n.Sz.RU : n.Sz.EN;
            };
        },
        55211: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => c });
            var i = a(88800),
                n = a(65724),
                r = a(99074),
                s = a(65840),
                o = a(39267),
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
                    g = (0, s.L)(() => {
                        if (t.entityType) return t.entityType === r.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, i.jsx)(o.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, n.$)(d().root, d()['root_radius_'.concat(g)], { [d().root_withShadow]: !!t.entityType }, p),
                    radius: g,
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
        55399: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => i });
            let i = { PLATFORM: 'web', MODE: 'iframe', AUTH_METHOD: 'default', OAUTH_TOKEN: null, SERVICE: 'music', SERVICE_CHANNEL: 'music_web' };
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
        55956: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => i });
            var i = (function (e) {
                return ((e.WINDOWS = 'Windows'), (e.MACOS = 'MacOS'), (e.LINUX = 'Linux'), e);
            })({});
        },
        56049: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => v });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(74648),
                l = a(31006),
                d = a(74402),
                c = a(24767),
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
                    x = (0, s.useMemo)(
                        () =>
                            (null == b ? void 0 : b.state.clickThrough)
                                ? (0, i.jsx)(l.t, {
                                      className: (0, n.$)(h().button, p),
                                      variant: 'default',
                                      radius: 'xxxl',
                                      onClick: b.state.clickThrough,
                                      children: (0, i.jsx)(o.A, { id: 'ads.learn-more' }),
                                  })
                                : (null == a ? void 0 : a.clickThroughUrl)
                                  ? (0, i.jsx)(m.N, {
                                        target: '_blank',
                                        href: a.clickThroughUrl,
                                        className: (0, n.$)(h().button, h().linkButton, p),
                                        children: (0, i.jsx)(o.A, { id: 'ads.learn-more' }),
                                    })
                                  : (0, i.jsx)(l.t, {
                                        className: (0, n.$)(h().button, p),
                                        variant: 'default',
                                        radius: 'xxxl',
                                        disabled: !0,
                                        children: (0, i.jsx)(o.A, { id: 'ads.learn-more' }),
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
                                        (0, i.jsx)(d._, {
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
                                                (0, i.jsx)(c.t, {
                                                    variant: 'div',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    className: h().title,
                                                    lineClamp: v ? 5 : void 0,
                                                    children: null == a ? void 0 : a.adTitle,
                                                }),
                                                (0, i.jsx)(c.t, {
                                                    variant: 'div',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: h().subtitle,
                                                    children: (0, i.jsx)(o.A, { id: 'ads.ad' }),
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
            a.d(t, { z: () => o, r: () => l });
            var i = a(49393),
                n = a(40753),
                r = a(28870);
            let s = n.gK.model('CustomPlayerThumbItem', { id: n.gK.enumeration(Object.values(i.T)), name: n.gK.string, thumb: r.K }),
                o = {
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
                        [i.T.DUCK, s.create({ id: i.T.DUCK, name: e({ id: 'branded-player.duck' }), thumb: { href: i.T.DUCK, width: 50, height: 50 } })],
                        [i.T.CAR, s.create({ id: i.T.CAR, name: e({ id: 'branded-player.car' }), thumb: { href: i.T.CAR, width: 143, height: 38 } })],
                    ]);
        },
        56651: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => _ });
            var i = a(88800),
                n = a(96706),
                r = a(53548),
                s = a(50987),
                o = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(25883);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, s.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    p(!0);
                    let s = await e.togglePin();
                    (p(!1),
                        s
                            ? a((0, i.jsx)(u.l, { album: r }), { containerId: o.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, _, a, m, t.isAuthorized]);
            };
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
        60208: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => r });
            var i = a(4086),
                n = a(41928);
            let r = () => (0, n.N)().get(i.SX);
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
                s = a(17392),
                o = a(18755),
                l = a(31006),
                d = a(19696),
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
                            size: g = 's',
                            forwardRef: f,
                            children: N,
                            color: A,
                            disabled: C = !1,
                            isIconCentered: T = !1,
                        } = e,
                        y = (0, c.e)(),
                        { formatMessage: S } = (0, r.A)(),
                        E = null != (t = null == y ? void 0 : y.state.playerState.speed.value) ? t : 1,
                        w = null != (a = u.f_[E]) ? a : 0,
                        [B, I] = (0, n.useState)(w),
                        k = null != (_ = u.pp[B]) ? _ : 1,
                        j = (0, o.c)(() => {
                            var e;
                            let t = (B + 1) % u.pp.length;
                            (I(t), null == y || y.setSpeed(Number(null != (e = u.pp[t]) ? e : 1)), null == v || v());
                        });
                    return (
                        (0, n.useEffect)(() => {
                            let e =
                                null == y
                                    ? void 0
                                    : y.state.playerState.speed.onChange(() => {
                                          var e;
                                          let t = y.state.playerState.speed.value;
                                          I(null != (e = u.f_[t]) ? e : 0);
                                      });
                            return () => {
                                null == e || e();
                            };
                        }, [y]),
                        (0, i.jsx)(l.t, {
                            className: m,
                            color: A,
                            withRipple: x,
                            variant: p,
                            size: g,
                            radius: 'xxxl',
                            'aria-label': S({ id: 'interface-actions.speed' }, { speed: k }),
                            onClick: j,
                            icon: (0, i.jsx)(d.t, { size: h, className: b, variant: (0, u.CU)(k, T) }),
                            ref: f,
                            disabled: C,
                            'data-test-id': s.S7.SPEED_BUTTON,
                            children: N,
                        })
                    );
                },
                m = (0, n.forwardRef)((e, t) => (0, i.jsx)(_, { forwardRef: t, ...e }));
        },
        64247: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => s });
            var i = a(88800),
                n = a(15077),
                r = a(33719);
            let s = (e) => {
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
        65523: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => o });
            var i = a(4086),
                n = a(41928),
                r = a(44084);
            let s = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof r.r) return e;
                        let t = s.get(e);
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
                        return (s.set(e, a), a);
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
            a.d(t, { B: () => x });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(74648),
                l = a(17392),
                d = a(50524),
                c = a(19696),
                u = a(24767),
                _ = a(39079),
                m = a(72288),
                p = a(36303),
                h = a(91106),
                v = a(92152),
                b = a.n(v);
            let x = (0, r.PA)((e) => {
                var t, a, r, v, x, g, f, N, A, C, T;
                let { className: y, id: S, albumId: E, streamProgress: w, durationMs: B, playContextParams: I, withTimeLeftText: k = !0, isFinishedLabelHidden: j } = e,
                    { sonataState: P, album: R } = (0, m.g)(),
                    O = Math.floor(B / 1e3),
                    L = (0, h.$)(),
                    { isPlaying: M, isCurrent: D } = (0, _.D)({ playContextParams: I, entityId: E ? ''.concat(S, ':').concat(E) : S });
                ((0, s.useEffect)(() => {
                    var e;
                    (null == R || null == (e = R.meta) ? void 0 : e.listeningFinished)
                        ? (w.updateEndPositionSec(0), w.updateEverFinished(!0))
                        : (null == R ? void 0 : R.allTracksUnfinished) && w.updateEverFinished(!1);
                }, [w, null == R ? void 0 : R.allTracksUnfinished, null == R || null == (t = R.meta) ? void 0 : t.listeningFinished]),
                    (0, s.useEffect)(() => {
                        var e, t;
                        if (D && (null == P || null == (e = P.entityMeta) ? void 0 : e.streamProgress) && w) {
                            let e = P.entityMeta.streamProgress;
                            (e.hasEverFinished !== w.hasEverFinished && w.updateEverFinished(!!e.hasEverFinished),
                                P.hasSyncedCurrentEntityProgress &&
                                    'number' == typeof e.endPositionSec &&
                                    e.endPositionSec !== w.endPositionSec &&
                                    w.updateEndPositionSec(e.endPositionSec));
                        }
                        O - ((null == w ? void 0 : w.endPositionSec) || 0) < 1 &&
                            ((null == P || null == (t = P.entityMeta) ? void 0 : t.streamProgress) &&
                                D &&
                                (P.entityMeta.streamProgress.updateEverFinished(!0), P.entityMeta.streamProgress.updateEndPositionSec(0)),
                            null == w || w.updateEverFinished(!0));
                    }, [
                        D,
                        null == P ? void 0 : P.hasSyncedCurrentEntityProgress,
                        null == P || null == (a = P.entityMeta) ? void 0 : a.streamProgress,
                        null == P || null == (v = P.entityMeta) || null == (r = v.streamProgress) ? void 0 : r.hasEverFinished,
                        null == P || null == (g = P.entityMeta) || null == (x = g.streamProgress) ? void 0 : x.endPositionSec,
                        w,
                        w.hasEverFinished,
                        w.endPositionSec,
                        O,
                    ]));
                let U = (D && (null == P || null == (N = P.entityMeta) || null == (f = N.streamProgress) ? void 0 : f.endPositionSec)) || w.endPositionSec,
                    z = (0, p.m)(null != U ? U : 0, O),
                    W = (0, s.useMemo)(() => {
                        var e, t, a;
                        if (
                            ((D && (null == P || null == (t = P.entityMeta) || null == (e = t.streamProgress) ? void 0 : e.hasEverFinished)) ||
                                (null == w ? void 0 : w.hasEverFinished) ||
                                (null == R || null == (a = R.meta) ? void 0 : a.listeningFinished)) &&
                            !j
                        )
                            return (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)(u.t, {
                                        lineClamp: 1,
                                        variant: 'div',
                                        className: (0, n.$)(b().text, { [b().text_withoutTimeLeft]: !k }),
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_TEXT,
                                        children: (0, i.jsx)(o.A, { id: 'time.finished' }),
                                    }),
                                    (0, i.jsx)(c.t, {
                                        size: 'xxs',
                                        variant: 'check',
                                        className: b().checkIcon,
                                        'data-test-id': l.OA.track.LISTENING_PROGRESS_FINISHED_ICON,
                                    }),
                                ],
                            });
                        if (!U || 0 === U) return;
                        let r = O - U,
                            s = L(r);
                        return (0, i.jsxs)(i.Fragment, {
                            children: [
                                (0, i.jsx)(u.t, {
                                    lineClamp: 1,
                                    variant: 'div',
                                    className: (0, n.$)(b().text, { [b().text_withoutTimeLeft]: !k }),
                                    'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_TEXT,
                                    children: s,
                                }),
                                r > 1 || j
                                    ? (0, i.jsx)(d.q, {
                                          'aria-valuetext': z,
                                          'aria-busy': D && M,
                                          value: U,
                                          max: O,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_PROGRESS,
                                      })
                                    : (0, i.jsx)(c.t, {
                                          size: 'xxs',
                                          variant: 'check',
                                          className: b().checkIcon,
                                          'data-test-id': l.OA.track.LISTENING_PROGRESS_TIMINGS_ICON,
                                      }),
                            ],
                        });
                    }, [
                        O,
                        null == w ? void 0 : w.hasEverFinished,
                        k,
                        L,
                        D,
                        M,
                        null == P || null == (C = P.entityMeta) || null == (A = C.streamProgress) ? void 0 : A.hasEverFinished,
                        null == R || null == (T = R.meta) ? void 0 : T.listeningFinished,
                        j,
                        U,
                        z,
                    ]);
                return (0, i.jsx)('div', { className: (0, n.$)(b().root, y), 'data-test-id': l.OA.track.LISTENING_PROGRESS, children: W });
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
                s = a(18755),
                o = a(31006),
                l = a(19696),
                d = a(17392),
                c = a(37013),
                u = a.n(c);
            let _ = (e) => {
                let { isDisabled: t, shuffle: a, className: c, size: _ = 'xxxs', variant: m = 'default', iconSize: p = 'xs', color: h, onClick: v } = e,
                    { formatMessage: b } = (0, r.A)(),
                    x = (0, s.c)((e) => {
                        (null == v || v(), e.stopPropagation());
                    });
                return (0, i.jsx)(o.t, {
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
                    icon: (0, i.jsx)(l.t, {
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
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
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
        74773: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'IDLE'), (e.PENDING = 'PENDING'), (e.RESOLVE = 'RESOLVE'), (e.REJECT = 'REJECT'), e);
            })({});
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
                s = a(50987),
                o = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(64247);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: a } = (0, l.l)(),
                    { formatMessage: _ } = (0, s.A)(),
                    [m, p] = (0, r.useState)(!1);
                return (0, r.useCallback)(async () => {
                    if (!e) return;
                    if (!t.isAuthorized) return void a((0, i.jsx)(c.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (m) return;
                    let r = { ...(0, n.HO)(e), isPinned: !e.isPinned };
                    p(!0);
                    let s = await e.togglePin();
                    (p(!1),
                        s
                            ? a((0, i.jsx)(u.l, { artist: r }), { containerId: o.u.INFO })
                            : a((0, i.jsx)(c.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e, t.isAuthorized, m, _, a]);
            };
        },
        78101: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i });
            let i = (0, a(53548).createContext)({ data: null, isEnabled: !1 });
        },
        78522: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => n });
            var i = a(66346);
            let n = (e, t) => ({ repeatMode: e.repeatMode, iconVariant: (0, i.y)(e, e.repeatMode, t), isDisabled: t });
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
                r = a(18755),
                s = a(65840),
                o = a(88626),
                l = a(67174);
            let d = /[^\w\-./:?=&[\]%]/gi,
                c = (e) => {
                    let { browserInfo: t, login: a } = e,
                        c = (0, i.useSearchParams)(),
                        u = (0, s.L)(() => {
                            var e;
                            let a = parseFloat(null != (e = null == t ? void 0 : t.version) ? e : '');
                            return (null == t ? void 0 : t.OSFamily) === o.j.IOS
                                ? a >= 16
                                : (null == t ? void 0 : t.OSFamily) === o.j.ANDROID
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
                                      s = e.get('tags'),
                                      o = { campaign: 'yamusicweb', channel: null != r ? r : 'musicmain', deep_link_value: t, af_dp: t };
                                  if ((a && (o.login = a), i)) {
                                      let e = ''.concat(n.ov).concat(i);
                                      ((o.deep_link_value = e), (o.af_dp = e), (o.deeplink_url = i));
                                  }
                                  s && (o.pid = s);
                                  let c = Object.keys(o).reduce((e, t) => {
                                          let a = o[t];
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
                                  if (e === o.j.IOS) {
                                      let { href: e } = (0, l.u)('/ru/app/andeks.muzyka/id520797969', {
                                          query: { mt: 8, uo: 4, at: '1000lqjf', ct: 'music' },
                                          options: { host: 'https://itunes.apple.com' },
                                      });
                                      return e;
                                  }
                                  if (e === o.j.ANDROID) {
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
            a.d(t, { $: () => s, E9: () => d, KZ: () => l, LB: () => o, RA: () => n, kz: () => r, r_: () => c, w_: () => i });
            let i = { pp: 'g', ps: 'clni', p2: 'jjwl', puid1: '', puid2: '', puid3: '' },
                n = { pp: 'g', ps: 'clni', p2: 'jjzh', puid1: '', puid2: '', puid3: '' },
                r = { p1: 'dkreo', p2: 'jozm', puid1: '', puid2: '', puid3: '' },
                s = { p1: 'dlnfl', p2: 'jpzb', puid1: '', puid2: '', puid3: '' },
                o = 'adfox_173998931315812570',
                l = 'adfox_174043316511852570',
                d = 'adfox_176504636866914259',
                c = 'adfox_176053846725924259';
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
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
        86462: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => S });
            var i = a(53548),
                n = a(58390),
                r = a(30688),
                s = a(4086),
                o = a(41928),
                l = a(31320),
                d = a(72288),
                c = a(15253),
                u = a(4685),
                _ = a(60208),
                m = a(97956),
                p = a(92192),
                h = a(55399),
                v = a(23703);
            let b = 'NO_VALUE',
                x = (e, t) => (t ? e : ''.concat(e, '_test')),
                g = function () {
                    var e;
                    let t = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                        { experiments: a } = (0, d.g)(),
                        { pwTools: n } = (0, v.q)(t),
                        r = (0, p.D)(),
                        l = (0, _.D)(),
                        {
                            metrika: { counterEnv: c },
                        } = (0, o.N)().get(s.V4),
                        g = 'production' === l,
                        f = (null == (e = a.getExperiment(m.z.ABTestIds)) ? void 0 : e.group) || '',
                        N = (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t } = e,
                                    { SERVICE: a, SERVICE_CHANNEL: i } = h.Y;
                                null == n ||
                                    n.plusPaymentEvents.frontSessionStart(
                                        { session_id: t, service: a, service_channel: i, external_test_ids: f, external_triggered_test_ids: '' },
                                        (0, u.R)(c),
                                    );
                            },
                            [n, f, c],
                        ),
                        A = (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, target: a, offersBatchId: i, offersPositionIds: r } = e;
                                null == n || n.plusPaymentEvents.loadOffersResulted({ session_id: t, target: a, offers_batch_id: i, resulted_offer_position_ids: r });
                            },
                            [n],
                        );
                    return {
                        frontSessionStart: N,
                        loadOffersResulted: A,
                        offersShown: (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, offersBatchId: a, offersPositionId: i, position: s, page: o, place: l } = e;
                                (null == t ? void 0 : t.length) !== 0 &&
                                    (null == n ||
                                        n.plusPaymentEvents.offerShow({
                                            session_id: t,
                                            offers_batch_id: a,
                                            offers_position_id: i,
                                            position: s,
                                            page: x(o || b, g),
                                            place: l || b,
                                            from: b,
                                            url: r,
                                        }));
                            },
                            [n, r, g],
                        ),
                        offersClicked: (0, i.useCallback)(
                            (e) => {
                                let { serviceSessionId: t, offersBatchId: a, offersPositionId: i, page: s, place: o, offerPosition: l } = e;
                                (null == t ? void 0 : t.length) !== 0 &&
                                    (null == n ||
                                        n.plusPaymentEvents.offerClick({
                                            session_id: t,
                                            offers_batch_id: a,
                                            offers_position_id: i,
                                            position: l,
                                            page: x(s || b, g),
                                            place: o || b,
                                            from: b,
                                            url: r,
                                        }));
                            },
                            [n, r, g],
                        ),
                    };
                };
            var f = a(74773),
                N = a(26e3);
            let A = function (e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        { frontSessionStart: a, loadOffersResulted: n } = g(t),
                        s = (0, r.j)(),
                        o = e.getLoadingState(s.page);
                    ((0, i.useEffect)(() => {
                        o === f.G.RESOLVE && !e.isFrontSessionStartSent && t && (a({ serviceSessionId: e.serviceSessionId }), e.toggleIsFrontSessionStartSentTrue());
                    }, [e, o, e.isFrontSessionStartSent, a, s.page, t]),
                        (0, i.useEffect)(() => {
                            o === f.G.RESOLVE &&
                                !e.getIsLoadOffersResultSent(s.page) &&
                                t &&
                                (n(
                                    ((e, t) => {
                                        var a;
                                        let i = t.page || N.l.NO_VALUE,
                                            { serviceSessionId: n, getOffersPositionIds: r, getOffer: s } = e,
                                            o = r(i),
                                            { target: l = 'music', offersBatchId: d = '' } = s(i, null == (a = t.places) ? void 0 : a[0]) || {};
                                        return { serviceSessionId: n, target: l, offersBatchId: d, offersPositionIds: o };
                                    })(e, s),
                                ),
                                e.toggleIsLoadOffersResultSentTrue(s.page));
                        }, [e, o, e.getIsLoadOffersResultSent, n, s, t]));
                },
                C = function (e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        a = arguments.length > 2 ? arguments[2] : void 0,
                        n = arguments.length > 3 ? arguments[3] : void 0,
                        l = arguments.length > 4 ? arguments[4] : void 0,
                        { offers: u } = (0, d.g)(),
                        _ = u[e],
                        m = (0, r.j)(),
                        p = (null == _ ? void 0 : _.getIsNeededToLoad(m.page)) && m.shouldFetchOffers,
                        h = (0, o.N)();
                    return (
                        (0, i.useEffect)(() => {
                            if (t && p) {
                                var e, i;
                                let t = h.get(s.vH).get(c.c.BuySubscriptionParams);
                                _.getData({
                                    communicationId: null != (e = null != a ? a : null == t ? void 0 : t.communicationId) ? e : void 0,
                                    campaignId: null != (i = null != n ? n : null == t ? void 0 : t.campaignId) ? i : void 0,
                                    page: m.page,
                                    places: m.places,
                                    widgetServiceName: m.widgetServiceName,
                                });
                            }
                        }, [t, _, a, n, l, _.isNeededToLoad, p, m, h]),
                        A(_, t),
                        _
                    );
                };
            var T = a(18755),
                y = a(662);
            let S = (e) => {
                let { storeName: t, place: a, communicationId: u, campaignId: _, customTarget: m, offerElement: p, isEnabled: h = !0 } = e,
                    v = (0, n.useRouter)(),
                    b = (0, o.N)(),
                    x = (0, r.j)().page,
                    { getIsShimmerVisible: f, getIsShimmerActive: N, getOffer: A, getTarget: S, serviceSessionId: E } = C(t, h, u, _, m),
                    w = S(x, a),
                    {
                        mainText: B,
                        mainTextA11y: I,
                        additionText: k,
                        tariffOffer: j,
                        offerPosition: P = 0,
                        offersBatchId: R = '',
                        offersPositionId: O = '',
                        place: L,
                        oneClickAvailable: M = !1,
                        oneClickDisclaimerText: D,
                        oneClickDisclaimerTextA11y: U,
                        disclaimerText: z,
                        disclaimerTextA11y: W,
                        buttonText: F,
                    } = A(x, a) || {},
                    K = f(x),
                    V = N(x),
                    { open: G, isOpened: H } = ((e) => {
                        let {
                                target: t,
                                tariffOfferName: a,
                                offersBatchId: n = '',
                                offersPositionIds: r = '',
                                serviceSessionId: s = '',
                                isEnabled: o = !0,
                                isOneClick: l = !1,
                            } = e,
                            {
                                paymentWidgetModal: {
                                    modal: c,
                                    setTarget: u,
                                    setTariffOfferName: _,
                                    setServiceSessionId: m,
                                    setIsSilent: p,
                                    setOffersBatchId: h,
                                    setOffersPositionIds: v,
                                },
                            } = (0, d.g)();
                        return {
                            open: (0, i.useCallback)(() => {
                                o && (u(t), p(l), m(s), h(n), v(r), a && _(a), c.open());
                            }, [_, u, p, m, h, v, l, t, a, n, r, s, c, o]),
                            isOpened: c.isOpened,
                        };
                    })({
                        target: w,
                        serviceSessionId: E,
                        tariffOfferName: null == j ? void 0 : j.name,
                        offersBatchId: R,
                        offersPositionIds: O,
                        isEnabled: h,
                        isOneClick: M,
                    }),
                    { offersShown: Y, offersClicked: q } = g(h),
                    $ = (0, i.useCallback)(() => {
                        h && R && Y({ serviceSessionId: E, offersBatchId: R, offersPositionId: O, position: P, page: x, place: L });
                    }, [h, Y, E, R, O, P, x, L]),
                    Z = (0, i.useCallback)(() => {
                        h && R && q({ serviceSessionId: E, offersBatchId: R, offersPositionId: O, page: x, place: L, offerPosition: P });
                    }, [h, q, E, R, O, x, L, P]),
                    X = (0, i.useRef)(!1),
                    Q = (0, i.useRef)(!1),
                    J = (0, i.useCallback)(() => {
                        ((Q.current = !0), (X.current = !1), R && ($(), (X.current = !0)));
                    }, [R, $]);
                ((0, i.useEffect)(() => {
                    Q.current && R && !X.current && ($(), (X.current = !0));
                }, [R, $]),
                    ((e) => {
                        var t;
                        let { onShow: a, offerElement: n, isEnabled: r = !0 } = e,
                            s = (0, i.useRef)(null),
                            o = (0, i.useRef)(!1),
                            l = (0, i.useRef)(null),
                            d = (0, i.useRef)(!1),
                            c = (0, i.useRef)(null == n ? void 0 : n.isVisible),
                            { element: u, intersectionPropertyId: _, isVisible: m, requireTransition: p } = n || {},
                            h = (0, T.c)(a),
                            v = (0, i.useMemo)(() => (u ? ((s.current = u), [s]) : []), [u]),
                            { isIntersecting: b } = null != (t = (0, y.BL)(v, { preflightCheck: !1 }, !u || !r)[null != _ ? _ : '']) ? t : {};
                        ((0, i.useEffect)(() => {
                            p ? (!0 !== c.current && !0 === m && (d.current = !0), (c.current = m)) : (d.current = !0);
                        }, [m, p, _]),
                            (0, i.useEffect)(() => {
                                if (!p && u && void 0 === b) {
                                    let e = u.getBoundingClientRect();
                                    e.top < window.innerHeight &&
                                        e.bottom > 0 &&
                                        e.left < window.innerWidth &&
                                        e.right > 0 &&
                                        !o.current &&
                                        d.current &&
                                        (h(), (o.current = !0));
                                }
                            }, [u, p, b, _, h]),
                            (0, i.useEffect)(() => {
                                if ((_ && l.current !== _ && ((o.current = !1), (l.current = _)), !_)) return;
                                let e = b && (void 0 === m || m) && !o.current && d.current,
                                    t = !1 === b || (void 0 !== m && !1 === m);
                                e ? (h(), (o.current = !0)) : t && o.current && (o.current = !1);
                            }, [b, m, h, _]));
                    })({ offerElement: p, isEnabled: h, onShow: J }),
                    ((e) => {
                        let { onClick: t, offerElement: a, isEnabled: n } = e,
                            { element: r } = a || {};
                        (0, i.useEffect)(() => {
                            if (r && n) return (r.addEventListener('click', t), () => r.removeEventListener('click', t));
                        }, [r, t, n]);
                    })({ offerElement: p, isEnabled: h, onClick: Z }));
                let ee = (0, i.useCallback)(() => {
                        let e = b.get(s.QG),
                            t = b.get(s.vH);
                        e.authorizationUrl &&
                            (t.set(c.c.Offer, {
                                target: w,
                                serviceSessionId: E,
                                offersBatchId: R,
                                isSilent: !1,
                                offersPositionIds: O,
                                tariffOfferName: null == j ? void 0 : j.name,
                            }),
                            v.push(e.authorizationUrl));
                    }, [b, v, w, E, j, R, O]),
                    et = (0, i.useMemo)(() => {
                        var e, t, a, i;
                        if ((null == j || null == (t = j.plans) || null == (e = t[0]) ? void 0 : e.typename) === l.N.TrialPlan)
                            return null == j || null == (i = j.plans) || null == (a = i[0]) ? void 0 : a.period;
                    }, [j]);
                return (0, i.useMemo)(
                    () => ({
                        mainText: B,
                        mainTextA11y: I,
                        additionText: k,
                        isShimmerVisible: K,
                        isShimmerActive: V,
                        trialPlanPeriod: et,
                        openPaymentWidgetModal: G,
                        offersShown: $,
                        offersClicked: Z,
                        saveOfferAndAuthorize: ee,
                        isPaymentWidgetModalOpened: H,
                        oneClickAvailable: M,
                        oneClickDisclaimerText: D,
                        oneClickDisclaimerTextA11y: U,
                        disclaimerText: z,
                        disclaimerTextA11y: W,
                        buttonText: F,
                    }),
                    [k, H, V, K, B, I, Z, $, M, D, U, z, W, G, ee, et, F],
                );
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
        87762: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => r });
            var i = a(53548),
                n = a(52150);
            function r() {
                return (0, i.useContext)(n.H);
            }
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
            var i = a(87588);
            let n = '(max-width: '.concat(i.f.xxxs - 0.02, 'px)'),
                r = '(max-width: '.concat(i.f.xs - 0.02, 'px)');
            i.f.xs;
        },
        90224: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => h });
            var i = a(88800),
                n = a(65724),
                r = a(84961),
                s = a(53548),
                o = a(50987),
                l = a(17392),
                d = a(19696),
                c = a(62837),
                u = a(72288),
                _ = a(94398),
                m = a(17332),
                p = a.n(m);
            let h = (0, r.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: a, trackId: r, containerClassName: m, variant: h,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: v = 'xxxs',
                    ...b
                } = e,
                    { formatMessage: x } = (0, o.A)(),
                    {
                        settings: { isMobile: g },
                    } = (0, u.g)(),
                    [f, N] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    a && a().then(N);
                }, [a, r]);
                let {
                    iconVariant: A,
                    descriptionText: C,
                    isTooltipEnabled: T,
                    ariaLabel: y,
                } = ((e, t) => {
                    let { variant: a, descriptionTexts: i, isMobile: n } = e,
                        r = (null == i ? void 0 : i.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case c.JU.E:
                                    return 'explicit';
                                case c.JU.AGE_12:
                                case c.JU.AGE_16:
                                case c.JU.AGE_18:
                                    return 'adult';
                                case c.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(a),
                        descriptionText: r,
                        isTooltipEnabled: !!(null == i ? void 0 : i.length) && !n,
                        ariaLabel: r.length > 0 ? r : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: f, isMobile: g }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = h === c.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? d.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${v})`, height: `var(--ym-icon-size-${v})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, i.jsx)(_.k, {
                    description: C,
                    placement: 'bottom-start',
                    enabled: T,
                    children: (0, i.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, i.jsxs)('svg', {
                                      className: (0, n.$)(p().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': y,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, i.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, i.jsx)('text', {
                                              x: '8',
                                              y: '9',
                                              fill: 'currentColor',
                                              fontSize: '7',
                                              fontWeight: '700',
                                              textAnchor: 'middle',
                                              dominantBaseline: 'middle',
                                              children: 'S',
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)(d.t, {
                                      className: (0, n.$)(p().explicitMark, t),
                                      'aria-label': y,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : A,
                                      size: resolvedIcon ? resolvedIcon.size : v,
                                      style: iconStyle,
                                      ...b,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        // for PulseSync: BEGIN native addon lazy disclaimer export
        9958926: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => a(90224).N });
        },
        // for PulseSync: END native addon lazy disclaimer export
        91051: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => c });
            var i = a(88800),
                n = a(53548),
                r = a(18755),
                s = a(31006),
                o = a(1952),
                l = a(24767);
            let d = (e) => {
                    let {
                            className: t,
                            mainTextFontSize: a = 'l',
                            mainTextClassName: n,
                            additionTextClassName: d,
                            onClick: c,
                            isShimmerActive: u,
                            isShimmerVisible: _,
                            mainText: m,
                            ariaLabel: p,
                            additionText: h,
                            color: v = 'plus',
                            forwardRef: b,
                            ...x
                        } = e,
                        g = (0, r.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == c || c());
                        });
                    return _
                        ? (0, i.jsx)(o.W, { className: t, isActive: u, radius: 'xxxl' })
                        : (0, i.jsxs)(s.t, {
                              ref: b,
                              className: t,
                              isBlock: !0,
                              color: v,
                              variant: 'default',
                              size: 'l',
                              radius: 'xxxl',
                              onClick: g,
                              'aria-label': p,
                              ...x,
                              children: [
                                  (0, i.jsx)(l.t, { className: n, variant: 'div', size: a, lineClamp: 1, children: m }),
                                  (0, i.jsx)(l.t, { className: d, variant: 'div', size: 'xs', lineClamp: 1, children: h }),
                              ],
                          });
                },
                c = (0, n.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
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
                            s = i % 60,
                            o = (function (t) {
                                let a = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return a ? e({ id: 'time.hours-left' }, { hours: t }) : e({ id: 'time.hours' }, { hours: t });
                            })(r, a);
                        return s > 0 ? ''.concat(o, ' ').concat(n(s)) : o;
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
        91641: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => u });
            var i = a(88800),
                n = a(65724),
                r = a(53548),
                s = a(17392),
                o = a(24767),
                l = a(6259),
                // for PulseSync: BEGIN React binding for player timestamp preferences
                d = a.n(l),
                pulseSyncTimestampReact = r;
            // for PulseSync: END React binding for player timestamp preferences
            let c = (e) => {
                    let { value: t, variant: a, className: r, forwardRef: l, ...c } = e,
                        // for PulseSync: BEGIN read and subscribe to the always-show-timestamps preference
                        u = 'start' === a ? s.Kq.changeTimecode.TIMECODE_TIME_START : s.Kq.changeTimecode.TIMECODE_TIME_END,
                        [pulseSyncShowTimestamps, setPulseSyncShowTimestamps] = (0, pulseSyncTimestampReact.useState)(() =>
                            Boolean(window.ALWAYS_SHOW_PLAYER_TIMESTAMPS?.()),
                        );
                    (0, pulseSyncTimestampReact.useEffect)(() => {
                        const unsubscribe = window.musicDesktop?.pulsesync?.settings?.onChange?.((key, value) => {
                            if (key === 'modSettings.playerBarEnhancement.alwaysShowTimestamps') setPulseSyncShowTimestamps(Boolean(value));
                        });
                        return () => {
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, []);
                    // for PulseSync: END read and subscribe to the always-show-timestamps preference
                    return (0, i.jsx)(o.t, {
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
        92192: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => r });
            var i = a(53548),
                n = a(58390);
            let r = () => {
                let e = (0, n.usePathname)(),
                    t = (0, n.useSearchParams)();
                return (0, i.useMemo)(() => {
                    let a = t.size > 0 ? '?'.concat(t) : '';
                    return ''.concat(e).concat(a);
                }, [e, t]);
            };
        },
        92644: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => n });
            var i = a(33580);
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
        92966: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => h });
            var i = a(88800),
                n = a(50987),
                r = a(18755),
                s = a(87762),
                o = a(29595),
                l = a(74965),
                d = a(72288),
                c = a(66943),
                u = a(96706),
                _ = a(53548),
                m = a(19388),
                p = a(96295);
            let h = (e) => {
                let {
                        user: t,
                        paywall: a,
                        albumCPA: { isPlusCPAEnabled: h },
                    } = (0, d.g)(),
                    { formatMessage: v } = (0, n.A)(),
                    { notify: b } = (0, l.l)(),
                    x = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, d.g)(),
                            [a, s] = (0, _.useState)(!1),
                            { formatMessage: h } = (0, n.A)();
                        return (0, r.c)(async (n) => {
                            let { album: r, withLink: l = !0, withNotification: d = !0 } = n;
                            if (a) return;
                            let _ = { ...(0, u.HO)(r), url: r.url, isLiked: !r.isLiked };
                            s(!0);
                            let v = await r.toggleLike();
                            if ((s(!1), !d)) return;
                            let b = t.isOpened;
                            v === m.f.OK
                                ? e((0, i.jsx)(p.T, { withLink: l, album: _ }), { containerId: b ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, i.jsx)(c.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: b ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: g } = (0, s.T)();
                return (0, r.c)(async () => {
                    if (e)
                        return h({ pageAlbumId: g, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void a.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void b((0, i.jsx)(c.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        93020: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => i });
            var i = (function (e) {
                return ((e.MUSIC = 'music'), e);
            })({});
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
        94398: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => c });
            var i = a(88800),
                n = a(17392),
                r = a(24792),
                s = a(24767),
                o = a(37438),
                l = a.n(o);
            let d = { padding: 8 },
                c = (e) => {
                    let { description: t, enabled: a, title: o, placement: c = 'top', children: u } = e;
                    return (0, i.jsxs)(r.m, {
                        enabled: a,
                        offsetOptions: 4,
                        shiftOptions: d,
                        flipOptions: d,
                        placement: c,
                        children: [
                            u,
                            (0, i.jsx)(r.Z, {
                                className: l().root,
                                'data-test-id': n.S7.TOOLTIP_WITH_TITLE,
                                children: (0, i.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, i.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, i.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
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
                s = a(58390),
                o = a(38147),
                l = a(49518),
                d = a(65523),
                c = a(72288),
                u = a(8655),
                _ = a(69704);
            let m = (0, n.PA)((e) => {
                let { className: t, ownerId: a, containerId: n, params: m, onLoad: p, onRender: h, onNoAds: v, onError: b } = e,
                    { user: x } = (0, c.g)(),
                    g = (0, s.usePathname)(),
                    f = (0, s.useSearchParams)(),
                    { create: N, destroy: A, initialize: C } = (0, l.s)(),
                    { theme: T } = (0, _.W)(),
                    y = (0, d.U)(),
                    S = (0, r.useRef)(!0),
                    E = { ...m };
                return (
                    (E.puid1 = x.advertRole),
                    (0, r.useEffect)(() => {
                        N({
                            ownerId: a,
                            containerId: n,
                            params: E,
                            insertionCodeParams: { darkTheme: T === u.S.Dark, additionalClasses: T ? [T] : [] },
                            onClose: () => {
                                y.log('[AdvertBanner] Close');
                            },
                            onLoad: (e) => {
                                if ((y.log('[AdvertBanner] Load', { data: e }), void 0 === e)) {
                                    null == p || p(o.h.EMPTY);
                                    return;
                                }
                                if ((null == e ? void 0 : e.bundleName) === 'banner.direct') {
                                    null == p || p(o.h.DIRECT);
                                    return;
                                }
                                null == p || p(o.h.CREATIVE);
                            },
                            onRender: () => {
                                (y.log('[AdvertBanner] Render'), null == h || h());
                            },
                            onStub: () => {
                                (y.log('[AdvertBanner] Stub'), null == v || v());
                            },
                            onError: (e) => {
                                (y.log('[AdvertBanner] Error', { error: e }), null == b || b());
                            },
                        });
                    }, []),
                    (0, r.useEffect)(() => {
                        if (S.current) {
                            S.current = !1;
                            return;
                        }
                        (y.log('[AdvertBanner] Destroy'), A(n), y.log('[AdvertBanner] Initialize'), C(n));
                    }, [g, f, n, A, C, y]),
                    (0, i.jsx)('div', { id: n, className: t, tabIndex: -1, 'aria-hidden': !0 })
                );
            });
        },
        96295: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => o });
            var i = a(88800),
                n = a(84961),
                r = a(42729),
                s = a(5048);
            let o = (0, n.PA)((e) => {
                let { album: t, closeToast: a, withLink: n } = e,
                    o = (0, s.b)(t.type);
                return (0, i.jsx)(r.O, {
                    closeToast: a,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: n,
                });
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
        98154: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => r });
            var i = a(53548),
                n = a(10997);
            let r = (e) => {
                let [t, a] = (0, i.useState)(!1);
                return (
                    (0, n.o)(() => {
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
        98675: (e) => {
            e.exports = { root: 'TicketImage_root__vTgWd' };
        },
    },
]);

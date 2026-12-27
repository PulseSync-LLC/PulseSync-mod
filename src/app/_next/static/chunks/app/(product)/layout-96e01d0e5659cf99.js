(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5396],
    {
        56: (e, t, a) => {
            'use strict';
            a.d(t, { WithBlockChildUser: () => o });
            var r = a(84961),
                i = a(4086),
                s = a(41928),
                n = a(72288);
            let o = (0, r.PA)(() => {
                let e = (0, s.N)(),
                    { user: t } = (0, n.g)(),
                    a = e.get(i.QG);
                t.isChild && a.redirectToChildPageUrl();
            });
        },
        188: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Vibe;
            }
        },
        1344: (e, t, a) => {
            'use strict';
            a.d(t, { Z: () => i });
            let r = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                i = (e) =>
                    r.reduce((t, a) => {
                        let { queryKey: r, resultKey: i } = a;
                        return ('string' == typeof e[r] && (t[i] = e[r]), t);
                    }, {});
        },
        3224: () => {},
        4685: (e, t, a) => {
            'use strict';
            (a.d(t, { R: () => o }), a(30282));
            var r = a(12149),
                i = a(44702),
                s = a(55956);
            let n = { WINDOWS: '95673843', MACOS: '95673848', LINUX: '98548790', WEB: '95673834', QA: '114341839' },
                o = (e) => {
                    if ('qa' === e) return n.QA;
                    switch ((0, i.$)((0, r.u)())) {
                        case s.V.WINDOWS:
                            return n.WINDOWS;
                        case s.V.MACOS:
                            return n.MACOS;
                        case s.V.LINUX:
                            return n.LINUX;
                    }
                    return n.WEB;
                };
        },
        6456: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => r });
            let r = {
                src: '/_next/static/media/mobile.3fa5bdc0.webp',
                height: 1270,
                width: 750,
                blurDataURL: 'data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoFAAgAAkA4JQBOgCHh3c/IAAD+/eovkSS/bwVeZYW8gP0CqVSvDPwORMoGN02KRYOAAA==',
                blurWidth: 5,
                blurHeight: 8,
            };
        },
        6858: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Album;
            }
        },
        7161: (e, t, a) => {
            'use strict';
            a.d(t, { WebInitializer: () => u });
            var r,
                i,
                s = a(88800),
                n = a(84961);
            (!(function (e) {
                ((e.VALID = 'VALID'),
                    (e.NEED_RESET = 'NEED_RESET'),
                    (e.EXPIRED = 'EXPIRED'),
                    (e.NOAUTH = 'NOAUTH'),
                    (e.DISABLED = 'DISABLED'),
                    (e.INVALID = 'INVALID'),
                    (e.WRONG_GUARD = 'WRONG_GUARD'));
            })(r || (r = {})),
                ((i || (i = {})).Blackbox = 'blackbox'),
                a(41928));
            var o = a(72288);
            let l = (0, n.PA)((e) => {
                    let { children: t, userIp: a } = e,
                        { location: r } = (0, o.g)();
                    return t;
                }),
                u = (e) => {
                    let { userIp: t } = e;
                    return (0, s.jsx)(l, { userIp: t });
                };
        },
        7340: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => r });
            let r = {
                src: '/_next/static/media/desktop.1e0910e6.webp',
                height: 1800,
                width: 2880,
                blurDataURL: 'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoIAAUAAkA4JZQCdAEOaA+wuAD+/SCh9NmVu/p31WSFlBGQJpSkM3AKDGRsZhmAAAA=',
                blurWidth: 8,
                blurHeight: 5,
            };
        },
        7628: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => v });
            var r = a(88800),
                i = a(74648),
                s = a(58390),
                n = a(17392),
                o = a(18755),
                l = a(31006),
                u = a(24767),
                d = a(99890),
                c = a(4086),
                h = a(41928);
            let v = (e) => {
                let { size: t = 'm', variant: a = 'default', color: v = 'primary', withRipple: y = !0, buttonText: p, isBlock: m, key: f, className: g } = e,
                    b = (0, s.useRouter)(),
                    E = (0, h.N)().get(c.QG),
                    _ = (0, o.c)(() => {
                        E.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), b.push(E.authorizationUrl));
                    });
                return (0, r.jsx)(
                    l.t,
                    {
                        onClick: _,
                        className: g,
                        isBlock: m,
                        color: v,
                        variant: a,
                        size: t,
                        radius: 'xxxl',
                        withRipple: y,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, r.jsx)(u.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(i.A, { id: 'authorization.enter-button' }) }),
                    },
                    f,
                );
            };
        },
        7748: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => i, g: () => s });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        8395: (e, t, a) => {
            'use strict';
            a.d(t, { WithBlockFullscreen: () => A });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(50987);
            a(30282);
            var o = a(58390),
                l = a(80822),
                u = a(78126),
                d = a(37848),
                c = a(17392),
                h = a(31006),
                v = a(97674),
                y = a(34227),
                p = a(4086),
                m = a(41928),
                f = a(72288),
                g = a(97956),
                b = a(24052),
                E = a.n(b);
            let _ = (0, i.PA)((e) => {
                    var t, a, i, l;
                    let { isAuthorizedUser: d = !1 } = e,
                        { formatMessage: b } = (0, n.A)(),
                        _ = (0, o.useRouter)(),
                        {
                            experiments: S,
                            settings: { isMobile: A },
                        } = (0, f.g)(),
                        P = (0, m.N)().get(p.QG);
                    (0, u.u)();
                    let k = S.getExperiment(g.z.WebNextBlockFullscreen),
                        I = null == k || null == (t = k.value) ? void 0 : t.metadata,
                        C = (0, s.useCallback)(() => {
                            P.authorizationUrl && _.push(P.authorizationUrl);
                        }, [P.authorizationUrl, _]),
                        T = (0, s.useCallback)(() => {
                            var e;
                            let t = new URLSearchParams({
                                    origin: 'music_button-header',
                                    retpath: encodeURIComponent('https://music.yandex.ru/settings?reqid=527383194170610471317084142111361467&from-passport'),
                                }),
                                a = (null == I || null == (e = I.redirectButton) ? void 0 : e.link) || P.getAuthorizationUrlWithParams(t);
                            a && window.open(a, '_self', 'noreferrer noopener');
                        }, [P, null == I || null == (a = I.redirectButton) ? void 0 : a.link]),
                        R = (null == I || null == (i = I.redirectButton) ? void 0 : i.text) || b({ id: 'snegir.redirect-button-text' }),
                        x = (null == I || null == (l = I.authButton) ? void 0 : l.text) || b({ id: 'snegir.auth-button-text' }),
                        D = (0, s.useMemo)(
                            () =>
                                d
                                    ? (0, r.jsx)(h.t, {
                                          onClick: T,
                                          className: E().button,
                                          role: 'link',
                                          color: 'primary',
                                          size: 'l',
                                          radius: 'xxxl',
                                          'data-test-id': c.Xk.block.BLOCK_PAGE_REDIRECT_BUTTON,
                                          children: R,
                                      })
                                    : (0, r.jsx)(h.t, {
                                          onClick: C,
                                          className: E().button,
                                          role: 'link',
                                          color: 'primary',
                                          size: 'l',
                                          radius: 'xxxl',
                                          'data-test-id': c.Xk.block.BLOCK_PAGE_LOGIN_BUTTON,
                                          children: x,
                                      }),
                            [d, C, x, T, R],
                        ),
                        w = (null == I ? void 0 : I.mainText) || b({ id: 'snegir.main-text' }, { br: '\r\n' });
                    return (0, r.jsxs)('div', {
                        className: E().root,
                        'data-test-id': c.Xk.block.BLOCK_PAGE,
                        children: [
                            (0, r.jsx)(y.TitleBar, { withSecondaryColor: !0 }),
                            (0, r.jsxs)('div', {
                                className: E().container,
                                children: [
                                    (0, r.jsxs)('div', {
                                        className: E().content,
                                        children: [
                                            (0, r.jsx)(v.t, {
                                                variant: 'h1',
                                                size: A ? 'xl' : 'xxl',
                                                weight: 'bold',
                                                className: E().title,
                                                'data-test-id': c.Xk.block.BLOCK_PAGE_TITLE,
                                                children: w,
                                            }),
                                            D,
                                        ],
                                    }),
                                    (0, r.jsx)('div', { className: E().image, 'data-test-id': c.Xk.block.BLOCK_PAGE_IMAGE }),
                                ],
                            }),
                        ],
                    });
                }),
                S = (e) => {
                    let { isAuthorizedUser: t } = e;
                    return (0, r.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: l.AppScreen.SnegirScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        children: (0, r.jsx)(_, { isAuthorizedUser: t }),
                    });
                },
                A = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { experiments: a, user: i } = (0, f.g)();
                    return a.checkExperiment(g.z.WebNextBlockFullscreen, 'on') || !i.isServiceAvailable
                        ? i.isAuthorized
                            ? (0, r.jsx)(S, { isAuthorizedUser: !0 })
                            : (0, r.jsx)(S, {})
                        : t;
                });
        },
        8641: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => c });
            var r = a(53548),
                i = a(18755),
                s = a(91467),
                n = a(4086),
                o = a(41928),
                l = a(9630),
                u = a(72288),
                d = a(15253);
            let c = () => {
                let e = (0, o.N)().get(n.oo),
                    t = (0, l.e)(),
                    { advert: a } = (0, u.g)(),
                    c = (0, s.r)(),
                    h = (0, i.c)(async (e) => {
                        let { volume: r, playbackId: i } = e;
                        (await (null == t ? void 0 : t.setExponentVolume(r, i)), a.isAdvertShown && (null == c || c.audioAdvertPlayback.setExponentVolume(r)));
                    });
                return (0, r.useCallback)(
                    async (t, a, r) => {
                        if (0 !== a) (e.set(d.c.YmPlayerPrevVolume, a, { expires: 365 }), await h({ sonataState: t, volume: 0, playbackId: r }));
                        else {
                            var i;
                            let a = null != (i = e.get(d.c.YmPlayerPrevVolume)) ? i : 1;
                            (e.remove(d.c.YmPlayerPrevVolume), await h({ sonataState: t, volume: a, playbackId: r }));
                        }
                    },
                    [e, h],
                );
            };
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
        9630: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => i, e: () => s });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        10325: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => i });
            var r = a(43522);
            let i = (e) => {
                var t, a;
                return null != (a = null == (t = (0, r.j)()) ? void 0 : t.get(e)) ? a : null;
            };
        },
        11673: (e, t, a) => {
            'use strict';
            a.d(t, { SettingsInitializer: () => u });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(12149),
                l = a(72288);
            let u = (0, r.PA)((e) => {
                let { browserInfo: t } = e,
                    a = (0, n.N)(),
                    { settings: r } = (0, l.g)(),
                    u = (0, o.u)(),
                    d = a.get(s.vg);
                (r.setBrowserInfo(t),
                    u && r.setPlatform(u),
                    (0, i.useLayoutEffect)(() => {
                        (r.initializeContentRestriction(), r.initializeLiteVersionMode(), r.initializeCustomPlayerThumb());
                    }, []),
                    (0, i.useEffect)(() => {
                        r.liteVersionMode && d.count(r.liteVersionMode, 'liteVersionMode');
                    }, [d, r.liteVersionMode]));
            });
        },
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => r });
            let r = (e, t) => {
                let [a, r] = e.split('?'),
                    i = new URLSearchParams(r || '');
                for (let [e, a] of new URLSearchParams(t).entries()) i.set(e, a);
                let s = i.toString();
                return ''.concat(a).concat(s ? '?'.concat(s) : '');
            };
        },
        14847: (e, t, a) => {
            'use strict';
            a.d(t, { SomethingWentWrong: () => x });
            var r = a(88800),
                i = a(65724),
                s = a(84961),
                n = a(53548),
                o = a(74648);
            a(30282);
            var l = a(80822),
                u = a(78126),
                d = a(17533),
                c = a(37848),
                h = a(31006),
                v = a(19696),
                y = a(97674),
                p = a(24767),
                m = a(44230),
                f = a(4370),
                g = a(72288),
                b = a(97956),
                E = a(16689),
                _ = a(74402),
                S = a(78940);
            let A = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var P = a(96856),
                k = a.n(P);
            let I = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: a = !0, onBack: s } = e,
                    { slam: n } = (0, g.g)(),
                    { contentRef: l } = (0, m.g)(),
                    u = (0, S.Z)(f.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, i.$)(k().root, t),
                    children: [
                        a &&
                            (0, r.jsx)(E.L, {
                                withBackwardFallback: '/',
                                className: (0, i.$)(k().navigation, { [k().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, i.$)(k().content, { [k().content_shrink]: !a }),
                            children: [
                                (0, r.jsx)(_._, { className: k().image, src: A.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: k().message,
                                    children: [
                                        (0, r.jsx)(y.t, {
                                            className: k().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(p.t, {
                                            className: k().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, r.jsx)(h.t, {
                                        className: k().button,
                                        onClick: u,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(p.t, {
                                            className: k().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var C = a(9184),
                T = a.n(C);
            let R = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: a = !0, onBack: s } = e,
                        c = (0, n.useContext)(g.P),
                        { contentRef: _ } = (0, m.g)(),
                        S = null == c ? void 0 : c.experiments.checkExperiment(b.z.WebNextUnstableMusicScreen, 'on');
                    (0, u.u)();
                    let A = (0, d.I)(),
                        P = (0, n.useCallback)(() => {
                            (A({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = f.Z.main.href));
                        }, [A]);
                    return S
                        ? (0, r.jsx)(I, { className: t, withBackwardControl: a, onBack: s })
                        : (0, r.jsxs)('div', {
                              className: (0, i.$)(T().root, t),
                              children: [
                                  a &&
                                      (0, r.jsx)(E.L, {
                                          withBackwardFallback: '/',
                                          className: (0, i.$)(T().navigation, { [T().navigation_desktop]: !_ }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, i.$)(T().content, { [T().content_shrink]: !a }),
                                      children: [
                                          (0, r.jsx)(v.t, { className: T().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(y.t, {
                                              className: (0, i.$)(T().title, T().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(p.t, {
                                              className: (0, i.$)(T().text, T().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(h.t, {
                                              onClick: P,
                                              className: T().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                x = (e) =>
                    (0, r.jsx)(c.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(R, { ...e }),
                    });
            x.displayName = 'SomethingWentWrong';
        },
        14912: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => i });
            var r = a(53548);
            let i = () =>
                (0, r.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        15947: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => o });
            var r = a(33580),
                i = a(28166),
                s = a(97261);
            let n = [r.cy.HTTP, r.cy.HTTPS, r.cy.MAILTO, r.cy.TEL, i.Lz],
                o = (e, t, a) => {
                    let o;
                    try {
                        o = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let l = (0, r.Rj)(e, { allowedProtocols: new Set([...n, o.protocol]), baseUrl: o.href });
                    return l.isAllowed
                        ? l.url.protocol === i.Lz
                            ? { type: s.I.DEEPLINK, href: e }
                            : '_blank' !== a && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(l.url, o)
                              ? { type: s.I.INTERNAL, href: e }
                              : { type: s.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16689: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => m });
            var r = a(88800),
                i = a(65724),
                s = a(84961),
                n = a(53548),
                o = a(50987),
                l = a(17392),
                u = a(18755),
                d = a(31006),
                c = a(19696),
                h = a(11689),
                v = a(46422),
                y = a(50320),
                p = a.n(y);
            let m = (0, s.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: a = !0,
                        shouldFocusOnMount: s = !0,
                        className: y,
                        withBackwardFallback: m,
                        buttonSize: f = 'xxs',
                        onBackwardClick: g,
                    } = e,
                    { formatMessage: b } = (0, o.A)(),
                    {
                        canBack: E,
                        canForward: _,
                        moveBack: S,
                        moveForward: A,
                    } = ((e) => {
                        let t = (0, v.W)(),
                            a = (0, n.useMemo)(
                                () =>
                                    (0, h.A)(() => {
                                        if (e && !t.canBack) return void t.replaceState({ href: e });
                                        null == t || t.back();
                                    }, 200),
                                [t, e],
                            ),
                            r = (0, n.useMemo)(
                                () =>
                                    (0, h.A)(() => {
                                        null == t || t.forward();
                                    }, 200),
                                [t],
                            );
                        return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: a, moveForward: r };
                    })(m),
                    P = (0, n.useRef)(null),
                    k = (0, u.c)((e) => {
                        if ((e.stopPropagation(), g)) return void g();
                        S();
                    }),
                    I = (0, u.c)((e) => {
                        (e.stopPropagation(), A());
                    });
                return (
                    (0, n.useEffect)(() => {
                        s && P.current && E && P.current.focus();
                    }, [E]),
                    (0, r.jsxs)('div', {
                        className: (0, i.$)(p().root, y),
                        'data-test-id': l.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, r.jsx)(d.t, {
                                    ref: P,
                                    'aria-label': b({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !E,
                                    size: f,
                                    icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: k,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            a &&
                                (0, r.jsx)(d.t, {
                                    'aria-label': b({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !_,
                                    size: f,
                                    icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: I,
                                    'data-test-id': l.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        17055: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => i });
            var r = a(44349);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.R.Music;
            }
        },
        17071: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => r });
            var r = (function (e) {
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
        17218: (e, t, a) => {
            'use strict';
            a.d(t, { WithUserAccess: () => T });
            var r = a(88800),
                i = a(84961),
                s = a(30282),
                n = a(65724),
                o = a(53548),
                l = a(74648),
                u = a(17392),
                d = a(31006),
                c = a(84188),
                h = a(12737),
                v = a(97674),
                y = a(24767),
                p = a(34227),
                m = a(22383),
                f = a(4086),
                g = a(41928),
                b = a(53643),
                E = a(37670),
                _ = a(95210),
                S = a(72288),
                A = a(72131),
                P = a(7628),
                k = a(63326),
                I = a.n(k);
            let C = (0, i.PA)((e) => {
                    let { showLoginButton: t = !1, showUserProfile: i = !1, withOffer: s = !1 } = e,
                        k = (0, g.N)(),
                        {
                            settings: { isMobile: C },
                        } = (0, S.g)(),
                        T = (0, b.j)(),
                        R = k.get(f.V4),
                        x = (0, A._)(R.webHost),
                        D = (0, o.useMemo)(() => (C ? a(6456).A.src : a(7340).A.src), [C]),
                        w = (0, o.useCallback)(() => {
                            let e = 'https://'.concat(x, '/pay');
                            window.open(e, '_blank', 'noreferrer noopener');
                        }, [x]);
                    (0, E.J)(!0);
                    let O = (0, o.useMemo)(
                            () =>
                                s
                                    ? (0, r.jsx)(v.t, {
                                          variant: 'h1',
                                          size: 'xl',
                                          weight: 'bold',
                                          className: I().text,
                                          children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-header' }),
                                      })
                                    : (0, r.jsx)(v.t, {
                                          variant: 'h1',
                                          size: 'xxl',
                                          weight: 'bold',
                                          className: I().text,
                                          children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-header', values: { br: (0, r.jsx)('br', {}) } }),
                                      }),
                            [s],
                        ),
                        N = (0, o.useMemo)(
                            () =>
                                s
                                    ? (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(y.t, {
                                                  variant: 'span',
                                                  type: 'text',
                                                  size: 'l',
                                                  className: I().offerText,
                                                  children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-text' }),
                                              }),
                                              (0, r.jsx)(h.t, {
                                                  children: (0, r.jsx)(v.t, { variant: 'h2', children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-text' }) }),
                                              }),
                                          ],
                                      })
                                    : (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(y.t, {
                                                  variant: 'span',
                                                  type: 'text',
                                                  size: 'l',
                                                  className: I().text,
                                                  children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-text', values: { br: (0, r.jsx)('br', {}) } }),
                                              }),
                                              (0, r.jsx)(h.t, {
                                                  children: (0, r.jsx)(v.t, {
                                                      variant: 'h2',
                                                      children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-text', values: { br: (0, r.jsx)('br', {}) } }),
                                                  }),
                                              }),
                                          ],
                                      }),
                            [s],
                        ),
                        M = (0, o.useMemo)(
                            () =>
                                t
                                    ? (0, r.jsx)(P.H, { size: 'm', className: I().loginButton })
                                    : s
                                      ? (0, r.jsx)(d.t, {
                                            onClick: w,
                                            className: (0, n.$)(I().offerButton, I().offerButton_important),
                                            role: 'link',
                                            color: 'plus',
                                            size: 'l',
                                            radius: 'm',
                                            withRipple: !1,
                                            children: (0, r.jsx)(l.A, { id: 'payment.offer-button' }),
                                        })
                                      : void 0,
                            [w, t, s],
                        );
                    return (
                        (0, _.N)(!0),
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(I().root),
                            'data-test-id': u.Xk.welcome.WELCOME_PAGE,
                            children: [
                                (0, r.jsx)(p.TitleBar, { withSecondaryColor: !0 }),
                                (0, r.jsx)('div', { className: I().logoContainer, children: (0, r.jsx)(c.gu, { alignIcon: 'center', lang: T, className: I().logo }) }),
                                O,
                                N,
                                M,
                                (0, r.jsx)('img', { className: I().image, src: D }),
                                i &&
                                    (0, r.jsx)(m.F, {
                                        className: I().user,
                                        withMeta: !C,
                                        variant: C ? 'mobile' : 'desktop',
                                        usernameClassName: (0, n.$)(I().username, I().important),
                                    }),
                            ],
                        })
                    );
                }),
                T = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { user: a, freeAccess: i } = (0, S.g)();
                    return (a.isAuthorized || s.$3, a.isAuthorized)
                        ? a.hasPlus || i.isFreeUser
                            ? t
                            : (0, r.jsx)(C, { withOffer: !0, showUserProfile: !0 })
                        : (0, r.jsx)(C, { showLoginButton: !0 });
                });
        },
        18052: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => n, i: () => s });
            var r = a(53548),
                i = a(39499);
            let s = (0, r.createContext)(null),
                n = () => {
                    let e = (0, r.useContext)(s);
                    if (!e) throw new i.t('Equalizer cannot be null, please add a context provider', { code: 'E_CONTEXT_EQUALIZER_NULL' });
                    return e;
                };
        },
        19129: (e, t, a) => {
            'use strict';
            a.d(t, { ErrorBoundary: () => u });
            var r = a(9519),
                i = a(88800),
                s = a(53548),
                n = a(4086),
                o = a(41928);
            class l extends s.Component {
                static getDerivedStateFromError(e) {
                    return { hasError: !0, error: e };
                }
                componentDidCatch(e, t) {
                    this.props.logger.error(e, { additional: { ...t }, type: 'error-boundary' });
                }
                render() {
                    let { hasError: e } = this.state,
                        { fallback: t, children: a } = this.props;
                    return e ? (0, i.jsx)(t, {}) : a;
                }
                constructor(...e) {
                    (super(...e), (0, r._)(this, 'state', { hasError: !1 }));
                }
            }
            let u = (function (e) {
                let t = (t) => {
                    let a = (0, o.N)().get(n.Zf);
                    return (0, i.jsx)(e, { ...t, logger: a });
                };
                return ((t.displayName = 'withContainer('.concat(e.displayName || e.name || 'Component', ')')), t);
            })(l);
        },
        19649: (e, t, a) => {
            'use strict';
            a.d(t, { LinkPrefetchProvider: () => u });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(46079),
                o = a(72288),
                l = a(97956);
            let u = (0, i.PA)((e) => {
                let { children: t } = e,
                    { experiments: a } = (0, o.g)(),
                    i = a.checkExperiment(l.z.WebNextDisablePrefetchRequests, 'on'),
                    u = a.checkExperiment(l.z.WebNextDisablePrefetchRequests, 'hover'),
                    d = (0, s.useMemo)(() => ({ isPrefetchDisabled: i, isPrefetchOnHover: u }), [i, u]);
                return (0, r.jsx)(n.j.Provider, { value: d, children: t });
            });
        },
        19726: (e) => {
            e.exports = { root: 'BrowserUpdateNotification_root__IN495', important: 'BrowserUpdateNotification_important__6k4Gb' };
        },
        20584: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { h: () => r }),
                (function (e) {
                    ((e.BASED_ON_ENTITY_BY_DEFAULT = 'BASED_ON_ENTITY_BY_DEFAULT'),
                        (e.USER_TRACKS = 'USER_TRACKS'),
                        (e.DOWNLOADED_TRACKS = 'DOWNLOADED_TRACKS'),
                        (e.SEARCH = 'SEARCH'),
                        (e.MUSIC_HISTORY = 'MUSIC_HISTORY'),
                        (e.MUSIC_HISTORY_SEARCH = 'MUSIC_HISTORY_SEARCH'),
                        (e.ARTIST_MY_COLLECTION = 'ARTIST_MY_COLLECTION'),
                        (e.ARTIST_FAMILIAR_FROM_WAVE = 'ARTIST_FAMILIAR_FROM_WAVE'));
                })(r || (r = {})));
        },
        20585: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => r });
            var r = (function (e) {
                return ((e.TRAILER = 'TRAILER'), (e.ADVERT = 'ADVERT'), (e.CLIP = 'CLIP'), (e.PROMO_LANDING = 'PROMO_LANDING'), e);
            })({});
        },
        22383: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => U });
            var r = a(88800),
                i = a(84256),
                s = a(65724),
                n = a(84961),
                o = a(53548),
                l = a(74648);
            a(30282);
            var u = a(33580),
                d = a(17392),
                c = a(4182),
                h = a(18755),
                v = a(11668),
                y = a(24767),
                p = a(4086),
                m = a(41928),
                f = a(51611),
                g = a(4370),
                b = a(78940),
                E = a(72288),
                _ = a(92537),
                S = a(66470),
                A = a(61435),
                P = a(69704),
                k = a(97956),
                I = a(93887),
                C = a(15253),
                T = a(91292),
                R = (function (e) {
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
                x = a(19696),
                D = a(42551),
                w = a(47436),
                O = a(95062),
                N = a.n(O);
            let M = (0, n.PA)(() => {
                let { user: e } = (0, E.g)(),
                    t = (0, b.Z)(g.Z.settings.href);
                return (0, r.jsx)(D.W1, {
                    placement: 'top',
                    offsetOptions: 10,
                    variant: 'text',
                    withRipple: !1,
                    className: N().button,
                    label: (0, r.jsx)(w.n, { className: N().button, hasPlus: e.hasPlus }),
                    children: (0, r.jsx)(D.Dr, {
                        icon: (0, r.jsx)(x.t, { variant: 'settings', size: 'xxs' }),
                        onClick: t,
                        children: (0, r.jsx)(l.A, { id: 'page.settings' }),
                    }),
                });
            });
            var L = a(33738),
                F = a.n(L);
            let q = (e) => (window.addEventListener('butterfly/mount', e), () => window.removeEventListener('butterfly/mount', e)),
                U = (0, n.PA)((e) => {
                    let { className: t, variant: a = 'desktop', withMeta: n, metaClassName: x, usernameClassName: D, userIdClassName: w } = e,
                        { user: O, location: N, settings: L, slam: U, forcedLogin: V, experiments: B } = (0, E.g)(),
                        K =
                            (0, o.useSyncExternalStore)(
                                q,
                                () => {
                                    var e;
                                    return !!(null == (e = window.Ya) ? void 0 : e.Bug);
                                },
                                () => !1,
                            ) && B.checkExperiment(k.z.WebNextShowReportBug, 'on'),
                        { theme: W, setTheme: G } = (0, P.W)(),
                        Y = (0, m.N)(),
                        j = Y.get(p.oo),
                        z = Y.get(p.U2),
                        Q = Y.get(p.QG),
                        { getThemeFromStorage: H, setThemeToStorage: X } = (0, A.Q)(j),
                        [$, J] = (0, o.useState)(() => {
                            var e;
                            return null != (e = H()) ? e : _.W;
                        }),
                        Z = Q.passportOrigin,
                        ee = (0, o.useRef)(null),
                        [et, ea] = (0, o.useState)(0),
                        er = (0, b.Z)(g.Z.settings.href),
                        { language: ei, setLanguage: es, availableLanguages: en } = (0, f.h)(),
                        eo = (0, u.Gr)({ entrypoint: 'web_desktop' }),
                        el = (0, o.useMemo)(() => {
                            switch (L.platform) {
                                case I.O.WINDOWS:
                                    return 'windows_music';
                                case I.O.MACOS:
                                    return 'mac_music';
                                case I.O.LINUX:
                                    return 'linux_music';
                                default:
                                    return '';
                            }
                        }, [L.platform]),
                        eu = (0, h.c)((e) => {
                            (J(e), e === _.W ? G((0, S.V)()) : G(e), X(e));
                        }),
                        ed = (0, o.useCallback)(
                            (e) => {
                                es(e);
                            },
                            [es],
                        ),
                        ec = (0, o.useCallback)(
                            (e, t, a) => {
                                if ((e === R.SETTINGS && (null == a || a.onClose(), er()), K && e === R.REPORT_BUG)) {
                                    var r, i;
                                    (null == a || a.onClose(), null == (i = window.Ya) || null == (r = i.Bug) || r.open('forms'));
                                }
                                (e === R.LOGOUT_MASTER && V.suppress(),
                                    (e === R.LOGOUT || e === R.ACCOUNT_ACTION || e === R.USER_ITEM || e === R.LOGOUT_MASTER) &&
                                        (j.remove(C.c.YmUid), z.remove(C.c.ServiceWorkerCacheEnabled)));
                            },
                            [V, z, er, K, j],
                        ),
                        eh = (0, o.useCallback)(() => {
                            var e;
                            ea(document.documentElement.clientHeight - ((null == (e = ee.current) ? void 0 : e.getBoundingClientRect().top) || 0));
                        }, [ea]),
                        ev = (0, o.useMemo)(() => ({ '--user-top-distance': ''.concat(et, 'px') }), [et]),
                        ey = (0, o.useMemo)(() => {
                            if (U.networkStatus.isOffline || U.isOfflineModeEnabled) return (0, r.jsx)(M, {});
                            let e = void 0 !== O.puid ? String(O.puid) : '';
                            return (0, r.jsx)(i.User, {
                                className: (0, s.$)(F().userId, w),
                                platform: 'desktop' === a ? 'desktop' : 'touch',
                                userData: { plus: O.hasPlus, avatarId: O.account.data.avatarId },
                                onLocaleChange: ed,
                                project: 'music',
                                queryParams: {
                                    uid: e,
                                    'music.locales': en.join(),
                                    l10n: ei,
                                    'music.showBugReport': K ? '1' : '0',
                                    'music.showSettings': O.isAuthorized ? '1' : '0',
                                    'music.chatContext': eo,
                                    'music.chatUtmSource': el,
                                    target: '_blank',
                                    origin: Z,
                                },
                                env: 'prod',
                                avatarSize: 'desktop' === a ? 34 : 26,
                                dialogClassName: (0, s.$)(F().dialog, F()['dialog_'.concat(a)]),
                                retpath: N.href,
                                onMenuItemClick: ec,
                                ...((e) => (e === c.r.KG ? { host: 'music.yandex.kg' } : { tld: e }))(N.tld),
                                preload: !0,
                                onOpen: eh,
                                theme: $,
                                colorScheme: null != W ? W : void 0,
                                onThemeChange: eu,
                            });
                        }, [
                            en,
                            eo,
                            el,
                            eh,
                            ed,
                            eu,
                            ei,
                            N.href,
                            N.tld,
                            ec,
                            K,
                            U.isOfflineModeEnabled,
                            U.networkStatus.isOffline,
                            W,
                            O.account.data.avatarId,
                            O.hasPlus,
                            O.isAuthorized,
                            O.puid,
                            w,
                            Z,
                            a,
                            $,
                        ]);
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(F().root, t),
                        ref: ee,
                        style: ev,
                        'data-test-id': d.OA.user.USER_PROFILE,
                        children: [
                            (0, r.jsx)('div', { className: F().avatarContainer, 'data-test-id': d.OA.user.USER_PROFILE_AVATAR_CONTAINER, children: ey }),
                            n &&
                                (0, r.jsxs)('div', {
                                    className: (0, s.$)(F().meta, x),
                                    'data-test-id': d.OA.user.USER_PROFILE_META,
                                    children: [
                                        (0, r.jsx)(y.t, {
                                            variant: 'div',
                                            type: 'controls',
                                            size: 'm',
                                            weight: 'medium',
                                            className: (0, s.$)(F().userName, D),
                                            lineClamp: 1,
                                            'data-test-id': d.OA.user.USER_PROFILE_USERNAME,
                                            children: O.account.data.publicName || O.account.data.login,
                                        }),
                                        O.hasPlus &&
                                            (0, r.jsx)(T.N, {
                                                href: 'https://plus.yandex.'.concat(N.tld, '/'),
                                                target: '_blank',
                                                className: F().plusLink,
                                                'data-test-id': d.OA.user.USER_PROFILE_PLUS_LINK,
                                                children: (0, r.jsx)(v.y, {
                                                    'data-test-id': d.OA.user.USER_PROFILE_PLUS_BADGE,
                                                    children: (0, r.jsx)(l.A, { id: 'sidebar.plus-badge' }),
                                                }),
                                            }),
                                    ],
                                }),
                        ],
                    });
                });
        },
        23797: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => n });
            var r = a(59359),
                i = a(33871),
                s = a(16473);
            function n(e) {
                let { productQuality: t, entities: a, entity: n } = e,
                    o = !1;
                if ((a && (o = a.some((e) => (0, i.l)(e))), n && (o = (0, i.l)(n)), o)) return r.e.SMART_PREVIEW;
                switch (t) {
                    case s.e.HIGH_QUALITY:
                        return r.e.LOSSLESS;
                    case s.e.BALANCED:
                        return r.e.NQ;
                    case s.e.EFFICIENT:
                        return r.e.LQ;
                    case s.e.PREVIEW:
                        return r.e.PREVIEW;
                    default:
                        return r.e.NQ;
                }
            }
        },
        24052: (e) => {
            e.exports = {
                root: 'BlockPage_root__crGK_',
                container: 'BlockPage_container__my_l0',
                content: 'BlockPage_content__4nK4D',
                title: 'BlockPage_title__sAejV',
                button: 'BlockPage_button__KoFZX',
                image: 'BlockPage_image__C02Db',
            };
        },
        24609: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => s, m: () => i });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        26645: (e, t, a) => {
            'use strict';
            a.d(t, { d: () => i, w: () => s });
            var r = a(53548);
            let i = (0, r.createContext)({ config: [], isOnboardingOpened: null, setIsOnboardingOpened: () => {} }),
                s = () => (0, r.useContext)(i);
        },
        27294: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Various;
            }
        },
        27347: (e, t, a) => {
            'use strict';
            a.d(t, { BuySubscriptionParamsInitializer: () => c });
            var r = a(53548),
                i = a(4086),
                s = a(41928),
                n = a(15253),
                o = a(10325),
                l = a(43522),
                u = a(14912);
            let d = { TARGET: 'target', COMMUNICATION_ID: 'communication_id', CAMPAIGN_ID: 'campaign_id' },
                c = () => {
                    let e = (0, s.N)(),
                        t = (0, u.X)();
                    return (
                        (0, r.useLayoutEffect)(() => {
                            let a = e.get(i.vH),
                                r = (0, o.q)(d.TARGET),
                                s = (0, o.q)(d.COMMUNICATION_ID),
                                u = (0, o.q)(d.CAMPAIGN_ID);
                            if (!(r || s || u)) return;
                            a.set(n.c.BuySubscriptionParams, { target: r, communicationId: s, campaignId: u });
                            let c = (0, l.j)();
                            if (null === c) return;
                            (c.delete(d.TARGET), c.delete(d.COMMUNICATION_ID), c.delete(d.CAMPAIGN_ID));
                            let h = new URL(window.location.href);
                            ((h.search = c.toString()), t(h.toString()));
                        }, [e, t]),
                        null
                    );
                };
        },
        27594: (e, t, a) => {
            'use strict';
            a.d(t, { LayoutProvider: () => _, l: () => E });
            var r = a(88800),
                i = a(61013),
                s = a(84961),
                n = a(53548),
                o = a(50987),
                l = a(88542);
            let u = {
                Chrome: 105,
                ChromeMobile: 105,
                Edge: 105,
                Firefox: 104,
                MobileFirefox: 104,
                Opera: 90,
                OperaMobile: 80,
                Safari: 16,
                MobileSafari: 16,
                UCBrowser: 15,
                MSIE: 12,
                YandexBrowser: 23,
            };
            var d = a(65724),
                c = a(59304),
                h = a(19726),
                v = a.n(h);
            let y = (e) => {
                let { message: t, closeToast: a } = e;
                return (0, r.jsx)(c.$, { className: (0, d.$)(v().root, v().important), message: t, closeToast: a });
            };
            var p = a(32353),
                m = a(44230),
                f = a(29595),
                g = a(74965),
                b = a(72288);
            let E = (e) => {
                    {
                        (document.body.classList.remove('desktop'),
                            e.setLayout(window.innerWidth < p.P.Mobile ? p.u.Mobile : p.u.Desktop),
                            e.setIsLandscape(window.matchMedia('(orientation: landscape)').matches));
                        let t = window.screen.availHeight || window.innerHeight;
                        e.setIsMobileLandscapeHeight(t < 450);
                    }
                },
                _ = (0, s.PA)((e) => {
                    let { children: t } = e,
                        { formatMessage: a } = (0, o.A)(),
                        { notify: s } = (0, g.l)(),
                        { settings: d } = (0, b.g)(),
                        [c, h] = (0, l.d)(),
                        [v, p] = (0, l.d)(),
                        [_, S] = (0, l.d)(),
                        [A, P] = (0, l.d)(),
                        [k, I] = (0, l.d)(),
                        [C, T] = (0, l.d)(),
                        [R, x] = (0, l.d)(),
                        [D, w] = (0, l.d)(),
                        [O, N] = (0, l.d)();
                    d.layout;
                    let M = (0, n.useMemo)(
                        () =>
                            (0, i.A)(() => {
                                E(d);
                            }, 100),
                        [d],
                    );
                    ((0, n.useEffect)(() => {
                        (function (e) {
                            if (!(null == e ? void 0 : e.isBrowser) || !e.name || !e.version) return !1;
                            let t = u[e.name];
                            if (!t) return !1;
                            let a = parseFloat(e.version);
                            return !Number.isNaN(a) && a < t;
                        })(d.browserInfo) && s((0, r.jsx)(y, { message: a({ id: 'warning-messages.update-your-browser' }) }), { containerId: f.u.IMPORTANT, single: !0 });
                    }, [a, s, d.browserInfo]),
                        (0, n.useLayoutEffect)(() => {
                            E(d);
                        }, [d]),
                        (0, n.useEffect)(
                            () => (
                                window.addEventListener('resize', M),
                                () => {
                                    window.removeEventListener('resize', M);
                                }
                            ),
                            [M],
                        ));
                    let L = (0, n.useMemo)(
                        () => ({
                            defaultLayoutRef: c,
                            contentRef: v,
                            contentRootRef: _,
                            contentScrollRef: A,
                            sideBannerRef: C,
                            playlistStickyFiltersRef: R,
                            playlistStaticFiltersRef: D,
                            compositePlayerBarRef: k,
                            paywallRef: O,
                            setContentRef: p,
                            setDefaultLayoutRef: h,
                            setContentRootRef: S,
                            setContentScrollRef: P,
                            setSideBannerRef: T,
                            setPlaylistStickyFiltersRef: x,
                            setPlaylistStaticFiltersRef: w,
                            setCompositePlayerBarRef: I,
                            setPaywallRef: N,
                        }),
                        [c, v, _, A, C, R, D, k, O, h, p, S, P, T, x, w, I, N],
                    );
                    return (0, r.jsx)(m.M.Provider, { value: L, children: t });
                });
        },
        28166: (e, t, a) => {
            'use strict';
            a.d(t, { Lz: () => r, ov: () => i });
            let r = ''.concat('yandexmusic', ':'),
                i = ''.concat(r, '//');
        },
        29144: (e, t, a) => {
            'use strict';
            a.d(t, { UnauthorizedProbeInitializer: () => d });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956),
                u = a(74773);
            let d = (0, r.PA)(() => {
                let { experiments: e } = (0, o.g)(),
                    t = (0, n.N)().get(s.vg),
                    { loadingState: a } = e,
                    r = e.checkExperiment(l.z.WebNextUnauthorizedProbe, 'on'),
                    d = (0, i.useRef)(!0);
                return (
                    (0, i.useEffect)(() => {
                        d.current && a === u.G.RESOLVE && r && (t.count('sent', 'unauthorizedExperimentProbe'), (d.current = !1));
                    }, [r, a, t]),
                    null
                );
            });
        },
        31186: (e, t, a) => {
            'use strict';
            a.d(t, { MetrikaScript: () => d });
            var r = a(88800),
                i = a(55555),
                s = a(53548),
                n = a(4086),
                o = a(41928),
                l = a(4685),
                u = a(65523);
            let d = (e) => {
                let { nonce: t } = e,
                    a = (0, u.U)(),
                    d = (0, o.N)(),
                    c = d.get(n.vg),
                    { metrika: h } = d.get(n.V4),
                    v = (0, s.useCallback)(() => {
                        let { enabled: e, counterEnv: t, ...r } = h;
                        e && c.init({ ...r, id: (0, l.R)(t), logger: a });
                    }, [h, c, a]);
                return (null == h ? void 0 : h.enabled)
                    ? (0, r.jsx)(i.default, {
                          id: 'metrika-script',
                          src: 'https://mc.yandex.ru/metrika/tag.js',
                          nonce: null != t ? t : void 0,
                          strategy: 'lazyOnload',
                          onReady: v,
                      })
                    : null;
            };
        },
        32160: (e, t, a) => {
            'use strict';
            a.d(t, { BugReportInitializer: () => c });
            var r = a(88800),
                i = a(84961),
                s = a(55555),
                n = a(32445),
                o = a(4086),
                l = a(41928),
                u = a(72288),
                d = a(97956);
            a(3224);
            let c = (0, i.PA)((e) => {
                var t;
                let { nonce: a } = e,
                    { experiments: i } = (0, u.g)(),
                    c = (0, l.N)();
                if (!i.checkExperiment(d.z.WebNextShowReportBug, 'on')) return null;
                let { scriptUrl: h, staticHost: v, formUrl: y, modules: p } = c.get(o.V4).bugReport,
                    m = (null == (t = c.get(o.Zi).getStore()) ? void 0 : t.request_id) || (0, n.m)();
                return (0, r.jsx)(s.default, {
                    id: 'yndxbug',
                    src: h,
                    nonce: null != a ? a : void 0,
                    crossOrigin: 'anonymous',
                    async: !0,
                    ...{ modules: p, 'static-host': v, 'data-form-url': y },
                    'data-additional-query-string': m ? new URLSearchParams({ reqId: m }).toString() : void 0,
                });
            });
        },
        32445: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => r });
            let r = () => window.REQUEST_ID;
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
        33871: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => i });
            var r = a(44349);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.R.SmartPreview;
            }
        },
        34058: (e) => {
            e.exports = {
                root: 'SplashScreen_root__3jzFk',
                root_dark: 'SplashScreen_root_dark__0OcZj',
                root_light: 'SplashScreen_root_light__XAJTf',
                root_hidden: 'SplashScreen_root_hidden__BO7tp',
                'fade-out': 'SplashScreen_fade-out__uNMY4',
                video: 'SplashScreen_video__wFSy5',
            };
        },
        34252: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => i, z: () => s });
            var r = a(4182);
            let i = () => ({
                    KZ: { fromTLD: [r.r.RU], toTLD: r.r.KZ },
                    UZ: { fromTLD: [r.r.RU], toTLD: r.r.UZ },
                    KG: { fromTLD: [r.r.RU, r.r.COM, r.r.KZ, r.r.BY, r.r.UZ], toTLD: r.r.KG },
                }),
                s = (e, t) => {
                    if (t) return e;
                    let a = { ...e };
                    return (delete a.KG, a);
                };
        },
        34636: (e, t, a) => {
            'use strict';
            a.d(t, { OnboardingProvider: () => l });
            var r = a(88800),
                i = a(53548),
                s = a(15253),
                n = a(77356),
                o = a(26645);
            let l = (e) => {
                let { children: t } = e,
                    a = (0, i.useRef)(!1),
                    l = (0, i.useCallback)((e) => {
                        a.current = e;
                    }, []),
                    { current: u } = (0, i.useRef)([
                        { id: n.h.CONCERTS_TAB, storageKey: s.c.ConcertsTabOnboardingShowed, expires: 365, enabled: !0 },
                        { id: n.h.TRAILER_BUTTON, storageKey: s.c.TrailerButtonOnbordingShowed, expires: 365, enabled: !0 },
                        { id: n.h.ARTIST_DONATION_BUTTON, storageKey: s.c.ArtistDonationButtonOnbordingShowed, expires: 90, enabled: !0 },
                    ]),
                    d = (0, i.useMemo)(() => ({ config: u, isOnboardingOpened: a, setIsOnboardingOpened: l }), [u, l]);
                return (0, r.jsx)(o.d.Provider, { value: d, children: t });
            };
        },
        34948: (e) => {
            e.exports = { icon: 'NotificationDownloadError_icon__r2AWx', message: 'NotificationDownloadError_message__WwjsI' };
        },
        34961: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => m, s: () => f });
            var r = a(88800),
                i = a(84961),
                s = a(58390),
                n = a(53548),
                o = a(33580),
                l = a(39499),
                u = a(89108),
                d = a(70003),
                c = a(72288),
                h = a(16818);
            (0, i.eO)(!1);
            let v = (0, n.createContext)(null),
                y = (e) => {
                    let { children: t, store: a, storeKey: i } = e,
                        s = (0, n.useMemo)(() => ({ store: a, storeKey: i }), [a, i]);
                    return (0, r.jsx)(v.Provider, { value: s, children: t });
                },
                p = (e) => {
                    let { nonce: t, patchKey: a, patchesRef: i } = e;
                    return (
                        (0, s.useServerInsertedHTML)(() => {
                            let e = i.current;
                            return ((i.current = []), 0 === e.length)
                                ? null
                                : (0, r.jsx)('script', {
                                      'data-csp-hash': !0,
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(u.O, "'));\n    "))(a, e),
                                      },
                                      nonce: null != t ? t : void 0,
                                  });
                        }),
                        null
                    );
                },
                m = (e) => {
                    let { createStore: t, patchKey: a } = e,
                        i = () => {
                            var e, t;
                            let r = null != (t = null == (e = window.__PAGE_STATE_PATCHES__) ? void 0 : e[a]) ? t : [];
                            return (window.__PAGE_STATE_PATCHES__ && delete window.__PAGE_STATE_PATCHES__[a], r);
                        };
                    return {
                        pageStoreProvider: (e) => {
                            let { children: s, nonce: n } = e,
                                o = (0, h.Y)(),
                                l = (0, c.g)(),
                                { store: v, patchesRef: m } = (0, d.m)({
                                    createStore: () => t({ ...o, rootStore: l }),
                                    getPendingPatchBatches: i,
                                    patchesUpdatedEventName: u.O,
                                });
                            return (0, r.jsxs)(r.Fragment, {
                                children: [(0, r.jsx)(p, { nonce: n, patchKey: a, patchesRef: m }), (0, r.jsx)(y, { store: v, storeKey: a, children: s })],
                            });
                        },
                    };
                };
            function f(e) {
                let { throwOnAbsence: t = !0 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    a = (0, n.useContext)(v);
                if (!a || a.storeKey !== e) {
                    var r;
                    if (!t) return null;
                    throw new l.t('Page store context is missing or has unexpected key', {
                        code: 'E_CONTEXT_PAGE_STORE_NULL',
                        data: { actualStoreKey: null != (r = null == a ? void 0 : a.storeKey) ? r : 'null', expectedStoreKey: e },
                    });
                }
                return a.store;
            }
        },
        35723: (e, t, a) => {
            'use strict';
            a.d(t, { $n: () => o, DM: () => n, iy: () => s });
            var r = a(87928),
                i = a(91577);
            let s = [r.N.FLAC, r.N.AAC, r.N.HEAAC, r.N.MP3],
                n = [r.N.FLACMP4, r.N.AACMP4, r.N.HEAACMP4],
                o = { createSign: i.m };
        },
        37604: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => u });
            var r = a(53548),
                i = a(72288),
                s = a(10325),
                n = a(43522),
                o = a(14912);
            let l = { INVITE_ID: 'invite_id', UTM_MEDIUM: 'utm_medium' },
                u = () => {
                    let { user: e } = (0, i.g)(),
                        t = (0, o.X)(),
                        { inviteIdSearchParam: a, hasNecessarySearchParams: u } = (0, r.useMemo)(() => {
                            let e = (0, s.q)(l.INVITE_ID),
                                t = !!(e && 'copy_link' === (0, s.q)(l.UTM_MEDIUM));
                            return { inviteIdSearchParam: e, hasNecessarySearchParams: t };
                        }, []),
                        d = (0, r.useCallback)(() => {
                            let e = (0, n.j)();
                            if (null === e) return;
                            (e.delete(l.INVITE_ID), e.delete(l.UTM_MEDIUM));
                            let a = new URL(window.location.href);
                            ((a.search = e.toString()), t(a.toString()));
                        }, [t]);
                    return { inviteId: a, shouldShowFamilyInvite: !!(!e.hasPlus && u), clear: d };
                };
        },
        37670: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => s });
            var r = a(53548);
            a(30282);
            var i = a(58390);
            let s = (e) => {
                let t = (0, i.usePathname)(),
                    [a, s] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !a && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, a, t]));
            };
        },
        38172: (e, t, a) => {
            'use strict';
            a.d(t, { HistoryProvider: () => f });
            var r = a(88800),
                i = a(53548),
                s = a(58390),
                n = a(18755),
                o = a(4086),
                l = a(41928),
                u = a(9519),
                d = a(15253),
                c = a(33580);
            class h {
                isLocationNotEqual(e) {
                    return this.data.href !== e;
                }
                toString() {
                    return (0, c.Gr)(this.data);
                }
                constructor(e, t = null, a = null) {
                    ((0, u._)(this, 'data', void 0), (0, u._)(this, 'next', void 0), (0, u._)(this, 'prev', void 0), (this.data = e), (this.next = t), (this.prev = a));
                }
            }
            class v {
                replaceState(e) {
                    let t = new h(e, null, null);
                    (this.current && (t = new h(e, this.current.next, this.current.prev)), (this.current = t), this.updateSessionStorage());
                }
                pushState(e) {
                    let t = new h(e, null, null);
                    (this.current && this.current.isLocationNotEqual(e.href) && ((t = new h(e, null, this.current)), (this.current.next = t)),
                        (this.current = t),
                        this.updateSessionStorage());
                }
                get state() {
                    return this.current;
                }
                get canForward() {
                    var e;
                    return !!(null == (e = this.current) ? void 0 : e.next);
                }
                get canBack() {
                    var e;
                    return !!(null == (e = this.current) ? void 0 : e.prev);
                }
                forward() {
                    var e;
                    if (!this.canForward) return;
                    let t = null == (e = this.current) ? void 0 : e.next;
                    (t && (this.current = t), this.updateSessionStorage());
                }
                back() {
                    var e;
                    if (!this.canBack) return;
                    let t = null == (e = this.current) ? void 0 : e.prev;
                    (t && (this.current = t), this.updateSessionStorage());
                }
                updateSessionStorage() {
                    this.current && this.sessionStorage.set(d.c.SessionHistoryState, this.current.data);
                }
                restoreHistory() {
                    let e = this.sessionStorage.get(d.c.SessionHistoryState);
                    e && this.replaceState(e);
                }
                constructor(e) {
                    ((0, u._)(this, 'sessionStorage', void 0),
                        (0, u._)(this, 'current', void 0),
                        (this.sessionStorage = e),
                        (this.current = null),
                        this.restoreHistory());
                }
            }
            var y = a(46422),
                p = a(12533);
            let m = null,
                f = (e) => {
                    let { children: t } = e,
                        a = (0, l.N)(),
                        u = (0, s.useRouter)(),
                        d = (0, s.usePathname)(),
                        c = (0, s.useSearchParams)(),
                        [h, f] = (0, i.useState)(!1),
                        [g, b] = (0, i.useState)(!1),
                        [E, _] = (0, i.useState)(null),
                        S = (0, i.useRef)(0),
                        A = (0, i.useRef)(null),
                        P = (0, i.useMemo)(() => m || (m = new v(a.get(o.vH))), [a]),
                        k = (0, n.c)(() => {
                            P && (f(P.canBack), b(P.canForward), _(P.state));
                        }),
                        I = (0, n.c)((e) => {
                            P && (P.replaceState(e), u.replace(e.href));
                        }),
                        C = (0, n.c)((e) => {
                            P && (P.pushState(e), k());
                        }),
                        T = (0, n.c)(() => {
                            P && (P.back(), k(), u.back());
                        }),
                        R = (0, n.c)(() => {
                            P && (P.forward(), k(), u.forward());
                        });
                    (0, i.useEffect)(() => {
                        var e;
                        let t = [d, c.toString()].join('?');
                        (!(null == P ? void 0 : P.state) || (null == P || null == (e = P.state) ? void 0 : e.isLocationNotEqual(t))) && C({ href: t });
                    }, [P, d, c, C]);
                    {
                        let e = (0, p.C)(d, c);
                        e !== A.current && ((A.current = e), (S.current = S.current + 1));
                    }
                    return (0, r.jsx)(y.Q.Provider, {
                        value: { pushState: C, replaceState: I, canForward: g, canBack: h, back: T, forward: R, state: E, length: S.current },
                        children: t,
                    });
                };
        },
        38860: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => s });
            var r = a(53548),
                i = a(41168);
            let s = () => (0, r.useContext)(i.P);
        },
        39947: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => r });
            var r = (function (e) {
                return (
                    (e.KEY_P = 'KeyP'),
                    (e.KEY_F = 'KeyF'),
                    (e.KEY_D = 'KeyD'),
                    (e.KEY_L = 'KeyL'),
                    (e.KEY_J = 'KeyJ'),
                    (e.KEY_K = 'KeyK'),
                    (e.KEY_H = 'KeyH'),
                    (e.KEY_M = 'KeyM'),
                    (e.KEY_N = 'KeyN'),
                    (e.KEY_S = 'KeyS'),
                    (e.KEY_R = 'KeyR'),
                    (e.KEY_W = 'KeyW'),
                    (e.ESC = 'Escape'),
                    (e.SPACE = 'Space'),
                    (e.ARROW_LEFT = 'ArrowLeft'),
                    (e.ARROW_RIGHT = 'ArrowRight'),
                    (e.ARROW_UP = 'ArrowUp'),
                    (e.ARROW_DOWN = 'ArrowDown'),
                    (e.COMMA = 'Comma'),
                    (e.PERIOD = 'Period'),
                    (e.MINUS = 'Minus'),
                    (e.EQUAL = 'Equal'),
                    (e.DIGIT_0 = 'Digit0'),
                    e
                );
            })({});
        },
        40700: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Generative;
            }
        },
        41168: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => r });
            let r = (0, a(53548).createContext)(null);
        },
        41546: (e, t, a) => {
            'use strict';
            a.d(t, { DevPanel: () => ei });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(31006),
                o = a(3629),
                l = a(4086),
                u = a(41928),
                d = a(72288),
                c = a(15253),
                h = a(65726),
                v = a.n(h),
                y = a(72542),
                p = a(51611);
            let m = (0, s.lazy)(() =>
                    Promise.all([a.e(6272), a.e(5902), a.e(8267)])
                        .then(a.bind(a, 64346))
                        .then((e) => ({ default: e.GeoWidget })),
                ),
                f = (e) => {
                    let { isActive: t, onToggle: a } = e;
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Скрыть' : 'Показать', ' гео-подмену'],
                    });
                },
                g = (e) => {
                    let { onClose: t } = e,
                        { language: a } = (0, p.h)(),
                        i = (0, s.useRef)(null);
                    !(function (e) {
                        (0, s.useEffect)(() => {
                            let t,
                                a = () => {
                                    var r;
                                    let i = null == (r = e.current) ? void 0 : r.querySelector('button');
                                    if (!i) {
                                        t = requestAnimationFrame(a);
                                        return;
                                    }
                                    i.animate(
                                        [
                                            { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(255, 200, 0, 0.8)' },
                                            { transform: 'scale(1.2)', boxShadow: '0 0 0 15px rgba(255, 200, 0, 0)' },
                                            { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(255, 200, 0, 0)' },
                                        ],
                                        { duration: 1e3, iterations: 5, easing: 'ease-in-out' },
                                    );
                                };
                            return ((t = requestAnimationFrame(a)), () => cancelAnimationFrame(t));
                        }, [e]);
                    })(i);
                    let n = (0, s.useCallback)(() => {
                        window.location.reload();
                    }, []);
                    return (0, r.jsx)('div', {
                        ref: i,
                        children: (0, r.jsx)(s.Suspense, {
                            children: (0, r.jsx)(m, {
                                lang: 'ru' === a ? 'ru' : 'en',
                                environment: 'production',
                                brand: y.cy,
                                onHide: t,
                                onEnableReplacement: n,
                                onDisableReplacement: n,
                            }),
                        }),
                    });
                };
            var b = a(50987),
                E = a(19696),
                _ = a(85873),
                S = a(24792),
                A = a(97674),
                P = a(24767),
                k = a(65724),
                I = a(96706),
                C = a(88623),
                T = a(53647),
                R = a(70066),
                x = a.n(R);
            let D = (0, i.PA)((e) => {
                    let { experiment: t = { name: '', value: {} }, readOnly: a, deleteMode: i } = e,
                        { experiments: o } = (0, d.g)(),
                        h = (0, u.N)().get(l.oo),
                        v = (0, s.useRef)(null),
                        y = (0, s.useRef)(null),
                        p = o.overwrittenExperiments,
                        m = (0, s.useCallback)(
                            (e) => {
                                var t, a, r;
                                let i;
                                e.preventDefault();
                                let s = Object.fromEntries(new FormData(e.currentTarget));
                                if (!s.name || !s.group) return;
                                try {
                                    i = JSON.parse(String(s.value || '{}'));
                                } catch (e) {
                                    (null == (a = y.current) || a.setCustomValidity('Невалидный JSON в поле value'), null == (r = y.current) || r.reportValidity());
                                    return;
                                }
                                null == (t = v.current) || t.reset();
                                let n = (0, T.jU)({ name: String(s.name), group: String(s.group), value: i });
                                (h.set(c.c.OverwrittenExperiments, { ...(0, I.HO)(p), ...n }), o.updateOverwrittenExperiments(s.name, n[s.name]));
                            },
                            [h, p, o],
                        ),
                        f = (0, s.useCallback)(() => {
                            let e = { ...(0, I.HO)(p) };
                            (delete e[t.name], o.deleteOverwrittenExperiments(t.name), h.set(c.c.OverwrittenExperiments, { ...e }));
                        }, [p, t.name, o, h]),
                        g = (0, s.useCallback)(() => {
                            var e, t;
                            (null == (e = y.current) || e.setCustomValidity(''), null == (t = y.current) || t.reportValidity());
                        }, []);
                    return (0, r.jsxs)('form', {
                        className: x().overrideForm,
                        onSubmit: m,
                        ref: v,
                        children: [
                            (0, r.jsx)(C.t, {
                                containerClassName: x().overrideInput,
                                type: 'text',
                                name: 'name',
                                placeholder: 'Experiment name',
                                required: !0,
                                defaultValue: t.name,
                                readOnly: a,
                            }),
                            (0, r.jsx)(C.t, {
                                containerClassName: x().overrideInput,
                                type: 'text',
                                name: 'group',
                                placeholder: 'Experiment group',
                                required: !0,
                                defaultValue: t.value.group,
                            }),
                            (0, r.jsx)(C.t, {
                                ref: y,
                                containerClassName: x().overrideInput,
                                inputClassName: x().valueInput,
                                type: 'text',
                                name: 'value',
                                placeholder: 'Optional experiment value in JSON format',
                                defaultValue: JSON.stringify(t.value.value),
                                onInput: g,
                            }),
                            (0, r.jsx)(n.t, {
                                className: (0, k.$)({ [x().submitButton]: !i }),
                                size: 'xxs',
                                type: 'submit',
                                children: i ? 'Обновить эксперимент' : 'Переопределить эксперимент',
                            }),
                            i && (0, r.jsx)(n.t, { size: 'xxs', type: 'submit', onClick: f, children: 'Удалить эксперимент' }),
                        ],
                    });
                }),
                w = { className: x().closeModalButton },
                O = (0, i.PA)(() => {
                    let {
                            modals: { overwrittenExperimentsModal: e },
                            experiments: t,
                        } = (0, d.g)(),
                        { formatMessage: a } = (0, b.A)(),
                        i = (0, s.useCallback)(() => {
                            window.location.reload();
                        }, []),
                        o = Object.entries(t.overwrittenExperiments).map((e) => {
                            let [t, a] = e;
                            return { name: t, value: a };
                        });
                    return (0, r.jsxs)(_.a, {
                        className: x().root,
                        headerClassName: x().header,
                        contentClassName: x().content,
                        closeButtonProps: w,
                        title: 'Переопределение экспериментов',
                        header: (0, r.jsx)(
                            S.m,
                            {
                                offsetOptions: 4,
                                placement: 'left',
                                text: 'Перезагрузить страницу',
                                children: (0, r.jsx)(n.t, {
                                    className: x().reloadButton,
                                    size: 'xxs',
                                    radius: 'round',
                                    icon: (0, r.jsx)(E.t, { variant: 'reset', size: 'xxs' }),
                                    onClick: i,
                                }),
                            },
                            'reloadTooltip',
                        ),
                        open: e.isOpened,
                        onOpenChange: e.onOpenChange,
                        onClose: e.close,
                        size: 'fitContent',
                        placement: 'center',
                        labelClose: a({ id: 'interface-actions.close' }),
                        children: [
                            (0, r.jsx)(D, {}),
                            (0, r.jsx)(A.t, {
                                variant: 'h1',
                                size: 's',
                                weight: 'bold',
                                className: x().heading,
                                lineClamp: 2,
                                children: 'Список переопределенных экспериментов',
                            }),
                            (0, r.jsxs)('ul', {
                                className: x().experimentsList,
                                children: [
                                    o.map((e) =>
                                        (0, r.jsx)(
                                            'li',
                                            { className: x().overridedExperiment, children: (0, r.jsx)(D, { experiment: e, readOnly: !0, deleteMode: !0 }) },
                                            e.name,
                                        ),
                                    ),
                                    0 === o.length &&
                                        (0, r.jsx)('li', {
                                            className: x().overridedExperiment,
                                            children: (0, r.jsx)(P.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                children: 'Нет переопределенных экспериментов',
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    });
                });
            var N = a(27253),
                M = a(33580),
                L = a(65418),
                F = a.n(L);
            let q = { path: '/' },
                U = Symbol('invalid-json'),
                V = (e) => {
                    let { rule: t, index: a, readOnly: i, deleteMode: o, onChange: d, getRules: c } = e,
                        h = (0, u.N)().get(l.oo),
                        v = (0, s.useRef)(null),
                        y = (0, s.useRef)(null),
                        p = (0, s.useRef)(null),
                        m = (0, s.useRef)(null),
                        f = (0, s.useCallback)(
                            (e) => {
                                (h.set(N.L, JSON.stringify(e), q, !1), d(e));
                            },
                            [h, d],
                        ),
                        g = (0, s.useCallback)(
                            (e) => {
                                var t;
                                e.preventDefault();
                                let r = Object.fromEntries(new FormData(e.currentTarget)),
                                    i = String(r.url || '').trim();
                                if (!i) return;
                                let s = (e, t, a) => {
                                        let r = String(e || '').trim();
                                        if (r)
                                            try {
                                                return JSON.parse(r);
                                            } catch (e) {
                                                var i, s;
                                                return (
                                                    null == (i = t.current) || i.setCustomValidity('Невалидный JSON в поле '.concat(a)),
                                                    null == (s = t.current) || s.reportValidity(),
                                                    U
                                                );
                                            }
                                    },
                                    n = s(r.headers, y, 'headers'),
                                    l = s(r.matchers, p, 'matchers'),
                                    u = s(r.overrides, m, 'overrides');
                                if (n === U || l === U || u === U) return;
                                let d = String(r.mockUrl || '').trim(),
                                    h = String(r.method || '').trim(),
                                    g = String(r.status || '').trim(),
                                    b = String(r.delay || '').trim(),
                                    E = {
                                        url: i,
                                        ...(d ? { mockUrl: d } : {}),
                                        ...(h ? { method: h } : {}),
                                        ...(g ? { status: Number(g) } : {}),
                                        ...(b ? { delay: Number(b) } : {}),
                                        ...(n ? { headers: n } : {}),
                                        ...(l ? { matchers: l } : {}),
                                        ...(u ? { overrides: u } : {}),
                                    };
                                if (o && void 0 !== a) return void f(c().map((e, t) => (t === a ? E : e)));
                                (null == (t = v.current) || t.reset(), f([...c(), E]));
                            },
                            [f, c, o, a],
                        ),
                        b = (0, s.useCallback)(() => {
                            f(c().filter((e) => e !== t));
                        }, [f, c, t]),
                        E = (0, s.useCallback)(() => {
                            var e;
                            return null == (e = y.current) ? void 0 : e.setCustomValidity('');
                        }, []),
                        _ = (0, s.useCallback)(() => {
                            var e;
                            return null == (e = p.current) ? void 0 : e.setCustomValidity('');
                        }, []),
                        S = (0, s.useCallback)(() => {
                            var e;
                            return null == (e = m.current) ? void 0 : e.setCustomValidity('');
                        }, []);
                    return (0, r.jsxs)('form', {
                        className: F().overrideForm,
                        onSubmit: g,
                        ref: v,
                        children: [
                            (0, r.jsx)(C.t, {
                                containerClassName: F().overrideInput,
                                type: 'text',
                                name: 'url',
                                placeholder: 'URL (обязательно)',
                                required: !0,
                                defaultValue: null == t ? void 0 : t.url,
                                readOnly: i,
                            }),
                            (0, r.jsx)(C.t, {
                                containerClassName: F().overrideInput,
                                type: 'text',
                                name: 'mockUrl',
                                placeholder: 'Mock URL',
                                defaultValue: null == t ? void 0 : t.mockUrl,
                            }),
                            (0, r.jsxs)('details', {
                                className: F().advancedFields,
                                children: [
                                    (0, r.jsx)('summary', { className: F().advancedSummary, children: 'Дополнительные поля' }),
                                    (0, r.jsxs)('div', {
                                        className: F().shortFieldsRow,
                                        children: [
                                            (0, r.jsx)(C.t, {
                                                containerClassName: F().overrideInput,
                                                type: 'text',
                                                name: 'method',
                                                placeholder: 'Method (GET, POST, ...)',
                                                defaultValue: null == t ? void 0 : t.method,
                                            }),
                                            (0, r.jsx)(C.t, {
                                                containerClassName: F().overrideInput,
                                                type: 'number',
                                                name: 'status',
                                                placeholder: 'Status (200)',
                                                defaultValue: null == t ? void 0 : t.status,
                                            }),
                                            (0, r.jsx)(C.t, {
                                                containerClassName: F().overrideInput,
                                                type: 'number',
                                                name: 'delay',
                                                placeholder: 'Delay, ms (1000)',
                                                defaultValue: null == t ? void 0 : t.delay,
                                            }),
                                        ],
                                    }),
                                    (0, r.jsx)(C.t, {
                                        ref: y,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'headers',
                                        placeholder: 'Заголовки (например: {"X-Foo":"bar"})',
                                        defaultValue: (null == t ? void 0 : t.headers) ? (0, M.Gr)(t.headers) : void 0,
                                        onInput: E,
                                    }),
                                    (0, r.jsx)(C.t, {
                                        ref: p,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'matchers',
                                        placeholder: 'Матчеры (например: {"queryString":{"foo":"bar"}})',
                                        defaultValue: (null == t ? void 0 : t.matchers) ? (0, M.Gr)(t.matchers) : void 0,
                                        onInput: _,
                                    }),
                                    (0, r.jsx)(C.t, {
                                        ref: m,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'overrides',
                                        placeholder: 'Оверрайды (например: {"result":{"foo":"bar"}})',
                                        defaultValue: (null == t ? void 0 : t.overrides) ? (0, M.Gr)(t.overrides) : void 0,
                                        onInput: S,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(n.t, {
                                className: (0, k.$)({ [F().submitButton]: !o }),
                                size: 'xxs',
                                type: 'submit',
                                children: o ? 'Обновить мок' : 'Добавить мок',
                            }),
                            o && (0, r.jsx)(n.t, { size: 'xxs', type: 'button', onClick: b, children: 'Удалить мок' }),
                        ],
                    });
                },
                B = { className: F().closeModalButton },
                K = (e) => 'object' == typeof e && null !== e && 'url' in e && 'string' == typeof e.url,
                W = (0, i.PA)(() => {
                    let {
                            modals: { overwrittenMocksModal: e },
                        } = (0, d.g)(),
                        { formatMessage: t } = (0, b.A)(),
                        a = (0, u.N)().get(l.oo),
                        [i, o] = (0, s.useState)([]),
                        c = (0, s.useRef)(i);
                    ((c.current = i),
                        (0, s.useEffect)(() => {
                            e.isOpened &&
                                o(
                                    ((e) => {
                                        if (!e) return [];
                                        try {
                                            let t = JSON.parse(e);
                                            return Array.isArray(t) ? t.filter(K) : [];
                                        } catch (e) {
                                            return [];
                                        }
                                    })(a.get(N.L, !1)),
                                );
                        }, [e.isOpened, a]));
                    let h = (0, s.useCallback)(() => c.current, []),
                        v = (0, s.useCallback)(() => {
                            window.location.reload();
                        }, []);
                    return (0, r.jsxs)(_.a, {
                        className: F().root,
                        headerClassName: F().header,
                        contentClassName: F().content,
                        closeButtonProps: B,
                        title: 'Переопределение моков',
                        header: (0, r.jsx)(
                            S.m,
                            {
                                offsetOptions: 4,
                                placement: 'left',
                                text: 'Перезагрузить страницу',
                                children: (0, r.jsx)(n.t, {
                                    className: F().reloadButton,
                                    size: 'xxs',
                                    radius: 'round',
                                    icon: (0, r.jsx)(E.t, { variant: 'reset', size: 'xxs' }),
                                    onClick: v,
                                }),
                            },
                            'reloadTooltip',
                        ),
                        open: e.isOpened,
                        onOpenChange: e.onOpenChange,
                        onClose: e.close,
                        size: 'fitContent',
                        placement: 'center',
                        labelClose: t({ id: 'interface-actions.close' }),
                        children: [
                            (0, r.jsx)(V, { onChange: o, getRules: h }),
                            (0, r.jsx)(A.t, {
                                variant: 'h1',
                                size: 's',
                                weight: 'bold',
                                className: F().heading,
                                lineClamp: 2,
                                children: 'Список переопределенных моков',
                            }),
                            (0, r.jsxs)('ul', {
                                className: F().mocksList,
                                children: [
                                    i.map((e, t) =>
                                        (0, r.jsx)(
                                            'li',
                                            {
                                                className: F().mockRule,
                                                children: (0, r.jsx)(V, { rule: e, index: t, readOnly: !0, deleteMode: !0, onChange: o, getRules: h }),
                                            },
                                            ''.concat(e.url, '-').concat(t),
                                        ),
                                    ),
                                    0 === i.length &&
                                        (0, r.jsx)('li', {
                                            className: F().mockRule,
                                            children: (0, r.jsx)(P.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                children: 'Нет переопределенных моков',
                                            }),
                                        }),
                                ],
                            }),
                        ],
                    });
                });
            var G = a(56717),
                Y = a(44750),
                j = a.n(Y);
            let z = 'Интервал выгрузки технических метрик',
                Q = (0, i.PA)(() => {
                    let {
                            modals: { techMetricsExportIntervalModal: e },
                        } = (0, d.g)(),
                        t = (0, u.N)(),
                        a = t.get(l.oo),
                        { defaultExportIntervalSeconds: i } = t.get(l.V4).techMetrics,
                        { formatMessage: o } = (0, b.A)(),
                        h = (0, s.useId)(),
                        v = a.get(c.c.TechMetricsExportIntervalSeconds),
                        y = (0, G.F)(v) ? v : i,
                        p = (0, s.useCallback)(
                            (e) => {
                                e.preventDefault();
                                let t = Number(new FormData(e.currentTarget).get('interval'));
                                (0, G.F)(t) && (a.set(c.c.TechMetricsExportIntervalSeconds, t), window.location.reload());
                            },
                            [a],
                        ),
                        m = (0, s.useCallback)(() => {
                            (a.remove(c.c.TechMetricsExportIntervalSeconds), window.location.reload());
                        }, [a]);
                    return (0, r.jsx)(_.a, {
                        className: j().root,
                        headerClassName: j().header,
                        contentClassName: j().content,
                        title: z,
                        'aria-label': z,
                        open: e.isOpened,
                        onOpenChange: e.onOpenChange,
                        onClose: e.close,
                        size: 'fitContent',
                        placement: 'center',
                        labelClose: o({ id: 'interface-actions.close' }),
                        children: (0, r.jsxs)('form', {
                            className: j().form,
                            onSubmit: p,
                            children: [
                                (0, r.jsx)('label', { htmlFor: h, children: 'Интервал, с' }),
                                (0, r.jsx)(C.t, { id: h, name: 'interval', type: 'number', min: 1, max: G.Z, defaultValue: y, required: !0 }),
                                (0, r.jsx)(n.t, { size: 'xxs', type: 'submit', children: 'Сохранить и перезагрузить' }),
                                (0, r.jsxs)(n.t, { size: 'xxs', onClick: m, children: ['Сбросить до ', i, ' с'] }),
                            ],
                        }),
                    });
                }),
                H = () => {
                    let e = (0, u.N)().get(l.oo),
                        t = 'on' === e.get(c.c.AllowAnalyticsLogs),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.AllowAnalyticsLogs, t ? 'default' : 'on'), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логи евгена'],
                    });
                },
                X = () => {
                    let e = (0, u.N)().get(l.oo),
                        t = e.get(c.c.EnableCrossfadeDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableCrossfadeDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логирование кроссфейда'],
                    });
                },
                $ = () => {
                    let e = (0, u.N)().get(l.oo),
                        t = e.get(c.c.EnableBurstDebounceDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableBurstDebounceDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логирование burstDebounce'],
                    });
                },
                J = () => {
                    let e = (0, u.N)().get(l.oo),
                        t = e.get(c.c.EnableMetricsPluginDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableMetricsPluginDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' debug режим плагина метрик'],
                    });
                },
                Z = () => {
                    let e = (0, u.N)().get(l.oo),
                        t = e.get(c.c.EnableYnisonMetricsDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableYnisonMetricsDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' debug режим метрик юнисона'],
                    });
                },
                ee = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { overwrittenExperimentsModal: a },
                        } = (0, d.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.t, { size: 'xxs', className: v().block, variant: 'default', isBlock: !0, onClick: i, children: 'Переопределение экспериментов' });
                }),
                et = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { overwrittenMocksModal: a },
                        } = (0, d.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.t, { size: 'xxs', className: v().block, variant: 'default', isBlock: !0, onClick: i, children: 'Переопределение моков' });
                }),
                ea = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { techMetricsExportIntervalModal: a },
                        } = (0, d.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.t, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        'aria-haspopup': 'dialog',
                        onClick: i,
                        children: 'Интервал выгрузки метрик',
                    });
                }),
                er = (e) => {
                    let { togglePanel: t, isGeoWidgetShown: a, onToggleGeoWidget: i } = e;
                    return (0, r.jsxs)('div', {
                        className: v().panel,
                        children: [
                            (0, r.jsx)(H, {}),
                            (0, r.jsx)(X, {}),
                            (0, r.jsx)($, {}),
                            (0, r.jsx)(J, {}),
                            (0, r.jsx)(ea, { togglePanel: t }),
                            (0, r.jsx)(Z, {}),
                            (0, r.jsx)(ee, { togglePanel: t }),
                            (0, r.jsx)(et, { togglePanel: t }),
                            (0, r.jsx)(f, { isActive: a, onToggle: i }),
                        ],
                    });
                },
                ei = () => {
                    let e = (0, u.N)().get(l.P0).get(o.qV),
                        [t, a] = (0, s.useState)(!1),
                        [i, d] = (0, s.useState)(!1),
                        c = (0, s.useCallback)(() => a((e) => !e), []),
                        h = (0, s.useCallback)(() => {
                            d((e) => !e);
                        }, []),
                        y = (0, s.useCallback)(() => {
                            d(!1);
                        }, []);
                    return e
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsxs)('div', {
                                      className: v().root,
                                      children: [
                                          (0, r.jsx)(n.t, { size: 'xxs', onClick: c, children: 'dev' }),
                                          t && (0, r.jsx)(er, { togglePanel: c, isGeoWidgetShown: i, onToggleGeoWidget: h }),
                                      ],
                                  }),
                                  (0, r.jsx)(Q, {}),
                                  (0, r.jsx)(O, {}),
                                  (0, r.jsx)(W, {}),
                                  i && (0, r.jsx)(g, { onClose: y }),
                              ],
                          })
                        : null;
                };
        },
        43506: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i, v: () => s });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        43522: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => r });
            let r = () => new URL(window.location.href).searchParams;
        },
        43772: (e, t, a) => {
            'use strict';
            a.d(t, { PrefetchDataProvider: () => v });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(74773),
                u = a(27594);
            let d = async (e, t) =>
                    void 0 === t ? void (await e.getAbout()) : void 0 !== t.accountData ? void (await e.getAbout(t.accountData)) : void e.setAboutRejected(),
                c = async (e, t) =>
                    void 0 === t ? void (await e.getData()) : void 0 !== t.experimentsData ? void (await e.getData(t.experimentsData)) : void e.setRejected(),
                h = async (e) => {
                    let { userAccountData: t, userId: a, store: r, withPins: i = !0 } = e,
                        { user: s, experiments: n, pinsCollection: o, disclaimersDictionary: l } = r;
                    if ((await d(s, t), s.puid && a.setPassportUid(s.puid), await Promise.allSettled([c(n, t), l.getDisclaimers()]), s.isAuthorized)) {
                        let e = [s.getSettings(), r.library.getData()];
                        (i && e.push(o.getData()), await Promise.allSettled(e));
                    }
                },
                v = (0, r.PA)((e) => {
                    let { children: t, ...a } = e,
                        r = (0, o.g)(),
                        d = (0, n.N)().get(s.WA);
                    return (
                        (0, u.l)(r.settings),
                        r.user.puid && d.setPassportUid(r.user.puid),
                        r.user.account.loadingState === l.G.IDLE && (0, i.use)(h({ store: r, userId: d, ...a })),
                        t
                    );
                });
        },
        44181: (e, t, a) => {
            'use strict';
            a.d(t, { y: () => s });
            var r = a(9519),
                i = a(56928);
            class s {
                constructor({ data: e }) {
                    ((0, r._)(this, 'data', void 0),
                        (0, r._)(this, 'mediaElementErrorReloadCounter', 0),
                        (0, r._)(this, 'contentType', i.e.AUDIO),
                        (0, r._)(this, 'hidden', !1),
                        (0, r._)(this, 'playId', ''),
                        (this.data = e));
                }
            }
        },
        44230: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => i, g: () => s });
            var r = a(53548);
            let i = (0, r.createContext)({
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
                s = () => (0, r.useContext)(i);
        },
        44750: (e) => {
            e.exports = {
                root: 'TechMetricsExportIntervalModal_root__LY66Y',
                header: 'TechMetricsExportIntervalModal_header__ZzNs4',
                content: 'TechMetricsExportIntervalModal_content__jTZen',
                form: 'TechMetricsExportIntervalModal_form__lGE__',
            };
        },
        44881: (e, t, a) => {
            (Promise.resolve().then(a.bind(a, 95232)),
                Promise.resolve().then(a.bind(a, 37531)),
                Promise.resolve().then(a.bind(a, 68326)),
                Promise.resolve().then(a.t.bind(a, 22834, 23)),
                Promise.resolve().then(a.bind(a, 56)),
                Promise.resolve().then(a.bind(a, 8395)),
                Promise.resolve().then(a.bind(a, 60826)),
                Promise.resolve().then(a.bind(a, 17218)),
                Promise.resolve().then(a.bind(a, 32160)),
                Promise.resolve().then(a.bind(a, 27347)),
                Promise.resolve().then(a.bind(a, 68157)),
                Promise.resolve().then(a.bind(a, 57546)),
                Promise.resolve().then(a.bind(a, 46573)),
                Promise.resolve().then(a.bind(a, 51200)),
                Promise.resolve().then(a.bind(a, 89538)),
                Promise.resolve().then(a.bind(a, 62617)),
                Promise.resolve().then(a.t.bind(a, 57997, 23)),
                Promise.resolve().then(a.bind(a, 83311)),
                Promise.resolve().then(a.bind(a, 59724)),
                Promise.resolve().then(a.bind(a, 11673)),
                Promise.resolve().then(a.bind(a, 92403)),
                Promise.resolve().then(a.bind(a, 75746)),
                Promise.resolve().then(a.bind(a, 29144)),
                Promise.resolve().then(a.bind(a, 60333)),
                Promise.resolve().then(a.bind(a, 7161)),
                Promise.resolve().then(a.bind(a, 78570)),
                Promise.resolve().then(a.bind(a, 53938)),
                Promise.resolve().then(a.bind(a, 12742)),
                Promise.resolve().then(a.bind(a, 73596)),
                Promise.resolve().then(a.bind(a, 70047)),
                Promise.resolve().then(a.bind(a, 31850)),
                Promise.resolve().then(a.bind(a, 38172)),
                Promise.resolve().then(a.bind(a, 27594)),
                Promise.resolve().then(a.bind(a, 19649)),
                Promise.resolve().then(a.bind(a, 43772)),
                Promise.resolve().then(a.bind(a, 59399)),
                Promise.resolve().then(a.bind(a, 92632)),
                Promise.resolve().then(a.bind(a, 99295)),
                Promise.resolve().then(a.bind(a, 87561)),
                Promise.resolve().then(a.bind(a, 50931)),
                Promise.resolve().then(a.bind(a, 22110)),
                Promise.resolve().then(a.bind(a, 77116)),
                Promise.resolve().then(a.bind(a, 34227)),
                Promise.resolve().then(a.bind(a, 74559)),
                Promise.resolve().then(a.bind(a, 81710)),
                Promise.resolve().then(a.bind(a, 34636)),
                Promise.resolve().then(a.bind(a, 41546)),
                Promise.resolve().then(a.bind(a, 91614)),
                Promise.resolve().then(a.bind(a, 19129)),
                Promise.resolve().then(a.bind(a, 31186)),
                Promise.resolve().then(a.bind(a, 97854)),
                Promise.resolve().then(a.bind(a, 14847)));
        },
        46079: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => r });
            let r = (0, a(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        46422: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => i, W: () => s });
            var r = a(53548);
            let i = (0, r.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function s() {
                return (0, r.useContext)(i);
            }
        },
        46573: (e, t, a) => {
            'use strict';
            a.d(t, { DeeplinkInitializer: () => y });
            var r = a(84961),
                i = a(53548),
                s = a(58390),
                n = a(25005),
                o = a(98427),
                l = a(47964),
                u = a(72288),
                d = a(68986),
                c = a(34303),
                h = a(14912);
            let v = [c.K.DEEPLINK, c.K.SEEDS, c.K.STATION_ID, c.K.OPEN_PLAYER, c.K.SCREEN],
                y = (0, r.PA)(
                    () => (
                        (() => {
                            let { fullscreenPlayer: e, sonataState: t, user: a, location: r, freeAccess: y } = (0, u.g)(),
                                p = (0, s.useSearchParams)(),
                                m = (0, h.X)(),
                                f = p.get(c.K.SEEDS),
                                g = p.get(c.K.STATION_ID),
                                { state: b, toggleTrue: E } = (0, n.e)(!1),
                                _ = (0, i.useMemo)(() => {
                                    let e = f ? f.split(',') : [];
                                    return (g && e.unshift(g), e);
                                }, [f, g]),
                                { togglePlay: S } = (0, l.B)({ seeds: _, pageIdForFrom: o.b.RADIO, blockIdForFrom: _.join('_') });
                            ((0, i.useEffect)(() => {
                                if (b) {
                                    let e = new URL(window.location.href);
                                    (v.forEach((t) => e.searchParams.delete(t)), m(e.toString()), r.setHref(window.location.href));
                                }
                            }, [r, m, b, r.href]),
                                (0, i.useEffect)(() => {
                                    if (p.get(c.K.DEEPLINK) === d.v.PLAY_VIBE) {
                                        if (!a.isAuthorized || y.isFreeWebUser) return void E();
                                        (t.setShouldApplyYnisonState(!1), S(), 'true' === p.get(c.K.OPEN_PLAYER) && e.open(), E());
                                    }
                                    return () => {
                                        t.setShouldApplyYnisonState(!0);
                                    };
                                }, [y.isFreeWebUser, e, p, E, t, S, a.isAuthorized]));
                        })(),
                        null
                    ),
                );
        },
        47436: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => u });
            var r = a(88800),
                i = a(65724),
                s = a(74402);
            let n = { src: '/_next/static/media/avatar.e9a40453.png' };
            var o = a(91276),
                l = a.n(o);
            let u = (e) => {
                let { className: t, hasPlus: a, avatarSrc: o = n.src, ...u } = e;
                return (0, r.jsx)('div', {
                    className: (0, i.$)(l().root, { [l().root_withPlus]: a }, t),
                    ...u,
                    children: (0, r.jsx)(s._, { src: o, fit: 'cover', className: l().avatar }),
                });
            };
        },
        47720: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => i });
            var r = a(30282);
            let i = () => {
                if (void 0 === window.musicDesktop || !r.NN) return;
                let e = Object.entries(window.musicDesktop.runtime.deviceInfo);
                if (0 !== e.length)
                    return e
                        .map((e) => {
                            let [t, a] = e;
                            return ''.concat(t, '=').concat(String(a));
                        })
                        .join('; ');
            };
        },
        47964: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => E });
            var r = a(88800),
                i = a(53548),
                s = a(50987),
                n = a(188),
                o = a(18593),
                l = a(80989),
                u = a(18755),
                d = a(27277),
                c = a(66943),
                h = a(84384),
                v = a(29595),
                y = a(74965),
                p = a(72288),
                m = a(90420);
            let f = 'radio';
            var g = a(8962),
                b = a(9630);
            let E = (e) => {
                var t, a;
                let { seeds: E = [m.M1], pageIdForFrom: _, blockIdForFrom: S, onPlayInterrupted: A, onContextPlayback: P, parentContextId: k } = e,
                    { from: I } = (0, h.f)(
                        ((e, t) =>
                            !t || (null == e ? void 0 : e.includes(f)) || t.includes(f)
                                ? { pageId: e, blockId: t }
                                : { pageId: e, blockId: ''.concat(t, '-').concat(f) })(_, S),
                    ),
                    { formatMessage: C } = (0, s.A)(),
                    T = (0, b.e)(),
                    { notify: R } = (0, y.l)(),
                    { sonataState: x, vibe: D, fullscreenPlayer: w, user: O, freeAccess: N } = (0, p.g)(),
                    [M, L] = (0, i.useState)(null),
                    F = (0, u.c)(() => (w.isOpened ? v.u.FULLSCREEN_ERROR : v.u.ERROR));
                ((0, i.useEffect)(() => {
                    let e =
                        null == T
                            ? void 0
                            : T.state.currentContext.onChange(() => {
                                  (0, n.i)(T.state.currentContext.value) ? L(T.state.currentContext.value) : L(null);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [T]),
                    (0, i.useEffect)(() => {
                        let e =
                            null == M
                                ? void 0
                                : M.observableActiveSession.onChange(() => {
                                      var e, t;
                                      (null == M || null == (e = M.observableActiveSession.value) ? void 0 : e.wave) &&
                                          D.setVibe(null == M || null == (t = M.observableActiveSession.value) ? void 0 : t.wave);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [M, D]));
                let q = (0, u.c)(async (e) => {
                        try {
                            let t = [...e];
                            await (null == T
                                ? void 0
                                : T.playContext({
                                      contextData: {
                                          type: o.K.Vibe,
                                          meta: { id: (0, l.f)(t) },
                                          seeds: t,
                                          from: I,
                                          includeTracksInResponse: !0,
                                          interactive: !0,
                                          parentContextId: k,
                                      },
                                      loadContextMeta: !0,
                                  }));
                        } catch (e) {
                            R((0, r.jsx)(c.h, { error: C({ id: 'vibe-errors.start-vibe' }) }), { containerId: F() });
                        }
                    }),
                    U = (0, u.c)(async (e) => {
                        if (T && M)
                            try {
                                await M.setSettings({ seeds: [...e], queueState: T.state.queueState, interactive: !0, from: I });
                            } catch (e) {
                                R((0, r.jsx)(c.h, { error: C({ id: 'vibe-errors.apply-vibe-setting' }) }), { containerId: F() });
                            }
                    }),
                    V = (0, u.c)(async (e) => {
                        if (T)
                            try {
                                await T.restartContext({ playAfterRestart: e });
                            } catch (e) {
                                R((0, r.jsx)(c.h, { error: C({ id: 'error-messages.something-went-wrong' }) }), { containerId: F() });
                            }
                    }),
                    B = !!M,
                    K = B && (0, g._)(null != (a = null == (t = D.meta) ? void 0 : t.seeds) ? a : [], E),
                    W = K && x.status === d.MT.PLAYING,
                    G = K && x.status === d.MT.PAUSED;
                (0, i.useEffect)(() => {
                    W && D.setIsApplying(!1);
                }, [W, D]);
                let Y = (0, u.c)(async () => {
                        if (!W && (N.isFreeWebUser || !O.isAuthorized)) {
                            null == A || A();
                            return;
                        }
                        D.setIsApplying(!0);
                        let e = q(E);
                        (K || null == P || P(e), await e, D.setIsApplying(!1));
                    }),
                    j = (0, u.c)(async (e, t) => {
                        var a;
                        D.setIsApplying(!0);
                        let r = [];
                        if (D.meta && Array.isArray(null == (a = D.meta) ? void 0 : a.seeds))
                            if (D.meta.seeds.includes(e)) r = D.meta.seeds.filter((t) => t !== e);
                            else if (t) r = [e, ...D.meta.seeds.filter((e) => e.includes('setting'))];
                            else {
                                let t = e.split(':')[0];
                                r = t
                                    ? ['settingDiversity', 'settingMoodEnergy', 'settingLanguage'].includes(t)
                                        ? [...D.meta.seeds.filter((e) => !e.startsWith(''.concat(t, ':'))), e]
                                        : [...D.meta.seeds, e]
                                    : [...D.meta.seeds];
                            }
                        else r = [e];
                        (M ? (await U(r), await V(!0)) : await q(r), D.setIsApplying(!1));
                    });
                return {
                    isVibeContext: B,
                    isPlaying: W,
                    isPaused: G,
                    isCurrent: K,
                    togglePlay: Y,
                    resetContext: (0, u.c)(async function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [m.M1];
                        (D.setIsApplying(!0), M ? (await U(e), await V(!0)) : await q(e), D.setIsApplying(!1));
                    }),
                    applySetting: j,
                    // for PulseSync: BEGIN play native wave seeds through the authorized playback flow
                    playSeeds: (0, u.c)(async (e) => {
                        let t = Array.isArray(e) && e.length > 0 ? e : E;
                        if (N.isFreeWebUser || !O.isAuthorized) {
                            null == A || A();
                            return;
                        }
                        (D.setIsApplying(!0), M ? (await U(t), await V(!0)) : await q(t), D.setIsApplying(!1));
                    }),
                    // for PulseSync: END play native wave seeds through the authorized playback flow
                };
            };
        },
        49397: (e) => {
            e.exports = { root: 'BaseNotificationError_root__FfGUZ', message: 'BaseNotificationError_message___W_xy' };
        },
        49602: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Artist;
            }
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        50747: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => i });
            var r = a(44349);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.R.VibeTrack;
            }
        },
        51318: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            var r = (function (e) {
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
        51814: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { f: () => r }),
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
                })(r || (r = {})));
        },
        53892: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => r });
            let r = {
                MIXES: 'pages/mixes',
                TAG: 'pages/tag',
                GENRES: 'pages/genres',
                PROMOLANDING: 'pages/promolanding',
                MUSIC_HISTORY: 'pages/music-history',
                POST: 'pages/post',
                PLAYLIST_PERSONAL: 'pages/playlist-personal',
                MY_MUSIC: 'pages/my-music',
                FAVORITE_TRACKS: 'pages/favorite-tracks',
                COLLECTION_VIBES: 'pages/collection-vibes',
                CONCERTS_DETAILS: 'pages/concerts-details',
                LANDING_PROMO_PREVIEW: 'pages/landing-promo-preview',
                LABEL: 'pages/label',
                GENRE: 'pages/genre',
                CHART: 'pages/chart',
            };
        },
        53938: (e, t, a) => {
            'use strict';
            a.d(t, { AdvertProvider: () => I });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(27277),
                o = a(66197),
                l = a(9519),
                u = a(33580),
                d = a(39499),
                c = a(20585),
                h = a(82141),
                v = a(70726);
            class y {
                setDefaultState() {
                    ((this.isAdvertPlaying.value = !1), (this.afterTrackResponse = null), (this.advertData = null));
                }
                setAudioAdvertState(e, t) {
                    ((this.advertData = { type: v.I.AUDIO, data: t }), (this.isAdvertPlaying.value = !0), (this.afterTrackResponse = e));
                }
                setVideoAdvert(e, t) {
                    ((this.advertData = { type: v.I.VIDEO, data: t }), (this.isAdvertPlaying.value = !0), (this.afterTrackResponse = e));
                }
                setClickThrough(e) {
                    e && (this.clickThrough = e);
                }
                constructor() {
                    ((0, l._)(this, 'isAdvertPlaying', new h.cJ(!1)),
                        (0, l._)(this, 'afterTrackResponse', null),
                        (0, l._)(this, 'advertData', null),
                        (0, l._)(this, 'clickThrough', void 0));
                }
            }
            class p {
                async loadEntities() {
                    return Promise.resolve([]);
                }
            }
            class m {
                async getContextEntitiesData() {
                    return Promise.resolve([]);
                }
                async loadContextMeta() {
                    return Promise.resolve({ id: '' });
                }
                get isCurrentContext() {
                    return this.isCurrent;
                }
                set isCurrentContext(e) {
                    this.isCurrent = e;
                }
                constructor({ data: e }) {
                    ((0, l._)(this, 'data', void 0), (0, l._)(this, 'isCurrent', !1), (this.data = e));
                }
            }
            var f = a(44181),
                g = a(45330);
            class b {
                get isCrossfadeEnabled() {
                    return !1;
                }
                get canBePlayedOnlyWithCrossing() {
                    return !1;
                }
                canBePlayed() {
                    return !0;
                }
                canBeCrossedWith() {
                    return !1;
                }
                getCrossParams() {
                    return null;
                }
                getFadeMode() {
                    return g.O.NONE;
                }
                constructor(e, t) {
                    ((0, l._)(this, 'context', void 0),
                        (0, l._)(this, 'entity', void 0),
                        (0, l._)(this, 'lastChangeMethod', null),
                        (this.context = e),
                        (this.entity = t));
                }
            }
            class E {
                createContext(e) {
                    return new m(e);
                }
                createEntity(e) {
                    return new f.y(e);
                }
                createContextEntityPair(e, t) {
                    return new b(e, t);
                }
            }
            class _ {
                setVideoContentUrl(e) {
                    this.videoContentUrl = e;
                }
                setVideoContentDuration(e) {
                    this.videoContentDuration = e;
                }
                createAudioAdvertPlayback(e) {
                    let { playbackController: t, mediaPlayerParams: a } = e;
                    (t.createPlayback(c.V.ADVERT, {
                        mediaPlayerParams: a,
                        factory: this.factory,
                        isBlocking: !0,
                        entityProvider: new p(),
                        playbackConfig: { mediaElementErrorReloadCount: 1, windowSize: 1, setupQueueWindowSize: 1 },
                    }),
                        (this.audioAdvertPlayback = t.getPlayback(c.V.ADVERT)),
                        this.audioAdvertPlayback.state.playerState.event.onChange((e) => {
                            if ((this.audioAdvertResolve && (e === n.Iu.END || e === n.Iu.MEDIA_ELEMENT_ERROR) && this.audioAdvertResolve(), e === n.Iu.END)) {
                                var t;
                                null == (t = this.advertFeedbackCallback) || t.call(this);
                            }
                        }));
                }
                init(e) {
                    let t = document.createElement('script');
                    ((t.src = 'https://yandex.'.concat(e, '/ads/system/adsdk.js')),
                        document.head.appendChild(t),
                        t.addEventListener('load', () => {
                            let e = window.ya;
                            (e.videoAd.loadModule('YaMusicAPI').then((e) => {
                                this.adsdkAudioModule = e;
                            }),
                                e.videoAd.loadModule('AdLoader').then((e) => {
                                    this.adsdkVideoModule = e;
                                }));
                        }),
                        this.state.setDefaultState());
                }
                async playAdvert(e) {
                    let { afterTrackResponse: t, advertType: a } = e;
                    return new Promise((e) => {
                        switch (a || (document.hidden ? v.I.AUDIO : v.I.VIDEO)) {
                            case v.I.AUDIO:
                                this.playAudioAdvert(t)
                                    .catch((e) => this.logAdvertError(e, v.I.AUDIO))
                                    .finally(() => {
                                        e();
                                    });
                                break;
                            case v.I.VIDEO:
                                this.playVideoAdvert(t)
                                    .catch((e) => this.logAdvertError(e, v.I.VIDEO))
                                    .finally(() => {
                                        e();
                                    });
                        }
                    });
                }
                logAdvertError(e, t) {
                    let a,
                        { code: r, message: i } = (0, u.u4)(e) ? e : { message: e };
                    this.logger.warn(
                        (((a = e instanceof d.t ? e : new d.t('Error in '.concat(t, ' advert'), { code: 'E_ADVERT', cause: e })).name = '[Advert] '.concat(a.name)), a),
                        { code: 'string' == typeof r || 'number' == typeof r ? r : void 0, message: 'string' == typeof i ? i : void 0 },
                    );
                }
                async getAudioAdvert(e) {
                    let { partnerId: t, category: a } = e;
                    return new Promise((e, r) => {
                        this.adsdkAudioModule
                            ? this.adsdkAudioModule
                                  .loadAd({ partnerId: t, category: a })
                                  .then((t) => {
                                      e(t);
                                  })
                                  .catch((t) => {
                                      if ((0, u.u4)(t) && 'NO_AD_SECTION' === t.code) return void e(null);
                                      r(t);
                                  })
                            : r(new d.t('Adsdk script was not inited', { code: 'NO_ADSDK' }));
                    });
                }
                async getVideoAdvertPlayback(e) {
                    let { partnerId: t, category: a, video: r, slot: i, targetRef: s } = e;
                    return new Promise((e, n) => {
                        if (this.adsdkVideoModule) {
                            let o = this.videoContentUrl ? s + this.videoContentUrl : null;
                            this.adsdkVideoModule.AdLoader.create({
                                partnerId: t,
                                category: a,
                                targetRef: s,
                                videoContentUrl: o,
                                videoContentDuration: this.videoContentDuration || 0,
                            })
                                .then((t) => {
                                    t.loadAd()
                                        .then((t) => {
                                            let a = t.createPlaybackController(r, i);
                                            ((this.videoAdvertPlaybackController = a), e(a));
                                        })
                                        .catch((t) => {
                                            if ((0, u.u4)(t) && 'NO_AD_SECTION' === t.code) return void e(null);
                                            n(t);
                                        });
                                })
                                .catch(n);
                        } else n(new d.t('Adsdk script was not inited', { code: 'NO_ADSDK' }));
                    });
                }
                async playVideoAdvert(e) {
                    return new Promise((t, a) => {
                        let r = document.getElementById(this.videoElementId),
                            i = document.getElementById(this.videoSlotId);
                        r && i
                            ? this.getVideoAdvertPlayback({
                                  partnerId: Number(e.ad.adsParams.videoPartnerId),
                                  category: Number(e.ad.adsParams.categoryId),
                                  targetRef: e.ad.adsParams.targetRef,
                                  video: r,
                                  slot: i,
                              })
                                  .then((a) => {
                                      a
                                          ? (a.subscribe('AdStopped', () => {
                                                var e;
                                                (this.state.setDefaultState(),
                                                    (this.videoAdvertPlaybackController = null),
                                                    null == (e = this.advertFeedbackCallback) || e.call(this),
                                                    t());
                                            }),
                                            a.subscribe('AdStarted', () => {
                                                let t = a.getCurrentViewerAssets(),
                                                    r = { clickThroughUrl: null == t ? void 0 : t.targetUrl, adTitle: null == t ? void 0 : t.title };
                                                (this.state.setVideoAdvert(e, r), this.state.setClickThrough(null == t ? void 0 : t.clickThrough));
                                            }),
                                            a.playAd())
                                          : t();
                                  })
                                  .catch(a)
                            : a(new d.t('Slot or video element for video advert was not found', { code: 'NO_SLOT_OR_VIDEO_ELEMENT' }));
                    });
                }
                async playAudioAdvert(e) {
                    return new Promise((t, a) => {
                        ((this.audioAdvertResolve = t),
                            this.getAudioAdvert({ partnerId: Number(e.ad.adsParams.partnerId), category: Number(e.ad.adsParams.categoryId) })
                                .then((r) => {
                                    if (r) {
                                        let t = this.factory.createContext({ data: { type: 'audio-advert-context', meta: { id: '' } } }),
                                            i = { type: 'audio-advert-entity', meta: { id: '', ...r } };
                                        this.audioAdvertPlayback
                                            .playContext({ context: t, entitiesData: [i] })
                                            .then(() => {
                                                this.state.setAudioAdvertState(e, r);
                                            })
                                            .catch(a);
                                    } else t();
                                })
                                .catch(a));
                    });
                }
                pauseVideoAdvert() {
                    var e;
                    null == (e = this.videoAdvertPlaybackController) || e.pauseAd();
                }
                resumeVideoAdvert() {
                    var e;
                    null == (e = this.videoAdvertPlaybackController) || e.resumeAd();
                }
                setAdvertFeedbackCallback(e) {
                    this.advertFeedbackCallback = e;
                }
                constructor(e) {
                    ((0, l._)(this, 'adsdkAudioModule', null),
                        (0, l._)(this, 'adsdkVideoModule', null),
                        (0, l._)(this, 'videoSlotId', void 0),
                        (0, l._)(this, 'videoElementId', void 0),
                        (0, l._)(this, 'logger', void 0),
                        (0, l._)(this, 'factory', new E()),
                        (0, l._)(this, 'audioAdvertPlayback', void 0),
                        (0, l._)(this, 'audioAdvertResolve', null),
                        (0, l._)(this, 'state', new y()),
                        (0, l._)(this, 'videoAdvertPlaybackController', null),
                        (0, l._)(this, 'advertFeedbackCallback', null),
                        (0, l._)(this, 'videoContentUrl', null),
                        (0, l._)(this, 'videoContentDuration', null));
                    let { videoSlotId: t, videoElementId: a, logger: r } = e;
                    ((this.videoElementId = a), (this.videoSlotId = t), (this.logger = r));
                }
            }
            var S = a(91467),
                A = a(65523),
                P = a(72288);
            let k = null,
                I = (0, i.PA)((e) => {
                    var t, a;
                    let { children: i } = e,
                        { advert: l, user: u, location: d, sonataState: c } = (0, P.g)(),
                        h = (0, A.U)();
                    return (!k &&
                        u.isAuthorized &&
                        ((k = new _({ logger: h, videoSlotId: o.s.SLOT, videoElementId: o.s.VIDEO })).setVideoContentUrl(
                            (null == (a = c.entityMeta) ? void 0 : a.url) || null,
                        ),
                        k.setVideoContentDuration(c.duration)),
                    (0, s.useEffect)(() => {
                        null == k || k.init(d.tld);
                    }, [d.tld]),
                    (0, s.useEffect)(() => {
                        var e;
                        (null == k || k.setVideoContentUrl((null == (e = c.entityMeta) ? void 0 : e.url) || null), null == k || k.setVideoContentDuration(c.duration));
                    }, [null == (t = c.entityMeta) ? void 0 : t.url, c.duration]),
                    (0, s.useEffect)(() => {
                        if (!u.isAuthorized) return;
                        let e =
                            null == k
                                ? void 0
                                : k.state.isAdvertPlaying.onChange((e) => {
                                      if ((l.setAdvertShown(e), e)) {
                                          var t, a;
                                          (l.setType((null == k || null == (t = k.state.advertData) ? void 0 : t.type) || null),
                                              l.setData((null == k || null == (a = k.state.advertData) ? void 0 : a.data) || null));
                                      } else l.reset();
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [l, u.isAuthorized]),
                    (0, s.useEffect)(() => {
                        let e;
                        if (l.isAdvertPlaybackCreated) {
                            var t;
                            e =
                                null == k || null == (t = k.audioAdvertPlayback)
                                    ? void 0
                                    : t.state.playerState.event.onChange((e) => {
                                          if (l.isAdvertShown) {
                                              if ((e === n.Iu.END && (l.setAdvertShown(!1), null == k || k.state.setDefaultState()), e === n.Iu.PLAYING))
                                                  return void l.setAdvertPlaying(!0);
                                              if (e === n.Iu.END || e === n.Iu.PAUSED) return void l.setAdvertPlaying(!1);
                                          }
                                      });
                        }
                        return () => {
                            null == e || e();
                        };
                    }, [l, l.isAdvertPlaybackCreated]),
                    (0, s.useEffect)(() => {
                        l.isAdvertShown && k && void 0 !== c.volume && k.audioAdvertPlayback.setExponentVolume(c.volume || 0);
                    }, [l.isAdvertShown, c.volume]),
                    (0, s.useEffect)(
                        () => () => {
                            l.reset();
                        },
                        [l],
                    ),
                    u.isAuthorized)
                        ? (0, r.jsx)(S.p.Provider, { value: k, children: i })
                        : i;
                });
        },
        56928: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { e: () => r }),
                (function (e) {
                    ((e.AUDIO = 'audio'), (e.DOWNLOADED_AUDIO = 'downloadedAudio'), (e.HLS = 'hls'), (e.CLIP = 'clip'));
                })(r || (r = {})));
        },
        57546: (e, t, a) => {
            'use strict';
            a.d(t, { CrackdownInitializer: () => d });
            var r = a(84961),
                i = a(72288),
                s = a(97956),
                n = a(53548),
                o = a(18755),
                l = a(27277),
                u = a(9630);
            let d = (0, r.PA)(() => {
                var e;
                let {
                    user: t,
                    modals: { crackdownModal: a },
                    settings: { isMobile: r },
                    experiments: d,
                    sonataState: c,
                    desktopPaywall: h,
                    freeAccess: v,
                } = (0, i.g)();
                ((e) => {
                    let { isEnabled: t, intervalMs: a, modal: r, playbackId: i, sonataState: s, isPaywallOpen: d } = e,
                        c = (0, n.useRef)(new Date()),
                        h = (0, u.e)(),
                        v = (0, o.c)(() => {
                            c.current = new Date();
                        }),
                        y = (0, o.c)(() => {
                            c.current.getTime() < Date.now() - (null != a ? a : 18e5) && !d && (r.open(), v());
                        });
                    ((0, n.useEffect)(() => {
                        if (!t) return;
                        let e =
                            null == h
                                ? void 0
                                : h.getState(i).playerState.status.onChange((e) => {
                                      e === l.MT.ENDED && y();
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [t, h, y, i]),
                        (0, n.useEffect)(() => {
                            t && r.isOpened && (null == h || h.pause(i));
                        }, [t, r.isOpened, h, s.status, i]),
                        (0, n.useEffect)(() => {
                            if (!t) return;
                            let e = new AbortController();
                            return (
                                window.addEventListener('mousemove', v, { signal: e.signal }),
                                window.addEventListener('keydown', v, { signal: e.signal }),
                                window.addEventListener('touchstart', v, { signal: e.signal }),
                                () => {
                                    e.abort();
                                }
                            );
                        }, [t, v]));
                })({
                    isEnabled: t.isAuthorized && v.isFreeWebUser && !r,
                    intervalMs: ((e) => {
                        if ('number' == typeof e && !Number.isNaN(e)) return e;
                        if ('string' == typeof e) {
                            let t = Number.parseInt(e, 10);
                            if (!Number.isNaN(t)) return t;
                        }
                    })(null == (e = d.getExperiment(s.z.WebNextCrackdownInterval)) ? void 0 : e.value.interval),
                    modal: a,
                    sonataState: c,
                    isPaywallOpen: h.isPaywallOpen,
                });
            });
        },
        58977: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            let r = 'offline';
        },
        59399: (e, t, a) => {
            'use strict';
            a.d(t, { ShortcutsProvider: () => P });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(41168),
                o = a(9519),
                l = a(51235),
                u = a(39947),
                d = a(51318);
            let c = () => ({
                [d.l.TOGGLE_PLAY]: {},
                [d.l.TOGGLE_MUTE]: {},
                [d.l.INCREASE_VOLUME]: { repeatable: !0 },
                [d.l.DECREASE_VOLUME]: { repeatable: !0 },
                [d.l.LIKE]: {},
                [d.l.DISLIKE]: {},
                [d.l.MOVE_FORWARD]: { repeatable: !0 },
                [d.l.MOVE_BACKWARD]: { repeatable: !0 },
                [d.l.SLIDE_FORWARD]: { repeatable: !0 },
                [d.l.SLIDE_BACKWARD]: { repeatable: !0 },
                [d.l.TOGGLE_REPEAT]: {},
                [d.l.TOGGLE_SHUFFLE]: {},
                [d.l.TOGGLE_FULLSCREEN_PLAYER]: {},
                [d.l.CLOSE]: {},
            });
            var h = a(17071);
            let v = { [h.M.MAIN]: c(), [h.M.TRAILER]: c(), [h.M.VIDEO_PLAYER]: c(), [h.M.IMAGE_SLIDER]: c(), [h.M.PROMO_LANDING]: c() };
            class y {
                constructor(e) {
                    ((0, o._)(this, 'code', void 0),
                        (0, o._)(this, 'ctrlKey', void 0),
                        (0, o._)(this, 'shiftKey', void 0),
                        (0, o._)(this, 'altKey', void 0),
                        (0, o._)(this, 'metaKey', void 0),
                        (this.code = e.code),
                        (this.altKey = !!e.altKey),
                        (this.ctrlKey = !!e.ctrlKey),
                        (this.shiftKey = !!e.shiftKey),
                        (this.metaKey = !!e.metaKey));
                }
            }
            class p {
                addShortcutsListener(e, t, a) {
                    let r = this.listenersGroups[e][t];
                    r && (r.handler = a);
                }
                removeShortcutsListener(e, t) {
                    let a = this.listenersGroups[e][t];
                    a && delete a.handler;
                }
                disable(e, t) {
                    this.setListenersDisabled(!0, e, t);
                }
                enable(e, t) {
                    this.setListenersDisabled(!1, e, t);
                }
                setListenersDisabled(e, t, a) {
                    if (t) {
                        if (a) {
                            this.listenersGroups[t][a].disabled = e;
                            return;
                        }
                        Object.values(this.listenersGroups[t]).forEach((t) => {
                            t.disabled = e;
                        });
                        return;
                    }
                    if (a)
                        return void Object.values(this.listenersGroups).forEach((t) => {
                            let r = t[a];
                            r && (r.disabled = e);
                        });
                    Object.values(this.listenersGroups).forEach((t) => {
                        Object.values(t).forEach((t) => {
                            t.disabled = e;
                        });
                    });
                }
                handle(e) {
                    var t;
                    let { action: a, shortcut: r } = null != (t = this.store[e.code]) ? t : {};
                    a &&
                        r &&
                        (0, l.A)(r, new y(e)) &&
                        (((e, t) => {
                            let a, r;
                            if (!(e.target instanceof Element)) return !1;
                            let i = e.target,
                                s = t.code;
                            return !!(
                                (a = i).hasAttribute('contenteditable') ||
                                ('INPUT' === a.tagName && 'range' !== a.getAttribute('type')) ||
                                ['TEXTAREA', 'SELECT', 'OPTION'].includes(a.tagName) ||
                                ('INPUT' === (r = i).tagName &&
                                    'range' === r.getAttribute('type') &&
                                    (s === u.Y.ARROW_LEFT || s === u.Y.ARROW_RIGHT || s === u.Y.ARROW_UP || s === u.Y.ARROW_DOWN))
                            );
                        })(e, r) ||
                            Object.values(this.listenersGroups).forEach((t) => {
                                var r;
                                let i = t[a];
                                i && !i.disabled && (i.repeatable || !e.repeat) && (e.preventDefault(), null == (r = i.handler) || r.call(i));
                            }));
                }
                listen() {
                    window.addEventListener('keydown', this.handle);
                }
                stopListening() {
                    window.removeEventListener('keydown', this.handle);
                }
                constructor(e) {
                    ((0, o._)(this, 'store', void 0), (0, o._)(this, 'listenersGroups', v), (this.store = e.getFlatStore()), (this.handle = this.handle.bind(this)));
                }
            }
            let m = {
                [d.l.TOGGLE_PLAY]: [new y({ code: u.Y.KEY_K })],
                [d.l.TOGGLE_MUTE]: [new y({ code: u.Y.KEY_M })],
                [d.l.INCREASE_VOLUME]: [new y({ code: u.Y.ARROW_UP })],
                [d.l.DECREASE_VOLUME]: [new y({ code: u.Y.ARROW_DOWN })],
                [d.l.LIKE]: [new y({ code: u.Y.KEY_F })],
                [d.l.DISLIKE]: [new y({ code: u.Y.KEY_D })],
                [d.l.MOVE_FORWARD]: [new y({ code: u.Y.KEY_N })],
                [d.l.MOVE_BACKWARD]: [new y({ code: u.Y.KEY_P })],
                [d.l.SLIDE_FORWARD]: [new y({ code: u.Y.ARROW_RIGHT }), new y({ code: u.Y.KEY_L })],
                [d.l.SLIDE_BACKWARD]: [new y({ code: u.Y.ARROW_LEFT }), new y({ code: u.Y.KEY_J })],
                [d.l.TOGGLE_REPEAT]: [new y({ code: u.Y.KEY_R })],
                [d.l.TOGGLE_SHUFFLE]: [new y({ code: u.Y.KEY_S })],
                [d.l.TOGGLE_FULLSCREEN_PLAYER]: [new y({ code: u.Y.KEY_W })],
                [d.l.CLOSE]: [new y({ code: u.Y.ESC })],
            };
            class f {
                getFlatStore() {
                    let e = {};
                    for (let [t, a] of Object.entries(this.store))
                        a.forEach((a) => {
                            e[a.code] = { action: t, shortcut: a };
                        });
                    return e;
                }
                constructor() {
                    (0, o._)(this, 'store', m);
                }
            }
            var g = a(72288),
                b = a(8641),
                E = a(4086),
                _ = a(41928),
                S = a(9630);
            let A = null,
                P = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { sonataState: a } = (0, g.g)(),
                        i = (0, s.useMemo)(() => (A || (A = new p(new f())), A), []);
                    return (
                        ((e) => {
                            let { controller: t, sonataState: a, playbackId: r, groupId: i } = e,
                                n = (0, S.e)(),
                                o = (0, _.N)(),
                                l = (0, b.d)(),
                                u = o.get(E.oo);
                            ((0, s.useEffect)(
                                () => (
                                    null == t ||
                                        t.addShortcutsListener(i, d.l.DECREASE_VOLUME, () => {
                                            null == n || n.decreaseExponentVolume(0.05, r);
                                        }),
                                    null == t ||
                                        t.addShortcutsListener(i, d.l.INCREASE_VOLUME, () => {
                                            null == n || n.increaseExponentVolume(0.05, r);
                                        }),
                                    null == t ||
                                        t.addShortcutsListener(i, d.l.TOGGLE_MUTE, async () => {
                                            let e = null == n ? void 0 : n.getState(r).playerState.exponentVolume.value;
                                            void 0 !== e && (await l(a, e, r));
                                        }),
                                    () => {
                                        (null == t || t.removeShortcutsListener(i, d.l.DECREASE_VOLUME),
                                            null == t || t.removeShortcutsListener(i, d.l.INCREASE_VOLUME),
                                            null == t || t.removeShortcutsListener(i, d.l.TOGGLE_MUTE));
                                    }
                                ),
                                [t, r, n, u, l, a, i],
                            ),
                                (0, s.useEffect)(() => {
                                    if (!a.isGenerativeContext)
                                        return (
                                            null == t ||
                                                t.addShortcutsListener(i, d.l.MOVE_BACKWARD, async () => {
                                                    var e;
                                                    (null == n || null == (e = n.getState(r).currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                                        (await n.moveBackward(r));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, d.l.MOVE_FORWARD, async () => {
                                                    var e;
                                                    (null == n || null == (e = n.getState(r).currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                                        (await (null == n ? void 0 : n.moveForward(r)));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, d.l.SLIDE_BACKWARD, async () => {
                                                    (null == n ? void 0 : n.getState(r).playerState.progress.value.duration) &&
                                                        (await (null == n ? void 0 : n.slideBackward(2, r)));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, d.l.SLIDE_FORWARD, async () => {
                                                    (null == n ? void 0 : n.getState(r).playerState.progress.value.duration) &&
                                                        (await (null == n ? void 0 : n.slideForward(2, r)));
                                                }),
                                            () => {
                                                (null == t || t.removeShortcutsListener(i, d.l.MOVE_FORWARD),
                                                    null == t || t.removeShortcutsListener(i, d.l.MOVE_BACKWARD),
                                                    null == t || t.removeShortcutsListener(i, d.l.SLIDE_BACKWARD),
                                                    null == t || t.removeShortcutsListener(i, d.l.SLIDE_FORWARD));
                                            }
                                        );
                                }, [t, n, u, a.isGenerativeContext, r, i]));
                        })({ controller: i, sonataState: a, groupId: h.M.MAIN }),
                        (0, s.useEffect)(
                            () => (
                                null == i || i.listen(),
                                () => {
                                    null == i || i.stopListening();
                                }
                            ),
                            [i],
                        ),
                        (0, r.jsx)(n.P.Provider, { value: i, children: t })
                    );
                });
        },
        59724: (e, t, a) => {
            'use strict';
            a.d(t, { ServiceWorkerInitializer: () => c });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956),
                u = a(15253),
                d = a(89319);
            let c = (0, r.PA)(() => {
                let e = (0, n.N)(),
                    { experiments: t, user: a } = (0, o.g)(),
                    r = e.get(s.Zf),
                    c = e.get(s.U2),
                    h = e.get(s.iP),
                    v = t.getExperiment(l.z.WebNextServiceWorkerCache),
                    y = t.checkExperiment(l.z.WebNextServiceWorkerCache, 'on'),
                    p = a.puid,
                    m = y && a.isAuthorized,
                    f = (() => {
                        var e;
                        let { experiments: t } = (0, o.g)(),
                            a = t.getExperiment(l.z.WebNextCacheFirstEndpoints),
                            r = (null == a ? void 0 : a.group) === 'on' ? (null == (e = a.value) ? void 0 : e.endpoints) : void 0;
                        return (0, i.useMemo)(() => (Array.isArray(r) ? d.Ke.filter((e) => r.includes(e)) : []), [r]);
                    })();
                ((0, i.useEffect)(() => {
                    void 0 !== v && (c.set(u.c.ServiceWorkerCacheEnabled, m), null == h || h.setWorkerConfig({ storedEnabled: m }));
                }, [h, m, c, v]),
                    (0, i.useEffect)(() => {
                        null == h || h.setWorkerConfig({ cacheFirstEndpointNames: f });
                    }, [h, f]),
                    (0, i.useEffect)(() => {
                        if (!h || !('serviceWorker' in navigator)) return;
                        void 0 !== p && h.setWorkerConfig({ puid: p });
                        let e = () => {
                            h.stop().catch((e) => {
                                r.error('[Service worker cache] Error stopping cache: '.concat(e));
                            });
                        };
                        return m && void 0 !== p
                            ? (h.start().catch((e) => {
                                  r.error('[Service worker cache] Error starting cache: '.concat(e));
                              }),
                              e)
                            : void e();
                    }, [h, m, r, p]));
            });
        },
        59758: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { b: () => r }),
                (function (e) {
                    ((e.Album = 'album'), (e.Artist = 'artist'), (e.Playlist = 'playlist'), (e.Radio = 'fm_radio'), (e.Other = 'other'), (e.Search = 'search'));
                })(r || (r = {})));
        },
        60333: (e, t, a) => {
            'use strict';
            a.d(t, { UrlInitializer: () => l });
            var r = a(84961);
            a(30282);
            var i = a(58390),
                s = a(88349),
                n = a(72288),
                o = a(91241);
            let l = (0, r.PA)((e) => {
                let { host: t } = e,
                    { location: a } = (0, n.g)(),
                    r = (0, i.usePathname)(),
                    l = (0, i.useSearchParams)().toString(),
                    u = window.location.host,
                    d = t || u,
                    c = 'https://'.concat(d),
                    h = 'https://'
                        .concat(d)
                        .concat(r)
                        .concat(l ? '?' : '')
                        .concat(l);
                ((c = d),
                    (h = ''
                        .concat(d)
                        .concat(r)
                        .concat(l ? '?' : '')
                        .concat(l)),
                    a.setPathname(r),
                    a.setSearchParams(l),
                    a.setHost(d),
                    a.setTld((0, s.f)(d) || o.l),
                    a.setOrigin(c),
                    a.setHref(h));
            });
        },
        60826: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => h }));
            var r = a(88800),
                i = a(65724),
                s = a(53548),
                n = a(25005),
                o = a(53647),
                l = a(66470),
                u = a(61435),
                d = a(34058),
                c = a.n(d);
            let h = (e) => {
                let { children: t } = e,
                    { state: a, toggleTrue: d } = (0, n.e)(!1),
                    { state: h, toggleTrue: v } = (0, n.e)(!1),
                    { getThemeFromStorage: y } = (0, u.Q)(new o.si()),
                    p = (0, s.useMemo)(() => {
                        var e;
                        return null != (e = y()) ? e : (0, l.V)();
                    }, [y]),
                    m = (0, s.useMemo)(() => ''.concat('', '/media/splash_screen/splash_screen_').concat(p, '.webm'), [p]);
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        !a &&
                            (0, r.jsx)('div', {
                                className: (0, i.$)(c().root, c()['root_'.concat(p)], { [c().root_hidden]: h }),
                                onAnimationEnd: d,
                                children: (0, r.jsx)('video', {
                                    className: c().video,
                                    autoPlay: !0,
                                    muted: !0,
                                    playsInline: !0,
                                    onEnded: v,
                                    onError: d,
                                    children: (0, r.jsx)('source', { src: m, type: 'video/webm' }),
                                }),
                            }),
                        t,
                    ],
                });
            };
        },
        62617: (e, t, a) => {
            'use strict';
            a.d(t, { FamilyInviteInitializer: () => o });
            var r = a(84961),
                i = a(53548),
                s = a(37604),
                n = a(72288);
            let o = (0, r.PA)(() => {
                let e = (0, s.h)(),
                    {
                        user: t,
                        familyInvite: { start: a },
                    } = (0, n.g)();
                (0, i.useEffect)(() => {
                    e.shouldShowFamilyInvite && e.inviteId && (t.isAuthorized && e.clear(), a(e.inviteId));
                }, [t.isAuthorized, e, a]);
            });
        },
        63326: (e) => {
            e.exports = {
                root: 'WelcomePage_root__JK3Pb',
                image: 'WelcomePage_image__7_fpW',
                loginButton: 'WelcomePage_loginButton__AJHcG',
                offerButton: 'WelcomePage_offerButton__MRs_g',
                offerButton_important: 'WelcomePage_offerButton_important__0wf60',
                text: 'WelcomePage_text__A4aXp',
                offerText: 'WelcomePage_offerText__ZvXKN',
                logoContainer: 'WelcomePage_logoContainer__72W3y',
                logo: 'WelcomePage_logo__oMU8g',
                user: 'WelcomePage_user__WNc4W',
                username: 'WelcomePage_username__yXGsn',
                important: 'WelcomePage_important__MJxEk',
            };
        },
        64284: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => r });
            var r = (function (e) {
                return (
                    (e.TRACK = 'track'),
                    (e.TRACK_LIST = 'track_list'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.RUP = 'rup'),
                    (e.MAIN = 'main'),
                    (e.RADIO = 'radio'),
                    (e.DISCOGRAPHY = 'discography'),
                    (e.CAROUSEL = 'carousel'),
                    (e.ALBUMS = 'albums'),
                    (e.COMPILATIONS = 'compilations'),
                    (e.PLAYLISTS = 'playlists'),
                    (e.ARTISTS = 'artists'),
                    (e.CLIPS = 'clips'),
                    (e.BLOCK = 'block'),
                    (e.DISCOVERY = 'discovery'),
                    (e.SIMILAR = 'similar'),
                    (e.SEARCH = 'search'),
                    (e.HISTORY = 'history'),
                    (e.DEFAULT = 'default'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.FILTERED = 'filtered'),
                    (e.SUGGESTED = 'suggested'),
                    (e.TRAILER = 'trailer'),
                    (e.DONATY = 'donaty'),
                    (e.BEST_RESULTS = 'best_results'),
                    (e.OPEN_BEST_RESULTS = 'open_best_results'),
                    (e.WHEEL = 'wheel'),
                    (e.Q2V = 'q2v'),
                    (e.VIBE_CONTEXT_MENU = 'context_share'),
                    (e.SHARED_VIBE = 'shared_wave'),
                    (e.WAVE_FOR_TWO = 'wave_for_two'),
                    (e.LIKED_WAVES = 'liked_waves'),
                    (e.BUY_SUBSCRIPTION_BUTTON = 'buy_subscription_button'),
                    e
                );
            })({});
        },
        65418: (e) => {
            e.exports = {
                root: 'OverwrittenMocksModal_root__pX0FD',
                header: 'OverwrittenMocksModal_header__XDoNI',
                content: 'OverwrittenMocksModal_content__ejbTs',
                closeModalButton: 'OverwrittenMocksModal_closeModalButton__hYHfJ',
                reloadButton: 'OverwrittenMocksModal_reloadButton__ZUR5C',
                heading: 'OverwrittenMocksModal_heading__ir2si',
                overrideForm: 'OverwrittenMocksModal_overrideForm__K5vWh',
                overrideInput: 'OverwrittenMocksModal_overrideInput__ozIpb',
                jsonInput: 'OverwrittenMocksModal_jsonInput__Qa_Yw',
                shake: 'OverwrittenMocksModal_shake___rW__',
                advancedFields: 'OverwrittenMocksModal_advancedFields__YiGIN',
                shortFieldsRow: 'OverwrittenMocksModal_shortFieldsRow__s_BM4',
                advancedSummary: 'OverwrittenMocksModal_advancedSummary__zb6dT',
                submitButton: 'OverwrittenMocksModal_submitButton__2cRg0',
                mocksList: 'OverwrittenMocksModal_mocksList__H3d8d',
                mockRule: 'OverwrittenMocksModal_mockRule__2Ib8V',
            };
        },
        65726: (e) => {
            e.exports = {
                root: 'DevPanel_root__Gu7qn',
                panel: 'DevPanel_panel__LnoO2',
                group: 'DevPanel_group__yDdVt',
                block: 'DevPanel_block__SJ_76',
                changeLanguageBlock: 'DevPanel_changeLanguageBlock__WGj1D',
                generativeBlock: 'DevPanel_generativeBlock__CwcM2',
                changeLanguageInput: 'DevPanel_changeLanguageInput__nQ01C',
                generativeInput: 'DevPanel_generativeInput__hYqt3',
            };
        },
        66197: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => r });
            var r = (function (e) {
                return ((e.VIDEO = 'video-ad-player'), (e.SLOT = 'video-ad-container'), e);
            })({});
        },
        66943: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => d });
            var r = a(88800),
                i = a(65724),
                s = a(12737),
                n = a(24767),
                o = a(59304),
                l = a(49397),
                u = a.n(l);
            let d = (e) => {
                let { error: t, closeToast: a, className: l } = e;
                return (0, r.jsx)(o.$, {
                    className: (0, i.$)(u().root, l),
                    message: (0, r.jsxs)(r.Fragment, {
                        children: [
                            (0, r.jsx)(s.t, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, r.jsx)(n.t, { className: u().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: a,
                });
            };
        },
        68157: (e, t, a) => {
            'use strict';
            a.d(t, { CommunicationsInitializer: () => n });
            var r = a(84961),
                i = a(53548),
                s = a(72288);
            let n = (0, r.PA)(() => {
                let { user: e, redAlert: t, communication: a } = (0, s.g)();
                ((0, i.useEffect)(() => {
                    e.isAuthorized && Promise.allSettled([a.getData(), t.getData()]);
                }, [t, a, e.isAuthorized]),
                    (0, i.useEffect)(() => {
                        a.isReadyToShowModal && a.showModal();
                    }, [a.isReadyToShowModal]),
                    (0, i.useEffect)(() => {
                        a.isReadyToShowBarBelow && a.showBarBelow();
                    }, [a.isReadyToShowBarBelow]));
            });
        },
        70066: (e) => {
            e.exports = {
                root: 'OverwrittenExperimentsModal_root__amBOc',
                header: 'OverwrittenExperimentsModal_header__9LrO1',
                content: 'OverwrittenExperimentsModal_content__Eki5k',
                closeModalButton: 'OverwrittenExperimentsModal_closeModalButton__k0LqG',
                reloadButton: 'OverwrittenExperimentsModal_reloadButton__bskTH',
                heading: 'OverwrittenExperimentsModal_heading__9oiHL',
                overrideForm: 'OverwrittenExperimentsModal_overrideForm__cJ8PH',
                overrideInput: 'OverwrittenExperimentsModal_overrideInput__cYffP',
                valueInput: 'OverwrittenExperimentsModal_valueInput__goR3Y',
                shake: 'OverwrittenExperimentsModal_shake__mFxEK',
                submitButton: 'OverwrittenExperimentsModal_submitButton___VRmz',
                experimentsList: 'OverwrittenExperimentsModal_experimentsList__PFRVV',
                overridedExperiment: 'OverwrittenExperimentsModal_overridedExperiment__w1bng',
            };
        },
        70787: (e, t, a) => {
            'use strict';
            a.d(t, { g: () => i });
            var r = a(15253);
            let i = (e) => {
                let t = e.get(r.c.OfflineMode);
                return 'boolean' == typeof t && t;
            };
        },
        72042: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => o });
            var r = a(4086),
                i = a(41928),
                s = a(72288),
                n = a(97956);
            let o = () => {
                let e = (0, i.N)(),
                    { experiments: t } = (0, s.g)();
                return t.checkExperiment(n.z.WebNextYnisonNewConnector, 'on') ? e.get(r.s_) : e.get(r.by);
            };
        },
        72131: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => n });
            var r = a(10285),
                i = a(42668),
                s = a(72288);
            let n = (e) => {
                let { location: t } = (0, s.g)();
                return (0, r.r)(e, t.tld, i.B);
            };
        },
        74559: (e, t, a) => {
            'use strict';
            a.d(t, { UgcUploadInitializer: () => _ });
            var r = a(84961),
                i = a(53548),
                s = a(72288),
                n = a(88800),
                o = a(50987),
                l = a(29595),
                u = a(74965),
                d = a(66943),
                c = a(74648),
                h = a(17392),
                v = a(24767),
                y = a(59304),
                p = a(91292),
                m = a(77484),
                f = a.n(m),
                g = (function (e) {
                    return ((e.ERROR = 'error'), (e.SUCCESS = 'success'), e);
                })({});
            let b = (e) => {
                let { playlistName: t, url: a, variant: r } = e,
                    s = (0, i.useMemo)(
                        () =>
                            (0, n.jsx)(p.N, {
                                href: a,
                                className: f().link,
                                children: (0, n.jsx)(v.t, { className: f().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: t }),
                            }),
                        [t, a],
                    ),
                    o = (0, i.useMemo)(
                        () =>
                            'error' === r
                                ? (0, n.jsx)(v.t, {
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      'data-test-id': h.S7.BASE_NOTIFICATION_UGC_TRACK_ERROR_TEXT,
                                      children: (0, n.jsx)(c.A, { id: 'ugc.notification-unknown-error', values: { playlistName: s } }),
                                  })
                                : (0, n.jsxs)(v.t, {
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      children: [(0, n.jsx)(c.A, { id: 'ugc.notification-success', values: { playlistName: s } }), ';'],
                                  }),
                        [s, r],
                    );
                return (0, n.jsx)(y.$, { className: f().root, message: o });
            };
            var E = a(84985);
            let _ = (0, r.PA)(() => {
                let { ugcUploadCenter: e } = (0, s.g)(),
                    t = (0, i.useRef)(void 0);
                (() => {
                    var e;
                    let {
                            ugcUploadCenter: { notifications: t },
                            playlist: a,
                        } = (0, s.g)(),
                        { notify: r } = (0, u.l)(),
                        { formatMessage: c } = (0, o.A)();
                    (0, i.useEffect)(() => {
                        t.showAllNotifications().forEach((e) => {
                            switch (e.type) {
                                case E.u.FILE_TOO_LARGE:
                                    r((0, n.jsx)(d.h, { error: c({ id: 'ugc.notification-too-large-file-error' }) }), { containerId: l.u.ERROR });
                                    break;
                                case E.u.TOO_MANY_FILES:
                                    r((0, n.jsx)(d.h, { error: c({ id: 'ugc.notification-too-many-files-error' }) }), { containerId: l.u.ERROR });
                                    break;
                                case E.u.UNKNOWN_ERROR:
                                    r((0, n.jsx)(b, { url: e.playlist.url, playlistName: e.playlist.title, variant: g.ERROR }), { containerId: l.u.ERROR });
                                    break;
                                case E.u.SUCCESS:
                                    var t;
                                    (null == (t = a.meta) ? void 0 : t.kind) !== e.playlist.kind &&
                                        r((0, n.jsx)(b, { url: e.playlist.url, playlistName: e.playlist.title, variant: g.SUCCESS }), { containerId: l.u.INFO });
                            }
                        });
                    }, [c, t, t.pairs.length, r, null == (e = a.meta) ? void 0 : e.kind]);
                })();
                let a = (0, i.useCallback)(() => {
                        e.checkProcessingTracks();
                    }, [e]),
                    r = (0, i.useCallback)(() => {
                        t.current || (t.current = setInterval(a, 2e3));
                    }, [a]),
                    c = (0, i.useCallback)(() => {
                        (clearInterval(t.current), (t.current = void 0));
                    }, []);
                ((0, i.useEffect)(() => {
                    e.shouldCheckProcessingTracks ? r() : c();
                }, [c, r, e.shouldCheckProcessingTracks]),
                    (0, i.useEffect)(() => () => c(), [c]));
            });
        },
        75746: (e, t, a) => {
            'use strict';
            a.d(t, { UlitochkaInitializer: () => u });
            var r = a(88800),
                i = a(84961),
                s = a(55555),
                n = a(18755),
                o = a(72288),
                l = a(97956);
            let u = (0, i.PA)((e) => {
                let { nonce: t } = e,
                    { experiments: a } = (0, o.g)(),
                    i = (0, n.c)(() => {
                        window.Ya.ulitochka.init({
                            theme: 'light',
                            platform: 'desktop',
                            customButtonStyle: { right: 5, top: 65, left: 'auto', border: 0, background: 'none' },
                            withReactFallbackLoading: !0,
                            disableAnalytics: !0,
                        });
                    });
                if (a.checkExperiment(l.z.WebNextUlitochka, 'on'))
                    return (0, r.jsx)(s.default, {
                        src: 'https://yastatic.net/s3/ulitochka/latest/ulitochka.min.js',
                        nonce: null != t ? t : void 0,
                        onLoad: i,
                        async: !0,
                    });
            });
        },
        77356: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => r });
            var r = (function (e) {
                return ((e.ARTIST_DONATION_BUTTON = 'artist_donation_button'), (e.TRAILER_BUTTON = 'trailer_button'), (e.CONCERTS_TAB = 'concerts_tab'), e);
            })({});
        },
        77484: (e) => {
            e.exports = {
                root: 'UgcUploadCenterNotification_root__K_U0z',
                title: 'UgcUploadCenterNotification_title__s3yTL',
                link: 'UgcUploadCenterNotification_link__NPz6r',
            };
        },
        78570: (e, t, a) => {
            'use strict';
            a.d(t, { NavigationEvents: () => l });
            var r = a(53548),
                i = a(4086),
                s = a(41928),
                n = a(72288),
                o = a(92192);
            let l = () => {
                let e = (0, s.N)().get(i.vg),
                    t = (0, o.D)(),
                    {
                        advertBanners: {
                            banners: { brandedEntityAxeBanner: a },
                        },
                    } = (0, n.g)();
                return (
                    (0, r.useEffect)(() => {
                        (a.reset(), e.hit(t));
                    }, [t, e, a]),
                    null
                );
            };
        },
        78638: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => i, i: () => s });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        78940: (e, t, a) => {
            'use strict';
            (a.d(t, { Z: () => l }), a(30282));
            var r = a(58390),
                i = a(18755),
                s = a(67174),
                n = a(15947),
                o = a(97261);
            let l = (e) => {
                let t = (0, r.useRouter)(),
                    { href: a, target: l } = (0, s.u)(e);
                return (0, i.c)((e) => {
                    let r = (0, n.U)(a, window.location.href, l);
                    if (!r) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (r.type === o.I.EXTERNAL || r.type === o.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: a } = (0, s.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, a);
                              })(r.href)
                            : t.push(r.href));
                });
            };
        },
        81710: (e, t, a) => {
            'use strict';
            (a.d(t, { AuthorizationChecker: () => c }), a(88800));
            var r = a(84961),
                i = a(58390),
                s = a(53548),
                n = a(30282);
            a(33580);
            var o = a(4086),
                l = a(41928),
                u = a(72288),
                d = a(97956);
            let c = (0, r.PA)((e) => {
                var t;
                let { nonce: a } = e,
                    r = (0, s.useContext)(i.ServerInsertedHTMLContext),
                    c = (0, l.N)(),
                    {
                        experiments: h,
                        user: v,
                        location: { pathname: y, searchParams: p, host: m, tld: f },
                    } = (0, u.g)(),
                    g = (0, s.useCallback)(
                        (e) => {
                            window.location.href = e;
                        },
                        [r, a],
                    ),
                    b = c.get(o.QG),
                    {
                        passportCredentials: { origin: E },
                    } = c.get(o.V4);
                (b.setPassportOriginResolver(() =>
                    ((e) => {
                        let { experiments: t, isAuthorized: a, configOrigin: r } = e,
                            i = t.getExperiment(d.z.WebNextAuthPerf),
                            s = void ((null == i ? void 0 : i.group) === 'webUnauthorized' && n.$3);
                        return 'string' == typeof s ? s : r;
                    })({ experiments: h, isAuthorized: v.isAuthorized, configOrigin: E }),
                ),
                    b.setRedirectUrl({ pathname: y, searchParams: p, host: m, tld: f }),
                    (0, s.useEffect)(() => {
                        (b.disconnect(), b.observe(!1));
                    }, [b, v.isAuthorized, v.puid]),
                    null == (t = b.setTokenOwnerLogin) || t.call(b, v.account.data.login),
                    b.setRedirectHandler(g),
                    b.check());
            });
        },
        83311: (e, t, a) => {
            'use strict';
            a.d(t, { SavedOfferInitializer: () => u });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(15253);
            let u = (0, r.PA)(() => {
                let {
                        paymentWidgetModal: {
                            modal: e,
                            setTarget: t,
                            setTariffOfferName: a,
                            setServiceSessionId: r,
                            setIsSilent: u,
                            setOffersBatchId: d,
                            setOffersPositionIds: c,
                        },
                        user: h,
                        freeAccess: v,
                    } = (0, o.g)(),
                    y = (0, n.N)(),
                    p = (0, i.useMemo)(() => y.get(s.vH), [y]);
                (0, i.useLayoutEffect)(() => {
                    if (!h.isAuthorized || !v.isFreeUser || null === p) return;
                    let i = p.get(l.c.Offer);
                    if (null === i) return;
                    let { target: s, serviceSessionId: n, tariffOfferName: o, isSilent: y, offersBatchId: m, offersPositionIds: f } = i;
                    (p.remove(l.c.Offer), t(s), u(y), r(n), d(m), c(f), o && a(o), e.open());
                }, [v.isFreeUser, p, e, a, t, r, u, d, c, h.isAuthorized]);
            });
        },
        84384: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => c });
            var r = a(53548);
            a(30282);
            var i = a(21646),
                s = a(58390),
                n = a(64284),
                o = a(18593),
                l = a(98427),
                u = a(1344);
            let d = [n.U.TRAILER],
                c = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                a = null == e ? void 0 : e.blockId,
                                s = null == e ? void 0 : e.pageEntityId,
                                { screen: n, block: o } = (0, i.j)(),
                                l = null == n ? void 0 : n.pageIdForFrom,
                                u = null == n ? void 0 : n.mainObjectId,
                                d = null == o ? void 0 : o.blockId;
                            return (0, r.useMemo)(() => ({ pageId: null != t ? t : l, blockId: null != a ? a : d, pageEntityId: null != s ? s : u }), [a, d, t, s, l, u]);
                        })(e),
                        a = ((e) => {
                            let { pageId: t, blockId: a } = e;
                            return (0, r.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), a && e.push(a.toLowerCase()), e.push('default'), e.join('-'));
                            }, [a, t]);
                        })(t),
                        n = ((e) => {
                            let { pageId: t, blockId: a, pageEntityId: i, contextType: n, contextId: c, utmForPageIds: h } = e,
                                v = (0, s.useSearchParams)();
                            return (0, r.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: a, pageEntityId: r, utmForPageIds: i, contextId: s, contextType: n, blockId: c } = e,
                                            h = t && Object.fromEntries(t),
                                            v = ((e) => {
                                                switch (e) {
                                                    case l.b.ALBUM:
                                                    case l.b.PROMOLANDING_ALBUM:
                                                    case l.b.AUDIOBOOK:
                                                    case l.b.PODCAST:
                                                        return o.K.Album;
                                                    case l.b.ARTIST:
                                                    case l.b.ARTIST_TRACKS:
                                                    case l.b.ARTIST_ALBUMS:
                                                    case l.b.ARTIST_DISCOGRAPHY:
                                                        return o.K.Artist;
                                                    case l.b.PLAYLIST:
                                                        return o.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(a);
                                        return !v || !h || !r || d.includes(c)
                                            ? null
                                            : (Array.isArray(i) ? i.map((e) => String(e)).includes(String(r)) : !!s && v === n && String(s) === String(r)) && h
                                              ? (0, u.Z)(h)
                                              : null;
                                    })({ searchParams: v, pageId: t, pageEntityId: i, utmForPageIds: h, contextId: c, contextType: n, blockId: a }),
                                [v, t, i, c, n, a, h],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, r.useMemo)(() => ({ from: a, utmLink: n || void 0 }), [a, n]);
                };
        },
        87561: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { SpaLegalRedirectProvider: () => m }));
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(34252),
                o = a(40753),
                l = a(74773),
                u = a(88349);
            let d = o.gK
                .model('SpaLegalRedirect', {
                    decision: o.gK.optional(o.gK.enumeration(['pending', 'stay', 'redirect']), 'pending'),
                    retpath: o.gK.maybe(o.gK.string),
                    navigationStarted: !1,
                })
                .views((e) => ({
                    get isWaiting() {
                        return 'stay' !== e.decision;
                    },
                }))
                .actions((e) => ({
                    resolve(t) {
                        if ('pending' === e.decision) {
                            if (t.accountLoadingState === l.G.REJECT || t.experimentsLoadingState === l.G.REJECT) {
                                e.decision = 'stay';
                                return;
                            }
                            if (t.accountLoadingState === l.G.RESOLVE && t.experimentsLoadingState === l.G.RESOLVE) {
                                if (t.isExperimentEnabled) {
                                    let a = t.hasPlus ? t.userSessionRegionIso : t.geoRegionIso;
                                    e.retpath = ((e, t, a) => {
                                        if (!t) return;
                                        let r = new URL(e),
                                            i = (0, u.f)(r.host);
                                        for (let [e, s] of Object.entries(a)) {
                                            let a = s.fromTLD.find((e) => e === i);
                                            if (t.toLocaleLowerCase() === e.toLocaleLowerCase() && a) {
                                                let e = r.hostname.slice(0, -a.length);
                                                return ((r.hostname = ''.concat(e).concat(s.toTLD)), r.href);
                                            }
                                        }
                                    })(t.href, a, t.rules);
                                }
                                e.decision = e.retpath ? 'redirect' : 'stay';
                            }
                        }
                    },
                    takeRedirect() {
                        if ('redirect' === e.decision && !e.navigationStarted) return ((e.navigationStarted = !0), e.retpath);
                    },
                }));
            var c = a(4086),
                h = a(41928),
                v = a(72288),
                y = a(97956),
                p = a(73596);
            let m = (0, i.PA)((e) => {
                let { children: t } = e,
                    { user: a, experiments: i } = (0, v.g)(),
                    o = (0, h.N)(),
                    u = o.get(c.V4),
                    m = o.get(c.QG),
                    [f] = (0, s.useState)(() => d.create()),
                    {
                        loadingState: g,
                        data: { hasPlus: b, userSessionRegionIso: E, geoRegionIso: _ },
                    } = a.account,
                    S = i.loadingState,
                    A = g === l.G.RESOLVE && S === l.G.RESOLVE && i.checkExperiment(y.z.WebNextLegalRedirects, 'on'),
                    P = A && i.checkExperiment(y.z.WebNextLegalRedirectsToKG, 'on');
                return (
                    (0, s.useEffect)(() => {
                        f.resolve({
                            accountLoadingState: g,
                            experimentsLoadingState: S,
                            isExperimentEnabled: A,
                            hasPlus: b,
                            userSessionRegionIso: E,
                            geoRegionIso: _,
                            href: window.location.href,
                            rules: (0, n.z)(u.legalRedirects, P),
                        });
                        let e = f.takeRedirect();
                        e && window.location.replace(m.getPassportPushUrl(e));
                    }, [f, g, S, A, P, b, E, _, u, m]),
                    f.isWaiting ? (0, r.jsx)(p.AppSuspenseLoader, {}) : t
                );
            });
        },
        89538: (e, t, a) => {
            'use strict';
            a.d(t, { DesktopPaywallInitializer: () => o });
            var r = a(84961),
                i = a(53548),
                s = a(37604),
                n = a(72288);
            let o = (0, r.PA)(() => {
                let { desktopPaywall: e } = (0, n.g)(),
                    { shouldShowFamilyInvite: t } = (0, s.h)();
                (0, i.useEffect)(() => {
                    if (e.shouldUserHavePaywall && !t)
                        return (
                            e.shouldShowOnEnter && e.showPaywall(),
                            e.startCrackdownTimeout(),
                            () => {
                                e.clearCrackdownTimeout();
                            }
                        );
                }, [e, e.shouldUserHavePaywall, t]);
            });
        },
        91241: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => r });
            let r = 'ru';
        },
        91276: (e) => {
            e.exports = { root: 'UserIcon_root__X0jg9', root_withPlus: 'UserIcon_root_withPlus__pRhgW', avatar: 'UserIcon_avatar__6_6av' };
        },
        91292: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => v });
            var r = a(88800),
                i = a(53548),
                s = a(12389),
                n = a.n(s),
                o = a(18755),
                l = a(59583),
                u = a(46079),
                d = a(67174);
            let c = (e) => {
                    let [t, a] = (0, i.useState)(!1),
                        s = (0, o.c)(() => {
                            a(!0);
                        });
                    return (0, r.jsx)(n(), { prefetch: t, ...e, onMouseEnter: s });
                },
                h = (e) => {
                    let { forwardedRef: t, href: a, component: s, ...o } = e,
                        { isPrefetchDisabled: h, isPrefetchOnHover: v } = (0, i.useContext)(u.j),
                        { href: y, target: p, rel: m } = (0, d.u)(null != a ? a : ''),
                        f = (0, i.isValidElement)(s)
                            ? s
                            : (function (e, t, a) {
                                  return e ? (t ? (0, r.jsx)(n(), { prefetch: !1 }) : a ? (0, r.jsx)(c, { href: e }) : (0, r.jsx)(n(), {})) : (0, r.jsx)('a', {});
                              })(a, h, v);
                    return (0, r.jsx)(l.N, { ref: t, component: f, href: a ? y : void 0, target: p, rel: m, ...o });
                },
                v = (0, i.forwardRef)((e, t) => (0, r.jsx)(h, { ...e, forwardedRef: t }));
        },
        91467: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => i, r: () => s });
            var r = a(53548);
            let i = (0, r.createContext)(null);
            function s() {
                return (0, r.useContext)(i);
            }
        },
        91614: (e, t, a) => {
            'use strict';
            (a.d(t, { ErrorBoosterScript: () => r }), a(88800));
            let r = (e) => {
                let { nonce: t, assetPrefix: a, errorBooster: r } = e;
                return null;
            };
        },
        92192: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => s });
            var r = a(53548),
                i = a(58390);
            let s = () => {
                let e = (0, i.usePathname)(),
                    t = (0, i.useSearchParams)();
                return (0, r.useMemo)(() => {
                    let a = t.size > 0 ? '?'.concat(t) : '';
                    return ''.concat(e).concat(a);
                }, [e, t]);
            };
        },
        92403: (e, t, a) => {
            'use strict';
            a.d(t, { TagSandboxInitializer: () => d });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956),
                u = a(74773);
            let d = (0, r.PA)(() => {
                let { experiments: e } = (0, o.g)(),
                    t = (0, n.N)().get(s.RD),
                    a = e.loadingState === u.G.RESOLVE && e.isExperimentActive(l.z.WebNextTagSandbox);
                return (
                    (0, i.useEffect)(() => {
                        a && t.connect();
                    }, [a, t]),
                    null
                );
            });
        },
        92632: (e, t, a) => {
            'use strict';
            a.d(t, { SlamProvider: () => F });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(74648),
                o = a(30282),
                l = a(23797),
                u = a(35723),
                d = a(60691),
                c = a(96820),
                h = a(18755),
                v = a(19696),
                y = a(24767),
                p = a(59304),
                m = a(34948),
                f = a.n(m);
            let g = (e) => {
                let { message: t } = e;
                return (0, r.jsx)(p.$, {
                    cover: (0, r.jsx)(v.t, { variant: 'unavailable', size: 'xs', className: f().icon }),
                    message: (0, r.jsx)(y.t, { className: f().message, variant: 'div', type: 'controls', size: 'm', children: t }),
                    coverRadius: 's',
                });
            };
            var b = a(63771),
                E = a(99305),
                _ = a(58977);
            let S = { 51: '1-50', 101: '51-100', 201: '101-200', 301: '201-300' };
            var A = a(4086),
                P = a(41928),
                k = a(29595),
                I = a(74965),
                C = a(70787),
                T = a(12149),
                R = a(71978),
                x = a(43506),
                D = a(24609),
                w = a(7748),
                O = a(72288),
                N = a(97956),
                M = a(15253);
            let L = !0,
                F = (0, i.PA)((e) => {
                    var t, a, i;
                    let { children: v } = e,
                        { slam: y, user: p, experiments: m, library: f, fullscreenPlayer: F } = (0, O.g)(),
                        q = (0, b.j)(),
                        U = (0, R.j)(),
                        V = (0, P.N)(),
                        B = V.get(A.U2),
                        K = V.get(A.vg),
                        W = (0, w.g)(),
                        { notify: G } = (0, I.l)(),
                        Y = (0, h.c)((e) => {
                            y.setNetworkStatus(e);
                        }),
                        j = (0, h.c)((e) => {
                            let { id: t, state: a } = e;
                            (y.setTrack(t, a),
                                a.loadingState === c.DT.DOWNLOAD_FAILED &&
                                    G((0, r.jsx)(g, { message: (0, r.jsx)(n.A, { id: 'offline.track-download-error' }) }), {
                                        containerId: F.isOpened ? k.u.FULLSCREEN_ERROR : k.u.ERROR,
                                    }));
                        }),
                        z = (0, h.c)((e) => {
                            y.setTracks(e);
                        });
                    return (
                        p.account.data.uid &&
                            p.hasPlus &&
                            U.init({
                                userConfig: { uid: p.account.data.uid },
                                resources: { tracksResource: V.get(A.Oo), getFileInfoResource: V.get(A.qT), availabilityResource: V.get(A.$5) },
                                downloaderVariables: { maxConcurrentDownloads: 5, getQuality: () => (0, l.i)({ productQuality: null == W ? void 0 : W.quality.value }) },
                                featureFlags: { entities: !0 },
                                tracksControllerVariables: { requestTrackChunkSize: 100 },
                                trackDownloadTaskParams: {
                                    secretKey: (0, o.Ef)(V.get(A.V4), (0, T.u)()),
                                    transport: d.o.ENCRAW,
                                    variables: { chunkSize: 1048576, coverSize: 1e3, codecs: u.iy },
                                },
                            }),
                        // for PulseSync: BEGIN register the native offline downloader for addon operations
                        (0, s.useEffect)(() => {
                            const controller = U.tracksController;
                            const tracks = U.store?.tracks;
                            if (!controller || !tracks) return;
                            // for PulseSync: BEGIN register the current account local track catalog
                            const localRegistration =
                                p.isAuthorized && p.account.data.uid
                                    ? {
                                          source: {
                                              list: () => controller.getTracks(),
                                              subscribe: (listener) => {
                                                  const changed = ({ state }) => {
                                                      if (['DOWNLOADED', 'IDLE', 'DOWNLOAD_FAILED'].includes(state?.loadingState)) listener();
                                                  };
                                                  tracks.events.on(c.je.ENTITY_CHANGED, changed);
                                                  tracks.events.on(c.je.STATE_CHANGED, listener);
                                                  return () => {
                                                      tracks.events.off(c.je.ENTITY_CHANGED, changed);
                                                      tracks.events.off(c.je.STATE_CHANGED, listener);
                                                  };
                                              },
                                          },
                                          cleanup: undefined,
                                      }
                                    : undefined;
                            if (localRegistration) {
                                if (window.pulsesyncApi?.registerNativeLocalTracks) {
                                    localRegistration.cleanup = window.pulsesyncApi.registerNativeLocalTracks(localRegistration.source);
                                } else {
                                    window.__pulseSyncPendingLocalTracksSource = localRegistration;
                                }
                            }
                            // for PulseSync: END register the current account local track catalog
                            const registration = {
                                source: {
                                    available: Boolean(p.isAuthorized && p.hasPlus && p.account.data.uid && !y.isOfflineModeEnabled),
                                    start: (id) => controller.download(id),
                                    cancel: (id) => controller.stopDownload(id),
                                    get: (id) => {
                                        const key = String(id).split(':')[0];
                                        const state = tracks.state[key];
                                        const downloader = controller.trackManager?.downloader;
                                        const pending = [...(downloader?.queue ?? []), ...(downloader?.activeTasks ?? [])].some(
                                            (task) => String(task.id).split(':')[0] === key,
                                        );
                                        return pending && state?.loadingState !== 'DOWNLOADED' ? { ...state, loadingState: 'DOWNLOADING' } : state;
                                    },
                                    subscribe: (listener) => {
                                        const handler = ({ id, state }) => listener(id, state);
                                        tracks.events.on(c.je.ENTITY_CHANGED, handler);
                                        return () => tracks.events.off(c.je.ENTITY_CHANGED, handler);
                                    },
                                },
                                cleanup: undefined,
                            };
                            if (window.pulsesyncApi?.registerNativeTrackDownloads) {
                                registration.cleanup = window.pulsesyncApi.registerNativeTrackDownloads(registration.source);
                            } else {
                                window.__pulseSyncPendingDownloadSource = registration;
                            }
                            return () => {
                                // for PulseSync: BEGIN release the current account local track catalog
                                localRegistration?.cleanup?.();
                                if (localRegistration && window.__pulseSyncPendingLocalTracksSource === localRegistration) delete window.__pulseSyncPendingLocalTracksSource;
                                // for PulseSync: END release the current account local track catalog
                                registration.cleanup?.();
                                if (window.__pulseSyncPendingDownloadSource === registration) delete window.__pulseSyncPendingDownloadSource;
                            };
                        }, [U.tracksController, U.store?.tracks, p.account.data.uid, p.hasPlus, p.isAuthorized, y.isOfflineModeEnabled]),
                        // for PulseSync: END register the native offline downloader for addon operations
                        (0, s.useEffect)(() => {
                            if (L) {
                                var e;
                                (null == (e = U.tracksController) ||
                                    e.getTracksCount().then((e) => {
                                        let t = ((e) => {
                                            if (0 === e) return '0';
                                            if (e > 300) return '>300';
                                            for (let t of Object.keys(S)) if (e < Number(t)) return S[Number(t)];
                                        })(e);
                                        t && K.count({ [E.x.TRACKS_COUNT]: t }, _.l);
                                    }),
                                    (L = !1));
                            }
                        }, [K, U.tracksController]),
                        (0, s.useEffect)(() => {
                            if (!q.isActive && !q.isLoading && void 0 !== p.puid && !m.checkExperiment(N.z.WebNextOfflineDegradation, 'default')) {
                                var e, t;
                                let a = null == (e = m.getExperiment(N.z.WebNextOfflineDegradation)) ? void 0 : e.group,
                                    r = ''.concat(M.c.OfflineDegradation, '_').concat(p.puid),
                                    i = B.get(r);
                                a && a !== i && (null == (t = U.tracksController) || t.clearAll(), B.set(r, a));
                            }
                        }, [q.isActive, q.isLoading, m, B, U, p.puid]),
                        (0, s.useEffect)(() => {
                            var e, t, a;
                            return (
                                null == (e = U.store) || e.tracks.events.on(c.je.ENTITY_CHANGED, j),
                                null == (t = U.store) || t.tracks.events.on(c.je.STATE_CHANGED, z),
                                null == (a = U.tracksController) || a.initState(),
                                () => {
                                    var e, t;
                                    (null == (e = U.store) || e.tracks.events.off(c.je.ENTITY_CHANGED, j),
                                        null == (t = U.store) || t.tracks.events.off(c.je.STATE_CHANGED, z));
                                }
                            );
                        }, [j, z, null == (t = U.store) ? void 0 : t.tracks.events, U.tracksController]),
                        (0, s.useEffect)(() => {
                            var e;
                            return (
                                null == (e = U.network) || e.subscribe(Y),
                                () => {
                                    var e;
                                    null == (e = U.network) || e.unsubscribe(Y);
                                }
                            );
                        }, [Y, U.network, null == (a = U.network) ? void 0 : a.subscribe, null == (i = U.network) ? void 0 : i.unsubscribe]),
                        (0, s.useEffect)(() => {
                            if (q.isActive) return;
                            let e = (0, C.g)(B);
                            y.setOfflineMode(e);
                        }, [q.isActive, B, y]),
                        (0, s.useEffect)(() => {
                            p.account.isNeededToLoad || p.account.isLoading || q.checkDownloads();
                        }, [q, U.tracksController, p.account.isNeededToLoad, p.account.isLoading]),
                        (0, s.useEffect)(() => {
                            p.isAuthorized && !y.isOfflineModeEnabled && (f.isNeededToLoad || f.isRejected) && f.getData();
                        }, [f, y.isOfflineModeEnabled, p.isAuthorized]),
                        (0, r.jsx)(x.h.Provider, { value: U.artistsController, children: (0, r.jsx)(D.m.Provider, { value: U.playlistsController, children: v }) })
                    );
                });
        },
        95062: (e) => {
            e.exports = { button: 'OfflineUserProfile_button__OJntz' };
        },
        95210: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => s });
            var r = a(53548),
                i = a(38860);
            let s = (e) => {
                let t = (0, r.useRef)(!1),
                    a = (0, i.z)();
                (0, r.useEffect)(() => {
                    (e && (null == a || a.disable(), (t.current = !0)), !e && t.current && (null == a || a.enable(), (t.current = !1)));
                }, [e, a]);
            };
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
        97261: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => r });
            var r = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97854: (e, t, a) => {
            'use strict';
            (a.d(t, { RumScript: () => r }), a(88800));
            let r = (e) => {
                let { nonce: t, requestId: a, assetPrefix: r, rumSettings: i } = e;
                return null;
            };
        },
        98427: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => r });
            var r = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
        99295: (e, t, a) => {
            'use strict';
            a.d(t, { SonataProvider: () => ny });
            var r,
                i,
                s,
                n,
                o,
                l,
                u,
                d,
                c,
                h,
                v,
                y,
                p,
                m,
                f,
                g,
                b,
                E,
                _,
                S,
                A,
                P,
                k = a(88800),
                I = a(89622),
                C = a(84961),
                T = a(53548),
                R = a(30282),
                x = a(9519),
                D = a(27277),
                w = a(80629),
                O = a(44349),
                N = a(6801),
                M = a(96922),
                L = a(91121),
                F = a(65345),
                q = a(45361),
                U = a(64485),
                V = a(41039);
            let B = (e) => {
                    var t, a, r, i, s;
                    return {
                        id: String(e.id),
                        name: e.name,
                        various: !!e.various,
                        composer: !1,
                        available: !!(null == (s = null == (t = e.contentRestrictions) ? void 0 : t.available) || s),
                        disclaimers: null == (a = e.contentRestrictions) ? void 0 : a.disclaimers,
                        cover: e.cover ? { uri: e.cover.uri, color: e.cover.color, type: V.Q.PIC, custom: !1 } : void 0,
                        derivedColors: (null == (r = e.cover) ? void 0 : r.color)
                            ? { ...e.cover.derivedColors, average: e.cover.color }
                            : null == (i = e.cover)
                              ? void 0
                              : i.derivedColors,
                        decomposed: [],
                        hasPromotions: !1,
                        ogImage: '',
                        genres: [],
                        ticketsAvailable: !1,
                        links: [],
                        ratings: { week: 0, month: 0, day: 0 },
                        counts: { tracks: 0, directAlbums: 0, alsoAlbums: 0, alsoTracks: 0 },
                    };
                },
                K = new Set([N.M.AGE_18_ICON, N.M.EXPLICIT_ICON, N.M.EXCLAMATION_ICON]),
                W = (e) => {
                    var t, a, r, i, s, n;
                    let o = e.disclaimers.some((e) => {
                            let [t = '', a] = e.split(':', 2);
                            return '' !== a && K.has(t);
                        }),
                        l = e.artists.map(B);
                    return (
                        !l.length && (null == (t = e.ugcArtistName) ? void 0 : t.trim()) && l.push(B({ id: 0, name: e.ugcArtistName })),
                        {
                            id: null != (s = (0, M.d)(e.id)[0]) ? s : e.id,
                            realId: null != (n = (0, M.d)(e.realId)[0]) ? n : e.realId,
                            title: e.title,
                            version: e.versionTitle,
                            available: e.playable,
                            durationMs: e.durationMs,
                            coverUri: null == (a = e.cover) ? void 0 : a.uri,
                            derivedColors: (null == (r = e.cover) ? void 0 : r.color)
                                ? { ...e.cover.derivedColors, average: e.cover.color }
                                : null == (i = e.cover)
                                  ? void 0
                                  : i.derivedColors,
                            trackSource: e.trackSource,
                            contentWarning: o ? L.K.EXPLICIT : void 0,
                            disclaimers: e.disclaimers,
                            type: e.type,
                            pubDate: e.pubDate,
                            lyricsInfo: { hasAvailableTextLyrics: e.lyricsAvailability !== F.s.NONE, hasAvailableSyncLyrics: e.lyricsAvailability === F.s.SYNC },
                            rememberPosition: e.rememberPosition,
                            cutoutCover: e.artistCutoutCover,
                            fade: e.fade,
                            specialAudioResources: e.hasTrailer ? [q.w.SMART_PREVIEW] : [],
                            ugcArtistName: e.ugcArtistName,
                            artists: l,
                            albums: e.album
                                ? [
                                      ((e) => {
                                          var t, a, r, i, s, n, o;
                                          return {
                                              id: e.id,
                                              title: e.title,
                                              coverUri: null == (t = e.cover) ? void 0 : t.uri,
                                              type: void 0 === e.albumType ? void 0 : null != (n = Object.values(U._).find((t) => t === e.albumType)) ? n : U._.UNKNOWN,
                                              available: null == (o = null == (a = e.contentRestrictions) ? void 0 : a.available) || o,
                                              disclaimers: null == (r = e.contentRestrictions) ? void 0 : r.disclaimers,
                                              derivedColors: (null == (i = e.cover) ? void 0 : i.color)
                                                  ? { ...e.cover.derivedColors, average: e.cover.color }
                                                  : null == (s = e.cover)
                                                    ? void 0
                                                    : s.derivedColors,
                                              ogImage: '',
                                              availableForPremiumUsers: !1,
                                              availablePartially: !1,
                                              trackCount: 0,
                                              recent: !1,
                                              veryImportant: !1,
                                              artists: [],
                                              labels: [],
                                              metaType: '',
                                              availableForOptions: [],
                                              availableForMobile: !1,
                                          };
                                      })(e.album),
                                  ]
                                : [],
                        }
                    );
                };
            var G = a(56928);
            !(function (e) {
                ((e.PLAYING = 'playing'), (e.NOT_PLAYING = 'not-playing'));
            })(r || (r = {}));
            let Y = (e) =>
                !!(
                    'object' == typeof e &&
                    e &&
                    'streamProgress' in e &&
                    'object' == typeof e.streamProgress &&
                    e.streamProgress &&
                    'endPositionSec' in e.streamProgress &&
                    'number' == typeof e.streamProgress.endPositionSec
                );
            class j {
                set playId(e) {
                    this.entityPlayId = e;
                }
                get playId() {
                    return this.entityPlayId;
                }
                set addTracksToPlayerTime(e) {
                    this.entityAddTracksToPlayerTime = e;
                }
                get addTracksToPlayerTime() {
                    return this.entityAddTracksToPlayerTime;
                }
                get totalPlayedSeconds() {
                    return (function (e) {
                        let t,
                            a,
                            i = 0,
                            s = [];
                        if (0 !== e.length) {
                            for (let i of (function (e) {
                                let t = [];
                                for (; 0 !== e.length;) {
                                    let a = e.shift();
                                    if (a && a.stage === r.PLAYING) {
                                        let e = t[t.length - 1];
                                        (e && e.stage !== r.NOT_PLAYING) || t.push(a);
                                    } else if (a && a.stage === r.NOT_PLAYING) {
                                        let e = t[t.length - 1];
                                        e && e.stage === r.PLAYING && t.push(a);
                                    }
                                }
                                let a = t[t.length - 1];
                                return (a && a.stage === r.PLAYING && t.push({ stage: r.NOT_PLAYING, perfNow: performance.now(), ts: Date.now() }), t);
                            })(e))
                                (i.stage === r.PLAYING ? (t = i.perfNow) : (a = i.perfNow), t && a && (s.push(a - t), (t = void 0), (a = void 0)));
                            for (let e of s) i += e;
                            return Math.round((i / 1e3 + Number.EPSILON) * 1e3) / 1e3;
                        }
                        return i;
                    })([...this.entityTimeStagesOfPlayback]);
                }
                get timeStagesOfPlayback() {
                    return this.entityTimeStagesOfPlayback;
                }
                saveTimeStageOfPlayback(e) {
                    let t = { stage: e.stage, perfNow: performance.now(), ts: Date.now() };
                    (e.reason && (t.reason = e.reason), this.entityTimeStagesOfPlayback.push(t));
                }
                clearTimeStagesOfPlayback() {
                    this.entityTimeStagesOfPlayback = [];
                }
                get data() {
                    return this.entityData;
                }
                get isAvailable() {
                    return !!('available' in this.entityData.meta && this.entityData.meta.available);
                }
                get isDisliked() {
                    return void 0 !== this.likeStore && this.likeStore.isTrackDisliked(this.entityData.meta.id);
                }
                get isExplicit() {
                    return 'contentWarning' in this.entityData.meta && this.entityData.meta.contentWarning === L.K.EXPLICIT;
                }
                get everFinished() {
                    return Y(this.entityData.meta) ? this.entityData.meta.streamProgress.everFinished : null;
                }
                set everFinished(e) {
                    Y(this.entityData.meta) && null !== e && (this.entityData.meta.streamProgress.everFinished = e);
                }
                hasPlayId() {
                    return '' !== this.playId;
                }
                constructor(e) {
                    ((0, x._)(this, 'entityData', void 0),
                        (0, x._)(this, 'likeStore', void 0),
                        (0, x._)(this, 'entityPlayId', ''),
                        (0, x._)(this, 'entityAddTracksToPlayerTime', ''),
                        (0, x._)(this, 'entityTimeStagesOfPlayback', []),
                        (0, x._)(this, 'mediaElementErrorReloadCounter', 0),
                        (0, x._)(this, 'mediaSourceData', null),
                        (0, x._)(this, 'expectedQuality', null),
                        (0, x._)(this, 'startPosition', null),
                        (0, x._)(this, 'contentType', G.e.AUDIO),
                        (0, x._)(this, 'hidden', !1),
                        (this.entityData = e.data),
                        (this.likeStore = e.likeStore));
                }
            }
            class z extends j {}
            class Q extends j {
                constructor(...e) {
                    (super(...e), (0, x._)(this, 'contentType', G.e.DOWNLOADED_AUDIO));
                }
            }
            class H extends j {}
            class X extends j {
                get isAvailable() {
                    return !1;
                }
                get isDisliked() {
                    return !1;
                }
            }
            var $ = a(39499);
            class J extends $.t {
                constructor(e, { code: t = 'E_ENTITY_FACTORY', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'EntityFactoryException'), Object.setPrototypeOf(this, J.prototype));
                }
            }
            class Z extends j {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, x._)(this, 'contentType', G.e.HLS));
                }
            }
            class ee extends j {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
            }
            class et extends j {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, x._)(this, 'contentType', G.e.CLIP));
                }
            }
            class ea extends j {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, x._)(this, 'contentType', G.e.HLS));
                }
            }
            class er {
                create(e) {
                    let t = null,
                        { data: a } = e;
                    void 0 === a.fromCurrentContext && (a.fromCurrentContext = !0);
                    try {
                        switch (a.type) {
                            case O.R.MusicV2:
                                t = new z({ data: { ...a, type: O.R.Music, meta: W(a.meta) }, likeStore: this.likeStore });
                                break;
                            case O.R.Music:
                                t = new z({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.DownloadedMusic:
                                t = new Q({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.VibeTrack:
                                t = new H({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.Generative:
                                t = new Z({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.SmartPreview:
                                t = new ee({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.Clip:
                                t = new et({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.Radio:
                                t = new ea({ data: a, likeStore: this.likeStore });
                                break;
                            case O.R.Unknown:
                                (a.meta.type, w.S.MUSIC, (t = new z({ data: { ...a, type: O.R.Music }, likeStore: this.likeStore })));
                                break;
                            case D.z4.Unloaded:
                                t = new X({ data: a, likeStore: this.likeStore });
                        }
                    } catch (e) {
                        throw new J('Error while creating entity', { cause: e, data: { type: a.type, meta: a.meta } });
                    }
                    if (null !== t) return t;
                    throw new J('Cannot create entities with nonexistent type', { code: 'E_NONEXISTENT_ENTITY_TYPE', data: { type: a.type, meta: a.meta } });
                }
                constructor(e) {
                    ((0, x._)(this, 'likeStore', void 0), (this.likeStore = e.likeStore));
                }
            }
            var ei = a(23672),
                es = a(18593);
            function en(e, t) {
                let a = [];
                for (let r of e) for (let e of r) a.push({ type: D.z4.Unloaded, meta: e, additional: t });
                return a;
            }
            let eo = (e) => !e.data.trailer && e.data.meta.type === U._.SOUNDSCAPE;
            var el = a(82141);
            class eu extends $.t {
                constructor(e, { code: t = 'E_CONTEXT', name: a, ...r } = {}) {
                    (super(e, { code: t, ...r }),
                        (0, x._)(this, 'name', void 0),
                        (this.name = null != a ? a : 'ContextException'),
                        Object.setPrototypeOf(this, eu.prototype));
                }
            }
            class ed extends D.EX {
                get isCurrentContext() {
                    return this.isCurrent;
                }
                set isCurrentContext(e) {
                    this.isCurrent = e;
                }
                get availableActions() {
                    return this.actions;
                }
                logError(e) {
                    let t,
                        { name: a, message: r = 'Error in YaMusicContext', data: i, cause: s, originalError: n } = e;
                    ((t = n instanceof $.t ? n : new eu(r, { name: a, cause: (0, ei.y0)(s), data: i })),
                        this.logger.error(t, { ...t.data, code: t.code, cause: t.cause, stack: t.stack, message: t.message }));
                }
                constructor({ logger: e }) {
                    (super(),
                        (0, x._)(this, 'isCurrent', !1),
                        (0, x._)(this, 'actions', {
                            moveBackward: new el.cJ(!1),
                            moveForward: new el.cJ(!0),
                            repeat: new el.cJ(null),
                            shuffle: new el.cJ(null),
                            speed: new el.cJ(null),
                        }),
                        (0, x._)(this, 'from', ''),
                        (0, x._)(this, 'utmLink', void 0),
                        (0, x._)(this, 'logger', void 0),
                        (this.logger = e));
                }
            }
            function ec(e, t) {
                return e.map((e) => ({ type: O.R.SmartPreview, meta: e, additional: t }));
            }
            let eh = [D.pM.CONTEXT, D.pM.ONE];
            class ev extends ed {
                loadTrailer() {
                    return this.albumsResource
                        .getTrailer({ albumId: Number(this.contextData.meta.id) })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new eu('Error in AlbumContext', { code: 'E_ALBUM_LOAD_TRAILER', cause: (0, ei.y0)(e), data: { contextId: this.contextData.meta.id } });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    return this.albumsResource
                        .getAlbumWithRichTracks({ albumId: Number(this.contextData.meta.id), resumeStream: !0 })
                        .then((e) => ((this.contextData.meta = e), e))
                        .catch((e) => {
                            throw new eu('Error in AlbumContext', {
                                code: 'E_ALBUM_LOAD_CONTEXT_META',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    return this.contextData.trailer
                        ? this.loadTrailer().then((t) => ec(t.trailer.tracks, e))
                        : this.contextData.meta.volumes
                          ? Promise.resolve(en(this.contextData.meta.volumes, e))
                          : this.loadContextMeta().then((t) => Promise.resolve(en(t.volumes, e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                get availableRepeatModes() {
                    return eo(this) ? eh : void 0;
                }
                canShareQueueModesWith(e) {
                    return !eo(this) || (e instanceof ev && eo(e));
                }
                resolveInitialQueueModes(e) {
                    var t;
                    if (eo(this)) return { repeat: null != (t = e.repeat) ? t : D.pM.CONTEXT, shuffle: !1 };
                }
                get resumeFromIndex() {
                    var e;
                    if ((null == (e = this.contextData.meta.resumeFrom) ? void 0 : e.trackId) && Array.isArray(this.contextData.meta.volumes)) {
                        let e = [].concat(...this.contextData.meta.volumes).findIndex((e) => {
                            var t;
                            return String(e.id) === String(null == (t = this.contextData.meta.resumeFrom) ? void 0 : t.trackId);
                        });
                        if (e >= 0) return e;
                    }
                    return null;
                }
                constructor(e) {
                    (super(e), (0, x._)(this, 'contextData', void 0), (0, x._)(this, 'albumsResource', void 0), (0, x._)(this, 'variables', void 0));
                    let { data: t, albumsResource: a, variables: r } = e;
                    ((this.albumsResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            var ey = a(67960);
            class ep extends ed {
                loadTrailer() {
                    let { uid: e, kind: t } = (0, ey.I)(this.contextData.meta.id);
                    return this.usersResource
                        .getPlaylistTrailer({ userId: e, playlistKind: t })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new eu('Error in PlaylistContext', {
                                code: 'E_PLAYLIST_LOAD_TRAILER',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    let e = this.contextData.meta.uuid,
                        { uid: t, kind: a } = (0, ey.I)(this.contextData.meta.id),
                        r = 3 === a;
                    return (
                        r && void 0 !== e
                            ? this.playlistResource.getPlaylist({ playlistUuid: e, resumeStream: !1, richTracks: !1 })
                            : this.usersResource.getPlaylistWithTracksIds({ userId: t, playlistKind: a, resumeStream: !1, trackMetaType: r ? 'music' : void 0 })
                    )
                        .then((e) => {
                            let t,
                                a,
                                r = { ...e, id: ((t = e.uid), (a = e.kind), ''.concat(t, ':').concat(a)) };
                            return ((this.contextData.meta = r), r);
                        })
                        .catch((e) => {
                            throw new eu('Error in PlaylistContext', {
                                code: 'E_PLAYLIST_LOAD_CONTEXT_META',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    if (this.contextData.trailer) return this.loadTrailer().then((t) => ec(t.trailer.tracks, e));
                    if (this.contextData.meta.tracks) {
                        let t = [];
                        for (let a of this.contextData.meta.tracks) t.push({ type: D.z4.Unloaded, meta: a, additional: e });
                        return Promise.resolve(t);
                    }
                    return this.loadContextMeta().then((t) => {
                        let a = [];
                        for (let r of t.tracks) a.push({ type: D.z4.Unloaded, meta: r, additional: e });
                        return a;
                    });
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e),
                        (0, x._)(this, 'contextData', void 0),
                        (0, x._)(this, 'usersResource', void 0),
                        (0, x._)(this, 'playlistResource', void 0),
                        (0, x._)(this, 'variables', void 0));
                    let { data: t, playlistResource: a, usersResource: r, variables: i } = e;
                    ((this.usersResource = r),
                        (this.playlistResource = a),
                        (this.contextData = t),
                        (this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.variables = i));
                }
            }
            class em extends ed {
                loadTrailer() {
                    return this.artistsResource
                        .getTrailer({ artistId: String(this.contextData.meta.id) })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new eu('Error in ArtistContext', {
                                code: 'E_ARTIST_LOAD_TRAILER',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    return (
                        this.artistsResource
                            .getInfo({ artistId: String(this.contextData.meta.id) })
                            .then((e) => {
                                Object.assign(this.contextData.meta, e);
                            })
                            .catch((e) => {
                                throw new eu('Error in ArtistContext', {
                                    code: 'E_ARTIST_LOAD_CONTEXT_META',
                                    cause: (0, ei.y0)(e),
                                    data: { contextId: this.contextData.meta.id },
                                });
                            }),
                        this.artistsResource
                            .getArtistTrackIds({ artistId: String(this.contextData.meta.id) })
                            .then((e) => ((this.contextData.meta.trackIds = e), this.contextData.meta))
                            .catch((e) => {
                                throw new eu('Error in ArtistContext', {
                                    code: 'E_ARTIST_LOAD_CONTEXT_META',
                                    cause: (0, ei.y0)(e),
                                    data: { contextId: this.contextData.meta.id },
                                });
                            })
                    );
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    if (this.contextData.trailer) return this.loadTrailer().then((t) => ec(t.trailer.tracks, e));
                    if (this.contextData.meta.trackIds) {
                        let t = [];
                        for (let a of this.contextData.meta.trackIds) t.push({ type: D.z4.Unloaded, meta: { id: a }, additional: e });
                        return Promise.resolve(t);
                    }
                    return this.loadContextMeta().then((t) => {
                        let a = [];
                        if (t.trackIds) for (let r of t.trackIds) a.push({ type: D.z4.Unloaded, meta: { id: r }, additional: e });
                        return a;
                    });
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e), (0, x._)(this, 'contextData', void 0), (0, x._)(this, 'artistsResource', void 0), (0, x._)(this, 'variables', void 0));
                    let { data: t, artistsResource: a, variables: r } = e;
                    ((this.artistsResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            var ef = a(41747),
                eg = a(50747);
            let eb = 'user:onyourwave';
            function eE(e) {
                var t;
                let a;
                if (!(a = e.data.type === D.z4.Unloaded ? e.data.meta.id : 'realId' in e.data.meta ? e.data.meta.realId : e.data.meta.id))
                    throw new $.t('Can not create trackId for entity.');
                let r = 'albums' in e.data.meta ? e.data.meta.albums : [];
                return r && (null == (t = r[0]) ? void 0 : t.id) ? ''.concat(a, ':').concat(r[0].id) : String(a);
            }
            function e_() {
                return new Date().toISOString();
            }
            function eS(e) {
                let t,
                    a,
                    r,
                    { entity: i, type: s, from: n } = e;
                'batchId' in i.data && void 0 !== i.data.batchId && (t = i.data.batchId);
                try {
                    switch (s) {
                        case ef.O.RADIO_STARTED:
                            r = { event: { type: s, timestamp: e_(), from: n }, from: n };
                            break;
                        case ef.O.TRACK_STARTED:
                        case ef.O.LIKE:
                        case ef.O.UNLIKE:
                        case ef.O.UNDISLIKE:
                            r = { batchId: t, event: { type: s, timestamp: e_(), trackId: eE(i) }, from: n };
                            break;
                        case ef.O.TRACK_FINISHED:
                            if ((0, eg.$)(i) && i.data.meta.durationMs) {
                                let e = i.data.meta.durationMs / 1e3;
                                a = e % 1 == 0 ? e : Number(e.toFixed(3));
                            }
                            r = {
                                batchId: t,
                                event: { type: s, timestamp: e_(), trackId: eE(i), totalPlayedSeconds: i.totalPlayedSeconds, trackLengthSeconds: a },
                                from: n,
                            };
                            break;
                        case ef.O.SKIP:
                        case ef.O.DISLIKE:
                            r = { batchId: t, event: { type: s, timestamp: e_(), trackId: eE(i), totalPlayedSeconds: i.totalPlayedSeconds }, from: n };
                    }
                    return { feedback: r };
                } catch (e) {
                    return { feedback: void 0, error: e };
                }
            }
            function eA(e, t) {
                if (e === t) return !0;
                let a = [ef.O.SKIP, ef.O.TRACK_FINISHED];
                return a.includes(e) && a.includes(t);
            }
            let eP = new Set([ef.O.LIKE, ef.O.UNLIKE, ef.O.DISLIKE, ef.O.UNDISLIKE]),
                ek = (e) => eP.has(e);
            function eI(e, t) {
                return e.some(
                    (e) =>
                        eA(t.event.type, e.event.type) &&
                        'trackId' in t.event &&
                        'trackId' in e.event &&
                        t.event.trackId === e.event.trackId &&
                        (!ek(e.event.type) || t.event.timestamp === e.event.timestamp),
                );
            }
            var eC = a(5836);
            let eT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
                eR = (e) => eT.test(String(e)),
                ex = (e) => {
                    let { meta: t } = e.data,
                        a = 'trackSource' in t ? t.trackSource : void 0;
                    return void 0 !== a ? a === eC.J.UGC || a === eC.J.OWN_REPLACED_TO_UGC : eR(t.id);
                };
            var eD = a(17055);
            function ew(e) {
                if ((0, eg.$)(e) || (0, eD.b)(e)) return e.data.radioSessionId;
            }
            class eO {
                set afterErrorHook(e) {
                    this.afterError = e;
                }
                storeFeedbacksForWasPlayedTracks(e, t) {
                    for (let i of e)
                        if ((0, eg.$)(i.entity) && i.entity.data.wasPlayed) {
                            var a, r;
                            let { feedback: e, error: s } = eS({ entity: i.entity, type: ef.O.TRACK_STARTED, from: t }),
                                { feedback: n, error: o } = eS({ entity: i.entity, type: ef.O.TRACK_FINISHED, from: t }),
                                l = ew(i.entity);
                            (e || null == (a = this.afterError) || a.promise(new $.t('[VibeContext] Can not create feedback for history vibe track', { cause: s })),
                                n || null == (r = this.afterError) || r.promise(new $.t('[VibeContext] Can not create feedback for history vibe track', { cause: o })),
                                e && n && l && this.sessionStore.storeSessionFeedbacksInHistory([e, n], l));
                        }
                }
                storeDeferredSkip(e) {
                    var t, a, r;
                    let { entity: i, from: s } = e,
                        n = ew(i);
                    if (!n) return !1;
                    let { feedback: o, error: l } = eS({ entity: i, type: ef.O.SKIP, from: s });
                    if (!o) return (null == (t = this.afterError) || t.promise(new $.t('[VibeContext] Cannot create deferred SKIP feedback', { cause: l })), !1);
                    if ('trackId' in o.event && ex(i)) return !1;
                    let u = this.sessionStore.store.get(n);
                    return (
                        !(eI(null != (a = null == u ? void 0 : u.historyFeedbacks) ? a : [], o) || eI(null != (r = null == u ? void 0 : u.feedbacks) ? r : [], o)) &&
                        (this.validateFeedback(o), this.sessionStore.storeSessionFeedbacks(o, n), !0)
                    );
                }
                sendFeedbacksForInactiveSessions() {
                    return this.sendDeferredFeedbacks({ onlyInactiveSessions: !0 });
                }
                sendStoredInMemoryFeedbacks() {
                    let { force: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return this.sendDeferredFeedbacks(void 0, e);
                }
                sendDeferredFeedbacks(e, t) {
                    var a;
                    return (null == (a = this.variables) ? void 0 : a.sendFeedbacksWithTracks) && !t
                        ? Promise.resolve()
                        : this.deferredFeedbacksQueue.prepare(e).then((e) => {
                              var t;
                              return (null == (t = e.sessionsFeedbacks) ? void 0 : t.length)
                                  ? this.rotorResource
                                        .sessionsFeedbacks({ sessions: e.sessionsFeedbacks })
                                        .then(() => this.deferredFeedbacksQueue.commit(e))
                                        .catch((t) => (this.deferredFeedbacksQueue.rollback(e), Promise.reject(t)))
                                  : Promise.resolve();
                          });
                }
                sendFeedback(e) {
                    var t, a, r;
                    let { entity: i, type: s, from: n, session: o, sendWithSessionTracks: l = !1, saveFeedbackToHistory: u = !1 } = e,
                        d = s === ef.O.RADIO_STARTED ? o.radioSessionId : ew(i);
                    if (!d) return Promise.reject(new $.t('Cannot create feedback. No radioSessionId.'));
                    let { feedback: c, error: h } = eS({ entity: i, type: s, from: n });
                    if (!c) return Promise.reject(new $.t('Cannot create feedback', { data: { type: s }, cause: h }));
                    if ('trackId' in c.event && ex(i)) return Promise.resolve();
                    let v = this.sessionStore.store.get(d);
                    return eI(null != (a = null == v ? void 0 : v.historyFeedbacks) ? a : [], c) || eI(null != (r = null == v ? void 0 : v.feedbacks) ? r : [], c)
                        ? Promise.resolve()
                        : (this.validateFeedback(c), (null == (t = this.variables) ? void 0 : t.sendFeedbacksWithTracks) || l)
                          ? (this.sessionStore.storeSessionFeedbacks(c, d), Promise.resolve())
                          : this.rotorResource
                                .sessionFeedback({ radioSessionId: d, feedback: c })
                                .catch((e) => {
                                    try {
                                        this.sessionStore.storeSessionFeedbacks(c, d);
                                    } catch (e) {}
                                    throw e;
                                })
                                .then(() => (u && this.sessionStore.storeSessionFeedbacksInHistory([c], d), Promise.resolve()));
                }
                validateFeedback(e) {
                    let t = [ef.O.TRACK_STARTED, ef.O.TRACK_FINISHED, ef.O.SKIP, ef.O.LIKE, ef.O.UNLIKE, ef.O.DISLIKE, ef.O.UNDISLIKE];
                    if (!e.batchId && t.includes(e.event.type)) {
                        var a;
                        null == (a = this.afterError) || a.promise(new $.t('[VibeContext] No batchId in feedback', { data: { feedback: e } }));
                    }
                }
                constructor({ rotorResource: e, sessionStore: t, deferredFeedbacksQueue: a, variables: r }) {
                    ((0, x._)(this, 'rotorResource', void 0),
                        (0, x._)(this, 'sessionStore', void 0),
                        (0, x._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'afterError', void 0),
                        (this.rotorResource = e),
                        (this.sessionStore = t),
                        (this.deferredFeedbacksQueue = a),
                        (this.variables = r));
                }
            }
            function eN(e) {
                let { targetEntityWasPlayed: t, hasSourceContext: a, targetEntityIndex: r, livePlayableIndex: i, targetEntityIsLastEntity: s, useWaveQueue: n } = e;
                return !1 === n ? !s && t : !s && (t || a || r <= i);
            }
            function eM(e) {
                return e.filter((e) => {
                    if ('string' == typeof e) {
                        let [t] = e.split(':');
                        return !eR(null != t ? t : '');
                    }
                    return !e.ugc;
                });
            }
            let eL = (e, t) => {
                var a;
                let r = [
                    e,
                    null != (a = t.batchId) ? a : 'no-batch',
                    ((e) => {
                        let { type: t } = e.event;
                        return t === ef.O.SKIP || t === ef.O.TRACK_FINISHED ? 'track-ending' : t;
                    })(t),
                    ((e) => {
                        let { event: t } = e;
                        return 'trackId' in t && t.trackId
                            ? t.trackId
                            : 'playable' in t && t.playable
                              ? ''.concat(t.playable.type, ':').concat(t.playable.id)
                              : t.timestamp;
                    })(t),
                ];
                return (ek(t.event.type) && r.push(t.event.timestamp), r.map((e) => encodeURIComponent(e)).join(':'));
            };
            class eF {
                needToReset() {
                    var e;
                    let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    return (
                        (!!t && !!this.terminated) ||
                        (!((null == (e = this.wave) ? void 0 : e.seeds) && 1 === this.wave.seeds.length && this.wave.seeds.includes(eb)) &&
                            Date.now() - this.lastInteractionTime >= 324e5)
                    );
                }
                constructor(e) {
                    ((0, x._)(this, 'radioSessionId', void 0),
                        (0, x._)(this, 'feedbacks', void 0),
                        (0, x._)(this, 'historyFeedbacks', void 0),
                        (0, x._)(this, 'active', void 0),
                        (0, x._)(this, 'lastInteractionTime', void 0),
                        (0, x._)(this, 'wave', void 0),
                        (0, x._)(this, 'acceptedSeeds', void 0),
                        (0, x._)(this, 'descriptionSeed', void 0),
                        (0, x._)(this, 'batchId', void 0),
                        (0, x._)(this, 'pumpkin', void 0),
                        (0, x._)(this, 'terminated', void 0),
                        (this.radioSessionId = e.radioSessionId),
                        (this.feedbacks = e.feedbacks),
                        (this.historyFeedbacks = e.historyFeedbacks),
                        (this.active = e.active),
                        (this.lastInteractionTime = e.lastInteractionTime),
                        (this.wave = e.wave),
                        (this.acceptedSeeds = e.acceptedSeeds),
                        (this.descriptionSeed = e.descriptionSeed),
                        (this.batchId = e.batchId),
                        (this.pumpkin = e.pumpkin),
                        (this.terminated = e.terminated));
                }
            }
            class eq {
                setLastInteractionTime() {
                    this.observableActiveSession.value && (this.observableActiveSession.value.lastInteractionTime = Date.now());
                }
                storeSessionFeedbacksInHistory(e, t) {
                    let a = this.store.get(t);
                    if (a) a.historyFeedbacks.push(...e);
                    else throw new $.t('Can not store history feedback. No session was created in map.');
                }
                storeSessionFeedbacks(e, t) {
                    let a = this.store.get(t);
                    if (a) {
                        var r, i;
                        let s = Array.isArray(e) ? e : [e];
                        (a.feedbacks.push(...s), this.storePersistentFeedbacks(s, t, null != (i = null == (r = a.wave) ? void 0 : r.seeds) ? i : []));
                    } else throw new $.t('Can not store feedbacks for sending. No session was created in map.');
                }
                getSessionFeedbacks(e) {
                    let t = this.store.get(e);
                    if (t) {
                        let e = t.feedbacks;
                        return ((t.feedbacks = []), e);
                    }
                }
                getSessionsFeedbacks() {
                    let e = [];
                    for (let [r, i] of this.store.entries()) {
                        if (i.feedbacks.length) {
                            var t, a;
                            (e.push({ radioSessionId: r, feedbacks: i.feedbacks, seeds: null != (a = null == (t = i.wave) ? void 0 : t.seeds) ? a : [] }),
                                (i.feedbacks = []));
                        }
                        i.feedbacks = [];
                    }
                    return 0 !== e.length ? e : void 0;
                }
                clearStoredFeedbacks() {
                    this.store.clear();
                }
                isDeferredFeedbacksStorageEnabled() {
                    var e;
                    return !!((null == (e = this.variables) ? void 0 : e.enableStoredDeferredFeedbacks) && this.deferredFeedbacksStore);
                }
                storePersistentFeedbacks(e, t, a) {
                    if (!this.isDeferredFeedbacksStorageEnabled()) return;
                    let r = Date.now();
                    Promise.all(
                        e
                            .map((e) => ({ id: eL(t, e), radioSessionId: t, seeds: a, feedback: e, createdAt: r }))
                            .map((e) => {
                                var t;
                                return null == (t = this.deferredFeedbacksStore) ? void 0 : t.storeFeedbackData(e);
                            }),
                    ).catch(() => void 0);
                }
                addActiveSession(e) {
                    let { session: t, feedbacks: a = [] } = e;
                    this.store.forEach((e) => {
                        e.active = !1;
                    });
                    let { radioSessionId: r, wave: i, acceptedSeeds: s, pumpkin: n, batchId: o, descriptionSeed: l, terminated: u } = t,
                        d = new eF({
                            radioSessionId: r,
                            wave: i,
                            acceptedSeeds: s,
                            pumpkin: n,
                            descriptionSeed: l,
                            batchId: o,
                            feedbacks: a,
                            terminated: u,
                            historyFeedbacks: [],
                            active: !0,
                            lastInteractionTime: Date.now(),
                        });
                    (this.store.set(r, d), (this.observableActiveSession.value = d));
                }
                addClonedSession(e) {
                    let { radioSessionId: t, feedbacks: a = [], lastInteractionTime: r } = e;
                    this.store.set(t, new eF({ radioSessionId: t, feedbacks: a, historyFeedbacks: [], active: !1, lastInteractionTime: r }));
                }
                constructor({ variables: e, deferredFeedbacksStore: t }) {
                    ((0, x._)(this, 'store', new Map()),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'deferredFeedbacksStore', void 0),
                        (0, x._)(this, 'observableActiveSession', new el.cJ(void 0)),
                        (this.variables = e),
                        (this.deferredFeedbacksStore = t));
                }
            }
            !(function (e) {
                ((e.CLONED = 'cloned'), (e.RESTORED_TO_DEFAULT_SEED = 'restoredToDefaultSeed'));
            })(i || (i = {}));
            var eU = a(80989);
            function eV(e) {
                let { sequence: t, batchId: a, radioSessionId: r, additional: i } = e,
                    s = [];
                for (let e of t)
                    s.push({
                        type: O.R.VibeTrack,
                        additional: i,
                        batchId: a,
                        radioSessionId: r,
                        meta: { ...e.track, liked: e.liked, trackParameters: e.trackParameters },
                        fromCurrentContext: !0,
                        wasPlayed: !1,
                    });
                return s;
            }
            class eB {
                get aiContentReductionRequestParams() {
                    var e;
                    return (null == (e = this.variables) ? void 0 : e.aiContentReductionEnabled) ? { aiContentReductionEnabled: !0 } : {};
                }
                emitSessionDiagnosticEvent(e) {
                    if (this.onSessionDiagnosticEvent)
                        try {
                            this.onSessionDiagnosticEvent(this.contextData, e());
                        } catch (e) {}
                }
                requestSession(e) {
                    var t;
                    let { operation: a, params: r, request: i, process: s } = e,
                        n = ++this.diagnosticOperationId,
                        o = 'request';
                    this.emitSessionDiagnosticEvent(() => {
                        var e, t;
                        return {
                            operationId: n,
                            timestamp: Date.now(),
                            phase: 'requested',
                            operation: a,
                            request: {
                                queue: null == (e = r.queue) ? void 0 : e.slice(),
                                seeds: null == (t = r.seeds) ? void 0 : t.slice(),
                                radioSessionId: r.radioSessionId,
                                trackToStartFrom: r.trackToStartFrom,
                                includeTracksInResponse: r.includeTracksInResponse,
                                allowExplicit: r.allowExplicit,
                                interactive: r.interactive,
                            },
                        };
                    });
                    let l = i({ ...r, contentType: null == (t = this.variables) ? void 0 : t.contentRestrictionMode }).then(
                        (e) => (
                            (o = 'processing'),
                            this.emitSessionDiagnosticEvent(() => ({
                                operationId: n,
                                timestamp: Date.now(),
                                phase: 'received',
                                response: {
                                    radioSessionId: 'radioSessionId' in e ? e.radioSessionId : r.radioSessionId,
                                    batchId: e.batchId,
                                    seeds: 'wave' in e ? [...e.wave.seeds] : void 0,
                                    trackIds: e.sequence.map((e) => {
                                        let { track: t } = e;
                                        return String(t.id);
                                    }),
                                    terminated: e.terminated,
                                },
                            })),
                            s(e)
                        ),
                    );
                    return (
                        l.then(
                            () => {
                                this.emitSessionDiagnosticEvent(() => ({ operationId: n, timestamp: Date.now(), phase: 'processed' }));
                            },
                            () => {
                                this.emitSessionDiagnosticEvent(() => ({ operationId: n, timestamp: Date.now(), phase: 'failed', stage: o }));
                            },
                        ),
                        l
                    );
                }
                applyNewSession(e) {
                    return (
                        (this.contextData.meta.session = e), (this.contextData.meta.id = (0, eU.f)(e.wave.seeds)), this.sessionStore.addActiveSession({ session: e }), e
                    );
                }
                get needToReset() {
                    var e, t;
                    return !!(null == (t = this.sessionStore.observableActiveSession.value)
                        ? void 0
                        : t.needToReset(null == (e = this.variables) ? void 0 : e.useTerminated));
                }
                sessionClone(e) {
                    let { cloneSessionId: t, queue: a, trackToStartFrom: r, includeTracksInResponse: i, allowExplicit: s, interactive: n } = this.contextData;
                    return t
                        ? this.requestSession({
                              operation: 'clone',
                              params: {
                                  ...this.aiContentReductionRequestParams,
                                  includeWaveModel: !0,
                                  radioSessionId: t,
                                  trackToStartFrom: r,
                                  queue: a,
                                  allowExplicit: s,
                                  includeTracksInResponse: i,
                                  interactive: n,
                                  sessions: e.sessionsFeedbacks,
                              },
                              request: (e) => this.rotorResource.sessionClone(e),
                              process: (t) => this.deferredFeedbacksQueue.commit(e).then(() => this.applyNewSession(t)),
                          }).catch((t) => {
                              throw (this.deferredFeedbacksQueue.rollback(e), new $.t('Error in clone vibe session', { cause: t }));
                          })
                        : Promise.reject(new $.t('Error in clone vibe session. No cloneSessionId'));
                }
                sessionNew(e) {
                    let { seeds: t, queue: a, trackToStartFrom: r, includeTracksInResponse: i, allowExplicit: s, interactive: n } = this.contextData;
                    return this.requestSession({
                        operation: 'new',
                        params: {
                            ...this.aiContentReductionRequestParams,
                            seeds: t,
                            includeWaveModel: !0,
                            trackToStartFrom: r,
                            queue: a,
                            allowExplicit: s,
                            includeTracksInResponse: i,
                            interactive: n,
                            sessions: e.sessionsFeedbacks,
                        },
                        request: (e) => this.rotorResource.sessionNew(e),
                        process: (t) => this.deferredFeedbacksQueue.commit(e).then(() => this.applyNewSession(t)),
                    }).catch((t) => {
                        throw (this.deferredFeedbacksQueue.rollback(e), new $.t('Error in create new vibe session', { cause: t }));
                    });
                }
                createSessionWithSettings(e) {
                    let { seeds: t, rotorQueueParam: a, allowExplicit: r, interactive: i, from: s } = e,
                        { trackToStartFrom: n, includeTracksInResponse: o } = this.contextData;
                    return this.deferredFeedbacksQueue.prepare().then((e) =>
                        this.requestSession({
                            operation: 'settings',
                            params: {
                                ...this.aiContentReductionRequestParams,
                                sessions: e.sessionsFeedbacks,
                                includeTracksInResponse: o,
                                trackToStartFrom: n,
                                seeds: t,
                                queue: a,
                                allowExplicit: r,
                                includeWaveModel: !0,
                                interactive: i,
                            },
                            request: (e) => this.rotorResource.sessionNew(e),
                            process: (t) =>
                                this.deferredFeedbacksQueue
                                    .commit(e)
                                    .then(() => ((this.contextData.meta.allowExplicit = r), s && (this.contextData.from = s), this.applyNewSession(t))),
                        }).catch((t) => {
                            throw (this.deferredFeedbacksQueue.rollback(e), new $.t('Error in create new vibe session with settings', { cause: t }));
                        }),
                    );
                }
                defaultSessionNew(e) {
                    let { rotorQueueParam: t, preparedFeedbacks: a } = e,
                        { includeTracksInResponse: r, allowExplicit: i, queue: s } = this.contextData;
                    return this.requestSession({
                        operation: 'reset',
                        params: {
                            ...this.aiContentReductionRequestParams,
                            sessions: a.sessionsFeedbacks,
                            seeds: [eb],
                            queue: null != t ? t : s,
                            includeWaveModel: !0,
                            allowExplicit: i,
                            includeTracksInResponse: r,
                            interactive: !0,
                        },
                        request: (e) => this.rotorResource.sessionNew(e),
                        process: (e) => this.deferredFeedbacksQueue.commit(a).then(() => this.applyNewSession(e)),
                    }).catch((e) => {
                        throw (this.deferredFeedbacksQueue.rollback(a), new $.t('Error in create new vibe session', { cause: e }));
                    });
                }
                getLoadContextMetaRequest() {
                    let { cloneSessionId: e } = this.contextData;
                    return this.deferredFeedbacksQueue
                        .prepare()
                        .then((t) =>
                            this.needToReset
                                ? ((this.restoreMethod = i.RESTORED_TO_DEFAULT_SEED), this.defaultSessionNew({ preparedFeedbacks: t }))
                                : e
                                  ? ((this.restoreMethod = i.CLONED), this.sessionClone(t))
                                  : this.sessionNew(t),
                        );
                }
                getEntitiesFromDefaultSessionNew(e) {
                    let t = { from: this.contextData.from, utmLink: this.contextData.utmLink };
                    return this.deferredFeedbacksQueue
                        .prepare()
                        .then((t) => this.defaultSessionNew({ rotorQueueParam: e, preparedFeedbacks: t }))
                        .then((e) => {
                            let { batchId: a, sequence: r, radioSessionId: i } = e;
                            return eV({ batchId: a, sequence: r, radioSessionId: i, additional: t });
                        });
                }
                getEntitiesFromCurrentSession(e) {
                    var t, a;
                    if (!this.contextData.meta.session) return Promise.reject(new $.t('Cannot get next vibe tracks. No session'));
                    let {
                            meta: { session: r },
                        } = this.contextData,
                        i = { from: this.contextData.from, utmLink: this.contextData.utmLink },
                        { radioSessionId: s } = r,
                        n = null != (a = null == (t = this.variables) ? void 0 : t.sendFeedbacksWithTracks) && a;
                    return this.deferredFeedbacksQueue.prepare(n ? void 0 : { radioSessionId: s }).then((t) => {
                        var a, r;
                        let o = n ? { sessions: t.sessionsFeedbacks } : { feedbacks: null == (r = t.sessionsFeedbacks) || null == (a = r[0]) ? void 0 : a.feedbacks };
                        return this.requestSession({
                            operation: 'tracks',
                            params: { ...this.aiContentReductionRequestParams, radioSessionId: s, queue: e, ...o },
                            request: (e) => this.rotorResource.sessionTracks(e),
                            process: (e) =>
                                this.deferredFeedbacksQueue.commit(t).then(() => {
                                    let { batchId: t, sequence: a, terminated: r } = e,
                                        n = eV({ batchId: t, sequence: a, radioSessionId: s, additional: i });
                                    return (
                                        this.sessionStore.observableActiveSession.value && (this.sessionStore.observableActiveSession.value.terminated = r),
                                        (this.contextData.meta.sessionTracks = e),
                                        (this.contextData.meta.sessionTracks.sequence = []),
                                        n
                                    );
                                }),
                        }).catch(
                            (e) => (
                                this.deferredFeedbacksQueue.rollback(t),
                                Promise.reject(new $.t('Error in getting next vibe tracks from current session', { cause: e }))
                            ),
                        );
                    });
                }
                getEntitiesFromNextSequence(e) {
                    Promise.resolve([]);
                    return (this.needToReset ? this.getEntitiesFromDefaultSessionNew(e) : this.getEntitiesFromCurrentSession(e)).then((e) => e);
                }
                getEntitiesFromInitialSequence() {
                    if (!this.contextData.meta.session) return [];
                    let e = { from: this.contextData.from, utmLink: this.contextData.utmLink },
                        { batchId: t, sequence: a, radioSessionId: r } = this.contextData.meta.session,
                        i = eV({ batchId: t, sequence: a, radioSessionId: r, additional: e });
                    return ((this.contextData.meta.session.sequence = []), i);
                }
                constructor({ contextData: e, rotorResource: t, sessionStore: a, deferredFeedbacksQueue: r, variables: i, onSessionDiagnosticEvent: s }) {
                    ((0, x._)(this, 'contextData', void 0),
                        (0, x._)(this, 'onSessionDiagnosticEvent', void 0),
                        (0, x._)(this, 'diagnosticOperationId', 0),
                        (0, x._)(this, 'rotorResource', void 0),
                        (0, x._)(this, 'sessionStore', void 0),
                        (0, x._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, x._)(this, 'timeOfLastInteractionWithVibe', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'restoreMethod', void 0),
                        (this.contextData = e),
                        (this.onSessionDiagnosticEvent = s),
                        (this.rotorResource = t),
                        (this.sessionStore = a),
                        (this.deferredFeedbacksQueue = r),
                        (this.variables = i),
                        (this.timeOfLastInteractionWithVibe = e.timeOfLastInteractionWithVibe ? e.timeOfLastInteractionWithVibe : Date.now()));
                }
            }
            function eK(e, t, a) {
                let r = void 0 !== a ? a : t;
                return eM(e.slice(r, r + 2));
            }
            function eW(e, t) {
                let a = null,
                    r = null;
                for (let i = e.length - 1; i >= 0; i--) {
                    let s = e[i];
                    if (!s || !(0, eg.$)(s.entity)) continue;
                    let { entity: n, sourceContext: o } = s;
                    if (!o) {
                        if (n.data.wasPlayed || t === i) break;
                        ((a = s), (r = i));
                    }
                }
                let i = null !== r ? r + 1 : e.length;
                return { vibeHistory: e.slice(0, i), firstNotPlayedVibeEntity: a, firstNotPlayedVibeEntityIndex: r };
            }
            function eG(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    { entityList: a, livePlayableIndex: r, index: i } = e;
                return t
                    ? eK(
                          a.value.map((e) => eE(e.entity)),
                          i.value,
                          r.value,
                      )
                    : eM(
                          (function (e, t) {
                              let { vibeHistory: a } = eW(e, t);
                              return a.filter((e) => !ex(e.entity)).map((e) => eE(e.entity));
                          })(a.value, i.value),
                      ).slice(-100);
            }
            class eY {
                storeFeedbackData() {
                    return Promise.resolve();
                }
                getStoredFeedbacksData() {
                    return Promise.resolve([]);
                }
                deleteFeedbacksData() {
                    return Promise.resolve();
                }
                deleteFeedbacksBySessionFeedbacks() {
                    return Promise.resolve();
                }
                isAvailable() {
                    return !1;
                }
                openDatabase() {
                    return Promise.resolve();
                }
                deleteDatabase() {
                    return Promise.resolve();
                }
                setErrorLogger() {}
            }
            class ej {
                prepare() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        t = this.runtimeState.prepareLock.catch(() => void 0).then(() => this.prepareInternal(e));
                    return (
                        (this.runtimeState.prepareLock = t.then(
                            () => void 0,
                            () => void 0,
                        )),
                        t
                    );
                }
                commit(e) {
                    if ((this.storeMemoryFeedbacksInHistory(e.memorySessionsFeedbacks), !this.deferredFeedbacksStore))
                        return (this.releaseStoredFeedbackIdsClaim(e.claimedStoredFeedbackIds), Promise.resolve());
                    let t = this.getPersistentCleanupRequests(e);
                    return t.length
                        ? Promise.all(t)
                              .then(() => {
                                  this.releaseStoredFeedbackIdsClaim(e.claimedStoredFeedbackIds);
                              })
                              .catch((e) => {
                                  var t;
                                  null == (t = this.logger) || t.error('[DeferredFeedbacksQueue] Error while deleting sent feedbacks', { error: e });
                              })
                        : (this.releaseStoredFeedbackIdsClaim(e.claimedStoredFeedbackIds), Promise.resolve());
                }
                rollback(e) {
                    (this.restoreMemoryFeedbacks(e.memorySessionsFeedbacks), this.releaseStoredFeedbackIdsClaim(e.claimedStoredFeedbackIds));
                }
                prepareInternal(e) {
                    let t = this.prepareMemorySessionsFeedbacks(e),
                        a = this.claimMemorySessionsFeedbacks(t);
                    return this.prepareStoredFeedbacks(e).then((e) => {
                        this.claimStoredFeedbacks(e);
                        let r = [...a, ...e.map((e) => e.id)];
                        return {
                            memorySessionsFeedbacks: t,
                            storedFeedbacks: e,
                            claimedStoredFeedbackIds: r,
                            sessionsFeedbacks: this.mergeSessionsFeedbacks(t, this.groupStoredFeedbacksBySession(e)),
                        };
                    });
                }
                prepareMemorySessionsFeedbacks(e) {
                    let { radioSessionId: t, onlyInactiveSessions: a } = e;
                    if (a) return this.prepareInactiveMemorySessionsFeedbacks();
                    if (!t) return this.sessionStore.getSessionsFeedbacks();
                    let r = this.sessionStore.getSessionFeedbacks(t);
                    if (null == r ? void 0 : r.length) return [{ radioSessionId: t, seeds: this.getSessionSeeds(t), feedbacks: r }];
                }
                prepareStoredFeedbacks(e) {
                    var t, a, r;
                    let { radioSessionId: i, onlyInactiveSessions: s } = e;
                    return ((null == (t = this.variables) ? void 0 : t.enableStoredDeferredFeedbacks) ||
                        (null == (a = this.variables) ? void 0 : a.shouldDeleteDeferredFeedbacksObjectStore)) &&
                        this.deferredFeedbacksStore
                        ? (this.deferredFeedbacksStore.setErrorLogger((e) => {
                              var t;
                              null == (t = this.logger) || t.error('[DeferredFeedbacksStore] Error', { error: e });
                          }),
                          null == (r = this.variables) ? void 0 : r.shouldDeleteDeferredFeedbacksObjectStore)
                            ? this.deferredFeedbacksStore
                                  .deleteDatabase()
                                  .then(() => [])
                                  .catch((e) => {
                                      var t;
                                      return (null == (t = this.logger) || t.error('[DeferredFeedbacksStore] Error while deleting database', { error: e }), []);
                                  })
                            : this.deferredFeedbacksStore
                                  .openDatabase()
                                  .then(() =>
                                      ((e, t) => {
                                          if (!e.isAvailable()) return Promise.resolve({ storedFeedbacks: [] });
                                          let a = Date.now();
                                          return e.getStoredFeedbacksData(t, a).then((e) =>
                                              e.length
                                                  ? {
                                                        storedFeedbacks: e,
                                                        sessionsFeedbacks: ((e) => {
                                                            let t = new Map();
                                                            for (let a of e) {
                                                                let e = t.get(a.radioSessionId);
                                                                if (e) {
                                                                    e.feedbacks.push(a.feedback);
                                                                    continue;
                                                                }
                                                                t.set(a.radioSessionId, { radioSessionId: a.radioSessionId, seeds: a.seeds, feedbacks: [a.feedback] });
                                                            }
                                                            return Array.from(t.values());
                                                        })(e),
                                                    }
                                                  : { storedFeedbacks: e },
                                          );
                                      })(this.deferredFeedbacksStore),
                                  )
                                  .then((e) => {
                                      let { storedFeedbacks: t } = e;
                                      return t.filter((e) => {
                                          var t;
                                          let a = !i || e.radioSessionId === i,
                                              r = !s || (null == (t = this.sessionStore.store.get(e.radioSessionId)) ? void 0 : t.active) === !1;
                                          return a && r && !this.runtimeState.claimedStoredFeedbackIds.has(e.id);
                                      });
                                  })
                                  .catch((e) => {
                                      var t;
                                      return (null == (t = this.logger) || t.error('[DeferredFeedbacksStore] Error while preparing stored feedbacks', { error: e }), []);
                                  })
                        : Promise.resolve([]);
                }
                claimStoredFeedbacks(e) {
                    for (let t of e) this.runtimeState.claimedStoredFeedbackIds.add(t.id);
                }
                claimMemorySessionsFeedbacks(e) {
                    if (!this.shouldUseStoredFeedbacks() || !e) return [];
                    let t = [];
                    for (let a of e)
                        for (let e of a.feedbacks) {
                            let r = eL(a.radioSessionId, e);
                            (this.runtimeState.claimedStoredFeedbackIds.add(r), t.push(r));
                        }
                    return t;
                }
                releaseStoredFeedbackIdsClaim(e) {
                    if (e) for (let t of e) this.runtimeState.claimedStoredFeedbackIds.delete(t);
                }
                getPersistentCleanupRequests(e) {
                    if (!this.deferredFeedbacksStore) return [];
                    let t = [];
                    if ((e.storedFeedbacks.length && t.push(this.deferredFeedbacksStore.deleteFeedbacksData(e.storedFeedbacks)), this.shouldUseStoredFeedbacks())) {
                        var a;
                        for (let r of null != (a = e.memorySessionsFeedbacks) ? a : [])
                            t.push(this.deferredFeedbacksStore.deleteFeedbacksBySessionFeedbacks({ radioSessionId: r.radioSessionId, feedbacks: r.feedbacks }));
                    }
                    return t;
                }
                shouldUseStoredFeedbacks() {
                    var e;
                    return !!((null == (e = this.variables) ? void 0 : e.enableStoredDeferredFeedbacks) && this.deferredFeedbacksStore);
                }
                groupStoredFeedbacksBySession(e) {
                    let t = new Map();
                    for (let a of e) {
                        let e = t.get(a.radioSessionId);
                        if (e) {
                            this.addFeedbacks(e.feedbacks, [a.feedback]);
                            continue;
                        }
                        t.set(a.radioSessionId, { radioSessionId: a.radioSessionId, seeds: a.seeds, feedbacks: [a.feedback] });
                    }
                    let a = Array.from(t.values());
                    return a.length ? a : void 0;
                }
                mergeSessionsFeedbacks(e, t) {
                    let a = [],
                        r = (e) => {
                            if (e)
                                for (let t of e) {
                                    let e = a.find((e) => e.radioSessionId === t.radioSessionId);
                                    if (e) {
                                        this.addFeedbacks(e.feedbacks, t.feedbacks);
                                        continue;
                                    }
                                    let r = [];
                                    (this.addFeedbacks(r, t.feedbacks), a.push({ radioSessionId: t.radioSessionId, seeds: t.seeds, feedbacks: r }));
                                }
                        };
                    return (r(e), r(t), a.length ? a : void 0);
                }
                addFeedbacks(e, t) {
                    for (let a of t) eI(e, a) || e.push(a);
                }
                storeMemoryFeedbacksInHistory(e) {
                    if (e) for (let t of e) this.sessionStore.storeSessionFeedbacksInHistory(t.feedbacks, t.radioSessionId);
                }
                restoreMemoryFeedbacks(e) {
                    if (e)
                        for (let t of e) {
                            let e = this.sessionStore.store.get(t.radioSessionId);
                            if (e) {
                                e.feedbacks.push(...t.feedbacks);
                                continue;
                            }
                            this.sessionStore.storeSessionFeedbacks(t.feedbacks, t.radioSessionId);
                        }
                }
                getSessionSeeds(e) {
                    var t, a, r;
                    return null != (r = null == (a = this.sessionStore.store.get(e)) || null == (t = a.wave) ? void 0 : t.seeds) ? r : [];
                }
                prepareInactiveMemorySessionsFeedbacks() {
                    let e = [];
                    for (let r of this.sessionStore.store.values()) {
                        var t, a;
                        !r.active &&
                            r.feedbacks.length &&
                            (e.push({ radioSessionId: r.radioSessionId, seeds: null != (a = null == (t = r.wave) ? void 0 : t.seeds) ? a : [], feedbacks: r.feedbacks }),
                            (r.feedbacks = []));
                    }
                    return e.length ? e : void 0;
                }
                getRuntimeState(e) {
                    if (!e) return this.createRuntimeState();
                    let t = ej.runtimeStateByStore.get(e);
                    if (t) return t;
                    let a = this.createRuntimeState();
                    return (ej.runtimeStateByStore.set(e, a), a);
                }
                createRuntimeState() {
                    return { prepareLock: Promise.resolve(), claimedStoredFeedbackIds: new Set() };
                }
                constructor({ sessionStore: e, variables: t, deferredFeedbacksStore: a, logger: r }) {
                    ((0, x._)(this, 'sessionStore', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'deferredFeedbacksStore', void 0),
                        (0, x._)(this, 'logger', void 0),
                        (0, x._)(this, 'runtimeState', void 0),
                        (this.sessionStore = e),
                        (this.variables = t),
                        (this.deferredFeedbacksStore = a),
                        (this.logger = r),
                        (this.runtimeState = this.getRuntimeState(a)));
                }
            }
            (0, x._)(ej, 'runtimeStateByStore', new WeakMap());
            class ez extends ed {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    ((this.afterErrorHook = t.afterError),
                        (this.feedbacksController.afterErrorHook = t.afterError),
                        t.beforeDestroy.tapPromise('VibeContext', () => {
                            var e;
                            return (null == (e = this.variables) ? void 0 : e.sendDeferredFeedbacksOnDestroy)
                                ? this.feedbacksController.sendStoredInMemoryFeedbacks({ force: !0 }).catch((e) => {
                                      this.logVibeError({ message: 'Error while sending stored in-memory vibe feedbacks on destroy', cause: e });
                                  })
                                : Promise.resolve();
                        }),
                        t.beforeContextSet.tap('VibeContext', () => {
                            var e, t, r;
                            if (!this.isCurrentContext) return;
                            let i = a.state.queueState.currentEntity.value;
                            if (!i) return;
                            let s = this.contextData.meta.session,
                                n = !!(null == (e = this.variables) ? void 0 : e.sendFeedbacksWithTracks);
                            if (!s) {
                                (this.logVibeError({ message: 'Cannot send feedbacks on context switch. No session' }), n || this.sessionStore.clearStoredFeedbacks());
                                return;
                            }
                            (this.feedbacksController.storeDeferredSkip({ entity: i.entity, from: this.contextData.from }),
                                (!n ||
                                    null == (t = this.variables) ||
                                    !t.enableStoredDeferredFeedbacks ||
                                    (null == (r = this.variables) ? void 0 : r.shouldDeleteDeferredFeedbacksObjectStore)) &&
                                    this.feedbacksController
                                        .sendStoredInMemoryFeedbacks({ force: n })
                                        .then(() => {
                                            n || this.sessionStore.clearStoredFeedbacks();
                                        })
                                        .catch((e) => {
                                            this.logVibeError({ message: 'Error while sending vibe feedbacks on context switch', cause: e });
                                        }));
                        }),
                        t.afterSetupQueue.tap('VibeContext', () => {
                            if (!this.isCurrentContext || !this.sessionController.restoreMethod) return;
                            let { value: e } = a.state.queueState.entityList;
                            if ((this.feedbacksController.storeFeedbacksForWasPlayedTracks(e.slice(0, -1), this.from), this.contextData.meta.session)) {
                                let e = this.sessionController.getEntitiesFromInitialSequence();
                                a.injectLast({ entitiesData: e });
                            }
                            ((this.sessionController.timeOfLastInteractionWithVibe = Date.now()), this.sessionStore.setLastInteractionTime());
                        }),
                        t.afterMediaStartPlaying.tapPromise('VibeContext', () =>
                            this.isCurrentContext && this.contextData.meta.session
                                ? new Promise((e) => {
                                      let t = a.state.queueState.currentEntity.value;
                                      if (!t) return void e();
                                      let { entity: r } = t;
                                      (this.isVibeStarted
                                          ? this.sendFeedback({ type: ef.O.TRACK_STARTED, entity: r, saveFeedbackToHistory: !0 })
                                          : (this.sendFeedback({ type: ef.O.RADIO_STARTED, entity: r }).then(() => {
                                                this.sendFeedback({ type: ef.O.TRACK_STARTED, entity: r, saveFeedbackToHistory: !0 });
                                            }),
                                            (this.isVibeStarted = !0)),
                                          e());
                                  })
                                : Promise.resolve(),
                        ),
                        t.beforeFindPlayableEntityIndex.tapPromise('VibeContext', async (e) => {
                            if (!this.isCurrentContext) return;
                            let t =
                                e.method === D.So.AUTO_MOVE_FORWARD ||
                                e.method === D.So.ERROR_MOVE_FORWARD ||
                                e.method === D.So.MOVE_FORWARD ||
                                e.method === D.So.DISLIKE_MOVE_FORWARD;
                            if (t && this.refreshPromise && (await this.refreshPromise, !this.isCurrentContext)) return;
                            let r = Promise.resolve();
                            switch (e.method) {
                                case D.So.AUTO_MOVE_FORWARD:
                                case D.So.ERROR_MOVE_FORWARD:
                                    r = this.onAutoMoveForward(a);
                                    break;
                                case D.So.MOVE_FORWARD:
                                case D.So.DISLIKE_MOVE_FORWARD:
                                    r = this.onMoveForward(a, e.method);
                                    break;
                                case D.So.MOVE_BACKWARD:
                                    r = this.onMoveBackward(a);
                                    break;
                                case D.So.SET_INDEX:
                                    r = this.onSetIndex(a, e.indexToChangeOn);
                            }
                            return r.finally(async () => {
                                (t && this.refreshPromise && (await this.refreshPromise),
                                    (this.sessionController.timeOfLastInteractionWithVibe = Date.now()),
                                    this.sessionStore.setLastInteractionTime());
                            });
                        }),
                        t.beforeInject.tap('VibeContext', (e) => {
                            var t;
                            if (!this.isCurrentContext || !e.sourceContext) return e;
                            let a = (function (e) {
                                let { position: t, livePlayableIndex: a, entityList: r, useWaveQueue: i } = e;
                                if ('number' != typeof a || !i) return t;
                                let s = (function (e, t) {
                                        if (void 0 === e) return 0;
                                        let a = 0;
                                        for (let i = t + 1; i < e.length; i++) {
                                            var r;
                                            (null == (r = e[i]) ? void 0 : r.sourceContext) && (a += 1);
                                        }
                                        return a;
                                    })(r, a),
                                    n = a + 1 + s;
                                return t > n ? n : t;
                            })({
                                position: e.position,
                                livePlayableIndex: e.livePlayableIndex,
                                entityList: e.entityList,
                                useWaveQueue: null == (t = this.variables) ? void 0 : t.useWaveQueue,
                            });
                            return (
                                (this.sessionController.timeOfLastInteractionWithVibe = Date.now()),
                                this.sessionStore.setLastInteractionTime(),
                                { ...e, calibratedPosition: a }
                            );
                        }),
                        t.afterInject.tap('VibeContext', (e) => {
                            if (!this.isCurrentContext) return e;
                            let { contextEntityPairs: t } = e;
                            for (let e of t)
                                if (((0, eg.$)(e.entity) || (0, eD.b)(e.entity)) && !e.entity.data.fromCurrentContext) {
                                    var r, i;
                                    ((e.entity.data.batchId = ((i = e.entity), 'user-queue-'.concat(i.data.meta.id, '-').concat(Date.now()))),
                                        (e.entity.data.radioSessionId = null == (r = this.contextData.meta.session) ? void 0 : r.radioSessionId));
                                } else a.hooks.afterError.promise(new $.t('Can not manualy set batchId/radioSessionId for '.concat(e.entity.data.type, ' entity.')));
                            return { contextEntityPairs: t };
                        }));
                }
                onContentRestrictionsChange(e) {
                    this.isCurrentContext && this.contextData.meta.session && this.refreshFutureTracks(e).catch((e) => this.logVibeError({ cause: e }));
                }
                get observableActiveSession() {
                    return this.sessionStore.observableActiveSession;
                }
                get isLoadingTracks() {
                    return !!(this.sessionTracksPromise || this.refreshPromise);
                }
                updateMoveForwardAvailability() {
                    this.availableActions.moveForward.value = !!this.contextData.meta.session && !this.isLoadingTracks;
                }
                loadContextMeta() {
                    let {
                        meta: { id: e },
                        cloneSessionId: t,
                    } = this.contextData;
                    if (((this.contextData.queue = this.contextData.queue ? eM(this.contextData.queue) : void 0), t)) {
                        var a;
                        this.sessionStore.addClonedSession({
                            radioSessionId: t,
                            lastInteractionTime: null != (a = this.data.timeOfLastInteractionWithVibe) ? a : Date.now(),
                        });
                    }
                    return this.sessionController.getLoadContextMetaRequest().then((t) => ((this.contextData.trackToStartFrom = void 0), { id: e, session: t }));
                }
                get shouldRemoveNotPlayedVibeTracksByTtl() {
                    return Date.now() - this.sessionController.timeOfLastInteractionWithVibe >= 18e5;
                }
                setSettings(e) {
                    var t, a, r;
                    let i,
                        { seeds: s, queueState: n, allowExplicit: o, interactive: l, from: u } = e;
                    this.contextData.interactive = l;
                    let d = eG(n, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam),
                        c = n.currentEntity.value,
                        h = null != o ? o : n.filterParams.value.allowExplicit;
                    if (null != (r = null == (a = this.variables) ? void 0 : a.batchFeedbacksOnVibeSettingsChange) && r)
                        (c && (0, eg.$)(c.entity) && this.feedbacksController.storeDeferredSkip({ entity: c.entity, from: this.contextData.from }),
                            (i = this.sessionController.createSessionWithSettings({ seeds: s, rotorQueueParam: d, allowExplicit: h, interactive: l, from: u })));
                    else {
                        let e = Promise.resolve();
                        (c && (0, eg.$)(c.entity) && (e = this.sendFeedback({ entity: c.entity, type: ef.O.SKIP })),
                            (i = e.then(() =>
                                this.sessionController.createSessionWithSettings({ seeds: s, rotorQueueParam: d, allowExplicit: h, interactive: l, from: u }),
                            )));
                    }
                    return i
                        .then(() => {
                            var e;
                            ((null == (e = this.variables) ? void 0 : e.sendRadioStartedOnVibeSettingsChange) && (this.isVibeStarted = !1), u && (this.from = u));
                        })
                        .catch((e) => {
                            this.logVibeError({ message: 'Error while setting new vibe settings', cause: e });
                        });
                }
                getContextEntitiesData() {
                    let {
                        meta: { session: e },
                    } = this.contextData;
                    return e
                        ? Promise.resolve(this.sessionController.getEntitiesFromInitialSequence())
                        : this.loadContextMeta().then(() => this.sessionController.getEntitiesFromInitialSequence());
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                logVibeError(e) {
                    var t, a, r;
                    let { message: i, cause: s } = e;
                    null == (a = this.afterErrorHook) ||
                        a.promise(
                            new $.t('[VibeContext] '.concat(i || 'Error in VibeContext'), {
                                cause: s,
                                data: {
                                    contextId: this.contextData.meta.id,
                                    sessionId: null != (r = null == (t = this.contextData.meta.session) ? void 0 : t.radioSessionId) ? r : '',
                                },
                            }),
                        );
                }
                onAutoMoveForward(e) {
                    var t;
                    if (this.sessionTracksPromise || !this.contextData.meta.session) return Promise.resolve();
                    let a = this.onQueueNavigationCommon(e);
                    return this.sendFeedback({
                        type: ef.O.TRACK_FINISHED,
                        entity: null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity,
                        sendWithSessionTracks: !0,
                        saveFeedbackToHistory: !0,
                    }).then(() => {
                        let { index: t, entityList: r } = e.state.queueState,
                            i = t.value === r.value.length - 2,
                            s = t.value === r.value.length - 1;
                        if (!i && !s) return Promise.resolve();
                        let n = this.loadAndAppendNextTracks(e, a);
                        return s ? n : (i && n.catch((e) => this.logVibeError({ cause: e })), Promise.resolve());
                    });
                }
                onMoveForward(e, t) {
                    var a;
                    if (this.sessionTracksPromise || !this.contextData.meta.session) return Promise.resolve();
                    let r = this.onQueueNavigationCommon(e);
                    return (
                        t === D.So.DISLIKE_MOVE_FORWARD
                            ? Promise.resolve()
                            : this.sendFeedback({
                                  type: ef.O.SKIP,
                                  entity: null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity,
                                  sendWithSessionTracks: !0,
                                  saveFeedbackToHistory: !0,
                              })
                    ).then(() => {
                        var t;
                        let { index: a, entityList: i, livePlayableIndex: s } = e.state.queueState,
                            n = a.value === i.value.length - 1,
                            o = a.value + 1,
                            l = e.getEntityByIndex({ index: o }),
                            u = o === i.value.length - 1;
                        if (
                            eN({
                                targetEntityWasPlayed: !!(l && (0, eg.$)(l.entity) && l.entity.data.wasPlayed),
                                hasSourceContext: !!(null == l ? void 0 : l.sourceContext),
                                targetEntityIndex: o,
                                livePlayableIndex: s.value,
                                targetEntityIsLastEntity: u,
                                useWaveQueue: !!(null == (t = this.variables) ? void 0 : t.useWaveQueue),
                            })
                        )
                            return Promise.resolve();
                        this.removeVibeTracksBeforeMoveForward(e);
                        let d = this.loadAndAppendNextTracks(e, r);
                        return n ? d : (d.catch((e) => this.logVibeError({ cause: e })), Promise.resolve());
                    });
                }
                onMoveBackward(e) {
                    this.removeNotPlayedVibeTracksByTtl(e);
                    let t = e.state.queueState.currentEntity.value;
                    if (!t) return Promise.resolve();
                    let { entity: a } = t;
                    return (this.sendFeedback({ entity: a, type: ef.O.SKIP, saveFeedbackToHistory: !0 }), Promise.resolve());
                }
                onSetIndex(e, t) {
                    var a;
                    if (this.sessionTracksPromise || !this.contextData.meta.session) return Promise.resolve();
                    let r = this.onQueueNavigationCommon(e);
                    return this.sendFeedback({
                        type: ef.O.SKIP,
                        entity: null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity,
                        sendWithSessionTracks: !0,
                        saveFeedbackToHistory: !0,
                    }).then(() => {
                        var a;
                        let { index: i, entityList: s, livePlayableIndex: n } = e.state.queueState,
                            o = i.value === s.value.length - 1,
                            l = e.getEntityByIndex({ index: t });
                        if (
                            eN({
                                targetEntityWasPlayed: !!(l && (0, eg.$)(l.entity) && l.entity.data.wasPlayed),
                                hasSourceContext: !!(null == l ? void 0 : l.sourceContext),
                                targetEntityIndex: t,
                                livePlayableIndex: n.value,
                                targetEntityIsLastEntity: t === s.value.length - 1,
                                useWaveQueue: !!(null == (a = this.variables) ? void 0 : a.useWaveQueue),
                            })
                        )
                            return Promise.resolve();
                        this.removeVibeTracksBeforeMoveForward(e);
                        let u = this.loadAndAppendNextTracks(e, r).catch((e) => this.logVibeError({ cause: e }));
                        return o ? u : Promise.resolve();
                    });
                }
                loadAndAppendNextTracks(e, t) {
                    return (
                        this.sessionTracksPromise ||
                            ((this.sessionTracksPromise = this.sendFeedbacksForInactiveSessions()
                                .then(() => this.sessionController.getEntitiesFromNextSequence(t))
                                .then((t) => {
                                    this.isCurrentContext && !this.refreshRequested && e.injectLast({ entitiesData: t });
                                })
                                .finally(() => {
                                    ((this.sessionTracksPromise = null), this.updateMoveForwardAvailability());
                                })),
                            this.updateMoveForwardAvailability()),
                        this.sessionTracksPromise
                    );
                }
                refreshFutureTracks(e) {
                    if (((this.refreshRequested = !0), this.refreshPromise)) return this.refreshPromise;
                    let t = this.sessionTracksPromise;
                    return (
                        (this.refreshPromise = Promise.resolve(t)
                            .catch(() => void 0)
                            .then(async () => {
                                for (; this.refreshRequested && this.isCurrentContext && this.contextData.meta.session;) {
                                    var t;
                                    this.refreshRequested = !1;
                                    let a = e.state.queueState,
                                        r = eG(a, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam);
                                    (this.removeVibeTracksBeforeMoveForward(e, a.livePlayableIndex.value + 1),
                                        await this.loadAndAppendNextTracks(e, r).catch((e) => {
                                            this.logVibeError({ cause: e });
                                        }));
                                }
                            })
                            .finally(() => {
                                ((this.refreshPromise = null), (this.refreshRequested = !1), this.updateMoveForwardAvailability());
                            })),
                        this.updateMoveForwardAvailability(),
                        this.refreshPromise
                    );
                }
                sendFeedbacksForInactiveSessions() {
                    return this.feedbacksController
                        .sendFeedbacksForInactiveSessions()
                        .catch((e) => (this.logVibeError({ message: 'Error while sending feedback for inactive sessions', cause: e }), Promise.resolve()));
                }
                sendFeedback(e) {
                    let { entity: t, type: a, sendWithSessionTracks: r = !1, saveFeedbackToHistory: i = !1 } = e;
                    if (!t) return (this.logVibeError({ message: 'Cannot send feedback. No entity' }), Promise.resolve());
                    let { session: s } = this.contextData.meta;
                    return s
                        ? this.feedbacksController
                              .sendFeedback({ entity: t, type: a, session: s, from: this.contextData.from, sendWithSessionTracks: r, saveFeedbackToHistory: i })
                              .catch((e) => (this.logVibeError({ message: 'Error while sending feedback', cause: e }), Promise.resolve()))
                        : (this.logVibeError({ message: 'Cannot send feedback. No session' }), Promise.resolve());
                }
                calculateLivePlayableIndex(e) {
                    return e.state.queueState.livePlayableIndex.value;
                }
                removeNotPlayedVibeTracksByTtl(e) {
                    let { index: t, entityList: a } = e.state.queueState;
                    if (this.shouldRemoveNotPlayedVibeTracksByTtl) {
                        let r = [];
                        for (let e = t.value + 1; e < a.value.length; e++) {
                            let t = a.value[e];
                            t && (0, eg.$)(t.entity) && !t.entity.data.wasPlayed && r.push(e);
                        }
                        this.remove(e, r);
                    }
                }
                removeVibeTracksBeforeMoveForward(e, t) {
                    var a, r;
                    let { index: i, entityList: s, livePlayableIndex: n } = e.state.queueState;
                    if (!(null != (r = null == (a = this.variables) ? void 0 : a.useWaveQueue) && r)) {
                        let a = this.getPositionsFromStartToEnd(null != t ? t : i.value + 2, s.value.length);
                        this.remove(e, a);
                        return;
                    }
                    let o = t;
                    if (void 0 === o) {
                        let e = this.findNextPlayablePosition(s.value, i.value);
                        if (null === e) return;
                        o = e + 1;
                    }
                    let l = this.getPositionsToRemoveForWaveQueue(s.value, o, n.value);
                    this.remove(e, l);
                }
                findNextPlayablePosition(e, t) {
                    for (let r = t + 1; r < e.length; r++) {
                        var a;
                        if ((null == (a = e[r]) ? void 0 : a.entity.hidden) !== !0) return r;
                    }
                    return null;
                }
                getPositionsToRemoveForWaveQueue(e, t, a) {
                    let r = [];
                    for (let i = t; i < e.length; i++) {
                        let t = e[i],
                            s = i <= a,
                            n = !!(null == t ? void 0 : t.sourceContext);
                        s || n || r.push(i);
                    }
                    return r;
                }
                getPositionsFromStartToEnd(e, t) {
                    let a = [];
                    for (let r = e; r < t; r++) a.push(r);
                    return a;
                }
                onQueueNavigationCommon(e) {
                    var t;
                    let a = eG(e.state.queueState, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam);
                    return (this.removeNotPlayedVibeTracksByTtl(e), a);
                }
                remove(e, t) {
                    ((this.handleAfterEntityRemoveHook = !1), e.remove(t, !0));
                }
                constructor(e) {
                    (super(e),
                        (0, x._)(this, 'contextData', void 0),
                        (0, x._)(this, 'isVibeStarted', !1),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'sessionTracksPromise', null),
                        (0, x._)(this, 'refreshPromise', null),
                        (0, x._)(this, 'refreshRequested', !1),
                        (0, x._)(this, 'feedbacksController', void 0),
                        (0, x._)(this, 'sessionStore', void 0),
                        (0, x._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, x._)(this, 'sessionController', void 0),
                        (0, x._)(this, 'afterErrorHook', void 0),
                        (0, x._)(this, 'handleAfterEntityRemoveHook', !0));
                    let { data: t, rotorResource: a, variables: r, deferredFeedbacksStore: i, logger: s } = e;
                    this.contextData = t;
                    let n = null != i ? i : new eY();
                    ((this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.availableActions.repeat.value = !1),
                        (this.availableActions.shuffle.value = !1),
                        (this.availableActions.moveForward.value = !1),
                        (this.variables = r),
                        (this.sessionStore = new eq({ variables: r, deferredFeedbacksStore: n, logger: s })),
                        (this.deferredFeedbacksQueue = new ej({ sessionStore: this.sessionStore, variables: r, deferredFeedbacksStore: n, logger: s })),
                        (this.feedbacksController = new eO({
                            rotorResource: a,
                            variables: r,
                            sessionStore: this.sessionStore,
                            deferredFeedbacksQueue: this.deferredFeedbacksQueue,
                        })),
                        (this.sessionController = new eB({
                            variables: this.variables,
                            contextData: this.contextData,
                            onSessionDiagnosticEvent: e.onSessionDiagnosticEvent,
                            rotorResource: a,
                            sessionStore: this.sessionStore,
                            deferredFeedbacksQueue: this.deferredFeedbacksQueue,
                        })));
                }
            }
            class eQ extends ed {
                getContextId() {
                    var e, t;
                    let a = null == (t = this.contextData.meta.albums) || null == (e = t[0]) ? void 0 : e.id;
                    return a ? ''.concat(this.contextData.meta.id, ':').concat(a) : String(this.contextData.meta.id);
                }
                loadTrailer() {
                    return this.tracksResource
                        .getTrailer({ trackId: this.getContextId() })
                        .then((e) => ((this.contextData.meta = e.track), e))
                        .catch((e) => {
                            throw new eu('Error in PlaylistContext', { code: 'E_PLAYLIST_LOAD_TRAILER', cause: e, data: { contextId: this.contextData.meta.id } });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    let e = this.getContextId();
                    return this.tracksResource
                        .getTracksMeta({ trackIds: [e], withProgress: !0 })
                        .then((t) => {
                            let a = t[0];
                            if (a) return ((this.contextData.meta = a), a);
                            throw new eu('Error in VariousContext. Track not found', { code: 'E_VARIOUS_LOAD_CONTEXT_META', data: { contextId: e } });
                        })
                        .catch((t) => {
                            throw new eu('Error in VariousContext', { code: 'E_VARIOUS_LOAD_CONTEXT_META', cause: t, data: { contextId: e } });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    return this.contextData.trailer
                        ? this.loadTrailer().then((t) => [{ meta: t.track, type: O.R.SmartPreview, additional: e }])
                        : this.contextData.meta
                          ? Promise.resolve([{ meta: this.contextData.meta, type: O.R.Unknown, additional: e }])
                          : this.loadContextMeta().then((t) => [{ meta: t, type: O.R.Unknown, additional: e }]);
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e), (0, x._)(this, 'contextData', void 0), (0, x._)(this, 'tracksResource', void 0), (0, x._)(this, 'variables', void 0));
                    let { data: t, tracksResource: a, variables: r } = e;
                    ((this.tracksResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            class eH extends $.t {
                constructor(e, { code: t = 'E_CONTEXT_FACTORY', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'ContextFactoryException'), Object.setPrototypeOf(this, eH.prototype));
                }
            }
            var eX = a(73123);
            let e$ = (e) => [{ type: O.R.Generative, meta: e }],
                eJ = 'E_GENERATIVE_RESTART_LIMIT',
                eZ = 'E_GENERATIVE_RESTART_FAILED',
                e0 = new Set([D.QC.PLAY, D.QC.RESUME, D.QC.MEDIA_ELEMENT_ERROR, D.QC.PRE_FETCH]);
            class e1 extends ed {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    (a.state.playerState.status.onChange((e) => {
                        this.isCurrentContext &&
                            e &&
                            (e === D.MT.PLAYING
                                ? (this.isPaused && this.sendFeedback(eX.Q.StreamPlay, a), (this.isPaused = !1))
                                : e === D.MT.PAUSED && (this.sendFeedback(eX.Q.StreamPause, a), (this.isPaused = !0)));
                    }),
                        t.afterError.tap('GenerativeContext', (e) => {
                            let t = e && e instanceof eu && e.code === eJ,
                                r = e && e instanceof eu && e.code === eZ,
                                i = e instanceof D.LI && e0.has(e.code);
                            !t && !r && this.isCurrentContext && i && (this.restartsCount >= 5 || this.restart(a));
                        }));
                }
                loadContextMeta() {
                    return this.rotorResource
                        .getGenerativeInfo({ stationId: String(this.contextData.meta.id) })
                        .then((e) => {
                            let t = { id: String(this.contextData.meta.id), stream: e.stream, ...e.data };
                            return ((this.contextData.meta = t), t);
                        })
                        .catch((e) => {
                            throw new eu('Error GenerativeContext', {
                                code: 'E_GENERATIVE_LOAD_CONTEXT_META',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e;
                    return (null == (e = this.contextData.meta.stream) ? void 0 : e.id)
                        ? Promise.resolve(e$(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(e$(e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                sendFeedback(e, t) {
                    var a;
                    return this.rotorResource
                        .stationFeedback({
                            type: e,
                            stationId: String(this.contextData.meta.id),
                            streamId: String(null == (a = this.contextData.meta.stream) ? void 0 : a.id),
                            timestamp: e_(),
                        })
                        .then((a) => {
                            if (a.reload_stream) {
                                let a = e === eX.Q.TimestampDislike;
                                this.restart(t, a);
                            }
                        });
                }
                restart(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    if (this.restartsCount >= 5) {
                        let t = new eu('Error GenerativeContext', { code: eJ, data: { contextId: this.contextData.meta.id } });
                        return (e.hooks.afterError.promise(t), Promise.reject(t));
                    }
                    return (
                        this.restartsCount++,
                        this.loadContextMeta()
                            .then(() => {
                                let a = t || !this.isPaused;
                                return (t && this.isPaused && (this.isPaused = !1), e.restartContext({ playAfterRestart: a, entitiesData: e$(this.contextData.meta) }));
                            })
                            .catch((t) => {
                                let a = new eu('Error GenerativeContext restart', {
                                    code: eZ,
                                    cause: (0, ei.y0)(t),
                                    data: { contextId: this.contextData.meta.id, restartsCount: this.restartsCount },
                                });
                                throw (e.hooks.afterError.promise(a), a);
                            })
                    );
                }
                constructor(e) {
                    (super(e),
                        (0, x._)(this, 'contextData', void 0),
                        (0, x._)(this, 'rotorResource', void 0),
                        (0, x._)(this, 'isPaused', !1),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'restartsCount', 0));
                    let { data: t, variables: a, rotorResource: r } = e;
                    ((this.rotorResource = r),
                        (this.contextData = t),
                        (this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.availableActions.repeat.value = !1),
                        (this.availableActions.shuffle.value = !1),
                        (this.availableActions.moveBackward.value = !1),
                        (this.availableActions.moveForward.value = !1),
                        (this.variables = a));
                }
            }
            let e5 = (e) => [{ type: O.R.Radio, meta: e }];
            class e3 extends ed {
                apply(e) {}
                loadContextMeta() {
                    return this.radioStationsResource
                        .getStreamBySlug({ stationSlug: String(this.contextData.meta.stationSlug), streamSlug: String(this.contextData.meta.streamSlug) })
                        .then((e) => {
                            let t = {
                                id: this.contextData.meta.id,
                                stationSlug: String(this.contextData.meta.stationSlug),
                                streamSlug: String(this.contextData.meta.streamSlug),
                                manualQualitySourceKey: this.contextData.meta.manualQualitySourceKey,
                                stream: e,
                            };
                            return ((this.contextData.meta = t), t);
                        })
                        .catch((e) => {
                            throw new eu('Error RadioContext', {
                                code: 'E_RADIO_LOAD_CONTEXT_META',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e, t;
                    return (null == (t = this.contextData.meta) || null == (e = t.stream) ? void 0 : e.slug)
                        ? Promise.resolve(e5(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(e5(e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e), (0, x._)(this, 'contextData', void 0), (0, x._)(this, 'radioStationsResource', void 0), (0, x._)(this, 'variables', void 0));
                    let { data: t, variables: a, radioStationsResource: r } = e;
                    ((this.radioStationsResource = r),
                        (this.contextData = t),
                        (this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.availableActions.repeat.value = !1),
                        (this.availableActions.shuffle.value = !1),
                        (this.availableActions.moveBackward.value = !1),
                        (this.availableActions.moveForward.value = !1),
                        (this.variables = a));
                }
            }
            let e8 = (e) => [{ type: O.R.Radio, meta: e }];
            class e4 extends ed {
                apply(e) {}
                loadContextMeta() {
                    return this.radioStreamResource
                        .getByRadioId({ radioId: String(this.contextData.meta.id) })
                        .then((e) => {
                            let t = { id: String(this.contextData.meta.id), ...e };
                            return ((this.contextData.meta = t), t);
                        })
                        .catch((e) => {
                            throw new eu('Error RadioContext', {
                                code: 'E_RADIO_LOAD_CONTEXT_META',
                                cause: (0, ei.y0)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e;
                    return (null == (e = this.contextData.meta) ? void 0 : e.uuid)
                        ? Promise.resolve(e8(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(e8(e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e),
                        (0, x._)(this, 'contextData', void 0),
                        (0, x._)(this, 'radioStreamResource', void 0),
                        (0, x._)(this, 'isPaused', !1),
                        (0, x._)(this, 'restartsCount', 0),
                        (0, x._)(this, 'variables', void 0));
                    let { data: t, variables: a, radioStreamResource: r } = e;
                    ((this.radioStreamResource = r),
                        (this.contextData = t),
                        (this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.availableActions.repeat.value = !1),
                        (this.availableActions.shuffle.value = !1),
                        (this.availableActions.moveBackward.value = !1),
                        (this.availableActions.moveForward.value = !1),
                        (this.variables = a));
                }
            }
            class e2 {
                create(e) {
                    let t = null,
                        { data: a } = e;
                    try {
                        var r, i, s, n, o, l, u, d;
                        switch (a.type) {
                            case es.K.Album:
                                if (!this.albumsResource)
                                    throw new eH('Albums resource is not provided', { code: 'E_ALBUMS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new ev({
                                    data: a,
                                    albumsResource: this.albumsResource,
                                    logger: this.logger,
                                    variables: null == (r = this.variables) ? void 0 : r[es.K.Album],
                                });
                                break;
                            case es.K.Playlist:
                                if (!this.usersResource || !this.playlistResource)
                                    throw new eH('Users and playlist resources are not provided', {
                                        code: 'E_USERS_AND_PLAYLIST_RESOURCES_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new ep({
                                    data: a,
                                    usersResource: this.usersResource,
                                    playlistResource: this.playlistResource,
                                    logger: this.logger,
                                    variables: null == (i = this.variables) ? void 0 : i[es.K.Playlist],
                                });
                                break;
                            case es.K.Artist:
                                if (!this.artistsResource)
                                    throw new eH('Artists resource is not provided', { code: 'E_ARTISTS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new em({
                                    data: a,
                                    artistsResource: this.artistsResource,
                                    logger: this.logger,
                                    variables: null == (s = this.variables) ? void 0 : s[es.K.Artist],
                                });
                                break;
                            case es.K.Vibe:
                                if (!this.rotorResource)
                                    throw new eH('Rotor resource is not provided', { code: 'E_ROTOR_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new ez({
                                    data: a,
                                    rotorResource: this.rotorResource,
                                    logger: this.logger,
                                    variables: null == (n = this.variables) ? void 0 : n[es.K.Vibe],
                                    deferredFeedbacksStore: this.deferredFeedbacksStore,
                                    onSessionDiagnosticEvent: this.onSessionDiagnosticEvent,
                                });
                                break;
                            case es.K.Various:
                                if (!this.tracksResource)
                                    throw new eH('Tracks resource is not provided', { code: 'E_TRACKS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new eQ({
                                    data: a,
                                    tracksResource: this.tracksResource,
                                    logger: this.logger,
                                    variables: null == (o = this.variables) ? void 0 : o[es.K.Various],
                                });
                                break;
                            case es.K.Generative:
                                if (!this.rotorResource)
                                    throw new eH('Rotor resource is not provided', { code: 'E_ROTOR_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new e1({
                                    data: a,
                                    rotorResource: this.rotorResource,
                                    logger: this.logger,
                                    variables: null == (l = this.variables) ? void 0 : l[es.K.Generative],
                                });
                                break;
                            case es.K.Radio:
                                if (!this.radioStationsResource)
                                    throw new eH('Radio stations resource is not provided', {
                                        code: 'E_RADIO_STATIONS_RESOURCE_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new e3({
                                    data: a,
                                    radioStationsResource: this.radioStationsResource,
                                    logger: this.logger,
                                    variables: null == (u = this.variables) ? void 0 : u[es.K.Radio],
                                });
                                break;
                            case es.K.LegacyRadio:
                                if (!this.radioStreamResource)
                                    throw new eH('Radio stream resource is not provided', {
                                        code: 'E_RADIO_STREAM_RESOURCE_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new e4({
                                    data: a,
                                    radioStreamResource: this.radioStreamResource,
                                    logger: this.logger,
                                    variables: null == (d = this.variables) ? void 0 : d[es.K.LegacyRadio],
                                });
                        }
                    } catch (e) {
                        throw new eH('Error while creating context', { cause: (0, ei.y0)(e), data: { type: a.type, meta: a.meta } });
                    }
                    if (null !== t) return t;
                    throw new eH('Cannot create context with nonexistent type', { code: 'E_NONEXISTENT_CONTEXT_TYPE', data: { type: a.type, meta: a.meta } });
                }
                constructor(e) {
                    ((0, x._)(this, 'logger', void 0),
                        (0, x._)(this, 'onSessionDiagnosticEvent', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'albumsResource', void 0),
                        (0, x._)(this, 'usersResource', void 0),
                        (0, x._)(this, 'artistsResource', void 0),
                        (0, x._)(this, 'rotorResource', void 0),
                        (0, x._)(this, 'tracksResource', void 0),
                        (0, x._)(this, 'playlistResource', void 0),
                        (0, x._)(this, 'radioStationsResource', void 0),
                        (0, x._)(this, 'radioStreamResource', void 0),
                        (0, x._)(this, 'deferredFeedbacksStore', void 0));
                    let {
                        variables: t,
                        logger: a,
                        rotorResource: r,
                        usersResource: i,
                        playlistResource: s,
                        tracksResource: n,
                        albumsResource: o,
                        artistsResource: l,
                        radioStreamResource: u,
                        radioStationsResource: d,
                        deferredFeedbacksStore: c,
                    } = e;
                    ((this.albumsResource = null != o ? o : null),
                        (this.artistsResource = null != l ? l : null),
                        (this.rotorResource = null != r ? r : null),
                        (this.usersResource = null != i ? i : null),
                        (this.tracksResource = null != n ? n : null),
                        (this.playlistResource = null != s ? s : null),
                        (this.radioStationsResource = null != d ? d : null),
                        (this.radioStreamResource = null != u ? u : null),
                        (this.variables = t),
                        (this.deferredFeedbacksStore = null != c ? c : new eY()),
                        (this.logger = a),
                        (this.onSessionDiagnosticEvent = e.onSessionDiagnosticEvent));
                }
            }
            var e6 = a(188),
                e7 = a(75596);
            function e9(e) {
                return !!(0, e6.i)(e) && !!e.data.meta.session && e.data.meta.session.wave.type === e7.N.MIX;
            }
            var te = a(6858);
            let tt = (e) => !(0, te.F)(e) || eo(e),
                ta = (e) => {
                    let { meta: t } = e.data;
                    return 'type' in t && 'fade' in t && void 0 !== t.fade && (t.type === w.S.MUSIC || t.type === w.S.SOUNDSCAPE);
                };
            class tr {
                // for PulseSync: BEGIN identify addon replacement playback sources
                get isPulseSyncReplacement() {
                    return Boolean(this.entity.mediaSourceData?.data?.pulseSyncReplacement || window.pulsesyncApi?.getTrackReplacement?.(this.entity.data.meta.id));
                }
                // for PulseSync: END identify addon replacement playback sources

                set positionSec(e) {
                    this.internalPositionSec = e;
                }
                // for PulseSync: BEGIN avoid native mix offsets for replacement sources
                get positionSec() {
                    return void 0 !== this.internalPositionSec
                        ? this.internalPositionSec
                        : !this.isPulseSyncReplacement && e9(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
                          ? this.entity.data.meta.mixFade.inStart
                          : void 0;
                }
                // for PulseSync: END avoid native mix offsets for replacement sources

                // for PulseSync: BEGIN allow replacement tracks outside native mix transitions
                get canBePlayedOnlyWithCrossing() {
                    return !this.isPulseSyncReplacement && e9(this.context);
                }
                // for PulseSync: END allow replacement tracks outside native mix transitions
                canBePlayed(e) {
                    var t;
                    if ((null == (t = this.isAllowedByContentRestrictions) ? void 0 : t.call(this, this.entity.data)) === !1) return !1;
                    let a = 'playDisliked' in this.context.data && void 0 !== this.context.data.playDisliked && this.context.data.playDisliked,
                        { entityChangeMethod: r, index: i } = e,
                        s = a || r === D.So.SET_INDEX || (r === D.So.PLAY_CONTEXT && void 0 !== i),
                        n = r === D.So.SET_INDEX,
                        o = !s && this.entity.isDisliked,
                        l = !n && this.entity.hidden,
                        u = (0, e6.i)(this.context) || !this.entity.isExplicit || !1 !== e.filterParams.allowExplicit;
                    return !!(this.entity.isAvailable && u) && (o ? !!(0, e6.i)(this.context) : !l);
                }
                // for PulseSync: BEGIN custom crossfade parameters for music and uploaded tracks
                getPulseSyncCrossParams() {
                    if (this.isPulseSyncReplacement || e9(this.context) || (0, te.F)(this.context)) return null;
                    const settings = window.nativeSettings?.get?.('modSettings.crossfade');
                    const legacyMode = settings?.enabled === true ? (settings.mode === 'adjust' ? 'adjust' : 'custom') : 'yandex';
                    const mode = ['yandex', 'adjust', 'custom'].includes(settings?.preset) ? settings.preset : legacyMode;
                    if (mode === 'yandex') return null;
                    const { type } = this.entity.data.meta;
                    const uploadedMusic = mode === 'custom' && (type == null || type === w.S.TRACK) && ex(this.entity);
                    if (type !== w.S.MUSIC && !uploadedMusic) return null;
                    if (mode === 'adjust') {
                        const original = this.entity.data.meta.fade;
                        if (!original || ![original.inStart, original.inStop, original.outStart, original.outStop].every(Number.isFinite)) return null;
                        const { inStart, inStop, outStart, outStop } = original;
                        if (inStart < 0 || inStop < inStart || outStart < inStop || outStop < outStart) return null;
                        const offset = (value) => {
                            const seconds = Number(value);
                            return Number.isFinite(seconds) ? Math.min(5, Math.max(-5, seconds)) : 0;
                        };
                        const inOffset = offset(settings.fadeInOffsetSec);
                        const outOffset = offset(settings.fadeOutOffsetSec);
                        if (inOffset === 0 && outOffset === 0 && settings.adjustmentCurve !== 'equalPower') return original;
                        const inDuration = Math.max(0, inStop - inStart + inOffset);
                        const outDuration = Math.max(0, outStop - outStart + outOffset);
                        const total = inDuration + outDuration;
                        const scale = total > outStop - inStart ? (outStop - inStart) / total : 1;
                        return {
                            ...original,
                            inStop: inStart + inDuration * scale,
                            outStart: outStop - outDuration * scale,
                            ...(settings.adjustmentCurve === 'equalPower' ? { pulseSyncCurve: 'equalPower' } : {}),
                        };
                    }
                    const duration = Number(this.entity.data.meta.durationMs) / 1000;
                    if (!Number.isFinite(duration) || duration <= 0) return null;
                    const requested = Number(settings.durationSec);
                    const overlap = Math.min(Number.isFinite(requested) ? Math.min(12, Math.max(1, requested)) : 5, duration / 2);
                    return {
                        inStart: 0,
                        inStop: overlap,
                        outStart: duration - overlap,
                        outStop: duration,
                        pulseSyncCurve: settings.curve === 'linear' ? 'linear' : 'equalPower',
                        pulseSyncCustomDuration: true,
                    };
                }
                // for PulseSync: END custom crossfade parameters for music and uploaded tracks
                // for PulseSync: BEGIN resolve custom crossfade parameters for replacement playback
                getCrossParams() {
                    if (this.isPulseSyncReplacement) return null;
                    // for PulseSync: BEGIN prefer custom parameters outside DJ mixes
                    const custom = this.getPulseSyncCrossParams();
                    if (custom) return custom;
                    // for PulseSync: END prefer custom parameters outside DJ mixes
                    return e9(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
                        ? this.entity.data.meta.mixFade
                        : 'fade' in this.entity.data.meta && void 0 !== this.entity.data.meta.fade
                          ? this.entity.data.meta.fade
                          : null;
                }
                // for PulseSync: END resolve custom crossfade parameters for replacement playback

                // for PulseSync: BEGIN gate native crossfades for replacement playback
                canBeCrossedWith(e) {
                    if (this.isPulseSyncReplacement || e.isPulseSyncReplacement) return false;
                    // for PulseSync: BEGIN allow custom crossfade without server fade metadata
                    if (this.getPulseSyncCrossParams() && e.getPulseSyncCrossParams?.()) return true;
                    // for PulseSync: END allow custom crossfade without server fade metadata
                    return !!tt(this.context) && ta(this.entity) && ta(e.entity);
                }
                // for PulseSync: END gate native crossfades for replacement playback

                // for PulseSync: BEGIN resolve crossfade mode for addon playback
                getFadeMode() {
                    if (this.isPulseSyncReplacement) return D.OQ.NONE;
                    // for PulseSync: BEGIN report custom crossfade mode for playback consumers
                    if (this.getPulseSyncCrossParams()) return D.OQ.CROSSFADE;
                    // for PulseSync: END report custom crossfade mode for playback consumers
                    return e9(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
                        ? D.OQ.MIX
                        : tt(this.context) && ta(this.entity)
                          ? D.OQ.CROSSFADE
                          : D.OQ.NONE;
                }
                // for PulseSync: END resolve crossfade mode for addon playback
                constructor(e, t, a, r) {
                    ((0, x._)(this, 'context', void 0),
                        (0, x._)(this, 'entity', void 0),
                        (0, x._)(this, 'lastChangeMethod', null),
                        (0, x._)(this, 'lastSeekPosition', void 0),
                        (0, x._)(this, 'internalPositionSec', void 0),
                        (0, x._)(this, 'sourceContext', void 0),
                        (0, x._)(this, 'isAllowedByContentRestrictions', void 0),
                        (this.context = e),
                        (this.entity = t),
                        (this.sourceContext = a),
                        (this.isAllowedByContentRestrictions = r));
                }
            }
            class ti {
                createContext(e) {
                    return this.contextFactory.create(e);
                }
                createEntity(e) {
                    return this.entityFactory.create(e);
                }
                createContextEntityPair(e, t, a) {
                    return new tr(e, t, a, this.isAllowedByContentRestrictions);
                }
                constructor(e) {
                    ((0, x._)(this, 'entityFactory', void 0),
                        (0, x._)(this, 'contextFactory', void 0),
                        (0, x._)(this, 'isAllowedByContentRestrictions', void 0),
                        (this.isAllowedByContentRestrictions = e.isAllowedByContentRestrictions),
                        (this.entityFactory = new er(e.entityFactoryParams)),
                        (this.contextFactory = new e2(e.contextFactoryParams)));
                }
            }
            var ts = a(81969);
            let tn = 'deferred-feedbacks';
            class to extends $.t {
                constructor(e, { code: t = 'E_DEFERRED_FEEDBACKS_IDB_STORE', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'DeferredFeedbacksStoreException'), Object.setPrototypeOf(this, to.prototype));
                }
            }
            let tl = (e, t) => (void 0 === e && void 0 === t) || (void 0 !== e && void 0 !== t && e === t),
                tu = (e) => ('trackId' in e.event ? e.event.trackId : void 0),
                td = (e) => {
                    let { event: t } = e;
                    if (!('trackId' in t) || !t.trackId) return 'playable' in t && t.playable ? ''.concat(t.playable.type, ':').concat(t.playable.id) : t.timestamp;
                };
            class tc {
                deleteDatabase() {
                    return window.indexedDB
                        .databases()
                        .then((e) => (e.find((e) => this.idbName === e.name) ? new ts.h(this.idbName).deleteDB({ onBlocked: () => void 0 }) : Promise.resolve()))
                        .catch((e) => {
                            this.logError('Error while deleting database', e);
                        });
                }
                isAvailable() {
                    return this.idbIsAvailable;
                }
                openDatabase() {
                    return (
                        this.idb || (this.idb = this.openIdb({ onBlocked: () => this.onBlockedHandler(), onTerminated: () => this.onTerminatedHandler() })), this.idb
                    );
                }
                setErrorLogger(e) {
                    this.errorLogger = e;
                }
                storeFeedbackData(e) {
                    let t = this.pendingFeedbackIds.has(e.id);
                    return (
                        t || this.pendingFeedbackIds.add(e.id),
                        this.executeTransaction((a) =>
                            a.get(tn, e.id).then((r) =>
                                r || t
                                    ? a.count(tn)
                                    : a
                                          .add(tn, e)
                                          .catch((e) => (this.isConstraintError(e) ? Promise.resolve() : Promise.reject(e)))
                                          .then(() => a.count(tn)),
                            ),
                        )
                            .then((e) =>
                                'number' == typeof e && e > this.storedFeedbacksLimit ? this.deleteOverLimitFeedbacks(e, this.storedFeedbacksLimit) : Promise.resolve(),
                            )
                            .catch((e) => {
                                throw this.generateAndLogError('Saving Deferred Feedback Error', e);
                            })
                            .finally(() => {
                                t || this.pendingFeedbackIds.delete(e.id);
                            })
                    );
                }
                getStoredFeedbacksData(e, t) {
                    return this.executeTransaction(
                        (a) => ('number' == typeof t ? a.getAllFromIndex(tn, 'createdAt', IDBKeyRange.upperBound(t, !0), e) : a.getAll(tn, null, e)),
                        { defaultValue: [] },
                    ).catch((e) => {
                        throw this.generateAndLogError('Error getting Deferred Feedbacks', e);
                    });
                }
                deleteFeedbacksData(e) {
                    return Promise.all(
                        e.map((e) => {
                            let { id: t } = e;
                            return this.executeTransaction((e) => e.delete(tn, t));
                        }),
                    )
                        .then(() => void 0)
                        .catch((e) => {
                            throw this.generateAndLogError('Error deleting Deferred Feedbacks', e);
                        });
                }
                deleteFeedbacksBySessionFeedbacks(e) {
                    let { radioSessionId: t, feedbacks: a } = e;
                    return a.length
                        ? this.iterateByCursor('radioSessionId', t, 'readwrite', (e) =>
                              a.some((a) =>
                                  ((e, t, a) => {
                                      let r = e.feedback;
                                      return (
                                          !(e.radioSessionId !== t || !eA(r.event.type, a.event.type) || (ek(r.event.type) && r.event.timestamp !== a.event.timestamp)) &&
                                          !!tl(r.batchId, a.batchId) &&
                                          !!tl(tu(r), tu(a)) &&
                                          tl(td(r), td(a))
                                      );
                                  })(e.value, t, a),
                              )
                                  ? e.delete()
                                  : Promise.resolve(),
                          ).catch((e) => {
                              throw this.generateAndLogError('Error deleting Deferred Feedbacks by session feedbacks', e);
                          })
                        : Promise.resolve();
                }
                deleteOverLimitFeedbacks(e, t) {
                    let a = e - t;
                    return this.iterateByCursor('createdAt', null, 'readwrite', (e, t) => (t > a ? Promise.resolve() : e.delete()), 'next').catch((e) => {
                        throw this.generateAndLogError('Error deleting overlimit Deferred Feedbacks', e);
                    });
                }
                iterateByCursor() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        a = arguments.length > 2 ? arguments[2] : void 0,
                        r = arguments.length > 3 ? arguments[3] : void 0,
                        i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 'prev',
                        s = 0,
                        n = (e) =>
                            e
                                ? r(e, ++s)
                                      .then(() => e.continue())
                                      .then(n)
                                : Promise.resolve();
                    return this.getCursor(e, t, a, i).then(n);
                }
                onBlockedHandler() {
                    this.closeConnection(this.idb).then(() => {
                        this.idb = this.openIdb({
                            onBlocked: () => {
                                this.closeConnection(this.idb);
                            },
                            onTerminated: () => this.onTerminatedHandler(),
                        });
                    });
                }
                onTerminatedHandler() {
                    ((this.idbIsAvailable = !1),
                        (this.idb = this.openIdb({
                            onBlocked: () => this.onBlockedHandler(),
                            onTerminated: () => {
                                this.idbIsAvailable = !1;
                            },
                        })));
                }
                openIdb(e) {
                    return new ts.h(this.idbName)
                        .openDB(1, {
                            onBlocked: (t, a, r) => {
                                var i;
                                (this.logError('Connection has been blocked'), null == e || null == (i = e.onBlocked) || i.call(e, t, a, r));
                            },
                            onTerminated: () => {
                                var t;
                                (this.logError('Storage has been terminated'), null == e || null == (t = e.onTerminated) || t.call(e));
                            },
                            onUpgrade: (e) => {
                                let t = e.createObjectStore(tn, { keyPath: 'id' });
                                (t.createIndex('radioSessionId', 'radioSessionId', { unique: !1 }), t.createIndex('createdAt', 'createdAt', { unique: !1 }));
                            },
                        })
                        .then((e) => ((this.idbIsAvailable = !0), e))
                        .catch((e) => {
                            ((this.idbIsAvailable = !1), this.logError('Open storage error', e));
                        });
                }
                closeConnection(e) {
                    return ((this.idbIsAvailable = !1), (this.idb = void 0), e)
                        ? e
                              .then((e) => {
                                  e && e.close();
                              })
                              .catch((e) => {
                                  this.logError('Error while try to close connection', e);
                              })
                        : Promise.resolve();
                }
                getCursor() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        a = arguments.length > 2 ? arguments[2] : void 0,
                        r = arguments.length > 3 ? arguments[3] : void 0;
                    return this.executeTransaction(
                        (i) => {
                            let s = i.transaction([tn], a).objectStore(tn);
                            return e ? s.index(e).openCursor(t, r) : s.openCursor(t, r);
                        },
                        { defaultValue: null },
                    );
                }
                executeTransaction(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    return this.idb
                        ? this.idb.then((a) => (a ? e(a) : Promise.resolve(null == t ? void 0 : t.defaultValue)))
                        : Promise.resolve(null == t ? void 0 : t.defaultValue);
                }
                logError(e, t) {
                    var a;
                    let r = this.generateError(e, t);
                    null == (a = this.errorLogger) || a.call(this, r);
                }
                generateAndLogError(e, t) {
                    var a;
                    let r = this.generateError(e, t);
                    return (null == (a = this.errorLogger) || a.call(this, r), r);
                }
                generateError(e, t) {
                    var a;
                    let r = '[IndexedDB]['.concat(this.idbName, '.').concat(tn, ']: ').concat(e),
                        i = String(t);
                    return (
                        (''.concat(t).includes('QuotaExceededError') || /connection.*lost/i.test(''.concat(t))) && this.closeConnection(),
                        new to(r, { data: { originalError: i, storageEstimate: null != (a = this.storageEstimate) ? a : {} } })
                    );
                }
                isConstraintError(e) {
                    return e instanceof DOMException && 'ConstraintError' === e.name;
                }
                constructor(e = 500) {
                    ((0, x._)(this, 'storedFeedbacksLimit', void 0),
                        (0, x._)(this, 'idb', void 0),
                        (0, x._)(this, 'errorLogger', void 0),
                        (0, x._)(this, 'pendingFeedbackIds', new Set()),
                        (0, x._)(this, 'idbIsAvailable', !1),
                        (0, x._)(this, 'idbName', void 0),
                        (0, x._)(this, 'storageEstimate', void 0),
                        (this.storedFeedbacksLimit = e),
                        (() => {
                            var e, t;
                            return (null == (t = window.navigator) || null == (e = t.storage) ? void 0 : e.estimate)
                                ? window.navigator.storage.estimate().catch(() => ({}))
                                : Promise.resolve({});
                        })().then((e) => {
                            this.storageEstimate = e;
                        }),
                        (this.idbName = ''.concat('music_deferred_feedbacks', '_').concat('1.0.0')));
                }
            }
            var th = a(33871);
            // for PulseSync: BEGIN import the saved player volume key for analyser compensation
            var pulseSyncVolumeStorage = a(15253);
            // for PulseSync: END import the saved player volume key for analyser compensation
            class tv {
                // for PulseSync: BEGIN volume-compensated NCS and wave spectrum snapshots
                getNcsSpectrumSnapshot(volumeCompensation) {
                    const graph = this.currentGraph;
                    if (!graph?.analyserNode) return null;
                    this.ncsAnalysers ??= new WeakMap();
                    let analysis = this.ncsAnalysers.get(graph);
                    if (!analysis) {
                        const node = graph.context.createAnalyser();
                        node.fftSize = 4096;
                        node.smoothingTimeConstant = 0.4;
                        graph.analyserNode.connect(node);
                        analysis = {
                            node,
                            buffer: new Float32Array(node.frequencyBinCount),
                        };
                        this.ncsAnalysers.set(graph, analysis);
                    }
                    const { node, buffer } = analysis;
                    const gain = volumeCompensation ?? this.getVolumeCompensation();
                    node.getFloatFrequencyData(buffer);
                    const gainDb = gain > 0 ? 20 * Math.log10(gain) : 0;
                    for (let bin = 0; bin < buffer.length; bin++) {
                        const db = buffer[bin];
                        buffer[bin] = gain > 0 && Number.isFinite(db) ? Math.pow(10, (db - gainDb) / 20) : 0;
                    }
                    return {
                        linearSpectrum: buffer,
                        sampleRate: graph.context.sampleRate,
                        fftSize: node.fftSize,
                    };
                }
                getSpectrumSnapshot(volumeCompensation) {
                    if (!this.currentGraph?.analyserNode) return null;
                    const { context, analyserNode } = this.currentGraph;
                    const length = analyserNode.frequencyBinCount;
                    const frequencies = this.frequencyDomainBuffer.length === length ? this.frequencyDomainBuffer : (this.frequencyDomainBuffer = new Float32Array(length));
                    const spectrum = this.normalizedSpectrum.length === length ? this.normalizedSpectrum : (this.normalizedSpectrum = new Float32Array(length));
                    const gain = volumeCompensation ?? this.getVolumeCompensation();
                    analyserNode.getFloatFrequencyData(frequencies);
                    const gainDb = gain > 0 ? 20 * Math.log10(gain) : 0;
                    const range = analyserNode.maxDecibels - analyserNode.minDecibels;
                    for (let bin = 0; bin < length; bin++) {
                        const db = frequencies[bin];
                        spectrum[bin] = gain > 0 && Number.isFinite(db) ? 255 * Math.max(0, Math.min(1, (db - gainDb - analyserNode.minDecibels) / range)) : 0;
                    }
                    return {
                        spectrum,
                        frequencies,
                        sampleRate: context.sampleRate,
                        fftSize: analyserNode.fftSize,
                    };
                }
                getAverageFrequencies(e, snapshot = this.getSpectrumSnapshot()) {
                    if (null === this.currentGraph) return [];
                    // for PulseSync: BEGIN access graph sample rate for spectrum band calculation
                    let { analyserNode: t, bufferLength: r, context: i } = this.currentGraph;
                    // for PulseSync: END access graph sample rate for spectrum band calculation
                    if (!t) throw new $.t('No analyser node has been created');
                    // for PulseSync: BEGIN read normalized spectrum snapshots for frequency bands
                    const a = snapshot?.spectrum;
                    if (!a) return [];
                    let s = i.sampleRate / t.fftSize,
                        // for PulseSync: END read normalized spectrum snapshots for frequency bands
                        n = 0,
                        o = e.map((e) => {
                            let { low: t, high: a } = e,
                                // for PulseSync: BEGIN clamp frequency-band bin ranges to the analyser buffer
                                i = Math.max(0, Math.min(r - 1, Math.ceil(t / s))),
                                o = Math.max(i, Math.min(r - 1, Math.ceil(a / s) - 1));
                            return (
                                (n = Math.max(n, o)),
                                {
                                    startIndex: i,
                                    endIndex: o,
                                }
                            );
                            // for PulseSync: END clamp frequency-band bin ranges to the analyser buffer
                        }),
                        l = Array(n + 2).fill(0);
                    for (let e = 0; e < n + 1; e++) {
                        var d, u;
                        // for PulseSync: BEGIN normalize spectrum bytes before calculating band energy
                        let t = (null != (d = a[e]) ? d : 0) / 255;
                        // for PulseSync: END normalize spectrum bytes before calculating band energy
                        l[e + 1] = (null != (u = l[e]) ? u : 0) + t;
                    }
                    return o.map((e) => {
                        let { startIndex: t, endIndex: a } = e,
                            r = l[t],
                            i = l[a + 1];
                        return void 0 === r || void 0 === i ? 0 : (i - r) / (a - t + 1);
                    });
                }
                // for PulseSync: END volume-compensated NCS and wave spectrum snapshots
                // for PulseSync: BEGIN volume-compensated and optionally smoothed time-domain and frequency RMS
                getExponentialVolume = (e) => {
                    let t = Math.pow(0.01, 1 - e);
                    return t > 0.01 ? t : 0;
                };
                getVolumeCompensation() {
                    const audioElement = this.currentGraph?.audioElement;
                    if (audioElement?.muted) return 0;
                    if (Number.isFinite(audioElement?.volume)) return Math.max(0, Math.min(1, audioElement.volume));
                    let e = 1;
                    try {
                        e = JSON.parse(window.localStorage.getItem(pulseSyncVolumeStorage.c.YmPlayerVolume))?.value ?? 1;
                    } catch {}
                    return this.getExponentialVolume(e);
                }
                getRMS(volumeCompensation) {
                    if (null === this.currentGraph) return 0;
                    let { analyserNode: t } = this.currentGraph;
                    if (!t) return 0;
                    let a = t.fftSize,
                        i = this.timeDomainBuffer.length === a ? this.timeDomainBuffer : (this.timeDomainBuffer = new Float32Array(a));
                    t.getFloatTimeDomainData(i);
                    let r = 0,
                        n = volumeCompensation ?? this.getVolumeCompensation();
                    for (let e = 0; e < a; e++) {
                        let t = n > 0 && Number.isFinite(i[e]) ? i[e] / n : 0;
                        r += t * t;
                    }
                    let l = 2 * Math.sqrt(r / a);
                    if (window.VIBE_ANIMATION_SMOOTH_DYNAMIC_ENERGY?.() ?? !1) {
                        let e = window.VIBE_ANIMATION_SMOOTH_DYNAMIC_ENERGY_COEFFICIENT?.() ?? 0.2;
                        return ((this._prevTimeRms = void 0 !== this._prevTimeRms ? this._prevTimeRms * (1 - e) + l * e : l), this._prevTimeRms);
                    }
                    return ((this._prevTimeRms = l), l);
                }
                getRMSAlt(volumeCompensation, frequencies) {
                    if (null === this.currentGraph) return 0;
                    let { analyserNode: t } = this.currentGraph;
                    if (!t) return 0;
                    let a = t.frequencyBinCount,
                        i = frequencies;
                    if (i?.length !== a) {
                        i = this.frequencyDomainBuffer.length === a ? this.frequencyDomainBuffer : (this.frequencyDomainBuffer = new Float32Array(a));
                        t.getFloatFrequencyData(i);
                    }
                    let r = 0,
                        n = volumeCompensation ?? this.getVolumeCompensation();
                    for (let e = 0; e < a; e++) {
                        let t = i[e];
                        if (!Number.isFinite(t)) continue;
                        let s = n > 0 ? Math.pow(10, t / 20) / n : 0;
                        r += s * s;
                    }
                    let l = 120 * Math.sqrt(r / a);
                    if (window.VIBE_ANIMATION_SMOOTH_DYNAMIC_ENERGY?.() ?? !1) {
                        let e = window.VIBE_ANIMATION_SMOOTH_DYNAMIC_ENERGY_COEFFICIENT?.() ?? 0.2;
                        return ((this._prevFrequencyRms = void 0 !== this._prevFrequencyRms ? this._prevFrequencyRms * (1 - e) + l * e : l), this._prevFrequencyRms);
                    }
                    return ((this._prevFrequencyRms = l), l);
                }
                // for PulseSync: END volume-compensated and optionally smoothed time-domain and frequency RMS
                constructor({ currentAudioElement: e, graphs: t }) {
                    ((0, x._)(this, 'currentGraph', null),
                        (0, x._)(this, 'graphs', void 0),
                        // for PulseSync: BEGIN initialize reusable analyser buffers and RMS smoothing state
                        (0, x._)(this, 'timeDomainBuffer', new Float32Array()),
                        (0, x._)(this, 'frequencyDomainBuffer', new Float32Array()),
                        (0, x._)(this, 'normalizedSpectrum', new Float32Array()),
                        (0, x._)(this, '_prevTimeRms', void 0),
                        (0, x._)(this, '_prevFrequencyRms', void 0),
                        // for PulseSync: END initialize reusable analyser buffers and RMS smoothing state
                        (this.graphs = t),
                        e.onChange((e) => {
                            let t = this.graphs.find((t) => t.audioElement === e);
                            // for PulseSync: BEGIN reset RMS smoothing when the active audio graph changes
                            this.currentGraph = t ?? null;
                            this._prevTimeRms = void 0;
                            this._prevFrequencyRms = void 0;
                            // for PulseSync: END reset RMS smoothing when the active audio graph changes
                        }));
                    // for PulseSync WebHost: BEGIN expose the current wave analyser to addons
                    this.currentGraph = this.graphs.find((graph) => graph.audioElement === e.value) ?? null;
                    // Both addon taps stay upstream of R128. Keep only scalar properties during track transitions.
                    const maxTimeDomainSize = 32768;
                    const addonAnalysers = new WeakMap();
                    let lastProperties;
                    const getProperties = () => {
                        const node = this.currentGraph?.analyserNode;
                        if (!node) return lastProperties;
                        lastProperties = {
                            fftSize: node.fftSize,
                            maxTimeDomainSize,
                            maxFftSize: maxTimeDomainSize,
                            r128Gain: this.currentGraph.r128GainNode.gain.value,
                            frequencyBinCount: node.frequencyBinCount,
                            minDecibels: node.minDecibels,
                            maxDecibels: node.maxDecibels,
                            smoothingTimeConstant: node.smoothingTimeConstant,
                            sampleRate: node.context.sampleRate,
                        };
                        return lastProperties;
                    };
                    const getAddonAnalyser = (graph, fftSize) => {
                        const wave = graph.analyserNode;
                        if (wave.fftSize === fftSize) return wave;
                        let nodes = addonAnalysers.get(graph);
                        if (!nodes) {
                            nodes = new Map();
                            addonAnalysers.set(graph, nodes);
                        }
                        let node = nodes.get(fftSize);
                        if (!node) {
                            node = graph.context.createAnalyser();
                            node.fftSize = fftSize;
                            node.smoothingTimeConstant = wave.smoothingTimeConstant;
                            wave.connect(node);
                            nodes.set(fftSize, node);
                        }
                        return node;
                    };
                    const readAnalyserData = (method, ArrayType, frequency, fftSize) => {
                        if (
                            fftSize !== undefined &&
                            (!Number.isInteger(fftSize) || fftSize < 32 || fftSize > maxTimeDomainSize || (fftSize & (fftSize - 1)) !== 0)
                        ) {
                            throw new RangeError('FFT size must be a power of two between 32 and 32768');
                        }
                        const graph = this.currentGraph;
                        const node = graph?.analyserNode && (fftSize === undefined ? graph.analyserNode : getAddonAnalyser(graph, fftSize));
                        if (!node) {
                            const size = fftSize !== undefined ? fftSize / 2 : frequency ? lastProperties?.frequencyBinCount : lastProperties?.fftSize;
                            const silence = new ArrayType(size ?? 0);
                            if (frequency && ArrayType === Float32Array) silence.fill(-Infinity);
                            if (!frequency && ArrayType === Uint8Array) silence.fill(128);
                            return silence;
                        }
                        const buffer = new ArrayType(frequency ? node.frequencyBinCount : node.fftSize);
                        node[method](buffer);
                        return buffer;
                    };
                    const waveformBuffers = new WeakMap();
                    const readTimeWindow = (size = this.currentGraph?.analyserNode?.fftSize ?? lastProperties?.fftSize ?? 0) => {
                        if (!Number.isInteger(size) || size < 0 || size > maxTimeDomainSize) {
                            throw new RangeError(`Expected an integer window size between 0 and ${maxTimeDomainSize}`);
                        }
                        const wave = this.currentGraph?.analyserNode;
                        if (!wave || size === 0) return new Float32Array(size);
                        if (size <= wave.fftSize) {
                            const samples = readAnalyserData('getFloatTimeDomainData', Float32Array, false);
                            return samples.length === size ? samples : samples.slice(-size);
                        }
                        const graph = this.currentGraph;
                        const node = getAddonAnalyser(graph, maxTimeDomainSize);
                        let buffer = waveformBuffers.get(node);
                        if (!buffer) {
                            buffer = new Float32Array(node.fftSize);
                            waveformBuffers.set(node, buffer);
                        }
                        node.getFloatTimeDomainData(buffer);
                        return buffer.slice(-size);
                    };
                    window.pulseSyncWebHost?.registerWaveAnalyser?.({
                        isAvailable: () => !!this.currentGraph?.analyserNode,
                        getProperties,
                        getByteFrequencyData: (fftSize) => readAnalyserData('getByteFrequencyData', Uint8Array, true, fftSize),
                        getFloatFrequencyData: (fftSize) => readAnalyserData('getFloatFrequencyData', Float32Array, true, fftSize),
                        getByteTimeDomainData: () => readAnalyserData('getByteTimeDomainData', Uint8Array, false),
                        getFloatTimeDomainData: readTimeWindow,
                    });
                    // for PulseSync WebHost: END expose the current wave analyser to addons
                }
            }
            !(function (e) {
                ((e.IDLE = 'IDLE'), (e.ENABLED = 'ENABLED'), (e.DISABLED = 'DISABLED'));
            })(s || (s = {}));
            class ty {
                enable() {
                    this.state !== s.ENABLED &&
                        (this.graphs.forEach((e) => {
                            e.connectEqualizer();
                        }),
                        (this.state = s.ENABLED));
                }
                disable() {
                    this.state !== s.DISABLED &&
                        (this.graphs.forEach((e) => {
                            e.disconnectEqualizer();
                        }),
                        (this.state = s.DISABLED));
                }
                applyPreset(e) {
                    ((this.preset = e),
                        this.graphs.forEach((t) => {
                            (t.setPreamp(e.preamp), t.setBands(e.frequencies));
                        }));
                }
                addGraphs(e) {
                    let t = e.filter((e) => !this.graphs.includes(e));
                    if (0 === t.length) return;
                    this.graphs.push(...t);
                    let { preset: a } = this;
                    (a &&
                        t.forEach((e) => {
                            (e.setPreamp(a.preamp), e.setBands(a.frequencies));
                        }),
                        this.state === s.ENABLED &&
                            t.forEach((e) => {
                                e.connectEqualizer();
                            }));
                }
                constructor({ preset: e, graphs: t }) {
                    ((0, x._)(this, 'graphs', void 0),
                        (0, x._)(this, 'state', s.DISABLED),
                        (0, x._)(this, 'preset', void 0),
                        (this.graphs = [...t]),
                        e && this.applyPreset(e));
                }
            }
            var tp = (function (e, t, a) {
                var r;
                return function (t) {
                    var a, i, s;
                    return new Worker(
                        (r =
                            r ||
                            ((i = (a = atob(e)).indexOf('\n', 10) + 1),
                            (s = new Blob([a.substring(i) + ''], { type: 'application/javascript' })),
                            URL.createObjectURL(s))),
                        t,
                    );
                };
            })(
                'Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwooZnVuY3Rpb24gKCkgewogICAgJ3VzZSBzdHJpY3QnOwoKICAgIGxldCB0aW1lciA9IG51bGw7CiAgICBmdW5jdGlvbiBvbk1lc3NhZ2UoZSkgewogICAgICAgIHN3aXRjaCAoZS5kYXRhLmNvbW1hbmQpIHsKICAgICAgICAgICAgY2FzZSAnc3RhcnQnOgogICAgICAgICAgICAgICAgc3RhcnQoZS5kYXRhLmludGVydmFsKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICBjYXNlICdzdG9wJzoKICAgICAgICAgICAgICAgIHN0b3AoKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgIH0KICAgIGZ1bmN0aW9uIHN0YXJ0KGludGVydmFsKSB7CiAgICAgICAgc3RvcCgpOwogICAgICAgIHRpbWVyID0gc2VsZi5zZXRJbnRlcnZhbCgoKSA9PiB7CiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSB7CiAgICAgICAgICAgICAgICBtZXNzYWdlOiAndGljaycKICAgICAgICAgICAgfTsKICAgICAgICAgICAgc2VsZi5wb3N0TWVzc2FnZShkYXRhKTsKICAgICAgICB9LCBpbnRlcnZhbCk7CiAgICB9CiAgICBmdW5jdGlvbiBzdG9wKCkgewogICAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkgewogICAgICAgICAgICBzZWxmLmNsZWFySW50ZXJ2YWwodGltZXIpOwogICAgICAgIH0KICAgICAgICB0aW1lciA9IG51bGw7CiAgICB9CiAgICBzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1lc3NhZ2UpOwoKfSkoKTsK',
            );
            class tm {
                init() {
                    try {
                        return ((this.worker = new tp()), this.worker.addEventListener('message', this.onMessage.bind(this)), Promise.resolve());
                    } catch (e) {
                        return (this.destroy(), Promise.reject(e));
                    }
                }
                get isIntervalRunning() {
                    return this.isTrackingInWorker;
                }
                setInterval(e, t) {
                    this.worker && ((this.callback = e), (this.isTrackingInWorker = !0), this.worker.postMessage({ command: 'start', interval: t }));
                }
                clearInterval() {
                    this.worker && ((this.isTrackingInWorker = !1), this.worker.postMessage({ command: 'stop' }));
                }
                onError(e) {
                    this.worker && (this.errorListeners.push(e), this.worker.addEventListener('error', e), this.worker.addEventListener('messageerror', e));
                }
                destroy() {
                    var e;
                    (this.clearInterval(),
                        this.errorListeners.forEach((e) => {
                            var t, a;
                            (null == (t = this.worker) || t.removeEventListener('error', e), null == (a = this.worker) || a.removeEventListener('messageerror', e));
                        }),
                        null == (e = this.worker) || e.terminate(),
                        (this.worker = null));
                }
                onMessage(e) {
                    'tick' === e.data.message && this.callback && this.callback();
                }
                constructor() {
                    ((0, x._)(this, 'worker', null), (0, x._)(this, 'callback', null), (0, x._)(this, 'isTrackingInWorker', !1), (0, x._)(this, 'errorListeners', []));
                }
            }
            class tf {
                get isIntervalRunning() {
                    return !!this.intervalId;
                }
                init() {
                    return Promise.resolve();
                }
                onError() {}
                setInterval(e, t) {
                    this.intervalId = setInterval(e, t);
                }
                clearInterval() {
                    (null !== this.intervalId && clearInterval(this.intervalId), (this.intervalId = null));
                }
                destroy() {
                    this.clearInterval();
                }
                constructor() {
                    (0, x._)(this, 'intervalId', null);
                }
            }
            class tg {
                get isIntervalRunning() {
                    return !!this.ticker.isIntervalRunning;
                }
                init() {
                    return this.ticker.init().catch((e) => {
                        throw ((this.ticker = new tf()), Error('Error in creating WorkerTicker. Fallback to IntervalTicker', { cause: e }));
                    });
                }
                onError(e) {
                    return this.ticker.onError(e);
                }
                setInterval(e, t) {
                    return this.ticker.setInterval(e, t);
                }
                clearInterval() {
                    return this.ticker.clearInterval();
                }
                destroy() {
                    this.ticker.destroy();
                }
                constructor() {
                    (0, x._)(this, 'ticker', new tm());
                }
            }
            !(function (e) {
                ((e.IDLE = 'IDLE'), (e.ENABLED = 'ENABLED'), (e.DISABLED = 'DISABLED'));
            })(n || (n = {}));
            // for PulseSync: BEGIN remove fixed frame deltas from fade timing
            let tb = 1e3 / 60;
            // for PulseSync: END remove fixed frame deltas from fade timing
            class t_ {
                updateGain() {
                    if (this.state !== n.ENABLED) return;
                    let e = this.audioElement.currentTime,
                        t = e >= this.inStart && e <= this.inStop,
                        a = e >= this.outStart && e <= this.outStop;
                    if (t) {
                        let t = this.getFadeInVolume(e);
                        this.volumeAtTime = t;
                    }
                    if (a) {
                        let e = this.getFadeOutVolume();
                        this.volumeAtTime = e;
                    }
                    (e > this.inStop && e < this.outStart && (this.volumeAtTime = this.maxVolume), e > this.outStop && (this.volumeAtTime = 0));
                }
                enable() {
                    // for PulseSync: BEGIN cancel crossfade automation before generic fade playback
                    this.stopGainAutomation();
                    // for PulseSync: END cancel crossfade automation before generic fade playback
                    (this.saveAudioElementVolumeBeforeFade(),
                        (this.volume = 0),
                        (this.state = n.ENABLED),
                        this.ticker.isIntervalRunning || this.ticker.setInterval(this.updateGain.bind(this), tb));
                }
                // for PulseSync: BEGIN schedule crossfade gains on the audio clock with media lifecycle cleanup
                enableFadeIn() {
                    this.stopGainAutomation();
                    (this.saveAudioElementVolumeBeforeFade(), (this.volume = 0), (this.state = n.ENABLED));
                    if (!this.config.useVolumeForAudioEffect) return this.startGainAutomation('in');
                    this.ticker.isIntervalRunning || this.ticker.setInterval(this.fadeIn.bind(this), tb);
                }
                // for PulseSync: END schedule crossfade gains on the audio clock with media lifecycle cleanup
                fadeIn() {
                    if (this.state !== n.ENABLED) return;
                    let e = this.audioElement.currentTime,
                        t = e >= this.inStart && e <= this.inStop,
                        a = this.getFadeInVolume(e);
                    (t && (this.volumeAtTime = a), e > this.inStop && e < this.outStart && ((this.volumeAtTime = this.maxVolume), this.disable()));
                }
                // for PulseSync: BEGIN schedule outgoing crossfade gains on the audio clock
                enableFadeOut() {
                    this.stopGainAutomation();
                    (this.saveAudioElementVolumeBeforeFade(), (this.state = n.ENABLED));
                    if (!this.config.useVolumeForAudioEffect) return this.startGainAutomation('out');
                    this.ticker.isIntervalRunning || this.ticker.setInterval(this.fadeOut.bind(this), tb);
                }
                // for PulseSync: END schedule outgoing crossfade gains on the audio clock
                fadeOut() {
                    if (this.state !== n.ENABLED) return;
                    let e = this.audioElement.currentTime,
                        t = e >= this.outStart && e <= this.outStop,
                        a = this.getFadeOutVolume();
                    (t && (this.volumeAtTime = a), e > this.outStop && (this.volumeAtTime = 0));
                }
                // for PulseSync: BEGIN position-based fade curves independent of ticker frequency
                getFadeInVolume(e) {
                    const duration = this.inStop - this.inStart;
                    const progress = duration > 0 ? Math.min(1, Math.max(0, (e - this.inStart) / duration)) : Number(e >= this.inStop);
                    return this.maxVolume * (this.pulseSyncCurve === 'equalPower' ? Math.sin((progress * Math.PI) / 2) : progress);
                }
                getFadeOutVolume(e = this.audioElement.currentTime) {
                    const duration = this.outStop - this.outStart;
                    const progress = duration > 0 ? Math.min(1, Math.max(0, (e - this.outStart) / duration)) : Number(e >= this.outStop);
                    return progress >= 1 ? 0 : this.maxVolume * (this.pulseSyncCurve === 'equalPower' ? Math.cos((progress * Math.PI) / 2) : 1 - progress);
                }
                // for PulseSync: END position-based fade curves independent of ticker frequency
                // for PulseSync: BEGIN synchronize gain automation with playback and cancel stale curves
                startGainAutomation(direction) {
                    this.ticker.clearInterval();
                    const { gainNode, context } = this.getWebAudioTarget();
                    const gain = gainNode.gain;
                    const element = this.audioElement;
                    const volumeAt = (position) => (direction === 'in' ? this.getFadeInVolume(position) : this.getFadeOutVolume(position));
                    let waiting = false;
                    const update = (event) => {
                        if (this.state !== n.ENABLED) return;
                        try {
                            if (event?.type === 'waiting') waiting = true;
                            if (event?.type === 'playing') waiting = false;
                            const now = context.currentTime;
                            const held = gain.value;
                            gain.cancelScheduledValues(0);
                            if (element.paused || element.seeking || waiting || context.state !== 'running') {
                                gain.setValueAtTime(held, now);
                                return;
                            }
                            const position = element.currentTime;
                            const start = direction === 'in' ? this.inStart : this.outStart;
                            const stop = direction === 'in' ? this.inStop : this.outStop;
                            const speed = element.playbackRate;
                            if (!Number.isFinite(position) || !Number.isFinite(speed) || speed <= 0) return;
                            if (position >= stop || stop <= start) {
                                gain.setValueAtTime(volumeAt(position), now);
                                if (position < stop) gain.setValueAtTime(volumeAt(stop), now + (stop - position) / speed);
                                return;
                            }
                            const from = Math.max(position, start);
                            const startsAt = now + Math.max(0, start - position) / speed;
                            if (startsAt > now) gain.setValueAtTime(volumeAt(position), now);
                            const curve = Float32Array.from({ length: 128 }, (_, index) => volumeAt(from + ((stop - from) * index) / 127));
                            gain.setValueCurveAtTime(curve, startsAt, (stop - from) / speed);
                        } catch (error) {
                            this.handleTickerError(error);
                        }
                    };
                    const events = ['playing', 'pause', 'waiting', 'seeking', 'seeked', 'ratechange', 'emptied'];
                    events.forEach((event) => element.addEventListener(event, update));
                    context.addEventListener('statechange', update);
                    this.gainAutomationCleanup = () => {
                        events.forEach((event) => element.removeEventListener(event, update));
                        context.removeEventListener('statechange', update);
                        gain.cancelScheduledValues(0);
                    };
                    update();
                }
                stopGainAutomation() {
                    this.gainAutomationCleanup?.();
                    this.gainAutomationCleanup = null;
                }
                // for PulseSync: END synchronize gain automation with playback and cancel stale curves
                disable() {
                    // for PulseSync: BEGIN discard scheduled crossfade gains when disabling the effect
                    this.stopGainAutomation();
                    // for PulseSync: END discard scheduled crossfade gains when disabling the effect
                    let e = !this.config.useVolumeForAudioEffect || null !== this.audioElementVolumeBeforeFade,
                        t = this.maxVolume;
                    ((this.state = n.DISABLED), this.ticker.clearInterval(), e && (this.volume = t), (this.audioElementVolumeBeforeFade = null));
                }
                setFadeParams(e) {
                    let { inStart: t, inStop: a, outStart: r, outStop: i } = e;
                    ((this.inStart = t), (this.inStop = a), (this.outStart = r), (this.outStop = i));
                    // for PulseSync: BEGIN keep the curve attached to its transition parameters
                    this.pulseSyncCurve = e.pulseSyncCurve === 'equalPower' ? 'equalPower' : 'linear';
                    // for PulseSync: END keep the curve attached to its transition parameters
                }
                set volumeAtTime(e) {
                    if (this.config.useVolumeForAudioEffect) this.audioElement.volume = e;
                    else {
                        let { gainNode: t, context: a } = this.getWebAudioTarget();
                        t.gain.setValueAtTime(e, a.currentTime);
                    }
                }
                set volume(e) {
                    this.config.useVolumeForAudioEffect ? (this.audioElement.volume = e) : (this.getWebAudioTarget().gainNode.gain.value = e);
                }
                get volume() {
                    return this.config.useVolumeForAudioEffect ? this.audioElement.volume : this.getWebAudioTarget().gainNode.gain.value;
                }
                get maxVolume() {
                    if (this.config.useVolumeForAudioEffect) {
                        var e;
                        return null != (e = this.audioElementVolumeBeforeFade) ? e : 1;
                    }
                    return 1;
                }
                saveAudioElementVolumeBeforeFade() {
                    this.config.useVolumeForAudioEffect && null === this.audioElementVolumeBeforeFade && (this.audioElementVolumeBeforeFade = this.audioElement.volume);
                }
                getWebAudioTarget() {
                    let { gainNode: e, context: t } = this.target;
                    if (!e || !t) throw new $.t('FadeEffect. WebAudio target is required for gain-based fade.');
                    return { gainNode: e, context: t };
                }
                handleTickerError(e) {
                    this.disable();
                    let t = new $.t('FadeEffect. Error in ticker runtime.', { cause: (0, ei.y0)(e) });
                    this.hooks.afterError.promise(t);
                }
                constructor({ target: e, hooks: t, config: a }) {
                    var r, i;
                    ((0, x._)(this, 'state', n.IDLE),
                        (0, x._)(this, 'inStart', 0),
                        (0, x._)(this, 'inStop', 0),
                        (0, x._)(this, 'outStart', 0),
                        (0, x._)(this, 'outStop', 0),
                        (0, x._)(this, 'ticker', void 0),
                        (0, x._)(this, 'audioElement', void 0),
                        (0, x._)(this, 'target', void 0),
                        (0, x._)(this, 'hooks', void 0),
                        (0, x._)(this, 'config', void 0),
                        (0, x._)(this, 'audioElementVolumeBeforeFade', null),
                        (this.target = e),
                        (this.audioElement = e.audioElement),
                        (this.hooks = t),
                        (this.config = { useVolumeForAudioEffect: null != (r = a.useVolumeForAudioEffect) && r, useWorker: null == (i = a.useWorker) || i }),
                        this.config.useVolumeForAudioEffect || this.getWebAudioTarget(),
                        this.config.useWorker ? (this.ticker = new tg()) : (this.ticker = new tf()),
                        this.ticker
                            .init()
                            .then(() => {
                                this.ticker.onError(this.handleTickerError.bind(this));
                            })
                            .catch((e) => {
                                let t = new $.t('FadeEffect. Error in ticker init().', { cause: (0, ei.y0)(e) });
                                this.hooks.afterError.promise(t);
                            }));
                }
            }
            class tS {
                enable() {
                    this.currentFadeEffect && this.currentFadeEffect.enable();
                }
                disable() {
                    this.currentFadeEffect && this.currentFadeEffect.disable();
                }
                apply(e) {
                    if (this.currentFadeEffect) {
                        if (!e) return void this.currentFadeEffect.disable();
                        (this.currentFadeEffect.setFadeParams(e), this.currentFadeEffect.enable());
                    }
                }
                constructor({ currentAudioElement: e, graphs: t, playback: a }) {
                    ((0, x._)(this, 'fadeEffects', []),
                        (0, x._)(this, 'currentFadeEffect', null),
                        t.forEach((e) => {
                            this.fadeEffects.push(
                                new t_({
                                    target: { audioElement: e.audioElement, gainNode: e.gainNode, context: e.context },
                                    hooks: a.hooks,
                                    config: { useVolumeForAudioEffect: !1, useWorker: !1 },
                                }),
                            );
                        }),
                        e.onChange((e) => {
                            let t = this.fadeEffects.find((t) => t.audioElement === e);
                            t && (this.currentFadeEffect = t);
                        }));
                }
            }
            class tA {
                enableCrossfade() {
                    let { currentEntity: e, nextEntity: t } = this.playback.state.queueState,
                        a = this.playback.state.mediaPlayersStore.value[G.e.AUDIO];
                    if (!e.value || !t.value || !a || !(0, D.uo)(a)) return;
                    // for PulseSync: BEGIN use the same crossfade plan for scheduling and audio effects
                    const plan = a.pulseSyncCrossfadePlan;
                    let r = plan?.currentPair === e.value ? plan.currentParams : e.value.getCrossParams(),
                        i = plan?.nextPair === t.value ? plan.nextParams : t.value.getCrossParams();
                    // for PulseSync: END use the same crossfade plan for scheduling and audio effects
                    if (!r || !i) return;
                    let s = this.fadeEffects.find((e) => !!a.crossOutMediaPlayer && e.audioElement === a.crossOutMediaPlayer.currentAudioElement.value),
                        n = this.fadeEffects.find((e) => !!a.crossInMediaPlayer && e.audioElement === a.crossInMediaPlayer.currentAudioElement.value);
                    s && n && (s.setFadeParams(r), n.setFadeParams(i), s.enableFadeOut(), n.enableFadeIn());
                }
                enableFastFade() {
                    let { currentEntity: e } = this.playback.state.queueState,
                        t = this.playback.state.mediaPlayersStore.value[G.e.AUDIO];
                    if (!e.value || !t || !(0, D.uo)(t)) return;
                    let a = e.value.getCrossParams(),
                        r = this.fadeEffects.find((e) => e.audioElement === t.currentAudioElement.value);
                    if (!a || !r) return;
                    let i = a.inStop - a.inStart,
                        s = { ...a, inStop: a.inStart + i / 4 };
                    (r.setFadeParams(s), r.enableFadeIn());
                }
                disableFade() {
                    this.fadeEffects.forEach((e) => {
                        e.disable();
                    });
                }
                canEnableFastFade(e) {
                    let { currentEntity: t } = this.playback.state.queueState;
                    return !!(t.value && !e && e9(t.value.context));
                }
                constructor({ graphs: e, playback: t, config: a = {} }) {
                    ((0, x._)(this, 'playback', void 0), (0, x._)(this, 'fadeEffects', []), (this.playback = t));
                    let r = t.state.mediaPlayersStore.value[G.e.AUDIO];
                    (a.useVolumeForAudioEffect && r && (0, D.uo)(r)
                        ? r.audioElementsStore.forEach((e) => {
                              this.fadeEffects.push(
                                  new t_({
                                      target: { audioElement: e },
                                      hooks: t.hooks,
                                      config: { useVolumeForAudioEffect: a.useVolumeForAudioEffect, useWorker: a.useWorker },
                                  }),
                              );
                          })
                        : null == e ||
                          e.forEach((e) => {
                              this.fadeEffects.push(
                                  new t_({
                                      target: { audioElement: e.audioElement, gainNode: e.gainNode, context: e.context },
                                      hooks: t.hooks,
                                      config: { useVolumeForAudioEffect: a.useVolumeForAudioEffect, useWorker: a.useWorker },
                                  }),
                              );
                          }),
                        r &&
                            (0, D.uo)(r) &&
                            (r.isReadyForAudioEffect.onChange(
                                (e) => {
                                    e ? this.enableCrossfade() : this.disableFade();
                                },
                                { skipFirstChange: !0 },
                            ),
                            r.isReadyForAudioEffectInStart.onChange(
                                (e) => {
                                    (e && this.canEnableFastFade(r.isReadyForAudioEffect.value) && this.enableFastFade(), e || this.disableFade());
                                },
                                { skipFirstChange: !0 },
                            )));
                }
            }
            function tP(e) {
                return e === G.e.AUDIO;
            }
            let tk = [G.e.AUDIO, G.e.DOWNLOADED_AUDIO];
            function tI(e) {
                return tk.includes(e);
            }
            class tC {
                apply(e) {
                    this.durationMs = e;
                }
                constructor({ playback: e }) {
                    ((0, x._)(this, 'playback', null),
                        (0, x._)(this, 'durationMs', void 0),
                        (this.playback = e),
                        this.playback.state.playerState.progress.onChange((e) => {
                            var t, a;
                            let r = (null != (t = this.durationMs) ? t : 0) / 1e3,
                                i = e && Math.abs(e.duration - r) > 1;
                            e && e.position > r && i && (null == (a = this.playback) || a.moveForward());
                        }));
                }
            }
            (!(function (e) {
                ((e.SUSPENDED = 'suspended'), (e.RUNNING = 'running'), (e.CLOSED = 'closed'));
            })(o || (o = {})),
                (function (e) {
                    ((e.HIGHSHELF = 'highshelf'), (e.PEAKING = 'peaking'), (e.LOWSHELF = 'lowshelf'));
                })(l || (l = {})));
            // for PulseSync: BEGIN read the R128 loudness normalization preference
            let pulseSyncR128NormalizationEnabled = window.nativeSettings?.get?.('modSettings.r128Normalization') ?? true;
            // for PulseSync: END read the R128 loudness normalization preference
            class tT {
                connectNodes() {
                    let { useAnalyser: e, useGain: t } = this.config;
                    // for PulseSync: BEGIN route audio through the R128 gain node
                    this.sourceNode.connect(e ? this.analyserNode : this.r128GainNode);
                    if (e) this.analyserNode.connect(this.r128GainNode);
                    this.r128GainNode.connect(t ? this.gainNode : this.context.destination);
                    if (t) this.gainNode.connect(this.context.destination);
                    // for PulseSync: END route audio through the R128 gain node
                }
                connectEqualizer() {
                    // for PulseSync: BEGIN read analyser routing before changing equalizer connections
                    let { useAnalyser: e } = this.config,
                        // for PulseSync: END read analyser routing before changing equalizer connections
                        a = this.bands[this.bands.length - 1];
                    // for PulseSync: BEGIN route equalizer output through the analyser or R128 gain node
                    a && (this.sourceNode.disconnect(), this.sourceNode.connect(this.preamp), a.connect(e ? this.analyserNode : this.r128GainNode));
                    // for PulseSync: END route equalizer output through the analyser or R128 gain node
                }
                // for PulseSync: BEGIN restore audio routing and apply peak-limited R128 gain
                disconnectEqualizer() {
                    // for PulseSync: BEGIN read analyser routing before changing equalizer connections
                    let { useAnalyser: e } = this.config,
                        // for PulseSync: END read analyser routing before changing equalizer connections
                        a = this.bands[this.bands.length - 1];
                    a && (this.sourceNode.disconnect(), a.disconnect(), this.sourceNode.connect(e ? this.analyserNode : this.r128GainNode));
                }
                setR128Gain(metadata, enabled = pulseSyncR128NormalizationEnabled, smooth = false) {
                    if (metadata !== undefined) this.lastR128 = metadata;
                    const readLevel = (value) => (typeof value === 'number' || (typeof value === 'string' && value.trim()) ? Number(value) : NaN);
                    const loudness = readLevel(this.lastR128?.i);
                    let gain = 1;
                    if (enabled && Number.isFinite(loudness)) {
                        const peak = readLevel(this.lastR128?.tp);
                        const adjustment = Number.isFinite(peak) ? Math.min(-23 - loudness, -peak) : -23 - loudness;
                        const normalizedGain = Math.pow(10, adjustment / 20);
                        if (Number.isFinite(normalizedGain) && normalizedGain > 0) gain = normalizedGain;
                    }
                    if (smooth) {
                        this.r128GainNode.gain.cancelAndHoldAtTime(this.context.currentTime);
                        this.r128GainNode.gain.linearRampToValueAtTime(gain, this.context.currentTime + 0.3);
                    } else {
                        this.r128GainNode.gain.cancelScheduledValues(this.context.currentTime);
                        this.r128GainNode.gain.setValueAtTime(gain, this.context.currentTime);
                    }
                }
                // for PulseSync: END restore audio routing and apply peak-limited R128 gain
                setBands(e) {
                    0 === this.bands.length ? (this.bands = this.connectBandsBetween(this.createBandsByFrequencies(e))) : this.updateBands(e);
                }
                setPreamp(e) {
                    this.preamp.gain.linearRampToValueAtTime(e, this.context.currentTime + 0.3);
                }
                createBandsByFrequencies(e) {
                    return e.map((t, a) => {
                        let { key: r, value: i } = t;
                        return this.createBand(this.getBiquadFilterType(a, e.length), r, i);
                    });
                }
                createBand(e, t, a) {
                    let r = this.context.createBiquadFilter();
                    return ((r.type = e), (r.frequency.value = t), (r.Q.value = 1), a && r.gain.setValueAtTime(a, this.context.currentTime + 0.3), r);
                }
                getBiquadFilterType(e, t) {
                    return 0 === e ? l.LOWSHELF : e === t - 1 ? l.HIGHSHELF : l.PEAKING;
                }
                connectBandsBetween(e) {
                    let t = this.preamp;
                    return (
                        e.forEach((e) => {
                            (t.connect(e), (t = e));
                        }),
                        e
                    );
                }
                updateBands(e) {
                    this.bands.forEach((t, a) => {
                        let r = e[a];
                        r && t.gain.setValueAtTime(r.value, this.context.currentTime + 0.3);
                    });
                }
                createAnalyzerNode(e) {
                    let t = e.createAnalyser();
                    // for PulseSync: BEGIN configure the wave analyser FFT and smoothing
                    return ((t.fftSize = 1024), (t.smoothingTimeConstant = 0.4), t);
                    // for PulseSync: END configure the wave analyser FFT and smoothing
                }
                checkAndResumeAudioContext(e) {
                    let t = () => {
                        e.resume().then(() => {
                            (document.body.removeEventListener('touchend', t, !0),
                                document.body.removeEventListener('click', t, !0),
                                document.body.removeEventListener('keydown', t, !0));
                        });
                    };
                    e.state === o.SUSPENDED &&
                        (document.body.addEventListener('touchend', t, !0),
                        document.body.addEventListener('click', t, !0),
                        document.body.addEventListener('keydown', t, !0));
                }
                constructor(e, t) {
                    ((0, x._)(this, 'audioElement', void 0),
                        (0, x._)(this, 'context', void 0),
                        (0, x._)(this, 'sourceNode', void 0),
                        (0, x._)(this, 'preamp', void 0),
                        (0, x._)(this, 'bands', []),
                        (0, x._)(this, 'analyserNode', void 0),
                        (0, x._)(this, 'bufferLength', 0),
                        (0, x._)(this, 'spectrum', new Uint8Array()),
                        (0, x._)(this, 'gainNode', void 0),
                        // for PulseSync: BEGIN initialize R128 gain-node and loudness metadata fields
                        (0, x._)(this, 'r128GainNode', void 0),
                        (0, x._)(this, 'lastR128', null),
                        // for PulseSync: END initialize R128 gain-node and loudness metadata fields
                        (0, x._)(this, 'config', void 0),
                        (this.audioElement = e),
                        (this.context = new AudioContext()),
                        this.checkAndResumeAudioContext(this.context),
                        (this.sourceNode = this.context.createMediaElementSource(this.audioElement)),
                        (this.analyserNode = this.createAnalyzerNode(this.context)),
                        (this.bufferLength = this.analyserNode.frequencyBinCount),
                        (this.spectrum = new Uint8Array(this.bufferLength)),
                        (this.gainNode = this.context.createGain()),
                        // for PulseSync: BEGIN create the R128 normalization gain node
                        (this.r128GainNode = this.context.createGain()),
                        // for PulseSync: END create the R128 normalization gain node
                        (this.preamp = this.context.createGain()),
                        (this.config = t),
                        this.connectNodes());
                }
            }
            class tR {
                createGraphs(e, t) {
                    let { useAnalyser: a, useGain: r } = t;
                    if ((0, D.s4)(e)) return [new tT(e.currentAudioElement.value, { useAnalyser: a, useGain: r })];
                    if ((0, D.uo)(e)) return e.audioElementsStore.map((e) => new tT(e, { useAnalyser: a, useGain: r }));
                    throw new $.t('Can not create audio graph for this type of media player');
                }
                getOrCreateGraphs(e, t) {
                    let a = this.graphsByMediaPlayer.get(e);
                    if (a) return a;
                    let r = this.createGraphs(e, t);
                    // for PulseSync: BEGIN retain audio graphs for live R128 normalization updates
                    return (r.forEach((graph) => this.graphs.add(graph)), this.graphsByMediaPlayer.set(e, r), r);
                    // for PulseSync: END retain audio graphs for live R128 normalization updates
                }
                initializeAnalyser(e, t, a) {
                    tP(a) && this.options.useAnalyser && !this.analyser && (this.analyser = new tv({ currentAudioElement: e.currentAudioElement, graphs: t }));
                }
                initializeEqualizer(e, t) {
                    if (!tI(t) || !this.options.useEqualizer) return;
                    let a = 'object' == typeof this.options.useEqualizer ? this.options.useEqualizer : void 0;
                    if (this.equalizer.value) return void this.equalizer.value.addGraphs(e);
                    this.equalizer.value = new ty({ graphs: e, preset: null == a ? void 0 : a.preset });
                }
                initializeFade(e, t, a, r) {
                    tP(r) && this.options.useFade && !this.fade && (this.fade = new tS({ currentAudioElement: e.currentAudioElement, graphs: a, playback: t }));
                }
                initializeCrossfade(e, t, a) {
                    tP(a) &&
                        this.options.useCrossFade &&
                        !this.crossfade &&
                        (t || this.isVolumeCrossfadeEnabled()) &&
                        (this.crossfade = new tA({ playback: e, graphs: t, config: this.options.crossFadeConfig }));
                }
                isVolumeCrossfadeEnabled() {
                    var e;
                    return !!(this.options.useCrossFade && (null == (e = this.options.crossFadeConfig) ? void 0 : e.useVolumeForAudioEffect));
                }
                initializeSmartPreview(e, t) {
                    tP(t) && this.options.useSmartPreview && !this.smartPreview && (this.smartPreview = new tC({ playback: e }));
                }
                initializeContext(e, t, a) {
                    if (
                        !(function (e, t) {
                            if (tP(e)) {
                                var a;
                                let e = !!t.useCrossFade && !(null == (a = t.crossFadeConfig) ? void 0 : a.useVolumeForAudioEffect);
                                return !!t.useEqualizer || !!t.useAnalyser || !!t.useFade || e;
                            }
                            return tI(e) && !!t.useEqualizer;
                        })(a, this.options)
                    ) {
                        (this.initializeCrossfade(t, void 0, a), this.initializeSmartPreview(t, a));
                        return;
                    }
                    let r = this.getOrCreateGraphs(
                        e,
                        (function (e, t) {
                            var a;
                            let r = tP(e),
                                i = !!t.useCrossFade && !(null == (a = t.crossFadeConfig) ? void 0 : a.useVolumeForAudioEffect);
                            return { useAnalyser: !!r && t.useAnalyser, useGain: r && (!!t.useFade || i) };
                        })(a, this.options),
                    );
                    (this.initializeAnalyser(e, r, a),
                        this.initializeEqualizer(r, a),
                        this.initializeFade(e, t, r, a),
                        this.initializeCrossfade(t, r, a),
                        this.initializeSmartPreview(t, a));
                }
                initializeMediaPlayersStore(e, t) {
                    void 0 !== e &&
                        tk.forEach((a) => {
                            let r = e[a];
                            void 0 !== r && ((0, D.s4)(r) || (0, D.uo)(r)) && this.initializeContext(r, t, a);
                        });
                }
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    // for PulseSync: BEGIN apply measured UGC loudness to the current track without restarting playback
                    const getCurrentAudioElement = () => a.state.currentMediaPlayer.value?.currentAudioElement?.value;
                    const unsubscribeUgcLoudness = window.musicDesktop?.pulsesync.audio.onUgcLoudnessProgress?.((state) => {
                        if (state.stage !== 'ready' || !state.r128 || !pulseSyncR128NormalizationEnabled) return;
                        const entity = a.state.queueState.currentEntity.value?.entity;
                        const track = entity?.data.meta;
                        if (
                            !track ||
                            track.r128 ||
                            String(track.id) !== String(state.track.id) ||
                            track.durationMs !== state.track.durationMs ||
                            track.title !== state.track.title ||
                            (track.version ?? null) !== (state.track.version ?? null) ||
                            track.trackSource !== state.track.trackSource ||
                            entity.mediaSourceData?.data?.pulseSyncReplacement ||
                            window.pulsesyncApi?.getTrackReplacement?.(track.id)
                        ) {
                            return;
                        }
                        const element = getCurrentAudioElement();
                        if (!element) return;
                        this.graphs.forEach((graph) => {
                            if (graph.audioElement === element) graph.setR128Gain(state.r128, true, true);
                        });
                    });
                    t.beforeDestroy.tap('PulseSyncUgcLoudness', () => unsubscribeUgcLoudness?.());
                    // for PulseSync: END apply measured UGC loudness to the current track without restarting playback
                    (a.state.mediaPlayersStore.onChange((e) => {
                        this.initializeMediaPlayersStore(e, a);
                    }),
                        a.state.playerState.event.onChange(() => {
                            if (this.fade)
                                switch (a.state.playerState.event.value) {
                                    case D.Iu.PLAYING:
                                        this.fade.enable();
                                        break;
                                    case D.Iu.PAUSED:
                                    case D.Iu.STOP:
                                        this.fade.disable();
                                }
                        }),
                        // for PulseSync: BEGIN resolve UGC loudness before applying playback effects
                        t.beforeMediaStartPlaying.tapPromise('WebAudioPlugin', async () => {
                            var e, t, r;
                            let i,
                                s,
                                { currentEntity: n } = a.state.queueState,
                                o = null == (e = n.value) ? void 0 : e.entity;
                            // for PulseSync: BEGIN use cached UGC loudness and schedule missing measurements
                            let ugcR128 = null;
                            const track = o?.data.meta;
                            const element = getCurrentAudioElement();
                            if (
                                pulseSyncR128NormalizationEnabled &&
                                element &&
                                track &&
                                !track.r128 &&
                                ['UGC', 'OWN_REPLACED_TO_UGC'].includes(track.trackSource) &&
                                !o.mediaSourceData?.data?.pulseSyncReplacement &&
                                !window.pulsesyncApi?.getTrackReplacement?.(track.id)
                            ) {
                                const playId = o.playId;
                                try {
                                    ugcR128 =
                                        (await window.musicDesktop?.pulsesync.audio.getUgcLoudness?.({
                                            id: track.id,
                                            durationMs: track.durationMs,
                                            title: track.title,
                                            version: track.version,
                                            trackSource: track.trackSource,
                                        })) ?? null;
                                } catch (error) {
                                    console.warn('[PulseSync] Failed to read UGC loudness:', error);
                                }
                                if (n.value?.entity !== o || o.playId !== playId || getCurrentAudioElement() !== element) return;
                            }
                            // for PulseSync: END use cached UGC loudness and schedule missing measurements
                            return (
                                (0, th.l)(o) &&
                                    ((i = null == (t = o.data.meta.smartPreviewParams) ? void 0 : t.fade),
                                    (s = null == (r = o.data.meta.smartPreviewParams) ? void 0 : r.durationMs)),
                                (0, eD.b)(o) && ((i = o.data.meta.fade), (s = o.data.meta.durationMs)),
                                // for PulseSync: BEGIN apply current-track R128 metadata to its audio graph
                                this.graphs.forEach((graph) => {
                                    const metadata = o?.data.meta.r128 ?? ugcR128 ?? null;
                                    if (graph.audioElement === element) graph.setR128Gain(metadata);
                                }),
                                // for PulseSync: END apply current-track R128 metadata to its audio graph
                                this.fade && this.fade.apply(i),
                                this.smartPreview && this.smartPreview.apply(s),
                                Promise.resolve()
                            );
                        })
                    // for PulseSync: END resolve UGC loudness before applying playback effects
                    );
                }
                constructor(e) {
                    ((0, x._)(this, 'options', void 0),
                        (0, x._)(this, 'graphsByMediaPlayer', new WeakMap()),
                        // for PulseSync: BEGIN track audio graphs for live R128 normalization updates
                        (0, x._)(this, 'graphs', new Set()),
                        // for PulseSync: END track audio graphs for live R128 normalization updates
                        (0, x._)(this, 'analyser', void 0),
                        (0, x._)(this, 'equalizer', new el.cJ(null)),
                        (0, x._)(this, 'fade', void 0),
                        (0, x._)(this, 'smartPreview', void 0),
                        (0, x._)(this, 'crossfade', void 0),
                        (this.options = e));
                }
            }
            function tx(e) {
                return (null == e ? void 0 : e.data.type) === O.R.Clip;
            }
            var tD = a(66859),
                tw = a(50749),
                tO = a(56128);
            !(function (e) {
                ((e.VIDEO = 'video'), (e.AUDIO = 'audio'));
            })(u || (u = {}));
            class tN {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    a.beforeEntityChange.tapPromise(
                        'AdvertPlugin',
                        () =>
                            new Promise((e) => {
                                if (!this.variables.enabled) return void e();
                                let {
                                    state: {
                                        currentContext: a,
                                        queueState: {
                                            index: { value: r },
                                            order: { value: i },
                                            entityList: { value: s },
                                            currentEntity: { value: n },
                                        },
                                    },
                                } = t;
                                if (void 0 !== a.value) {
                                    let o = i[r + 1],
                                        l = void 0 !== o ? s[o] : void 0,
                                        d = l ? String(l.entity.data.meta.id) : void 0,
                                        c = i[r - 1],
                                        h = void 0 !== c ? s[c] : void 0,
                                        v = h ? String(h.entity.data.meta.id) : void 0,
                                        y =
                                            ((null == n ? void 0 : n.entity.totalPlayedSeconds) || 0) /
                                            ((((null == n ? void 0 : n.entity.data.meta) && 'durationMs' in n.entity.data.meta && n.entity.data.meta.durationMs) || 1) /
                                                1e3);
                                    ((this.currentTrackId = String(null == n ? void 0 : n.entity.data.meta.id)),
                                        (this.from = a.value.from),
                                        this.afterTrackResource
                                            .getAfterTrack({
                                                contextItem: String(a.value.data.meta.id),
                                                from: a.value.from,
                                                types: tD.n.AD,
                                                nextTrackId: d,
                                                prevTrackId: v,
                                            })
                                            .then((a) => {
                                                var r, i, s;
                                                let n =
                                                    (y >= 0.5 && (null == (r = a.ad) ? void 0 : r.afterPlay) === tw.P.AD) ||
                                                    (y < 0.5 && (null == (i = a.ad) ? void 0 : i.afterSkip) === tO.m.AD);
                                                if ('ad' in a && this.advertModule && n) {
                                                    let r = tx(null == (s = t.state.queueState.currentEntity.value) ? void 0 : s.entity) ? u.VIDEO : void 0;
                                                    (t.pause(), this.advertModule.playAdvert({ afterTrackResponse: a, advertType: r }).finally(e));
                                                } else e();
                                            }));
                                } else e();
                            }),
                    );
                }
                advertFeedbackCallback() {
                    this.adsResource.saveAds({ from: this.from, trackId: this.currentTrackId, type: 'ad' });
                }
                constructor(e) {
                    var t;
                    ((0, x._)(this, 'advertModule', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'afterTrackResource', void 0),
                        (0, x._)(this, 'adsResource', void 0),
                        (0, x._)(this, 'currentTrackId', ''),
                        (0, x._)(this, 'from', ''));
                    let { afterTrackResource: a, advertModule: r, adsResource: i, variables: s } = e;
                    ((this.afterTrackResource = a),
                        (this.adsResource = i),
                        (this.variables = s),
                        (this.advertModule = r),
                        null == (t = this.advertModule) || t.setAdvertFeedbackCallback(this.advertFeedbackCallback.bind(this)));
                }
            }
            var tM = a(91954),
                tL = a(88485),
                tF = a(16133),
                tq = a(45028);
            function tU(e) {
                let t = tM.FM.r.PAUSE;
                switch (e.status.value) {
                    case D.MT.BUFFERING:
                        t = tM.FM.r.BUFFERING;
                        break;
                    case D.MT.ENDED:
                    case D.MT.STOPPED:
                        t = tM.FM.r.END;
                        break;
                    case D.MT.PLAYING:
                        t = tM.FM.r.PLAY;
                        break;
                    case D.MT.PAUSED:
                    case D.MT.IDLE:
                    case D.MT.LOADING_MEDIA_SOURCE:
                        t = tM.FM.r.PAUSE;
                }
                return t;
            }
            class tV {
                createTelemetry(e) {
                    ((this.vsid = (0, ei.X)(e.playbackInitializationTime, this.playerTypeForVsid)),
                        (this.telemetry = new tM.YT({
                            getState: () => {
                                var t;
                                let {
                                    progress: {
                                        value: { duration: a, position: r, remainingBufferedTime: i },
                                    },
                                    volume: s,
                                } = e.state.playerState;
                                return (
                                    (null == (t = e.state.currentContext.value) ? void 0 : t.data.type) === es.K.Radio &&
                                    e.state.currentContext.value.data.meta.streamEpisodeId
                                        ? this.setStaticParams({ videoContentId: e.state.currentContext.value.data.meta.streamEpisodeId })
                                        : this.setStaticParams({ videoContentId: void 0 }),
                                    {
                                        duration: (0, tq.fP)(a),
                                        currentTime: (0, tq.fP)(r),
                                        utcStartTime: void 0,
                                        videoType: 'VOD',
                                        isFullscreen: !1,
                                        volume: s.value,
                                        muted: 0 === s.value,
                                        remainingBufferedTime: { total: (0, tq.fP)(null != i ? i : 0) },
                                        playingState: tU(e.state.playerState),
                                        videoSize: void 0,
                                        liveLatency: void 0,
                                        videoTracks: [],
                                        audioTrack: void 0,
                                        isVisible: !1,
                                    }
                                );
                            },
                            sendLog: (e, t) => {
                                this.telemetryResource.log({ payload: e, urlParams: t }).catch(() => void 0);
                            },
                            disableCompression: !0,
                            playerInfo: { service: this.service, version: '1.0.0', vsid: this.vsid, isVideoADB: !1 },
                        })),
                        this.telemetry.setStaticParams({ labels: { from: this.from } }),
                        (this.resourceTimingsMonitor = new tM.yv({
                            sendLog: (e, t) => {
                                this.telemetryResource.perfLog({ payload: e, urlParams: t }).catch(() => void 0);
                            },
                        })),
                        this.resourceTimingsMonitor.attach(window));
                }
                logEvent(e, t) {
                    var a;
                    null == (a = this.telemetry) || a.logEvent(e, t);
                }
                logError(e, t) {
                    var a;
                    null == (a = this.telemetry) || a.logError(e, t);
                }
                setPlayingState(e) {
                    var t;
                    let a = tU(e);
                    null == (t = this.telemetry) || t.setPlayingState(a);
                }
                setStaticParams(e, t) {
                    var a;
                    null == (a = this.telemetry) || a.setStaticParams(e, t);
                }
                onBeforeSetSource() {
                    var e;
                    return null == (e = this.telemetry) ? void 0 : e.onBeforeSetSource();
                }
                onSetSource(e) {
                    var t;
                    null == (t = this.telemetry) || t.onSetSource(e, { streams: [], params: {} });
                }
                onCreatePlayer(e) {
                    var t;
                    let { location: a, referrer: r } = (0, tF.V)(window.document);
                    null == (t = this.telemetry) ||
                        t.onCreatePlayer(e, { location: (0, tL.K)(window), topLocation: a, referrer: window.document.referrer, topReferrer: r });
                }
                onSeek(e, t) {
                    var a;
                    null == (a = this.telemetry) || a.onSeek({ oldPosition: e, newPosition: t });
                }
                logYaspEvent(e, t) {
                    var a;
                    null == (a = this.telemetry) || a.logEvent({ name: e, data: t });
                }
                logYaspError(e) {
                    var t;
                    null == (t = this.telemetry) || t.logError({ error: e.detail });
                }
                constructor({ telemetryResource: e, service: t, from: a, playerTypeForVsid: r }) {
                    ((0, x._)(this, 'telemetry', void 0),
                        (0, x._)(this, 'resourceTimingsMonitor', void 0),
                        (0, x._)(this, 'telemetryResource', void 0),
                        (0, x._)(this, 'from', void 0),
                        (0, x._)(this, 'service', void 0),
                        (0, x._)(this, 'playerTypeForVsid', void 0),
                        (0, x._)(this, 'vsid', void 0),
                        (this.telemetryResource = e),
                        (this.service = t),
                        (this.from = a),
                        (this.playerTypeForVsid = r));
                }
            }
            class tB {
                send(e) {
                    return this.transport.send(e, { topLevelParameter: 'player-metrics' });
                }
                constructor(e) {
                    ((0, x._)(this, 'transport', void 0), (this.transport = e));
                }
            }
            class tK {
                send(e) {
                    return this.transport.send(e, { service: 'Player' });
                }
                constructor(e) {
                    ((0, x._)(this, 'transport', void 0), (this.transport = e));
                }
            }
            var tW = a(60691),
                tG = a(87928),
                tY = a(49513);
            class tj {
                get src() {
                    var e, t;
                    if ('error' in this.data) throw new $.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    if (!this.data.urls[0]) throw new $.t('No urls in DownloadInfoSource');
                    let a = this.getQueryParamsString();
                    return a
                        ? ''
                              .concat(this.data.urls[0])
                              .concat(a, '#t=')
                              .concat(null != (e = this.positionSec) ? e : 0)
                        : ''.concat(this.data.urls[0], '#t=').concat(null != (t = this.positionSec) ? t : 0);
                }
                get mirrorUrls() {
                    if ('error' in this.data) throw new $.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    let e = this.getQueryParamsString(),
                        t = this.data.urls.slice(1);
                    return e ? t.map((t) => ''.concat(t).concat(e)) : t;
                }
                get key() {
                    if ('error' in this.data) throw new $.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    if (this.data.transport === tW.o.ENCRAW) return this.data.key;
                }
                get canBePreloaded() {
                    if ('error' in this.data) throw new $.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    return [tG.N.FLACMP4, tG.N.AACMP4, tG.N.HEAACMP4].includes(this.data.codec);
                }
                getQueryParamsString() {
                    if ('error' in this.data) throw new $.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    let e = tY.U[this.data.codec],
                        t = e ? 'mp4' : void 0,
                        a = void 0 === this.sourceIndex ? void 0 : String(this.sourceIndex),
                        r = new URLSearchParams();
                    (t && r.append('container', t), e && r.append('codec', e), this.vsid && r.append('vsid', this.vsid), a && r.append('source_index', a));
                    let i = r.toString();
                    return i ? '?'.concat(i) : void 0;
                }
                constructor(e) {
                    ((0, x._)(this, 'type', 'downloadInfoSource'),
                        (0, x._)(this, 'data', void 0),
                        (0, x._)(this, 'vsid', void 0),
                        (0, x._)(this, 'sourceIndex', void 0),
                        (0, x._)(this, 'loadingTime', void 0),
                        (0, x._)(this, 'getFileInfoResponseTime', void 0),
                        (0, x._)(this, 'url', void 0),
                        (0, x._)(this, 'positionSec', void 0),
                        (this.data = e.data),
                        (this.vsid = e.vsid),
                        (this.loadingTime = e.loadingTime),
                        (this.getFileInfoResponseTime = e.getFileInfoResponseTime),
                        (this.url = e.url),
                        (this.sourceIndex = e.sourceIndex));
                }
            }
            !(function (e) {
                ((e.TRACK = 'track'), (e.STREAM = 'stream'));
            })(d || (d = {}));
            let tz = { history: 30, rotor: 5, ynison: 2 };
            class tQ {
                set(e, t, a) {
                    this.records = this.records.filter((a) => a.category !== e || a.key !== t);
                    let r = JSON.stringify(a);
                    (this.records.filter((t) => t.category === e).length >= tz[e] &&
                        (this.records.splice(
                            this.records.findIndex((t) => t.category === e),
                            1,
                        ),
                        this.evicted++),
                        this.records.push({ category: e, key: t, json: r }));
                }
                get(e, t) {
                    let a = this.records.find((a) => a.category === e && a.key === t);
                    return a ? JSON.parse(a.json) : void 0;
                }
                values(e) {
                    return this.records.filter((t) => t.category === e).map((e) => JSON.parse(e.json));
                }
                get coverage() {
                    return { evicted: this.evicted, records: this.records.length };
                }
                clear() {
                    this.records = [];
                }
                constructor() {
                    ((0, x._)(this, 'records', []), (0, x._)(this, 'evicted', 0));
                }
            }
            class tH {
                recordSessionDiagnosticEvent(e, t) {
                    if (this.destroyed) return;
                    let a = this.getIdentity(e),
                        r = ''.concat(a, ':').concat(t.operationId);
                    if ('requested' === t.phase) return void this.store.set('rotor', r, { contextDebugId: a, ...t, startedAt: t.timestamp });
                    let i = this.store.get('rotor', r);
                    i && this.store.set('rotor', r, { ...i, ...t, startedAt: i.startedAt });
                }
                recordYnisonQueueDiagnosticEvent(e, t) {
                    if (this.destroyed) return;
                    let a = this.getIdentity(e),
                        r = ''.concat(a, ':').concat(t.operationId);
                    if ('applying' === t.phase) return void this.store.set('ynison', r, { contextDebugId: a, ...t, startedAt: t.timestamp });
                    let i = this.store.get('ynison', r);
                    i && this.store.set('ynison', r, { ...i, ...t, startedAt: i.startedAt });
                }
                recordQueueObservation(e, t, a) {
                    if (this.destroyed) return;
                    let r = t.currentEntity.value;
                    r &&
                        this.store.set('history', String(++this.nextHistoryId), {
                            contextDebugId: this.getIdentity(r.context.data),
                            timestamp: Date.now(),
                            kind: e,
                            method: a,
                            entityDebugId: this.getIdentity(r.entity),
                            trackId: String(r.entity.data.meta.id),
                            index: t.index.value,
                            livePlayableIndex: t.livePlayableIndex.value,
                            queueLength: t.entityList.value.length,
                        });
                }
                capture(e, t, a) {
                    var r, i, s;
                    if (this.destroyed) return;
                    let n = this.getIdentity(e.context.data),
                        o = (0, e6.i)(e.context) ? e.context.data : void 0,
                        l = (e) => this.store.values(e).filter((e) => e.contextDebugId === n),
                        u = new Map();
                    t.order.value.forEach((e, t) => u.set(e, t));
                    let d = [],
                        c = {
                            schemaVersion: 1,
                            status: 'collected',
                            timestamp: Date.now(),
                            puid: this.getPuid(),
                            context: {
                                contextDebugId: n,
                                id: e.context.data.meta.id,
                                seeds: null == o || null == (r = o.seeds) ? void 0 : r.slice(),
                                sessionSeeds: null == o || null == (i = o.meta.session) ? void 0 : i.wave.seeds.slice(),
                                radioSessionId: null == o || null == (s = o.meta.session) ? void 0 : s.radioSessionId,
                                cloneSessionId: null == o ? void 0 : o.cloneSessionId,
                            },
                            current: this.projectEntity(e),
                            duplicateCount: a.length,
                            occurrences: a.map((e) => {
                                var a;
                                return { entityListIndex: e, orderIndex: null != (a = u.get(e)) ? a : -1, ...this.projectEntity(t.entityList.value[e]) };
                            }),
                            queue: {
                                index: t.index.value,
                                livePlayableIndex: t.livePlayableIndex.value,
                                shuffle: t.shuffle.value,
                                repeat: t.repeat.value,
                                order: t.order.value.slice(),
                                items: t.entityList.value.map((e) => this.projectEntity(e)),
                            },
                            history: l('history'),
                            rotor: l('rotor'),
                            ynison: l('ynison'),
                            coverage: { ...this.store.coverage, omittedSections: d },
                        },
                        h = new TextEncoder();
                    for (let { section: e } of ['history', 'rotor', 'ynison', 'queue', 'occurrences', 'context', 'current', 'puid']
                        .map((e) => ({ section: e, bytes: h.encode(JSON.stringify(c[e])).length }))
                        .sort((e, t) => t.bytes - e.bytes)) {
                        if (h.encode(JSON.stringify(c)).length <= 32768) break;
                        (delete c[e], d.push(e));
                    }
                    return c;
                }
                destroy() {
                    ((this.destroyed = !0), this.store.clear(), (this.identities = new WeakMap()));
                }
                getIdentity(e) {
                    let t = this.identities.get(e);
                    return (void 0 === t && ((t = ++this.nextIdentity), this.identities.set(e, t)), t);
                }
                projectEntity(e) {
                    var t, a;
                    let { entity: r } = e,
                        { data: i } = r,
                        s = i.sourceContextData;
                    return {
                        entityDebugId: this.getIdentity(r),
                        contextDebugId: this.getIdentity(e.context.data),
                        trackId: String(i.meta.id),
                        albumId: 'albums' in i.meta ? (null == (a = i.meta.albums) || null == (t = a[0]) ? void 0 : t.id) : 'albumId' in i.meta ? i.meta.albumId : void 0,
                        type: i.type,
                        playId: r.playId,
                        hidden: r.hidden,
                        isRestored: 'isRestored' in i ? i.isRestored : void 0,
                        wasPlayed: (0, eg.$)(r) ? r.data.wasPlayed : void 0,
                        radioSessionId: (0, eg.$)(r) ? r.data.radioSessionId : void 0,
                        batchId: (0, eg.$)(r) ? r.data.batchId : void 0,
                        lastChangeMethod: e.lastChangeMethod,
                        sourceContext: s ? { type: s.type, id: s.meta.id } : void 0,
                    };
                }
                constructor(e) {
                    ((0, x._)(this, 'getPuid', void 0),
                        (0, x._)(this, 'store', new tQ()),
                        (0, x._)(this, 'identities', new WeakMap()),
                        (0, x._)(this, 'nextIdentity', 0),
                        (0, x._)(this, 'nextHistoryId', 0),
                        (0, x._)(this, 'destroyed', !1),
                        (this.getPuid = e));
                }
            }
            !(function (e) {
                ((e.WANT_PLAY_TRACK = 'WANT_PLAY_TRACK'),
                    (e.TRACK_IS_BUFFERING = 'TRACK_IS_BUFFERING'),
                    (e.TRACK_IS_PLAYING = 'TRACK_IS_PLAYING'),
                    (e.TRACK_IS_PLAYING_MISSED = 'TRACK_IS_PLAYING_MISSED'),
                    (e.TRACK_ERROR_PREPARE = 'TRACK_ERROR_PREPARE'),
                    (e.TRACK_ERROR_INITIAL_BUFFERING = 'TRACK_ERROR_INITIAL_BUFFERING'),
                    (e.TRACK_ERROR_PLAYING = 'TRACK_ERROR_PLAYING'),
                    (e.REQUEST_TIME = 'REQUEST_TIME'),
                    (e.FIRST_WAVE_TRACK_VISIT = 'FIRST_WAVE_TRACK_VISIT'),
                    (e.TRACK_ERROR_PRE_FETCH = 'TRACK_ERROR_PRE_FETCH'),
                    (e.WANT_PLAY_STREAM = 'WANT_PLAY_STREAM'),
                    (e.STREAM_IS_PLAYING = 'STREAM_IS_PLAYING'),
                    (e.STREAM_IS_PLAYING_MISSED = 'STREAM_IS_PLAYING_MISSED'),
                    (e.STREAM_ERROR_PLAYING = 'STREAM_ERROR_PLAYING'),
                    (e.STREAM_ERROR_INITIAL_BUFFERING = 'STREAM_ERROR_INITIAL_BUFFERING'),
                    (e.STREAM_ERROR_PREPARE = 'STREAM_ERROR_PREPARE'),
                    (e.STREAM_IS_BUFFERING = 'STREAM_IS_BUFFERING'));
            })(c || (c = {}));
            let tX = {
                [c.WANT_PLAY_STREAM]: 'radio_want_play_stream',
                [c.STREAM_IS_PLAYING]: 'radio_stream_is_playing',
                [c.STREAM_IS_PLAYING_MISSED]: 'radio_stream_is_playing_missed',
                [c.STREAM_IS_BUFFERING]: 'radio_stream_is_buffering',
                [c.STREAM_ERROR_INITIAL_BUFFERING]: 'radio_stream_error_initial_buffering',
                [c.STREAM_ERROR_PLAYING]: 'radio_stream_error_playing',
            };
            var t$ = a(70936);
            let tJ = {
                [c.WANT_PLAY_TRACK]: 'want_play_track',
                [c.TRACK_IS_PLAYING]: 'track_is_playing',
                [c.TRACK_IS_PLAYING_MISSED]: 'track_is_playing_missed',
                [c.TRACK_IS_BUFFERING]: 'track_is_buffering',
                [c.TRACK_ERROR_PREPARE]: 'track_error_prepare',
                [c.TRACK_ERROR_INITIAL_BUFFERING]: 'track_error_initial_buffering',
                [c.TRACK_ERROR_PLAYING]: 'track_error_playing',
            };
            var tZ = a(59359),
                t0 = a(16473);
            function t1(e) {
                switch (e) {
                    case tZ.e.LOSSLESS:
                    case t0.e.HIGH_QUALITY:
                        return h.LOSSLESS;
                    case tZ.e.NQ:
                    case t0.e.BALANCED:
                        return h.NQ;
                    case tZ.e.LQ:
                    case t0.e.EFFICIENT:
                        return h.LQ;
                    case tZ.e.PREVIEW:
                    case t0.e.PREVIEW:
                        return h.PREVIEW;
                    case tZ.e.SMART_PREVIEW:
                        return h.SMART_PREVIEW;
                    default:
                        return;
                }
            }
            function t5(e, t, a, r) {
                a &&
                    (e
                        ? (console.group(''.concat(null != t ? t : 'Untitled Log Metrics Event Info')),
                          console.table(e.data),
                          r && (console.group('Поля только для отладки. Эти значения не отправляются в событии метрики'), console.table(r), console.groupEnd()),
                          console.group('Raw event'),
                          console.dir(e),
                          console.groupEnd(),
                          console.groupEnd())
                        : console.error('Event in logEvent method not provided'));
            }
            !(function (e) {
                ((e.LOSSLESS = 'Lossless'), (e.NQ = 'NQ'), (e.LQ = 'LQ'), (e.PREVIEW = 'Preview'), (e.SMART_PREVIEW = 'SmartPreview'));
            })(h || (h = {}));
            class t3 {
                buildWantPlayCtx() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.trunc(performance.now());
                    return { now: e, expectedQuality: this.mediaConfigController ? t1(this.mediaConfigController.quality.value) : void 0 };
                }
                buildPlayingCtx() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.trunc(performance.now());
                    return { now: e };
                }
                setOnSendError(e) {
                    this.onSendError = e;
                }
                handleWantPlay(e) {
                    var t;
                    let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.trunc(performance.now()),
                        { event: r, payload: i } = this.builder.buildWantPlayEvent(e, this.buildWantPlayCtx(a)),
                        s = null == (t = this.buildEventDataExtension) ? void 0 : t.call(this, r.name),
                        n = this.extendEventData(r, s);
                    return (
                        this.wantPlayEvents.size > 0 && this.handlePlayingMissed(),
                        this.reportedInitialBufferingPlayIds.clear(),
                        this.reportedPreFetchTrackIds.clear(),
                        this.wantPlayEvents.set(e.entity.playId, { payload: i, wantPlayDataExtension: s }),
                        this.logEvent(n),
                        this.emit(n),
                        n
                    );
                }
                handlePlayingMissed() {
                    let e = Array.from(this.wantPlayEvents.entries())[0];
                    if (!e) return null;
                    let [t, { payload: a, wantPlayDataExtension: r }] = e,
                        i = this.builder.buildPlayingMissedEvent(t, a),
                        s = this.extendEventData(i, r);
                    return (this.wantPlayEvents.delete(t), this.emit(s), this.logEvent(s), s);
                }
                handlePlaying(e, t) {
                    var a;
                    let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.trunc(performance.now()),
                        i = this.wantPlayEvents.get(e.entity.playId),
                        s = i ? this.builder.buildPlayingEvent(e, i.payload, t, this.buildPlayingCtx(r)) : null,
                        n = s ? this.extendEventData(s, null == (a = this.buildEventDataExtension) ? void 0 : a.call(this, s.name)) : null;
                    return (n && (this.wantPlayEvents.delete(e.entity.playId), this.emit(n)), this.logEvent(n), n);
                }
                handleBuffering(e) {
                    var t;
                    let a = this.builder.buildBufferingEvent(e);
                    if (!a) return null;
                    let r = this.extendEventData(a, null == (t = this.buildEventDataExtension) ? void 0 : t.call(this, a.name));
                    return (this.emit(r), this.logEvent(r), r);
                }
                handleError(e, t) {
                    var a;
                    let r = this.normalizeMediaElementError(e),
                        i = this.normalizeInitialBufferingError(r, t);
                    if (null === i || (i instanceof D.LI && i.code === D.QC.PRE_FETCH && !this.shouldReportPreFetchError(t))) return null;
                    let s = this.builder.buildErrorEvent(i, t),
                        n = s ? this.extendEventData(s, null == (a = this.buildEventDataExtension) ? void 0 : a.call(this, s.name)) : null;
                    return (
                        n && this.isInitialBufferingEvent(n) && this.reportedInitialBufferingPlayIds.add(t.entity.playId),
                        this.maybeCleanupWantPlayOnError(i, t),
                        n && this.emit(n),
                        this.logEvent(n),
                        n
                    );
                }
                normalizeMediaElementError(e) {
                    return e instanceof $.t && !(e instanceof D.LI) && e.code === D.QC.MEDIA_ELEMENT_ERROR
                        ? new D.LI('Core media element error', { code: D.QC.MEDIA_ELEMENT_ERROR, cause: e })
                        : e;
                }
                normalizeInitialBufferingError(e, t) {
                    if (!(e instanceof D.LI) || 0 !== t.entity.totalPlayedSeconds) return e;
                    let a = t.entity.playId;
                    if (
                        ((e.code === D.QC.MEDIA_ELEMENT_ERROR && this.wantPlayEvents.has(a)) || (e.code === D.QC.PLAY && !this.isAbortError(e.cause))) &&
                        this.reportedInitialBufferingPlayIds.has(a)
                    )
                        return null;
                    if (e.code === D.QC.MEDIA_ELEMENT_ERROR && this.wantPlayEvents.has(a)) {
                        var r;
                        return new D.LI('Core play error', { code: D.QC.PLAY, cause: null != (r = e.cause) ? r : e });
                    }
                    return e;
                }
                isInitialBufferingEvent(e) {
                    return e.name === c.TRACK_ERROR_INITIAL_BUFFERING || e.name === c.STREAM_ERROR_INITIAL_BUFFERING;
                }
                hasWantPlay(e) {
                    return this.wantPlayEvents.has(e);
                }
                clearPreFetchDedupe() {
                    this.reportedPreFetchTrackIds.clear();
                }
                shouldReportPreFetchError(e) {
                    let t = String(e.entity.data.meta.id);
                    return !this.reportedPreFetchTrackIds.has(t) && (this.reportedPreFetchTrackIds.add(t), !0);
                }
                maybeCleanupWantPlayOnError(e, t) {
                    e instanceof D.LI &&
                        this.wantPlayEvents.has(t.entity.playId) &&
                        e.code !== D.QC.MEDIA_ELEMENT_ERROR &&
                        e.code !== D.QC.PRE_FETCH &&
                        (this.isAbortError(e.cause) || this.wantPlayEvents.delete(t.entity.playId));
                }
                isAbortError(e) {
                    return 'object' == typeof e && null !== e && 'name' in e && 'AbortError' === e.name;
                }
                emit(e) {
                    var t, a, r, i;
                    ((t = this.transports),
                        (a = this.onSendError),
                        (r = this.onMetricsEvent),
                        (i = this.logger),
                        t.forEach((t) => {
                            Promise.resolve()
                                .then(() => {
                                    let a = t.send(e);
                                    return a instanceof Promise ? a : Promise.resolve();
                                })
                                .catch((e) => {
                                    null == a || a(new $.t('Failed to send metrics', { code: 'E_METRICS_SEND', cause: (0, ei.y0)(e) }));
                                });
                        }),
                        r &&
                            Promise.resolve()
                                .then(() => r(e))
                                .catch((t) => {
                                    try {
                                        null == i || i.error('[MetricsPlugin] Failed to record player metrics', { eventName: e.name, error: t });
                                    } catch (a) {
                                        console.error('[MetricsPlugin] Failed to report metrics event error', { eventName: e.name, error: t, diagnosticsError: a });
                                    }
                                }));
                }
                extendEventData(e, t) {
                    return t ? { ...e, data: { ...t, ...e.data } } : e;
                }
                logEvent(e) {
                    t5(e, null == e ? void 0 : e.name, this.enableDebugMode);
                }
                constructor(e) {
                    let t;
                    ((0, x._)(this, 'builder', void 0),
                        (0, x._)(this, 'buildEventDataExtension', void 0),
                        (0, x._)(this, 'transports', void 0),
                        (0, x._)(this, 'onMetricsEvent', void 0),
                        (0, x._)(this, 'logger', void 0),
                        (0, x._)(this, 'mediaConfigController', void 0),
                        (0, x._)(this, 'enableDebugMode', void 0),
                        (0, x._)(this, 'onSendError', void 0),
                        (0, x._)(this, 'wantPlayEvents', new Map()),
                        (0, x._)(this, 'reportedInitialBufferingPlayIds', new Set()),
                        (0, x._)(this, 'reportedPreFetchTrackIds', new Set()),
                        (this.builder = e.builder),
                        (this.buildEventDataExtension = e.buildEventDataExtension),
                        (this.transports = e.transports),
                        (this.onMetricsEvent = e.reporter
                            ? ((t = e.reporter),
                              (e) => {
                                  var a;
                                  let r =
                                      null !=
                                      (a = ((e) => {
                                          if (!Object.hasOwn(tJ, e.name)) return;
                                          let t = { content_type: e.data.contentType },
                                              a = tJ[e.name],
                                              r = [{ kind: 'count', name: a, labels: t }];
                                          if (e.name === c.TRACK_IS_PLAYING) {
                                              let { time: i, extraTrackType: s } = e.data;
                                              if (Number.isSafeInteger(i) && i >= 0) {
                                                  let e = s ? { ...t, extra_track_type: s.toLowerCase() } : t;
                                                  r.push(new t$.d.Millis({ name: ''.concat(a, '_time'), value: i, labels: e }));
                                              }
                                          }
                                          return r;
                                      })(e))
                                          ? a
                                          : ((e) => {
                                                if (!Object.hasOwn(tX, e.name)) return;
                                                let { radioStreamSlug: t } = e.data;
                                                if ('string' == typeof t && 0 !== t.trim().length)
                                                    return [{ kind: 'count', name: tX[e.name], labels: { radio_stream: t } }];
                                            })(e);
                                  (null == r ? void 0 : r.length) && t.send(r);
                              })
                            : void 0),
                        (this.logger = e.logger),
                        (this.mediaConfigController = e.mediaConfigController),
                        (this.enableDebugMode = e.enableDebugMode));
                }
            }
            class t8 extends $.t {
                constructor(e, { code: t = 'E_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'MediaProviderException'), Object.setPrototypeOf(this, t8.prototype));
                }
            }
            function t4(e) {
                let t, a, r;
                return (
                    !e.mediaSourceData ||
                        'error' in e.mediaSourceData.data ||
                        'downloadInfoSource' !== e.mediaSourceData.type ||
                        ((t = e.mediaSourceData.data.codec), (a = e.mediaSourceData.data.bitrate)),
                    e.expectedQuality && (r = t1(e.expectedQuality)),
                    { codec: t, bitrate: a, expectedQuality: r }
                );
            }
            function t2(e) {
                if (e instanceof Error) {
                    if ('statusCode' in e && 'number' == typeof e.statusCode) return e.statusCode;
                    if ('cause' in e && void 0 !== e.cause) return t2(e.cause);
                }
                if ('object' == typeof e && null !== e) {
                    if ('statusCode' in e && 'number' == typeof e.statusCode) return e.statusCode;
                    if ('cause' in e && void 0 !== e.cause) return t2(e.cause);
                }
            }
            (!(function (e) {
                ((e.GET_FILE_INFO = 'GetFileInfo'), (e.GET_URL = 'GetUrl'), (e.SOURCE = 'Source'));
            })(v || (v = {})),
                !(function (e) {
                    ((e.E_GET_MEDIA_SRC = 'E_GET_MEDIA_SRC'), (e.E_CREATE_SIGN = 'E_CREATE_SIGN'), (e.E_UNSUITABLE_ENTITY_TYPE = 'E_UNSUITABLE_ENTITY_TYPE'));
                })(y || (y = {})),
                (function (e) {
                    ((e.NETWORK = 'NETWORK'), (e.OTHER = 'OTHER'));
                })(p || (p = {})),
                (function (e) {
                    ((e.RESPONSE_CODE = 'ResponseCode'), (e.OTHER = 'OTHER'));
                })(m || (m = {})));
            let t6 = new Set(Object.values(y));
            function t7(e) {
                return e instanceof t8 || ('object' == typeof e && null !== e && 'code' in e && 'string' == typeof e.code && t6.has(e.code));
            }
            var t9 = a(32360);
            let ae = (e) => {
                var t, a;
                let { meta: r } = e.data,
                    i = 'albums' in r ? (null == (a = r.albums) || null == (t = a[0]) ? void 0 : t.type) : void 0,
                    s = i === U._.PODCAST || i === U._.PRACTICE;
                return !!(('type' in r && r.type && t9.y.includes(r.type)) || s);
            };
            function at(e) {
                return (null == e ? void 0 : e.data.type) === O.R.Generative;
            }
            var aa = a(51646);
            let ar = (e) => {
                let { entity: t } = e;
                return e.getFadeMode() === D.OQ.MIX ? aa.r.SET : (0, th.l)(t) ? aa.r.TRAILER : ae(t) || at(t) ? aa.r.NON_MUSIC : aa.r.TRACK;
            };
            class ai {
                buildWantPlayEvent(e, t) {
                    let { entity: a } = e,
                        r = this.profile.getIdentity(a),
                        i = ar(e);
                    return {
                        event: { name: this.profile.eventNames.wantPlay, data: { ...r, uuid: a.playId, expectedQuality: t.expectedQuality, contentType: i } },
                        payload: { ...r, time: t.now, contentType: i },
                    };
                }
                buildPlayingEvent(e, t, a, r) {
                    var i, s, n;
                    let { entity: o } = e,
                        l = this.profile.getIdentity(o),
                        { codec: u, bitrate: d, expectedQuality: c } = t4(o),
                        h = ar(e);
                    return {
                        name: this.profile.eventNames.isPlaying,
                        data: {
                            ...l,
                            time: r.now - t.time,
                            uuid: o.playId,
                            codec: u,
                            bitrate: d,
                            expectedQuality: c,
                            extraTrackType: this.profile.getExtraTrackType(a),
                            ...(null != (n = null == (i = (s = this.profile).buildExtraPlayingData) ? void 0 : i.call(s, a)) ? n : {}),
                            contentType: h,
                        },
                    };
                }
                buildPlayingMissedEvent(e, t) {
                    let { time: a, ...r } = t;
                    return { name: this.profile.eventNames.isPlayingMissed, data: { ...r, uuid: e } };
                }
                buildBufferingEvent(e) {
                    let { entity: t } = e;
                    if (0 === t.totalPlayedSeconds) return null;
                    let a = this.profile.getIdentity(t),
                        { codec: r, bitrate: i } = t4(t),
                        s = ar(e);
                    return { name: this.profile.eventNames.isBuffering, data: { ...a, uuid: t.playId, codec: r, bitrate: i, contentType: s } };
                }
                buildErrorEvent(e, t) {
                    var a, r, i;
                    let { entity: s } = t,
                        n = this.profile.getIdentity(s),
                        o = t4(s),
                        l = ar(t),
                        u = (function (e) {
                            let t = (function e(t) {
                                    return t7(t)
                                        ? t.code
                                        : (t instanceof Error && 'cause' in t && void 0 !== t.cause) ||
                                            ('object' == typeof t && null !== t && 'cause' in t && void 0 !== t.cause)
                                          ? e(t.cause)
                                          : void 0;
                                })(e),
                                a = t2(e),
                                r = t === y.E_GET_MEDIA_SRC || 'number' == typeof a,
                                i = r ? p.NETWORK : p.OTHER,
                                s = r && 'number' == typeof a ? m.RESPONSE_CODE : m.OTHER,
                                n = 'object' == typeof e && null !== e && 'code' in e && 'string' == typeof e.code ? e.code : 'E_UNKNOWN',
                                o = r && 'number' == typeof a ? String(a) : n;
                            return { type: i, subType: s, responseCode: a, code: o };
                        })(e);
                    if (e instanceof t8)
                        return {
                            name: this.profile.eventNames.errorPrepare,
                            data: {
                                ...n,
                                uuid: s.playId,
                                type: u.type,
                                subType: u.subType,
                                name: e.name,
                                code: u.code,
                                bitrate: o.bitrate,
                                codec: o.codec,
                                expectedQuality: o.expectedQuality,
                                contentType: l,
                                place: this.profile.errorPreparePlace,
                            },
                        };
                    if (e instanceof D.LI && e.code === D.QC.PLAY)
                        return this.isAbortError(e.cause)
                            ? null
                            : {
                                  name: this.profile.eventNames.errorInitialBuffering,
                                  data: {
                                      ...n,
                                      uuid: s.playId,
                                      type: u.type,
                                      subType: u.subType,
                                      name: e.name,
                                      code: u.code,
                                      bitrate: o.bitrate,
                                      codec: o.codec,
                                      expectedQuality: o.expectedQuality,
                                      contentType: l,
                                      place: v.SOURCE,
                                      ...(e.cause instanceof DOMException
                                          ? { causeCode: e.cause.code, causeMessage: e.cause.message, causeName: e.cause.name }
                                          : { causeCode: -1, causeMessage: 'Unknown error message', causeName: 'Unknown error name' }),
                                  },
                              };
                    if (e instanceof D.LI && e.code === D.QC.MEDIA_ELEMENT_ERROR)
                        return 0 === s.totalPlayedSeconds
                            ? null
                            : {
                                  name: this.profile.eventNames.errorPlaying,
                                  data: {
                                      ...n,
                                      uuid: s.playId,
                                      type: u.type,
                                      subType: u.subType,
                                      name: e.name,
                                      code: u.code,
                                      bitrate: o.bitrate,
                                      codec: o.codec,
                                      expectedQuality: o.expectedQuality,
                                      contentType: l,
                                      place: v.SOURCE,
                                      ...(e.cause instanceof MediaError
                                          ? { causeCode: e.cause.code, causeMessage: e.cause.message }
                                          : { causeCode: -1, causeMessage: 'Unknown cause' }),
                                  },
                              };
                    return null !=
                        (i =
                            null == (a = (r = this.profile).buildExtraErrorEvent)
                                ? void 0
                                : a.call(r, { error: e, identity: n, quality: o, contentType: l, errorTypeInfo: u }))
                        ? i
                        : null;
                }
                isAbortError(e) {
                    return 'object' == typeof e && null !== e && 'name' in e && 'AbortError' === e.name;
                }
                constructor(e) {
                    ((0, x._)(this, 'profile', void 0), (this.profile = e));
                }
            }
            let as = new Set([c.WANT_PLAY_STREAM, c.STREAM_IS_PLAYING, c.STREAM_ERROR_PREPARE, c.STREAM_ERROR_INITIAL_BUFFERING, c.STREAM_ERROR_PLAYING]);
            var an = a(94746);
            let ao = {
                eventNames: {
                    wantPlay: c.WANT_PLAY_STREAM,
                    isPlaying: c.STREAM_IS_PLAYING,
                    isPlayingMissed: c.STREAM_IS_PLAYING_MISSED,
                    isBuffering: c.STREAM_IS_BUFFERING,
                    errorPrepare: c.STREAM_ERROR_PREPARE,
                    errorInitialBuffering: c.STREAM_ERROR_INITIAL_BUFFERING,
                    errorPlaying: c.STREAM_ERROR_PLAYING,
                },
                errorPreparePlace: v.GET_URL,
                getIdentity: (e) => ({ radioStreamSlug: String(e.data.meta.id) }),
                getExtraTrackType: () => an.p.OTHER,
            };
            class al {
                setHooks(e) {
                    this.runner.setOnSendError((t) => e.afterError.promise(t));
                }
                onWantPlay(e) {
                    return this.runner.handleWantPlay(e);
                }
                onError(e, t) {
                    return this.runner.handleError(e, t);
                }
                onBuffering(e) {
                    return this.runner.handleBuffering(e);
                }
                onCanPlay(e) {
                    return this.runner.handlePlaying(e);
                }
                onPlaying(e) {
                    return this.runner.handlePlaying(e);
                }
                onEntityChange() {}
                onBeforeMediaStartPlaying() {}
                constructor(e) {
                    var t;
                    ((0, x._)(this, 'runner', void 0),
                        (this.runner = new t3({
                            builder: new ai(ao),
                            buildEventDataExtension: (function (e) {
                                return (t) => {
                                    if (!as.has(t)) return;
                                    let a = null == e ? void 0 : e();
                                    if (void 0 !== a) return { strmSessionId: a };
                                };
                            })(e.getStrmSessionId),
                            transports: e.transports,
                            reporter: e.reporter,
                            logger: e.logger,
                            mediaConfigController: e.mediaConfigController,
                            enableDebugMode: null == (t = e.variables) ? void 0 : t.enableDebugMode,
                        })));
                }
            }
            (f || (f = {})).GET_FILE_INFO = 'get_file_info';
            let au = {
                eventNames: {
                    wantPlay: c.WANT_PLAY_TRACK,
                    isPlaying: c.TRACK_IS_PLAYING,
                    isPlayingMissed: c.TRACK_IS_PLAYING_MISSED,
                    isBuffering: c.TRACK_IS_BUFFERING,
                    errorPrepare: c.TRACK_ERROR_PREPARE,
                    errorInitialBuffering: c.TRACK_ERROR_INITIAL_BUFFERING,
                    errorPlaying: c.TRACK_ERROR_PLAYING,
                },
                errorPreparePlace: v.GET_FILE_INFO,
                getIdentity: (e) => ({ trackId: String(e.data.meta.id) }),
                getExtraTrackType: (e) => e.extraTrackType,
                buildExtraPlayingData: (e) => {
                    let t = {};
                    return (
                        'number' == typeof e.trackUrlReceivedTime && (t.trackUrlReceivedTime = e.trackUrlReceivedTime),
                        'number' == typeof e.firstDataReceivedTime && (t.firstDataReceivedTime = e.firstDataReceivedTime),
                        'number' == typeof e.initialDataEnqueuedTime && (t.initialDataEnqueuedTime = e.initialDataEnqueuedTime),
                        t
                    );
                },
                buildExtraErrorEvent: (e) => {
                    let { error: t, identity: a, quality: r, contentType: i, errorTypeInfo: s } = e;
                    return t instanceof D.LI && t.code === D.QC.PRE_FETCH
                        ? {
                              name: c.TRACK_ERROR_PRE_FETCH,
                              data: {
                                  ...a,
                                  type: s.type,
                                  subType: s.subType,
                                  name: t.name,
                                  code: s.code,
                                  bitrate: r.bitrate,
                                  codec: r.codec,
                                  expectedQuality: r.expectedQuality,
                                  contentType: i,
                                  place: !(function e(t) {
                                      return (
                                          !!t7(t) ||
                                          (((t instanceof Error && 'cause' in t && void 0 !== t.cause) ||
                                              ('object' == typeof t && null !== t && 'cause' in t && void 0 !== t.cause)) &&
                                              e(t.cause))
                                      );
                                  })(t.cause)
                                      ? v.SOURCE
                                      : v.GET_FILE_INFO,
                              },
                          }
                        : null;
                },
            };
            class ad {
                setHooks(e) {
                    this.runner.setOnSendError((t) => {
                        e.afterError.promise(t);
                    });
                }
                onCurrentEntityVisit(e, t, a) {
                    let r;
                    if (!(0, eg.$)(e.entity) || e.entity.data.sourceContextData || e.entity.data.wasPlayed || this.visitedWaveTrackEntities.has(e.entity)) return null;
                    let i = String(e.entity.data.meta.id),
                        s = [];
                    t.forEach((e, t) => {
                        let { entity: a } = e;
                        String(a.data.meta.id) === i && s.push(t);
                    });
                    let n = s.length > 1;
                    if (n && a)
                        try {
                            r = a(s);
                        } catch (e) {
                            r = { schemaVersion: 1, status: 'unavailable' };
                        }
                    let o = { name: c.FIRST_WAVE_TRACK_VISIT, data: { isDuplicated: n, ...(r ? { debug: r } : {}) } };
                    return (
                        this.visitedWaveTrackEntities.add(e.entity), t5(o, o.name, this.enableDebugMode, { trackId: i, playId: e.entity.playId }), this.runner.emit(o), o
                    );
                }
                onBeforeMediaStartPlaying(e) {
                    var t, a;
                    if (!(e.mediaSourceData instanceof tj)) return null;
                    let r = String(e.data.meta.id),
                        i = null == (t = e.mediaSourceData) ? void 0 : t.getFileInfoResponseTime,
                        s = null == (a = e.mediaSourceData) ? void 0 : a.url,
                        n = null;
                    if ('number' == typeof i) {
                        let t = this.startupStageInfoByPlayId.get(e.playId);
                        this.startupStageInfoByPlayId.set(e.playId, { ...t, trackUrlReceivedTime: i });
                    }
                    return (
                        'number' == typeof i && s && (n = { name: c.REQUEST_TIME, data: { trackId: r, urlType: f.GET_FILE_INFO, url: s, time: i } }),
                        t5(n, null == n ? void 0 : n.name, this.enableDebugMode),
                        n && this.runner.emit(n),
                        n
                    );
                }
                onWantPlay(e) {
                    let t = Math.trunc(performance.now()),
                        a = this.startupStageInfoByPlayId.get(e.entity.playId);
                    return (
                        this.startupStageInfoByPlayId.clear(),
                        this.startupStageInfoByPlayId.set(e.entity.playId, { ...a, wantPlayStartedAt: t }),
                        this.runner.handleWantPlay(e, t)
                    );
                }
                onError(e, t) {
                    let a = this.runner.hasWantPlay(t.entity.playId),
                        r = this.runner.handleError(e, t);
                    return (a && !this.runner.hasWantPlay(t.entity.playId) && this.startupStageInfoByPlayId.delete(t.entity.playId), r);
                }
                onBuffering(e) {
                    return this.runner.handleBuffering(e);
                }
                onCanPlay(e) {
                    return this.handleTrackIsPlaying(e);
                }
                onPlaying(e) {
                    return this.handleTrackIsPlaying(e);
                }
                handleTrackIsPlaying(e) {
                    var t;
                    let a = Math.trunc(performance.now()),
                        r = (function (e) {
                            switch (e) {
                                case D.So.SET_INDEX:
                                case D.So.MOVE_BACKWARD:
                                    return an.p.FROM_QUEUE;
                                case D.So.AUTO_MOVE_FORWARD:
                                    return an.p.NEXT;
                                case D.So.ERROR_MOVE_FORWARD:
                                case D.So.DISLIKE_MOVE_FORWARD:
                                case D.So.MOVE_FORWARD:
                                    return an.p.SKIPPED;
                                default:
                                    return an.p.OTHER;
                            }
                        })(null == (t = this.addtionalInfoByPlayId.get(this.lastAdditionalInfoKey)) ? void 0 : t.entityChangeMethod),
                        i = this.runner.handlePlaying(e, this.buildTrackPlayingContext(e.entity.playId, r, a), a);
                    return (
                        i &&
                            (this.addtionalInfoByPlayId.delete(this.lastAdditionalInfoKey),
                            this.startupStageInfoByPlayId.delete(e.entity.playId),
                            (this.lastAdditionalInfoKey = null)),
                        i
                    );
                }
                onEntityChange(e, t) {
                    let { method: a } = t;
                    (this.runner.clearPreFetchDedupe(),
                        this.addtionalInfoByPlayId.size && this.addtionalInfoByPlayId.clear(),
                        (this.lastAdditionalInfoKey = e.playId),
                        this.addtionalInfoByPlayId.set(e.playId, { entityChangeMethod: a }));
                }
                onFirstDataReceived(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.trunc(performance.now()),
                        a = this.startupStageInfoByPlayId.get(e.playId);
                    (null != a && a.firstDataReceivedAt) || this.startupStageInfoByPlayId.set(e.playId, { ...a, firstDataReceivedAt: t });
                }
                buildTrackPlayingContext(e, t, a) {
                    let r = this.startupStageInfoByPlayId.get(e),
                        i = { extraTrackType: t, trackUrlReceivedTime: null == r ? void 0 : r.trackUrlReceivedTime };
                    if ('number' != typeof (null == r ? void 0 : r.wantPlayStartedAt) || 'number' != typeof r.firstDataReceivedAt) return i;
                    if ('number' == typeof r.trackUrlReceivedTime) {
                        let e = r.firstDataReceivedAt - r.wantPlayStartedAt - r.trackUrlReceivedTime;
                        e >= 0 && (i.firstDataReceivedTime = e);
                    }
                    let s = a - r.firstDataReceivedAt;
                    return (s >= 0 && (i.initialDataEnqueuedTime = s), i);
                }
                constructor(e) {
                    var t, a;
                    ((0, x._)(this, 'runner', void 0),
                        (0, x._)(this, 'addtionalInfoByPlayId', new Map()),
                        (0, x._)(this, 'startupStageInfoByPlayId', new Map()),
                        (0, x._)(this, 'lastAdditionalInfoKey', null),
                        (0, x._)(this, 'visitedWaveTrackEntities', new WeakSet()),
                        (0, x._)(this, 'enableDebugMode', void 0),
                        (this.runner = new t3({
                            builder: new ai(au),
                            transports: e.transports,
                            reporter: e.reporter,
                            logger: e.logger,
                            mediaConfigController: e.mediaConfigController,
                            enableDebugMode: null == (t = e.variables) ? void 0 : t.enableDebugMode,
                        })),
                        (this.enableDebugMode = null == (a = e.variables) ? void 0 : a.enableDebugMode));
                }
            }
            class ac {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    if (
                        (this.metricsStore.setHooks(t),
                        this.subscribeOnBufferedInfoChanged(a),
                        a.state.playerState.event.onChange(() => {
                            let e = a.state.playerState.event.value,
                                t = a.state.queueState.currentEntity.value;
                            (t &&
                                (e === D.Iu.CANPLAY && this.metricsStore.onCanPlay(t),
                                e === D.Iu.WAITING && this.recentMediaPlayerEventType !== D.Iu.SETTING_PROGRESS && this.metricsStore.onBuffering(t)),
                                (this.recentMediaPlayerEventType = e));
                        }),
                        this.waveDuplicateDiagnostics)
                    )
                        for (let e of (t.beforeInject.tap('MetricsPlugin', (e) => (this.recordQueueObservation('beforeInject', a), e)),
                        t.afterEntityRemove.tapPromise('MetricsPlugin', () => (this.recordQueueObservation('afterEntityRemove', a), Promise.resolve())),
                        t.afterSetupQueue.tap('MetricsPlugin', () => {
                            this.recordQueueObservation('afterSetupQueue', a);
                        }),
                        [a.state.queueState.entityList, a.state.queueState.order]))
                            this.diagnosticUnlisteners.push(
                                e.onChange(() => {
                                    this.recordQueueObservation('queueChanged', a);
                                }),
                            );
                    (a.state.queueState.currentEntity.onChange(() => {
                        let e = a.state.queueState.currentEntity.value;
                        if (e) {
                            var t, r;
                            (this.recordQueueObservation('entityVisited', a),
                                null == (t = (r = this.metricsStore).onCurrentEntityVisit) ||
                                    t.call(
                                        r,
                                        e,
                                        a.state.queueState.entityList.value,
                                        this.waveDuplicateDiagnostics
                                            ? (t) => {
                                                  var r;
                                                  return null == (r = this.waveDuplicateDiagnostics) ? void 0 : r.capture(e, a.state.queueState, t);
                                              }
                                            : void 0,
                                    ));
                        }
                    }),
                        t.beforeEntityChange.tapPromise('MetricsPlugin', (e) => {
                            this.recordQueueObservation('beforeEntityChange', a, e.method);
                            let t = a.state.queueState.currentEntity.value;
                            return (t && this.metricsStore.onEntityChange(t.entity, e), Promise.resolve());
                        }),
                        t.beforeEntityPlayingProcessStart.tapPromise('MetricsPlugin', () => {
                            this.subscribeOnBufferedInfoChanged(a);
                            let e = a.state.queueState.currentEntity.value;
                            return (e && ((this.firstDataReceivedPlayId = null), this.metricsStore.onWantPlay(e)), Promise.resolve());
                        }),
                        t.afterError.tapPromise('MetricsPlugin', (e) => {
                            let t = a.state.queueState.currentEntity.value,
                                r = a.state.queueState.nextEntity.value,
                                i = e instanceof D.LI && e.code === D.QC.PRE_FETCH && null != r ? r : t;
                            return (i && this.metricsStore.onError(e, i), Promise.resolve());
                        }),
                        t.afterMediaStartPlaying.tapPromise('MetricsPlugin', () => {
                            let e = a.state.queueState.currentEntity.value;
                            return (e && this.metricsStore.onPlaying(e), Promise.resolve());
                        }),
                        t.beforeMediaStartPlaying.tapPromise('MetricsPlugin', () => {
                            let e = a.state.queueState.currentEntity.value;
                            return (e && this.metricsStore.onBeforeMediaStartPlaying(e.entity), Promise.resolve());
                        }),
                        t.beforeDestroy.tapPromise('MetricsPlugin', () => {
                            var e;
                            return (
                                this.unsubscribeFromBufferedInfoChanged(),
                                this.diagnosticUnlisteners.forEach((e) => e()),
                                (this.diagnosticUnlisteners = []),
                                null == (e = this.waveDuplicateDiagnostics) || e.destroy(),
                                Promise.resolve()
                            );
                        }));
                }
                recordQueueObservation(e, t, a) {
                    try {
                        var r;
                        null == (r = this.waveDuplicateDiagnostics) || r.recordQueueObservation(e, t.state.queueState, a);
                    } catch (e) {}
                }
                subscribeOnBufferedInfoChanged(e) {
                    var t, a;
                    let r = null == (a = window.Ya) || null == (t = a.YaspAudioElement) ? void 0 : t.messenger;
                    r &&
                        ((this.bufferedInfoChangedMessenger === r && this.bufferedInfoChangedHandler) ||
                            (this.unsubscribeFromBufferedInfoChanged(),
                            (this.bufferedInfoChangedHandler = (t) => {
                                var a, r;
                                let { source: i, bufferedInfo: s } = t,
                                    n = e.state.queueState.currentEntity.value;
                                n &&
                                    0 !== s.audio.length &&
                                    this.firstDataReceivedPlayId !== n.entity.playId &&
                                    this.isCurrentSource(n.entity, i) &&
                                    ((this.firstDataReceivedPlayId = n.entity.playId),
                                    null == (a = (r = this.metricsStore).onFirstDataReceived) || a.call(r, n.entity, Math.trunc(performance.now())));
                            }),
                            r.on('BufferedInfoChanged', this.bufferedInfoChangedHandler),
                            (this.bufferedInfoChangedMessenger = r)));
                }
                unsubscribeFromBufferedInfoChanged() {
                    this.bufferedInfoChangedMessenger &&
                        this.bufferedInfoChangedHandler &&
                        (this.bufferedInfoChangedMessenger.off('BufferedInfoChanged', this.bufferedInfoChangedHandler),
                        (this.bufferedInfoChangedMessenger = void 0),
                        (this.bufferedInfoChangedHandler = void 0));
                }
                isCurrentSource(e, t) {
                    if (!(e.mediaSourceData instanceof tj)) return !1;
                    try {
                        let a = this.normalizeSource(e.mediaSourceData.src),
                            r = this.normalizeSource(t);
                        return null !== a && a === r;
                    } catch (e) {
                        return !1;
                    }
                }
                normalizeSource(e) {
                    try {
                        let t = new URL(e);
                        return ''.concat(t.origin).concat(t.pathname).concat(t.search);
                    } catch (e) {
                        return null;
                    }
                }
                constructor(e) {
                    var t, a;
                    ((0, x._)(this, 'waveDuplicateDiagnostics', void 0),
                        (0, x._)(this, 'diagnosticUnlisteners', []),
                        (0, x._)(this, 'recordSessionDiagnosticEvent', (e, t) => {
                            var a;
                            null == (a = this.waveDuplicateDiagnostics) || a.recordSessionDiagnosticEvent(e, t);
                        }),
                        (0, x._)(this, 'recordYnisonQueueDiagnosticEvent', (e, t) => {
                            var a;
                            null == (a = this.waveDuplicateDiagnostics) || a.recordYnisonQueueDiagnosticEvent(e, t);
                        }),
                        (0, x._)(this, 'metricsStore', void 0),
                        (0, x._)(this, 'recentMediaPlayerEventType', null),
                        (0, x._)(this, 'bufferedInfoChangedMessenger', void 0),
                        (0, x._)(this, 'bufferedInfoChangedHandler', void 0),
                        (0, x._)(this, 'firstDataReceivedPlayId', null));
                    let r = null != (a = null == (t = e.variables) ? void 0 : t.profile) ? a : d.TRACK;
                    ((this.metricsStore = (function (e, t) {
                        switch (e) {
                            case d.STREAM:
                                return new al(t);
                            case d.TRACK:
                            default:
                                return new ad(t);
                        }
                    })(r, e)),
                        r === d.TRACK && e.waveDuplicateDiagnostics && (this.waveDuplicateDiagnostics = new tH(e.waveDuplicateDiagnostics.getPuid)));
                }
            }
            class ah {
                apply(e) {
                    let { hooks: t, playback: a } = e,
                        r = this.mode.onChange(
                            () => {
                                let e = a.state.currentContext.value;
                                (0, e6.i)(e) && e.onContentRestrictionsChange(a);
                            },
                            { skipFirstChange: !0 },
                        );
                    t.beforeDestroy.tap('ContentRestrictionsObserverPlugin', r);
                }
                constructor(e) {
                    ((0, x._)(this, 'mode', void 0), (this.mode = e));
                }
            }
            var av = a(40700);
            let ay = [];
            function ap(e, t) {
                let a,
                    r,
                    i = e.state.queueState.order.value,
                    s = e.state.queueState.index.value,
                    n = e.state.currentContext.value,
                    o = e.state.queueState.entityList.value,
                    l = e.state.queueState.repeat.value === D.pM.CONTEXT;
                ay.forEach((e) => e());
                for (let t = s - 1; t >= 0; t--) {
                    let r = i[t];
                    if ('number' != typeof r) break;
                    let s = o[r],
                        n = null == s ? void 0 : s.canBePlayed({ index: t, entityChangeMethod: D.So.MOVE_BACKWARD, filterParams: e.state.queueState.filterParams.value });
                    if (void 0 !== s && !s.entity.hidden && n) {
                        a = s.entity;
                        break;
                    }
                }
                let u = !!a || l;
                for (let t = s + 1; t < i.length; t++) {
                    let a = i[t];
                    if ('number' != typeof a) break;
                    let s = o[a],
                        n = null == s ? void 0 : s.canBePlayed({ index: t, entityChangeMethod: D.So.MOVE_FORWARD, filterParams: e.state.queueState.filterParams.value });
                    if (void 0 !== s && !s.entity.hidden && n) {
                        r = s.entity;
                        break;
                    }
                }
                let d = () => (0, e6.i)(n) && (!n.data.meta.session || n.isLoadingTracks),
                    c = !!r || (l && !!a) || (!l && t);
                if (
                    (n &&
                        ((n.availableActions.moveBackward.value = u),
                        (n.availableActions.moveForward.value = c && !(0, av.S)(n) && !d()),
                        a || r || !l || ((n.availableActions.moveBackward.value = !1), (n.availableActions.moveForward.value = !1))),
                    (0, av.S)(n))
                )
                    return;
                if (!a) {
                    let t = e.state.playerState.progress.onChange((t) => {
                        n &&
                            t &&
                            (((l = e.state.queueState.repeat.value === D.pM.CONTEXT) && !a && !r) || !l) &&
                            (n.availableActions.moveBackward.value = t.position > D.DS);
                    });
                    ay.push(t);
                }
                let h = e.state.queueState.repeat.onChange((e) => {
                    if (n) {
                        if ((0, e6.i)(n) && !n.data.meta.session) {
                            n.availableActions.moveForward.value = !1;
                            return;
                        }
                        if (e === D.pM.CONTEXT) {
                            ((n.availableActions.moveBackward.value = !!a || (0 === s && !!r)), (n.availableActions.moveForward.value = !d() && (!!r || !!a)));
                            return;
                        }
                        ((n.availableActions.moveBackward.value = !!a), (n.availableActions.moveForward.value = !d() && (!!r || t)));
                    }
                });
                ay.push(h);
            }
            class am {
                apply(e) {
                    var t;
                    let { hooks: a, playback: r } = e,
                        i = () => {
                            !(function (e) {
                                let { playback: t, isVibeRepeatEnabled: a } = e,
                                    { value: r } = t.state.currentContext,
                                    { value: i } = t.state.queueState.currentEntity;
                                if (!r || !i) return;
                                let { meta: s } = i.entity.data,
                                    n = (0, e6.i)(r),
                                    o = (0, av.S)(r),
                                    l = 'type' in s && s.type && t9.y.includes(s.type),
                                    u = !n && !o && !l,
                                    d = (!n || a) && !o && !l;
                                ((r.availableActions.shuffle.value = u),
                                    (r.availableActions.repeat.value = d),
                                    !u && t.state.queueState.shuffle.value && t.toggleShuffle());
                                let c = t.state.queueState.repeat.value,
                                    h = !d && c !== D.pM.NONE,
                                    v = d && n && c === D.pM.CONTEXT;
                                (h || v) && t.setRepeatMode(D.pM.NONE);
                            })({ playback: r, isVibeRepeatEnabled: this.variables.isVibeRepeatEnabled });
                            let { value: e } = r.state.currentContext,
                                { value: t } = r.state.queueState.currentEntity,
                                a = void 0 !== t;
                            if (void 0 !== e && a) {
                                let a = ae(t.entity);
                                e.availableActions.speed.value = !!a;
                            }
                        };
                    (a.afterContextSet.tap('AvailableActionsPlugin', i), a.beforeMediaStartPlaying.tap('AvailableActionsPlugin', i));
                    let s =
                        null == (t = this.contentRestrictionMode)
                            ? void 0
                            : t.onChange(
                                  () => {
                                      ap(r, this.variables.isAutoflowEnabled);
                                  },
                                  { skipFirstChange: !0 },
                              );
                    (s && a.beforeDestroy.tap('AvailableActionsPlugin', s),
                        r.state.queueState.entityList.onChange(() => {
                            (i(), ap(r, this.variables.isAutoflowEnabled));
                        }),
                        r.state.queueState.filterParams.onChange(() => {
                            (i(), ap(r, this.variables.isAutoflowEnabled));
                        }),
                        r.state.queueState.index.onChange(() => {
                            ap(r, this.variables.isAutoflowEnabled);
                        }),
                        r.state.queueState.repeat.onChange((e) => {
                            let { value: t } = r.state.currentContext;
                            (0, e6.i)(t) && this.variables.isVibeRepeatEnabled && e === D.pM.CONTEXT && r.setRepeatMode(D.pM.ONE);
                        }));
                }
                constructor({ variables: e, contentRestrictionMode: t }) {
                    ((0, x._)(this, 'variables', void 0), (0, x._)(this, 'contentRestrictionMode', void 0), (this.variables = e), (this.contentRestrictionMode = t));
                }
            }
            class af {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    t.afterContextSet.tap('ApplyContextPlugin', () => {
                        let e = a.state.currentContext.value;
                        e && e instanceof D.EX && e.apply({ hooks: t, playback: a });
                    });
                }
            }
            class ag {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    (t.state.playerState.event.onChange(() => {
                        let { currentEntity: e } = t.state.queueState;
                        if (e.value)
                            switch (t.state.playerState.event.value) {
                                case D.Iu.PAUSED:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(D.Iu.PAUSED) });
                                    break;
                                case D.Iu.WAITING:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(D.Iu.WAITING) });
                                    break;
                                case D.Iu.PLAYING:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.PLAYING, reason: 'event-'.concat(D.Iu.PLAYING) });
                                    break;
                                case D.Iu.MEDIA_ELEMENT_ERROR:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(D.Iu.MEDIA_ELEMENT_ERROR) });
                            }
                    }),
                        a.afterMediaInterrupt.tapPromise('TotalPlayedTimePlugin', (e) => {
                            let { contextEntityPair: t, playId: a } = e;
                            return (
                                t.entity.playId === a && t.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'hook-afterMediaInterrupt' }), Promise.resolve()
                            );
                        }),
                        a.beforeEntityPlayingProcessStart.tapPromise('TotalPlayedTimePlugin', () => {
                            let { currentEntity: e } = t.state.queueState;
                            return (e.value && e.value.entity.clearTimeStagesOfPlayback(), Promise.resolve());
                        }),
                        a.afterMediaStartPlaying.tapPromise('TotalPlayedTimePlugin', () => {
                            let { currentEntity: e } = t.state.queueState;
                            return (e.value && e.value.entity.saveTimeStageOfPlayback({ stage: r.PLAYING, reason: 'hook-afterMediaStartPlaying' }), Promise.resolve());
                        }),
                        a.afterMediaEndPlaying.tapPromise('TotalPlayedTimePlugin', () => {
                            let { currentEntity: e } = t.state.queueState;
                            return (e.value && e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'hook-afterMediaEndPlaying' }), Promise.resolve());
                        }),
                        a.beforeEntityChange.tapPromise('TotalPlayedTimePlugin', () => {
                            let { currentEntity: e } = t.state.queueState;
                            return (e.value && e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'hook-beforeEntityChange' }), Promise.resolve());
                        }),
                        a.beforeContextSet.tapPromise('TotalPlayedTimePlugin', () => {
                            let { currentEntity: e } = t.state.queueState;
                            return (e.value && e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'hook-beforeContextSet' }), Promise.resolve());
                        }));
                }
            }
            var ab = a(81110),
                aE = a(51235),
                a_ = a(88178),
                aS = a(89916);
            (!(function (e) {
                ((e.AFTER_MEDIA_END_PLAYING = 'AFTER_MEDIA_END_PLAYING'),
                    (e.AFTER_MEDIA_INTERRUPT = 'AFTER_MEDIA_INTERRUPT'),
                    (e.BEFORE_CONTEXT_SET = 'BEFORE_CONTEXT_SET'),
                    (e.BEFORE_ENTITY_CHANGE = 'BEFORE_ENTITY_CHANGE'),
                    (e.AFTER_CONTEXT_END = 'AFTER_CONTEXT_END'));
            })(g || (g = {})),
                (function (e) {
                    ((e.START = 'start'), (e.END = 'end'), (e.PLAYING = 'playing'), (e.PAUSE = 'pause'));
                })(b || (b = {})));
            var aA = a(92511),
                aP = a(65878),
                ak = a(55563),
                aI = a(37397),
                aC = a(24885);
            let aT = (e) => !!(e && 'object' == typeof e && 'playId' in e && 'totalPlayedSeconds' in e),
                aR = (e) => {
                    let t = [e.find((e) => 0 === e.totalPlayedSeconds), (0, ak.A)(e, 'totalPlayedSeconds')];
                    return (0, aI.A)(t.filter(aT), 'totalPlayedSeconds');
                };
            class ax {
                use(e) {
                    return (this.middlewares.push(e), this);
                }
                run(e) {
                    let t = (a) => (a >= this.middlewares.length ? Promise.resolve() : (0, this.middlewares[a])(e, () => t(a + 1)));
                    return t(0);
                }
                constructor() {
                    (0, x._)(this, 'middlewares', []);
                }
            }
            class aD {
                getResult() {
                    return this.playData;
                }
                constructor(e) {
                    ((0, x._)(this, 'contextEntityPair', void 0),
                        (0, x._)(this, 'playType', void 0),
                        (0, x._)(this, 'totalPlayedSeconds', void 0),
                        (0, x._)(this, 'endPositionSeconds', void 0),
                        (0, x._)(this, 'dynamicData', void 0),
                        (0, x._)(this, 'hooks', void 0),
                        (0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'operation', void 0),
                        (0, x._)(this, 'clock', void 0),
                        (0, x._)(this, 'isCrossfadeEnabled', void 0),
                        (0, x._)(this, 'playData', {}),
                        (this.contextEntityPair = e.contextEntityPair),
                        (this.playType = e.playType),
                        (this.totalPlayedSeconds = e.totalPlayedSeconds),
                        (this.endPositionSeconds = e.endPositionSeconds),
                        (this.dynamicData = e.dynamicData),
                        (this.hooks = e.hooks),
                        (this.playback = e.playback),
                        (this.operation = e.operation),
                        (this.clock = e.clock),
                        (this.isCrossfadeEnabled = e.isCrossfadeEnabled));
                }
            }
            class aw extends $.t {
                constructor(e, { code: t = 'E_PLAYS', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'PlaysException'), Object.setPrototypeOf(this, aw.prototype));
                }
            }
            let aO = (e, t) => {
                var a, r, i;
                let { entity: s, context: n } = e.contextEntityPair;
                if (!s.playId) {
                    let t = {};
                    ((t.contextId = n.data.meta.id), (t.entityId = s.data.meta.id));
                    let a = new aw('Trying to '.concat(e.operation, ' without playId'), { data: t });
                    throw (null == (r = e.hooks) || r.afterError.promise(a), a);
                }
                let o = (null == (a = s.data.additional) ? void 0 : a.from) || n.from;
                if (!o) {
                    let t = new aw('from field is required for '.concat(e.operation, ', but was not found in plays data'));
                    throw (null == (i = e.hooks) || i.afterError.promise(t), t);
                }
                return ((e.playData.playId = s.playId), (e.playData.from = o), t());
            };
            function aN(e) {
                return (null == e ? void 0 : e.data.type) === es.K.Radio;
            }
            function aM(e) {
                if ((0, th.l)(e)) {
                    var t;
                    if ('smartPreviewParams' in e.data.meta && (null == (t = e.data.meta.smartPreviewParams) ? void 0 : t.durationMs))
                        return e.data.meta.smartPreviewParams.durationMs / 1e3;
                } else if ('durationMs' in e.data.meta && e.data.meta.durationMs) return e.data.meta.durationMs / 1e3;
                return 0;
            }
            let aL = (e, t) => {
                    let { entity: a, context: r } = e.contextEntityPair,
                        i = aM(a),
                        s = e.totalPlayedSeconds,
                        n = e.endPositionSeconds;
                    return (
                        0.5 > Math.abs(i - e.totalPlayedSeconds) && (s = i),
                        0.5 > Math.abs(i - e.endPositionSeconds) && (n = i),
                        aN(r) && (n = s),
                        (e.playData.totalPlayedSeconds = s),
                        (e.playData.endPositionSeconds = n),
                        (e.playData.trackLengthSeconds = i),
                        t()
                    );
                },
                aF = (e) => {
                    if (e.mediaSourceData && 'urls' in e.mediaSourceData.data) {
                        let t = e.mediaSourceData.data.urls[0];
                        if (t && t.startsWith('blob:')) return !0;
                    }
                    return !1;
                };
            function aq(e) {
                return (null != e ? e : new Date()).toISOString();
            }
            let aU = (e, t) => {
                    var a;
                    let { entity: r, context: i } = e.contextEntityPair;
                    ((e.playData.timestamp = aq(e.clock())),
                        (e.playData.albumId = (function (e) {
                            let t;
                            if ('albums' in e.data.meta) {
                                let {
                                    data: {
                                        meta: { albums: a },
                                    },
                                } = e;
                                if (a) {
                                    let e = a[0];
                                    e && (t = String(e.id));
                                }
                            }
                            return t;
                        })(r)),
                        (e.playData.context = i.data.type),
                        (e.playData.contextItem = String(i.data.meta.id)),
                        (e.playData.addTracksToPlayerTime = r.addTracksToPlayerTime),
                        (e.playData.fromCache = aF(r)),
                        (e.playData.isRestored = !!r.data.isRestored));
                    let s = (null == (a = r.data.additional) ? void 0 : a.utmLink) || i.utmLink || {};
                    return ((e.playData = { ...e.playData, ...s }), t());
                },
                aV = (e, t) => ((e.playData.audioAuto = 'none'), (e.playData.audioOutputName = 'Динамик'), (e.playData.audioOutputType = 'Speaker'), t()),
                aB = (e, t) => {
                    let a,
                        { entity: r, context: i } = e.contextEntityPair,
                        s = String(r.data.meta.id);
                    if ((0, av.S)(i)) {
                        var n;
                        a = { generativeStreamId: (null == (n = i.data.meta.stream) ? void 0 : n.id) ? String(i.data.meta.stream.id) : void 0 };
                    } else a = { trackId: s };
                    return ((e.playData = { ...e.playData, ...a }), t());
                },
                aK = (e, t) => {
                    let { context: a } = e.contextEntityPair;
                    if ((0, e6.i)(a) && a.data.meta.session) {
                        var r, i, s;
                        let { dynamicData: t } = e,
                            n = (0, eg.$)(e.contextEntityPair.entity) || (0, eD.b)(e.contextEntityPair.entity) ? e.contextEntityPair.entity.data.batchId : void 0,
                            {
                                wave: { seeds: o, stationId: l },
                            } = a.data.meta.session;
                        ((e.playData.radioSessionId = null != (r = t.radioSessionId) ? r : a.data.meta.session.radioSessionId),
                            (e.playData.batchId = null != (i = null != n ? n : t.radioBatchId) ? i : a.data.meta.session.batchId),
                            (e.playData.isFromAutoflow = t.isFromAutoflow),
                            (e.playData.isFromPumpkin = t.isFromPumpkin),
                            (e.playData.context = 'radio'),
                            (e.playData.contextItem = null != (s = t.contextItem) ? s : o.join() || l));
                    }
                    return t();
                };
            var aW = a(99344);
            let aG = (e, t) => {
                let { context: a } = e.contextEntityPair;
                return (
                    (0, aW.K)(a) &&
                        ((e.playData.playlistId = ''.concat(a.data.meta.uid, ':').concat(a.data.meta.kind)),
                        (e.playData.contextItem = ''.concat(a.data.meta.uid, ':').concat(a.data.meta.kind))),
                    t()
                );
            };
            var aY = a(27294),
                aj = a(59758);
            let az = (e, t) => {
                    let { context: a } = e.contextEntityPair;
                    if ((0, aY.p)(a)) {
                        var r;
                        let t = [aj.b.Search, aj.b.Other],
                            i = null != (r = a.data.overrideContextType) ? r : aj.b.Other;
                        ((e.playData.context = i), t.includes(i) && (e.playData.contextItem = null));
                    }
                    return t();
                },
                aQ = (e, t) => {
                    let { entity: a } = e.contextEntityPair;
                    return ((0, th.l)(a) && (e.playData.smartPreview = !0), t());
                },
                aH = (e, t) => {
                    var a, r;
                    let { dynamicData: i, playType: s } = e;
                    return (
                        (e.playData.seek = null != (a = i.seek) && a),
                        (e.playData.pause = null != (r = i.pause) && r),
                        (e.playData.startTimestamp = i.startTimestamp),
                        s !== b.START && (e.playData.maxPlayerStage = i.maxPlayerStage),
                        (e.playData.isRepeated = i.hookSource === g.AFTER_MEDIA_END_PLAYING && i.repeatMode === D.pM.ONE),
                        t()
                    );
                };
            var aX = a(1035);
            let a$ = (e, t) => {
                let a,
                    { dynamicData: r, playType: i } = e;
                if (void 0 !== r.changeReason) return ((e.playData.changeReason = r.changeReason), t());
                if (!r.hookSource) return (i === b.PLAYING && (e.playData.changeReason = aX.J.IN_PROGRESS), t());
                switch (r.hookSource) {
                    case g.AFTER_MEDIA_END_PLAYING:
                        a = aX.J.FINISH;
                        break;
                    case g.AFTER_MEDIA_INTERRUPT:
                        a = aX.J.IN_PROGRESS;
                        break;
                    case g.BEFORE_CONTEXT_SET:
                        a = aX.J.OTHER_TRACK;
                        break;
                    case g.BEFORE_ENTITY_CHANGE:
                    case g.AFTER_CONTEXT_END:
                        a = (function (e, t) {
                            if (!e) return aX.J.OTHER_TRACK;
                            switch (e) {
                                case D.So.AUTO_MOVE_FORWARD:
                                    return aX.J.FINISH;
                                case D.So.ERROR_MOVE_FORWARD:
                                case D.So.DISLIKE_MOVE_FORWARD:
                                case D.So.MOVE_FORWARD:
                                    return t ? aX.J.DISLIKE : aX.J.SKIP;
                                case D.So.MOVE_BACKWARD:
                                    return aX.J.BACK_SKIP;
                                default:
                                    return aX.J.OTHER_TRACK;
                            }
                        })(r.entityChangeMethod, r.wasDislikedOnChange);
                }
                return ((e.playData.changeReason = a), t());
            };
            function aJ(e) {
                let t = e.state.mediaPlayersStore.value[G.e.AUDIO];
                return !!t && !!(0, D.uo)(t) && t.isReadyForAudioEffect.value;
            }
            let aZ = (e, t) => {
                    if ((0, av.S)(e.contextEntityPair.context)) return t();
                    let a = aJ(e.playback),
                        r = e.contextEntityPair.getCrossParams(),
                        i = e.contextEntityPair.getFadeMode();
                    if (
                        ((e.playData.fadeMode = a && r ? i : D.OQ.NONE),
                        !(function (e) {
                            let t = e.contextEntityPair.getCrossParams(),
                                a = e9(e.contextEntityPair.context),
                                r = !!e.isCrossfadeEnabled && e.isCrossfadeEnabled.value,
                                i = a || (r && e.contextEntityPair.getFadeMode() !== D.OQ.NONE);
                            if (!t || !i || e.playback.state.queueState.repeat.value === D.pM.ONE) {
                                e.playData.expectedTrackLengthSeconds = aM(e.contextEntityPair.entity);
                                return;
                            }
                            e.playData.expectedTrackLengthSeconds = t.outStart - t.inStart;
                        })(e),
                        e.dynamicData.startedWithCrossfade && r)
                    )
                        e.playData.startPositionSeconds = r.inStart;
                    else {
                        var s;
                        e.playData.startPositionSeconds = null != (s = e.contextEntityPair.positionSec) ? s : 0;
                    }
                    return t();
                },
                a0 = (e, t) => {
                    let { context: a } = e.contextEntityPair,
                        { livePlayableIndex: r, index: i } = e.playback.state.queueState,
                        s = i.value === r.value;
                    return ((0, av.S)(a) || ((0, e6.i)(a) ? (e.playData.isLivePlayableIndex = s) : (e.playData.isLivePlayableIndex = !1)), t());
                },
                a1 = (e, t) => {
                    let { context: a, sourceContext: r } = e.contextEntityPair;
                    return ((0, e6.i)(a) && r && ((e.playData.context = r.data.type), (e.playData.contextItem = String(r.data.meta.id))), t());
                };
            class a5 {
                buildPlayDataPipeline() {
                    let e = new ax().use(aO).use(aL).use(aU).use(aV).use(aB).use(aK).use(aG).use(az).use(aQ).use(aH).use(a$).use(a0);
                    return (this.toggles.enableSendFadeFieldsInPlays && e.use(aZ), this.toggles.enableSendOriginalContextInVibePlays && e.use(a1), e);
                }
                createPlay(e) {
                    let t = new aD({ ...e, hooks: this.hooks, playback: this.playback, clock: this.clock, isCrossfadeEnabled: this.isCrossfadeEnabled });
                    return this.playDataPipeline
                        .run(t)
                        .then(() => t.getResult())
                        .catch((e) => (console.error('Critical error in play data pipeline:', e), null));
                }
                createStartPlay(e) {
                    e.entity.addTracksToPlayerTime = ''.concat(Math.random().toString().slice(2), '-').concat(Math.ceil(Number(this.clock()) / 1e3));
                    let t = this.dynamicDataManager.getDynamicDataByPlayId(e.entity.playId);
                    return this.createPlay({
                        contextEntityPair: e,
                        playType: b.START,
                        totalPlayedSeconds: 0,
                        endPositionSeconds: 0,
                        dynamicData: t,
                        operation: 'send start entity play',
                    });
                }
                createProgressPlay(e, t, a, r) {
                    if (this.interruptedPlayIds.has(e.entity.playId)) return Promise.resolve(null);
                    let i = this.dynamicDataManager.getDynamicDataByPlayId(e.entity.playId);
                    return this.createPlay({ contextEntityPair: e, playType: b.PLAYING, totalPlayedSeconds: t, endPositionSeconds: a, dynamicData: i, operation: r });
                }
                createEndPlay(e, t, a) {
                    let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.dynamicDataManager.getDynamicDataByPlayId(e.entity.playId);
                    return this.createPlay({
                        contextEntityPair: e,
                        playType: b.END,
                        totalPlayedSeconds: t,
                        endPositionSeconds: a,
                        dynamicData: r,
                        operation: 'send end entity play',
                    });
                }
                sendStartEntityPlay(e) {
                    if (!e) return Promise.resolve();
                    try {
                        return this.createStartPlay(e).then((t) => {
                            if (t && !this.toggles.disableSendPlaysOnTrackStart)
                                return this.sendPlay(t).catch((t) => {
                                    this.handleSendingError(t, 'Error while sending plays', e);
                                });
                        });
                    } catch (t) {
                        this.handleSendingError(t, 'Error while sending plays', e);
                    }
                    return Promise.resolve();
                }
                sendPartialPlayReport(e) {
                    if (!e) return Promise.resolve();
                    try {
                        let t = e.entity.playId,
                            a = e.entity.totalPlayedSeconds,
                            r = this.hasSentPartialPlayReportId(t),
                            i = this.toggles.enablePartialPlayReporting && !r && a >= 30.1,
                            s = this.toggles.enablePeriodicSendPlays && this.nextPeriodicSendTotalPlayedSeconds < a;
                        if (!(0, av.S)(e.context) && (i || s))
                            return this.createProgressPlay(e, a, this.playback.state.playerState.progress.value.position, 'send partial play report').then((t) =>
                                t
                                    ? this.sendPlay(t)
                                          .then(() => {
                                              (i && this.addSentPartialPlayReportId(t.playId),
                                                  s && (this.nextPeriodicSendTotalPlayedSeconds += this.periodicSendIntervalSeconds));
                                          })
                                          .catch((t) => {
                                              this.handleSendingError(t, 'Error while sending plays', e);
                                          })
                                    : Promise.resolve(),
                            );
                    } catch (t) {
                        this.handleSendingError(t, 'Error while sending plays partial play report', e);
                    }
                    return Promise.resolve();
                }
                sendPausePlayReport(e) {
                    if (!e) return Promise.resolve();
                    try {
                        let t = e.entity.playId,
                            a = e.entity.totalPlayedSeconds,
                            r = this.dynamicDataManager.getDynamicDataByPlayId(t);
                        return this.createPlay({
                            contextEntityPair: e,
                            playType: b.PAUSE,
                            totalPlayedSeconds: a,
                            endPositionSeconds: this.playback.state.playerState.progress.value.position,
                            dynamicData: { ...r, changeReason: void 0 },
                            operation: 'send pause play report',
                        }).then((t) =>
                            t
                                ? this.sendPlay(t).catch((t) => {
                                      this.handleSendingError(t, 'Error while sending plays', e);
                                  })
                                : Promise.resolve(),
                        );
                    } catch (t) {
                        this.handleSendingError(t, 'Error while sending plays pause play report', e);
                    }
                    return Promise.resolve();
                }
                sendEndEntityPlay(e) {
                    if (!e || this.interruptedPlayIds.has(e.entity.playId)) return Promise.resolve();
                    let t = e.entity.playId;
                    if ((this.lastEndedPlayIds.set(e.entity, t), this.toggles.enableRemoveDuplicatePlays && this.hasSentPlayId(e.entity.playId)))
                        return Promise.resolve();
                    this.toggles.enableRemoveDuplicatePlays && this.addSentPlayId(e.entity.playId);
                    try {
                        return this.createEndPlay(e, e.entity.totalPlayedSeconds, this.playback.state.playerState.progress.value.position).then((a) => {
                            if (a)
                                return (
                                    this.clearDynamicData(a.playId),
                                    this.toggles.enablePartialPlayReporting && this.clearSentPartialPlayReportId(a.playId),
                                    this.sendPlay(a)
                                        .catch((t) => {
                                            this.handleSendingError(t, 'Error while sending plays', e);
                                        })
                                        .finally(() => {
                                            e.entity.playId === t && this.resetIsRestoredFlag(e.entity);
                                        })
                                );
                        });
                    } catch (t) {
                        this.handleSendingError(t, 'Error while sending plays', e);
                    }
                    return Promise.resolve();
                }
                async finalizeInterruptedPlay(e) {
                    let { playId: t, endPositionSeconds: a } = e,
                        r = e.contextEntityPair,
                        { entity: i } = r;
                    if (
                        i.playId !== t ||
                        this.interruptedPlayIds.has(t) ||
                        this.lastEndedPlayIds.get(i) === t ||
                        (this.interruptedPlayIds.add(t), i.totalPlayedSeconds <= 0)
                    )
                        return;
                    let s = this.dynamicDataManager.getDynamicDataByPlayId(t),
                        n = await this.createEndPlay(r, i.totalPlayedSeconds, a, { ...s, hookSource: g.AFTER_MEDIA_INTERRUPT });
                    n &&
                        (this.interruptedPlays.set(t, n),
                        this.clearDynamicData(t),
                        this.clearSentPartialPlayReportId(t),
                        i.playId === t && this.resetIsRestoredFlag(i),
                        this.sendInterruptedPlay(n).catch((e) => {
                            this.handleSendingError(e, 'Error while sending interrupted play', r);
                        }));
                }
                async sendInterruptedPlay(e) {
                    if (((this.isSendingPlays.value = !0), this.isStorageEnabled()))
                        try {
                            await this.storeAndReplace(e);
                        } catch (e) {
                            this.handleSendingError(e, 'Error while saving interrupted play');
                        }
                    await this.sendPlay(e);
                }
                sendStoredPlaysData() {
                    this.isSendingPlays.value = !0;
                    let e = this.toggles.limitOfSendingPlaysData || 25;
                    return this.isStorageEnabled()
                        ? this.store
                              .getStoredPlaysData(e)
                              .then((e) => {
                                  let t = this.filterPlaysForSending(e);
                                  if (!t.length) {
                                      this.isSendingPlays.value = !1;
                                      return;
                                  }
                                  this.playsResourceSend(t)
                                      .then(() => {
                                          this.deletePlaysData(t).then(() => {
                                              this.sendStoredPlaysData();
                                          });
                                      })
                                      .catch((e) => {
                                          var a;
                                          ((this.isSendingPlays.value = !1),
                                              e instanceof aS.GX && e.statusCode === aS.X1.BAD_REQUEST && this.deletePlaysData(t),
                                              null == (a = this.hooks) || a.afterError.promise(new aw('Error while sending plays', { cause: e })));
                                      });
                              })
                              .catch((e) => {
                                  var t;
                                  null == (t = this.hooks) || t.afterError.promise(e);
                              })
                        : Promise.resolve();
                }
                sendPlay(e) {
                    this.isSendingPlays.value = !0;
                    let t = [e];
                    return this.playsResourceSend(t)
                        .then(() => {
                            if (this.isStorageEnabled()) return this.deletePlaysData(t, (e) => e.totalPlayedSeconds > 0);
                        })
                        .catch(async (a) => {
                            throw (
                                a instanceof aS.GX && a.statusCode === aS.X1.BAD_REQUEST
                                    ? await this.deletePlaysData(t)
                                    : await this.storeAndReplace(e).catch((e) => {
                                          this.hooks.afterError.promise(e);
                                      }),
                                a
                            );
                        })
                        .finally(() => {
                            if (!this.isStorageEnabled()) {
                                this.isSendingPlays.value = !1;
                                return;
                            }
                            this.sendStoredPlaysData();
                        });
                }
                clearSentPlayIds() {
                    this.sentPlayIds.clear();
                }
                clearPeriodicSendInterval() {
                    this.nextPeriodicSendTotalPlayedSeconds = this.periodicSendIntervalSeconds;
                }
                hasSentPlayId(e) {
                    return this.sentPlayIds.has(e);
                }
                addSentPlayId(e) {
                    this.sentPlayIds.add(e);
                }
                addSentPartialPlayReportId(e) {
                    this.sentPartialPlayReportIds.add(e);
                }
                hasSentPartialPlayReportId(e) {
                    return this.sentPartialPlayReportIds.has(e);
                }
                clearSentPartialPlayReportId(e) {
                    this.sentPartialPlayReportIds.delete(e);
                }
                isSendingPlaysValue() {
                    return this.isSendingPlays.value;
                }
                onSendingPlaysStateChange(e) {
                    return this.isSendingPlays.onChange(e);
                }
                resetIsRestoredFlag(e) {
                    e.data.isRestored && (e.data.isRestored = !1);
                }
                handleSendingError(e, t, a) {
                    var r;
                    let i = '',
                        s = '';
                    (a && ((i = a.context.data.meta.id), (s = a.entity.data.meta.id)),
                        null == (r = this.hooks) || r.afterError.promise(new aw(t, { cause: e, data: { contextId: i, entityId: s } })));
                }
                clearDynamicData(e) {
                    this.dynamicDataManager.clearDynamicData(e);
                }
                setPlaysDataForSending(e) {
                    e.forEach((e) => {
                        var t;
                        let { playId: a } = e;
                        this.sendingInProgressForPlayId.set(a, (null != (t = this.sendingInProgressForPlayId.get(a)) ? t : 0) + 1);
                    });
                }
                clearSendedPlaysData(e) {
                    e.forEach((e) => {
                        var t;
                        let { playId: a } = e,
                            r = null != (t = this.sendingInProgressForPlayId.get(a)) ? t : 0;
                        r <= 1 ? this.sendingInProgressForPlayId.delete(a) : this.sendingInProgressForPlayId.set(a, r - 1);
                    });
                }
                filterPlaysForSending(e) {
                    var t = e.filter((e) => {
                        let { playId: t } = e;
                        return !this.sendingInProgressForPlayId.has(t);
                    });
                    let a = (0, aP.A)((0, aA.A)(t, 'playId'), aR);
                    return (0, aC.A)(a);
                }
                playsResourceSend(e) {
                    return (
                        this.setPlaysDataForSending(e),
                        this.gateway.sendPlays(e).finally(() => {
                            this.clearSendedPlaysData(e);
                        })
                    );
                }
                deletePlaysData(e, t, a) {
                    if (!this.isStorageEnabled()) return Promise.resolve();
                    let r = e.some((e) => this.interruptedPlayIds.has(e.playId)),
                        i = t;
                    return (
                        r &&
                            (i = (a) => {
                                if (t && !t(a)) return !1;
                                let r = this.interruptedPlays.get(a.playId);
                                return !(r && this.isSamePlay(a, r)) || e.some((e) => this.isSamePlay(e, r));
                            }),
                        this.store
                            .deleteAllByPlayId(e, i)
                            .then(() => {
                                if (a) return a();
                            })
                            .catch((e) => {
                                var t;
                                null == (t = this.hooks) || t.afterError.promise(e);
                            })
                    );
                }
                storeAndReplace(e) {
                    if (!this.isStorageEnabled()) return Promise.resolve();
                    let t = () => {
                            let t = this.interruptedPlays.get(e.playId);
                            return !this.interruptedPlayIds.has(e.playId) || (t && this.isSamePlay(t, e))
                                ? this.store.deleteAllByPlayId([e], (e) => e.totalPlayedSeconds > 0).then(() => this.store.storePlaysData(e))
                                : Promise.resolve();
                        },
                        a = this.pendingStorageOperations.get(e.playId),
                        r = a ? a.catch(() => void 0).then(t) : t();
                    return (
                        this.pendingStorageOperations.set(e.playId, r),
                        r.finally(() => {
                            this.pendingStorageOperations.get(e.playId) === r && this.pendingStorageOperations.delete(e.playId);
                        })
                    );
                }
                isStorageEnabled() {
                    return this.toggles.enableHeartbeats && this.store.isAvailable();
                }
                isSamePlay(e, t) {
                    return (0, aE.A)((0, a_.A)(e, 'id'), (0, a_.A)(t, 'id'));
                }
                storePlay(e) {
                    return this.storeAndReplace(e).catch((e) => {
                        this.handleSendingError(e, 'Error while storing play');
                    });
                }
                sendCurrentEntityEndPlay() {
                    let e = this.playback.state.queueState.currentEntity.value;
                    if (e && this.playback.state.currentContext.value) {
                        if ((0, e6.i)(this.playback.state.currentContext.value)) return this.sendEndEntityPlay(e);
                        this.sendEndEntityPlay(e);
                    }
                    return Promise.resolve();
                }
                constructor(e) {
                    ((0, x._)(this, 'store', void 0),
                        (0, x._)(this, 'gateway', void 0),
                        (0, x._)(this, 'dynamicDataManager', void 0),
                        (0, x._)(this, 'clock', void 0),
                        (0, x._)(this, 'toggles', void 0),
                        (0, x._)(this, 'hooks', void 0),
                        (0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'isCrossfadeEnabled', void 0),
                        (0, x._)(this, 'sentPlayIds', new Set()),
                        (0, x._)(this, 'interruptedPlayIds', new Set()),
                        (0, x._)(this, 'interruptedPlays', new Map()),
                        (0, x._)(this, 'pendingStorageOperations', new Map()),
                        (0, x._)(this, 'lastEndedPlayIds', new WeakMap()),
                        (0, x._)(this, 'sentPartialPlayReportIds', new Set()),
                        (0, x._)(this, 'sendingInProgressForPlayId', new Map()),
                        (0, x._)(this, 'nextPeriodicSendTotalPlayedSeconds', 0),
                        (0, x._)(this, 'isSendingPlays', void 0),
                        (0, x._)(this, 'periodicSendIntervalSeconds', void 0),
                        (0, x._)(this, 'playDataPipeline', void 0),
                        (this.store = e.store),
                        (this.gateway = e.gateway),
                        (this.dynamicDataManager = e.dynamicDataManager),
                        (this.clock = e.clock),
                        (this.toggles = e.toggles),
                        (this.hooks = e.hooks),
                        (this.playback = e.playback),
                        (this.isCrossfadeEnabled = e.isCrossfadeEnabled),
                        (this.periodicSendIntervalSeconds = e.periodicSendIntervalSeconds),
                        (this.isSendingPlays = new el.cJ(!1)),
                        (this.playDataPipeline = this.buildPlayDataPipeline()));
                }
            }
            var a3 = a(89589);
            class a8 {
                getDynamicDataByPlayId(e) {
                    var t, a, r;
                    let i = this.dynamicDataByPlayId.get(e);
                    return {
                        seek: null != (t = null == i ? void 0 : i.seek) && t,
                        pause: null != (a = null == i ? void 0 : i.pause) && a,
                        maxPlayerStage: null != (r = null == i ? void 0 : i.maxPlayerStage) ? r : a3.z.PREPARE,
                        startTimestamp: null == i ? void 0 : i.startTimestamp,
                        radioSessionId: null == i ? void 0 : i.radioSessionId,
                        radioBatchId: null == i ? void 0 : i.radioBatchId,
                        contextItem: null == i ? void 0 : i.contextItem,
                        isFromAutoflow: null == i ? void 0 : i.isFromAutoflow,
                        isFromPumpkin: null == i ? void 0 : i.isFromPumpkin,
                        changeReason: null == i ? void 0 : i.changeReason,
                        hookSource: null == i ? void 0 : i.hookSource,
                        repeatMode: null == i ? void 0 : i.repeatMode,
                        entityChangeMethod: null == i ? void 0 : i.entityChangeMethod,
                        wasDislikedOnChange: null == i ? void 0 : i.wasDislikedOnChange,
                        wasAlreadyDisliked: null == i ? void 0 : i.wasAlreadyDisliked,
                        startedWithCrossfade: null == i ? void 0 : i.startedWithCrossfade,
                    };
                }
                updateDynamicData(e, t) {
                    var a;
                    let r = null != (a = this.dynamicDataByPlayId.get(e)) ? a : {};
                    this.dynamicDataByPlayId.set(e, { ...r, ...t });
                }
                clearDynamicData(e) {
                    this.dynamicDataByPlayId.delete(e);
                }
                hasDynamicData(e) {
                    return this.dynamicDataByPlayId.has(e);
                }
                markAsAlreadyDisliked(e) {
                    this.updateDynamicData(e, { wasAlreadyDisliked: !0 });
                }
                isAlreadyDisliked(e) {
                    var t;
                    return null != (t = this.getDynamicDataByPlayId(e).wasAlreadyDisliked) && t;
                }
                constructor() {
                    (0, x._)(this, 'dynamicDataByPlayId', new Map());
                }
            }
            var a4 = a(61013);
            function a2(e, t) {
                let a;
                if (!(0, e6.i)(null == e ? void 0 : e.context) || !e) return;
                let {
                        meta: { session: r, sessionTracks: i },
                        parentContext: s,
                    } = e.context.data,
                    n = null == r ? void 0 : r.radioSessionId;
                ((0, eg.$)(e.entity) || (0, eD.b)(e.entity)) && ((n = e.entity.data.radioSessionId), (a = e.entity.data.batchId));
                let o = null != a ? a : i ? i.batchId : null == r ? void 0 : r.batchId,
                    l = t.getDynamicDataByPlayId(e.entity.playId).contextItem,
                    u = r ? r.wave.seeds.join() || r.wave.stationId : void 0,
                    d = i ? i.pumpkin : null == r ? void 0 : r.pumpkin;
                t.updateDynamicData(e.entity.playId, { radioSessionId: n, radioBatchId: o, contextItem: null != l ? l : u, isFromPumpkin: d, isFromAutoflow: !!s });
            }
            class a6 {
                attachSubscriptions() {
                    (this.attachPlayerStateEventSubscription(), this.attachProgressSubscriptions());
                }
                attachPlayerStateEventSubscription() {
                    this.playback.state.playerState.event.onChange(() => {
                        let { currentEntity: e } = this.playback.state.queueState;
                        if (!e.value) return;
                        let t = e.value.entity.playId;
                        switch (this.playback.state.playerState.event.value) {
                            case D.Iu.PLAYING:
                                this.handlePlayingEvent(e.value, t);
                                break;
                            case D.Iu.PAUSED:
                                this.handlePausedEvent(e.value, t);
                                break;
                            case D.Iu.SET_PROGRESS:
                                this.handleSetProgressEvent(e.value, t);
                        }
                    });
                }
                handlePlayingEvent(e, t) {
                    (a2(e, this.dynamicDataManager), this.dynamicDataManager.updateDynamicData(t, { maxPlayerStage: a3.z.PLAY }));
                }
                handlePausedEvent(e, t) {
                    let a = this.playback.state.playerState.progress.value;
                    (Math.abs(a.position - a.duration) > 0.2 && this.dynamicDataManager.updateDynamicData(t, { pause: !0 }),
                        aN(e.context) && this.service.sendPausePlayReport(e));
                }
                handleSetProgressEvent(e, t) {
                    (0, av.S)(e.context) || aN(e.context) || this.dynamicDataManager.updateDynamicData(t, { seek: !0 });
                }
                attachProgressSubscriptions() {
                    (this.toggles.enableHeartbeats && this.attachStorePlayOnProgress(),
                        (this.toggles.enablePartialPlayReporting || this.toggles.enablePeriodicSendPlays) && this.attachPartialPlayReporting());
                }
                attachStorePlayOnProgress() {
                    let e = (0, a4.A)(
                        () => {
                            let e = this.playback.state.queueState.currentEntity.value;
                            !e ||
                                (0, av.S)(e.context) ||
                                this.service
                                    .createProgressPlay(e, e.entity.totalPlayedSeconds, this.playback.state.playerState.progress.value.position, 'store play on progress')
                                    .then((e) => {
                                        e && e.playId && e.totalPlayedSeconds > 0 && this.service.storePlay(e);
                                    });
                        },
                        this.storePlaysProgressIntervalMs,
                        { trailing: !1 },
                    );
                    this.playback.state.playerState.progress.onChange(e);
                }
                attachPartialPlayReporting() {
                    let e = (0, a4.A)(
                        () => {
                            let e = this.playback.state.queueState.currentEntity.value;
                            e && this.service.sendPartialPlayReport(e);
                        },
                        2e3,
                        { trailing: !1 },
                    );
                    this.playback.state.playerState.progress.onChange(e);
                }
                constructor(e) {
                    ((0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'service', void 0),
                        (0, x._)(this, 'dynamicDataManager', void 0),
                        (0, x._)(this, 'toggles', void 0),
                        (0, x._)(this, 'storePlaysProgressIntervalMs', void 0),
                        (this.playback = e.playback),
                        (this.service = e.service),
                        (this.dynamicDataManager = e.dynamicDataManager),
                        (this.toggles = e.toggles),
                        (this.storePlaysProgressIntervalMs = e.storePlaysProgressIntervalMs));
                }
            }
            class a7 extends t8 {
                constructor(e, { code: t = 'E_GET_FILE_INFO_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'GetFileInfoMediaProviderException'), Object.setPrototypeOf(this, a7.prototype));
                }
            }
            class a9 {
                sendPlays(e) {
                    return this.playsResource.sendPlays({ clientNow: aq(), plays: e });
                }
                constructor(e) {
                    ((0, x._)(this, 'playsResource', void 0), (this.playsResource = e));
                }
            }
            class re {
                storePlaysData(e) {
                    return Promise.resolve();
                }
                getStoredPlaysData(e) {
                    return Promise.resolve([]);
                }
                deleteAllByPlayId(e, t) {
                    return Promise.resolve();
                }
                isAvailable() {
                    return !1;
                }
                openDatabase() {
                    return Promise.resolve();
                }
                deleteDatabase() {
                    return Promise.resolve();
                }
                setErrorLogger(e) {}
            }
            class rt {
                apply(e) {
                    var t, a;
                    let { hooks: r, playback: i } = e,
                        s = this.params.store || new re(),
                        n = new a9(new ab.i(this.params.httpClient, this.params.playsResourceConfig));
                    ((this.dynamicDataManager = new a8()),
                        (this.service = new a5({
                            store: s,
                            gateway: n,
                            dynamicDataManager: this.dynamicDataManager,
                            clock: () => new Date(),
                            toggles: this.toggles,
                            hooks: r,
                            playback: i,
                            isCrossfadeEnabled: this.params.isCrossfadeEnabled,
                            periodicSendIntervalSeconds: null != (t = this.params.periodicSendIntervalSeconds) ? t : 30,
                        })),
                        (this.playerStateSubscriptions = new a6({
                            playback: i,
                            hooks: r,
                            service: this.service,
                            dynamicDataManager: this.dynamicDataManager,
                            toggles: this.toggles,
                            storePlaysProgressIntervalMs: null != (a = this.params.storePlaysProgressIntervalMs) ? a : 1e4,
                        })),
                        this.playerStateSubscriptions.attachSubscriptions());
                    let {
                        playback: o,
                        hooks: l,
                        service: u,
                        dynamicDataManager: d,
                        toggles: c,
                        clock: h,
                    } = { playback: i, hooks: r, service: this.service, dynamicDataManager: this.dynamicDataManager, toggles: this.toggles, clock: () => new Date() };
                    (l.afterMediaInterrupt.tapPromise('PlaysPlugin', (e) => u.finalizeInterruptedPlay(e)),
                        l.beforeEntityPlayingProcessStart.tapPromise('PlaysPlugin', () => {
                            c.enableRemoveDuplicatePlays && u.clearSentPlayIds();
                            let { queueState: e } = o.state,
                                t = e.currentEntity.value;
                            if ((a2(t, d), t)) {
                                let e = aJ(o),
                                    a = t.entity.playId;
                                d.updateDynamicData(a, { startedWithCrossfade: e });
                            }
                            return (u.sendStartEntityPlay(t), u.clearPeriodicSendInterval(), Promise.resolve());
                        }),
                        l.beforeMediaStartPlaying.tapPromise('PlaysPlugin', () => {
                            let { currentEntity: e } = o.state.queueState;
                            if (e.value) {
                                let t = e.value.entity.playId;
                                (e.value.entity.isDisliked && d.markAsAlreadyDisliked(t),
                                    d.getDynamicDataByPlayId(t).startTimestamp || d.updateDynamicData(t, { startTimestamp: aq(h()) }));
                            }
                            return Promise.resolve();
                        }),
                        l.afterMediaEndPlaying.tapPromise('PlaysPlugin', () => {
                            let {
                                    order: { value: e },
                                    repeat: { value: t },
                                } = o.state.queueState,
                                a = o.state.queueState.currentEntity.value,
                                r = null == a ? void 0 : a.entity.playId,
                                i = t === D.pM.CONTEXT && 1 === e.length,
                                s = t === D.pM.ONE || i,
                                n = (null == a ? void 0 : a.entity.isDisliked) && r && !d.isAlreadyDisliked(r);
                            return (
                                s && a && r && !0 !== n && (d.updateDynamicData(r, { hookSource: g.AFTER_MEDIA_END_PLAYING, repeatMode: t }), u.sendEndEntityPlay(a)),
                                Promise.resolve()
                            );
                        }),
                        l.afterError.tapPromise('PlaysPlugin', (e) => {
                            if (e instanceof a7 || e instanceof D.LI) {
                                let e = o.state.queueState.currentEntity.value;
                                u.sendEndEntityPlay(e);
                            }
                            return Promise.resolve();
                        }),
                        l.beforeContextSet.tapPromise('PlaysPlugin', () => {
                            let e = o.state.queueState.currentEntity.value;
                            return (e && d.updateDynamicData(e.entity.playId, { hookSource: g.BEFORE_CONTEXT_SET }), u.sendCurrentEntityEndPlay());
                        }),
                        l.afterContextEnd.tapPromise('PlaysPlugin', (e) => {
                            let t = o.state.queueState.currentEntity.value,
                                a = null == t ? void 0 : t.entity.playId;
                            return (
                                t &&
                                    a &&
                                    (d.updateDynamicData(a, {
                                        hookSource: g.AFTER_CONTEXT_END,
                                        entityChangeMethod: e,
                                        wasDislikedOnChange: t.entity.isDisliked && !d.isAlreadyDisliked(a),
                                    }),
                                    u.sendEndEntityPlay(t)),
                                Promise.resolve()
                            );
                        }),
                        l.afterSetupQueue.tap('PlaysPlugin', () => {
                            let { queueState: e } = o.state;
                            a2(e.currentEntity.value, d);
                        }),
                        l.beforeEntityChange.tapPromise('PlaysPlugin', (e) => {
                            var t;
                            let { currentEntity: a } = o.state.queueState,
                                { method: r } = e,
                                i = null == (t = a.value) ? void 0 : t.entity.playId;
                            return a.value && i
                                ? (d.updateDynamicData(i, {
                                      hookSource: g.BEFORE_ENTITY_CHANGE,
                                      entityChangeMethod: r,
                                      wasDislikedOnChange: a.value.entity.isDisliked && !d.isAlreadyDisliked(i),
                                  }),
                                  u.sendCurrentEntityEndPlay())
                                : Promise.resolve();
                        }),
                        l.beforeDestroy.tap(
                            'PlaysPlugin',
                            () =>
                                new Promise((e) => {
                                    if (!u.isSendingPlaysValue()) return void e();
                                    let t = u.onSendingPlaysStateChange((a) => {
                                        a || (t(), e());
                                    });
                                }),
                        ),
                        this.toggles.enableHeartbeats &&
                            s.setErrorLogger((e) => {
                                r.afterError.promise(e);
                            }),
                        this.toggles.shouldDeletePlaysObjectStore && s.deleteDatabase(),
                        this.toggles.enableHeartbeats &&
                            !this.toggles.shouldDeletePlaysObjectStore &&
                            s.openDatabase().then(() => {
                                var e;
                                null == (e = this.service) || e.sendStoredPlaysData();
                            }));
                }
                constructor(e) {
                    var t, a, r, i, s, n, o, l, u, d, c, h, v, y, p, m, f;
                    ((0, x._)(this, 'service', void 0),
                        (0, x._)(this, 'dynamicDataManager', void 0),
                        (0, x._)(this, 'playerStateSubscriptions', void 0),
                        (0, x._)(this, 'toggles', void 0),
                        (0, x._)(this, 'params', void 0),
                        (this.params = e),
                        (this.toggles = {
                            disableSendPlaysOnTrackStart: null != (d = null == (t = e.variables) ? void 0 : t.disableSendPlaysOnTrackStart) && d,
                            enableHeartbeats: !!(null == (a = e.variables) ? void 0 : a.enableHeartbeats),
                            limitOfSendingPlaysData: null != (c = null == (r = e.variables) ? void 0 : r.limitOfSendingPlaysData) ? c : 25,
                            shouldDeletePlaysObjectStore: null != (h = null == (i = e.variables) ? void 0 : i.shouldDeletePlaysObjectStore) && h,
                            enableRemoveDuplicatePlays: null != (v = null == (s = e.variables) ? void 0 : s.enableRemoveDuplicatePlays) && v,
                            enablePartialPlayReporting: null != (y = null == (n = e.variables) ? void 0 : n.enablePartialPlayReporting) && y,
                            enablePeriodicSendPlays: null != (p = null == (o = e.variables) ? void 0 : o.enablePeriodicSendPlays) && p,
                            enableSendFadeFieldsInPlays: null != (m = null == (l = e.variables) ? void 0 : l.enableSendFadeFieldsInPlays) && m,
                            enableSendOriginalContextInVibePlays: null != (f = null == (u = e.variables) ? void 0 : u.enableSendOriginalContextInVibePlays) && f,
                        }));
                }
            }
            var ra = a(93609);
            let rr = 'playsHeartBeats';
            class ri extends $.t {
                constructor(e, { code: t = 'E_PLAYS_IDB_STORE', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'PlaysStoreException'), Object.setPrototypeOf(this, ri.prototype));
                }
            }
            class rs {
                deleteDatabase() {
                    return window.indexedDB
                        .databases()
                        .then((e) => (e.find((e) => this.idbName === e.name) ? new ts.h(this.idbName).deleteDB({ onBlocked: ra.A }) : Promise.resolve()))
                        .catch((e) => {
                            this.logError('Error while deleting database', e);
                        });
                }
                isAvailable() {
                    return this.idbIsAvailable;
                }
                openDatabase() {
                    return this.openIdb({ onBlocked: () => this.onBlockedHandler(), onTerminated: () => this.onTerminatedHandler() }).then((e) => {
                        this.idb = Promise.resolve(e);
                    });
                }
                setErrorLogger(e) {
                    this.errorLogger = e;
                }
                storePlaysData(e) {
                    return this.executeTransaction((t) => t.put(rr, e).then(() => t.count(rr)))
                        .then((e) => ('number' == typeof e && e > this.storedPlaysLimit ? this.deleteOverLimitPlays(this.storedPlaysLimit) : Promise.resolve()))
                        .catch((e) => {
                            throw this.generateError('Saving Play Error', e);
                        });
                }
                getStoredPlaysData(e) {
                    return this.executeTransaction((t) => t.getAll(rr, null, e), { defaultValue: [] }).catch((e) => {
                        throw this.generateError('Error getting Plays', e);
                    });
                }
                deleteAllByPlayId(e, t) {
                    return Promise.all(
                        e.map((e) => {
                            let { playId: a } = e;
                            return this.iterateByCursor('playId', a, 'readwrite', (e) => (!t || t(e.value) ? e.delete() : Promise.resolve()));
                        }),
                    )
                        .then(ra.A)
                        .catch((e) => {
                            throw this.generateError('Error deleting Plays', e);
                        });
                }
                deleteOverLimitPlays(e) {
                    return this.iterateByCursor(null, null, 'readwrite', (t, a) => (a <= e ? Promise.resolve() : t.delete())).catch((e) => {
                        throw this.generateError('Error deleting overlimit Plays', e);
                    });
                }
                iterateByCursor() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        a = arguments.length > 2 ? arguments[2] : void 0,
                        r = arguments.length > 3 ? arguments[3] : void 0,
                        i = 0,
                        s = (e) =>
                            e
                                ? r(e, ++i)
                                      .then(() => e.continue())
                                      .then(s)
                                : Promise.resolve();
                    return this.getCursor(e, t, a).then(s);
                }
                onBlockedHandler() {
                    this.closeConnection(this.idb).then(() => {
                        this.idb = this.openIdb({
                            onBlocked: () => {
                                this.closeConnection(this.idb);
                            },
                            onTerminated: () => this.onTerminatedHandler(),
                        });
                    });
                }
                onTerminatedHandler() {
                    ((this.idbIsAvailable = !1),
                        (this.idb = this.openIdb({
                            onBlocked: () => this.onBlockedHandler(),
                            onTerminated: () => {
                                this.idbIsAvailable = !1;
                            },
                        })));
                }
                openIdb(e) {
                    return new ts.h(this.idbName)
                        .openDB(1, {
                            onBlocked: (t, a, r) => {
                                var i;
                                (this.logError('Connection has been blocked'), null == e || null == (i = e.onBlocked) || i.call(e, t, a, r));
                            },
                            onTerminated: () => {
                                var t;
                                (this.logError('Storage has been terminated'), null == e || null == (t = e.onTerminated) || t.call(e));
                            },
                            onUpgrade: (e) => {
                                let t = e.createObjectStore(rr, { keyPath: 'id', autoIncrement: !0 });
                                (t.createIndex('playId', 'playId', { unique: !1 }), t.createIndex('trackId', 'trackId', { unique: !1 }));
                            },
                        })
                        .then((e) => ((this.idbIsAvailable = !0), e))
                        .catch((e) => {
                            ((this.idbIsAvailable = !1), this.logError('Open storage error', e));
                        });
                }
                closeConnection(e) {
                    return ((this.idbIsAvailable = !1), (this.idb = void 0), e)
                        ? e
                              .then((e) => {
                                  e && e.close();
                              })
                              .catch((e) => {
                                  this.logError('Error while try to close connection', e);
                              })
                        : Promise.resolve();
                }
                getCursor() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                        a = arguments.length > 2 ? arguments[2] : void 0;
                    return this.executeTransaction(
                        (r) => {
                            let i = r.transaction([rr], a).objectStore(rr);
                            return e ? i.index(e).openCursor(t, 'prev') : i.openCursor(t, 'prev');
                        },
                        { defaultValue: null },
                    );
                }
                executeTransaction(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    return this.idbIsAvailable && this.idb
                        ? this.idb.then((a) => (a ? e(a) : Promise.resolve(null == t ? void 0 : t.defaultValue)))
                        : Promise.resolve(null == t ? void 0 : t.defaultValue);
                }
                logError(e, t) {
                    var a;
                    let r = this.generateError(e, t);
                    null == (a = this.errorLogger) || a.call(this, r);
                }
                generateError(e, t) {
                    var a;
                    let r = '[IndexedDB]['.concat(this.idbName, '.').concat(rr, ']: ').concat(e),
                        i = String(t);
                    return (
                        (''.concat(t).includes('QuotaExceededError') || /connection.*lost/i.test(''.concat(t))) && this.closeConnection(),
                        new ri(r, { data: { originalError: i, storageEstimate: null != (a = this.storageEstimate) ? a : {} } })
                    );
                }
                constructor(e = 100) {
                    ((0, x._)(this, 'storedPlaysLimit', void 0),
                        (0, x._)(this, 'idb', void 0),
                        (0, x._)(this, 'errorLogger', void 0),
                        (0, x._)(this, 'idbIsAvailable', !1),
                        (0, x._)(this, 'idbName', void 0),
                        (0, x._)(this, 'storageEstimate', void 0),
                        (this.storedPlaysLimit = e),
                        (() => {
                            var e, t;
                            return (null == (t = window.navigator) || null == (e = t.storage) ? void 0 : e.estimate)
                                ? window.navigator.storage.estimate().catch(() => ({}))
                                : Promise.resolve({});
                        })().then((e) => {
                            this.storageEstimate = e;
                        }),
                        (this.idbName = ''.concat('music_plays', '_').concat('1.0.0')));
                }
            }
            !(function (e) {
                ((e.PLAY = 'play'), (e.PAUSE = 'pause'), (e.NEXT = 'nexttrack'), (e.PREV = 'previoustrack'), (e.SEEK = 'seekto'), (e.STOP = 'stop'));
            })(E || (E = {}));
            let rn = [40, 50, 80, 100, 200, 300, 400],
                ro = [E.PLAY, E.PAUSE, E.STOP, E.SEEK];
            class rl {
                isSupported() {
                    return 'mediaSession' in window.navigator && 'MediaMetadata' in window;
                }
                handleMediaActionEvents(e, t) {
                    let { action: a } = e;
                    switch (a) {
                        case E.PLAY:
                            t.resume();
                            break;
                        case E.PAUSE:
                        case E.STOP:
                            t.pause();
                            break;
                        case E.NEXT:
                            t.moveForward();
                            break;
                        case E.PREV:
                            t.moveBackward();
                            break;
                        case E.SEEK: {
                            var r;
                            if (at(null == (r = t.state.queueState.currentEntity.value) ? void 0 : r.entity)) return;
                            let { seekTime: a } = e;
                            a && t.setProgress(a);
                        }
                    }
                }
                prepareMetadata(e) {
                    let t,
                        a,
                        r = { title: e.title };
                    if (('artists' in e && (r.artist = (e.artists || []).map((e) => e.name).join(', ')), 'albums' in e)) {
                        var i, s;
                        r.album = null == (s = e.albums) || null == (i = s[0]) ? void 0 : i.title;
                    }
                    return (
                        'coverUri' in e && (t = e.coverUri),
                        'imageUrl' in e && (t = e.imageUrl),
                        t &&
                            (a = rn.map((e) => {
                                let a = ''.concat(e, 'x').concat(e);
                                'Safari' === this.browserName && (a = ''.concat(2 * e, 'x').concat(2 * e));
                                let r = '';
                                return (
                                    'string' == typeof t && (r = t.startsWith('blob:') ? t : 'https://'.concat(t.replace('%%', a))),
                                    { sizes: a, src: r, type: 'image/jpg' }
                                );
                            })),
                        (r.artwork = a),
                        r
                    );
                }
                updateMetadata(e) {
                    // for PulseSync: BEGIN clear Media Session metadata when no track is active
                    if (!e) {
                        window.navigator.mediaSession.metadata = null;
                        return;
                    }
                    // for PulseSync: END clear Media Session metadata when no track is active
                    let t = this.prepareMetadata(e);
                    return ((window.navigator.mediaSession.metadata = null), (window.navigator.mediaSession.metadata = new MediaMetadata(t)), t);
                }
                // for PulseSync: BEGIN refresh Media Session metadata after crossfade ends
                subscribeToCrossfadeEnd(e) {
                    let unsubscribeCrossing;
                    const unsubscribePlayer = e.state.currentMediaPlayer.onChange((player) => {
                        unsubscribeCrossing?.();
                        unsubscribeCrossing = player?.isCrossing?.onChange((isCrossing) => {
                            if (!isCrossing) {
                                this.updateCurrentEntityMetadata(e);
                                this.updatePositionState(e);
                            }
                        });
                    });
                    e.hooks.beforeDestroy.tap('PulseSyncMediaSession', () => {
                        unsubscribeCrossing?.();
                        unsubscribePlayer();
                    });
                }
                // for PulseSync: END refresh Media Session metadata after crossfade ends
                updateMediaSessionPlaybackState(e) {
                    if (e === D.MT.PAUSED || e === D.MT.STOPPED || e === D.MT.ENDED || e === D.MT.IDLE) {
                        window.navigator.mediaSession.playbackState = 'paused';
                        return;
                    }
                    (e === D.MT.PLAYING || e === D.MT.BUFFERING || e === D.MT.LOADING_MEDIA_SOURCE) && (window.navigator.mediaSession.playbackState = 'playing');
                }
                updateCurrentEntityMetadata(e) {
                    var t;
                    let a = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta;
                    this.updateMetadata(a);
                }
                updatePositionState(e) {
                    var t, a, r;
                    if (at(null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity)) return void navigator.mediaSession.setPositionState();
                    let i = null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity.data.meta,
                        s = e.state.playerState.progress.value,
                        n = 'number' == typeof (null == s ? void 0 : s.duration) && Number.isFinite(s.duration) ? s.duration : null,
                        o = i && 'durationMs' in i && 'number' == typeof i.durationMs && Number.isFinite(i.durationMs) ? i.durationMs / 1e3 : null,
                        l = null != (r = null != n ? n : o) ? r : 0,
                        u = 'number' == typeof (null == s ? void 0 : s.position) && Number.isFinite(s.position) ? s.position : 0;
                    l > 0 && navigator.mediaSession.setPositionState({ duration: l, position: Math.min(u, l) });
                }
                // for PulseSync: BEGIN update desktop media state throughout playback transitions
                handlePlayerEvents(e) {
                    let t, a;
                    (e.state.queueState.currentEntity.onChange(() => {
                        (this.updateCurrentEntityMetadata(e), this.updatePositionState(e));
                    }),
                        e.state.playerState.status.onChange((e) => {
                            this.updateMediaSessionPlaybackState(e);
                        }),
                        this.subscribeToCrossfadeEnd(e),
                        e.state.playerState.event.onChange(() => {
                            e.state.playerState.event.value === D.Iu.UPDATING_PROGRESS &&
                                // for PulseSync: BEGIN defer Media Session metadata updates during crossfade
                                !e.state.currentMediaPlayer?.value?.isCrossing?.value &&
                                // for PulseSync: END defer Media Session metadata updates during crossfade
                                (this.updateCurrentEntityMetadata(e),
                                this.updatePositionState(e),
                                ro.forEach((t) => {
                                    try {
                                        window.navigator.mediaSession.setActionHandler(t, (t) => this.handleMediaActionEvents(t, e));
                                    } catch (e) {
                                        console.log('The media session action "'.concat(t, '" is not supported yet.'));
                                    }
                                }));
                        }),
                        e.state.currentContext.onChange(() => {
                            var r, i;
                            (null == t || t(),
                                null == a || a(),
                                (t =
                                    null == (r = e.state.currentContext.value)
                                        ? void 0
                                        : r.availableActions.moveBackward.onChange(() => {
                                              var t, a;
                                              let r = null != (a = null == (t = e.state.currentContext.value) ? void 0 : t.availableActions.moveBackward.value) && a;
                                              window.navigator.mediaSession.setActionHandler(E.PREV, r ? (t) => this.handleMediaActionEvents(t, e) : null);
                                          })),
                                (a =
                                    null == (i = e.state.currentContext.value)
                                        ? void 0
                                        : i.availableActions.moveForward.onChange(() => {
                                              var t, a;
                                              let r = null != (a = null == (t = e.state.currentContext.value) ? void 0 : t.availableActions.moveForward.value) && a;
                                              window.navigator.mediaSession.setActionHandler(E.NEXT, r ? (t) => this.handleMediaActionEvents(t, e) : null);
                                          })));
                        }));
                }
                // for PulseSync: END update desktop media state throughout playback transitions
                apply(e) {
                    let { playback: t } = e;
                    this.isSupported() && this.handlePlayerEvents(t);
                }
                constructor({ browserName: e, browserVersion: t }) {
                    ((0, x._)(this, 'browserName', void 0), (0, x._)(this, 'browserVersion', void 0), (this.browserName = e), (this.browserVersion = t));
                }
            }
            class ru {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    t.afterError.tapPromise('LoggerPlugin', (e) => {
                        let t,
                            r = a.state.queueState.currentEntity.value ? a.state.queueState.currentEntity.value.entity.mediaSourceData : null;
                        (t = e instanceof $.t ? e : new $.t('Error in Sonata player', { code: 'E_SONATA', cause: e })).name = '[Sonata] '.concat(t.name);
                        let i = t.cause ? (0, ei.y0)(t.cause) : void 0;
                        return (this.logger.error(t, { ...t.data, ...(r || {}), code: t.code, cause: i, stack: t.stack, message: t.message }), Promise.resolve());
                    });
                }
                constructor(e) {
                    (0, x._)(this, 'logger', void 0);
                    let { logger: t } = e;
                    this.logger = t;
                }
            }
            (_ || (_ = {})).QUALITY_CHANGE = 'QUALITY_CHANGE';
            class rd {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    this.quality.onChange(() => {
                        t.state.playerState.status.value !== D.MT.IDLE &&
                            t.reloadEntity(_.QUALITY_CHANGE).catch((e) => {
                                a.afterError.promise(e);
                            });
                    });
                }
                constructor(e) {
                    ((0, x._)(this, 'quality', void 0), (this.quality = e));
                }
            }
            var rc = a(65954);
            let rh = (e) => 'object' == typeof e && e && 'rememberPosition' in e && 'boolean' == typeof e.rememberPosition;
            class rv {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    (t.beforeEntityChange.tap('ContinuePlayingPlugin', () => {
                        this.checkBeforeProgressSync(a);
                    }),
                        t.afterMediaEndPlaying.tap({ name: 'ContinuePlayingPlugin', stage: -1 }, () => {
                            a.state.playerState.status.value !== D.MT.STOPPED && this.syncFinishedProgress(a);
                        }),
                        a.state.playerState.status.onChange((e) => {
                            if (e === D.MT.ENDED) return void this.clearTimeout();
                            if (e === D.MT.PAUSED || e === D.MT.STOPPED) {
                                (this.clearTimeout(), this.checkBeforeProgressSync(a));
                                return;
                            }
                            e === D.MT.PLAYING && ((this.lastFinishedSyncPlayId = void 0), this.shouldSendProgressSync(a) && this.setTimeout(a));
                        }),
                        a.state.playerState.event.onChange((e) => {
                            if (e !== D.Iu.SET_PROGRESS || !this.isProgressForCurrentEntity(a)) return;
                            this.lastFinishedSyncPlayId = void 0;
                            let t = a.state.queueState.currentEntity.value,
                                r = a.state.playerState.progress.value.position;
                            if (!t) return;
                            let { entity: i } = t;
                            rh(i.data.meta) &&
                                i.data.meta.rememberPosition &&
                                ((t.lastSeekPosition = r), Number.isFinite(r) && r >= 0 && this.updateEntityPositionInQueue(i, r));
                        }),
                        a.state.queueState.currentEntity.onChange(() => {
                            this.lastFinishedSyncPlayId = void 0;
                            let e = a.state.queueState.currentEntity.value;
                            if (!e) return;
                            let { entity: t } = e;
                            if (rh(t.data.meta) && t.data.meta.rememberPosition && Y(t.data.meta)) {
                                let { endPositionSec: a } = t.data.meta.streamProgress;
                                t.everFinished ? (e.positionSec = a) : (e.positionSec = void 0 !== e.lastSeekPosition ? e.lastSeekPosition : a);
                            }
                        }));
                }
                checkBeforeProgressSync(e) {
                    var t;
                    if ((this.clearTimeout(), !this.isProgressForCurrentEntity(e) || !this.shouldSendProgressSync(e))) return;
                    let a = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity,
                        r = null == a ? void 0 : a.data.meta.id,
                        i = null == a ? void 0 : a.playId;
                    if (!i || this.lastFinishedSyncPlayId === i) return;
                    let { position: s, duration: n } = this.getTimingsFromPlayback(e);
                    Number.isFinite(n) &&
                        Number.isFinite(s) &&
                        n > 0 &&
                        s > 0 &&
                        r &&
                        (this.sendProgressSync({ duration: n, position: s, trackId: r, finished: !1 }),
                        this.updateEntityPositionInQueue(a, s),
                        e.state.playerState.status.value === D.MT.PLAYING && this.setTimeout(e));
                }
                syncFinishedProgress(e) {
                    if ((this.clearTimeout(), !this.isProgressForCurrentEntity(e) || !this.shouldSendProgressSync(e))) return;
                    let t = e.state.queueState.currentEntity.value,
                        a = null == t ? void 0 : t.entity,
                        r = null == a ? void 0 : a.data.meta.id,
                        i = null == a ? void 0 : a.playId;
                    if (!t || !a || !i || this.lastFinishedSyncPlayId === i) return;
                    let { duration: s } = this.getTimingsFromPlayback(e);
                    Number.isFinite(s) &&
                        s > 0 &&
                        r &&
                        (this.sendProgressSync({ duration: s, position: s, trackId: r, finished: !0 }),
                        this.markEntityFinishedInQueue(t),
                        (this.lastFinishedSyncPlayId = i));
                }
                updateEntityPositionInQueue(e, t) {
                    if (Y(e.data.meta)) {
                        e.data.meta.streamProgress.endPositionSec = t;
                        return;
                    }
                    (0, eD.b)(e) && (e.data.meta.streamProgress = { endPositionSec: t, everFinished: !!e.everFinished });
                }
                markEntityFinishedInQueue(e) {
                    let { entity: t } = e;
                    if (((e.lastSeekPosition = void 0), Y(t.data.meta))) {
                        ((t.everFinished = !0), (t.data.meta.streamProgress.everFinished = !0), (t.data.meta.streamProgress.endPositionSec = 0));
                        return;
                    }
                    (0, eD.b)(t) && ((t.data.meta.streamProgress = { endPositionSec: 0, everFinished: !0 }), (t.everFinished = !0));
                }
                isProgressForCurrentEntity(e) {
                    var t;
                    let a = e.state.playerState.progress.value.playId,
                        r = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.playId;
                    return !!(a && r && a === r);
                }
                sendProgressSync(e) {
                    let t = new Date().toISOString(),
                        { duration: a, position: r, trackId: i, finished: s } = e;
                    this.streamsResource.progressSync({
                        lastSyncTimestamp: t,
                        trackStreams: [{ trackId: i, positionSec: r, trackLengthSec: a, finished: s, timestamp: t }],
                    });
                }
                shouldSendProgressSync(e) {
                    var t;
                    if (!this.variables.isEnabled) return !1;
                    let a = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta;
                    return !!(a && 'rememberPosition' in a && a.rememberPosition);
                }
                setTimeout(e) {
                    (this.clearTimeout(),
                        (this.timeoutId = window.setTimeout(() => {
                            this.checkBeforeProgressSync(e);
                        }, 3e4)));
                }
                clearTimeout() {
                    window.clearTimeout(this.timeoutId);
                }
                getTimingsFromPlayback(e) {
                    return { duration: Math.floor(e.state.playerState.progress.value.duration), position: Math.floor(e.state.playerState.progress.value.position) };
                }
                constructor(e) {
                    ((0, x._)(this, 'streamsResource', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'timeoutId', 0),
                        (0, x._)(this, 'lastFinishedSyncPlayId', void 0));
                    let { httpClient: t, streamsResourceConfig: a, variables: r } = e;
                    ((this.streamsResource = new rc.c(t, a)), (this.variables = r));
                }
            }
            let ry = [401, 429],
                rp = new Set([es.K.Generative]);
            class rm {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    (a.afterErrorProcessed.tapPromise('ErrorAutoSkipPlugin', (e) => {
                        var r;
                        if (!this.variables.enabled || this.isSkipping) return Promise.resolve();
                        let i = null == (r = t.state.queueState.currentEntity.value) ? void 0 : r.context.data.type;
                        return (i && rp.has(i)) ||
                            !(function (e) {
                                if (!(e instanceof a7)) return !1;
                                let t = t2(e);
                                return void 0 !== t && t >= 400 && t < 500 && !ry.includes(t);
                            })(e) ||
                            this.consecutiveSkipCount >= this.consecutiveSkipLimit
                            ? Promise.resolve()
                            : ((this.consecutiveSkipCount += 1),
                              (this.isSkipping = !0),
                              t
                                  .moveForward(D.So.ERROR_MOVE_FORWARD)
                                  .catch((e) => a.afterError.promise(e).catch(() => void 0))
                                  .finally(() => {
                                      this.isSkipping = !1;
                                  }));
                    }),
                        a.afterMediaStartPlaying.tap('ErrorAutoSkipPlugin', () => {
                            this.consecutiveSkipCount = 0;
                        }),
                        a.afterContextSet.tap('ErrorAutoSkipPlugin', () => {
                            this.consecutiveSkipCount = 0;
                        }));
                }
                constructor({ variables: e, consecutiveSkipLimit: t }) {
                    ((0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'consecutiveSkipLimit', void 0),
                        (0, x._)(this, 'consecutiveSkipCount', 0),
                        (0, x._)(this, 'isSkipping', !1),
                        (this.variables = e),
                        (this.consecutiveSkipLimit = null != t ? t : 10));
                }
            }
            var rf = a(11689);
            function rg(e, t, a) {
                return (
                    !(e instanceof X) &&
                    !!e.isAvailable &&
                    (null === e.mediaSourceData ||
                        (!('downloadInfoSource' !== e.mediaSourceData.type || 'error' in e.mediaSourceData.data || aF(e)) &&
                            (!!(performance.now() - e.mediaSourceData.loadingTime > t) ||
                                (function (e) {
                                    switch (e) {
                                        case tZ.e.LOSSLESS:
                                        case tZ.e.HQ:
                                            return t0.e.HIGH_QUALITY;
                                        case tZ.e.NQ:
                                            return t0.e.BALANCED;
                                        case tZ.e.LQ:
                                    }
                                    return t0.e.EFFICIENT;
                                })(e.mediaSourceData.data.quality) !== a.quality.value)))
                );
            }
            class rb extends $.t {
                constructor(e = 'Preload aborted', { code: t = 'E_MEDIA_SOURCE_PRELOAD_ABORTED', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'PreloadAbortedException'), Object.setPrototypeOf(this, rb.prototype));
                }
            }
            function rE(e) {
                if (e.aborted)
                    throw (function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'Preload aborted';
                        return new rb(e);
                    })();
            }
            // for PulseSync: BEGIN disable retained audio preloads for exclusive native output
            function pulseSyncCanRetainAudioPreloads() {
                try {
                    return !(
                        window.nativeAudioOutput?.isWasapiExclusiveOutputEnabled?.() ||
                        (window.nativeSettings?.get?.('modSettings.nativeAudioOutput.enableWasapiExclusiveOutput') &&
                            window.nativeSettings?.get?.('modSettings.nativeAudioOutput.enableYaspChunkTap'))
                    );
                } catch {
                    return false;
                }
            }
            // for PulseSync: END disable retained audio preloads for exclusive native output
            class r_ {
                // for PulseSync: BEGIN refresh adjacent preloads across queue, quality and playback changes
                apply(e) {
                    e.hooks.pulseSyncAfterPausedSourceChange.tap('MediaSourcePreloadPlugin', (src, owner) => {
                        const source = this.snapshotSource({ src }, owner);
                        if (source) this.releaseUnusedSource(e.playback, source);
                    });
                    if (!this.variables.isMediaSourcePreloadEnabled) return;
                    let { hooks: t, playback: a } = e,
                        r = (0, rf.A)(
                            () => {
                                this.abortActivePreloadRun();
                                this.releaseAllPreloadedSrc(a);
                                this.preload(a, t);
                            },
                            this.isGaplessEnabled() ? 100 : 1e3,
                            { trailing: !0 },
                        );
                    const unsubscribeNext = a.state.queueState.nextEntity.onChange(r);
                    const unsubscribeQuality = this.mediaConfigController.quality.onChange(() => {
                        r.cancel();
                        this.abortActivePreloadRun();
                        this.releaseAllPreloadedSrc(a, [], false);
                        this.preload(a, t);
                    });
                    t.beforeEntityChange.tapPromise('MediaSourcePreloadPlugin', ({ index } = {}) => {
                        this.abortActivePreloadRun();
                        const queue = a.state.queueState;
                        if (this.isGaplessEnabled()) {
                            const player = a.state.currentMediaPlayer.value;
                            const owner = player?.currentMediaPlayer ?? player;
                            const element = owner?.currentAudioElement?.value;
                            const outgoing = queue.currentEntity.value?.entity.mediaSourceData;
                            if (element?.src && !outgoing?.data?.pulseSyncReplacement && this.getSourceKey(element) === this.getSourceKey(outgoing))
                                this.rememberPreloadedSrc(this.snapshotSource(element, owner));
                        }
                        this.releaseAllPreloadedSrc(a, [queue.entityList.value[queue.order.value[index]]]);
                        return Promise.resolve();
                    });
                    t.beforeEntityPlayingProcessStart.tapPromise('MediaSourcePreloadPlugin', () => {
                        this.abortActivePreloadRun();
                        this.releaseAllPreloadedSrc(a);
                        return Promise.resolve();
                    });
                    t.afterMediaStartPlaying.tap('MediaSourcePreloadPlugin', () => {
                        if (this.isGaplessEnabled()) r();
                    });
                    t.beforeDestroy.tap('MediaSourcePreloadPlugin', () => {
                        this.preloadsDisposed = true;
                        unsubscribeNext();
                        unsubscribeQuality();
                        r.cancel();
                        this.abortActivePreloadRun();
                        this.releaseAllPreloadedSrc(a, [], false);
                    });
                }
                // for PulseSync: END refresh adjacent preloads across queue, quality and playback changes
                // for PulseSync: BEGIN identify retained sources and resolve the previous queue entity
                isGaplessEnabled() {
                    return !this.preloadsDisposed && this.config.preserveAdjacentSources && pulseSyncCanRetainAudioPreloads();
                }
                getSourceKey(source) {
                    if (!source) return;
                    try {
                        const url = new URL(source.src);
                        return url.origin + url.pathname;
                    } catch {
                        return undefined;
                    }
                }
                snapshotSource(source, owner) {
                    if (source.data?.pulseSyncReplacement || typeof owner?.currentAudioElement?.value?.yaspReleaseSrc !== 'function') return;
                    const snapshot = { src: source.src, pulseSyncPreloadOwner: owner };
                    if (this.getSourceKey(snapshot)) return snapshot;
                }
                rememberPreloadedSrc(source, refresh = false) {
                    if (!source) return;
                    const key = this.getSourceKey(source);
                    const index = this.preloadedSrcArray.findIndex((entry) => this.getSourceKey(entry) === key);
                    if (index < 0) this.preloadedSrcArray.push(source);
                    else if (refresh) this.preloadedSrcArray[index] = source;
                }
                isPlayerSource(playback, key) {
                    const player = playback.state.mediaPlayersStore.value[G.e.AUDIO];
                    return [
                        playback.state.currentMediaPlayer.value?.currentAudioElement?.value,
                        player?.currentAudioElement?.value,
                        player?.crossOutMediaPlayer?.currentAudioElement?.value,
                        player?.crossInMediaPlayer?.currentAudioElement?.value,
                        player?.preparedPlayback?.source,
                    ].some((entry) => this.getSourceKey(entry) === key);
                }
                getPreviousEntity(playback) {
                    const queue = playback.state.queueState;
                    let index = queue.index.value - 1;
                    if (index < 0 && queue.repeat.value === D.pM.CONTEXT) index = queue.order.value.length - 1;
                    return queue.entityList.value[queue.order.value[index]];
                }
                // for PulseSync: END identify retained sources and resolve the previous queue entity
                abortActivePreloadRun() {
                    var e;
                    (null == (e = this.activePreloadAbortController) || e.abort(), (this.activePreloadAbortController = null));
                }
                startPreloadRun() {
                    this.abortActivePreloadRun();
                    let e = new AbortController();
                    return ((this.activePreloadAbortController = e), e.signal);
                }
                isPreloadCancellation(e) {
                    return e instanceof rb || ('object' == typeof e && null !== e && 'name' in e && 'AbortError' === e.name);
                }
                reportPrefetchError(e, t, a, r, i) {
                    t.aborted || this.isPreloadCancellation(r) || e.afterError.promise(new D.LI(i, { code: D.QC.PRE_FETCH, cause: r }));
                }
                // for PulseSync: BEGIN preload adjacent sources and clean up cancelled preload runs
                pendingPreloads = new Set();
                hasPendingPreload(key) {
                    for (const source of this.pendingPreloads) if (this.getSourceKey(source) === key) return true;
                    return false;
                }
                releaseUnusedSource(playback, source, retainAdjacent = false) {
                    const key = this.getSourceKey(source);
                    if (!key || this.hasPendingPreload(key) || this.preloadedSrcArray.some((entry) => this.getSourceKey(entry) === key)) return;
                    const ownedByPlayer = this.isPlayerSource(playback, key);
                    if (retainAdjacent && this.isGaplessEnabled()) {
                        const queue = playback.state.queueState;
                        const retained = [queue.currentEntity.value, queue.nextEntity.value, this.getPreviousEntity(playback)];
                        if (ownedByPlayer || retained.some((pair) => this.getSourceKey(pair?.entity.mediaSourceData) === key)) {
                            this.rememberPreloadedSrc(source);
                            return;
                        }
                    }
                    if (ownedByPlayer) return;
                    playback.releaseSrc(source).catch((error) => console.warn('[PulseSync] Failed to release an unused audio source:', error));
                }
                async preloadSource(playback, pair, signal) {
                    rE(signal);
                    const quality = this.mediaConfigController.quality.value;
                    let source;
                    let completed = false;
                    try {
                        await playback.preloadSrc({
                            entity: pair.entity,
                            bufferGoal: this.config.bufferGoal,
                            positionSec: pair.positionSec,
                            signal,
                            onPreloadSource: (resolved, owner) => {
                                source = this.snapshotSource(resolved, owner);
                                if (source) this.pendingPreloads.add(source);
                            },
                        });
                        rE(signal);
                        this.rememberPreloadedSrc(source, true);
                        completed = true;
                    } finally {
                        if (source) {
                            this.pendingPreloads.delete(source);
                            if (!completed) this.releaseUnusedSource(playback, source, quality === this.mediaConfigController.quality.value);
                        }
                    }
                }
                preloadSources(e, t, a, r) {
                    return 0 === a.length
                        ? Promise.resolve()
                        : (rE(r),
                          Promise.allSettled(
                              a.slice(0, this.config.entitiesToPreloadSourceCount + (this.isGaplessEnabled() ? 1 : 0)).map(
                                  (a) =>
                                      this.preloadSource(e, a, r).catch((e) => {
                                          this.reportPrefetchError(t, r, a.entity, e, 'Preload source error');
                                      }),
                              ),
                          ).then(() => Promise.resolve()));
                }
                // for PulseSync: END preload adjacent sources and clean up cancelled preload runs
                preload(e, t) {
                    let a = this.startPreloadRun(),
                        r = this.getPreloadStrmContext(e);
                    if (!r) return void this.abortActivePreloadRun();
                    let { contextEntiyPairsToPreload: i, entitiesToPreloadStrmUrl: s } = r;
                    // for PulseSync: BEGIN cancel stale preload URL batches before updating the queue
                    (s.length > 0 ? this.mediaProvider.getMediaSourceBatch({ entities: s, signal: a }) : Promise.resolve())
                        // for PulseSync: END cancel stale preload URL batches before updating the queue
                        .then(() => (rE(a), this.preloadSources(e, t, i, a)))
                        .catch((e) => {
                            if (!(a.aborted || this.isPreloadCancellation(e))) for (let r of s) this.reportPrefetchError(t, a, r, e, 'Preload strm urls error');
                        });
                }
                getPreloadStrmContext(e) {
                    let {
                        queueState: { order: t, entityList: a, nextIndex: r },
                    } = e.state;
                    // for PulseSync: BEGIN preload the previous track at the end of the queue
                    if (null === r.value) {
                        const previous = this.isGaplessEnabled() && !e.state.currentMediaPlayer.value?.isCrossfadeActive?.() ? this.getPreviousEntity(e) : null;
                        return previous && previous.entity !== e.state.queueState.currentEntity.value?.entity
                            ? {
                                  contextEntiyPairsToPreload: [previous],
                                  entitiesToPreloadStrmUrl: rg(previous.entity, this.config.strmUrlsTtlMs, this.mediaConfigController) ? [previous.entity] : [],
                              }
                            : null;
                    }
                    // for PulseSync: END preload the previous track at the end of the queue
                    let i = (function (e) {
                            let { preloadCount: t, contextEntityPairs: a, index: r, order: i } = e,
                                s = 0,
                                n = r,
                                o = [];
                            for (; s < t && !(n >= i.length);) {
                                let e = i[n];
                                (void 0 !== e && o.push(e), (n += 1), (s += 1));
                            }
                            return o.map((e) => a[e]);
                        })({ contextEntityPairs: a.value, index: r.value, order: t.value, preloadCount: this.config.entitiesToPreloadStrmUrlsCount }),
                        s = (function (e) {
                            let { contextEntityPairs: t, mediaSourceTtlMs: a, mediaConfigController: r } = e;
                            return t.filter((e) => rg(e.entity, a, r));
                        })({ contextEntityPairs: i, mediaSourceTtlMs: this.config.strmUrlsTtlMs, mediaConfigController: this.mediaConfigController }).map(
                            (e) => e.entity,
                        );
                    // for PulseSync: BEGIN include the previous track in adjacent source preloads
                    if (this.isGaplessEnabled() && !e.state.currentMediaPlayer.value?.isCrossfadeActive?.()) {
                        const previous = this.getPreviousEntity(e);
                        if (previous && previous.entity !== e.state.queueState.currentEntity.value?.entity && !i.some((pair) => pair.entity === previous.entity)) {
                            i.push(previous);
                            if (rg(previous.entity, this.config.strmUrlsTtlMs, this.mediaConfigController)) s.push(previous.entity);
                        }
                    }
                    // for PulseSync: END include the previous track in adjacent source preloads
                    return { contextEntiyPairsToPreload: i, entitiesToPreloadStrmUrl: s };
                }
                releaseRedundantPreloadedSrc(e, t) {
                    if (!(this.preloadedSrcArray.length + t <= this.config.preloadedSourcesMaxCount))
                        for (; this.preloadedSrcArray.length + t !== this.config.preloadedSourcesMaxCount;) {
                            let t = this.preloadedSrcArray.shift();
                            t && e.releaseSrc(t);
                        }
                }
                // for PulseSync: BEGIN retain current, adjacent and incoming sources during preload cleanup
                releaseAllPreloadedSrc(e, incoming = [], keepAdjacent = true) {
                    const gapless = this.isGaplessEnabled();
                    if (!gapless || !keepAdjacent) e.state.mediaPlayersStore.value[G.e.AUDIO]?.cancelPreparedPlayback?.();
                    const queue = e.state.queueState;
                    const retained = gapless && keepAdjacent ? [queue.currentEntity.value, queue.nextEntity.value, this.getPreviousEntity(e), ...incoming] : [];
                    const keys = new Set(retained.map((pair) => this.getSourceKey(pair?.entity.mediaSourceData)).filter(Boolean));
                    this.preloadedSrcArray = this.preloadedSrcArray.filter((source) => {
                        const key = this.getSourceKey(source);
                        if (keys.has(key)) return true;
                        if (this.isPlayerSource(e, key)) return gapless && keepAdjacent;
                        // The last pending request for this key will retain or release its own snapshot.
                        if (this.hasPendingPreload(key)) return false;
                        e.releaseSrc(source).catch((error) => console.warn('[PulseSync] Failed to release an unused audio preload:', error));
                        return false;
                    });
                }
                // for PulseSync: END retain current, adjacent and incoming sources during preload cleanup
                constructor({ mediaProvider: e, config: t, mediaConfigController: a, variables: r }) {
                    var i;
                    ((0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'mediaProvider', void 0),
                        (0, x._)(this, 'config', void 0),
                        (0, x._)(this, 'mediaConfigController', void 0),
                        (0, x._)(this, 'preloadedSrcArray', []),
                        (0, x._)(this, 'activePreloadAbortController', null),
                        (this.variables = { isMediaSourcePreloadEnabled: null != (i = null == r ? void 0 : r.isMediaSourcePreloadEnabled) && i }),
                        (this.mediaProvider = e),
                        (this.mediaConfigController = a),
                        (this.config = t));
                }
            }
            class rS {
                apply() {
                    (this.trailerPlayback.hooks.afterContextEnd.tapPromise(
                        'TrailerPlugin',
                        () => (this.trailerPlayback.restartContext({ playAfterRestart: !1 }), Promise.resolve()),
                    ),
                        this.trailerPlayback.hooks.afterMediaPause.tapPromise('TrailerPlugin', () => (this.onTrailerPaused(), Promise.resolve())),
                        this.trailerPlayback.hooks.afterMediaStartPlaying.tapPromise('TrailerPlugin', () => (this.onTrailerPlaying(), Promise.resolve())),
                        this.trailerPlayback.hooks.afterMediaResume.tapPromise('TrailerPlugin', () => (this.onTrailerPlaying(), Promise.resolve())));
                }
                constructor({ onTrailerPaused: e, onTrailerPlaying: t, playbackController: a, trailerPlaybackParams: r }) {
                    if (
                        ((0, x._)(this, 'onTrailerPaused', void 0),
                        (0, x._)(this, 'onTrailerPlaying', void 0),
                        (0, x._)(this, 'trailerPlayback', void 0),
                        (this.onTrailerPaused = e),
                        (this.onTrailerPlaying = t),
                        a.createPlayback(r.id, {
                            factory: r.factory,
                            entityProvider: r.entityProvider,
                            playbackConfig: r.playbackConfig,
                            mediaPlayerParams: r.mediaPlayerParams,
                            syncVolumeWithMainPlayback: !0,
                        }),
                        (this.trailerPlayback = a.getPlayback(r.id)),
                        r.plugins)
                    )
                        for (let e of r.plugins) e.apply({ playback: this.trailerPlayback, hooks: this.trailerPlayback.hooks });
                }
            }
            var rA = a(54020);
            (S || (S = {})).START = 'start';
            class rP {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    if (!this.channel) return;
                    this.channel.onmessage = (e) => {
                        let { type: a, id: r } = e.data;
                        t.state.playerState.status.value === D.MT.PLAYING && a === S.START && r !== this.activeStreamId && t.pause();
                    };
                    let r = () => {
                        var e;
                        null == (e = this.channel) || e.postMessage({ type: S.START, id: this.activeStreamId });
                    };
                    (a.beforeMediaStartPlaying.tap('SingleTabPlaybackPlugin', r),
                        a.beforeMediaResume.tap('SingleTabPlaybackPlugin', r),
                        t.state.playerState.status.onChange(
                            (e) => {
                                e === D.MT.PLAYING && r();
                            },
                            { skipFirstChange: !0 },
                        ));
                }
                constructor() {
                    ((0, x._)(this, 'channel', void 0),
                        (0, x._)(this, 'activeStreamId', void 0),
                        (this.activeStreamId = (0, rA.A)()),
                        (this.channel = new BroadcastChannel('ya_music_playback')));
                }
            }
            class rk {
                push(e) {
                    this.callbacks.push(e);
                }
                exec() {
                    let e = [];
                    for (let t of this.callbacks)
                        if (0 === e.length) e.push(t());
                        else {
                            let a = e[e.length - 1].then(t);
                            e.push(a);
                        }
                    return Promise.allSettled(e).then(() => Promise.resolve());
                }
                constructor() {
                    (0, x._)(this, 'callbacks', []);
                }
            }
            let rI = {
                ynisonToPlayback: (e) => {
                    switch (e) {
                        case I.Ye.ONE:
                            return D.pM.ONE;
                        case I.Ye.ALL:
                            return D.pM.CONTEXT;
                        default:
                            return D.pM.NONE;
                    }
                },
            };
            class rC extends $.t {
                constructor(e, { code: t = 'E_YNISON', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'YnisonException'), Object.setPrototypeOf(this, rC.prototype));
                }
            }
            let rT = (e, t) => new rC('[YnisonException] '.concat(e), { cause: (0, ei.y0)(t) }),
                rR = (e, t) => {
                    var a;
                    let r = null == (a = e.player_state) ? void 0 : a.player_queue,
                        i = (null == r ? void 0 : r.current_playable_index) || 0,
                        s = ((null == r ? void 0 : r.playable_list) || [])[i],
                        n = null == r ? void 0 : r.entity_type;
                    return !s || t.includes(n) ? { index: 0 } : { entityId: s.playable_id, index: i };
                },
                rx = (e) => {
                    let { playableList: t, radioSessionId: a, getEntityData: r, restoredParams: { currentPlayableIndex: i } = {} } = e,
                        s = t
                            .filter((e) => {
                                let { playable_type: t, playable_id: a } = e;
                                return t === I.si.TRACK && a;
                            })
                            .map((e, t) => r({ playable: e, wasPlayed: 'number' == typeof i && i >= t, radioSessionId: a })),
                        n = 'number' == typeof i && s[i];
                    return (n && (n.isRestored = !0), s);
                };
            function rD(e) {
                let { playable: t, wasPlayed: a } = e;
                return { type: D.z4.Unloaded, meta: { id: t.playable_id, albumId: t.album_id_optional }, wasPlayed: a };
            }
            function rw(e) {
                var t, a;
                let { playable: r, radioSessionId: i } = e;
                return {
                    type: O.R.VibeTrack,
                    meta: { id: r.playable_id, albumId: r.album_id_optional },
                    loadEntityMeta: !0,
                    wasPlayed: !0,
                    batchId: null != (a = null == (t = r.track_info) ? void 0 : t.batch_id_optional) ? a : void 0,
                    radioSessionId: i,
                };
            }
            let rO = (e) => !isNaN(Number(e)) && Number(e) > 0,
                rN = (e) => {
                    var t, a;
                    let r = null == (t = e.player_state) ? void 0 : t.player_queue,
                        i = (null == r ? void 0 : r.playable_list) || [];
                    return r.from_optional || (null == (a = i[0]) ? void 0 : a.from) || 'embedded-radio';
                },
                rM = (e) => {
                    var t, a, r, i;
                    let s = null == (t = e.player_state) ? void 0 : t.player_queue,
                        n = (null == s ? void 0 : s.playable_list) || [],
                        o = null == (i = n[null == (r = e.player_state) || null == (a = r.player_queue) ? void 0 : a.current_playable_index]) ? void 0 : i.playable_id;
                    return o && n.length ? { type: es.K.Various, from: rN(e), meta: { id: o } } : null;
                },
                rL = /^\d+:\d+$/;
            function rF(e) {
                if (!e || !rL.test(e)) return null;
                let { uid: t, kind: a } = (0, ey.I)(e),
                    r = Number(t);
                return Number.isSafeInteger(r) && r > 0 && Number.isSafeInteger(a) && a > 0 ? { uid: r, kind: a } : null;
            }
            let rq = (e) => {
                var t, a, r, i, s;
                let n = null != (s = null == (a = e.player_state) || null == (t = a.player_queue) ? void 0 : t.current_playable_index) ? s : 0;
                return ((null == (i = e.player_state) || null == (r = i.player_queue) ? void 0 : r.playable_list) || []).slice(0, n + 1);
            };
            function rU(e, t, a) {
                return !(function (e, t, a) {
                    let r = e.length - 1;
                    return t !== r && a <= r;
                })(e, t, a)
                    ? e
                    : e.slice(0, -1);
            }
            let rV = (e) => (e.album_id_optional ? ''.concat(e.playable_id, ':').concat(e.album_id_optional) : e.playable_id),
                rB = function (e) {
                    var t, a, r, i, s, n, o, l;
                    let u = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        d = null == (t = e.player_state) ? void 0 : t.player_queue,
                        c = d.version.timestamp_ms,
                        h = null == d ? void 0 : d.entity_id,
                        v =
                            null == (s = d.queue) || null == (i = s.wave_queue) || null == (r = i.entity_options) || null == (a = r.wave_entity_optional)
                                ? void 0
                                : a.session_id,
                        y = null != (l = null == (o = e.player_state.player_queue.queue) || null == (n = o.wave_queue) ? void 0 : n.live_playable_index) ? l : 0,
                        p = e.player_state.player_queue.current_playable_index,
                        m = d.playable_list,
                        f = [];
                    return ((f = u ? eK(rU(m, p, y).map(rV), p, y) : rq(e).map(rV).slice(-100)), 'string' == typeof h || v)
                        ? {
                              type: es.K.Vibe,
                              from: rN(e),
                              seeds: [],
                              includeTracksInResponse: !0,
                              cloneSessionId: v,
                              meta: { id: h },
                              queue: f,
                              interactive: !1,
                              timeOfLastInteractionWithVibe: c,
                          }
                        : rM(e);
                },
                rK = 'user:onyourwave',
                rW = (e, t, a) => {
                    var r;
                    let i = null == (r = e.player_state) ? void 0 : r.player_queue,
                        s = null == i ? void 0 : i.entity_type;
                    if (!s) return null;
                    if (t.includes(s)) return { type: es.K.Vibe, from: rN(e), seeds: [rK], includeTracksInResponse: !0, meta: { id: rK } };
                    switch (s) {
                        case I.lv.ALBUM:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id;
                                return rO(r) ? { type: es.K.Album, from: rN(e), meta: { id: r } } : rM(e);
                            })(e);
                        case I.lv.ARTIST:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id;
                                return rO(r) ? { type: es.K.Artist, from: rN(e), meta: { id: r } } : rM(e);
                            })(e);
                        case I.lv.PLAYLIST:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id,
                                    i = rN(e),
                                    s = rF(r);
                                if (s) {
                                    let e = { uid: s.uid };
                                    return { type: es.K.Playlist, from: i, meta: { id: r, kind: s.kind, owner: e } };
                                }
                                return rM(e);
                            })(e);
                        case I.lv.RADIO:
                            return rB(e, a.sendCorrectRotorQueueParam);
                        case I.lv.GENERATIVE:
                            return ((e) => {
                                var t, a;
                                let r = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    [i, s] = (null == r || null == (a = r.entity_id) ? void 0 : a.split(' ')) || [];
                                return i ? { type: es.K.Generative, from: rN(e), meta: { id: i, stream: s ? { id: i, url: s } : void 0 } } : null;
                            })(e);
                        case I.lv.VARIOUS:
                            return rM(e);
                        default:
                            return null;
                    }
                };
            function rG(e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                switch (e.state.playerState.status.value) {
                    case D.MT.PLAYING:
                        return !1;
                    case D.MT.PAUSED:
                    case D.MT.STOPPED:
                    case D.MT.IDLE:
                        return !0;
                    default:
                        return t;
                }
            }
            let rY = (e, t) => ({ ...e, filterParams: t.queueState.filterParams.value }),
                rj = (e, t) => {
                    if (!e) return null;
                    let a = { ...e };
                    return (a.type === es.K.Vibe && (a.allowExplicit = t.queueState.filterParams.value.allowExplicit), a);
                };
            function rz(e) {
                let { playableList: t, trackSourcesMap: a, from: r, livePlayableIndex: i, currentPlayableIndex: s, radioSessionId: n, getEntityData: o } = e,
                    l = t
                        .filter((e) => {
                            let { playable_type: t, playable_id: a } = e;
                            return t === I.si.TRACK && a;
                        })
                        .map((e, t) => o({ playable: e, trackSourcesMap: a, from: r, wasPlayed: t <= i, radioSessionId: n })),
                    u = l[s];
                return (u && (u.isRestored = !0), l);
            }
            var rQ = a(20584);
            function rH(e, t) {
                var a, r;
                if (!e || e.wave_source) return;
                let i = e.phonoteka_source;
                if (!i) return;
                let s = null != (a = i.entity_context) ? a : rQ.h.BASED_ON_ENTITY_BY_DEFAULT;
                return i.playlist_id
                    ? {
                          type: es.K.Playlist,
                          sourceContextType: s,
                          from: t,
                          meta: { id: i.playlist_id.id },
                          filter: null != (r = i.playlist_id.filter_optional) ? r : void 0,
                      }
                    : i.album_id
                      ? { type: es.K.Album, sourceContextType: s, from: t, meta: { id: Number(i.album_id.id) } }
                      : i.artist_id
                        ? { type: es.K.Artist, sourceContextType: s, from: t, meta: { id: Number(i.artist_id.id) } }
                        : { type: es.K.Various, sourceContextType: s, from: t, meta: { id: '' } };
            }
            function rX(e) {
                var t, a, r;
                let { playable: i, trackSourcesMap: s, from: n, wasPlayed: o, radioSessionId: l } = e,
                    u = null == (t = i.track_info) ? void 0 : t.track_source_key,
                    d = rH(void 0 !== u ? s.get(u) : void 0, n);
                return {
                    type: O.R.VibeTrack,
                    meta: { id: i.playable_id, albumId: i.album_id_optional },
                    loadEntityMeta: !0,
                    wasPlayed: o,
                    batchId: null != (r = null == (a = i.track_info) ? void 0 : a.batch_id_optional) ? r : void 0,
                    sourceContextData: d,
                    radioSessionId: l,
                };
            }
            function r$(e) {
                var t;
                let { playable: a, trackSourcesMap: r, from: i, wasPlayed: s } = e,
                    n = null == (t = a.track_info) ? void 0 : t.track_source_key,
                    o = rH(void 0 !== n ? r.get(n) : void 0, i);
                return { type: D.z4.Unloaded, meta: { id: a.playable_id, albumId: a.album_id_optional }, wasPlayed: s, sourceContextData: o };
            }
            class rJ {
                getQueueDiagnosticSnapshot(e) {
                    if (this.onQueueDiagnosticEvent)
                        try {
                            return (function (e) {
                                var t, a, r, i, s;
                                let n = e.player_state.player_queue,
                                    o = null == (t = n.queue) ? void 0 : t.wave_queue;
                                return {
                                    entityType: n.entity_type,
                                    entityId: n.entity_id,
                                    version: { deviceId: n.version.device_id, version: n.version.version, timestampMs: n.version.timestamp_ms },
                                    currentPlayableIndex: n.current_playable_index,
                                    livePlayableIndex: null == o ? void 0 : o.live_playable_index,
                                    radioSessionId: null == o || null == (r = o.entity_options) || null == (a = r.wave_entity_optional) ? void 0 : a.session_id,
                                    trackIds: n.playable_list.map((e) => e.playable_id),
                                    order: null == (i = n.shuffle_optional) ? void 0 : i.playable_indices.slice(),
                                    trackSources:
                                        null == o || null == (s = o.entity_options)
                                            ? void 0
                                            : s.track_sources.map((e) => {
                                                  var t, a, r, i, s, n;
                                                  return {
                                                      key: e.key,
                                                      hasWaveSource: !!e.wave_source,
                                                      playlistId: null == (a = e.phonoteka_source) || null == (t = a.playlist_id) ? void 0 : t.id,
                                                      albumId: null == (i = e.phonoteka_source) || null == (r = i.album_id) ? void 0 : r.id,
                                                      artistId: null == (n = e.phonoteka_source) || null == (s = n.artist_id) ? void 0 : s.id,
                                                  };
                                              }),
                                    items: n.playable_list.map((e) => {
                                        var t, a;
                                        return {
                                            albumId: e.album_id_optional,
                                            batchId: null == (t = e.track_info) ? void 0 : t.batch_id_optional,
                                            trackSourceKey: null == (a = e.track_info) ? void 0 : a.track_source_key,
                                            type: e.playable_type,
                                        };
                                    }),
                                };
                            })(e);
                        } catch (e) {
                            return;
                        }
                }
                emitQueueDiagnosticEvent(e, t) {
                    try {
                        var a;
                        null == (a = this.onQueueDiagnosticEvent) || a.call(this, e, t);
                    } catch (e) {}
                }
                onYnisonStateUpdated(e) {
                    var t;
                    if (this.variables.shouldApplyState)
                        return this.variables.stopOnActivityLoss
                            ? ((this.pendingStateApplication = this.pendingStateApplication
                                  .then(async () => {
                                      var t;
                                      !this.destroyed &&
                                          this.variables.shouldApplyState &&
                                          (this.shouldRestoreMusicAsVibe(e.state) && (null == (t = e.options) ? void 0 : t.isStateForRestore)
                                              ? await this.setDefaultVibeContext(e.state)
                                              : await this.applyYnisonDiff(e));
                                  })
                                  .catch((e) => {
                                      this.playback.hooks.afterError.promise(rT('ApplyYnisonStateError', e));
                                  })),
                              this.pendingStateApplication)
                            : this.shouldRestoreMusicAsVibe(e.state) && (null == (t = e.options) ? void 0 : t.isStateForRestore)
                              ? void this.setDefaultVibeContext(e.state)
                              : this.applyYnisonDiff(e);
                }
                shouldRestoreMusicAsVibe(e) {
                    var t, a, r, i;
                    let s = this.variables.restoreMusicAsVibe,
                        n = null == s ? void 0 : s.stateAgeThresholdMin;
                    if (!(null == s ? void 0 : s.enabled) || 'number' != typeof n || !Number.isFinite(n) || n <= 0) return !1;
                    let o = e.player_state.player_queue,
                        l = null == (t = o.queue) ? void 0 : t.wave_queue;
                    if (!l) return !1;
                    let u = null == (a = l.entity_options) ? void 0 : a.track_sources,
                        d = o.playable_list[o.current_playable_index],
                        c = null == d || null == (r = d.track_info) ? void 0 : r.track_source_key,
                        h =
                            null == u
                                ? void 0
                                : u.find((e) => {
                                      let { key: t } = e;
                                      return t === c;
                                  }),
                        v = null == h ? void 0 : h.phonoteka_source,
                        y = null == v ? void 0 : v.album_id,
                        p = null == v ? void 0 : v.playlist_id,
                        m = null == v ? void 0 : v.artist_id;
                    if (!y && !p && !m) return !1;
                    let f = null == y ? void 0 : y.album_type;
                    if (f === I.XF.PODCAST || f === I.XF.AUDIOBOOK || f === I.XF.FAIRY_TALE || f === I.XF.SOUNDSCAPE || f === I.XF.PRACTICE) return !1;
                    let g = Number(null == (i = o.version) ? void 0 : i.timestamp_ms);
                    return Date.now() - g >= 6e4 * n;
                }
                async setDefaultVibeContext(e) {
                    let t,
                        a = ++this.diagnosticOperationId,
                        r = this.getQueueDiagnosticSnapshot(e);
                    try {
                        let i = 'user:onyourwave',
                            s = this.factory.createContext({ data: { type: es.K.Vibe, meta: { id: i }, seeds: [i], from: rN(e), includeTracksInResponse: !0 } });
                        ((t = s.data),
                            r && this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: 'applying', mode: 'defaultVibe', snapshot: r }),
                            await this.playback.stop(),
                            await this.playback.setContext({ context: s, loadContextMeta: !0 }),
                            this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: 'applied' }));
                    } catch (e) {
                        (t && this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: e instanceof D.WT ? 'superseded' : 'failed' }),
                            e instanceof D.WT || (await this.playback.hooks.afterError.promise(rT('PlaybackSetContextError', e))));
                    }
                }
                async applyYnisonDiff(e) {
                    var t, a, r, i, s, n;
                    let o = new rk(),
                        l = (function (e) {
                            if (!e.player_state || !e.player_state.player_queue) return !1;
                            let t = e.player_state.player_queue;
                            return 'playable_list' in t || 'entity_id' in t;
                        })(e.diff),
                        u =
                            !!(n = e.diff).player_state &&
                            !!n.player_state.player_queue &&
                            'number' == typeof n.player_state.player_queue.current_playable_index &&
                            !n.player_state.player_queue.playable_list &&
                            !n.player_state.player_queue.entity_id,
                        d = !1;
                    if (
                        (this.variables.stopOnActivityLoss &&
                            this.deviceId &&
                            e.prevState.active_device_id_optional === this.deviceId &&
                            e.state.active_device_id_optional !== this.deviceId &&
                            ((this.pendingPlaybackStart = void 0), await this.playback.interrupt()),
                        l
                            ? o.push(() =>
                                  this.changeContext(e.state).then((e) => {
                                      d = e;
                                  }),
                              )
                            : u && o.push(() => this.changeEntityInCurrentContext(e.state)),
                        null == (a = e.diff.player_state) || null == (t = a.player_queue) ? void 0 : t.shuffle_optional)
                    ) {
                        let t = e.diff.player_state.player_queue.shuffle_optional;
                        o.push(() => this.changeShuffle(t));
                    }
                    if (null == (i = e.diff.player_state) || null == (r = i.player_queue) ? void 0 : r.options) {
                        let t = e.diff.player_state.player_queue.options;
                        if (e.state.player_state.player_queue.entity_type === I.lv.RADIO) {
                            let e = t.repeat_mode === I.Ye.ALL,
                                a = t.repeat_mode === I.Ye.ONE && !0 !== this.variables.useWaveQueue;
                            (e || a) && (t = { ...t, repeat_mode: I.Ye.NONE });
                        }
                        o.push(() => this.changeOptions(t));
                    }
                    let c = l || (this.variables.stopOnActivityLoss && u) ? e.state.player_state.status : null == (s = e.diff.player_state) ? void 0 : s.status;
                    return (c && o.push(() => (l && !d ? Promise.resolve() : this.changeStatus(c))), o.exec());
                }
                changeOptions(e) {
                    let t = rI.ynisonToPlayback(e.repeat_mode);
                    return (this.playback.setRepeatMode(t), Promise.resolve());
                }
                changeShuffle(e) {
                    let t = !!(Array.isArray(e.playable_indices) && e.playable_indices.length);
                    return (this.playback.setShuffle(t), Promise.resolve());
                }
                changeStatus(e) {
                    let t = new rk(),
                        a = Number(e.playback_speed),
                        r = Number(e.progress_ms) / 1e3;
                    if (
                        (Number.isNaN(a) || t.push(() => this.playback.setSpeed(a).then(() => Promise.resolve())),
                        Number.isNaN(r) ||
                            t.push(() => {
                                let e = this.playback.state.playerState.status.value,
                                    t = e === D.MT.PLAYING,
                                    a = Math.abs(this.playback.state.playerState.progress.value.position - r);
                                if ((t && a > I.O5) || e === D.MT.IDLE) return this.playback.setProgress(r).then(() => Promise.resolve());
                                let {
                                    currentEntity: { value: i },
                                } = this.playback.state.queueState;
                                return (i && (i.positionSec = r), Promise.resolve());
                            }),
                        void 0 !== e.paused)
                    ) {
                        let a = e.paused;
                        t.push(() => this.changePlaybackState(a));
                    }
                    return t.exec();
                }
                changePlaybackState(e) {
                    if (e) return rG(this.playback, !0) ? Promise.resolve() : this.playback.togglePause();
                    let t = this.playback.state.queueState.currentEntity.value,
                        a = this.pendingPlaybackStart;
                    if (a && a.contextEntityPair === t) return this.variables.stopOnActivityLoss ? Promise.resolve() : a.promise;
                    if (!rG(this.playback, !1)) return Promise.resolve();
                    let r = {
                        contextEntityPair: t,
                        promise: this.playback
                            .togglePause()
                            .catch((e) => this.playback.hooks.afterError.promise(rT('PlaybackStartError', e)))
                            .finally(() => {
                                this.pendingPlaybackStart === r && (this.pendingPlaybackStart = void 0);
                            }),
                    };
                    return ((this.pendingPlaybackStart = r), this.variables.stopOnActivityLoss) ? Promise.resolve() : r.promise;
                }
                changeContext(e) {
                    var t, a, r;
                    let i = ++this.diagnosticOperationId,
                        s = this.getQueueDiagnosticSnapshot(e),
                        n =
                            this.variables.useWaveQueue &&
                            (null == (r = e.player_state) || null == (a = r.player_queue) || null == (t = a.queue) ? void 0 : t.wave_queue) !== void 0,
                        o = n ? this.getContextParamsWithWaveQueue(e) : this.getContextParams(e);
                    return o
                        ? (s &&
                              this.emitQueueDiagnosticEvent(o.context.data, {
                                  operationId: i,
                                  timestamp: Date.now(),
                                  phase: 'applying',
                                  mode: n ? 'waveQueue' : 'legacy',
                                  snapshot: s,
                              }),
                          this.playback
                              .setContext(o)
                              .then(() => {
                                  if (n) {
                                      var t, a, r, i, s;
                                      let n =
                                          null !=
                                          (s =
                                              null == (i = e.player_state) || null == (r = i.player_queue) || null == (a = r.queue) || null == (t = a.wave_queue)
                                                  ? void 0
                                                  : t.live_playable_index)
                                              ? s
                                              : 0;
                                      this.playback.state.queueState.livePlayableIndex.value = n;
                                  }
                                  return this.playback.stop();
                              })
                              .then(() => (this.emitQueueDiagnosticEvent(o.context.data, { operationId: i, timestamp: Date.now(), phase: 'applied' }), !0))
                              .catch(
                                  (e) => (
                                      this.emitQueueDiagnosticEvent(o.context.data, {
                                          operationId: i,
                                          timestamp: Date.now(),
                                          phase: e instanceof D.WT ? 'superseded' : 'failed',
                                      }),
                                      e instanceof D.WT || this.playback.hooks.afterError.promise(rT('PlaybackSetContextError', e)),
                                      !1
                                  ),
                              ))
                        : Promise.resolve(!1);
                }
                changeEntityInCurrentContext(e) {
                    let t = e.player_state.player_queue.current_playable_index;
                    if (this.variables.stopOnActivityLoss)
                        return this.playback.setEntityByIndex(t, !0).then(() => this.playback.stop({ triggerAfterMediaEndPlaying: !1 }));
                    let a = !1 !== e.player_state.status.paused;
                    return this.playback.setEntityByIndex(t, a);
                }
                getInitialProgress(e) {
                    return { duration: Number(e.player_state.status.duration_ms) / 1e3, position: Number(e.player_state.status.progress_ms) / 1e3, loaded: 0 };
                }
                getContextParamsWithWaveQueue(e) {
                    try {
                        var t, a, r, i, s, n, o, l, u, d, c;
                        let h = rj(rW(e, this.fallbackTypesQueueToVibe, this.variables), this.playback.state);
                        if (!h) return null;
                        let v = this.factory.createContext({ data: h }),
                            y = this.getInitialProgress(e),
                            p = null == (t = e.player_state) ? void 0 : t.player_queue,
                            m = null == p || null == (a = p.queue) ? void 0 : a.wave_queue,
                            f = null == m || null == (r = m.entity_options) ? void 0 : r.track_sources,
                            g = null != (i = null == m ? void 0 : m.live_playable_index) ? i : 0,
                            b = null != (s = null == p ? void 0 : p.from_optional) ? s : '',
                            E = null != (n = null == p ? void 0 : p.current_playable_index) ? n : 0,
                            _ = rY(rR(e, this.fallbackTypesQueueToVibe), this.playback.state),
                            S = null != (o = null == p ? void 0 : p.playable_list) ? o : [];
                        if ((0, av.S)(v)) return { context: v, loadContextMeta: !0, progress: y };
                        let A = (function (e) {
                            let t = new Map();
                            if (!e) return t;
                            for (let a of e) t.set(a.key, a);
                            return t;
                        })(f);
                        if ((0, e6.i)(v)) {
                            let e = rU(S, E, g),
                                t =
                                    null == (c = p.queue) || null == (d = c.wave_queue) || null == (u = d.entity_options) || null == (l = u.wave_entity_optional)
                                        ? void 0
                                        : l.session_id,
                                a = rz({
                                    playableList: e,
                                    trackSourcesMap: A,
                                    from: b,
                                    livePlayableIndex: g,
                                    currentPlayableIndex: E,
                                    radioSessionId: t,
                                    getEntityData: rX,
                                });
                            return { context: v, entitiesData: a.length ? a : void 0, loadContextMeta: !0, queueParams: _, progress: y };
                        }
                        let P = rz({ playableList: S, trackSourcesMap: A, from: b, livePlayableIndex: g, currentPlayableIndex: E, getEntityData: r$ });
                        if ((0, aY.p)(v)) return { context: v, entitiesData: P, loadContextMeta: !1, queueParams: _, progress: y };
                        return { context: v, entitiesData: P, loadContextMeta: !0, queueParams: _, progress: y };
                    } catch (e) {
                        return (this.playback.hooks.afterError.promise(rT('GetContextParamsWithWaveQueueError', e)), null);
                    }
                }
                getContextParams(e) {
                    try {
                        var t, a, r, i, s, n, o;
                        let l = rj(rW(e, this.fallbackTypesQueueToVibe, this.variables), this.playback.state);
                        if (!l) return null;
                        let u = this.factory.createContext({ data: l }),
                            d = this.getInitialProgress(e),
                            c = null == (a = e.player_state) || null == (t = a.player_queue) ? void 0 : t.playable_list,
                            h = rY(rR(e, this.fallbackTypesQueueToVibe), this.playback.state);
                        if ((0, e6.i)(u)) {
                            let t = null == (r = e.player_state) ? void 0 : r.player_queue,
                                a =
                                    null == (o = t.queue) || null == (n = o.wave_queue) || null == (s = n.entity_options) || null == (i = s.wave_entity_optional)
                                        ? void 0
                                        : i.session_id,
                                l = rx({ playableList: rq(e), getEntityData: rw, radioSessionId: a, restoredParams: { currentPlayableIndex: t.current_playable_index } });
                            return { context: u, entitiesData: l.length ? l : void 0, loadContextMeta: !0, queueParams: h, progress: d };
                        }
                        let v = rx({ playableList: c, getEntityData: rD, restoredParams: { currentPlayableIndex: e.player_state.player_queue.current_playable_index } });
                        if ((0, aY.p)(u)) return { context: u, entitiesData: v, loadContextMeta: !1, queueParams: h, progress: d };
                        if ((0, av.S)(u)) return { context: u, loadContextMeta: !0, progress: d };
                        return { context: u, entitiesData: v, loadContextMeta: !0, queueParams: h, progress: d };
                    } catch (e) {
                        return (this.playback.hooks.afterError.promise(rT('GetContextParamsError', e)), null);
                    }
                }
                destroy() {
                    ((this.destroyed = !0), this.unlisteners.forEach((e) => e()));
                }
                constructor({ deviceId: e, factory: t, playback: a, ynisonStateController: r, variables: i, fallbackTypesQueueToVibe: s, onQueueDiagnosticEvent: n }) {
                    ((0, x._)(this, 'deviceId', void 0),
                        (0, x._)(this, 'pendingStateApplication', Promise.resolve()),
                        (0, x._)(this, 'pendingPlaybackStart', void 0),
                        (0, x._)(this, 'destroyed', !1),
                        (0, x._)(this, 'onQueueDiagnosticEvent', void 0),
                        (0, x._)(this, 'diagnosticOperationId', 0),
                        (0, x._)(this, 'factory', void 0),
                        (0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'unlisteners', void 0),
                        (0, x._)(this, 'fallbackTypesQueueToVibe', void 0),
                        (this.deviceId = e),
                        (this.factory = t),
                        (this.onQueueDiagnosticEvent = n),
                        (this.playback = a),
                        (this.variables = i),
                        (this.unlisteners = []),
                        (this.fallbackTypesQueueToVibe = null != s ? s : []));
                    let o = r.on(I.p$.UPDATED, this.onYnisonStateUpdated.bind(this), 'YnisonPlugin');
                    this.unlisteners.push(o);
                    let l = r.fullState;
                    this.onYnisonStateUpdated({ prevState: l.prevState, state: l.state, diff: l.state });
                }
            }
            let rZ = (e) => e.hidden,
                r0 = (e) => {
                    var t, a, r, i, s, n, o;
                    switch (null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.type) {
                        case O.R.Music:
                        case O.R.VibeTrack:
                            return (null == (a = e.state.currentContext.value) ? void 0 : a.data.meta.id)
                                ? String(null == (r = e.state.currentContext.value) ? void 0 : r.data.meta.id)
                                : '';
                        case O.R.Generative:
                            return (null == (i = e.state.currentContext.value) ? void 0 : i.data.meta.id)
                                ? String(null == (s = e.state.currentContext.value) ? void 0 : s.data.meta.id)
                                : '';
                        default:
                            return (null == (n = e.state.currentContext.value) ? void 0 : n.data.meta.id)
                                ? String(null == (o = e.state.currentContext.value) ? void 0 : o.data.meta.id)
                                : '';
                    }
                },
                r1 = (e) => {
                    switch (e) {
                        case es.K.Album:
                            return I.lv.ALBUM;
                        case es.K.Playlist:
                            return I.lv.PLAYLIST;
                        case es.K.Artist:
                            return I.lv.ARTIST;
                        case es.K.Vibe:
                            return I.lv.RADIO;
                        case es.K.Various:
                            return I.lv.VARIOUS;
                        case es.K.Generative:
                            return I.lv.GENERATIVE;
                        default:
                            return I.lv.VARIOUS;
                    }
                },
                r5 = (e) => 'object' == typeof e && e && 'durationMs' in e && 'number' == typeof e.durationMs,
                r3 = (e) => {
                    var t, a, r;
                    return r5(null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta) &&
                        null != (r = null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity.data.meta.durationMs)
                        ? r
                        : 0;
                },
                r8 = (e, t, a) => ''.concat(e, ':').concat(t, ':').concat(a);
            var r4 = a(49602);
            function r2(e) {
                var t, a, r, i, s, n, o;
                if (!e) return;
                let l = { entityContext: null != (t = e.data.sourceContextType) ? t : rQ.h.BASED_ON_ENTITY_BY_DEFAULT };
                if ((0, aW.K)(e)) {
                    let { uid: t, kind: n, id: o } = null != (a = e.data.meta) ? a : {},
                        u = void 0 !== o ? String(o) : void 0,
                        [d, c] = null != (r = null == u ? void 0 : u.split(':')) ? r : [];
                    return (
                        d && c
                            ? ((l.playlistId = u), (l.filterOptional = null != (i = e.data.filter) ? i : null))
                            : void 0 !== t && void 0 !== n && ((l.playlistId = ''.concat(t, ':').concat(n)), (l.filterOptional = null != (s = e.data.filter) ? s : null)),
                        l
                    );
                }
                if ((0, te.F)(e)) {
                    let { id: t } = null != (n = e.data.meta) ? n : {};
                    return (void 0 !== t && (l.albumId = String(t)), l);
                }
                if ((0, r4.T)(e)) {
                    let { id: t } = null != (o = e.data.meta) ? o : {};
                    void 0 !== t && (l.artistId = String(t));
                }
                return l;
            }
            function r6(e, t, a) {
                return t && 0 !== t.length
                    ? a
                        ? (function (e, t) {
                              let a = r2(e);
                              if (!a) {
                                  var r;
                                  return null != (r = t.waveSourceKey) ? r : 0;
                              }
                              let { entityContext: i, playlistId: s, albumId: n, artistId: o } = a;
                              if (s) {
                                  let e = r8(i, 'playlist', s),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (n) {
                                  let e = r8(i, 'album', n),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (o) {
                                  let e = r8(i, 'artist', o),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              let l = t.contextOnlyMap.get(i);
                              return null != l ? l : 0;
                          })(e, a)
                        : (function (e, t) {
                              var a, r;
                              let i = r2(e);
                              if (!i) {
                                  let e = t.find((e) => void 0 !== e.wave_source);
                                  return null != (a = null == e ? void 0 : e.key) ? a : 0;
                              }
                              let { entityContext: s, playlistId: n, albumId: o, artistId: l } = i,
                                  u = t.find((e) => {
                                      var t, a, r;
                                      return (
                                          !!e.phonoteka_source &&
                                          e.phonoteka_source.entity_context === s &&
                                          ((!!n && (null == (t = e.phonoteka_source.playlist_id) ? void 0 : t.id) === n) ||
                                              (!!o && (null == (a = e.phonoteka_source.album_id) ? void 0 : a.id) === o) ||
                                              (!!l && (null == (r = e.phonoteka_source.artist_id) ? void 0 : r.id) === l))
                                      );
                                  });
                              if (u) return u.key;
                              let d = t.find(
                                  (e) =>
                                      !!e.phonoteka_source &&
                                      e.phonoteka_source.entity_context === s &&
                                      (!n || !e.phonoteka_source.playlist_id) &&
                                      (!o || !e.phonoteka_source.album_id) &&
                                      (!l || !e.phonoteka_source.artist_id),
                              );
                              return null != (r = null == d ? void 0 : d.key) ? r : 0;
                          })(e, t)
                    : 0;
            }
            function r7(e) {
                let { playableList: t, rangeStart: a, livePlayableIndex: r, isVibeQueue: i } = e;
                return i ? Math.max(0, Math.min(r - a, t.length)) : t.length;
            }
            let r9 = [rQ.h.BASED_ON_ENTITY_BY_DEFAULT, rQ.h.ARTIST_MY_COLLECTION, rQ.h.ARTIST_FAMILIAR_FROM_WAVE];
            function ie(e) {
                return { wave_source: { source_type: e } };
            }
            function it(e) {
                return { phonoteka_source: e };
            }
            class ia {
                subscribeOnPlayerEvents() {
                    let e = this.playback.state.playerState.status.onChange((e) => {
                            switch (e) {
                                case D.MT.PLAYING:
                                case D.MT.PAUSED:
                                    this.updateYnisonState();
                            }
                        }),
                        t = this.playback.state.playerState.event.onChange((e) => {
                            switch (e) {
                                case D.Iu.SET_PROGRESS:
                                    this.ynisonStateController.currentState.player_state.status.progress_ms / 1e3 !==
                                        this.playback.state.playerState.progress.value.position && this.updateYnisonState();
                                    break;
                                case D.Iu.SET_SPEED:
                                    this.ynisonStateController.currentState.player_state.status.playback_speed !== this.playback.state.playerState.speed.value &&
                                        this.updateYnisonState();
                            }
                        }),
                        a = this.playback.state.playerState.speed.onChange(() => {
                            this.updateYnisonState();
                        }),
                        r = this.playback.state.queueState.repeat.onChange(() => {
                            this.updateYnisonState();
                        }),
                        i = this.playback.state.queueState.shuffle.onChange(() => {
                            this.updateYnisonState();
                        }),
                        s = this.playback.state.queueState.entityList.onChange(() => {
                            this.updateYnisonState({ useYnisonStatus: !0, useWaveQueue: this.variables.useWaveQueue });
                        }),
                        n = this.playback.state.queueState.order.onChange(() => {
                            this.updateYnisonState({ useYnisonStatus: !0, useWaveQueue: this.variables.useWaveQueue });
                        });
                    this.unsubscribeFromPlayerEvents = () => {
                        (e(), t(), r(), i(), a(), s(), n());
                    };
                }
                updateYnisonState(e) {
                    setTimeout(() => {
                        if (!this.playback.state.queueState.currentEntity.value) return;
                        let t = (function (e) {
                            var t, a, r, i, s, n, o, l;
                            let { playback: u, ynisonStateController: d, deviceId: c, variables: h } = e,
                                {
                                    devices: v,
                                    active_device_id_optional: y,
                                    player_state: { player_queue_inject_optional: p, status: m },
                                } = d.currentState,
                                f = h.useWaveQueue && !(0, av.S)(u.state.currentContext.value),
                                { filteredEntityList: g, firstNotPlayedVibeEntity: b } = (function (e, t) {
                                    let a = e.state.queueState.index.value,
                                        r = e.state.queueState.entityList.value,
                                        i = null,
                                        s = null;
                                    return (
                                        t.enableSendLimitedEntityListToYnison && (r = r.filter((e) => !rZ(e.entity))),
                                        (0, e6.i)(e.state.currentContext.value) &&
                                            t.enableSendLimitedEntityListToYnison &&
                                            ({ vibeHistory: r, firstNotPlayedVibeEntity: i, firstNotPlayedVibeEntityIndex: s } = eW(r, a)),
                                        { filteredEntityList: r, firstNotPlayedVibeEntity: i, firstNotPlayedVibeEntityIndex: s }
                                    );
                                })(u, h),
                                E = (function (e, t) {
                                    let a = e.state.currentContext.value,
                                        r = new Set(),
                                        i = [];
                                    for (let { entity: e, sourceContext: n } of t) {
                                        var s;
                                        let t = null != n ? n : a,
                                            o = r2(t),
                                            l = (0, e6.i)(t),
                                            u = null == o ? void 0 : o.albumId,
                                            d = null == (s = e.data) ? void 0 : s.meta,
                                            c = u && d && 'albums' in d ? d.albums : void 0,
                                            h =
                                                null == c
                                                    ? void 0
                                                    : c.find((e) => {
                                                          let { id: t } = e;
                                                          return String(t) === u;
                                                      }),
                                            { uniqueKey: v, payload: y } = (function (e, t, a) {
                                                if (!e) return { uniqueKey: 'wave_source', payload: ie(I.Fz.UNRECOGNIZED) };
                                                let { entityContext: r, playlistId: i, albumId: s, artistId: n } = e;
                                                if (i || s || n) {
                                                    let t = (function (e, t) {
                                                        let { entityContext: a, playlistId: r, albumId: i, artistId: s, filterOptional: n } = e;
                                                        if (r)
                                                            return (
                                                                (o = null != n ? n : null),
                                                                {
                                                                    uniqueKey: 'playlist_'
                                                                        .concat(a, '_')
                                                                        .concat(r, '_')
                                                                        .concat(null != o ? o : ''),
                                                                    payload: it({ entity_context: a, playlist_id: { id: r, filter_optional: o } }),
                                                                }
                                                            );
                                                        if (i) {
                                                            var o;
                                                            let e = '_'.concat(t);
                                                            return {
                                                                uniqueKey: 'album_'
                                                                    .concat(a, '_')
                                                                    .concat(i)
                                                                    .concat(t ? e : ''),
                                                                payload: it({
                                                                    entity_context: a,
                                                                    album_id: {
                                                                        id: i,
                                                                        album_type: ((e) => {
                                                                            switch (e) {
                                                                                case U._.SINGLE:
                                                                                    return I.XF.SINGLE;
                                                                                case U._.COMPILATION:
                                                                                    return I.XF.COMPILATION;
                                                                                case U._.PODCAST:
                                                                                    return I.XF.PODCAST;
                                                                                case U._.PRACTICE:
                                                                                    return I.XF.PRACTICE;
                                                                                case U._.FAIRY_TALE:
                                                                                    return I.XF.FAIRY_TALE;
                                                                                case U._.AUDIOBOOK:
                                                                                    return I.XF.AUDIOBOOK;
                                                                                case U._.VIDEO_SINGLE:
                                                                                    return I.XF.VIDEO_SINGLE;
                                                                                case U._.VIDEO_ALBUM:
                                                                                    return I.XF.VIDEO_ALBUM;
                                                                                case U._.RADIO:
                                                                                    return I.XF.RADIO;
                                                                                case U._.ASMR:
                                                                                    return I.XF.ASMR;
                                                                                case U._.NOISE:
                                                                                    return I.XF.NOISE;
                                                                                case U._.SOUNDSCAPE:
                                                                                    return I.XF.SOUNDSCAPE;
                                                                                case U._.ALBUM:
                                                                                case U._.UNKNOWN:
                                                                                default:
                                                                                    return I.XF.UNKNOWN;
                                                                            }
                                                                        })(t),
                                                                    },
                                                                }),
                                                            };
                                                        }
                                                        return s
                                                            ? { uniqueKey: 'artist_'.concat(a, '_').concat(s), payload: it({ entity_context: a, artist_id: { id: s } }) }
                                                            : null;
                                                    })(e, a);
                                                    if (t) return t;
                                                }
                                                return r9.includes(r) && t
                                                    ? { uniqueKey: 'wave_source', payload: ie(I.Fz.ONLINE_BY_DEFAULT) }
                                                    : { uniqueKey: 'context_'.concat(r), payload: it({ entity_context: r }) };
                                            })(o, l, null == h ? void 0 : h.type);
                                        r.has(v) || (r.add(v), i.push({ key: i.length, ...y }));
                                    }
                                    return i;
                                })(u, g),
                                _ = (function (e) {
                                    let { entityList: t, from: a, trackSources: r, useWaveQueue: i } = e,
                                        s = (function (e) {
                                            if (!e || 0 === e.length) return null;
                                            let t = { waveSourceKey: null, exactMatchMap: new Map(), contextOnlyMap: new Map() };
                                            for (let a of e) {
                                                if (void 0 !== a.wave_source && null === t.waveSourceKey) {
                                                    t.waveSourceKey = a.key;
                                                    continue;
                                                }
                                                if (a.phonoteka_source) {
                                                    let { entity_context: e, playlist_id: r, album_id: i, artist_id: s } = a.phonoteka_source;
                                                    if (r) {
                                                        let i = r8(e, 'playlist', r.id);
                                                        t.exactMatchMap.has(i) || t.exactMatchMap.set(i, a.key);
                                                    } else if (i) {
                                                        let r = r8(e, 'album', i.id);
                                                        t.exactMatchMap.has(r) || t.exactMatchMap.set(r, a.key);
                                                    } else if (s) {
                                                        let r = r8(e, 'artist', s.id);
                                                        t.exactMatchMap.has(r) || t.exactMatchMap.set(r, a.key);
                                                    } else t.contextOnlyMap.has(e) || t.contextOnlyMap.set(e, a.key);
                                                }
                                            }
                                            return t;
                                        })(r);
                                    return t.map((e) =>
                                        ((e) => {
                                            var t, a, r, i, s, n, o, l, u, d, c, h, v;
                                            let { entityPair: y, from: p = '', trackSources: m, trackSourceIndex: f, useWaveQueue: g = !1 } = e,
                                                { entity: b, sourceContext: E } = y;
                                            switch (b.data.type) {
                                                case O.R.Music:
                                                    return {
                                                        album_id_optional:
                                                            'number' == typeof (null == (a = b.data.meta.albums) || null == (t = a[0]) ? void 0 : t.id)
                                                                ? String(null == (r = b.data.meta.albums) ? void 0 : r[0].id)
                                                                : null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: I.si.TRACK,
                                                        title: null != (i = b.data.meta.title) ? i : '',
                                                        cover_url_optional: null != (s = b.data.meta.coverUri) ? s : null,
                                                        ...(g && {
                                                            track_info: { batch_id_optional: null != (n = b.data.batchId) ? n : null, track_source_key: r6(E, m, f) },
                                                        }),
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                case O.R.Generative:
                                                    return {
                                                        album_id_optional: null,
                                                        from: p,
                                                        playable_id: '',
                                                        playable_type: I.si.INFINITE,
                                                        title: null != (o = b.data.meta.title) ? o : '',
                                                        cover_url_optional: null,
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                case O.R.VibeTrack:
                                                    return {
                                                        album_id_optional:
                                                            'number' == typeof (null == (u = b.data.meta.albums) || null == (l = u[0]) ? void 0 : l.id)
                                                                ? String(null == (d = b.data.meta.albums) ? void 0 : d[0].id)
                                                                : null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: I.si.TRACK,
                                                        title: null != (c = b.data.meta.title) ? c : '',
                                                        cover_url_optional: null != (h = b.data.meta.coverUri) ? h : null,
                                                        track_info: { batch_id_optional: null != (v = b.data.batchId) ? v : null, track_source_key: r6(E, m, f) },
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                default:
                                                    return {
                                                        album_id_optional: null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: I.si.TRACK,
                                                        title: '',
                                                        cover_url_optional: null,
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                            }
                                        })({ entityPair: e, from: a, trackSources: r, trackSourceIndex: s, useWaveQueue: i }),
                                    );
                                })({ entityList: g, from: null == (t = u.state.currentContext.value) ? void 0 : t.from, trackSources: E, useWaveQueue: f }),
                                {
                                    playableIndices: S,
                                    currentPlayableIndex: A,
                                    playableList: P,
                                    livePlayableIndex: k,
                                } = (function (e) {
                                    let { playableList: t, currentPlayableIndex: a, playback: r, newIndexOrderMap: i, variables: s } = e,
                                        n = r.state.queueState.order.value,
                                        o = (0, e6.i)(r.state.currentContext.value),
                                        { livePlayableIndex: l } = r.state.queueState;
                                    if ((s.enableSendLimitedEntityListToYnison && (n = n.filter((e) => i.has(e)).map((e) => i.get(e))), t.length <= 200))
                                        return {
                                            playableList: t,
                                            currentPlayableIndex: a,
                                            playableIndices: n,
                                            livePlayableIndex: r7({ playableList: t, rangeStart: 0, livePlayableIndex: l.value, isVibeQueue: o }),
                                        };
                                    if (r.state.queueState.shuffle.value) {
                                        let e = n.indexOf(a),
                                            r = n.slice(e, 200),
                                            i = [...r].sort((e, t) => e - t).map((e) => t[e]),
                                            s = new Map(),
                                            o = r.map((e) => {
                                                var a;
                                                let r = t[e].playable_id,
                                                    n = null != (a = s.get(r)) ? a : -1,
                                                    o = i.findIndex((e, t) => t > n && e.playable_id === r);
                                                return (s.set(r, o), o);
                                            }),
                                            l = i.findIndex((e) => e.playable_id === t[a].playable_id);
                                        return { playableList: i, currentPlayableIndex: l, playableIndices: o, livePlayableIndex: i.length };
                                    }
                                    let u = t[a].playable_id,
                                        d = Math.max(0, a - 100);
                                    d + 200 > t.length && (d = t.length - 200);
                                    let c = t.slice(d, d + 200),
                                        h = c.findIndex((e) => e.playable_id === u);
                                    return {
                                        playableList: c,
                                        currentPlayableIndex: h,
                                        livePlayableIndex: r7({ playableList: c, rangeStart: d, livePlayableIndex: l.value, isVibeQueue: o }),
                                        playableIndices: n,
                                    };
                                })({
                                    playableList: _,
                                    currentPlayableIndex: (function (e, t) {
                                        let {
                                                order: { value: a },
                                                index: { value: r },
                                                entityList: { value: i },
                                            } = e.state.queueState,
                                            s = a[r];
                                        if ('number' != typeof s) return -1;
                                        let n = i[s];
                                        return t.findIndex((e) => {
                                            let { entity: t } = e;
                                            return t.data.meta.id === (null == n ? void 0 : n.entity.data.meta.id);
                                        });
                                    })(u, g),
                                    newIndexOrderMap: (function (e, t) {
                                        let a = new Map(),
                                            r = 0;
                                        for (let i = 0; i < e.length; i++) {
                                            let s = e[i];
                                            s && !t(s.entity) && (a.set(i, r), r++);
                                        }
                                        return a;
                                    })(u.state.queueState.entityList.value, rZ),
                                    playback: u,
                                    variables: h,
                                }),
                                C = (function (e) {
                                    let { playback: t, playableList: a, firstNotPlayedVibeEntity: r } = e;
                                    if (!(0, e6.i)(t.state.currentContext.value) || !r) return [];
                                    let i = a.findLast((e) => String(r.entity.data.meta.id) === e.playable_id);
                                    return i ? [i] : [];
                                })({ playback: u, playableList: P, firstNotPlayedVibeEntity: b }),
                                T = rG(u, m.paused),
                                R = {
                                    duration_ms: r3(u),
                                    progress_ms: ((e) => {
                                        var t;
                                        let a = 1e3 * Math.floor(e.state.playerState.progress.value.position),
                                            r = r3(e);
                                        return (null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.context.data.type) === es.K.Generative
                                            ? 0
                                            : a < r
                                              ? a
                                              : 0;
                                    })(u),
                                    paused: T,
                                    playback_speed: u.state.playerState.speed.value,
                                    version: (0, I.fD)(c),
                                },
                                x = ((e) => {
                                    var t, a;
                                    let r = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.context;
                                    return (0, e6.i)(r) && (null == (a = r.data.meta.session) ? void 0 : a.radioSessionId)
                                        ? { session_id: r.data.meta.session.radioSessionId, seeds: r.data.seeds }
                                        : null;
                                })(u);
                            return {
                                active_device_id_optional: y,
                                devices: v,
                                player_state: {
                                    player_queue_inject_optional: p,
                                    status: h.useYnisonStatus ? m : R,
                                    player_queue: {
                                        entity_id: r0(u),
                                        entity_type: r1(null == (a = u.state.currentContext.value) ? void 0 : a.data.type),
                                        current_playable_index: A,
                                        playable_list: P,
                                        shuffle_optional: u.state.queueState.shuffle.value ? { playable_indices: S } : null,
                                        options: {
                                            repeat_mode: ((e) => {
                                                switch (e) {
                                                    case D.pM.NONE:
                                                        return I.Ye.NONE;
                                                    case D.pM.ONE:
                                                        return I.Ye.ONE;
                                                    case D.pM.CONTEXT:
                                                        return I.Ye.ALL;
                                                    default:
                                                        return I.Ye.NONE;
                                                }
                                            })(u.state.queueState.repeat.value),
                                        },
                                        entity_context: I.az.BASED_ON_ENTITY_BY_DEFAULT,
                                        from_optional: null != (i = null == (r = u.state.currentContext.value) ? void 0 : r.from) ? i : null,
                                        initial_entity_optional: (0, av.S)(null == (s = u.state.queueState.currentEntity.value) ? void 0 : s.context)
                                            ? { entity_id: r0(u), entity_type: r1(null == (n = u.state.currentContext.value) ? void 0 : n.data.type) }
                                            : null,
                                        adding_options_optional:
                                            (0, e6.i)(null == (o = u.state.queueState.currentEntity.value) ? void 0 : o.context) &&
                                            (null == (l = u.state.queueState.currentEntity.value) ? void 0 : l.context.data.meta.session)
                                                ? { radio_options: { session_id: u.state.queueState.currentEntity.value.context.data.meta.session.radioSessionId } }
                                                : null,
                                        queue: f
                                            ? {
                                                  wave_queue: {
                                                      recommended_playable_list: C,
                                                      live_playable_index: k,
                                                      entity_options: { track_sources: E, wave_entity_optional: x },
                                                      navigation_id_optional: null,
                                                      playback_action_id_optional: null,
                                                  },
                                              }
                                            : null,
                                        version: (0, I.fD)(c),
                                    },
                                },
                            };
                        })({
                            playback: this.playback,
                            ynisonStateController: this.ynisonStateController,
                            deviceId: this.deviceConfig.info.device_id,
                            variables: { ...this.variables, ...e },
                        });
                        this.ynisonStateController.updateState({ newState: t, skipVersionCompare: !0, trigger: 'YnisonPlugin' });
                    }, 0);
                }
                destroy() {
                    var e;
                    null == (e = this.unsubscribeFromPlayerEvents) || e.call(this);
                }
                constructor({ playback: e, ynisonStateController: t, deviceConfig: a, variables: r }) {
                    ((0, x._)(this, 'unsubscribeFromPlayerEvents', void 0),
                        (0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'ynisonStateController', void 0),
                        (0, x._)(this, 'deviceConfig', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (this.playback = e),
                        (this.ynisonStateController = t),
                        (this.deviceConfig = a),
                        (this.variables = r),
                        this.subscribeOnPlayerEvents(),
                        this.updateYnisonState());
                }
            }
            class ir {
                apply(e) {
                    let { playback: t, hooks: a } = e,
                        r = new rJ({
                            deviceId: this.deviceConfig.info.device_id,
                            playback: t,
                            onQueueDiagnosticEvent: this.onQueueDiagnosticEvent,
                            factory: this.factory,
                            ynisonStateController: this.ynisonStateController,
                            variables: this.variables,
                            fallbackTypesQueueToVibe: this.fallbackTypesQueueToVibe,
                        }),
                        i = new ia({ playback: t, ynisonStateController: this.ynisonStateController, deviceConfig: this.deviceConfig, variables: this.variables });
                    (a.beforeEntityChange.tapPromise('YnisonPlugin', () => {
                        let {
                            currentEntity: { value: e },
                        } = t.state.queueState;
                        return (e && (e.positionSec = void 0), Promise.resolve());
                    }),
                        a.beforeDestroy.tapPromise('YnisonPlugin', () => (r.destroy(), i.destroy(), Promise.resolve())));
                }
                constructor({ factory: e, deviceConfig: t, ynisonStateController: a, variables: r, fallbackTypesQueueToVibe: i, onQueueDiagnosticEvent: s }) {
                    ((0, x._)(this, 'onQueueDiagnosticEvent', void 0),
                        (0, x._)(this, 'factory', void 0),
                        (0, x._)(this, 'deviceConfig', void 0),
                        (0, x._)(this, 'ynisonStateController', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'fallbackTypesQueueToVibe', void 0),
                        (this.factory = e),
                        (this.onQueueDiagnosticEvent = s),
                        (this.deviceConfig = t),
                        (this.ynisonStateController = a),
                        (this.variables = r),
                        (this.fallbackTypesQueueToVibe = null != i ? i : []));
                }
            }
            var ii = a(53793);
            function is() {
                return { action_timestamp_ms: Date.now(), revision: (0, rA.A)() };
            }
            function io(e) {
                var t, a, r, i, s, n, o;
                if (!e) return;
                let l = { entityContext: null != (t = e.data.sourceContextType) ? t : rQ.h.BASED_ON_ENTITY_BY_DEFAULT };
                if ((0, aW.K)(e)) {
                    let { uid: t, kind: n, id: o } = null != (a = e.data.meta) ? a : {},
                        u = void 0 !== o ? String(o) : void 0,
                        [d, c] = null != (r = null == u ? void 0 : u.split(':')) ? r : [];
                    return (
                        d && c
                            ? ((l.playlistId = u), (l.filterOptional = null != (i = e.data.filter) ? i : null))
                            : void 0 !== t && void 0 !== n && ((l.playlistId = ''.concat(t, ':').concat(n)), (l.filterOptional = null != (s = e.data.filter) ? s : null)),
                        l
                    );
                }
                if ((0, te.F)(e)) {
                    let { id: t } = null != (n = e.data.meta) ? n : {};
                    return (void 0 !== t && (l.albumId = String(t)), l);
                }
                if ((0, r4.T)(e)) {
                    let { id: t } = null != (o = e.data.meta) ? o : {};
                    void 0 !== t && (l.artistId = String(t));
                }
                return l;
            }
            let il = [rQ.h.BASED_ON_ENTITY_BY_DEFAULT, rQ.h.ARTIST_MY_COLLECTION, rQ.h.ARTIST_FAMILIAR_FROM_WAVE];
            function iu(e, t) {
                return { wave_source: { source_type: e, seeds: t } };
            }
            function id(e) {
                return { phonoteka_source: e };
            }
            let ic = (e, t, a) => ''.concat(e, ':').concat(t, ':').concat(a);
            function ih(e, t, a) {
                return t && 0 !== t.length
                    ? a
                        ? (function (e, t) {
                              let a = io(e);
                              if (!a) {
                                  var r;
                                  return null != (r = t.waveSourceKey) ? r : 0;
                              }
                              let { entityContext: i, playlistId: s, albumId: n, artistId: o } = a,
                                  l = ii.qK[i];
                              if (s) {
                                  let e = ic(l, 'playlist', s),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (n) {
                                  let e = ic(l, 'album', n),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (o) {
                                  let e = ic(l, 'artist', o),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              let u = t.contextOnlyMap.get(l);
                              return null != u ? u : 0;
                          })(e, a)
                        : (function (e, t) {
                              var a, r;
                              let i = io(e);
                              if (!i) {
                                  let e = t.find((e) => {
                                      var t;
                                      return (null == (t = e.track_source) ? void 0 : t.wave_source) !== void 0;
                                  });
                                  return null != (a = null == e ? void 0 : e.key) ? a : 0;
                              }
                              let { entityContext: s, playlistId: n, albumId: o, artistId: l } = i,
                                  u = ii.qK[s],
                                  d = t.find((e) => {
                                      var t, a, r, i;
                                      return (
                                          !!(null == (t = e.track_source) ? void 0 : t.phonoteka_source) &&
                                          e.track_source.phonoteka_source.entity_context === u &&
                                          ((!!n && (null == (a = e.track_source.phonoteka_source.playlist) ? void 0 : a.id) === n) ||
                                              (!!o && (null == (r = e.track_source.phonoteka_source.album) ? void 0 : r.id) === o) ||
                                              (!!l && (null == (i = e.track_source.phonoteka_source.artist) ? void 0 : i.id) === l))
                                      );
                                  });
                              if (d) return d.key;
                              let c = t.find((e) => {
                                  var t;
                                  return (
                                      !!(null == (t = e.track_source) ? void 0 : t.phonoteka_source) &&
                                      e.track_source.phonoteka_source.entity_context === u &&
                                      (!n || !e.track_source.phonoteka_source.playlist) &&
                                      (!o || !e.track_source.phonoteka_source.album) &&
                                      (!l || !e.track_source.phonoteka_source.artist)
                                  );
                              });
                              return null != (r = null == c ? void 0 : c.key) ? r : 0;
                          })(e, t)
                    : 0;
            }
            function iv(e, t, a) {
                let r = Math.max(0, Math.min(t, e - 1));
                return Math.min(Math.max(0, e - a), Math.max(0, r - Math.floor(a / 2)));
            }
            function iy(e) {
                let { playableList: t, rangeStart: a, livePlayableIndex: r, isVibeQueue: i } = e;
                return i ? Math.max(0, Math.min(r - a, t.length)) : t.length;
            }
            function ip(e) {
                let t = e.state.currentContext.value,
                    a = [es.K.Album, es.K.Artist, es.K.Playlist, es.K.Search, es.K.Various, es.K.Vibe];
                if (void 0 !== t && a.includes(t.data.type)) {
                    let { queue: t, playableIndices: a } = (function (e) {
                        let { filteredEntityList: t, firstNotPlayedVibeEntity: a } = (function (e) {
                                let t = e.state.queueState.entityList.value,
                                    a = null,
                                    r = null;
                                if (((t = t.filter((e) => !rZ(e.entity))), (0, e6.i)(e.state.currentContext.value))) {
                                    let i = e.state.queueState.currentEntity.value,
                                        s = i ? t.indexOf(i) : -1;
                                    ({ vibeHistory: t, firstNotPlayedVibeEntity: a, firstNotPlayedVibeEntityIndex: r } = eW(t, s));
                                }
                                return { filteredEntityList: t, firstNotPlayedVibeEntity: a, firstNotPlayedVibeEntityIndex: r };
                            })(e),
                            r = (function (e, t) {
                                let a = e.state.currentContext.value,
                                    r = new Set(),
                                    i = [];
                                for (let { entity: e, sourceContext: n } of t) {
                                    var s;
                                    let t = null != n ? n : a,
                                        o = io(t),
                                        l = null == o ? void 0 : o.albumId,
                                        u = null == (s = e.data) ? void 0 : s.meta,
                                        d = l && u && 'albums' in u ? u.albums : void 0,
                                        c =
                                            null == d
                                                ? void 0
                                                : d.find((e) => {
                                                      let { id: t } = e;
                                                      return String(t) === l;
                                                  }),
                                        { uniqueKey: h, payload: v } = (function (e, t, a) {
                                            var r, i;
                                            let s = (0, e6.i)(t),
                                                n = s && null != (i = null == (r = t.data.meta.session) ? void 0 : r.wave.seeds) ? i : [];
                                            if (!e) return { uniqueKey: 'wave_source', payload: iu(ii.A.UNRECOGNIZED, n) };
                                            let { entityContext: o, playlistId: l, albumId: u, artistId: d } = e;
                                            if (l || u || d) {
                                                let t = (function (e, t) {
                                                    let { entityContext: a, playlistId: r, albumId: i, artistId: s, filterOptional: n } = e;
                                                    if (r)
                                                        return (
                                                            (o = null != n ? n : null),
                                                            {
                                                                uniqueKey: 'playlist_'
                                                                    .concat(a, '_')
                                                                    .concat(r, '_')
                                                                    .concat(null != o ? o : ''),
                                                                payload: id({ entity_context: ii.qK[a], playlist: { id: r, filter: o } }),
                                                            }
                                                        );
                                                    if (i) {
                                                        var o;
                                                        let e = '_'.concat(t);
                                                        return {
                                                            uniqueKey: 'album_'
                                                                .concat(a, '_')
                                                                .concat(i)
                                                                .concat(t ? e : ''),
                                                            payload: id({
                                                                entity_context: ii.qK[a],
                                                                album: {
                                                                    id: i,
                                                                    type: ((e) => {
                                                                        switch (e) {
                                                                            case U._.SINGLE:
                                                                                return ii.o$.ALBUM_TYPE_SINGLE;
                                                                            case U._.COMPILATION:
                                                                                return ii.o$.ALBUM_TYPE_COMPILATION;
                                                                            case U._.PODCAST:
                                                                                return ii.o$.ALBUM_TYPE_PODCAST;
                                                                            case U._.FAIRY_TALE:
                                                                                return ii.o$.ALBUM_TYPE_FAIRY_TALE;
                                                                            case U._.AUDIOBOOK:
                                                                                return ii.o$.ALBUM_TYPE_AUDIOBOOK;
                                                                            case U._.VIDEO_SINGLE:
                                                                                return ii.o$.ALBUM_TYPE_VIDEO_SINGLE;
                                                                            case U._.VIDEO_ALBUM:
                                                                                return ii.o$.ALBUM_TYPE_VIDEO_ALBUM;
                                                                            case U._.RADIO:
                                                                                return ii.o$.ALBUM_TYPE_RADIO;
                                                                            case U._.ASMR:
                                                                                return ii.o$.ALBUM_TYPE_ASMR;
                                                                            case U._.NOISE:
                                                                                return ii.o$.ALBUM_TYPE_NOISE;
                                                                            case U._.ALBUM:
                                                                            case U._.UNKNOWN:
                                                                            default:
                                                                                return ii.o$.ALBUM_TYPE_UNKNOWN;
                                                                        }
                                                                    })(t),
                                                                },
                                                            }),
                                                        };
                                                    }
                                                    return s
                                                        ? { uniqueKey: 'artist_'.concat(a, '_').concat(s), payload: id({ entity_context: ii.qK[a], artist: { id: s } }) }
                                                        : null;
                                                })(e, a);
                                                if (t) return t;
                                            }
                                            return il.includes(o) && s
                                                ? { uniqueKey: 'wave_source', payload: iu(ii.A.ONLINE_BY_DEFAULT, n) }
                                                : { uniqueKey: 'context_'.concat(o), payload: id({ entity_context: ii.qK[o] }) };
                                        })(o, t, null == c ? void 0 : c.type);
                                    r.has(h) || (r.add(h), i.push({ key: i.length, track_source: { ...v, analytics_context: { from: 'mock-from' } } }));
                                }
                                return i;
                            })(e, t),
                            i = (function (e) {
                                let { entityList: t, trackSources: a } = e,
                                    r = (function (e) {
                                        if (!e || 0 === e.length) return null;
                                        let t = { waveSourceKey: null, exactMatchMap: new Map(), contextOnlyMap: new Map() };
                                        for (let i of e) {
                                            var a, r;
                                            if ((null == (a = i.track_source) ? void 0 : a.wave_source) !== void 0 && null === t.waveSourceKey) {
                                                t.waveSourceKey = i.key;
                                                continue;
                                            }
                                            if (null == (r = i.track_source) ? void 0 : r.phonoteka_source) {
                                                let { entity_context: e, playlist: a, album: r, artist: s } = i.track_source.phonoteka_source;
                                                if (a) {
                                                    let r = ic(e, 'playlist', a.id);
                                                    t.exactMatchMap.has(r) || t.exactMatchMap.set(r, i.key);
                                                } else if (r) {
                                                    let a = ic(e, 'album', r.id);
                                                    t.exactMatchMap.has(a) || t.exactMatchMap.set(a, i.key);
                                                } else if (s) {
                                                    let a = ic(e, 'artist', s.id);
                                                    t.exactMatchMap.has(a) || t.exactMatchMap.set(a, i.key);
                                                } else t.contextOnlyMap.has(e) || t.contextOnlyMap.set(e, i.key);
                                            }
                                        }
                                        return t;
                                    })(a);
                                return t.map((e) =>
                                    ((e) => {
                                        let { entityPair: t, trackSources: a, trackSourceIndex: r } = e,
                                            { entity: i, sourceContext: s } = t;
                                        switch (i.data.type) {
                                            case O.R.Music:
                                            case O.R.VibeTrack:
                                                var n, o, l, u;
                                                return {
                                                    track: {
                                                        id: String(i.data.meta.id),
                                                        album_id:
                                                            'number' == typeof (null == (o = i.data.meta.albums) || null == (n = o[0]) ? void 0 : n.id)
                                                                ? String(null == (l = i.data.meta.albums) ? void 0 : l[0].id)
                                                                : null,
                                                    },
                                                    batch_id: null != (u = i.data.batchId) ? u : null,
                                                    track_source_key: ih(s, a, r),
                                                };
                                            case O.R.Generative:
                                                return { track: null, track_source_key: ih(s, a, r) };
                                            default:
                                                return { track: { id: String(i.data.meta.id), album_id: null }, track_source_key: ih(s, a, r) };
                                        }
                                    })({ entityPair: e, trackSources: a, trackSourceIndex: r }),
                                );
                            })({ entityList: t, trackSources: r }),
                            {
                                currentPlayableIndex: s,
                                playableList: n,
                                livePlayableIndex: o,
                                playableIndices: l,
                            } = (function (e) {
                                let { playableList: t, currentPlayableIndex: a, playback: r, newIndexOrderMap: i } = e,
                                    s = r.state.queueState.order.value,
                                    n = (0, e6.i)(r.state.currentContext.value),
                                    { livePlayableIndex: o, shuffle: l } = r.state.queueState,
                                    u = s.filter((e) => i.has(e)).map((e) => i.get(e)),
                                    d =
                                        l.value &&
                                        (function (e, t) {
                                            if (e.length !== t) return !1;
                                            let a = new Set();
                                            for (let r of e) {
                                                if (!Number.isInteger(r) || r < 0 || r >= t || a.has(r)) return !1;
                                                a.add(r);
                                            }
                                            return !0;
                                        })(u, t.length);
                                if (t.length <= 200)
                                    return {
                                        playableList: t,
                                        currentPlayableIndex: a,
                                        playableIndices: l.value && !d ? [] : u,
                                        livePlayableIndex: iy({ playableList: t, rangeStart: 0, livePlayableIndex: o.value, isVibeQueue: n }),
                                    };
                                if (d) {
                                    var c;
                                    let e = u.indexOf(a),
                                        r = iv(u.length, e, 200),
                                        i = u.slice(r, r + 200),
                                        s = [...i].sort((e, t) => e - t),
                                        n = s.map((e) => t[e]),
                                        o = new Map(s.map((e, t) => [e, t])),
                                        l = i.map((e) => o.get(e));
                                    return { playableList: n, currentPlayableIndex: null != (c = o.get(a)) ? c : -1, playableIndices: l, livePlayableIndex: n.length };
                                }
                                let h = iv(t.length, a, 200),
                                    v = t.slice(h, h + 200),
                                    y = a >= h && a < h + v.length ? a - h : -1;
                                return {
                                    playableList: v,
                                    currentPlayableIndex: y,
                                    livePlayableIndex: iy({ playableList: v, rangeStart: h, livePlayableIndex: o.value, isVibeQueue: n }),
                                    playableIndices: l.value ? [] : u,
                                };
                            })({
                                playableList: i,
                                currentPlayableIndex: (function (e, t) {
                                    let {
                                            order: { value: a },
                                            index: { value: r },
                                            entityList: { value: i },
                                        } = e.state.queueState,
                                        s = a[r];
                                    if ('number' != typeof s) return -1;
                                    let n = i[s];
                                    return t.findIndex((e) => {
                                        let { entity: t } = e;
                                        return t.data.meta.id === (null == n ? void 0 : n.entity.data.meta.id);
                                    });
                                })(e, t),
                                newIndexOrderMap: (function (e, t) {
                                    let a = new Map(),
                                        r = 0;
                                    for (let i = 0; i < e.length; i++) {
                                        let s = e[i];
                                        s && !t(s.entity) && (a.set(i, r), r++);
                                    }
                                    return a;
                                })(e.state.queueState.entityList.value, rZ),
                                playback: e,
                            }),
                            u = ((e) => {
                                var t, a;
                                let { playback: r, playableList: i, firstNotPlayedVibeEntity: s } = e,
                                    n = null == (t = r.state.queueState.currentEntity.value) ? void 0 : t.context;
                                return (0, e6.i)(n) && (null == (a = n.data.meta.session) ? void 0 : a.radioSessionId)
                                    ? {
                                          session_id: n.data.meta.session.radioSessionId,
                                          seeds: n.data.meta.session.wave.seeds,
                                          next_recommended_playable: (function (e) {
                                              let { playback: t, playableList: a, firstNotPlayedVibeEntity: r } = e;
                                              if (!(0, e6.i)(t.state.currentContext.value) || !r) return null;
                                              let i = a.findLast((e) => {
                                                  var t;
                                                  return String(r.entity.data.meta.id) === (null == (t = e.track) ? void 0 : t.id);
                                              });
                                              return i || null;
                                          })({ playback: r, playableList: i, firstNotPlayedVibeEntity: s }),
                                      }
                                    : null;
                            })({ playback: e, playableList: n, firstNotPlayedVibeEntity: a }),
                            d = n.filter((e) => e !== (null == u ? void 0 : u.next_recommended_playable));
                        return {
                            queue: {
                                current_playable_index: s,
                                live_playable_index: u ? Math.min(o, d.length - 1) : d.length,
                                playable_list: d,
                                wave_entity: u,
                                track_sources: r,
                            },
                            playableIndices: l,
                        };
                    })(e);
                    return { queue: { wave_queue: t, analytics_context: { from: 'mock-from' } }, playableIndices: a };
                }
                return (0, av.S)(t)
                    ? {
                          queue: {
                              generative_queue: (function (e) {
                                  var t, a;
                                  let r = (function (e) {
                                      var t, a;
                                      let r = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity,
                                          i = at(r) ? (null == (a = r.data.meta.stream) ? void 0 : a.id) : void 0;
                                      return { id: String(null != i ? i : ''), analytics_context: { from: 'mock-from' } };
                                  })(e);
                                  return {
                                      id: (null == (t = e.state.currentContext.value) ? void 0 : t.data.meta.id)
                                          ? String(null == (a = e.state.currentContext.value) ? void 0 : a.data.meta.id)
                                          : '',
                                      playable: r,
                                  };
                              })(e),
                              analytics_context: { from: 'mock-from' },
                          },
                      }
                    : { queue: { empty_queue: {}, analytics_context: { from: 'mock-from' } } };
            }
            let im = (e) => {
                var t, a, r;
                return r5(null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta) &&
                    null != (r = null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity.data.meta.durationMs)
                    ? r
                    : 0;
            };
            function ig(e) {
                return {
                    progress_ms: ((e) => {
                        var t;
                        let a = 1e3 * Math.floor(e.state.playerState.progress.value.position),
                            r = im(e);
                        return (null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.context.data.type) === es.K.Generative ? 0 : a < r ? a : 0;
                    })(e),
                    duration_ms: im(e),
                    paused: (function (e) {
                        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                        switch (e.state.playerState.status.value) {
                            case D.MT.PLAYING:
                                return !1;
                            case D.MT.PAUSED:
                            case D.MT.STOPPED:
                            case D.MT.IDLE:
                                return !0;
                            default:
                                return t;
                        }
                    })(e),
                    playback_speed: e.state.playerState.speed.value,
                };
            }
            function ib(e, t) {
                return {
                    repeat_mode: (function (e) {
                        switch (e) {
                            case D.pM.NONE:
                                return ii.pM.REPEAT_MODE_NONE_BY_DEFAULT;
                            case D.pM.ONE:
                                return ii.pM.REPEAT_MODE_ONE;
                            case D.pM.CONTEXT:
                                return ii.pM.REPEAT_MODE_ALL;
                            default:
                                return ii.pM.REPEAT_MODE_NONE_BY_DEFAULT;
                        }
                    })(e.state.queueState.repeat.value),
                    shuffle: e.state.queueState.shuffle.value && (null == t ? void 0 : t.length) ? { playable_indices: t } : null,
                };
            }
            function iE(e) {
                let { queue: t, playableIndices: a } = ip(e);
                return { update_state: { queue: t, playing_status: ig(e), options: ib(e, a), fallback_meta: { title: '', cover_url: '' } }, version: is() };
            }
            class i_ {
                subsribeYnisonControllerEvents() {
                    this.ynisonController.emitter.on(ii.y1.SEND_CONNECT_COMMAND, this.sendConnectCommandHandler);
                }
                unSubsribeYnisonControllerEvents() {
                    this.ynisonController.emitter.off(ii.y1.SEND_CONNECT_COMMAND, this.sendConnectCommandHandler);
                }
                sendConnectCommandHandler() {
                    let e = {
                        device_snapshot: {
                            info: this.deviceConfig.info,
                            capabilities: { can_be_player: !0, can_be_remote_controller: !1, can_be_volume_controlled: !0 },
                            volume_info: { volume: 0 },
                            connection_type: ii.Xt.SPECTATOR,
                            is_currently_active: !1,
                        },
                        player_state_snapshot: {
                            state: {
                                playing_status: { duration_ms: 0, paused: !0, playback_speed: 1, progress_ms: 0 },
                                queue: { empty_queue: {}, analytics_context: { from: 'mock-from', navigation_id: null, playback_action_id: null } },
                                options: { repeat_mode: ii.pM.REPEAT_MODE_NONE_BY_DEFAULT, shuffle: null },
                                fallback_meta: null,
                            },
                            version: { action_timestamp_ms: 0, revision: (0, rA.A)() },
                        },
                    };
                    this.ynisonController.sendConnectCommand({ data: e });
                }
                subscribeOnPlayerEvents() {
                    this.hooks.afterMediaStartPlaying.tap('PlaybackToYnisonController', () => {
                        let e = iE(this.playback);
                        this.ynisonController.sendPlayerStateCommand({ data: e });
                    });
                    let e = () => {
                            let e = { update_playing_status: ig(this.playback), version: is() };
                            this.ynisonController.sendPlayerStateCommand({ data: e });
                        },
                        t = this.playback.state.playerState.speed.onChange(e, { skipFirstChange: !0 }),
                        a = this.playback.state.playerState.event.onChange(
                            (t) => {
                                switch (t) {
                                    case D.Iu.SET_PROGRESS:
                                    case D.Iu.PAUSED:
                                    case D.Iu.RESUMED:
                                        e();
                                }
                            },
                            { skipFirstChange: !0 },
                        ),
                        r = this.playback.state.queueState.entityList.onChange(
                            () => {
                                let e = iE(this.playback);
                                this.ynisonController.sendPlayerStateCommand({ data: e });
                            },
                            { skipFirstChange: !0 },
                        ),
                        i = this.playback.state.queueState.repeat.onChange(
                            () => {
                                let e = (function (e) {
                                    let { playableIndices: t } = ip(e);
                                    return { update_options: ib(e, t), version: is() };
                                })(this.playback);
                                this.ynisonController.sendPlayerStateCommand({ data: e });
                            },
                            { skipFirstChange: !0 },
                        ),
                        s = this.playback.state.queueState.shuffle.onChange(
                            () => {
                                let e = iE(this.playback);
                                this.ynisonController.sendPlayerStateCommand({ data: e });
                            },
                            { skipFirstChange: !0 },
                        );
                    this.unsubs = [r, a, t, i, s];
                }
                destroy() {
                    (this.unSubsribeYnisonControllerEvents(), this.unsubs.forEach((e) => e()), (this.unsubs = []));
                }
                constructor({ playback: e, deviceConfig: t, ynisonController: a, hooks: r }) {
                    ((0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'deviceConfig', void 0),
                        (0, x._)(this, 'ynisonController', void 0),
                        (0, x._)(this, 'unsubs', []),
                        (0, x._)(this, 'hooks', void 0),
                        (this.playback = e),
                        (this.deviceConfig = t),
                        (this.ynisonController = a),
                        (this.hooks = r),
                        (this.sendConnectCommandHandler = this.sendConnectCommandHandler.bind(this)),
                        this.subsribeYnisonControllerEvents(),
                        this.subscribeOnPlayerEvents());
                }
            }
            class iS extends $.t {
                constructor(e, { code: t = 'E_YNISON', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'YnisonException'), Object.setPrototypeOf(this, iS.prototype));
                }
            }
            let iA = (e, t) => new iS('[YnisonException] '.concat(e), { cause: (0, ei.y0)(t) });
            class iP {
                enqueue(e) {
                    return this.destroyed
                        ? Promise.resolve()
                        : ((this.pending = { value: e }), this.activeRun || (this.activeRun = Promise.resolve().then(() => this.drain())), this.activeRun);
                }
                destroy() {
                    ((this.destroyed = !0), (this.pending = null));
                }
                async drain() {
                    try {
                        for (; !this.destroyed && null !== this.pending;) {
                            let { value: e } = this.pending;
                            ((this.pending = null), await this.run(e, () => !this.destroyed && null === this.pending));
                        }
                    } finally {
                        ((this.activeRun = null), (this.pending = null));
                    }
                }
                constructor(e) {
                    ((0, x._)(this, 'run', void 0), (0, x._)(this, 'pending', null), (0, x._)(this, 'activeRun', null), (0, x._)(this, 'destroyed', !1), (this.run = e));
                }
            }
            let ik = (e, t) => {
                    if (!e) return null;
                    let a = { ...e };
                    return (a.type === es.K.Vibe && (a.allowExplicit = t.queueState.filterParams.value.allowExplicit), a);
                },
                iI = (e, t) => ({ ...e, filterParams: t.queueState.filterParams.value }),
                iC = (e, t) => {
                    var a, r, i, s, n;
                    return (
                        (null == (a = e.analytics_context) ? void 0 : a.from) ||
                        (null == t || null == (r = t.analytics_context) ? void 0 : r.from) ||
                        (null == (n = e.generative_queue) || null == (s = n.playable) || null == (i = s.analytics_context) ? void 0 : i.from) ||
                        'embedded-radio'
                    );
                },
                iT = 'user:onyourwave',
                iR = (e) => !isNaN(Number(e)) && Number(e) > 0,
                ix = (e, t) => ({ type: es.K.Album, from: t, meta: { id: Number(e.id) } }),
                iD = (e, t) => ({ type: es.K.Artist, from: t, meta: { id: Number(e.id) } }),
                iw = (e, t) => {
                    var a, r;
                    return {
                        type: es.K.Various,
                        from: t,
                        meta: { id: null != (r = null == (a = e.playable_list[e.current_playable_index]) ? void 0 : a.track.id) ? r : '' },
                    };
                },
                iO = (e) => {
                    let { track: t } = e;
                    return t.album_id ? ''.concat(t.id, ':').concat(t.album_id) : t.id;
                },
                iN = new Set([D.MT.PLAYING, D.MT.LOADING_MEDIA_SOURCE, D.MT.BUFFERING]);
            class iM {
                destroy() {
                    (this.taskQueue.destroy(), this.params.ynisonController.emitter.off(ii.y1.FULL_STATE_RECIEVED, this.onFullStateReceived));
                }
                canApplyState() {
                    return this.params.variables.shouldApplyState && !iN.has(this.params.playback.state.playerState.status.value);
                }
                onFullStateReceived(e) {
                    var t, a;
                    let { data: r } = e;
                    return !this.canApplyState() ||
                        this.params.ynisonController.state.isRevisionSynced(null == (a = r.player_state) || null == (t = a.version) ? void 0 : t.revision)
                        ? Promise.resolve()
                        : this.taskQueue.enqueue(r);
                }
                async applyFullState(e, t) {
                    var a, r;
                    let i = () => t() && this.canApplyState(),
                        s = null == (r = e.player_state) || null == (a = r.version) ? void 0 : a.revision;
                    if (!(!i() || this.params.ynisonController.state.isRevisionSynced(s)))
                        try {
                            let t = this.resolveContextTarget(e);
                            if (!t) return;
                            (await this.changeContext(t.params, t.waveQueue, i)) && i() && this.params.ynisonController.state.confirmSyncedRevision(s);
                        } catch (e) {
                            if (!i()) return;
                            await this.params.playback.hooks.afterError.promise(iA('ApplyYnisonStateError', e)).catch(() => void 0);
                        }
                }
                resolveContextTarget(e) {
                    var t, a, r, i;
                    let s = null == (a = e.player_state) || null == (t = a.state) ? void 0 : t.queue,
                        n = s
                            ? s.wave_queue
                                ? 'wave_queue'
                                : s.generative_queue
                                  ? 'generative_queue'
                                  : s.empty_queue
                                    ? 'empty_queue'
                                    : s.fm_radio_queue
                                      ? 'fm_radio_queue'
                                      : s.video_wave_queue
                                        ? 'video_wave_queue'
                                        : null
                            : null;
                    if (s && null !== n && this.fallbackTypesQueueToVibe.has(n)) {
                        let e = (function (e) {
                            let { queue: t, factory: a, playbackState: r } = e,
                                i = ik({ type: es.K.Vibe, from: iC(t), seeds: [iT], includeTracksInResponse: !0, meta: { id: iT } }, r);
                            return i ? { context: a.createContext({ data: i }), loadContextMeta: !0, queueParams: iI({ index: 0 }, r) } : null;
                        })({ queue: s, factory: this.params.factory, playbackState: this.params.playback.state });
                        return e ? { params: e } : null;
                    }
                    let o = (function (e) {
                            var t, a;
                            let r = null == (a = e.player_state) || null == (t = a.state) ? void 0 : t.queue;
                            if (!r) throw Error('Missing player_state.state.queue');
                            let i = r.wave_queue;
                            if (!i) return { ...r, wave_queue: i };
                            let { playable_list: s, current_playable_index: n, live_playable_index: o } = i;
                            if (!Array.isArray(s) || !s.length) throw Error('Empty wave_queue.playable_list');
                            if (
                                !s.every((e) => {
                                    var t, a;
                                    return !!(null == e || null == (a = e.track) || null == (t = a.id) ? void 0 : t.trim());
                                })
                            )
                                throw Error('Missing track.id in wave_queue.playable_list');
                            if (!Number.isInteger(n) || n < 0 || n >= s.length) throw Error('Invalid wave_queue.current_playable_index');
                            if (i.wave_entity && (!Number.isInteger(o) || o < n || o >= s.length)) throw Error('Invalid wave_queue.live_playable_index');
                            return { ...r, wave_queue: { ...i, playable_list: s } };
                        })(e),
                        l = this.getContextParams(o, null == (i = e.player_state) || null == (r = i.version) ? void 0 : r.action_timestamp_ms);
                    return l ? { params: l, waveQueue: o.wave_queue } : null;
                }
                getContextParams(e, t) {
                    var a;
                    let { playback: r, factory: i } = this.params,
                        s = e.wave_queue,
                        n = (function (e) {
                            let t = new Map();
                            for (let { key: a, track_source: r } of e) r && t.set(a, r);
                            return t;
                        })(null != (a = null == s ? void 0 : s.track_sources) ? a : []),
                        o = ik(
                            (function (e, t, a) {
                                var r, i, s, n;
                                let o = e.wave_queue;
                                if (!o)
                                    return e.generative_queue
                                        ? ((r = e.generative_queue),
                                          (i = iC(e)),
                                          (null == (s = r.id) ? void 0 : s.trim()) ? { type: es.K.Generative, from: i, meta: { id: r.id } } : null)
                                        : null;
                                let l = o.playable_list[o.current_playable_index],
                                    u = iC(e, l && t.get(l.track_source_key));
                                if (o.wave_entity)
                                    return ((e, t, a) => {
                                        var r, i, s;
                                        let n = null != (s = null == (r = e.wave_entity) ? void 0 : r.seeds) ? s : [],
                                            o = (null == (i = e.wave_entity) ? void 0 : i.session_id) || void 0;
                                        if (!o && !n.length) return iw(e, t);
                                        let l = Number(a);
                                        return {
                                            type: es.K.Vibe,
                                            from: t,
                                            seeds: n,
                                            includeTracksInResponse: !0,
                                            cloneSessionId: o,
                                            meta: { id: (0, eU.f)(n) },
                                            queue: eK(e.playable_list.map(iO), e.current_playable_index, e.live_playable_index),
                                            interactive: !1,
                                            timeOfLastInteractionWithVibe: Number.isFinite(l) && l > 0 ? l : void 0,
                                        };
                                    })(o, u, a);
                                let d = (function (e, t) {
                                    var a, r, i, s;
                                    let n = e[0],
                                        o = n && (null == (a = t.get(n.track_source_key)) ? void 0 : a.phonoteka_source);
                                    return o &&
                                        (rF(null == (r = o.playlist) ? void 0 : r.id) ||
                                            iR(null == (i = o.album) ? void 0 : i.id) ||
                                            iR(null == (s = o.artist) ? void 0 : s.id)) &&
                                        e.every((e) => {
                                            var a, r, i, s, n, l, u, d, c;
                                            let h = null == (a = t.get(e.track_source_key)) ? void 0 : a.phonoteka_source;
                                            return (
                                                (null == h || null == (r = h.album) ? void 0 : r.id) === (null == (i = o.album) ? void 0 : i.id) &&
                                                (null == h || null == (s = h.artist) ? void 0 : s.id) === (null == (n = o.artist) ? void 0 : n.id) &&
                                                (null == h || null == (l = h.playlist) ? void 0 : l.id) === (null == (u = o.playlist) ? void 0 : u.id) &&
                                                ((null == h || null == (d = h.playlist) ? void 0 : d.filter) || void 0) ===
                                                    ((null == (c = o.playlist) ? void 0 : c.filter) || void 0)
                                            );
                                        })
                                        ? o
                                        : null;
                                })(o.playable_list, t);
                                return (null == d ? void 0 : d.album)
                                    ? ix(d.album, u)
                                    : (null == d ? void 0 : d.artist)
                                      ? iD(d.artist, u)
                                      : (null == d ? void 0 : d.playlist)
                                        ? null !=
                                          (n = ((e, t) => {
                                              let a = rF(e.id);
                                              if (!a) return null;
                                              let { uid: r, kind: i } = a;
                                              return { type: es.K.Playlist, from: t, meta: { id: e.id, kind: i, owner: { uid: r } }, filter: e.filter || void 0 };
                                          })(d.playlist, u))
                                            ? n
                                            : iw(o, u)
                                        : iw(o, u);
                            })(e, n, t),
                            r.state,
                        );
                    if (!o) return null;
                    let l = i.createContext({ data: o });
                    return s
                        ? {
                              context: l,
                              loadContextMeta: !(0, aY.p)(l),
                              entitiesData: (function (e) {
                                  var t;
                                  let { waveQueue: a, trackSourcesMap: r, from: i, isVibe: s } = e,
                                      n = (null == (t = a.wave_entity) ? void 0 : t.session_id) || void 0;
                                  return a.playable_list.map((e, t) => {
                                      let o = {
                                              playable: e,
                                              sourceContextData: (function (e, t) {
                                                  var a;
                                                  if (!(null == e ? void 0 : e.phonoteka_source) || e.wave_source) return;
                                                  let { playlist: r, album: i, artist: s, entity_context: n } = e.phonoteka_source,
                                                      o = (function (e) {
                                                          switch (e) {
                                                              case ii.qK.USER_TRACKS:
                                                                  return rQ.h.USER_TRACKS;
                                                              case ii.qK.DOWNLOADED_TRACKS:
                                                                  return rQ.h.DOWNLOADED_TRACKS;
                                                              case ii.qK.SEARCH:
                                                                  return rQ.h.SEARCH;
                                                              case ii.qK.MUSIC_HISTORY:
                                                                  return rQ.h.MUSIC_HISTORY;
                                                              case ii.qK.MUSIC_HISTORY_SEARCH:
                                                                  return rQ.h.MUSIC_HISTORY_SEARCH;
                                                              case ii.qK.ARTIST_MY_COLLECTION:
                                                                  return rQ.h.ARTIST_MY_COLLECTION;
                                                              case ii.qK.ARTIST_FAMILIAR_FROM_WAVE:
                                                                  return rQ.h.ARTIST_FAMILIAR_FROM_WAVE;
                                                              default:
                                                                  return rQ.h.BASED_ON_ENTITY_BY_DEFAULT;
                                                          }
                                                      })(n);
                                                  return (null == r || null == (a = r.id) ? void 0 : a.trim())
                                                      ? { type: es.K.Playlist, from: t, sourceContextType: o, meta: { id: r.id }, filter: r.filter || void 0 }
                                                      : i && iR(i.id)
                                                        ? { ...ix(i, t), sourceContextType: o }
                                                        : s && iR(s.id)
                                                          ? { ...iD(s, t), sourceContextType: o }
                                                          : { type: es.K.Various, sourceContextType: o, from: t, meta: { id: '' } };
                                              })(r.get(e.track_source_key), i),
                                              wasPlayed: t <= a.live_playable_index,
                                          },
                                          l = s
                                              ? (function (e) {
                                                    var t, a;
                                                    let { playable: r, sourceContextData: i, wasPlayed: s, radioSessionId: n } = e;
                                                    return {
                                                        type: O.R.VibeTrack,
                                                        meta: { id: r.track.id, albumId: null != (t = r.track.album_id) ? t : void 0 },
                                                        loadEntityMeta: !0,
                                                        wasPlayed: s,
                                                        batchId: null != (a = r.batch_id) ? a : void 0,
                                                        sourceContextData: i,
                                                        radioSessionId: n,
                                                    };
                                                })({ ...o, radioSessionId: n })
                                              : (function (e) {
                                                    var t;
                                                    let { playable: a, sourceContextData: r, wasPlayed: i } = e;
                                                    return {
                                                        type: D.z4.Unloaded,
                                                        meta: { id: a.track.id, albumId: null != (t = a.track.album_id) ? t : void 0 },
                                                        wasPlayed: i,
                                                        sourceContextData: r,
                                                    };
                                                })(o);
                                      return (t === a.current_playable_index && (l.isRestored = !0), l);
                                  });
                              })({ waveQueue: s, trackSourcesMap: n, from: o.from, isVibe: (0, e6.i)(l) }),
                              queueParams: iI({ index: s.current_playable_index }, r.state),
                          }
                        : { context: l, loadContextMeta: !0 };
                }
                async changeContext(e, t, a) {
                    let { playback: r } = this.params;
                    if ((await r.stop({ triggerAfterMediaEndPlaying: !1 }), !a())) return !1;
                    try {
                        await r.setContext(e);
                    } catch (e) {
                        return (!(e instanceof D.WT) && a() && (await r.hooks.afterError.promise(iA('PlaybackSetContextError', e)).catch(() => void 0)), !1);
                    }
                    return !!a() && (t && (0, e6.i)(e.context) && (r.state.queueState.livePlayableIndex.value = t.live_playable_index), !0);
                }
                constructor(e) {
                    ((0, x._)(this, 'params', void 0),
                        (0, x._)(this, 'fallbackTypesQueueToVibe', void 0),
                        (0, x._)(this, 'taskQueue', void 0),
                        (this.params = e),
                        (this.fallbackTypesQueueToVibe = new Set(e.fallbackTypesQueueToVibe)),
                        (this.taskQueue = new iP((e, t) => this.applyFullState(e, t))),
                        (this.onFullStateReceived = this.onFullStateReceived.bind(this)),
                        e.ynisonController.emitter.on(ii.y1.FULL_STATE_RECIEVED, this.onFullStateReceived));
                }
            }
            class iL {
                apply(e) {
                    let { playback: t, hooks: a } = e,
                        { deviceConfig: r, factory: i, fallbackTypesQueueToVibe: s, ynisonController: n, variables: o } = this.params,
                        l = new iM({ playback: t, factory: i, fallbackTypesQueueToVibe: s, ynisonController: n, variables: o }),
                        u = new i_({ playback: t, ynisonController: n, deviceConfig: r, hooks: a });
                    (a.beforeEntityChange.tapPromise('YnisonPlugin', () => {
                        let {
                            currentEntity: { value: e },
                        } = t.state.queueState;
                        return (e && (e.positionSec = void 0), Promise.resolve());
                    }),
                        a.beforeDestroy.tapPromise('YnisonPlugin', () => (l.destroy(), u.destroy(), Promise.resolve())));
                }
                constructor(e) {
                    ((0, x._)(this, 'params', void 0), (this.params = e));
                }
            }
            class iF {
                subscribeOnPlayerEvents() {
                    let e = this.playback.state.playerState.volume.onChange(() => {
                        this.updateYnisonState();
                    });
                    this.unsubscribeFromPlayerEvents = () => {
                        e();
                    };
                }
                updateYnisonState() {
                    this.ynisonStateController.updateState({
                        trigger: 'YnisonValuePlugin',
                        newState: { ...this.ynisonStateController.currentState, devices: this.createDevices() },
                    });
                }
                createDevices() {
                    return this.ynisonStateController.currentState.devices.map((e) => {
                        var t;
                        return (
                            (null == (t = e.info) ? void 0 : t.device_id) === this.deviceConfig.info.device_id &&
                                (e.volume_info = {
                                    volume: (0, I.F4)(this.playback.state.playerState.exponentVolume.value, this.deviceConfig.volumeGranularity),
                                    version: (0, I.fD)(this.deviceConfig.info.device_id),
                                }),
                            e
                        );
                    });
                }
                destroy() {
                    var e;
                    null == (e = this.unsubscribeFromPlayerEvents) || e.call(this);
                }
                constructor({ playback: e, ynisonStateController: t, deviceConfig: a }) {
                    ((0, x._)(this, 'unsubscribeFromPlayerEvents', void 0),
                        (0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'ynisonStateController', void 0),
                        (0, x._)(this, 'deviceConfig', void 0),
                        (this.playback = e),
                        (this.ynisonStateController = t),
                        (this.deviceConfig = a),
                        this.subscribeOnPlayerEvents(),
                        this.updateYnisonState());
                }
            }
            class iq {
                onYnisonStateUpdated(e) {
                    this.variables.shouldApplyState && this.applyYnisonDiff(e);
                }
                applyYnisonDiff(e) {
                    if (e.diff.deviceVolume) {
                        let t = e.diff.deviceVolume.volume;
                        if (void 0 !== t) return this.changeVolume(t);
                    }
                    return Promise.resolve();
                }
                changeVolume(e) {
                    return (this.playback.setExponentVolume(e), Promise.resolve());
                }
                destroy() {
                    this.unlisteners.forEach((e) => e());
                }
                constructor({ playback: e, ynisonStateController: t, variables: a }) {
                    ((0, x._)(this, 'playback', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'unlisteners', void 0),
                        (this.playback = e),
                        (this.variables = a),
                        (this.unlisteners = []));
                    let r = t.on(I.p$.UPDATED, this.onYnisonStateUpdated.bind(this), 'YnisonVolumePlugin');
                    (this.unlisteners.push(r), this.onYnisonStateUpdated(t.fullState));
                }
            }
            class iU {
                apply(e) {
                    let { playback: t, hooks: a } = e,
                        r = new iq({ playback: t, ynisonStateController: this.ynisonStateController, variables: this.variables }),
                        i = new iF({ playback: t, ynisonStateController: this.ynisonStateController, deviceConfig: this.deviceConfig });
                    a.beforeDestroy.tapPromise('YnisonVolumePlugin', () => (r.destroy(), i.destroy(), Promise.resolve()));
                }
                constructor({ deviceConfig: e, ynisonStateController: t, variables: a }) {
                    ((0, x._)(this, 'deviceConfig', void 0),
                        (0, x._)(this, 'ynisonStateController', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (this.deviceConfig = e),
                        (this.ynisonStateController = t),
                        (this.variables = a));
                }
            }
            let iV = [es.K.Album, es.K.Artist, es.K.Playlist, es.K.Various];
            class iB {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    a.afterContextEnd.tapPromise('AutoflowPlugin', () => {
                        var e, a, r;
                        if (!this.variables.enabled) return Promise.resolve();
                        let i = null == (e = t.state.currentContext.value) ? void 0 : e.data.type;
                        return (
                            (null == (a = t.state.currentContext.value) ? void 0 : a.data) &&
                                'enableVariousAutoFlow' in t.state.currentContext.value.data &&
                                (null == (r = t.state.currentContext.value) ? void 0 : r.data.enableVariousAutoFlow) &&
                                (i = es.K.Various),
                            i && iV.includes(i) && this.playAutoflow(t),
                            Promise.resolve()
                        );
                    });
                }
                playAutoflow(e) {
                    // for PulseSync: BEGIN stop endless-music autoflow when disabled in mod settings
                    if (!(window.ENABLE_ENDLESS_MUSIC?.() ?? true)) return;
                    // for PulseSync: END stop endless-music autoflow when disabled in mod settings
                    var t, a, r;
                    let i,
                        s = null == (t = e.state.currentContext.value) ? void 0 : t.data.type;
                    (null == (a = e.state.currentContext.value) ? void 0 : a.data) &&
                        'enableVariousAutoFlow' in e.state.currentContext.value.data &&
                        (null == (r = e.state.currentContext.value) ? void 0 : r.data.enableVariousAutoFlow) &&
                        (s = es.K.Various);
                    let n = ((e, t) => {
                            var a, r, i, s;
                            let n = null == (a = t.state.currentContext.value) ? void 0 : a.data;
                            if (n) {
                                if (e === es.K.Album) return ['album:'.concat(n.meta.id)];
                                if (e === es.K.Artist) return ['artist:'.concat(n.meta.id)];
                                if (e === es.K.Playlist && 'owner' in n.meta && (null == (r = n.meta.owner) ? void 0 : r.uid) && 'kind' in n.meta && n.meta.kind)
                                    return ['playlist:'.concat(null == (i = n.meta.owner) ? void 0 : i.uid, '_').concat(n.meta.kind)];
                                if (e === es.K.Various) {
                                    if ('overrideAutoflowSeeds' in n && n.overrideAutoflowSeeds) return n.overrideAutoflowSeeds;
                                    let e = null == (s = t.state.queueState.currentEntity.value) ? void 0 : s.entity.data.meta.id;
                                    return ['track:'.concat(e)];
                                }
                            }
                        })(s, e),
                        o = e.state.currentContext.value;
                    this.variables.sendCorrectRotorQueueParam &&
                        (i = eK(
                            e.state.queueState.entityList.value.map((e) => eE(e.entity)),
                            e.state.queueState.index.value,
                            e.state.queueState.livePlayableIndex.value,
                        ));
                    let l = Object.create(null != o ? o : null);
                    if (!(s && n)) return;
                    let u = this.factory.createContext({
                        data: {
                            type: es.K.Vibe,
                            meta: { id: (0, eU.f)(n) },
                            seeds: n,
                            from: ((e, t, a) => {
                                var r;
                                let i = null == (r = t.state.currentContext.value) ? void 0 : r.data;
                                if (!i) return '';
                                let s = e,
                                    n = t.state.queueState.entityList.value.length || 0;
                                return (
                                    s === es.K.Various && 1 === n && (s = 'track'),
                                    e === es.K.Various && 'overrideContextType' in i && i.overrideContextType && (s = i.overrideContextType),
                                    ''.concat(a, '-radio-').concat(s, '-autoflow')
                                );
                            })(s, e, this.platform),
                            includeTracksInResponse: !0,
                            parentContext: l,
                            interactive: !1,
                            queue: i,
                        },
                    });
                    e.playContext({ context: u, loadContextMeta: !0 });
                }
                constructor({ platform: e, factory: t, variables: a }) {
                    ((0, x._)(this, 'platform', void 0),
                        (0, x._)(this, 'factory', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (this.platform = e),
                        (this.factory = t),
                        (this.variables = a));
                }
            }
            class iK {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    (this.telemetry.createTelemetry(t),
                        this.telemetry.setStaticParams(
                            { labels: { from: this.telemetry.from }, puid: this.puid ? String(this.puid) : void 0, yaspVersion: this.yaspVersion },
                            !0,
                        ),
                        t.state.playerState.status.onChange(() => {
                            this.telemetry.setPlayingState(t.state.playerState);
                        }),
                        t.state.playerState.event.onChange((e) => {
                            e && e !== D.Iu.UPDATING_PROGRESS && this.telemetry.logEvent({ name: e });
                        }),
                        a.afterError.tapPromise(
                            'TelemetryPlugin',
                            (e) => (e instanceof D.LI && this.telemetry.logError({ error: { ...e, isFatal: !1 } }), Promise.resolve()),
                        ),
                        a.beforeMediaStartPlaying.tapPromise('TelemetryPlugin', () => {
                            let { value: e } = t.state.queueState.currentEntity;
                            return (this.beforeMediaHandler(null == e ? void 0 : e.entity), Promise.resolve());
                        }),
                        a.beforeMediaSourceContentReload.tapPromise('TelemetryPlugin', () => {
                            let { value: e } = t.state.queueState.currentEntity;
                            return (this.beforeMediaHandler(null == e ? void 0 : e.entity), Promise.resolve());
                        }),
                        a.beforeMediaSourceContentPreload.tapPromise('TelemetryPlugin', (e) => (this.beforeMediaHandler(e), Promise.resolve())));
                }
                beforeMediaHandler(e) {
                    if (!e || aF(e)) return;
                    let { mediaSourceData: t } = e;
                    (t && 'vsid' in t && void 0 === t.vsid && (t.vsid = this.telemetry.vsid),
                        t && 'sourceIndex' in t && void 0 === t.sourceIndex && (t.sourceIndex = this.telemetry.onBeforeSetSource()));
                    let a = (function (e) {
                            let { mediaSourceData: t } = e;
                            if (!t) return;
                            let { data: a } = t;
                            return { streamUrl: t.src, ...a };
                        })(e),
                        r = this.getTelemetryTestIds ? this.getTelemetryTestIds() : void 0;
                    a &&
                        (this.telemetry.setStaticParams(
                            { labels: { from: this.telemetry.from }, puid: this.puid ? String(this.puid) : void 0, yaspVersion: this.yaspVersion, testIds: r, ...a },
                            !0,
                        ),
                        this.telemetry.onSetSource(a));
                }
                constructor({ telemetry: e, puid: t, yaspVersion: a, getTelemetryTestIds: r }) {
                    ((0, x._)(this, 'telemetry', void 0),
                        (0, x._)(this, 'puid', void 0),
                        (0, x._)(this, 'yaspVersion', void 0),
                        (0, x._)(this, 'getTelemetryTestIds', void 0),
                        (this.telemetry = e),
                        (this.puid = t),
                        (this.yaspVersion = a),
                        (this.getTelemetryTestIds = r));
                }
            }
            let iW = { ADULT: 'adult', CHILD: 'child' };
            class iG {
                setQuality(e) {
                    this.quality.value = e;
                }
                setContentRestrictionMode(e) {
                    this.contentRestrictionMode.value = null != e ? e : iW.ADULT;
                }
                constructor(e) {
                    ((0, x._)(this, 'quality', new el.cJ(t0.e.BALANCED)),
                        (0, x._)(this, 'isCrossfadeEnabled', new el.cJ(!0)),
                        (0, x._)(this, 'contentRestrictionMode', new el.cJ(iW.ADULT)),
                        this.setQuality(e));
                }
            }
            function iY(e) {
                return (null == e ? void 0 : e.data.type) === O.R.Radio;
            }
            class ij {
                get src() {
                    let e = this.getQueryParamsString();
                    return e ? ''.concat(this.data.url).concat(e) : this.data.url;
                }
                getQueryParamsString() {
                    let e = new URLSearchParams();
                    (this.vsid && e.append('vsid', this.vsid), void 0 !== this.sourceIndex && e.append('source_index', String(this.sourceIndex)));
                    let t = e.toString();
                    return t ? '?'.concat(t) : void 0;
                }
                constructor(e) {
                    ((0, x._)(this, 'type', 'generativeSource'),
                        (0, x._)(this, 'data', void 0),
                        (0, x._)(this, 'vsid', void 0),
                        (0, x._)(this, 'sourceIndex', void 0),
                        (0, x._)(this, 'getFileInfoResponseTime', void 0),
                        (0, x._)(this, 'url', void 0),
                        (this.data = e.data),
                        (this.vsid = e.vsid),
                        (this.sourceIndex = e.sourceIndex));
                }
            }
            class iz extends t8 {
                constructor(e, { code: t = 'E_GENERATIVE_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'GenerativeMediaProviderException'), Object.setPrototypeOf(this, iz.prototype));
                }
            }
            class iQ {
                getMediaSource(e) {
                    if (at(e.entity)) {
                        var t;
                        if (null == (t = e.entity.data.meta.stream) ? void 0 : t.url) {
                            let t = new ij({ data: e.entity.data.meta.stream });
                            return ((e.entity.mediaSourceData = t), Promise.resolve(t));
                        }
                        return Promise.reject(new iz('Failed to create generative src link', { code: y.E_GET_MEDIA_SRC }));
                    }
                    return Promise.reject(new iz('Provided entity is not generative entity', { code: y.E_UNSUITABLE_ENTITY_TYPE }));
                }
            }
            var iH = a(91577),
                iX = a(23797),
                i$ = a(35723);
            class iJ {
                // for PulseSync: BEGIN exclude replacement tracks from native preloaded file lookup
                getPreloadedFileInfo(e) {
                    let { entity: t, disableCache: a = !1 } = e;
                    if (t.mediaSourceData?.data?.pulseSyncReplacement) return;
                    if (!(a || rg(t, this.mediaSourceTtlMs, this.mediaConfigController)) && t.mediaSourceData && 'downloadInfoSource' === t.mediaSourceData.type)
                        return t.mediaSourceData.data;
                }
                // for PulseSync: END exclude replacement tracks from native preloaded file lookup
                async getFileInfoFromResourceRequest(e) {
                    let { tsInSeconds: t, trackId: a, quality: r, codecs: i, transports: s, sign: n, fromPromoLanding: o } = e;
                    if (this.variables.isResourcesFileInfoEnabled && this.resourcesFileInfoResource) {
                        let e = await this.resourcesFileInfoResource.getFileInfo({
                            tsInSeconds: t,
                            trackId: a,
                            quality: r,
                            codecs: i,
                            transports: s,
                            sign: n,
                            fromPromoLanding: o,
                        });
                        return { downloadInfo: e.fileInfo, responseTime: e.responseTime, url: e.url };
                    }
                    let l = await this.resource.getFileInfo({ tsInSeconds: t, trackId: a, quality: r, codecs: i, transports: s, sign: n, fromPromoLanding: o });
                    return { downloadInfo: l.downloadInfo, responseTime: l.responseTime, url: l.url };
                }
                async getFileInfoFromResource(e) {
                    let { trackId: t, quality: a, codecs: r, transports: i } = e,
                        s = (0, iH.T)(),
                        n = r.join(''),
                        o = i.join(''),
                        l = '',
                        u = ''.concat(s).concat(t).concat(a).concat(n).concat(o);
                    try {
                        l = await this.tools.createSign({ data: u, secretKey: this.secretKey });
                    } catch (e) {
                        throw new a7('Error in creating sign for get-file-info request', {
                            code: y.E_CREATE_SIGN,
                            cause: e,
                            data: { trackId: t, quality: a, codecs: n },
                        });
                    }
                    try {
                        return await this.getFileInfoFromResourceRequest({
                            tsInSeconds: s,
                            trackId: t,
                            quality: a,
                            codecs: r,
                            transports: i,
                            sign: l,
                            fromPromoLanding: this.variables.fromPromoLanding,
                        });
                    } catch (e) {
                        throw new a7('Error in get-file-info request', { code: y.E_GET_MEDIA_SRC, cause: e, data: { trackId: t, quality: a, codecs: n } });
                    }
                }
                // for PulseSync: BEGIN resolve addon replacement file metadata before native requests
                getFileInfo(e) {
                    let { entity: t, disableCache: a = !1, codecs: r, quality: i, transports: s } = e;
                    const pulseSyncReplacement = window.pulsesyncApi?.getTrackReplacement?.(t.data.meta.id);
                    if (pulseSyncReplacement)
                        return Promise.resolve({
                            downloadInfo: { trackId: t.data.meta.id, urls: [pulseSyncReplacement], pulseSyncReplacement: true },
                        });
                    if (this.variables.isMediaSourcePreloadEnabled)
                        try {
                            let e = this.getPreloadedFileInfo({ entity: t, disableCache: a });
                            if (e) return Promise.resolve({ downloadInfo: e });
                        } catch (e) {
                            return Promise.reject(e);
                        }
                    return this.getFileInfoFromResource({ trackId: t.data.meta.id, quality: i, codecs: r, transports: s });
                }
                // for PulseSync: END resolve addon replacement file metadata before native requests
                async getMediaSource(e) {
                    let { entity: t, disableCache: a = !1 } = e,
                        r = (0, iX.i)({ productQuality: this.mediaConfigController.quality.value, entity: t }),
                        i = (0, th.l)(t) ? tW.o.RAW : this.transport;
                    // for PulseSync: BEGIN scope file metadata updates to the active preload
                    const { signal } = e;
                    if (signal) rE(signal);
                    // for PulseSync: END scope file metadata updates to the active preload
                    t.expectedQuality = r;
                    // for PulseSync: BEGIN reuse valid compatible preloads while preserving track replacements
                    if (e.diagnostic) e.diagnostic.cacheHit = false;
                    const cachedSource = t.mediaSourceData;
                    if (
                        pulseSyncCanRetainAudioPreloads() &&
                        this.variables.isMediaSourcePreloadEnabled &&
                        !window.pulsesyncApi?.getTrackReplacement?.(t.data.meta.id) &&
                        cachedSource instanceof tj &&
                        this.getPreloadedFileInfo({ entity: t, disableCache: a }) &&
                        (cachedSource.data.transport !== tW.o.ENCRAW || i$.DM.includes(cachedSource.data.codec))
                    ) {
                        if (e.diagnostic) e.diagnostic.cacheHit = true;
                        return cachedSource;
                    }
                    // for PulseSync: END reuse valid compatible preloads while preserving track replacements
                    let {
                        downloadInfo: s,
                        responseTime: n,
                        url: o,
                    } = await this.getFileInfo({ entity: t, disableCache: a, quality: r, transports: [i], codecs: this.codecs });
                    // for PulseSync: BEGIN ignore file metadata received after preload cancellation
                    if (signal) rE(signal);
                    // for PulseSync: END ignore file metadata received after preload cancellation
                    if (!('error' in s) && !i$.DM.includes(s.codec) && s.transport === tW.o.ENCRAW) {
                        t.mediaSourceData = null;
                        try {
                            let {
                                    downloadInfo: e,
                                    responseTime: i,
                                    url: s,
                                } = await this.getFileInfo({ entity: t, disableCache: a, quality: r, transports: [tW.o.RAW], codecs: this.codecs }),
                                n = this.createMediaSource({
                                    downloadInfo: e,
                                    trackId: t.data.meta.id,
                                    quality: r,
                                    codecs: this.codecs,
                                    getFileInfoResponseTime: i,
                                    getFileInfoUrl: s,
                                });
                            // for PulseSync: BEGIN discard cancelled preload retries before replacing the source
                            if (signal) rE(signal);
                            // for PulseSync: END discard cancelled preload retries before replacing the source
                            return ((t.mediaSourceData = n), (t.expectedQuality = r), n);
                        } catch (a) {
                            // for PulseSync: BEGIN keep a newer source when a cancelled retry fails
                            if (signal) rE(signal);
                            // for PulseSync: END keep a newer source when a cancelled retry fails
                            let e = this.createMediaSource({ downloadInfo: s, trackId: t.data.meta.id, quality: r, codecs: this.codecs, getFileInfoResponseTime: n });
                            throw (
                                (t.mediaSourceData = e),
                                new a7('Error in get-file-info retry enclaw request', {
                                    code: y.E_GET_MEDIA_SRC,
                                    cause: a,
                                    data: { trackId: t.data.meta.id, quality: r, codecs: this.codecs.join('') },
                                })
                            );
                        }
                    }
                    let l = this.createMediaSource({
                        downloadInfo: s,
                        trackId: t.data.meta.id,
                        quality: r,
                        codecs: this.codecs,
                        getFileInfoResponseTime: n,
                        getFileInfoUrl: o,
                    });
                    return ((t.mediaSourceData = l), l);
                }
                async getFileInfoBatchRequest(e) {
                    let { tsInSeconds: t, trackIds: a, quality: r, codecs: i, transports: s, sign: n, fromPromoLanding: o } = e;
                    return this.variables.isResourcesFileInfoEnabled && this.resourcesFileInfoResource
                        ? this.resourcesFileInfoResource.getFileInfoBatch({
                              tsInSeconds: t,
                              trackIds: a,
                              quality: r,
                              codecs: i,
                              transports: s,
                              sign: n,
                              fromPromoLanding: o,
                          })
                        : this.resource.getFileInfoBatch({ tsInSeconds: t, trackIds: a, quality: r, codecs: i, transports: s, sign: n, fromPromoLanding: o });
                }
                async getMediaSourceBatch(e) {
                    // for PulseSync: BEGIN resolve addon replacements before loading the native media batch
                    if (e.signal) rE(e.signal);
                    const pulseSyncEntities = new Set(e.entities.filter((entity) => window.pulsesyncApi?.getTrackReplacement?.(entity.data.meta.id)));
                    if (pulseSyncEntities.size) {
                        const pulseSyncReplacements = await Promise.all(
                            [...pulseSyncEntities].map(async (entity) => (await this.getMediaSource({ entity, signal: e.signal })).data),
                        );
                        const remaining = e.entities.filter((entity) => !pulseSyncEntities.has(entity));
                        const native = remaining.length ? await this.getMediaSourceBatch({ ...e, entities: remaining }) : [];
                        const byId = new Map([...native, ...pulseSyncReplacements].map((info) => [String(info.trackId), info]));
                        return e.entities.flatMap((entity) => {
                            const info = byId.get(String(entity.data.meta.id));
                            return info ? [info] : [];
                        });
                    }
                    // for PulseSync: END resolve addon replacements before loading the native media batch
                    let t,
                        a,
                        { entities: r } = e,
                        i = (0, iH.T)(),
                        s = (0, iX.i)({ productQuality: this.mediaConfigController.quality.value, entities: r }),
                        n = this.codecs.join(''),
                        o = r.reduce((e, t) => ''.concat(e).concat(t.data.meta.id, ','), '').slice(0, -1),
                        l = r.some((e) => (0, th.l)(e)) ? tW.o.RAW : this.transport,
                        u = ''.concat(i).concat(o).concat(s).concat(n).concat(l);
                    try {
                        t = await this.tools.createSign({ data: u, secretKey: this.secretKey });
                    } catch (e) {
                        throw new a7('Error in creating sign for get-file-info request', {
                            code: y.E_CREATE_SIGN,
                            cause: e,
                            data: { trackId: o, quality: s, codecs: n },
                        });
                    }
                    try {
                        a = await this.getFileInfoBatchRequest({
                            tsInSeconds: i,
                            trackIds: o,
                            quality: s,
                            codecs: this.codecs,
                            transports: [l],
                            sign: t,
                            fromPromoLanding: this.variables.fromPromoLanding,
                        });
                    } catch (e) {
                        throw new a7('Error in get-file-info/batch request', { code: y.E_GET_MEDIA_SRC, cause: e, data: { trackId: o, quality: s, codecs: n } });
                    }
                    // for PulseSync: BEGIN discard stale preload batches before updating shared entities
                    if (e.signal) rE(e.signal);
                    // for PulseSync: END discard stale preload batches before updating shared entities
                    let d = 'downloadInfos' in a ? a.downloadInfos : a.fileInfos;
                    for (let e of d) {
                        let t = r.find((t) => t.data.meta.id === e.trackId);
                        t &&
                            ((t.mediaSourceData = this.createMediaSource({ downloadInfo: e, trackId: e.trackId, quality: s, codecs: this.codecs })),
                            (t.expectedQuality = s));
                    }
                    return d;
                }
                createMediaSource(e) {
                    let { downloadInfo: t, trackId: a, codecs: r, quality: i, getFileInfoResponseTime: s, getFileInfoUrl: n } = e,
                        o = r.join('');
                    if ('error' in t)
                        throw new a7('Error message in get-file-info response', { code: y.E_GET_MEDIA_SRC, data: { trackId: a, quality: i, codecs: o, mediaSource: t } });
                    if (!t.urls[0])
                        throw new a7('No urls in get-file-info response', { code: y.E_GET_MEDIA_SRC, data: { trackId: a, quality: i, codecs: o, mediaSource: t } });
                    return new tj({ data: t, loadingTime: performance.now(), getFileInfoResponseTime: s, url: n });
                }
                constructor(e) {
                    var t, a;
                    ((0, x._)(this, 'secretKey', void 0),
                        (0, x._)(this, 'resource', void 0),
                        (0, x._)(this, 'resourcesFileInfoResource', void 0),
                        (0, x._)(this, 'mediaConfigController', void 0),
                        (0, x._)(this, 'transport', void 0),
                        (0, x._)(this, 'codecs', void 0),
                        (0, x._)(this, 'variables', void 0),
                        (0, x._)(this, 'mediaSourceTtlMs', void 0),
                        (0, x._)(this, 'tools', void 0));
                    let {
                        resource: r,
                        secretKey: i,
                        mediaConfigController: s,
                        transport: n,
                        variables: o,
                        mediaSourceTtlMs: l,
                        codecs: u,
                        tools: d,
                        resourcesFileInfoResource: c,
                    } = e;
                    ((this.resource = r),
                        (this.resourcesFileInfoResource = c),
                        (this.secretKey = i),
                        (this.mediaConfigController = s),
                        (this.transport = n),
                        (this.codecs = u),
                        (this.variables = {
                            isMediaSourcePreloadEnabled: null != (t = null == o ? void 0 : o.isMediaSourcePreloadEnabled) && t,
                            isResourcesFileInfoEnabled: null != (a = null == o ? void 0 : o.isResourcesFileInfoEnabled) && a,
                            fromPromoLanding: null == o ? void 0 : o.fromPromoLanding,
                        }),
                        (this.mediaSourceTtlMs = null != l ? l : 0),
                        (this.tools = d || i$.$n));
                }
            }
            class iZ {
                get src() {
                    return this.data.src;
                }
                constructor(e) {
                    ((0, x._)(this, 'type', 'clipSource'),
                        (0, x._)(this, 'data', void 0),
                        (0, x._)(this, 'vsid', void 0),
                        (0, x._)(this, 'getFileInfoResponseTime', void 0),
                        (0, x._)(this, 'url', void 0),
                        (this.data = e.data));
                }
            }
            class i0 {
                getMediaSource(e) {
                    let { entity: t } = e;
                    if (tx(t)) {
                        let e = new iZ({
                            data: { src: ''.concat(this.vhUrl).concat(t.data.meta.playerId, '?service=').concat(this.service, '&from=').concat(this.from) },
                        });
                        return ((t.mediaSourceData = e), Promise.resolve(e));
                    }
                    return Promise.reject(new $.t('Provided entity is not clip entity', { code: y.E_UNSUITABLE_ENTITY_TYPE }));
                }
                constructor({ service: e, from: t, vhUrl: a }) {
                    ((0, x._)(this, 'service', void 0),
                        (0, x._)(this, 'from', void 0),
                        (0, x._)(this, 'vhUrl', void 0),
                        (this.service = e),
                        (this.from = t),
                        (this.vhUrl = a));
                }
            }
            class i1 {
                get src() {
                    let e = new URL(this.data.streamUrl);
                    return (
                        this.vsid && e.searchParams.set('vsid', this.vsid),
                        void 0 !== this.sourceIndex && e.searchParams.set('source_index', String(this.sourceIndex)),
                        e.toString()
                    );
                }
                constructor(e) {
                    ((0, x._)(this, 'type', 'radioSource'),
                        (0, x._)(this, 'data', void 0),
                        (0, x._)(this, 'manualQualitySourceKey', void 0),
                        (0, x._)(this, 'vsid', void 0),
                        (0, x._)(this, 'sourceIndex', void 0),
                        (0, x._)(this, 'playId', void 0),
                        (0, x._)(this, 'getFileInfoResponseTime', void 0),
                        (0, x._)(this, 'url', void 0),
                        (this.data = e.data),
                        (this.manualQualitySourceKey = e.manualQualitySourceKey),
                        (this.vsid = e.vsid),
                        (this.sourceIndex = e.sourceIndex),
                        (this.playId = e.playId));
                }
            }
            class i5 extends t8 {
                constructor(e, { code: t = 'E_RADIO_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, x._)(this, 'name', 'RadioMediaProviderException'), Object.setPrototypeOf(this, i5.prototype));
                }
            }
            let i3 = 'E_RADIO_STREAM_URL_INVALID',
                i8 = (e) => {
                    if ('object' != typeof e || null === e || !('response' in e)) return;
                    let { response: t } = e;
                    if ('object' == typeof t && null !== t && 'statusCode' in t) return 'number' == typeof t.statusCode ? t.statusCode : void 0;
                },
                i4 = (e) => {
                    if ('string' != typeof e || 0 === e.trim().length) return !1;
                    try {
                        let { protocol: t, hostname: a } = new URL(e);
                        return ('http:' === t || 'https:' === t) && a.length > 0;
                    } catch (e) {
                        return !1;
                    }
                };
            class i2 {
                async getMediaSource(e) {
                    let { entity: t, disableCache: a = !1 } = e;
                    if (!iY(t)) throw new i5('Provided entity is not fm radio entity', { code: y.E_UNSUITABLE_ENTITY_TYPE });
                    let r = new i1({
                        data: { streamUrl: await this.resolveStreamUrl(t, a) },
                        manualQualitySourceKey: t.data.meta.manualQualitySourceKey,
                        playId: t.playId,
                    });
                    return ((t.mediaSourceData = r), r);
                }
                async resolveStreamUrl(e, t) {
                    let a = e.data.meta.streamUrl;
                    if (!t && i4(a)) return a;
                    let r = this.radioStationsResource,
                        { stationSlug: i, streamSlug: s } = e.data.meta;
                    if (!r || !i || !s) {
                        if (i4(a)) return a;
                        throw new i5('Failed to create fm radio src link: entity meta has no resolved "streamUrl" and the stream cannot be requested', { code: i3 });
                    }
                    let n = e.playId,
                        { url: o, episodeId: l } = await this.requestStreamUrl(r, { stationSlug: i, streamSlug: s });
                    if (!i4(o)) throw new i5('Failed to create fm radio src link: resolved "streamUrl" is empty or is not an absolute http(s) URL', { code: i3 });
                    return (e.playId === n && ((e.data.meta.streamUrl = o), (e.data.meta.streamEpisodeId = l)), o);
                }
                async requestStreamUrl(e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                    try {
                        return await e.getStreamUrlBySlug(t);
                    } catch (r) {
                        if (
                            a > 1 &&
                            ((e) => {
                                let t = i8(e);
                                return void 0 === t || t >= 500;
                            })(r)
                        )
                            return this.requestStreamUrl(e, t, a - 1);
                        throw new i5('Failed to request fm radio stream url', {
                            code: y.E_GET_MEDIA_SRC,
                            cause: { name: 'RadioStreamUrlRequestError', statusCode: i8(r) },
                        });
                    }
                }
                constructor({ radioStationsResource: e } = {}) {
                    ((0, x._)(this, 'radioStationsResource', void 0), (this.radioStationsResource = e));
                }
            }
            class i6 {
                async getMediaSource(e) {
                    return at(e.entity)
                        ? this.generativeProvider.getMediaSource(e)
                        : tx(e.entity)
                          ? this.vhMediaProvider.getMediaSource(e)
                          : iY(e.entity)
                            ? this.radioProvider.getMediaSource(e)
                            : this.getFileInfoProvider.getMediaSource(e);
                }
                getMediaSourceBatch(e) {
                    let { entities: t } = e;
                    return t.some((e) => at(e))
                        ? Promise.reject(new t8('Can not use getMediaSourceBatch for generative entities', { code: y.E_UNSUITABLE_ENTITY_TYPE }))
                        // for PulseSync: BEGIN forward preload cancellation to the file info provider
                        : this.getFileInfoProvider.getMediaSourceBatch({ entities: t, signal: e.signal });
                    // for PulseSync: END forward preload cancellation to the file info provider
                }
                constructor(e) {
                    ((0, x._)(this, 'generativeProvider', new iQ()),
                        (0, x._)(this, 'radioProvider', new i2()),
                        (0, x._)(this, 'getFileInfoProvider', void 0),
                        (0, x._)(this, 'vhMediaProvider', void 0),
                        (this.getFileInfoProvider = new iJ(e.getFileInfoProviderParams)),
                        (this.vhMediaProvider = new i0(e.vhMediaProviderParams)));
                }
            }
            class i7 {
                async loadEntities(e) {
                    var t;
                    let { trackIds: a } = (function (e) {
                        let t = [];
                        return (
                            e.forEach((e) => {
                                let { context: a, entity: r } = e,
                                    i = r.data.meta.id,
                                    s = 'string' == typeof i && i.includes(':');
                                if (!r.data.fromCurrentContext || s) return void t.push(r.data.meta.id);
                                ((0, te.F)(a) && (i = ''.concat(r.data.meta.id, ':').concat(a.data.meta.id)),
                                    'albumId' in r.data.meta && r.data.meta.albumId && (i = ''.concat(r.data.meta.id, ':').concat(r.data.meta.albumId)),
                                    t.push(i));
                            }, {}),
                            { trackIds: t }
                        );
                    })(e);
                    if (null == (t = this.useTracksV2) ? void 0 : t.call(this))
                        return a.length
                            ? this.resource
                                  .getTracksBatch({ trackIds: a.map(String) })
                                  .then((t) => {
                                      let { tracks: r, errors: i } = t;
                                      return e.map((e, t) => {
                                          var s;
                                          let n = String(a[t]),
                                              o = r.find((e) => e.id === n);
                                          if (o) {
                                              let { data: t } = e.entity;
                                              switch (t.type) {
                                                  case O.R.Music:
                                                  case D.z4.Unloaded:
                                                  case O.R.Unknown:
                                                      return { ...t, type: O.R.MusicV2, meta: o, loadEntityMeta: !1 };
                                                  case O.R.VibeTrack:
                                                      return { ...t, meta: W(o), loadEntityMeta: !1 };
                                                  default:
                                                      return t;
                                              }
                                          }
                                          let l = null == i ? void 0 : i.find((e) => e.id === n);
                                          return {
                                              ...e.entity.data,
                                              type: O.R.Unknown,
                                              meta: { id: n, error: null != (s = null == l ? void 0 : l.error) ? s : 'no-metadata', available: !1 },
                                              loadEntityMeta: !1,
                                          };
                                      });
                                  })
                                  .catch((e) => {
                                      throw new $.t('Failed to get track meta', { code: 'E_TRACK_META_PROVIDER', cause: (0, ei.y0)(e) });
                                  })
                            : [];
                    let r = e.some((e) => {
                        let { context: t } = e;
                        return (0, e6.i)(t);
                    });
                    return this.resource
                        .getTracksMeta({ trackIds: a, withProgress: !0, withMixData: r })
                        .then((t) => {
                            let a = [];
                            for (let r of t) {
                                let t = e.find((e) => String(e.entity.data.meta.id).includes(String(r.id)));
                                if (t) {
                                    let e = t.entity.data.type === D.z4.Unloaded ? O.R.Unknown : t.entity.data.type;
                                    e !== O.R.Clip && e !== O.R.MusicV2 && a.push({ ...t.entity.data, type: e, meta: r, loadEntityMeta: !1 });
                                }
                            }
                            return a;
                        })
                        .catch((e) => {
                            throw new $.t('Failed to get track meta', { code: 'E_TRACK_META_PROVIDER', cause: (0, ei.y0)(e) });
                        });
                }
                constructor(e) {
                    ((0, x._)(this, 'resource', void 0), (0, x._)(this, 'useTracksV2', void 0));
                    let { tracksResource: t } = e;
                    ((this.resource = t), (this.useTracksV2 = e.useTracksV2));
                }
            }
            class i9 {
                loadEntities(e) {
                    let t = e.map((e) => e.entity.data.meta.id);
                    return this.resource
                        .getClip({ clipIds: t })
                        .then((t) => {
                            let a = [];
                            for (let r of t) {
                                let t = e.find((e) => String(e.entity.data.meta.id) === String(r.clipId));
                                t && a.push({ ...t.entity.data, type: O.R.Clip, meta: { id: r.clipId, available: !0, ...r }, loadEntityMeta: !1 });
                            }
                            return a;
                        })
                        .catch((e) => {
                            throw new $.t('Failed to get clip meta', { code: 'E_CLIP_META_PROVIDER', cause: (0, ei.y0)(e) });
                        });
                }
                constructor(e) {
                    ((0, x._)(this, 'resource', void 0), (this.resource = e.clipsResource));
                }
            }
            class se {
                loadEntities(e) {
                    return e.some((e) => tx(e.entity)) ? this.clipMetaProvider.loadEntities(e) : this.trackMetaProvider.loadEntities(e);
                }
                constructor(e) {
                    ((0, x._)(this, 'trackMetaProvider', void 0),
                        (0, x._)(this, 'clipMetaProvider', void 0),
                        (this.trackMetaProvider = new i7({ tracksResource: e.tracksResource, useTracksV2: e.useTracksV2 })),
                        (this.clipMetaProvider = new i9({ clipsResource: e.clipsResource })));
                }
            }
            (A || (A = {})).MAIN = 'MAIN';
            class st {
                get availablePlaybacks() {
                    return Array.from(this.playbacks.values());
                }
                afterPlayHandler(e) {
                    return ((this.activePlayback.value = e), Promise.resolve());
                }
                beforePlayHandler(e) {
                    return this.activePlayback.value && this.activePlayback.value !== e ? this.activePlayback.value.pause() : Promise.resolve();
                }
                beforeDestroyHandler(e) {
                    return e.stop();
                }
                getPlayback(e) {
                    if (e) {
                        let t = this.playbacks.get(e);
                        if (t) return t;
                    }
                    let t = this.playbacks.get(A.MAIN);
                    if (void 0 !== t) return t;
                    throw new $.t('MAIN playback was not created', { code: 'NO_MAIN_PLAYBACK' });
                }
                checkPlaybackBlockingStatus() {
                    var e, t;
                    let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : A.MAIN,
                        r = null == (e = this.activePlayback.value) ? void 0 : e.getId(),
                        i = r === a;
                    return ((null == (t = this.activePlayback.value) ? void 0 : t.isBlocking) || i) && !i
                        ? { status: D.N.BLOCKED, blockingPlaybackId: r }
                        : { status: D.N.UNBLOCKED };
                }
                callIfUnblocked(e, t) {
                    let { status: a, blockingPlaybackId: r } = this.checkPlaybackBlockingStatus(t);
                    return a === D.N.UNBLOCKED
                        ? e()
                        : (this.getPlayback(t).hooks.afterPlaybackCheckBlockingStatus.promise({ status: a, blockingPlaybackId: r }), Promise.resolve());
                }
                createPlayback(e, t) {
                    if (!this.playbacks.has(e)) {
                        let a = new D.VE({
                            id: e,
                            isBlocking: t.isBlocking || !1,
                            factory: t.factory,
                            entityProvider: t.entityProvider,
                            mediaPlayerParams: t.mediaPlayerParams,
                            playbackConfig: t.playbackConfig,
                            variables: t.variables,
                        });
                        (this.playbacks.set(e, a),
                            a.hooks.afterMediaStartPlaying.tapPromise('MusicPlaybackController', () => this.afterPlayHandler(a)),
                            a.hooks.beforeMediaStartPlaying.tapPromise('MusicPlaybackController', () => this.beforePlayHandler(a)),
                            a.hooks.afterMediaResume.tapPromise('MusicPlaybackController', () => this.afterPlayHandler(a)),
                            a.hooks.beforeMediaResume.tapPromise('MusicPlaybackController', () => this.beforePlayHandler(a)),
                            a.hooks.beforeDestroy.tapPromise('MusicPlaybackController', () => this.beforeDestroyHandler(a)),
                            this.syncWithMainPlayback(a, t.syncVolumeWithMainPlayback));
                    }
                }
                syncWithMainPlayback(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    if (e.getId() === A.MAIN)
                        return void this.playbacksWaitingForSync.forEach((t) => {
                            this.syncVolume(e, t);
                        });
                    let a = this.playbacks.get(A.MAIN);
                    if (t && a) return void this.syncVolume(a, e);
                    t && !a && this.playbacksWaitingForSync.push(e);
                }
                syncVolume(e, t) {
                    (this.useExponentVolume ? e.state.playerState.exponentVolume : e.state.playerState.volume).onChange((e) => {
                        void 0 !== e && this.useExponentVolume ? t.setExponentVolume(e) : void 0 === e || this.useExponentVolume || t.setVolume(e);
                    });
                }
                constructor(e) {
                    ((0, x._)(this, 'activePlayback', new el.cJ(null)),
                        (0, x._)(this, 'playbacks', new Map()),
                        (0, x._)(this, 'playbacksWaitingForSync', []),
                        (0, x._)(this, 'useExponentVolume', void 0),
                        (this.useExponentVolume = !!e.useExponentVolume));
                }
            }
            class sa {
                get state() {
                    return this.playbackController.getPlayback().state;
                }
                getState(e) {
                    return this.playbackController.getPlayback(e).state;
                }
                playContext(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    try {
                        let { contextData: r } = e,
                            i = this.factory.createContext({ data: r });
                        return this.playbackController.callIfUnblocked(
                            () =>
                                a.playContext({ context: i, entitiesData: e.entitiesData, loadContextMeta: e.loadContextMeta, queueParams: e.queueParams }).catch((e) => {
                                    e instanceof D.WT || a.hooks.afterError.promise(e);
                                }),
                            t,
                        );
                    } catch (e) {
                        return (a.hooks.afterError.promise(e), Promise.resolve());
                    }
                }
                setContext(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    try {
                        let { contextData: r } = e,
                            i = this.factory.createContext({ data: r });
                        return this.playbackController.callIfUnblocked(
                            () =>
                                a.setContext({ context: i, entitiesData: e.entitiesData, loadContextMeta: e.loadContextMeta, queueParams: e.queueParams }).catch((e) => {
                                    e instanceof D.WT || a.hooks.afterError.promise(e);
                                }),
                            t,
                        );
                    } catch (e) {
                        return (a.hooks.afterError.promise(e), Promise.resolve());
                    }
                }
                restartContext(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            a.restartContext({ playAfterRestart: e.playAfterRestart, entitiesData: e.entitiesData, queueParams: e.queueParams }).catch((e) => {
                                a.hooks.afterError.promise(e);
                            }),
                        t,
                    );
                }
                play(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.play().catch((e) => {
                                t.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                stop(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.stop().catch((e) => {
                                t.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                pause(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.pause().catch((e) => {
                                t.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                resume(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.resume().catch((e) => {
                                t.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                setProgress(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.setProgress(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                setExponentVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.setExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                setVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.setVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                setSpeed(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.setSpeed(e).catch((e) => (a.hooks.afterError.promise(e), 1)), t);
                }
                slideForward(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.slideForward(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                slideBackward(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.slideBackward(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                increaseExponentVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.increaseExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                increaseVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.increaseVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                decreaseVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.decreaseVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                decreaseExponentVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(() => a.decreaseExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t);
                }
                moveForward(e, t) {
                    let a = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            a.moveForward(t).catch((e) => {
                                a.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                moveBackward(e, t) {
                    let a = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            (t ? a.moveBackward(t) : a.moveBackward()).catch((e) => {
                                a.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                setEntityByIndex(e, t, a) {
                    let r = this.playbackController.getPlayback(t);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            r.setEntityByIndex(e, a).catch((e) => {
                                r.hooks.afterError.promise(e);
                            }),
                        t,
                    );
                }
                togglePause(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.togglePause().catch((e) => {
                                t.hooks.afterError.promise(e);
                            }),
                        e,
                    );
                }
                toggleShuffle(e) {
                    let t = this.playbackController.getPlayback(e);
                    try {
                        this.playbackController.callIfUnblocked(() => t.toggleShuffle(), e);
                    } catch (e) {
                        t.hooks.afterError.promise(e);
                    }
                }
                setShuffle(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    try {
                        this.playbackController.callIfUnblocked(() => a.setShuffle(e), t);
                    } catch (e) {
                        a.hooks.afterError.promise(e);
                    }
                }
                updateFilterParams(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    try {
                        this.playbackController.callIfUnblocked(() => a.updateFilterParams(e), t);
                    } catch (e) {
                        a.hooks.afterError.promise(e);
                    }
                }
                bindPlayer(e) {
                    this.playbackController.getPlayback(e).bindPlayer();
                }
                unbindPlayer(e) {
                    this.playbackController.getPlayback(e).unbindPlayer();
                }
                setRepeatMode(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    try {
                        this.playbackController.callIfUnblocked(() => a.setRepeatMode(e), t);
                    } catch (e) {
                        a.hooks.afterError.promise(e);
                    }
                }
                removeAndLoadEntities(e) {
                    let { positions: t, playbackId: a, silent: r } = e,
                        i = this.playbackController.getPlayback(a);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            i.removeAndLoadEntities(t, r).catch((e) => {
                                i.hooks.afterError.promise(e);
                            }),
                        a,
                    );
                }
                remove(e) {
                    let t = this.playbackController.getPlayback(e.playbackId);
                    this.playbackController.callIfUnblocked(() => {
                        if (Array.isArray(e.positions)) return void t.remove(e.positions, e.silent);
                        Array.isArray(e.entityIds) && t.removeByEntityIds(e.entityIds, e.silent);
                    }, e.playbackId);
                }
                hide(e) {
                    let t = this.playbackController.getPlayback(e.playbackId);
                    this.playbackController.callIfUnblocked(() => {
                        if (Array.isArray(e.positions)) return void t.hide(e.positions, e.silent);
                        Array.isArray(e.entityIds) && t.hideByEntityIds(e.entityIds, e.silent);
                    }, e.playbackId);
                }
                inject(e) {
                    let { entitiesData: t, position: a, playbackId: r, silent: i, sourceContextData: s } = e,
                        n = this.playbackController.getPlayback(r),
                        o = s ? this.factory.createContext({ data: s }) : void 0;
                    this.playbackController.callIfUnblocked(() => n.inject({ entitiesData: t, position: a, silent: i, sourceContext: o }), r);
                }
                injectNext(e) {
                    let { entitiesData: t, playbackId: a, silent: r, sourceContextData: i } = e,
                        s = this.playbackController.getPlayback(a),
                        n = i ? this.factory.createContext({ data: i }) : void 0;
                    this.playbackController.callIfUnblocked(() => s.injectNext({ entitiesData: t, silent: r, sourceContext: n }), a);
                }
                injectLast(e) {
                    let { entitiesData: t, playbackId: a, silent: r, sourceContextData: i } = e,
                        s = this.playbackController.getPlayback(a),
                        n = i ? this.factory.createContext({ data: i }) : void 0;
                    this.playbackController.callIfUnblocked(() => s.injectLast({ entitiesData: t, silent: r, sourceContext: n }), a);
                }
                registerMediaPlayer(e) {
                    let { mediaPlayerParams: t, playbackId: a } = e;
                    this.playbackController.getPlayback(a).registerMediaPlayer(t);
                }
                setVideoCoreContainer(e) {
                    let { container: t, playbackId: a } = e;
                    this.playbackController.getPlayback(a).setVideoCoreContainer(t);
                }
                destroyVideoCore(e) {
                    this.playbackController.getPlayback(e).destroyVideoCore();
                }
                destroy() {
                    return Promise.allSettled(this.playbackController.availablePlaybacks.map((e) => e.hooks.beforeDestroy.promise()));
                }
                constructor(e) {
                    if (
                        ((0, x._)(this, 'factory', void 0),
                        (0, x._)(this, 'playbackController', void 0),
                        (this.factory = e.factory),
                        (this.playbackController = e.playbackController),
                        this.playbackController.createPlayback(A.MAIN, {
                            factory: e.factory,
                            mediaPlayerParams: e.mediaPlayerParams,
                            entityProvider: e.entityProvider,
                            playbackConfig: e.playbackConfig,
                            variables: e.variables,
                        }),
                        e.plugins)
                    ) {
                        let t = this.playbackController.getPlayback(A.MAIN);
                        for (let a of e.plugins) a.apply({ playback: t, hooks: t.hooks });
                    }
                }
            }
            var sr = a(53647),
                si = a(72288),
                ss = a(9630);
            let sn = (0, C.PA)(() => {
                ((e) => {
                    var t;
                    let { sonataState: a, continueListen: r } = (0, si.g)();
                    (0, T.useEffect)(() => {
                        var t, i, s, n, o, l, u, d;
                        if (!e || (!(null == (t = a.entityMeta) ? void 0 : t.isPodcast) && !(null == (i = a.entityMeta) ? void 0 : i.isAudiobook))) return;
                        let c = e.state.queueState.index.value;
                        e.state.queueState.order.value.length > 0 && 'number' == typeof c && r.saveTrackIndex(c);
                        let h = null == (s = e.state.currentContext.value) ? void 0 : s.data.meta;
                        if (
                            h &&
                            a.contextType &&
                            a.contextId &&
                            (r.saveTrack({ contextType: a.contextType, contextId: a.contextId, track: a.entityMeta }), a.entityMeta.isAudiobook)
                        ) {
                            if ('volumes' in h && h.volumes) {
                                let e,
                                    t = ((e, t) => {
                                        let a = !0;
                                        return (0, aC.A)(e).reduce((e, r) => {
                                            if (!r.durationMs) return e;
                                            if (r.id === t) {
                                                var i;
                                                return ((a = !1), e + ((null == (i = r.streamProgress) ? void 0 : i.endPositionSec) || 0));
                                            }
                                            return a ? e + r.durationMs / 1e3 : e;
                                        }, 0);
                                    })(h.volumes, a.entityMeta.id);
                                ('durationSec' in h && (e = h.durationSec),
                                    r.saveAlbumDuration(e),
                                    null == (l = r.trackTempStreamProgress) ||
                                        l.updateEndPositionSec((null == (o = r.track) || null == (n = o.streamProgress) ? void 0 : n.endPositionSec) || 0),
                                    null == (u = r.albumStreamProgress) || u.updateEndPositionSec(t));
                            }
                            'listeningFinished' in h && (null == (d = r.albumStreamProgress) || d.updateEverFinished(h.listeningFinished || !1));
                        }
                    }, [null == (t = a.entityMeta) ? void 0 : t.id, a.entityMeta, a.contextType, a.contextId, e, r]);
                })((0, ss.e)());
            });
            !(function (e) {
                ((e.PLAY = 'PLAY'), (e.PAUSE = 'PAUSE'), (e.MOVE_BACKWARD = 'MOVE_BACKWARD'), (e.MOVE_FORWARD = 'MOVE_FORWARD'));
            })(P || (P = {}));
            var so = a(18755),
                sl = a(85230),
                su = a(44181);
            class sd {
                async getMediaSource(e) {
                    let { entity: t } = e,
                        a = '';
                    return (t instanceof su.y && t.data.meta.src && (a = t.data.meta.src), Promise.resolve({ src: a }));
                }
            }
            var sc = a(91467);
            let sh = !1,
                sv = async () => {
                    if (sh) return;
                    let e = window.document.createElement('audio');
                    ((e.src =
                        'data:audio/mp3;base64,//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAADAAAC2QBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr///////////////////////////////////////////8AAAA8TEFNRTMuOThyBK8AAAAAAAAAADQgJAimTQABzAAAAtmIVtmVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sQZAAO4AAAf4AAAAgAAA/wAAABAoQDLmAAACBYgGYMAAAE+oH///////0WKFRVzjKnAmjp+XX9qP//////p0USaKtMwpjZNhNFyEM61QAAOAP////////nfSpMQU1FMy45OC4yqqr/+xBEDI/wAAB/gAAACAxgGaMAAAEAAAH+AAAAIAAAP8AAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7EGQoD/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq'),
                        e.load());
                    try {
                        (await e.play(), e.pause(), (sh = !0));
                    } catch (e) {}
                },
                sy = async () => sv();
            var sp = a(3629),
                sm = a(4086),
                sf = a(41928),
                sg = a(88797);
            let sb = (e, t) => t === iW.ADULT || !('disclaimers' in e.meta) || null === (0, sg.y)(e.meta.disclaimers);
            var sE = a(96706),
                s_ = a(51611),
                sS = a(65523),
                sA = a(12149),
                sP = a(47720);
            function sk(e) {
                let t = 'MobileSafari' === e.name || 'iOS' === e.OSFamily,
                    a = 'MacOS' === e.OSFamily && 'Safari' === e.name,
                    r = e.version ? Number(e.version.split('.')[0]) : void 0;
                return t
                    ? r && r >= 18
                        ? { transport: tW.o.ENCRAW, codecs: [tG.N.MP3, tG.N.AAC, tG.N.HEAAC, tG.N.AACMP4, tG.N.HEAACMP4] }
                        : { transport: tW.o.RAW, codecs: [tG.N.MP3] }
                    : a
                      ? r && r >= 18
                          ? { transport: tW.o.ENCRAW, codecs: [tG.N.MP3, tG.N.AAC, tG.N.HEAAC, tG.N.AACMP4, tG.N.HEAACMP4] }
                          : { transport: tW.o.ENCRAW, codecs: [tG.N.MP3, tG.N.AACMP4, tG.N.HEAACMP4] }
                      : { transport: tW.o.ENCRAW, codecs: [...i$.iy, ...i$.DM] };
            }
            var sI = (function (e) {
                    return ((e.HQ_PLUS = 'hqPlus'), (e.HQ = 'hq'), (e.NQ = 'nq'), (e.LQ = 'lq'), (e.PREVIEW = 'preview'), e);
                })({}),
                sC = a(33580),
                sT = a(97956),
                sR = a(20585),
                sx = a(7748),
                sD = a(78638),
                sw = a(34961),
                sO = a(53892),
                sN = a(15253),
                sM = a(72042);
            let sL = (e) => {
                let { audioLoader: t, children: a } = e;
                return ((0, T.use)(t), a);
            };
            var sF = a(18052);
            let sq = (0, C.PA)(() => {
                let e = (0, sF.S)(),
                    t = (0, sD.i)(),
                    { sonataState: a } = (0, si.g)();
                ((0, T.useEffect)(() => {
                    e.loadPresets();
                }, [e]),
                    (0, T.useEffect)(() => {
                        e.isAvailable &&
                            (null == t ? void 0 : t.equalizer.value) &&
                            (e.isEnabled
                                ? (e.currentPreset && t.equalizer.value.applyPreset((0, sE.HO)(e.currentPreset)), t.equalizer.value.enable())
                                : t.equalizer.value.disable());
                    }, [e.currentPreset, e.isEnabled, null == t ? void 0 : t.equalizer, a.areCoresRegistered, e.isAvailable]));
            });
            var sU = a(65840),
                sV = a(70787),
                sB = a(50987);
            let sK = () => {
                if (void 0 !== window.musicDesktop && R.NN) return window.musicDesktop.runtime.deviceHostname;
            };
            var sW = a(44702);
            let sG = (e) => {
                    let { isConnectionDisabled: t, isNetworkMonitoringEnabled: a, checkConnectionReasonRef: r } = e,
                        i = (0, sf.N)(),
                        s = (0, T.useRef)(null);
                    return (
                        (0, T.useEffect)(() => {
                            if (t || !a) return;
                            let e = i.get(sm.VR)();
                            s.current = e;
                            let n = e.subscribe((e) => {
                                if ('online' === e) {
                                    var t;
                                    null == (t = r.current) || t.call(r);
                                }
                            });
                            return () => {
                                (n(), e.dispose(), s.current === e && (s.current = null));
                            };
                        }, [r, i, t, a]),
                        { networkMonitorRef: s }
                    );
                },
                sY = (0, C.PA)((e) => {
                    let { isYnisonDisabled: t } = e,
                        { experiments: a, slam: r } = (0, si.g)(),
                        i = (0, sf.N)(),
                        s = (0, sM.M)(),
                        n = (0, sU.L)(() => !!t || (void 0 === r.isOfflineModeEnabled ? (0, sV.g)(i.get(sm.U2)) : r.isOfflineModeEnabled)),
                        o = a.checkExperiment(sT.z.WebNextYnisonActivityInterception, 'on'),
                        l = a.checkExperiment(sT.z.WebNextYnisonUseConnectionType, 'on'),
                        u = !o,
                        d = ((e) => {
                            let { isConnectionTypeEnabled: t, isShadow: a } = e;
                            if (t) return a ? I.Xt.SPECTATOR : I.Xt.STANDARD;
                        })({ isConnectionTypeEnabled: l, isShadow: u });
                    ((0, T.useEffect)(() => {
                        null !== s && s.updateVariables({ connectionType: d, isShadow: u });
                    }, [d, u, s]),
                        ((e) => {
                            let t = (0, sf.N)(),
                                { formatMessage: a } = (0, sB.A)(),
                                { experiments: r } = (0, si.g)(),
                                i = (0, T.useRef)(null),
                                s = (0, sM.M)(),
                                n = r.checkExperiment(sT.z.WebNextYnisonNetworkMonitoring, 'on');
                            (0, T.useEffect)(() => {
                                if (null === s) return;
                                let e = a({ id: 'ynison.desktop-device-title' }, { platformName: (0, sW.$)((0, sA.u)()), hostname: sK() });
                                s.updateDeviceInfo({ title: e });
                            }, [a, s]);
                            let { networkMonitorRef: o } = sG({
                                isConnectionDisabled: e.isConnectionDisabled,
                                isNetworkMonitoringEnabled: n,
                                checkConnectionReasonRef: i,
                            });
                            ((0, T.useEffect)(() => {
                                if (null === s) return;
                                if (e.isConnectionDisabled) return void s.connector.disconnect();
                                let a = () => {
                                    if (!document.hidden) {
                                        var e;
                                        (n && (null == (e = o.current) ? void 0 : e.getStatus()) === 'offline') ||
                                            s.connector.connect({ oauth: t.get(sm.QG).token, multiAuthUserId: t.get(sm.WA).getPassportUid() });
                                    }
                                };
                                i.current = a;
                                let r = s.stateController.on(
                                    I.p$.UPDATED,
                                    (e) => {
                                        s.isActive || e.prevState.active_device_id_optional !== s.deviceConfig.info.device_id || a();
                                    },
                                    'App',
                                );
                                return (
                                    document.addEventListener('visibilitychange', a),
                                    a(),
                                    () => {
                                        (r(), document.removeEventListener('visibilitychange', a), i.current === a && (i.current = null));
                                    }
                                );
                            }, [t, n, o, e.isConnectionDisabled, e.isYnisonActivityInterceptionEnabled, s]),
                                ((e) => {
                                    let t = (0, T.useRef)(0),
                                        { experiments: a } = (0, si.g)(),
                                        r = (0, sM.M)(),
                                        i = a.checkExperiment(sT.z.WebNextYnisonInactiveTimerDesktop, 'on'),
                                        s = a.getExperiment(sT.z.WebNextYnisonInactiveTimerDesktop);
                                    ((0, T.useEffect)(() => {
                                        if (!e.isEnabled || null === r) return;
                                        let { inactiveTimeoutMs: a, inactiveCheckIntervalMs: n } = (function (e) {
                                                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                                                    a = { inactiveTimeoutMs: 6e5, inactiveCheckIntervalMs: 3e4 };
                                                try {
                                                    var r, i, s, n;
                                                    if (
                                                        e &&
                                                        (null == (i = t.value) || null == (r = i.metadata) ? void 0 : r.inactiveTimeoutSec) &&
                                                        (null == (n = t.value) || null == (s = n.metadata) ? void 0 : s.inactiveCheckIntervalSec)
                                                    ) {
                                                        let e = Number(t.value.metadata.inactiveTimeoutSec),
                                                            a = Number(t.value.metadata.inactiveCheckIntervalSec);
                                                        if (!Number.isNaN(e) && !Number.isNaN(a)) return { inactiveTimeoutMs: 1e3 * e, inactiveCheckIntervalMs: 1e3 * a };
                                                    }
                                                    return a;
                                                } catch (e) {
                                                    return a;
                                                }
                                            })(i, s),
                                            o = setInterval(() => {
                                                let e = r.isActive,
                                                    i = Date.now() - t.current > a,
                                                    s = r.stateController.currentState.player_state.status.paused;
                                                e && i && s && r.becomePassive();
                                            }, n);
                                        return () => {
                                            clearInterval(o);
                                        };
                                    }, [e.isEnabled, i, s, r]),
                                        (0, T.useEffect)(() => {
                                            if (!e.isEnabled || null === r) return;
                                            let a = r.stateController.on(
                                                I.p$.UPDATED,
                                                (e) => {
                                                    var a, i;
                                                    ((null == (a = e.diff) ? void 0 : a.player_state) ||
                                                        ((null == (i = e.diff) ? void 0 : i.active_device_id_optional) && r.isActive)) &&
                                                        (t.current = Date.now());
                                                },
                                                'App',
                                            );
                                            return () => {
                                                a();
                                            };
                                        }, [e.isEnabled, r]));
                                })({ isEnabled: !e.isConnectionDisabled || !e.isYnisonActivityInterceptionEnabled }));
                        })({ isConnectionDisabled: n, isYnisonActivityInterceptionEnabled: o }),
                        (0, T.useEffect)(() => {
                            if (null === s || n || !o) return;
                            let e = s.stateController.on(
                                I.p$.UPDATED,
                                () => {
                                    var e, t;
                                    let a = (null == (t = s.stateController.fullState.diff.player_state) || null == (e = t.status) ? void 0 : e.paused) === !1;
                                    !s.isActive && a && s.interceptActivity();
                                },
                                'App',
                            );
                            return () => {
                                e();
                            };
                        }, [n, o, s]));
                }),
                sj = (0, C.PA)((e) => {
                    let { isYnisonDisabled: t } = e,
                        { slam: a } = (0, si.g)(),
                        r = (0, sf.N)(),
                        i = (0, ss.e)(),
                        s = r.get(sm.g5),
                        n = (0, sU.L)(() => !!t || (void 0 === a.isOfflineModeEnabled ? (0, sV.g)(r.get(sm.U2)) : a.isOfflineModeEnabled));
                    (((e) => {
                        let t = (0, sf.N)(),
                            { formatMessage: a } = (0, sB.A)(),
                            { experiments: r } = (0, si.g)(),
                            i = (0, T.useRef)(null),
                            s = t.get(sm.g5),
                            n = t.get(sm.QG).token,
                            o = t.get(sm.WA).getPassportUid(),
                            l = r.checkExperiment(sT.z.WebNextYnisonNetworkMonitoring, 'on');
                        (0, T.useEffect)(() => {
                            if (null === s) return;
                            let e = a({ id: 'ynison.desktop-device-title' }, { platformName: (0, sW.$)((0, sA.u)()), hostname: sK() });
                            s.updateDeviceInfo({ title: e });
                        }, [a, s]);
                        let { networkMonitorRef: u } = sG({ isConnectionDisabled: e.isConnectionDisabled, isNetworkMonitoringEnabled: l, checkConnectionReasonRef: i });
                        ((0, T.useEffect)(() => () => (null == s ? void 0 : s.disconnect()), [o, n, s]),
                            (0, T.useEffect)(() => {
                                if (null === s) return;
                                if (e.isConnectionDisabled) return void s.disconnect();
                                let t = () => {
                                    if (!document.hidden) {
                                        var e;
                                        (l && (null == (e = u.current) ? void 0 : e.getStatus()) === 'offline') || s.connect({ oauth: n, multiAuthUserId: o });
                                    }
                                };
                                return (
                                    (i.current = t),
                                    document.addEventListener('visibilitychange', t),
                                    t(),
                                    () => {
                                        (document.removeEventListener('visibilitychange', t), i.current === t && (i.current = null));
                                    }
                                );
                            }, [l, o, u, n, e.isConnectionDisabled, s]));
                    })({ isConnectionDisabled: n }),
                        (0, T.useEffect)(() => {
                            if (null !== s && !n)
                                return null == i
                                    ? void 0
                                    : i.state.playerState.status.onChange(
                                          (e) => {
                                              e !== D.MT.PLAYING || s.state.hasActiveDevice || s.interceptActivity();
                                          },
                                          { skipFirstChange: !0 },
                                      );
                        }, [n, i, s]));
                }),
                sz = (0, C.PA)((e) => {
                    let { isYnisonDisabled: t } = e,
                        { experiments: a } = (0, si.g)();
                    return a.checkExperiment(sT.z.WebNextYnisonV2, 'on') ? (0, k.jsx)(sj, { isYnisonDisabled: t }) : (0, k.jsx)(sY, { isYnisonDisabled: t });
                });
            var sQ = a(73596),
                sH = a(40753),
                sX = a(51814);
            let s$ = {
                [sX.f.CUSTOM]: {
                    id: sX.f.CUSTOM,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 0 },
                        { key: 170, value: 0 },
                        { key: 310, value: 0 },
                        { key: 600, value: 0 },
                        { key: 1e3, value: 0 },
                        { key: 3e3, value: 0 },
                        { key: 6e3, value: 0 },
                        { key: 12e3, value: 0 },
                        { key: 14e3, value: 0 },
                        { key: 16e3, value: 0 },
                    ],
                },
                [sX.f.DEFAULT]: {
                    id: sX.f.DEFAULT,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 0 },
                        { key: 170, value: 0 },
                        { key: 310, value: 0 },
                        { key: 600, value: 0 },
                        { key: 1e3, value: 0 },
                        { key: 3e3, value: 0 },
                        { key: 6e3, value: 0 },
                        { key: 12e3, value: 0 },
                        { key: 14e3, value: 0 },
                        { key: 16e3, value: 0 },
                    ],
                },
                [sX.f.CLASSICAL]: {
                    id: sX.f.CLASSICAL,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -0.5 },
                        { key: 170, value: -0.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -0.5 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: -0.5 },
                        { key: 6e3, value: -3.5 },
                        { key: 12e3, value: -3.5 },
                        { key: 14e3, value: -3.5 },
                        { key: 16e3, value: -4.5 },
                    ],
                },
                [sX.f.CLUB]: {
                    id: sX.f.CLUB,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -0.5 },
                        { key: 170, value: -0.5 },
                        { key: 310, value: 4 },
                        { key: 600, value: 2.5 },
                        { key: 1e3, value: 2.5 },
                        { key: 3e3, value: 2.5 },
                        { key: 6e3, value: 1.5 },
                        { key: 12e3, value: -0.5 },
                        { key: 14e3, value: -0.5 },
                        { key: 16e3, value: -0.5 },
                    ],
                },
                [sX.f.DANCE]: {
                    id: sX.f.DANCE,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 4.5 },
                        { key: 170, value: 3.5 },
                        { key: 310, value: 1 },
                        { key: 600, value: -0.5 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: -2.5 },
                        { key: 6e3, value: -3.5 },
                        { key: 12e3, value: -3.5 },
                        { key: 14e3, value: -0.5 },
                        { key: 16e3, value: -0.5 },
                    ],
                },
                [sX.f.BASS_BOOST]: {
                    id: sX.f.BASS_BOOST,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 4 },
                        { key: 170, value: 4.5 },
                        { key: 310, value: 4.5 },
                        { key: 600, value: 2.5 },
                        { key: 1e3, value: 0.5 },
                        { key: 3e3, value: -2 },
                        { key: 6e3, value: -4 },
                        { key: 12e3, value: -5 },
                        { key: 14e3, value: -5.5 },
                        { key: 16e3, value: -5.5 },
                    ],
                },
                [sX.f.BASS_AND_TREBLE_BOOST]: {
                    id: sX.f.BASS_AND_TREBLE_BOOST,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 3.5 },
                        { key: 170, value: 2.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -3.5 },
                        { key: 1e3, value: -2 },
                        { key: 3e3, value: 0.5 },
                        { key: 6e3, value: 4 },
                        { key: 12e3, value: 5.5 },
                        { key: 14e3, value: 6 },
                        { key: 16e3, value: 6 },
                    ],
                },
                [sX.f.TREBLE_BOOST]: {
                    id: sX.f.TREBLE_BOOST,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -4.5 },
                        { key: 170, value: -4.5 },
                        { key: 310, value: -4.5 },
                        { key: 600, value: -2 },
                        { key: 1e3, value: 1 },
                        { key: 3e3, value: 5.5 },
                        { key: 6e3, value: 8 },
                        { key: 12e3, value: 8 },
                        { key: 14e3, value: 8 },
                        { key: 16e3, value: 8 },
                    ],
                },
                [sX.f.SPEAKERS]: {
                    id: sX.f.SPEAKERS,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 2 },
                        { key: 170, value: 5.5 },
                        { key: 310, value: 2.5 },
                        { key: 600, value: -1.5 },
                        { key: 1e3, value: -1 },
                        { key: 3e3, value: 0.5 },
                        { key: 6e3, value: 2 },
                        { key: 12e3, value: 4.5 },
                        { key: 14e3, value: 6 },
                        { key: 16e3, value: 7 },
                    ],
                },
                [sX.f.LARGE_HALL]: {
                    id: sX.f.LARGE_HALL,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 5 },
                        { key: 170, value: 5 },
                        { key: 310, value: 2.5 },
                        { key: 600, value: 2.5 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: -2 },
                        { key: 6e3, value: -2 },
                        { key: 12e3, value: -2 },
                        { key: 14e3, value: -0.5 },
                        { key: 16e3, value: -0.5 },
                    ],
                },
                [sX.f.CONCERT]: {
                    id: sX.f.CONCERT,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -2 },
                        { key: 170, value: -0.5 },
                        { key: 310, value: 2 },
                        { key: 600, value: 2.5 },
                        { key: 1e3, value: 2.5 },
                        { key: 3e3, value: 2.5 },
                        { key: 6e3, value: 2 },
                        { key: 12e3, value: 1 },
                        { key: 14e3, value: 1 },
                        { key: 16e3, value: 1 },
                    ],
                },
                [sX.f.PARTY]: {
                    id: sX.f.PARTY,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 3.5 },
                        { key: 170, value: 3.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -0.5 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: -0.5 },
                        { key: 6e3, value: -0.5 },
                        { key: 12e3, value: -0.5 },
                        { key: 14e3, value: 3.5 },
                        { key: 16e3, value: 3.5 },
                    ],
                },
                [sX.f.POP]: {
                    id: sX.f.POP,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -0.5 },
                        { key: 170, value: 2 },
                        { key: 310, value: 3.5 },
                        { key: 600, value: 4 },
                        { key: 1e3, value: 2.5 },
                        { key: 3e3, value: -0.5 },
                        { key: 6e3, value: -1 },
                        { key: 12e3, value: -1 },
                        { key: 14e3, value: -0.5 },
                        { key: 16e3, value: -0.5 },
                    ],
                },
                [sX.f.REGGAE]: {
                    id: sX.f.REGGAE,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -0.5 },
                        { key: 170, value: -0.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -2.5 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: 3 },
                        { key: 6e3, value: 3 },
                        { key: 12e3, value: -0.5 },
                        { key: 14e3, value: -0.5 },
                        { key: 16e3, value: -0.5 },
                    ],
                },
                [sX.f.ROCK]: {
                    id: sX.f.ROCK,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 4 },
                        { key: 170, value: 2 },
                        { key: 310, value: -2.5 },
                        { key: 600, value: -4 },
                        { key: 1e3, value: -1.5 },
                        { key: 3e3, value: 2 },
                        { key: 6e3, value: 4 },
                        { key: 12e3, value: 5.5 },
                        { key: 14e3, value: 5.5 },
                        { key: 16e3, value: 5.5 },
                    ],
                },
                [sX.f.SKA]: {
                    id: sX.f.SKA,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: -1 },
                        { key: 170, value: -2 },
                        { key: 310, value: -2 },
                        { key: 600, value: -0.5 },
                        { key: 1e3, value: 2 },
                        { key: 3e3, value: 2.5 },
                        { key: 6e3, value: 4 },
                        { key: 12e3, value: 4.5 },
                        { key: 14e3, value: 5.5 },
                        { key: 16e3, value: 4.5 },
                    ],
                },
                [sX.f.SOFT]: {
                    id: sX.f.SOFT,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 2 },
                        { key: 170, value: 0.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -1 },
                        { key: 1e3, value: -0.5 },
                        { key: 3e3, value: 2 },
                        { key: 6e3, value: 4 },
                        { key: 12e3, value: 4.5 },
                        { key: 14e3, value: 5.5 },
                        { key: 16e3, value: 6 },
                    ],
                },
                [sX.f.SOFT_ROCK]: {
                    id: sX.f.SOFT_ROCK,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 2 },
                        { key: 170, value: 2 },
                        { key: 310, value: 1 },
                        { key: 600, value: -0.5 },
                        { key: 1e3, value: -2 },
                        { key: 3e3, value: -2.5 },
                        { key: 6e3, value: -1.5 },
                        { key: 12e3, value: -0.5 },
                        { key: 14e3, value: 1 },
                        { key: 16e3, value: 4 },
                    ],
                },
                [sX.f.TECHNO]: {
                    id: sX.f.TECHNO,
                    preamp: 1,
                    frequencies: [
                        { key: 60, value: 4 },
                        { key: 170, value: 2.5 },
                        { key: 310, value: -0.5 },
                        { key: 600, value: -2.5 },
                        { key: 1e3, value: -2 },
                        { key: 3e3, value: -0.5 },
                        { key: 6e3, value: 4 },
                        { key: 12e3, value: 4.5 },
                        { key: 14e3, value: 4.5 },
                        { key: 16e3, value: 4 },
                    ],
                },
            };
            var sJ = a(32298);
            let sZ = sH.gK.model('EqualizerFrequency', { key: sH.gK.number, value: sH.gK.number }),
                s0 = sH.gK.model('EqualizerPreset', { id: sH.gK.enumeration(Object.values(sX.f)), preamp: sH.gK.number, frequencies: sH.gK.array(sZ) }).actions((e) => ({
                    setPreamp(t) {
                        e.preamp = t;
                    },
                    setAmp(t, a) {
                        e.frequencies.forEach((e) => {
                            e.key === t && (e.value = a);
                        });
                    },
                })),
                s1 = sH.gK
                    .model('Equalizer', {
                        modal: sJ.q,
                        isAvailable: sH.gK.optional(sH.gK.boolean, !1),
                        isEnabled: sH.gK.boolean,
                        currentPreset: sH.gK.optional(s0, s$[sX.f.DEFAULT]),
                        customPreset: sH.gK.optional(s0, s$[sX.f.CUSTOM]),
                    })
                    .actions((e) => ({
                        setIsAvailable(t) {
                            e.isAvailable = t;
                        },
                        setEnabled(t) {
                            let { localStorage: a } = (0, sH._$)(e);
                            e.isEnabled = t;
                            let r = a.get(sN.c.EqualizerConfig);
                            a.set(sN.c.EqualizerConfig, { ...r, isEnabled: t, version: '6' });
                        },
                        loadPresets() {
                            let { localStorage: t } = (0, sH._$)(e),
                                a = t.get(sN.c.EqualizerConfig);
                            if (
                                ((null == a ? void 0 : a.version) !== '6' && (t.remove(sN.c.EqualizerConfig), (a = null)),
                                a && ((e.isEnabled = a.isEnabled), a.customPreset && (e.customPreset = (0, sH.wg)(a.customPreset)), a.lastPresetId))
                            ) {
                                if (a.lastPresetId === sX.f.CUSTOM) {
                                    e.currentPreset = (0, sH.o8)(e.customPreset);
                                    return;
                                }
                                let t = s$[a.lastPresetId];
                                e.currentPreset = s0.create(t);
                            }
                        },
                        changeCurrentPreset(t) {
                            let { localStorage: a } = (0, sH._$)(e),
                                r = a.get(sN.c.EqualizerConfig);
                            if ((a.set(sN.c.EqualizerConfig, { ...r, lastPresetId: t, version: '6' }), t === sX.f.CUSTOM)) {
                                e.currentPreset = (0, sH.o8)(e.customPreset);
                                return;
                            }
                            let i = s$[t];
                            e.currentPreset = s0.create(i);
                        },
                        changePreamp(t) {
                            let { localStorage: a } = (0, sH._$)(e),
                                r = (0, sH.dV)(e.currentPreset);
                            ((e.customPreset = (0, sH.wg)({ ...r, id: sX.f.CUSTOM })), e.customPreset.setPreamp(t), (e.currentPreset = (0, sH.o8)(e.customPreset)));
                            let i = a.get(sN.c.EqualizerConfig);
                            a.set(sN.c.EqualizerConfig, { ...i, customPreset: (0, sE.HO)(e.customPreset), lastPresetId: sX.f.CUSTOM, version: '6' });
                        },
                        changeAmp(t, a) {
                            let { localStorage: r } = (0, sH._$)(e),
                                i = (0, sH.dV)(e.currentPreset);
                            ((e.customPreset = (0, sH.wg)({ ...i, id: sX.f.CUSTOM })), e.customPreset.setAmp(t, a), (e.currentPreset = (0, sH.o8)(e.customPreset)));
                            let s = r.get(sN.c.EqualizerConfig);
                            r.set(sN.c.EqualizerConfig, { ...s, customPreset: (0, sE.HO)(e.customPreset), lastPresetId: sX.f.CUSTOM, version: '6' });
                        },
                    }));
            var s5 = a(16818);
            let s3 = (e) => {
                let { children: t } = e,
                    a = (0, sD.i)(),
                    r = (0, s5.Y)(),
                    [i] = (0, T.useState)(() => s1.create({ isEnabled: !1, modal: {} }, r));
                return (
                    (0, T.useEffect)(() => {
                        let e =
                            null == a
                                ? void 0
                                : a.equalizer.onChange((e) => {
                                      i.setIsAvailable(!!e);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [i, null == a ? void 0 : a.equalizer]),
                    (0, k.jsx)(sF.i.Provider, { value: i, children: t })
                );
            };
            class s8 {
                apply(e) {
                    let t = [],
                        a = () => {
                            for (let e of t.splice(0))
                                try {
                                    e();
                                } catch (e) {}
                        };
                    try {
                        var r;
                        for (let a of null != (r = this.params.notifications) ? r : []) {
                            let r = a.apply(e);
                            r && t.push(r);
                        }
                    } catch (e) {
                        throw (a(), e);
                    }
                    t.length > 0 && e.hooks.beforeDestroy.tap({ name: 'PlayerNotificationsPlugin', stage: 1 / 0 }, a);
                }
                constructor(e = {}) {
                    ((0, x._)(this, 'params', void 0), (this.params = e));
                }
            }
            let s4 = new Set(Object.values(O.R));
            function s2(e) {
                let { mediaConfigController: t, disclaimerModal: a, disclaimerModalState: r, canNotify: i = () => !0 } = e;
                return new s8({
                    notifications: [
                        (function (e) {
                            let { isEnabled: t, isAllowedByContentRestrictions: a, onRestrictedPlayback: r } = e,
                                i = new WeakSet();
                            return (function (e) {
                                let { subscribe: t, resolve: a, notify: r } = e;
                                return {
                                    apply(e) {
                                        let i = !0;
                                        try {
                                            let s = t(e, (t) => {
                                                if (i)
                                                    try {
                                                        let s = a(t, e);
                                                        i && void 0 !== s && r(s);
                                                    } catch (e) {}
                                            });
                                            return () => {
                                                ((i = !1), null == s || s());
                                            };
                                        } catch (e) {
                                            throw ((i = !1), e);
                                        }
                                    },
                                };
                            })({
                                subscribe: (e, t) => {
                                    let { hooks: a } = e;
                                    a.afterError.tap('ContentRestrictionNotification', t);
                                },
                                resolve: (e) => {
                                    if (!(e instanceof D.n1) || e.code !== D.jI.NO_PLAYABLE_ENTITY || i.has(e) || !t()) return;
                                    let r = (function (e, t) {
                                        for (let r of e) {
                                            var a;
                                            if (!s4.has(r.type)) continue;
                                            let { meta: e } = r;
                                            if ('available' in e && e.available && 'disclaimers' in e && (null == (a = e.disclaimers) ? void 0 : a.length) && !t(r))
                                                return e.disclaimers;
                                        }
                                    })(e.startWindow, a);
                                    return (r && i.add(e), r);
                                },
                                notify: r,
                            });
                        })({
                            isEnabled: () => i() && t.contentRestrictionMode.value === iW.CHILD,
                            isAllowedByContentRestrictions: (e) => sb(e, t.contentRestrictionMode.value),
                            onRestrictedPlayback: (e) => {
                                !a.isOpened && (r.setContentRestriction((0, sg.y)(e)), a.open());
                            },
                        }),
                    ],
                });
            }
            let s6 = !1,
                s7 = new Set([A.MAIN, sR.V.TRAILER, sR.V.PROMO_LANDING, sR.V.CLIP]);
            var s9 = a(28692);
            let ne = (e) => {
                    let { currentEntity: t, entityMetaId: a, progress: r, status: i } = e;
                    return !!t && !!a && !!r && String(t.data.meta.id) === String(a) && (i === D.MT.IDLE || !!(r.playId && t.playId && r.playId === t.playId));
                },
                nt = null,
                na = null,
                nr = null,
                ni = null,
                ns = null,
                nn = null,
                no = null,
                nl = null,
                nu = null,
                nd = null,
                nc = null,
                nh = [sN.c.YmPlayerQuality, sN.c.YmPlayerShuffle, sN.c.YmPlayerPrevVolume, sN.c.YmPlayerVolume, sN.c.YmPlayerRepeatMode, sN.c.CrossFadeMode],
                nv = (e) => {
                    var t;
                    let { children: r, quality: i, withPromoLandingPlayback: s } = e,
                        n = (0, sf.N)(),
                        o = (0, sM.M)(),
                        l = n.get(sm.g5),
                        {
                            sonataState: u,
                            experiments: d,
                            library: c,
                            trailer: h,
                            user: v,
                            advert: y,
                            settings: p,
                            album: m,
                            fullscreenVideoPlayer: f,
                            disclaimerModalState: g,
                            modals: { disclaimerModal: b },
                            albumCPA: { isPlusCPAPlayerBarEnabled: E },
                            freeAccess: _,
                            slam: S,
                        } = (0, si.g)(),
                        A = (0, sw.s)(sO.n.PROMOLANDING, { throwOnAbsence: !1 }),
                        C = (0, sS.U)(),
                        x = n.get(sm.oo),
                        w = n.get(sm.QG),
                        O = n.get(sm.V4),
                        N = n.get(sm.qt),
                        M = (0, R.Ef)(O, (0, sA.u)()),
                        L = n.get(sm.P0),
                        { language: F } = (0, s_.h)(),
                        q = (0, sc.r)(),
                        U = (function () {
                            let { experiments: e } = (0, si.g)();
                            return (0, so.c)(() => {
                                var t, a, r;
                                let i = null == (t = e.getExperiment(sT.z.ABTestIds)) ? void 0 : t.group,
                                    { testids: s } = null != (r = null == (a = window.Ya.YaspAudioElement) ? void 0 : a.getExpConfig()) ? r : {};
                                return (0, sC.Vb)(s, i);
                            });
                        })(),
                        V = d.checkExperiment(sT.z.WebNextCrossMediaPlayer, 'on'),
                        B = !d.checkExperiment(sT.z.WebNextYnisonEnabled, 'on') || !v.isAuthorized || _.isFreeUser,
                        K = v.isAuthorized && !_.isFreeWebUser,
                        W = L.get(sp.qV),
                        Y = L.get(sp.W4),
                        j = !!W && !!x.get(sN.c.EnableMetricsPluginDebugMode),
                        z = !!W && !!x.get(sN.c.EnableYnisonMetricsDebugMode),
                        Q = (0, T.useMemo)(() => (nt || (nt = new iG(i)), nt), [i]);
                    (0, T.useEffect)(
                        () =>
                            ((e, t) =>
                                (0, sE.mJ)(
                                    () => (e.isContentRestrictionInitialized ? e.isContentRestrictionActive : void 0),
                                    (e) => {
                                        void 0 !== e && t.setContentRestrictionMode(e ? iW.CHILD : iW.ADULT);
                                    },
                                    { fireImmediately: !0 },
                                ))(p, Q),
                        [Q, p],
                    );
                    let H = (() => {
                            let e = (0, sf.N)(),
                                { experiments: t } = (0, si.g)(),
                                a = e.get(sm.V4),
                                r = a.player.yaspExpName,
                                i = a.player.yaspCandidateVersion;
                            return r && i && t.checkExperiment(r, 'on') ? i : a.player.yaspVersionStable;
                        })(),
                        X = (() => {
                            let e = (0, sf.N)(),
                                { experiments: t } = (0, si.g)(),
                                {
                                    player: { yaspSourceLimit: a },
                                } = e.get(sm.V4);
                            try {
                                var r;
                                let e = t.checkExperiment(sT.z.WebNextYaspSourceLimit, 'on'),
                                    i = t.getExperiment(sT.z.WebNextYaspSourceLimit);
                                if (e && (null == i || null == (r = i.value.metadata) ? void 0 : r.yaspSourceLimit)) {
                                    let e = Number(i.value.metadata.yaspSourceLimit);
                                    if (!Number.isNaN(e)) return e;
                                }
                                return a;
                            } catch (e) {
                                return a;
                            }
                        })(),
                        $ = (() => {
                            let { experiments: e } = (0, si.g)();
                            try {
                                var t, a;
                                if (!e.isExperimentActive(sT.z.WebNextYnisonRestoreMusicAsVibe)) return { enabled: !1 };
                                let r = Number(
                                    null == (a = e.getExperiment(sT.z.WebNextYnisonRestoreMusicAsVibe)) || null == (t = a.value.metadata)
                                        ? void 0
                                        : t.stateAgeThresholdMin,
                                );
                                return { enabled: !0, stateAgeThresholdMin: r };
                            } catch (e) {
                                return { enabled: !1 };
                            }
                        })(),
                        J = p.browserInfo,
                        Z = 'Safari' !== J.name && 'iOS' !== J.OSFamily,
                        ee = (null == J ? void 0 : J.isTouch) && E(m.id, null == (t = m.meta) ? void 0 : t.isNonMusic),
                        et = (0, T.useMemo)(
                            () =>
                                nr ||
                                (nr = new tR({
                                    useAnalyser: Z,
                                    useEqualizer: Z,
                                    useFade: !1,
                                    useCrossFade: V,
                                    crossFadeConfig: { useVolumeForAudioEffect: !Z, useWorker: !!window.Worker },
                                })),
                            [Z, V, Z],
                        ),
                        ea = (0, T.useMemo)(() => {
                            if (null !== ni) return ni;
                            let e = n.get(sm.gd);
                            return (ni = new tN({
                                advertModule: q,
                                afterTrackResource: n.get(sm.EN),
                                adsResource: e,
                                variables: {
                                    get enabled() {
                                        return !v.hasPlus;
                                    },
                                },
                            }));
                        }, [q, n, v.hasPlus]),
                        er = (0, T.useMemo)(() => {
                            if (nn) return nn;
                            let e = n.get(sm.qT),
                                { transport: t, codecs: a } = sk(J);
                            return (nn = new i6({
                                getFileInfoProviderParams: {
                                    resource: e,
                                    secretKey: M,
                                    mediaConfigController: Q,
                                    transport: t,
                                    codecs: a,
                                    variables: {
                                        get fromPromoLanding() {
                                            return !0;
                                        },
                                    },
                                    mediaSourceTtlMs: O.player.configVariablesPromoLandingPlayback.strmUrlsTtlMs,
                                },
                                vhMediaProviderParams: O.player.vhMediaProvider,
                            }));
                        }, [J, O.player.configVariablesPromoLandingPlayback.strmUrlsTtlMs, O.player.vhMediaProvider, n, Q, M]),
                        ei = (0, T.useMemo)(() => {
                            if (ns) return ns;
                            let e = n.get(sm.qT),
                                t = n.get(sm.DV),
                                { transport: a, codecs: r } = sk(J);
                            return (ns = new i6({
                                getFileInfoProviderParams: {
                                    resource: e,
                                    resourcesFileInfoResource: t,
                                    secretKey: M,
                                    mediaConfigController: Q,
                                    transport: a,
                                    codecs: r,
                                    variables: {
                                        get isMediaSourcePreloadEnabled() {
                                            return d.checkExperiment(sT.z.WebNextTracksPreload, 'on');
                                        },
                                        get isResourcesFileInfoEnabled() {
                                            return d.checkExperiment(sT.z.WebNextResourcesFileInfo, 'on');
                                        },
                                    },
                                    mediaSourceTtlMs: O.player.configVariablesMainPlayback.strmUrlsTtlMs,
                                },
                                vhMediaProviderParams: O.player.vhMediaProvider,
                            }));
                        }, [J, O.player.configVariablesMainPlayback.strmUrlsTtlMs, O.player.vhMediaProvider, n, d, Q, M]),
                        en = (0, T.useMemo)(() => no || (no = new st({ useExponentVolume: !0 })), []);
                    (0, T.useEffect)(() => {
                        q && en && (q.createAudioAdvertPlayback({ playbackController: en }), y.setIsAdvertPlaybackCreated(!0));
                    }, [y, q, en]);
                    let el = (0, T.useMemo)(
                            () =>
                                nl
                                    ? nl
                                    : (nl = new se({
                                          tracksResource: n.get(sm.Oo),
                                          clipsResource: n.get(sm.jQ),
                                          useTracksV2: () => d.checkExperiment(sT.z.WebNextNewTrackModelInPlayer, 'on'),
                                      })),
                            [n, d],
                        ),
                        eu = (0, T.useMemo)(() => {
                            if (nu) return nu;
                            let e = n.get(sm.Oo),
                                t = n.get(sm._1),
                                a = n.get(sm.ok),
                                r = n.get(sm.qN),
                                i = n.get(sm.tz),
                                s = n.get(sm.O9),
                                o = d.checkExperiment(sT.z.WebNextStoreDeferredVibeFeedbacks, 'on'),
                                l = d.checkExperiment(sT.z.WebNextDeleteDeferredVibeFeedbacksStore, 'on');
                            return (nu = new ti({
                                isAllowedByContentRestrictions: (e) => sb(e, Q.contentRestrictionMode.value),
                                contextFactoryParams: {
                                    logger: C,
                                    onSessionDiagnosticEvent: (e, t) => {
                                        null == nd || nd.recordSessionDiagnosticEvent(e, t);
                                    },
                                    deferredFeedbacksStore: o || l ? new tc() : void 0,
                                    variables: {
                                        vibe: {
                                            useWaveQueue: !0,
                                            get contentRestrictionMode() {
                                                return d.checkExperiment(sT.z.WebNextChildContentRestrictions, 'on') ? Q.contentRestrictionMode.value : void 0;
                                            },
                                            get sendFeedbacksWithTracks() {
                                                return d.checkExperiment(sT.z.WebNextSendVibeFeedbacksWithTracks, 'on');
                                            },
                                            get useTerminated() {
                                                return d.checkExperiment(sT.z.WebNextVibeTerminated, 'on');
                                            },
                                            multipleSessions: { sessionLifeTimeMin: O.player.sessionLifeTimeMin },
                                            get batchFeedbacksOnVibeSettingsChange() {
                                                return d.checkExperiment(sT.z.WebNextBatchFeedbacksOnVibeSettingsChange, 'on');
                                            },
                                            get sendRadioStartedOnVibeSettingsChange() {
                                                return d.checkExperiment(sT.z.WebNextSendRadioStartedOnVibeSettingsChange, 'on');
                                            },
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(sT.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                            get aiContentReductionEnabled() {
                                                return v.settings.aiContentReductionEnabled;
                                            },
                                            get enableStoredDeferredFeedbacks() {
                                                return o;
                                            },
                                            get shouldDeleteDeferredFeedbacksObjectStore() {
                                                return l;
                                            },
                                        },
                                    },
                                    tracksResource: e,
                                    usersResource: t,
                                    rotorResource: a,
                                    playlistResource: r,
                                    albumsResource: i,
                                    artistsResource: s,
                                },
                                entityFactoryParams: { likeStore: c },
                            }));
                        }, [O.player.sessionLifeTimeMin, n, d, c, C, Q, v]),
                        ed = (0, T.useMemo)(() => nc || (nc = new tV({ telemetryResource: n.get(sm.LC), ...O.player.telemetry })), [n, O.player.telemetry]),
                        ec = (0, T.useMemo)(() => {
                            if (!ei || !en || !el || !eu || !o) return null;
                            if (na) return na;
                            let e = n.get(sm.A4)({ credentials: 'include' }),
                                { configVariablesMainPlayback: t, configVariablesTrailerPlayback: a } = O.player,
                                r = n.get(sm.UB),
                                i = n.get(sm.Tq),
                                s = [new tB(r)];
                            i && s.push(new tK(i));
                            let c = d.checkExperiment(sT.z.WebNextOtelTechMetrics, 'on') ? n.get(sm.G4) : void 0,
                                y = {
                                    mediaConfigController: Q,
                                    transports: s,
                                    reporter: null != c ? c : void 0,
                                    logger: C,
                                    variables: {
                                        get enableDebugMode() {
                                            return j;
                                        },
                                    },
                                },
                                p = new ac({
                                    ...y,
                                    waveDuplicateDiagnostics: {
                                        getPuid: () => {
                                            let e = n.get(sm.WA).getPassportUid();
                                            return void 0 === e ? void 0 : String(e);
                                        },
                                    },
                                });
                            nd = p;
                            let m = [
                                new ah(Q.contentRestrictionMode),
                                s2({ mediaConfigController: Q, disclaimerModal: b, disclaimerModalState: g }),
                                new am({
                                    contentRestrictionMode: Q.contentRestrictionMode,
                                    variables: {
                                        get isAutoflowEnabled() {
                                            return K && !S.isOfflineModeEnabled;
                                        },
                                        get isVibeRepeatEnabled() {
                                            return !0;
                                        },
                                    },
                                }),
                                new af(),
                                new ag(),
                                new rt({
                                    httpClient: e,
                                    playsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, sl._)(),
                                                device: (0, sP.h)(),
                                                language: F,
                                                oauth: w.token,
                                                get multiAuthUserId() {
                                                    return n.get(sm.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: N,
                                    },
                                    variables: {
                                        get disableSendPlaysOnTrackStart() {
                                            return d.checkExperiment(sT.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                        },
                                        enableHeartbeats: !0,
                                        get shouldDeletePlaysObjectStore() {
                                            return d.checkExperiment(sT.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                        },
                                        get enableRemoveDuplicatePlays() {
                                            return d.checkExperiment(sT.z.WebNextRemoveDuplicatePlays, 'on');
                                        },
                                        get enableSendFadeFieldsInPlays() {
                                            return d.checkExperiment(sT.z.WebNextEnableSendFadeFieldsInPlays, 'on');
                                        },
                                        get enableSendOriginalContextInVibePlays() {
                                            return d.checkExperiment(sT.z.WebNextEnableSendOriginalContextInVibePlays, 'on');
                                        },
                                    },
                                    isCrossfadeEnabled: Q.isCrossfadeEnabled,
                                    store: new rs(),
                                }),
                                new rl({ browserName: J.name, browserVersion: J.version }),
                                new ru({ logger: C }),
                                new rd(Q.quality),
                                new rv({
                                    httpClient: e,
                                    streamsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, sl._)(),
                                                device: (0, sP.h)(),
                                                language: F,
                                                oauth: w.token,
                                                get multiAuthUserId() {
                                                    return n.get(sm.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: N,
                                    },
                                    variables: {
                                        get isEnabled() {
                                            return v.isAuthorized;
                                        },
                                    },
                                }),
                                new rm({
                                    variables: {
                                        get enabled() {
                                            return d.checkExperiment(sT.z.WebNextErrorAutoSkip, 'on');
                                        },
                                    },
                                }),
                                p,
                                new r_({
                                    mediaProvider: ei,
                                    mediaConfigController: Q,
                                    config: {
                                        entitiesToPreloadStrmUrlsCount: t.entitiesToPreloadStrmUrlsCount,
                                        entitiesToPreloadSourceCount: t.entitiesToPreloadSourceCount,
                                        preloadedSourcesMaxCount: t.preloadedSourcesMaxCount,
                                        strmUrlsTtlMs: t.strmUrlsTtlMs,
                                        bufferGoal: t.bufferGoal,
                                    },
                                    variables: {
                                        get isMediaSourcePreloadEnabled() {
                                            return d.checkExperiment(sT.z.WebNextTracksPreload, 'on');
                                        },
                                    },
                                }),
                                new rS({
                                    onTrailerPaused: () => {
                                        h.setIsManuallyPaused(!0);
                                    },
                                    onTrailerPlaying: () => {
                                        h.setIsManuallyPaused(!1);
                                    },
                                    playbackController: en,
                                    trailerPlaybackParams: {
                                        id: sR.V.TRAILER,
                                        plugins: [
                                            new tR({ useFade: Z, useSmartPreview: !0 }),
                                            new am({
                                                contentRestrictionMode: Q.contentRestrictionMode,
                                                variables: {
                                                    get isAutoflowEnabled() {
                                                        return !1;
                                                    },
                                                    get isVibeRepeatEnabled() {
                                                        return !1;
                                                    },
                                                },
                                            }),
                                            new ru({ logger: C }),
                                            new ag(),
                                            new ac(y),
                                            new rt({
                                                httpClient: e,
                                                playsResourceConfig: {
                                                    params: {
                                                        common: {
                                                            client: (0, sl._)(),
                                                            device: (0, sP.h)(),
                                                            language: F,
                                                            oauth: w.token,
                                                            get multiAuthUserId() {
                                                                return n.get(sm.WA).getPassportUid();
                                                            },
                                                        },
                                                    },
                                                    prefixUrl: N,
                                                },
                                                variables: {
                                                    get disableSendPlaysOnTrackStart() {
                                                        return d.checkExperiment(sT.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                                    },
                                                    enableHeartbeats: !0,
                                                    get shouldDeletePlaysObjectStore() {
                                                        return d.checkExperiment(sT.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                                    },
                                                },
                                                storePlaysProgressIntervalMs: 5e3,
                                                store: new rs(),
                                            }),
                                            new rP(),
                                        ],
                                        factory: eu,
                                        entityProvider: el,
                                        playbackConfig: {
                                            mediaElementErrorReloadCount: a.mediaElementErrorReloadCount,
                                            windowSize: a.windowSize,
                                            setupQueueWindowSize: a.setupQueueWindowSize,
                                        },
                                    },
                                }),
                                ea,
                                new rP(),
                            ];
                            if ((et && m.push(et), !B)) {
                                o.updateVariables({ enableDebugMode: z });
                                let e = new ir({
                                        onQueueDiagnosticEvent: p.recordYnisonQueueDiagnosticEvent,
                                        factory: eu,
                                        deviceConfig: o.deviceConfig,
                                        ynisonStateController: o.stateController,
                                        fallbackTypesQueueToVibe: [I.lv.UNSPECIFIED, I.lv.FM_RADIO, I.lv.VIDEO_WAVE, I.lv.LOCAL_TRACKS],
                                        variables: {
                                            get stopOnActivityLoss() {
                                                return d.checkExperiment(sT.z.WebNextYnisonActivityInterception, 'on');
                                            },
                                            get shouldApplyState() {
                                                return u.shouldApplyYnisonState;
                                            },
                                            get enableSendLimitedEntityListToYnison() {
                                                return d.checkExperiment(sT.z.WebNextEnableSendLimitedEntityListToYnison, 'on');
                                            },
                                            useWaveQueue: !0,
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(sT.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                            get restoreMusicAsVibe() {
                                                return $;
                                            },
                                        },
                                    }),
                                    t = new iL({
                                        factory: eu,
                                        ynisonController: l,
                                        deviceConfig: l.deviceConfig,
                                        fallbackTypesQueueToVibe: ['empty_queue', 'fm_radio_queue', 'video_wave_queue'],
                                        variables: {
                                            get shouldApplyState() {
                                                return u.shouldApplyYnisonState;
                                            },
                                        },
                                    }),
                                    a = new iU({
                                        deviceConfig: o.deviceConfig,
                                        ynisonStateController: o.stateController,
                                        variables: {
                                            get shouldApplyState() {
                                                return u.shouldApplyYnisonState;
                                            },
                                        },
                                    });
                                (m.push(a), d.checkExperiment(sT.z.WebNextYnisonV2, 'on') ? m.push(t) : m.push(e));
                            }
                            return (
                                m.push(
                                    new iB({
                                        factory: eu,
                                        platform: 'desktop',
                                        variables: {
                                            get enabled() {
                                                return K && !S.isOfflineModeEnabled;
                                            },
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(sT.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                        },
                                    }),
                                ),
                                ed &&
                                    m.push(
                                        new iK({
                                            telemetry: ed,
                                            get puid() {
                                                return v.puid;
                                            },
                                            yaspVersion: H,
                                            getTelemetryTestIds: U,
                                        }),
                                    ),
                                (na = new sa({
                                    factory: eu,
                                    playbackController: en,
                                    plugins: m,
                                    entityProvider: el,
                                    playbackConfig: {
                                        mediaElementErrorReloadCount: t.mediaElementErrorReloadCount,
                                        windowSize: t.windowSize,
                                        setupQueueWindowSize: t.setupQueueWindowSize,
                                    },
                                    variables: {
                                        get isSkipDebounceEnabled() {
                                            return d.checkExperiment(sT.z.WebNextEnableSkipDebounce, 'on');
                                        },
                                        get enableBurstDebounceDebugLogging() {
                                            return !!W && !!x.get(sN.c.EnableBurstDebounceDebugMode);
                                        },
                                    },
                                }))
                            );
                        }, [
                            ei,
                            g,
                            b,
                            N,
                            en,
                            el,
                            eu,
                            n,
                            O,
                            F,
                            w.token,
                            J.name,
                            J.version,
                            C,
                            Q,
                            Z,
                            ea,
                            et,
                            B,
                            ed,
                            K,
                            d,
                            v.isAuthorized,
                            v.puid,
                            j,
                            z,
                            h,
                            u.shouldApplyYnisonState,
                            $,
                            H,
                            U,
                            W,
                            x,
                            o,
                            l,
                            S,
                        ]);
                    (((e) => {
                        let t = (0, T.useCallback)(
                            (t) => {
                                switch (t) {
                                    case P.PLAY:
                                    case P.PAUSE:
                                        null == e || e.togglePause();
                                        break;
                                    case P.MOVE_BACKWARD:
                                        null == e || e.moveBackward();
                                        break;
                                    case P.MOVE_FORWARD:
                                        null == e || e.moveForward();
                                }
                            },
                            [e],
                        );
                        (0, T.useEffect)(() => {
                            var e;
                            return null == (e = window.musicDesktop) ? void 0 : e.player.onAction(t);
                        }, [t]);
                    })(ec),
                        ((e) => {
                            let {
                                    mediaProvider: t,
                                    playbackController: a,
                                    factory: r,
                                    entityProvider: i,
                                    mediaConfigController: s,
                                    isEnabled: n,
                                    isMetricsDebugEnabled: o,
                                    musicExternalApiPrefixUrl: l,
                                    browserInfo: u,
                                } = e,
                                d = (0, sf.N)(),
                                c = (0, sS.U)(),
                                { experiments: h } = (0, si.g)(),
                                { language: v } = (0, s_.h)();
                            if (!n || !a || !r || !t || !i || !s || s6) return;
                            let y = d.get(sm.QG),
                                p = d.get(sm.V4),
                                m = d.get(sm.A4)({ credentials: 'include' }),
                                { configVariablesPromoLandingPlayback: f } = p.player,
                                g = d.get(sm.UB),
                                b = d.get(sm.Tq),
                                E = [new tB(g)];
                            (b && E.push(new tK(b)),
                                null == a ||
                                    a.createPlayback(sR.V.PROMO_LANDING, {
                                        factory: r,
                                        entityProvider: i,
                                        playbackConfig: {
                                            mediaElementErrorReloadCount: f.mediaElementErrorReloadCount,
                                            windowSize: f.windowSize,
                                            setupQueueWindowSize: f.setupQueueWindowSize,
                                        },
                                    }));
                            let _ = a.getPlayback(sR.V.PROMO_LANDING);
                            for (let e of [
                                new am({
                                    contentRestrictionMode: s.contentRestrictionMode,
                                    variables: {
                                        get isAutoflowEnabled() {
                                            return !1;
                                        },
                                        get isVibeRepeatEnabled() {
                                            return !1;
                                        },
                                    },
                                }),
                                new af(),
                                new ag(),
                                new rt({
                                    httpClient: m,
                                    playsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, sl._)(),
                                                device: (0, sP.h)(),
                                                language: v,
                                                oauth: y.token,
                                                get multiAuthUserId() {
                                                    return d.get(sm.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: l,
                                    },
                                    variables: {
                                        get disableSendPlaysOnTrackStart() {
                                            return h.checkExperiment(sT.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                        },
                                        enableHeartbeats: !0,
                                        get shouldDeletePlaysObjectStore() {
                                            return h.checkExperiment(sT.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                        },
                                        get enablePartialPlayReporting() {
                                            return !0;
                                        },
                                    },
                                    store: new rs(),
                                }),
                                new rl({ browserName: u.name, browserVersion: u.version }),
                                new ru({ logger: c }),
                                new ac({
                                    mediaConfigController: s,
                                    transports: E,
                                    variables: {
                                        get enableDebugMode() {
                                            return o;
                                        },
                                    },
                                }),
                                new rP(),
                            ])
                                e.apply({ playback: _, hooks: _.hooks });
                            s6 = !0;
                        })({
                            isEnabled: !!s,
                            playbackController: en,
                            entityProvider: el,
                            factory: eu,
                            mediaConfigController: Q,
                            isNonSafariBrowser: Z,
                            isMetricsDebugEnabled: j,
                            musicExternalApiPrefixUrl: N,
                            browserInfo: J,
                            mediaProvider: er,
                        }),
                        ((e) => {
                            let { sonata: t, isEnabled: a } = e;
                            (0, T.useEffect)(() => {
                                a &&
                                    t &&
                                    ((window.sonataState = t.state),
                                    Object.defineProperty(window, 'sonataPlaybackStates', {
                                        configurable: !0,
                                        enumerable: !0,
                                        get() {
                                            let e = {};
                                            for (let a of t.playbackController.availablePlaybacks) {
                                                let t = a.getId();
                                                s7.has(t) && (e[t] = a.state);
                                            }
                                            return e;
                                        },
                                    }));
                            }, [a, t]);
                        })({ sonata: ec, isEnabled: !!Y }),
                        (0, T.useEffect)(() => {
                            ec &&
                                ei &&
                                er &&
                                ed &&
                                !u.areCoresRegistered &&
                                (Promise.all([a.e(4246), a.e(2551), a.e(9200)])
                                    .then(a.bind(a, 29200))
                                    .then((e) => {
                                        let { YaspCoreAdapter: t, YaspLoader: a, HlsCoreAdapter: r, HtmlAudioCoreAdapter: i } = e,
                                            n = new a({ logger: C, yaspTelemetry: ed, getTelemetryTestIds: U }),
                                            o = Z ? new r({ hlsErrorRetryLimit: O.player.hlsErrorRetryLimit }) : new i();
                                        (ec.registerMediaPlayer({
                                            mediaPlayerParams: { core: o, mediaProvider: ei, mediaPlayerType: 'audioMediaPlayer', contentType: G.e.HLS },
                                        }),
                                            q &&
                                                ec.registerMediaPlayer({
                                                    mediaPlayerParams: {
                                                        core: new i(),
                                                        mediaProvider: new sd(),
                                                        mediaPlayerType: 'audioMediaPlayer',
                                                        contentType: G.e.AUDIO,
                                                    },
                                                    playbackId: sR.V.ADVERT,
                                                }),
                                            ec.registerMediaPlayer({
                                                mediaPlayerParams: {
                                                    core: new i(),
                                                    mediaProvider: ei,
                                                    mediaPlayerType: 'audioMediaPlayer',
                                                    contentType: G.e.DOWNLOADED_AUDIO,
                                                },
                                            }),
                                            n
                                                .loadYasp({
                                                    version: H,
                                                    sourceLimit: X,
                                                    retryDelayMs: O.player.yaspLoadRetryDelayMs,
                                                    perfLogUrl: O.player.telemetry.perfLogUrl,
                                                })
                                                .then(() => {
                                                    let e,
                                                        a = n.getYaspAudioElement();
                                                    ((e = window.Worker ? new tg() : new tf()),
                                                        V
                                                            ? ec.registerMediaPlayer({
                                                                  mediaPlayerParams: {
                                                                      mediaPlayerType: 'crossMediaPlayer',
                                                                      mediaProvider: ei,
                                                                      ticker: e,
                                                                      contentType: G.e.AUDIO,
                                                                      core: new t({ yaspAudioElement: a, yaspTelemetry: ed }),
                                                                      additionalCore: new t({ yaspAudioElement: a, yaspTelemetry: ed }),
                                                                      config: { useVolumeForAudioEffect: !Z },
                                                                      variables: {
                                                                          get enableDebugLogging() {
                                                                              return !!W && !!x.get(sN.c.EnableCrossfadeDebugMode);
                                                                          },
                                                                      },
                                                                      isEnabled: Q.isCrossfadeEnabled,
                                                                  },
                                                              })
                                                            : ec.registerMediaPlayer({
                                                                  mediaPlayerParams: {
                                                                      mediaPlayerType: 'audioMediaPlayer',
                                                                      core: new t({ yaspAudioElement: a, yaspTelemetry: ed }),
                                                                      mediaProvider: ei,
                                                                      contentType: G.e.AUDIO,
                                                                  },
                                                              }),
                                                        ec.registerMediaPlayer({
                                                            mediaPlayerParams: {
                                                                core: new t({ yaspAudioElement: a }),
                                                                mediaProvider: ei,
                                                                mediaPlayerType: 'audioMediaPlayer',
                                                                contentType: G.e.AUDIO,
                                                            },
                                                            playbackId: sR.V.TRAILER,
                                                        }),
                                                        s &&
                                                            er &&
                                                            ec.registerMediaPlayer({
                                                                mediaPlayerParams: {
                                                                    core: new t({ yaspAudioElement: a }),
                                                                    mediaProvider: er,
                                                                    mediaPlayerType: 'audioMediaPlayer',
                                                                    contentType: G.e.AUDIO,
                                                                },
                                                                playbackId: sR.V.PROMO_LANDING,
                                                            }));
                                                })
                                                .catch((e) => {
                                                    C.error('[SonataProvider] Error trying to register media players', { error: e });
                                                }));
                                    }),
                                u.setCoresAsRegistered(!0));
                        }, [
                            q,
                            O.player.hlsErrorRetryLimit,
                            W,
                            H,
                            X,
                            Z,
                            C,
                            ei,
                            er,
                            ec,
                            u,
                            s,
                            n,
                            u.areCoresRegistered,
                            x,
                            ed,
                            V,
                            U,
                            O.player.yaspSourceLimit,
                            O.player.yaspLoadRetryDelayMs,
                            O.player.telemetry.perfLogUrl,
                            Q.isCrossfadeEnabled,
                        ]),
                        (0, T.useEffect)(() => {
                            a.e(5965)
                                .then(a.bind(a, 35965))
                                .then((e) => {
                                    let { loadVHPlayerSdk: t, VHPlayerCoreAdapter: a } = e;
                                    if (!ec || !ei || !en || !el || !eu) return;
                                    let r = new a({ hideAds: !0 }),
                                        { configVariablesMainPlayback: i } = O.player,
                                        s = async () =>
                                            t(O.player.vhPlayerSdkVersion)
                                                .then(() => {
                                                    en.createPlayback(sR.V.CLIP, {
                                                        mediaPlayerParams: { core: r, mediaProvider: ei, mediaPlayerType: 'videoMediaPlayer', contentType: G.e.CLIP },
                                                        entityProvider: el,
                                                        factory: eu,
                                                        playbackConfig: {
                                                            mediaElementErrorReloadCount: i.mediaElementErrorReloadCount,
                                                            windowSize: i.windowSize,
                                                            setupQueueWindowSize: i.setupQueueWindowSize,
                                                        },
                                                        syncVolumeWithMainPlayback: !0,
                                                    });
                                                    let e = en.getPlayback(sR.V.CLIP);
                                                    for (let t of [
                                                        s2({ mediaConfigController: Q, disclaimerModal: b, disclaimerModalState: g, canNotify: () => f.modal.isOpened }),
                                                        new am({
                                                            contentRestrictionMode: Q.contentRestrictionMode,
                                                            variables: {
                                                                get isAutoflowEnabled() {
                                                                    return !1;
                                                                },
                                                                get isVibeRepeatEnabled() {
                                                                    return !1;
                                                                },
                                                            },
                                                        }),
                                                        new ag(),
                                                        ea,
                                                    ])
                                                        t.apply({ playback: e, hooks: e.hooks });
                                                    u.setIsVHCoreRegistered(!0);
                                                })
                                                .catch(() => {
                                                    setTimeout(s, 1e3);
                                                });
                                    s();
                                });
                        }, [ea, O.player, n, b, g, el, eu, f, Q, ei, en, ec, u, v.hasPlus]),
                        ((e) => {
                            let { sonata: t } = e,
                                a = (0, so.c)((e) => {
                                    var t;
                                    let { isPlaying: a, canMoveBackward: r, canMoveForward: i } = e;
                                    null == (t = window.musicDesktop) || t.player.reportState({ isPlaying: a, canMoveBackward: r, canMoveForward: i });
                                });
                            (0, T.useEffect)(() => {
                                let e,
                                    r,
                                    i =
                                        null == t
                                            ? void 0
                                            : t.state.playerState.status.onChange((e) => {
                                                  e && a({ isPlaying: e === D.MT.PLAYING });
                                              }),
                                    s =
                                        null == t
                                            ? void 0
                                            : t.state.currentContext.onChange(() => {
                                                  var i, s;
                                                  (null == e || e(),
                                                      null == r || r(),
                                                      (e =
                                                          null == t || null == (i = t.state.currentContext.value)
                                                              ? void 0
                                                              : i.availableActions.moveBackward.onChange((e) => {
                                                                    a({ canMoveBackward: !!e });
                                                                })),
                                                      (r =
                                                          null == t || null == (s = t.state.currentContext.value)
                                                              ? void 0
                                                              : s.availableActions.moveForward.onChange((e) => {
                                                                    a({ canMoveForward: !!e });
                                                                })));
                                              });
                                return () => {
                                    (null == i || i(), null == s || s(), null == e || e(), null == r || r());
                                };
                            }, [a, null == t ? void 0 : t.state.currentContext, null == t ? void 0 : t.state.playerState.status]);
                        })({ sonata: ec }),
                        ((e) => {
                            let { sonata: t } = e,
                                { sonataState: a } = (0, si.g)();
                            (0, T.useEffect)(() => {
                                let e =
                                    null == t
                                        ? void 0
                                        : t.state.queueState.currentEntity.onChange((e) => {
                                              if (null == e ? void 0 : e.context.data) {
                                                  if ('filter' in e.context.data) {
                                                      let t = null == e ? void 0 : e.context.data.filter;
                                                      a.setPlaylistFilter(t);
                                                  }
                                                  (null == e ? void 0 : e.context.data.type) === es.K.Vibe && a.setPlaylistFilter(void 0);
                                              }
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [null == t ? void 0 : t.state.queueState.currentEntity, a]);
                        })({ sonata: ec }),
                        ((e) => {
                            let { sonata: t, playbackId: a, withStorage: r, sonataState: i } = e,
                                s = (0, sf.N)().get(sm.oo);
                            (0, T.useEffect)(() => {
                                var e, n;
                                let o, l, u, d, c, h;
                                if (!t) return;
                                let v = s.get(sN.c.YmPlayerVolume);
                                ((o = 'number' != typeof v || isNaN(v) ? 1 : v),
                                    t.setExponentVolume(o),
                                    t.setExponentVolume(o, sR.V.TRAILER),
                                    a && t.setExponentVolume(o, a));
                                let y = t.getState(a).queueState.currentEntity.onChange((e) => {
                                        let t = null == e ? void 0 : e.context,
                                            a = null == t ? void 0 : t.data.type,
                                            r = null == t ? void 0 : t.data.meta.id,
                                            s = null == e ? void 0 : e.entity;
                                        (i.setIsSoundscapeAlbumContext((0, te.F)(t) && eo(t)), s && i.setEntityMeta(s), a && i.setContextType(a), r && i.setContextId(r));
                                    }),
                                    p = t.getState(a).playerState.status.onChange((e) => {
                                        e && i.setStatus(e);
                                    }),
                                    m = t.getState(a).currentContext.onChange(() => {
                                        var e, n, o, v, y, p;
                                        if ((null == l || l(), null == u || u(), null == d || d(), null == c || c(), null == h || h(), r)) {
                                            let e = null != (p = s.get(sN.c.YmPlayerRepeatMode)) ? p : s9.pM.NONE;
                                            t.setRepeatMode(e, a);
                                            let r = !!s.get(sN.c.YmPlayerShuffle);
                                            t.setShuffle(r, a);
                                        }
                                        ((l =
                                            null == (e = t.getState(a).currentContext.value)
                                                ? void 0
                                                : e.availableActions.moveBackward.onChange((e) => {
                                                      i.setCanMoveBackward(!!e);
                                                  })),
                                            (u =
                                                null == (n = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : n.availableActions.moveForward.onChange((e) => {
                                                          i.setCanMoveForward(!!e);
                                                      })),
                                            (d =
                                                null == (o = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : o.availableActions.repeat.onChange((e) => {
                                                          'boolean' == typeof e && i.setCanChangeRepeatMode(e);
                                                      })),
                                            (c =
                                                null == (v = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : v.availableActions.shuffle.onChange((e) => {
                                                          'boolean' == typeof e && i.setCanShuffle(e);
                                                      })),
                                            (h =
                                                null == (y = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : y.availableActions.speed.onChange((e) => {
                                                          'boolean' == typeof e && (i.setCanSpeed(e), e || t.setSpeed(1, a));
                                                      })));
                                    }),
                                    f =
                                        null == (e = t.getState(a).playerState)
                                            ? void 0
                                            : e.progress.onChange((e) => {
                                                  var r, s;
                                                  if (!e) return;
                                                  (i.setPosition(e.position), i.setDuration(e.duration));
                                                  let n = t.getState(a);
                                                  ne({
                                                      currentEntity: null == (r = n.queueState.currentEntity.value) ? void 0 : r.entity,
                                                      entityMetaId: null == (s = i.entityMeta) ? void 0 : s.id,
                                                      progress: e,
                                                      status: n.playerState.status.value,
                                                  }) && i.syncEntityStreamProgress(e.position);
                                              }),
                                    g =
                                        null == (n = t.getState(a).playerState)
                                            ? void 0
                                            : n.event.onChange(
                                                  (e) => {
                                                      var r, s;
                                                      if (e !== D.Iu.SET_PROGRESS) return;
                                                      let n = t.getState(a),
                                                          o = n.playerState.progress.value;
                                                      ne({
                                                          currentEntity: null == (r = n.queueState.currentEntity.value) ? void 0 : r.entity,
                                                          entityMetaId: null == (s = i.entityMeta) ? void 0 : s.id,
                                                          progress: o,
                                                          status: n.playerState.status.value,
                                                      }) && i.syncEntityStreamProgress(o.position, { allowZeroPosition: !0 });
                                                  },
                                                  { skipFirstChange: !0 },
                                              ),
                                    b = t.getState(a).playerState.volume.onChange(() => {
                                        let e = t.getState(a).playerState.exponentVolume.value;
                                        (i.setVolume(e), r && s.set(sN.c.YmPlayerVolume, e, { expires: 365 }));
                                    }),
                                    E = t.getState(a).queueState.repeat.onChange((e) => {
                                        e && (i.setRepeatMode(e), r && s.set(sN.c.YmPlayerRepeatMode, e, { expires: 365 }));
                                    }),
                                    _ = t.getState(a).queueState.shuffle.onChange((e) => {
                                        'boolean' == typeof e && (i.setShuffle(e), r && s.set(sN.c.YmPlayerShuffle, e, { expires: 365 }));
                                    });
                                return () => {
                                    (null == y || y(),
                                        null == p || p(),
                                        null == m || m(),
                                        null == b || b(),
                                        null == E || E(),
                                        null == d || d(),
                                        null == c || c(),
                                        null == _ || _(),
                                        null == f || f(),
                                        null == g || g(),
                                        null == l || l(),
                                        null == u || u(),
                                        null == h || h());
                                };
                            }, [a, t, i, s, r]);
                        })({ sonata: ec, playbackId: s ? sR.V.PROMO_LANDING : void 0, withStorage: !s, sonataState: s && (null == A ? void 0 : A.state) ? A.state : u }));
                    let eh = (0, T.useCallback)(() => {
                        if (!v.isAuthorized || _.isFreeDesktopUser || ee || _.limitedFreePlayback) return t0.e.PREVIEW;
                        if (_.isFreeWebUser) return t0.e.EFFICIENT;
                        let e = x.get(sN.c.YmPlayerQuality);
                        if (e) {
                            if (Object.values(sI).includes(e)) {
                                let t = (function (e) {
                                    switch (e) {
                                        case sI.HQ_PLUS:
                                            return t0.e.HIGH_QUALITY;
                                        case sI.HQ:
                                            return t0.e.BALANCED;
                                        case sI.NQ:
                                        case sI.LQ:
                                            return t0.e.EFFICIENT;
                                        default:
                                            return t0.e.BALANCED;
                                    }
                                })(e);
                                return (x.set(sN.c.YmPlayerQuality, t, { expires: 365 }), t);
                            }
                            return e;
                        }
                        return (x.set(sN.c.YmPlayerQuality, t0.e.BALANCED, { expires: 365 }), t0.e.BALANCED);
                    }, [x, _.isFreeDesktopUser, _.isFreeWebUser, _.limitedFreePlayback, v.isAuthorized, ee]);
                    return (
                        (0, T.useEffect)(
                            () => (
                                s &&
                                    (null == ec || ec.stop(),
                                    Object.values(sR.V).forEach((e) => {
                                        e !== sR.V.PROMO_LANDING && (null == ec || ec.stop(e));
                                    })),
                                () => {
                                    s && (null == ec || ec.stop(sR.V.PROMO_LANDING));
                                }
                            ),
                            [ec, s],
                        ),
                        (0, T.useEffect)(() => {
                            s || (Q.setQuality(eh()), u.setQuality(eh()));
                        }, [Q, eh, u, s]),
                        (0, T.useEffect)(() => {
                            let e = x.get(sN.c.CrossFadeMode),
                                t = !!V && (null == e || e);
                            (x.set(sN.c.CrossFadeMode, t, { expires: 365 }), (Q.isCrossfadeEnabled.value = t));
                        }, [Q, u, x, V]),
                        (0, T.useEffect)(() => {
                            (0, sr.Bx)(x, nh);
                        }, [x]),
                        (0, k.jsx)(sx.c.Provider, {
                            value: Q,
                            children: (0, k.jsxs)(ss.G.Provider, {
                                value: ec,
                                children: [
                                    (0, k.jsx)(sn, {}),
                                    (0, k.jsx)(sz, { isYnisonDisabled: B }),
                                    (0, k.jsx)(sD.W.Provider, { value: et, children: (0, k.jsxs)(s3, { children: [(0, k.jsx)(sq, {}), r] }) }),
                                ],
                            }),
                        })
                    );
                },
                ny = (0, C.PA)((e) => {
                    let { children: t, quality: a, ...r } = e,
                        i = sy();
                    return (0, k.jsx)(T.Suspense, {
                        fallback: (0, k.jsx)(sQ.AppSuspenseLoader, {}),
                        children: (0, k.jsx)(sL, { audioLoader: i, children: (0, k.jsx)(nv, { quality: a, ...r, children: t }) }),
                    });
                });
        },
        99305: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => r });
            var r = (function (e) {
                return (
                    (e.TRACKS_COUNT = 'tracksCount'),
                    (e.TRACK_DOWNLOAD = 'trackDownload'),
                    (e.TRACK_DELETE = 'trackDelete'),
                    (e.MY_FAVORITES_PLAYLIST_DOWNLOAD = 'myFavoritesPlaylistDownload'),
                    (e.MY_FAVORITES_PLAYLIST_DELETE = 'myFavoritesPlaylistDelete'),
                    e
                );
            })({});
        },
        99344: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Playlist;
            }
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9177, 2722, 4505, 6488, 4647, 3089, 4262, 6706, 4771, 4487, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5854, 2284, 5232, 9306, 2837, 1223, 3881, 5660,
                4533, 8776, 9673, 5200, 1424, 6820, 219, 9622, 1699, 540, 2499, 7161, 763, 2670, 7358,
            ],
            () => e((e.s = 44881)),
        ),
            (_N_E = e.O()));
    },
]);

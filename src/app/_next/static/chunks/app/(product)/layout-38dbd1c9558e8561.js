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
        4685: (e, t, a) => {
            'use strict';
            (a.d(t, { R: () => o }), a(30282));
            var r = a(12149),
                i = a(44702),
                s = a(55956);
            let n = { WINDOWS: '95673843', MACOS: '95673848', LINUX: '98548790', WEB: '95673834' },
                o = () => {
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
            a.d(t, { WebInitializer: () => d });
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
                d = (e) => {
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
        8395: (e, t, a) => {
            'use strict';
            a.d(t, { WithBlockFullscreen: () => A });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(50987);
            a(30282);
            var o = a(58390),
                l = a(7356),
                d = a(15816),
                u = a(65338),
                c = a(17392),
                h = a(96817),
                v = a(29504),
                y = a(34227),
                p = a(4086),
                m = a(41928),
                f = a(72288),
                g = a(97956),
                b = a(24052),
                E = a.n(b);
            let S = (0, i.PA)((e) => {
                    var t, a, i, l;
                    let { isAuthorizedUser: u = !1 } = e,
                        { formatMessage: b } = (0, n.A)(),
                        S = (0, o.useRouter)(),
                        {
                            experiments: P,
                            settings: { isMobile: A },
                        } = (0, f.g)(),
                        _ = (0, m.N)().get(p.QG);
                    (0, d.u)();
                    let k = P.getExperiment(g.z.WebNextBlockFullscreen),
                        I = null == k || null == (t = k.value) ? void 0 : t.metadata,
                        C = (0, s.useCallback)(() => {
                            _.authorizationUrl && S.push(_.authorizationUrl);
                        }, [_.authorizationUrl, S]),
                        R = (0, s.useCallback)(() => {
                            var e;
                            let t = new URLSearchParams({
                                    origin: 'music_button-header',
                                    retpath: encodeURIComponent('https://music.yandex.ru/settings?reqid=527383194170610471317084142111361467&from-passport'),
                                }),
                                a = (null == I || null == (e = I.redirectButton) ? void 0 : e.link) || _.getAuthorizationUrlWithParams(t);
                            a && window.open(a, '_self', 'noreferrer noopener');
                        }, [_, null == I || null == (a = I.redirectButton) ? void 0 : a.link]),
                        T = (null == I || null == (i = I.redirectButton) ? void 0 : i.text) || b({ id: 'snegir.redirect-button-text' }),
                        x = (null == I || null == (l = I.authButton) ? void 0 : l.text) || b({ id: 'snegir.auth-button-text' }),
                        D = (0, s.useMemo)(
                            () =>
                                u
                                    ? (0, r.jsx)(h.$, {
                                          onClick: R,
                                          className: E().button,
                                          role: 'link',
                                          color: 'primary',
                                          size: 'l',
                                          radius: 'xxxl',
                                          'data-test-id': c.Xk.block.BLOCK_PAGE_REDIRECT_BUTTON,
                                          children: T,
                                      })
                                    : (0, r.jsx)(h.$, {
                                          onClick: C,
                                          className: E().button,
                                          role: 'link',
                                          color: 'primary',
                                          size: 'l',
                                          radius: 'xxxl',
                                          'data-test-id': c.Xk.block.BLOCK_PAGE_LOGIN_BUTTON,
                                          children: x,
                                      }),
                            [u, C, x, R, T],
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
                                            (0, r.jsx)(v.DZ, {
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
                P = (e) => {
                    let { isAuthorizedUser: t } = e;
                    return (0, r.jsx)(u.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: l.AppScreen.SnegirScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        children: (0, r.jsx)(S, { isAuthorizedUser: t }),
                    });
                },
                A = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { experiments: a, user: i } = (0, f.g)();
                    return a.checkExperiment(g.z.WebNextBlockFullscreen, 'on') || !i.isServiceAvailable
                        ? i.isAuthorized
                            ? (0, r.jsx)(P, { isAuthorizedUser: !0 })
                            : (0, r.jsx)(P, {})
                        : t;
                });
        },
        8962: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => s });
            var r = a(51235),
                i = a(80989);
            let s = (e, t) => (0, r.A)((0, i.f)(e), (0, i.f)(t));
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
        11105: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { O: () => r }),
                (function (e) {
                    ((e.RADIO_STARTED = 'radioStarted'),
                        (e.TRACK_STARTED = 'trackStarted'),
                        (e.TRACK_FINISHED = 'trackFinished'),
                        (e.SKIP = 'skip'),
                        (e.SKIP_FAILED = 'skipFailed'),
                        (e.LIKE = 'like'),
                        (e.DISLIKE = 'dislike'),
                        (e.AD = 'ad'),
                        (e.JINGLE = 'jingle'),
                        (e.UNLIKE = 'unlike'),
                        (e.UNDISLIKE = 'undislike'),
                        (e.COMBINED_QUEUE_STARTED = 'combinedQueueStarted'),
                        (e.PLAYABLE_ITEM_STARTED = 'playableItemStarted'),
                        (e.PLAYABLE_ITEM_FINISHED = 'playableItemFinished'),
                        (e.PLAYABLE_ITEM_SKIP = 'playableItemSkip'),
                        (e.PLAYABLE_ITEM_LIKE = 'playableItemLike'),
                        (e.PLAYABLE_ITEM_DISLIKE = 'playableItemDislike'),
                        (e.PLAYABLE_ITEM_UNLIKE = 'playableItemUnlike'),
                        (e.PLAYABLE_ITEM_UNDISLIKE = 'playableItemUndislike'));
                })(r || (r = {})));
        },
        11673: (e, t, a) => {
            'use strict';
            a.d(t, { SettingsInitializer: () => d });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(12149),
                l = a(72288);
            let d = (0, r.PA)((e) => {
                let { browserInfo: t } = e,
                    a = (0, n.N)(),
                    { settings: r } = (0, l.g)(),
                    d = (0, o.u)(),
                    u = a.get(s.vg);
                (r.setBrowserInfo(t),
                    d && r.setPlatform(d),
                    (0, i.useLayoutEffect)(() => {
                        (r.initializeLiteVersionMode(), r.initializeCustomPlayerThumb());
                    }, []),
                    (0, i.useEffect)(() => {
                        r.liteVersionMode && u.count(r.liteVersionMode, 'liteVersionMode');
                    }, [u, r.liteVersionMode]));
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
        17055: (e, t, a) => {
            'use strict';
            a.d(t, { b: () => i });
            var r = a(44349);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.R.Music;
            }
        },
        17218: (e, t, a) => {
            'use strict';
            a.d(t, { WithUserAccess: () => C });
            var r = a(88800),
                i = a(84961),
                s = a(30282),
                n = a(65724),
                o = a(53548),
                l = a(74648),
                d = a(17392),
                u = a(96817),
                c = a(95694),
                h = a(73170),
                v = a(29504),
                y = a(34227),
                p = a(2946),
                m = a(4086),
                f = a(41928),
                g = a(53643),
                b = a(37670),
                E = a(95210),
                S = a(72288),
                P = a(72131),
                A = a(7628),
                _ = a(63326),
                k = a.n(_);
            let I = (0, i.PA)((e) => {
                    let { showLoginButton: t = !1, showUserProfile: i = !1, withOffer: s = !1 } = e,
                        _ = (0, f.N)(),
                        {
                            settings: { isMobile: I },
                        } = (0, S.g)(),
                        C = (0, g.j)(),
                        R = _.get(m.V4),
                        T = (0, P._)(R.webHost),
                        x = (0, o.useMemo)(() => (I ? a(6456).A.src : a(7340).A.src), [I]),
                        D = (0, o.useCallback)(() => {
                            let e = 'https://'.concat(T, '/pay');
                            window.open(e, '_blank', 'noreferrer noopener');
                        }, [T]);
                    (0, b.J)(!0);
                    let w = (0, o.useMemo)(
                            () =>
                                s
                                    ? (0, r.jsx)(v.DZ, {
                                          variant: 'h1',
                                          size: 'xl',
                                          weight: 'bold',
                                          className: k().text,
                                          children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-header' }),
                                      })
                                    : (0, r.jsx)(v.DZ, {
                                          variant: 'h1',
                                          size: 'xxl',
                                          weight: 'bold',
                                          className: k().text,
                                          children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-header', values: { br: (0, r.jsx)('br', {}) } }),
                                      }),
                            [s],
                        ),
                        M = (0, o.useMemo)(
                            () =>
                                s
                                    ? (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(v.HL, {
                                                  variant: 'span',
                                                  type: 'text',
                                                  size: 'l',
                                                  className: k().offerText,
                                                  children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-text' }),
                                              }),
                                              (0, r.jsx)(h.q, {
                                                  children: (0, r.jsx)(v.DZ, { variant: 'h2', children: (0, r.jsx)(l.A, { id: 'welcome-page.offer-text' }) }),
                                              }),
                                          ],
                                      })
                                    : (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(v.HL, {
                                                  variant: 'span',
                                                  type: 'text',
                                                  size: 'l',
                                                  className: k().text,
                                                  children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-text', values: { br: (0, r.jsx)('br', {}) } }),
                                              }),
                                              (0, r.jsx)(h.q, {
                                                  children: (0, r.jsx)(v.DZ, {
                                                      variant: 'h2',
                                                      children: (0, r.jsx)(l.A, { id: 'welcome-page.not-auth-text', values: { br: (0, r.jsx)('br', {}) } }),
                                                  }),
                                              }),
                                          ],
                                      }),
                            [s],
                        ),
                        O = (0, o.useMemo)(
                            () =>
                                t
                                    ? (0, r.jsx)(A.H, { size: 'm', className: k().loginButton })
                                    : s
                                      ? (0, r.jsx)(u.$, {
                                            onClick: D,
                                            className: (0, n.$)(k().offerButton, k().offerButton_important),
                                            role: 'link',
                                            color: 'plus',
                                            size: 'l',
                                            radius: 'm',
                                            withRipple: !1,
                                            children: (0, r.jsx)(l.A, { id: 'payment.offer-button' }),
                                        })
                                      : void 0,
                            [D, t, s],
                        );
                    return (
                        (0, E.N)(!0),
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(k().root),
                            'data-test-id': d.Xk.welcome.WELCOME_PAGE,
                            children: [
                                (0, r.jsx)(y.TitleBar, { withSecondaryColor: !0 }),
                                (0, r.jsx)('div', { className: k().logoContainer, children: (0, r.jsx)(c.gu, { alignIcon: 'center', lang: C, className: k().logo }) }),
                                w,
                                M,
                                O,
                                (0, r.jsx)('img', { className: k().image, src: x }),
                                i &&
                                    (0, r.jsx)(p.F, {
                                        className: k().user,
                                        withMeta: !I,
                                        variant: I ? 'mobile' : 'desktop',
                                        usernameClassName: (0, n.$)(k().username, k().important),
                                    }),
                            ],
                        })
                    );
                }),
                C = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { user: a, freeAccess: i } = (0, S.g)();
                    return (a.isAuthorized || s.$3, a.isAuthorized)
                        ? a.hasPlus || i.isFreeUser
                            ? t
                            : (0, r.jsx)(I, { withOffer: !0, showUserProfile: !0 })
                        : (0, r.jsx)(I, { showLoginButton: !0 });
                });
        },
        17610: (e, t, a) => {
            'use strict';
            a.d(t, { ZI: () => h, m_: () => c });
            var r,
                i = a(87819),
                s = a(68211),
                n = a(53548),
                o = {
                    5881: (e, t, a) => {
                        function r() {
                            for (var e, t, a = 0, r = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            r,
                                            i = '';
                                        if ('string' == typeof t || 'number' == typeof t) i += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (r = e(t[a])) && (i && (i += ' '), (i += r));
                                            else for (a in t) t[a] && (i && (i += ' '), (i += a));
                                        return i;
                                    })(e)) &&
                                    (r && (r += ' '), (r += t));
                            return r;
                        }
                        (a.r(t), a.d(t, { clsx: () => r, default: () => i }));
                        let i = r;
                    },
                    4295: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => r }));
                        let r = { root: 'QhR4J536RmNHBB5bZYwF', text: 'Fqg1VWCJUfasVVxqICeO' };
                    },
                    1246: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => r }));
                        let r = {
                            root_controls_xxs: 'tRaaBpDMg9Qu8v6gKjtn',
                            root_entity_xxs: 'M9zvtlcpLUVn6DKdcHhj',
                            root_text_xxs: 'ln0PYYwDmFnfYxCDJsFU',
                            root_controls_xs: 'n5AeWEsJC3_AYXcbK4Lt',
                            root_entity_xs: '__hrMKGmNbw54T54IUyh',
                            root_text_xs: 'SehSa7OyRpC2nzYTVb2Q',
                            root_controls_s: '_oBLf5gprWsKjCw4Ce58',
                            root_entity_s: 'mxSPe5xpZnie9gpIqacd',
                            root_text_s: 'Ai2iRN9elHpk_u5splD6',
                            root_controls_m: 'tk7ahHRDYXJMMB879KUA',
                            root_entity_m: 'Z_WIr2W8JU4MPQek3hgR',
                            root_text_m: 'g3qWNP6xl__7qxNmtrvd',
                            root_controls_l: 'grvxapJE3vGArOKDWf6n',
                            root_entity_l: 'Esj5A1UeSi4xV4tZ839D',
                            root_text_l: 'V3WU123oO65AxsprotU9',
                            root_weight_normal: 'ZYV27jeWd30QDXu4GhaH',
                            root_weight_medium: '_3_Mxw7Si7j2g4kWjlpR',
                            root_weight_bold: 'Vi7Rd0SZWqD17F0872TB',
                        };
                    },
                    61: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => r }));
                        let r = {
                            root: '_MWOVuZRvUQdXKTMcOPx',
                            root_clamp: 'LezmJlldtbHWqU7l1950',
                            root_clamp_oneline: 'oyQL2RSmoNbNQf3Vc6YI',
                            root_clamp_multiline: 'jMyoZB5J9iZbzJmWOrF0',
                        };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function r(e, t, r) {
                            var i = null;
                            if ((void 0 !== r && (i = '' + r), void 0 !== t.key && (i = '' + t.key), 'key' in t))
                                for (var s in ((r = {}), t)) 'key' !== s && (r[s] = t[s]);
                            else r = t;
                            return { $$typeof: a, type: e, key: i, ref: void 0 !== (t = r.ref) ? t : null, props: r };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = r), (t.jsxs = r));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    853: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Tooltip = void 0));
                        let r = a(4377),
                            i = a(810),
                            s = a(1964),
                            n = a(2660),
                            o = a(3343),
                            l = a(1229);
                        t.Tooltip = (e) => {
                            let { enableAriaDescribedby: t = !1, text: a, children: d, referenceRef: u, ...c } = e,
                                [h, v] = Array.isArray(d) ? d : [d],
                                y = (0, l.useTooltip)(c),
                                p = (0, i.useId)(),
                                m = (0, i.useId)(),
                                f = (0, i.useId)(),
                                g = (0, s.useMergeRefs)([y.refs.setReference, u]);
                            return (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, i.cloneElement)(h, {
                                        ref: g,
                                        ...(t ? { 'aria-describedby': p } : {}),
                                        ...y.getReferenceProps(),
                                        ...(0, n.getDataAttrFromProps)(c),
                                        key: m,
                                    }),
                                    y.context.open
                                        ? (0, i.cloneElement)(null != v ? v : (0, r.jsx)(o.TooltipContent, {}), {
                                              ref: y.refs.setFloating,
                                              style: { ...y.floatingStyles, visibility: y.referenceHidden ? 'hidden' : 'visible' },
                                              text: a,
                                              arrow: y.arrow,
                                              ...(t ? { id: p } : {}),
                                              ...y.getFloatingProps(),
                                              key: f,
                                          })
                                        : null,
                                ],
                            });
                        };
                    },
                    3343: function (e, t, a) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.TooltipContent = t.TooltipContentComponent = void 0));
                        let i = a(4377),
                            s = a(5881),
                            n = a(810),
                            o = a(1964),
                            l = a(3412),
                            d = r(a(4295));
                        ((t.TooltipContentComponent = (e) => {
                            let { className: t, children: a, arrow: r, rootNode: u, forwardRef: c, text: h, ...v } = e;
                            return (0, i.jsx)(o.FloatingPortal, {
                                root: u,
                                children: (0, i.jsxs)('div', {
                                    className: (0, s.clsx)(d.default.root, t),
                                    ref: c,
                                    ...v,
                                    children: [
                                        (0, n.isValidElement)(r) && r,
                                        (0, i.jsx)(l.Caption, {
                                            variant: 'div',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            className: d.default.text,
                                            children: null != a ? a : h,
                                        }),
                                    ],
                                }),
                            });
                        }),
                            (t.TooltipContent = (0, n.forwardRef)((e, a) => (0, i.jsx)(t.TooltipContentComponent, { forwardRef: a, ...e }))));
                    },
                    1229: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useTooltip = void 0));
                        let r = a(4377),
                            i = a(810),
                            s = a(1964),
                            n = { delay: { open: 200, close: 0 } };
                        t.useTooltip = function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: a = 'top',
                                    open: o,
                                    onOpenChange: l,
                                    isHoverEnabled: d = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: c,
                                    flipOptions: h = {},
                                    shiftOptions: v = {},
                                    hoverSettings: y = n,
                                    enabled: p = !0,
                                    arrowProps: m,
                                } = e,
                                [f, g] = (0, i.useState)(t),
                                b = (0, i.useRef)(null),
                                E = null != o ? o : f,
                                S = null != l ? l : g,
                                P = (0, s.useFloating)({
                                    placement: a,
                                    open: E,
                                    onOpenChange: S,
                                    whileElementsMounted: s.autoUpdate,
                                    middleware: [
                                        (0, s.offset)(c),
                                        (0, s.flip)({ crossAxis: a.includes('-'), ...h }),
                                        (0, s.shift)(v),
                                        (0, s.arrow)({ element: b }),
                                        (0, s.hide)(),
                                    ],
                                }),
                                A = P.context,
                                _ = (0, s.useHover)(A, { move: !1, enabled: d && p, ...y }),
                                k = (0, s.useFocus)(A, { enabled: u && p }),
                                I = (0, s.useDismiss)(A),
                                C = (0, s.useRole)(A, { role: 'tooltip' }),
                                R = (0, s.useInteractions)([_, k, I, C]),
                                T = (0, i.useMemo)(() => {
                                    if (m) return (0, r.jsx)(s.FloatingArrow, { ref: b, context: P.context, ...m });
                                }, [m, P.context]);
                            return (0, i.useMemo)(() => {
                                var e;
                                return { open: E, setOpen: S, arrow: T, referenceHidden: null == (e = P.middlewareData.hide) ? void 0 : e.referenceHidden, ...R, ...P };
                            }, [E, S, T, R, P]);
                        };
                    },
                    3412: function (e, t, a) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Caption = t.CaptionComponent = void 0));
                        let i = a(4377),
                            s = a(5881),
                            n = a(810),
                            o = a(5987),
                            l = r(a(1246));
                        ((t.CaptionComponent = (e) => {
                            let { forwardRef: t, variant: a, type: r = 'text', size: n = 's', className: d, children: u, weight: c = 'medium', ...h } = e;
                            return (0, i.jsx)(o.Typography, {
                                variant: a,
                                ref: t,
                                className: (0, s.clsx)(l.default.root, l.default['root_'.concat(r, '_').concat(n)], l.default['root_weight_'.concat(c)], d),
                                ...h,
                                children: u,
                            });
                        }),
                            (t.Caption = (0, n.forwardRef)((e, a) => (0, i.jsx)(t.CaptionComponent, { forwardRef: a, ...e }))));
                    },
                    5987: function (e, t, a) {
                        var r =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Typography = t.TypographyComponent = void 0));
                        let i = a(4377),
                            s = a(5881),
                            n = a(810),
                            o = r(a(61));
                        function l(e) {
                            let { forwardRef: t, style: a, className: r, children: n, variant: l, lineClamp: d, ...u } = e,
                                c = d && 'string' == typeof n ? n : void 0;
                            return (0, i.jsx)(l, {
                                style: { ...a, WebkitLineClamp: d },
                                ref: t,
                                title: c,
                                className: (0, s.clsx)(
                                    o.default.root,
                                    { [o.default.root_clamp]: d && d > 0, [o.default.root_clamp_oneline]: d && 1 === d, [o.default.root_clamp_multiline]: d && d > 1 },
                                    r,
                                ),
                                ...u,
                                children: n,
                            });
                        }
                        ((t.TypographyComponent = l), (t.Typography = (0, n.forwardRef)((e, t) => (0, i.jsx)(l, { forwardRef: t, ...e }))));
                    },
                    1964: (e) => {
                        e.exports = i;
                    },
                    2660: (e) => {
                        e.exports = s;
                    },
                    810: (e) => {
                        e.exports = r || (r = a.t(n, 2));
                    },
                },
                l = {};
            function d(e) {
                var t = l[e];
                if (void 0 !== t) return t.exports;
                var a = (l[e] = { exports: {} });
                return (o[e].call(a.exports, a, a.exports, d), a.exports);
            }
            ((d.d = (e, t) => {
                for (var a in t) d.o(t, a) && !d.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (d.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (d.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var u = {};
            (() => {
                (Object.defineProperty(u, 'X$', { value: !0 }), (u._v = u.u = void 0));
                var e = d(853);
                Object.defineProperty(u, 'u', {
                    enumerable: !0,
                    get: function () {
                        return e.Tooltip;
                    },
                });
                var t = d(3343);
                Object.defineProperty(u, '_v', {
                    enumerable: !0,
                    get: function () {
                        return t.TooltipContent;
                    },
                });
            })();
            var c = u.u,
                h = u._v;
            u.X$;
        },
        17662: (e, t, a) => {
            'use strict';
            a.d(t, { ServiceWorkerInitialiazer: () => d });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956);
            let d = (0, r.PA)(() => {
                let e = (0, n.N)(),
                    { experiments: t, user: a } = (0, o.g)(),
                    r = e.get(s.Zf),
                    d = e.get(s.iP),
                    u = t.checkExperiment(l.z.WebNextServiceWorkerCache, 'on') && a.isAuthorized;
                ((0, i.useEffect)(() => {
                    'serviceWorker' in navigator &&
                        navigator.serviceWorker.addEventListener('message', (e) => {
                            var t, a, i, s, n;
                            if ((null == (t = e.data) ? void 0 : t.type) === 'PUT_RSC_WORKER_ERROR_MESSAGE_TYPE') {
                                let t = new URL(null == (i = e.data) || null == (a = i.payload) ? void 0 : a.url);
                                r.error(
                                    '[RSC worker] Error getting url '
                                        .concat(t.origin, ' ')
                                        .concat(t.pathname)
                                        .concat(t.search, ', reason: ')
                                        .concat(null == (n = e.data) || null == (s = n.payload) ? void 0 : s.error),
                                );
                            }
                        });
                }, [r]),
                    (0, i.useEffect)(() => {
                        if (!d || !('serviceWorker' in navigator)) return;
                        let e = () => {
                            d.stop().catch((e) => {
                                r.error('[Service worker cache] Error stopping cache: '.concat(e));
                            });
                        };
                        return u && void 0 !== a.puid
                            ? (d.start(a.puid).catch((e) => {
                                  r.error('[Service worker cache] Error starting cache: '.concat(e));
                              }),
                              e)
                            : void e();
                    }, [d, u, r, a.puid]));
            });
        },
        19129: (e, t, a) => {
            'use strict';
            a.d(t, { ErrorBoundary: () => d });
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
            let d = (function (e) {
                let t = (t) => {
                    let a = (0, o.N)().get(n.Zf);
                    return (0, i.jsx)(e, { ...t, logger: a });
                };
                return ((t.displayName = 'withContainer('.concat(e.displayName || e.name || 'Component', ')')), t);
            })(l);
        },
        19649: (e, t, a) => {
            'use strict';
            a.d(t, { LinkPrefetchProvider: () => d });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(46079),
                o = a(72288),
                l = a(97956);
            let d = (0, i.PA)((e) => {
                let { children: t } = e,
                    { experiments: a } = (0, o.g)(),
                    i = a.checkExperiment(l.z.WebNextDisablePrefetchRequests, 'on'),
                    d = a.checkExperiment(l.z.WebNextDisablePrefetchRequests, 'hover'),
                    u = (0, s.useMemo)(() => ({ isPrefetchDisabled: i, isPrefetchOnHover: d }), [i, d]);
                return (0, r.jsx)(n.j.Provider, { value: u, children: t });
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
        21157: (e, t, a) => {
            'use strict';
            a.d(t, { AdvertProvider: () => C });
            var r,
                i = a(88800),
                s = a(84961),
                n = a(53548),
                o = a(7123),
                l = a(66197),
                d = a(9519),
                u = a(51840),
                c = a(39499),
                h = a(20585),
                v = a(82141),
                y = a(70726);
            class p {
                setDefaultState() {
                    ((this.isAdvertPlaying.value = !1), (this.afterTrackResponse = null), (this.advertData = null));
                }
                setAudioAdvertState(e, t) {
                    ((this.advertData = { type: y.I.AUDIO, data: t }), (this.isAdvertPlaying.value = !0), (this.afterTrackResponse = e));
                }
                setVideoAdvert(e, t) {
                    ((this.advertData = { type: y.I.VIDEO, data: t }), (this.isAdvertPlaying.value = !0), (this.afterTrackResponse = e));
                }
                setClickThrough(e) {
                    e && (this.clickThrough = e);
                }
                constructor() {
                    ((0, d._)(this, 'isAdvertPlaying', new v.cJ(!1)),
                        (0, d._)(this, 'afterTrackResponse', null),
                        (0, d._)(this, 'advertData', null),
                        (0, d._)(this, 'clickThrough', void 0));
                }
            }
            function m(e, t) {
                let a;
                return (((a = e instanceof c.t ? e : new c.t('Error in '.concat(t, ' advert'), { code: 'E_ADVERT', cause: e })).name = '[Advert] '.concat(a.name)), a);
            }
            class f {
                async loadEntities() {
                    return Promise.resolve([]);
                }
            }
            class g {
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
                    ((0, d._)(this, 'data', void 0), (0, d._)(this, 'isCurrent', !1), (this.data = e));
                }
            }
            var b = a(44181);
            !(function (e) {
                ((e.CROSSFADE = 'crossfade'), (e.MIX = 'mix'), (e.NONE = 'none'));
            })(r || (r = {}));
            class E {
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
                    return r.NONE;
                }
                constructor(e, t) {
                    ((0, d._)(this, 'context', void 0),
                        (0, d._)(this, 'entity', void 0),
                        (0, d._)(this, 'lastChangeMethod', null),
                        (this.context = e),
                        (this.entity = t));
                }
            }
            class S {
                createContext(e) {
                    return new g(e);
                }
                createEntity(e) {
                    return new b.y(e);
                }
                createContextEntityPair(e, t) {
                    return new E(e, t);
                }
            }
            class P {
                setVideoContentUrl(e) {
                    this.videoContentUrl = e;
                }
                setVideoContentDuration(e) {
                    this.videoContentDuration = e;
                }
                createAudioAdvertPlayback(e) {
                    let { playbackController: t, mediaPlayerParams: a } = e;
                    (t.createPlayback(h.V.ADVERT, {
                        mediaPlayerParams: a,
                        factory: this.factory,
                        isBlocking: !0,
                        entityProvider: new f(),
                        playbackConfig: { mediaElementErrorReloadCount: 1, windowSize: 1, setupQueueWindowSize: 1 },
                    }),
                        (this.audioAdvertPlayback = t.getPlayback(h.V.ADVERT)),
                        this.audioAdvertPlayback.state.playerState.event.onChange((e) => {
                            if ((this.audioAdvertResolve && (e === o.Iu.END || e === o.Iu.MEDIA_ELEMENT_ERROR) && this.audioAdvertResolve(), e === o.Iu.END)) {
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
                        switch (a || (document.hidden ? y.I.AUDIO : y.I.VIDEO)) {
                            case y.I.AUDIO:
                                this.playAudioAdvert(t)
                                    .catch((e) => {
                                        this.logger.warn(m(e, y.I.AUDIO));
                                    })
                                    .finally(() => {
                                        e();
                                    });
                                break;
                            case y.I.VIDEO:
                                this.playVideoAdvert(t)
                                    .catch((e) => {
                                        this.logger.warn(m(e, y.I.VIDEO));
                                    })
                                    .finally(() => {
                                        e();
                                    });
                        }
                    });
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
                                      (t && 'NO_AD_SECTION' === t.code && e(null), r(t));
                                  })
                            : r(new c.t('Adsdk script was not inited', { code: 'NO_ADSDK' }));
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
                                            (t instanceof u.d && 'NO_AD_SECTION' === t.code && e(null), n(t));
                                        });
                                })
                                .catch(n);
                        } else n(new c.t('Adsdk script was not inited', { code: 'NO_ADSDK' }));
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
                            : a(new c.t('Slot or video element for video advert was not found', { code: 'NO_SLOT_OR_VIDEO_ELEMENT' }));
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
                    ((0, d._)(this, 'adsdkAudioModule', null),
                        (0, d._)(this, 'adsdkVideoModule', null),
                        (0, d._)(this, 'videoSlotId', void 0),
                        (0, d._)(this, 'videoElementId', void 0),
                        (0, d._)(this, 'logger', void 0),
                        (0, d._)(this, 'factory', new S()),
                        (0, d._)(this, 'audioAdvertPlayback', void 0),
                        (0, d._)(this, 'audioAdvertResolve', null),
                        (0, d._)(this, 'state', new p()),
                        (0, d._)(this, 'videoAdvertPlaybackController', null),
                        (0, d._)(this, 'advertFeedbackCallback', null),
                        (0, d._)(this, 'videoContentUrl', null),
                        (0, d._)(this, 'videoContentDuration', null));
                    let { videoSlotId: t, videoElementId: a, logger: r } = e;
                    ((this.videoElementId = a), (this.videoSlotId = t), (this.logger = r));
                }
            }
            var A = a(91467),
                _ = a(65523),
                k = a(72288);
            let I = null,
                C = (0, s.PA)((e) => {
                    var t, a;
                    let { children: r } = e,
                        { advert: s, user: d, location: u, sonataState: c } = (0, k.g)(),
                        h = (0, _.U)();
                    return (!I &&
                        d.isAuthorized &&
                        ((I = new P({ logger: h, videoSlotId: l.s.SLOT, videoElementId: l.s.VIDEO })).setVideoContentUrl(
                            (null == (a = c.entityMeta) ? void 0 : a.url) || null,
                        ),
                        I.setVideoContentDuration(c.duration)),
                    (0, n.useEffect)(() => {
                        null == I || I.init(u.tld);
                    }, [u.tld]),
                    (0, n.useEffect)(() => {
                        var e;
                        (null == I || I.setVideoContentUrl((null == (e = c.entityMeta) ? void 0 : e.url) || null), null == I || I.setVideoContentDuration(c.duration));
                    }, [null == (t = c.entityMeta) ? void 0 : t.url, c.duration]),
                    (0, n.useEffect)(() => {
                        if (!d.isAuthorized) return;
                        let e =
                            null == I
                                ? void 0
                                : I.state.isAdvertPlaying.onChange((e) => {
                                      if ((s.setAdvertShown(e), e)) {
                                          var t, a;
                                          (s.setType((null == I || null == (t = I.state.advertData) ? void 0 : t.type) || null),
                                              s.setData((null == I || null == (a = I.state.advertData) ? void 0 : a.data) || null));
                                      } else s.reset();
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [s, d.isAuthorized]),
                    (0, n.useEffect)(() => {
                        let e;
                        if (s.isAdvertPlaybackCreated) {
                            var t;
                            e =
                                null == I || null == (t = I.audioAdvertPlayback)
                                    ? void 0
                                    : t.state.playerState.event.onChange((e) => {
                                          if (s.isAdvertShown) {
                                              if ((e === o.Iu.END && (s.setAdvertShown(!1), null == I || I.state.setDefaultState()), e === o.Iu.PLAYING))
                                                  return void s.setAdvertPlaying(!0);
                                              if (e === o.Iu.END || e === o.Iu.PAUSED) return void s.setAdvertPlaying(!1);
                                          }
                                      });
                        }
                        return () => {
                            null == e || e();
                        };
                    }, [s, s.isAdvertPlaybackCreated]),
                    (0, n.useEffect)(() => {
                        s.isAdvertShown && I && void 0 !== c.volume && I.audioAdvertPlayback.setExponentVolume(c.volume || 0);
                    }, [s.isAdvertShown, c.volume]),
                    (0, n.useEffect)(
                        () => () => {
                            s.reset();
                        },
                        [s],
                    ),
                    d.isAuthorized)
                        ? (0, i.jsx)(A.p.Provider, { value: I, children: r })
                        : r;
                });
        },
        23797: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => n });
            var r = a(76761),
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
        27253: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => r });
            let r = 'mocksConfiguration';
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
                d = a(14912);
            let u = { TARGET: 'target', COMMUNICATION_ID: 'communication_id', CAMPAIGN_ID: 'campaign_id' },
                c = () => {
                    let e = (0, s.N)(),
                        t = (0, d.X)();
                    return (
                        (0, r.useLayoutEffect)(() => {
                            let a = e.get(i.vH),
                                r = (0, o.q)(u.TARGET),
                                s = (0, o.q)(u.COMMUNICATION_ID),
                                d = (0, o.q)(u.CAMPAIGN_ID);
                            if (!(r || s || d)) return;
                            a.set(n.c.BuySubscriptionParams, { target: r, communicationId: s, campaignId: d });
                            let c = (0, l.j)();
                            if (null === c) return;
                            (c.delete(u.TARGET), c.delete(u.COMMUNICATION_ID), c.delete(u.CAMPAIGN_ID));
                            let h = new URL(window.location.href);
                            ((h.search = c.toString()), t(h.toString()));
                        }, [e, t]),
                        null
                    );
                };
        },
        27594: (e, t, a) => {
            'use strict';
            a.d(t, { LayoutProvider: () => S, l: () => E });
            var r = a(88800),
                i = a(61013),
                s = a(84961),
                n = a(53548),
                o = a(50987),
                l = a(50408);
            let d = {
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
            var u = a(65724),
                c = a(59304),
                h = a(19726),
                v = a.n(h);
            let y = (e) => {
                let { message: t, closeToast: a } = e;
                return (0, r.jsx)(c.$, { className: (0, u.$)(v().root, v().important), message: t, closeToast: a });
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
                S = (0, s.PA)((e) => {
                    let { children: t } = e,
                        { formatMessage: a } = (0, o.A)(),
                        { notify: s } = (0, g.l)(),
                        { settings: u } = (0, b.g)(),
                        [c, h] = (0, l.d)(),
                        [v, p] = (0, l.d)(),
                        [S, P] = (0, l.d)(),
                        [A, _] = (0, l.d)(),
                        [k, I] = (0, l.d)(),
                        [C, R] = (0, l.d)(),
                        [T, x] = (0, l.d)(),
                        [D, w] = (0, l.d)(),
                        [M, O] = (0, l.d)();
                    u.layout;
                    let N = (0, n.useMemo)(
                        () =>
                            (0, i.A)(() => {
                                E(u);
                            }, 100),
                        [u],
                    );
                    ((0, n.useEffect)(() => {
                        (function (e) {
                            if (!(null == e ? void 0 : e.isBrowser) || !e.name || !e.version) return !1;
                            let t = d[e.name];
                            if (!t) return !1;
                            let a = parseFloat(e.version);
                            return !Number.isNaN(a) && a < t;
                        })(u.browserInfo) && s((0, r.jsx)(y, { message: a({ id: 'warning-messages.update-your-browser' }) }), { containerId: f.u.IMPORTANT, single: !0 });
                    }, [a, s, u.browserInfo]),
                        (0, n.useLayoutEffect)(() => {
                            E(u);
                        }, [u]),
                        (0, n.useEffect)(
                            () => (
                                window.addEventListener('resize', N),
                                () => {
                                    window.removeEventListener('resize', N);
                                }
                            ),
                            [N],
                        ));
                    let F = (0, n.useMemo)(
                        () => ({
                            defaultLayoutRef: c,
                            contentRef: v,
                            contentRootRef: S,
                            contentScrollRef: A,
                            sideBannerRef: C,
                            playlistStickyFiltersRef: T,
                            playlistStaticFiltersRef: D,
                            compositePlayerBarRef: k,
                            paywallRef: M,
                            setContentRef: p,
                            setDefaultLayoutRef: h,
                            setContentRootRef: P,
                            setContentScrollRef: _,
                            setSideBannerRef: R,
                            setPlaylistStickyFiltersRef: x,
                            setPlaylistStaticFiltersRef: w,
                            setCompositePlayerBarRef: I,
                            setPaywallRef: O,
                        }),
                        [c, v, S, A, C, T, D, k, M, h, p, P, _, R, x, w, I, O],
                    );
                    return (0, r.jsx)(m.M.Provider, { value: F, children: t });
                });
        },
        28800: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => n });
            var r = a(9519),
                i = a(55532),
                s = a(13964);
            class n extends i.X {
                async progressSync(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/sync',
                            this.createHttpOptions({
                                timeoutKey: 'progressSync',
                                params: e,
                                json: { lastSyncTimestamp: e.lastSyncTimestamp, trackStreams: e.trackStreams },
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                async markAlbumFinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumFinished',
                                params: e,
                                searchParams: (0, s.P)({ albumId: e.albumId }),
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                async markAlbumUnfinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-album-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markAlbumUnfinished',
                                params: e,
                                searchParams: (0, s.P)({ albumId: e.albumId }),
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                async markFinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-finished',
                            this.createHttpOptions({
                                timeoutKey: 'markFinished',
                                params: e,
                                searchParams: (0, s.P)({ trackId: e.trackId }),
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                async markUnfinished(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/mark-unfinished',
                            this.createHttpOptions({
                                timeoutKey: 'markUnfinished',
                                params: e,
                                searchParams: (0, s.P)({ trackId: e.trackId }),
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                async progressSaveCurrent(e, t) {
                    return (
                        await this.httpClient.post(
                            'streams/progress/save-current',
                            this.createHttpOptions({
                                timeoutKey: 'progressSaveCurrent',
                                params: e,
                                searchParams: (0, s.P)({
                                    trackId: e.trackId,
                                    positionSec: e.positionSec,
                                    trackLengthSec: e.trackLengthSec,
                                    finished: e.finished,
                                    timestamp: e.timestamp,
                                }),
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                constructor(e, t) {
                    (super(e, t), (0, r._)(this, 'httpClient', void 0), (0, r._)(this, 'config', void 0), (this.httpClient = e), (this.config = t));
                }
            }
        },
        29144: (e, t, a) => {
            'use strict';
            a.d(t, { UnauthorizedProbeInitializer: () => u });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956),
                d = a(74773);
            let u = (0, r.PA)(() => {
                let { experiments: e } = (0, o.g)(),
                    t = (0, n.N)().get(s.vg),
                    { loadingState: a } = e,
                    r = e.checkExperiment(l.z.WebNextUnauthorizedProbe, 'on'),
                    u = (0, i.useRef)(!0);
                return (
                    (0, i.useEffect)(() => {
                        u.current && a === d.G.RESOLVE && r && (t.count('sent', 'unauthorizedExperimentProbe'), (u.current = !1));
                    }, [r, a, t]),
                    null
                );
            });
        },
        31186: (e, t, a) => {
            'use strict';
            a.d(t, { MetrikaScript: () => u });
            var r = a(88800),
                i = a(55555),
                s = a(53548),
                n = a(4086),
                o = a(41928),
                l = a(4685),
                d = a(65523);
            let u = (e) => {
                let { nonce: t } = e,
                    a = (0, d.U)(),
                    u = (0, o.N)(),
                    c = u.get(n.vg),
                    { metrika: h } = u.get(n.V4),
                    v = (0, s.useCallback)(() => {
                        let { enabled: e, ...t } = h;
                        e && c.init({ ...t, id: (0, l.R)(), logger: a });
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
        32808: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { r: () => r }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(r || (r = {})));
        },
        33629: (e, t, a) => {
            (Promise.resolve().then(a.bind(a, 37531)),
                Promise.resolve().then(a.bind(a, 68326)),
                Promise.resolve().then(a.bind(a, 85838)),
                Promise.resolve().then(a.t.bind(a, 22834, 23)),
                Promise.resolve().then(a.bind(a, 56)),
                Promise.resolve().then(a.bind(a, 8395)),
                Promise.resolve().then(a.bind(a, 60826)),
                Promise.resolve().then(a.bind(a, 17218)),
                Promise.resolve().then(a.bind(a, 27347)),
                Promise.resolve().then(a.bind(a, 68157)),
                Promise.resolve().then(a.bind(a, 57546)),
                Promise.resolve().then(a.bind(a, 46573)),
                Promise.resolve().then(a.bind(a, 51200)),
                Promise.resolve().then(a.bind(a, 89538)),
                Promise.resolve().then(a.bind(a, 62617)),
                Promise.resolve().then(a.t.bind(a, 57997, 23)),
                Promise.resolve().then(a.bind(a, 83311)),
                Promise.resolve().then(a.bind(a, 17662)),
                Promise.resolve().then(a.bind(a, 11673)),
                Promise.resolve().then(a.bind(a, 92403)),
                Promise.resolve().then(a.bind(a, 75746)),
                Promise.resolve().then(a.bind(a, 29144)),
                Promise.resolve().then(a.bind(a, 60333)),
                Promise.resolve().then(a.bind(a, 7161)),
                Promise.resolve().then(a.bind(a, 78570)),
                Promise.resolve().then(a.bind(a, 21157)),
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
                Promise.resolve().then(a.bind(a, 92503)),
                Promise.resolve().then(a.bind(a, 87561)),
                Promise.resolve().then(a.bind(a, 76638)),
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
                Promise.resolve().then(a.bind(a, 99279)));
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
            var r = a(32808);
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
                    { current: d } = (0, i.useRef)([
                        { id: n.h.CONCERTS_TAB, storageKey: s.c.ConcertsTabOnboardingShowed, expires: 365, enabled: !0 },
                        { id: n.h.TRAILER_BUTTON, storageKey: s.c.TrailerButtonOnbordingShowed, expires: 365, enabled: !0 },
                        { id: n.h.ARTIST_DONATION_BUTTON, storageKey: s.c.ArtistDonationButtonOnbordingShowed, expires: 90, enabled: !0 },
                    ]),
                    u = (0, i.useMemo)(() => ({ config: d, isOnboardingOpened: a, setIsOnboardingOpened: l }), [d, l]);
                return (0, r.jsx)(o.d.Provider, { value: u, children: t });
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
                o = a(35412),
                l = a(39499),
                d = a(89108),
                u = a(70003),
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
                                      dangerouslySetInnerHTML: {
                                          __html: ((e, t) =>
                                              "\n        window.__PAGE_STATE_PATCHES__ = window.__PAGE_STATE_PATCHES__ || {};\n        window.__PAGE_STATE_PATCHES__['"
                                                  .concat(e, "'] =\n            window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'] || [];\n        window.__PAGE_STATE_PATCHES__['")
                                                  .concat(e, "'].push(")
                                                  .concat((0, o.Gr)(t), ");\n        window.dispatchEvent(new Event('")
                                                  .concat(d.O, "'));\n    "))(a, e),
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
                                { store: v, patchesRef: m } = (0, u.m)({
                                    createStore: () => t({ ...o, rootStore: l }),
                                    getPendingPatchBatches: i,
                                    patchesUpdatedEventName: d.O,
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
            var r = a(88726),
                i = a(3371);
            let s = [r.N.FLAC, r.N.AAC, r.N.HEAAC, r.N.MP3],
                n = [r.N.FLACMP4, r.N.AACMP4, r.N.HEAACMP4],
                o = { createSign: i.m };
        },
        37604: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => d });
            var r = a(53548),
                i = a(72288),
                s = a(10325),
                n = a(43522),
                o = a(14912);
            let l = { INVITE_ID: 'invite_id', UTM_MEDIUM: 'utm_medium' },
                d = () => {
                    let { user: e } = (0, i.g)(),
                        t = (0, o.X)(),
                        { inviteIdSearchParam: a, hasNecessarySearchParams: d } = (0, r.useMemo)(() => {
                            let e = (0, s.q)(l.INVITE_ID),
                                t = !!(e && 'copy_link' === (0, s.q)(l.UTM_MEDIUM));
                            return { inviteIdSearchParam: e, hasNecessarySearchParams: t };
                        }, []),
                        u = (0, r.useCallback)(() => {
                            let e = (0, n.j)();
                            if (null === e) return;
                            (e.delete(l.INVITE_ID), e.delete(l.UTM_MEDIUM));
                            let a = new URL(window.location.href);
                            ((a.search = e.toString()), t(a.toString()));
                        }, [t]);
                    return { inviteId: a, shouldShowFamilyInvite: !!(!e.hasPlus && d), clear: u };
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
                n = a(29993),
                o = a(4086),
                l = a(41928),
                d = a(9519),
                u = a(15253),
                c = a(35412);
            class h {
                isLocationNotEqual(e) {
                    return this.data.href !== e;
                }
                toString() {
                    return (0, c.Gr)(this.data);
                }
                constructor(e, t = null, a = null) {
                    ((0, d._)(this, 'data', void 0), (0, d._)(this, 'next', void 0), (0, d._)(this, 'prev', void 0), (this.data = e), (this.next = t), (this.prev = a));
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
                    this.current && this.sessionStorage.set(u.c.SessionHistoryState, this.current.data);
                }
                restoreHistory() {
                    let e = this.sessionStorage.get(u.c.SessionHistoryState);
                    e && this.replaceState(e);
                }
                constructor(e) {
                    ((0, d._)(this, 'sessionStorage', void 0),
                        (0, d._)(this, 'current', void 0),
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
                        d = (0, s.useRouter)(),
                        u = (0, s.usePathname)(),
                        c = (0, s.useSearchParams)(),
                        [h, f] = (0, i.useState)(!1),
                        [g, b] = (0, i.useState)(!1),
                        [E, S] = (0, i.useState)(null),
                        P = (0, i.useRef)(0),
                        A = (0, i.useRef)(null),
                        _ = (0, i.useMemo)(() => m || (m = new v(a.get(o.vH))), [a]),
                        k = (0, n.c)(() => {
                            _ && (f(_.canBack), b(_.canForward), S(_.state));
                        }),
                        I = (0, n.c)((e) => {
                            _ && (_.replaceState(e), d.replace(e.href));
                        }),
                        C = (0, n.c)((e) => {
                            _ && (_.pushState(e), k());
                        }),
                        R = (0, n.c)(() => {
                            _ && (_.back(), k(), d.back());
                        }),
                        T = (0, n.c)(() => {
                            _ && (_.forward(), k(), d.forward());
                        });
                    (0, i.useEffect)(() => {
                        var e;
                        let t = [u, c.toString()].join('?');
                        (!(null == _ ? void 0 : _.state) || (null == _ || null == (e = _.state) ? void 0 : e.isLocationNotEqual(t))) && C({ href: t });
                    }, [_, u, c, C]);
                    {
                        let e = (0, p.C)(u, c);
                        e !== A.current && ((A.current = e), (P.current = P.current + 1));
                    }
                    return (0, r.jsx)(y.Q.Provider, {
                        value: { pushState: C, replaceState: I, canForward: g, canBack: h, back: R, forward: T, state: E, length: P.current },
                        children: t,
                    });
                };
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
        41546: (e, t, a) => {
            'use strict';
            a.d(t, { DevPanel: () => er });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(96817),
                o = a(3629),
                l = a(4086),
                d = a(41928),
                u = a(72288),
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
                    return (0, r.jsxs)(n.$, {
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
                E = a(52300),
                S = a(11372),
                P = a(17610),
                A = a(29504),
                _ = a(65724),
                k = a(96706),
                I = a(40617),
                C = a(53647),
                R = a(70066),
                // for PulseSync: BEGIN experiment discovery, variant dropdowns and native override row rendering
                T = a.n(R),
                pulseExperimentNames = a(97956);
            let UNSET_EXPERIMENT_GROUP_VALUE = '__pulse_sync_unset__',
                IGNORED_EXPERIMENT_NAMES = new Set(['ABTestIds']),
                EXPERIMENT_VARIANTS_CACHE = new Map(),
                EXPERIMENT_VARIANTS_PENDING = new Map(),
                UNSET_EXPERIMENT_GROUP_OPTION = { value: UNSET_EXPERIMENT_GROUP_VALUE, label: 'с сервера' },
                DEFAULT_EXPERIMENT_GROUP_OPTIONS = [
                    { value: 'default', label: 'off' },
                    { value: 'on', label: 'on' },
                ],
                getExperimentEntries = (e) => {
                    if (!e) return [];
                    if ('function' == typeof e.entries) return [...e.entries()];
                    return Array.isArray(e) ? e : 'object' == typeof e ? Object.entries(e) : [];
                },
                getExperimentValue = (e, t) => {
                    if (!e) return;
                    if ('function' == typeof e.get) return e.get(t);
                    return 'object' == typeof e ? e[t] : void 0;
                },
                hasExperimentValue = (e, t) => !!e && ('function' == typeof e.has ? e.has(t) : 'object' == typeof e && Object.prototype.hasOwnProperty.call(e, t)),
                getExperimentObject = (e) => Object.fromEntries(getExperimentEntries(e)),
                getStaticExperimentNames = (e) => {
                    try {
                        return getExperimentEntries(null == e ? void 0 : e.experiments)
                            .map((e) => e[0])
                            .filter((e) => !IGNORED_EXPERIMENT_NAMES.has(e));
                    } catch (e) {
                        return (console.error('[PulseSync] Failed to get experiment keys from store', e), []);
                    }
                },
                normalizeSearchValue = (e) =>
                    String(e || '')
                        .trim()
                        .toLowerCase(),
                getSearchScore = (e, t) => {
                    if (!t) return 0;
                    let a = e.toLowerCase(),
                        r = a.indexOf(t);
                    if (r < 0) return Number.MAX_SAFE_INTEGER;
                    let i = a === t ? 0 : a.startsWith(t) ? 1 : 2;
                    return 1e3 * i + r;
                },
                buildExperimentOptions = (e, t) => {
                    let a = [UNSET_EXPERIMENT_GROUP_OPTION],
                        r = new Set([UNSET_EXPERIMENT_GROUP_VALUE]),
                        i = [];
                    return (
                        t && !r.has(t) && (a.push({ value: t, label: t, description: 'Current override' }), r.add(t)),
                        DEFAULT_EXPERIMENT_GROUP_OPTIONS.forEach((e) => {
                            r.has(e.value) || (r.add(e.value), i.push(e));
                        }),
                        'loaded' === (null == e ? void 0 : e.status) &&
                            (null == e ? void 0 : e.options) &&
                            e.options.length > 0 &&
                            e.options.forEach((e) => {
                                r.has(e.value) || (r.add(e.value), i.push(e));
                            }),
                        a.concat(i)
                    );
                },
                // for PulseSync: BEGIN fit the experiment dropdown inside the scrollable list
                EXPERIMENT_MENU_GAP = 8,
                // for PulseSync: END fit the experiment dropdown inside the scrollable list
                settingBarWithDropdown = (e) => {
                    let { title: t, description: a, onChange: i, value: n, options: o, disabled: u = !1, onOpen: d } = e,
                        [c, h] = s.useState(!1),
                        [v, y] = s.useState(160),
                        [p, m] = s.useState(!1),
                        f = s.useRef(null),
                        // for PulseSync: BEGIN track the dropdown placement
                        menuRef = s.useRef(null),
                        [placement, setPlacement] = s.useState({ direction: 'bottom', maxHeight: void 0 }),
                        // for PulseSync: END track the dropdown placement
                        g = o.find((e) => e.value === n);
                    return (
                        s.useEffect(() => {
                            let e = (e) => {
                                var t;
                                c && !(null == (t = f.current) ? void 0 : t.contains(e.target)) && h(!1);
                            };
                            return (
                                document.addEventListener('click', e),
                                () => {
                                    document.removeEventListener('click', e);
                                }
                            );
                        }, [c]),
                        s.useEffect(() => {
                            let e = f.current;
                            if (!e || 'undefined' == typeof ResizeObserver) return;
                            let t = new ResizeObserver(([e]) => {
                                var t, a;
                                let r =
                                    (null == (t = e.borderBoxSize) ? void 0 : t[0]) && 'number' == typeof e.borderBoxSize[0].inlineSize
                                        ? e.borderBoxSize[0].inlineSize
                                        : null == (a = e.contentRect)
                                          ? void 0
                                          : a.width;
                                'number' == typeof r && r > 0 && y(r);
                            });
                            return (
                                t.observe(e),
                                () => {
                                    t.disconnect();
                                }
                            );
                        }, []),
                        s.useEffect(() => {
                            c && m(!0);
                        }, [c]),
                        // for PulseSync: BEGIN position the dropdown within the visible list area
                        s.useLayoutEffect(() => {
                            const button = f.current;
                            const menu = menuRef.current;
                            const list = button?.closest('.PulseSync_experimentsListScroll');
                            if (!p || !menu || !list) return;
                            const updatePlacement = () => {
                                if (window.getComputedStyle(menu).position !== 'absolute') return;
                                const bounds = list.getBoundingClientRect();
                                const anchor = button.getBoundingClientRect();
                                const top = Math.max(0, bounds.top + list.clientTop);
                                const bottom = Math.min(window.innerHeight, bounds.top + list.clientTop + list.clientHeight);
                                if (anchor.bottom <= top || anchor.top >= bottom) {
                                    h(!1);
                                    return;
                                }
                                const above = anchor.top - top - EXPERIMENT_MENU_GAP;
                                const below = bottom - anchor.bottom - EXPERIMENT_MENU_GAP;
                                const menuHeight = menu.scrollHeight + menu.offsetHeight - menu.clientHeight;
                                const direction = below >= menuHeight || below >= above ? 'bottom' : 'top';
                                const maxHeight = Math.max(0, Math.floor(direction === 'bottom' ? below : above));
                                setPlacement((previous) => (previous.direction === direction && previous.maxHeight === maxHeight ? previous : { direction, maxHeight }));
                            };
                            updatePlacement();
                            list.addEventListener('scroll', updatePlacement, { passive: true });
                            window.addEventListener('resize', updatePlacement);
                            const observer = new ResizeObserver(updatePlacement);
                            observer.observe(list);
                            observer.observe(button);
                            return () => {
                                observer.disconnect();
                                list.removeEventListener('scroll', updatePlacement);
                                window.removeEventListener('resize', updatePlacement);
                            };
                        }, [p, o]),
                        // for PulseSync: END position the dropdown within the visible list area
                        s.useEffect(() => {
                            if (c || !p) return;
                            let e = setTimeout(() => {
                                m(!1);
                            }, 180);
                            return () => {
                                clearTimeout(e);
                            };
                        }, [c, p]),
                        (0, r.jsxs)('div', {
                            className: T().row,
                            children: [
                                (0, r.jsxs)('div', {
                                    className: T().textContainer,
                                    children: [
                                        (0, r.jsx)('div', { 'aria-hidden': !0, className: T().title, children: t }),
                                        a && (0, r.jsx)('div', { className: T().description, children: a }),
                                    ],
                                }),
                                (0, r.jsxs)('div', {
                                    ref: f,
                                    role: 'button',
                                    tabIndex: u ? -1 : 0,
                                    onClick: () =>
                                        h((e) => {
                                            if (u) return !1;
                                            let t = !e;
                                            return (t && d && d(), t);
                                        }),
                                    onKeyDown: (e) => {
                                        if (u) return;
                                        ('Enter' === e.key || ' ' === e.key) &&
                                            (e.preventDefault(),
                                            h((e) => {
                                                let t = !e;
                                                return (t && d && d(), t);
                                            }));
                                    },
                                    className: ''.concat(u ? 'settingBarWithDropdown_button__disabled' : 'settingBarWithDropdown_button', ' ', T().selectButton),
                                    children: [
                                        (null == g ? void 0 : g.label) || 'Select...',
                                        p &&
                                            (0, r.jsx)('ul', {
                                                // for PulseSync: BEGIN apply the measured dropdown placement
                                                ref: menuRef,
                                                role: 'menu',
                                                className: 'settingBarWithDropdown_menu'.concat(c ? '' : ' settingBarWithDropdown_menu__closed'),
                                                style: {
                                                    width: ''.concat(v, 'px'),
                                                    maxHeight: placement.maxHeight,
                                                    [placement.direction]: 'unset',
                                                    [placement.direction === 'bottom' ? 'top' : 'bottom']: `calc(100% + ${EXPERIMENT_MENU_GAP}px)`,
                                                    '--settingBarWithDropdown-offset-y': placement.direction === 'bottom' ? '-6px' : '6px',
                                                    '--settingBarWithDropdown-origin': placement.direction === 'bottom' ? 'top right' : 'bottom right',
                                                },
                                                // for PulseSync: END apply the measured dropdown placement
                                                children: o.map((e) =>
                                                    (0, r.jsxs)(
                                                        'li',
                                                        {
                                                            role: 'menuitem',
                                                            className: 'settingBarWithDropdown_menuItem',
                                                            id: e.value,
                                                            'aria-selected': n === e.value,
                                                            onClick: (t) => {
                                                                (t.stopPropagation(), i(e.value), h(!1));
                                                            },
                                                            children: [
                                                                (0, r.jsx)('span', { children: e.label }),
                                                                n === e.value &&
                                                                    (0, r.jsx)('svg', {
                                                                        width: '16',
                                                                        height: '16',
                                                                        fill: 'currentColor',
                                                                        xmlns: 'http://www.w3.org/2000/svg',
                                                                        children: (0, r.jsx)('path', { d: 'M6.5 11.5l-3.5-3.5 1.4-1.4L6.5 8.7l5.1-5.1 1.4 1.4z' }),
                                                                    }),
                                                            ],
                                                        },
                                                        ''.concat(e.value),
                                                    ),
                                                ),
                                            }),
                                    ],
                                }),
                            ],
                        })
                    );
                },
                PulseSyncExperimentOverrideRow = (0, i.PA)((e) => {
                    let { experimentName: t, selectedGroup: a, defaultGroup: i, optionsState: n, onSelect: o, onOpenDropdown: l } = e,
                        [u, d] = s.useState(a || UNSET_EXPERIMENT_GROUP_VALUE),
                        c = 'error' === (null == n ? void 0 : n.status),
                        h = i ? 'С сервера: '.concat(i) : 'С сервера: отсутствует',
                        v = a || u,
                        y = c
                            ? 'Не удалось загрузить варианты. Попробуйте ещё раз. | '.concat(h)
                            : v && v !== UNSET_EXPERIMENT_GROUP_VALUE
                              ? 'Переопределено | '.concat(h)
                              : h,
                        p = buildExperimentOptions(n, v);
                    return (
                        s.useEffect(() => {
                            d(a || UNSET_EXPERIMENT_GROUP_VALUE);
                        }, [a]),
                        (0, r.jsx)(settingBarWithDropdown, {
                            title: t,
                            description: y,
                            value: v,
                            options: p,
                            onChange: (e) => {
                                (d(e), o(t, e));
                            },
                            onOpen: () => l(t),
                        })
                    );
                }),
                x = (0, i.PA)((e) => {
                    let { experiment: t = { name: '', value: {} }, readOnly: a, deleteMode: i } = e,
                        { experiments: o } = (0, u.g)(),
                        h = (0, d.N)().get(l.oo),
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
                                let n = (0, C.jU)({ name: String(s.name), group: String(s.group), value: i });
                                (h.set(c.c.OverwrittenExperiments, { ...(0, k.HO)(p), ...n }), o.updateOverwrittenExperiments(s.name, n[s.name]));
                            },
                            [h, p, o],
                        ),
                        f = (0, s.useCallback)(() => {
                            let e = { ...(0, k.HO)(p) };
                            (delete e[t.name], o.deleteOverwrittenExperiments(t.name), h.set(c.c.OverwrittenExperiments, { ...e }));
                        }, [p, t.name, o, h]),
                        g = (0, s.useCallback)(() => {
                            var e, t;
                            (null == (e = y.current) || e.setCustomValidity(''), null == (t = y.current) || t.reportValidity());
                        }, []);
                    return (0, r.jsxs)('form', {
                        className: T().overrideForm,
                        onSubmit: m,
                        ref: v,
                        children: [
                            (0, r.jsx)(I.p, {
                                containerClassName: T().overrideInput,
                                type: 'text',
                                name: 'name',
                                placeholder: 'Experiment name',
                                required: !0,
                                defaultValue: t.name,
                                readOnly: a,
                            }),
                            (0, r.jsx)(I.p, {
                                containerClassName: T().overrideInput,
                                type: 'text',
                                name: 'group',
                                placeholder: 'Experiment group',
                                required: !0,
                                defaultValue: t.value.group,
                            }),
                            (0, r.jsx)(I.p, {
                                ref: y,
                                containerClassName: T().overrideInput,
                                inputClassName: T().valueInput,
                                type: 'text',
                                name: 'value',
                                placeholder: 'Optional experiment value in JSON format',
                                defaultValue: JSON.stringify(t.value.value),
                                onInput: g,
                            }),
                            (0, r.jsx)(n.$, {
                                className: (0, _.$)({ [T().submitButton]: !i }),
                                size: 'xxs',
                                type: 'submit',
                                children: i ? 'Обновить эксперимент' : 'Переопределить эксперимент',
                            }),
                            i && (0, r.jsx)(n.$, { size: 'xxs', type: 'submit', onClick: f, children: 'Удалить эксперимент' }),
                        ],
                    });
                }),
                // for PulseSync: END experiment discovery, variant dropdowns and native override row rendering
                D = { className: T().closeModalButton },
                w = (0, i.PA)(() => {
                    let {
                            modals: { overwrittenExperimentsModal: e },
                            experiments: t,
                        } = (0, u.g)(),
                        { formatMessage: a } = (0, b.A)(),
                        // for PulseSync: BEGIN experiment override storage, search state and available experiment names
                        storage = (0, d.N)().get(l.oo),
                        [o, h] = s.useState(''),
                        [v, y] = s.useState({}),
                        p = s.useMemo(
                            () =>
                                [...new Set([...Object.values(pulseExperimentNames.z || {}).filter((e) => typeof e === 'string'), ...getStaticExperimentNames(t)])].filter(
                                    (e) => !IGNORED_EXPERIMENT_NAMES.has(e),
                                ),
                            [t.experiments],
                        ),
                        m = (0, s.useCallback)(() => {
                            window.location.reload();
                        }, []),
                        // for PulseSync: END experiment override storage, search state and available experiment names
                        // for PulseSync: BEGIN persist experiment overrides, fetch group variants and filter the list
                        f = s.useCallback(
                            (e) => {
                                let a = getExperimentObject(t.overwrittenExperiments);
                                (delete a[e], t.deleteOverwrittenExperiments(e), storage.set(c.c.OverwrittenExperiments, { ...a }));
                            },
                            [t, storage],
                        ),
                        g = s.useCallback(
                            (e, a) => {
                                if (a === UNSET_EXPERIMENT_GROUP_VALUE) return void f(e);
                                let r = null == v[e] ? void 0 : v[e].groups,
                                    i = null == r ? void 0 : r[a],
                                    s = (0, C.jU)({ name: e, group: a, value: i && 'object' == typeof i ? i : { title: a } });
                                (storage.set(c.c.OverwrittenExperiments, { ...getExperimentObject(t.overwrittenExperiments), ...s }),
                                    t.updateOverwrittenExperiments(e, s[e]));
                            },
                            [f, v, storage, t],
                        ),
                        pulseSyncMigration_P_1 = s.useCallback(async (e) => {
                            let t = EXPERIMENT_VARIANTS_CACHE.get(e);
                            if (t) {
                                y((a) => ({ ...a, [e]: t }));
                                return;
                            }
                            y((t) => ({ ...t, [e]: { ...(t[e] || {}), status: 'loading' } }));
                            if (EXPERIMENT_VARIANTS_PENDING.has(e)) {
                                try {
                                    await EXPERIMENT_VARIANTS_PENDING.get(e);
                                    let t = EXPERIMENT_VARIANTS_CACHE.get(e);
                                    t && y((a) => ({ ...a, [e]: t }));
                                } catch (t) {
                                    y((t) => ({ ...t, [e]: { ...(t[e] || {}), status: 'error' } }));
                                }
                                return;
                            }
                            try {
                                let t = (async () => {
                                    let t = await fetch('https://api.music.yandex.net/experiments?experiment='.concat(encodeURIComponent(e)), { credentials: 'include' });
                                    if (!t.ok) throw Error('HTTP '.concat(t.status));
                                    let a = await t.json(),
                                        r = a && 'object' == typeof a && a.result && 'object' == typeof a.result ? a.result : {},
                                        i = Object.entries(r)
                                            .map((e) => {
                                                let [t, a] = e,
                                                    r = (null == a ? void 0 : a.title) && 'string' == typeof a.title ? a.title : t;
                                                return { value: t, label: r, description: r !== t ? t : void 0 };
                                            })
                                            .sort((e, t) => e.value.localeCompare(t.value)),
                                        s = { status: 'loaded', options: i, groups: r };
                                    return (EXPERIMENT_VARIANTS_CACHE.set(e, s), s);
                                })();
                                EXPERIMENT_VARIANTS_PENDING.set(e, t);
                                let a = await t;
                                y((t) => ({ ...t, [e]: a }));
                            } catch (t) {
                                (console.error('[PulseSync] Failed to load experiment variants', e, t), y((t) => ({ ...t, [e]: { ...(t[e] || {}), status: 'error' } })));
                            } finally {
                                EXPERIMENT_VARIANTS_PENDING.delete(e);
                            }
                        }, []),
                        k = normalizeSearchValue(o),
                        I = getExperimentEntries(t.overwrittenExperiments).map((e) => e[0]),
                        pulseSyncMigration_D_T = [...new Set([...p, ...I])].filter((e) => !IGNORED_EXPERIMENT_NAMES.has(e)),
                        R = pulseSyncMigration_D_T
                            .filter((e) => !k || e.toLowerCase().includes(k))
                            .sort((e, a) => {
                                let r = hasExperimentValue(t.overwrittenExperiments, e) ? 0 : 1,
                                    i = hasExperimentValue(t.overwrittenExperiments, a) ? 0 : 1;
                                if (r !== i) return r - i;
                                let s = getSearchScore(e, k),
                                    n = getSearchScore(a, k);
                                return s !== n ? s - n : e.localeCompare(a);
                            });
                    // for PulseSync: END persist experiment overrides, fetch group variants and filter the list
                    return (0, r.jsxs)(S.a, {
                        className: T().root,
                        headerClassName: T().header,
                        contentClassName: T().content,
                        closeButtonProps: D,
                        title: 'Переопределение экспериментов',
                        header: (0, r.jsx)(
                            P.m_,
                            {
                                offsetOptions: 4,
                                placement: 'left',
                                text: 'Перезагрузить страницу',
                                children: (0, r.jsx)(n.$, {
                                    className: T().reloadButton,
                                    size: 'xxs',
                                    radius: 'round',
                                    icon: (0, r.jsx)(E.I, { variant: 'reset', size: 'xxs' }),
                                    // for PulseSync: BEGIN reset experiment overrides from the native dialog
                                    onClick: m,
                                    // for PulseSync: END reset experiment overrides from the native dialog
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
                            // for PulseSync: BEGIN experiment search input in the native override dialog
                            (0, r.jsx)('div', {
                                className: T().overrideForm,
                                children: (0, r.jsx)('input', {
                                    className: T().overrideInput,
                                    type: 'text',
                                    name: 'experimentSearch',
                                    placeholder: 'Поиск',
                                    value: o,
                                    onChange: (e) => h(e.target.value),
                                    style: {
                                        minHeight: '2.5rem',
                                        width: '100%',
                                        border: '1px solid var(--ym-controls-color-secondary-outline-enabled_stroke)',
                                        borderRadius: 'var(--ym-radius-size-xs)',
                                        background: 'transparent',
                                        color: 'var(--ym-controls-color-primary-text-enabled_variant)',
                                        padding: '0 0.75rem',
                                    },
                                }),
                            }),
                            // for PulseSync: END experiment search input in the native override dialog
                            // for PulseSync: BEGIN experiment count and scrollable override list
                            (0, r.jsx)('div', {
                                style: { color: 'var(--ym-controls-color-secondary-text-enabled)', fontSize: '0.875rem', fontWeight: 500 },
                                children: ''.concat(R.length, ' / ').concat(pulseSyncMigration_D_T.length, ' experiments'),
                            }),
                            (0, r.jsx)('div', {
                                className: 'PulseSync_experimentsListScroll',
                                style: { flex: '1 1 auto', minHeight: '16rem', overflowY: 'auto' },
                                children: (0, r.jsxs)('ul', {
                                    className: T().experimentsList,
                                    children: [
                                        // for PulseSync: BEGIN render native experiment variant dropdown rows
                                        // for PulseSync: BEGIN iterate filtered experiments and read their default and overridden groups
                                        R.map((e) => {
                                            let a = getExperimentValue(t.overwrittenExperiments, e),
                                                i = getExperimentValue(t.experiments, e);
                                            return (0, r.jsx)(
                                                'li',
                                                {
                                                    className: T().overridedExperiment,
                                                    children: (0, r.jsx)(PulseSyncExperimentOverrideRow, {
                                                        experimentName: e,
                                                        selectedGroup: null == a ? void 0 : a.group,
                                                        defaultGroup: null == i ? void 0 : i.group,
                                                        optionsState: v[e],
                                                        onSelect: g,
                                                        onOpenDropdown: pulseSyncMigration_P_1,
                                                    }),
                                                },
                                                e,
                                            );
                                        }),
                                        // for PulseSync: END iterate filtered experiments and read their default and overridden groups
                                        0 === R.length &&
                                            (0, r.jsx)('li', {
                                                className: T().overridedExperiment,
                                                // for PulseSync: BEGIN empty experiment search result message
                                                children: (0, r.jsx)('span', {
                                                    style: { color: 'var(--ym-controls-color-secondary-text-enabled)', fontSize: '0.875rem', fontWeight: 500 },
                                                    children: 'No experiments found',
                                                }),
                                                // for PulseSync: END empty experiment search result message
                                            }),
                                        // for PulseSync: END render native experiment variant dropdown rows
                                    ],
                                }),
                            }),
                            // for PulseSync: END experiment count and scrollable override list
                        ],
                    });
                });
            var M = a(27253),
                O = a(35412),
                N = a(65418),
                F = a.n(N);
            let L = { path: '/' },
                q = Symbol('invalid-json'),
                V = (e) => {
                    let { rule: t, index: a, readOnly: i, deleteMode: o, onChange: u, getRules: c } = e,
                        h = (0, d.N)().get(l.oo),
                        v = (0, s.useRef)(null),
                        y = (0, s.useRef)(null),
                        p = (0, s.useRef)(null),
                        m = (0, s.useRef)(null),
                        f = (0, s.useCallback)(
                            (e) => {
                                (h.set(M.L, JSON.stringify(e), L, !1), u(e));
                            },
                            [h, u],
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
                                                    q
                                                );
                                            }
                                    },
                                    n = s(r.headers, y, 'headers'),
                                    l = s(r.matchers, p, 'matchers'),
                                    d = s(r.overrides, m, 'overrides');
                                if (n === q || l === q || d === q) return;
                                let u = String(r.mockUrl || '').trim(),
                                    h = String(r.method || '').trim(),
                                    g = String(r.status || '').trim(),
                                    b = String(r.delay || '').trim(),
                                    E = {
                                        url: i,
                                        ...(u ? { mockUrl: u } : {}),
                                        ...(h ? { method: h } : {}),
                                        ...(g ? { status: Number(g) } : {}),
                                        ...(b ? { delay: Number(b) } : {}),
                                        ...(n ? { headers: n } : {}),
                                        ...(l ? { matchers: l } : {}),
                                        ...(d ? { overrides: d } : {}),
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
                        S = (0, s.useCallback)(() => {
                            var e;
                            return null == (e = p.current) ? void 0 : e.setCustomValidity('');
                        }, []),
                        P = (0, s.useCallback)(() => {
                            var e;
                            return null == (e = m.current) ? void 0 : e.setCustomValidity('');
                        }, []);
                    return (0, r.jsxs)('form', {
                        className: F().overrideForm,
                        onSubmit: g,
                        ref: v,
                        children: [
                            (0, r.jsx)(I.p, {
                                containerClassName: F().overrideInput,
                                type: 'text',
                                name: 'url',
                                placeholder: 'URL (обязательно)',
                                required: !0,
                                defaultValue: null == t ? void 0 : t.url,
                                readOnly: i,
                            }),
                            (0, r.jsx)(I.p, {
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
                                            (0, r.jsx)(I.p, {
                                                containerClassName: F().overrideInput,
                                                type: 'text',
                                                name: 'method',
                                                placeholder: 'Method (GET, POST, ...)',
                                                defaultValue: null == t ? void 0 : t.method,
                                            }),
                                            (0, r.jsx)(I.p, {
                                                containerClassName: F().overrideInput,
                                                type: 'number',
                                                name: 'status',
                                                placeholder: 'Status (200)',
                                                defaultValue: null == t ? void 0 : t.status,
                                            }),
                                            (0, r.jsx)(I.p, {
                                                containerClassName: F().overrideInput,
                                                type: 'number',
                                                name: 'delay',
                                                placeholder: 'Delay, ms (1000)',
                                                defaultValue: null == t ? void 0 : t.delay,
                                            }),
                                        ],
                                    }),
                                    (0, r.jsx)(I.p, {
                                        ref: y,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'headers',
                                        placeholder: 'Заголовки (например: {"X-Foo":"bar"})',
                                        defaultValue: (null == t ? void 0 : t.headers) ? (0, O.Gr)(t.headers) : void 0,
                                        onInput: E,
                                    }),
                                    (0, r.jsx)(I.p, {
                                        ref: p,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'matchers',
                                        placeholder: 'Матчеры (например: {"queryString":{"foo":"bar"}})',
                                        defaultValue: (null == t ? void 0 : t.matchers) ? (0, O.Gr)(t.matchers) : void 0,
                                        onInput: S,
                                    }),
                                    (0, r.jsx)(I.p, {
                                        ref: m,
                                        containerClassName: F().overrideInput,
                                        inputClassName: F().jsonInput,
                                        type: 'text',
                                        name: 'overrides',
                                        placeholder: 'Оверрайды (например: {"result":{"foo":"bar"}})',
                                        defaultValue: (null == t ? void 0 : t.overrides) ? (0, O.Gr)(t.overrides) : void 0,
                                        onInput: P,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(n.$, {
                                className: (0, _.$)({ [F().submitButton]: !o }),
                                size: 'xxs',
                                type: 'submit',
                                children: o ? 'Обновить мок' : 'Добавить мок',
                            }),
                            o && (0, r.jsx)(n.$, { size: 'xxs', type: 'button', onClick: b, children: 'Удалить мок' }),
                        ],
                    });
                },
                B = { className: F().closeModalButton },
                U = (e) => 'object' == typeof e && null !== e && 'url' in e && 'string' == typeof e.url,
                K = (0, i.PA)(() => {
                    let {
                            modals: { overwrittenMocksModal: e },
                        } = (0, u.g)(),
                        { formatMessage: t } = (0, b.A)(),
                        a = (0, d.N)().get(l.oo),
                        [i, o] = (0, s.useState)([]),
                        c = (0, s.useRef)(i);
                    ((c.current = i),
                        (0, s.useEffect)(() => {
                            // for PulseSync: BEGIN read native and raw mock rules in the dev panel
                            e.isOpened &&
                                o(
                                    ((e) => {
                                        if (!e) return [];
                                        try {
                                            let t = JSON.parse(e);
                                            return Array.isArray(t) ? t.filter(U) : [];
                                        } catch (e) {
                                            return [];
                                        }
                                    })(a.get(M.L) ?? a.get(M.L, !1)),
                                );
                            // for PulseSync: END read native and raw mock rules in the dev panel
                        }, [e.isOpened, a]));
                    let h = (0, s.useCallback)(() => c.current, []),
                        v = (0, s.useCallback)(() => {
                            window.location.reload();
                        }, []);
                    return (0, r.jsxs)(S.a, {
                        className: F().root,
                        headerClassName: F().header,
                        contentClassName: F().content,
                        closeButtonProps: B,
                        title: 'Переопределение моков',
                        header: (0, r.jsx)(
                            P.m_,
                            {
                                offsetOptions: 4,
                                placement: 'left',
                                text: 'Перезагрузить страницу',
                                children: (0, r.jsx)(n.$, {
                                    className: F().reloadButton,
                                    size: 'xxs',
                                    radius: 'round',
                                    icon: (0, r.jsx)(E.I, { variant: 'reset', size: 'xxs' }),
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
                            (0, r.jsx)(A.DZ, {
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
                                            children: (0, r.jsx)(A.HL, {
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
            var W = a(56717),
                j = a(44750),
                G = a.n(j);
            let Y = 'Интервал выгрузки технических метрик',
                z = (0, i.PA)(() => {
                    let {
                            modals: { techMetricsExportIntervalModal: e },
                        } = (0, u.g)(),
                        t = (0, d.N)(),
                        a = t.get(l.oo),
                        { defaultExportIntervalSeconds: i } = t.get(l.V4).techMetrics,
                        { formatMessage: o } = (0, b.A)(),
                        h = (0, s.useId)(),
                        v = a.get(c.c.TechMetricsExportIntervalSeconds),
                        y = (0, W.F)(v) ? v : i,
                        p = (0, s.useCallback)(
                            (e) => {
                                e.preventDefault();
                                let t = Number(new FormData(e.currentTarget).get('interval'));
                                (0, W.F)(t) && (a.set(c.c.TechMetricsExportIntervalSeconds, t), window.location.reload());
                            },
                            [a],
                        ),
                        m = (0, s.useCallback)(() => {
                            (a.remove(c.c.TechMetricsExportIntervalSeconds), window.location.reload());
                        }, [a]);
                    return (0, r.jsx)(S.a, {
                        className: G().root,
                        headerClassName: G().header,
                        contentClassName: G().content,
                        title: Y,
                        'aria-label': Y,
                        open: e.isOpened,
                        onOpenChange: e.onOpenChange,
                        onClose: e.close,
                        size: 'fitContent',
                        placement: 'center',
                        labelClose: o({ id: 'interface-actions.close' }),
                        children: (0, r.jsxs)('form', {
                            className: G().form,
                            onSubmit: p,
                            children: [
                                (0, r.jsx)('label', { htmlFor: h, children: 'Интервал, с' }),
                                (0, r.jsx)(I.p, { id: h, name: 'interval', type: 'number', min: 1, max: W.Z, defaultValue: y, required: !0 }),
                                (0, r.jsx)(n.$, { size: 'xxs', type: 'submit', children: 'Сохранить и перезагрузить' }),
                                (0, r.jsxs)(n.$, { size: 'xxs', onClick: m, children: ['Сбросить до ', i, ' с'] }),
                            ],
                        }),
                    });
                }),
                Q = () => {
                    let e = (0, d.N)().get(l.oo),
                        t = 'on' === e.get(c.c.AllowAnalyticsLogs),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.AllowAnalyticsLogs, t ? 'default' : 'on'), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логи евгена'],
                    });
                },
                H = () => {
                    let e = (0, d.N)().get(l.oo),
                        t = e.get(c.c.EnableCrossfadeDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableCrossfadeDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логирование кроссфейда'],
                    });
                },
                X = () => {
                    let e = (0, d.N)().get(l.oo),
                        t = e.get(c.c.EnableBurstDebounceDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableBurstDebounceDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' логирование burstDebounce'],
                    });
                },
                Z = () => {
                    let e = (0, d.N)().get(l.oo),
                        t = e.get(c.c.EnableMetricsPluginDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableMetricsPluginDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' debug режим плагина метрик'],
                    });
                },
                J = () => {
                    let e = (0, d.N)().get(l.oo),
                        t = e.get(c.c.EnableYnisonMetricsDebugMode),
                        a = (0, s.useCallback)(() => {
                            (e.set(c.c.EnableYnisonMetricsDebugMode, !t), window.location.reload());
                        }, [e, t]);
                    return (0, r.jsxs)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        onClick: a,
                        children: [t ? 'Выключить' : 'Включить', ' debug режим метрик юнисона'],
                    });
                },
                $ = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { overwrittenExperimentsModal: a },
                        } = (0, u.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.$, { size: 'xxs', className: v().block, variant: 'default', isBlock: !0, onClick: i, children: 'Переопределение экспериментов' });
                }),
                ee = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { overwrittenMocksModal: a },
                        } = (0, u.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.$, { size: 'xxs', className: v().block, variant: 'default', isBlock: !0, onClick: i, children: 'Переопределение моков' });
                }),
                et = (0, i.PA)((e) => {
                    let { togglePanel: t } = e,
                        {
                            modals: { techMetricsExportIntervalModal: a },
                        } = (0, u.g)(),
                        i = (0, s.useCallback)(() => {
                            (a.open(), t());
                        }, [a, t]);
                    return (0, r.jsx)(n.$, {
                        size: 'xxs',
                        className: v().block,
                        variant: 'default',
                        isBlock: !0,
                        'aria-haspopup': 'dialog',
                        onClick: i,
                        children: 'Интервал выгрузки метрик',
                    });
                }),
                ea = (e) => {
                    let { togglePanel: t, isGeoWidgetShown: a, onToggleGeoWidget: i } = e;
                    return (0, r.jsxs)('div', {
                        className: v().panel,
                        children: [
                            (0, r.jsx)(Q, {}),
                            (0, r.jsx)(H, {}),
                            (0, r.jsx)(X, {}),
                            (0, r.jsx)(Z, {}),
                            (0, r.jsx)(et, { togglePanel: t }),
                            (0, r.jsx)(J, {}),
                            (0, r.jsx)($, { togglePanel: t }),
                            (0, r.jsx)(ee, { togglePanel: t }),
                            // for PulseSync: BEGIN remove the upstream debug geo widget toggle
                            // for PulseSync: END remove the upstream debug geo widget toggle
                        ],
                    });
                },
                er = () => {
                    let e = (0, d.N)().get(l.P0).get(o.qV),
                        [t, a] = (0, s.useState)(!1),
                        [i, u] = (0, s.useState)(!1),
                        c = (0, s.useCallback)(() => a((e) => !e), []),
                        h = (0, s.useCallback)(() => {
                            u((e) => !e);
                        }, []),
                        y = (0, s.useCallback)(() => {
                            u(!1);
                        }, []);
                    return e
                        ? (0, r.jsxs)(r.Fragment, {
                              children: [
                                  (0, r.jsxs)('div', {
                                      className: v().root,
                                      children: [
                                          (0, r.jsx)(n.$, { size: 'xxs', onClick: c, children: 'dev' }),
                                          t && (0, r.jsx)(ea, { togglePanel: c, isGeoWidgetShown: i, onToggleGeoWidget: h }),
                                      ],
                                  }),
                                  (0, r.jsx)(z, {}),
                                  (0, r.jsx)(w, {}),
                                  (0, r.jsx)(K, {}),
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
                d = a(27594);
            let u = async (e, t) =>
                    void 0 === t ? void (await e.getAbout()) : void 0 !== t.accountData ? void (await e.getAbout(t.accountData)) : void e.setAboutRejected(),
                c = async (e, t) =>
                    void 0 === t ? void (await e.getData()) : void 0 !== t.experimentsData ? void (await e.getData(t.experimentsData)) : void e.setRejected(),
                h = async (e) => {
                    let { userAccountData: t, userId: a, store: r, withPins: i = !0 } = e,
                        { user: s, experiments: n, pinsCollection: o, disclaimersDictionary: l } = r;
                    if ((await u(s, t), s.puid && a.setPassportUid(s.puid), await Promise.allSettled([c(n, t), l.getDisclaimers()]), s.isAuthorized)) {
                        let e = [s.getSettings(), r.library.getData()];
                        (i && e.push(o.getData()), await Promise.allSettled(e));
                    }
                },
                v = (0, r.PA)((e) => {
                    let { children: t, ...a } = e,
                        r = (0, o.g)(),
                        u = (0, n.N)().get(s.WA);
                    return (
                        (0, d.l)(r.settings),
                        r.user.puid && u.setPassportUid(r.user.puid),
                        r.user.account.loadingState === l.G.IDLE && (0, i.use)(h({ store: r, userId: u, ...a })),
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
        44750: (e) => {
            e.exports = {
                root: 'TechMetricsExportIntervalModal_root__LY66Y',
                header: 'TechMetricsExportIntervalModal_header__ZzNs4',
                content: 'TechMetricsExportIntervalModal_content__jTZen',
                form: 'TechMetricsExportIntervalModal_form__lGE__',
            };
        },
        46573: (e, t, a) => {
            'use strict';
            a.d(t, { DeeplinkInitializer: () => y });
            var r = a(84961),
                i = a(53548),
                s = a(58390),
                n = a(78275),
                o = a(98427),
                l = a(47964),
                d = a(72288),
                u = a(68986),
                c = a(34303),
                h = a(14912);
            let v = [c.K.DEEPLINK, c.K.SEEDS, c.K.STATION_ID, c.K.OPEN_PLAYER, c.K.SCREEN],
                y = (0, r.PA)(
                    () => (
                        (() => {
                            let { fullscreenPlayer: e, sonataState: t, user: a, location: r, freeAccess: y } = (0, d.g)(),
                                p = (0, s.useSearchParams)(),
                                m = (0, h.X)(),
                                f = p.get(c.K.SEEDS),
                                g = p.get(c.K.STATION_ID),
                                { state: b, toggleTrue: E } = (0, n.e)(!1),
                                S = (0, i.useMemo)(() => {
                                    let e = f ? f.split(',') : [];
                                    return (g && e.unshift(g), e);
                                }, [f, g]),
                                { togglePlay: P } = (0, l.B)({ seeds: S, pageIdForFrom: o.b.RADIO, blockIdForFrom: S.join('_') });
                            ((0, i.useEffect)(() => {
                                if (b) {
                                    let e = new URL(window.location.href);
                                    (v.forEach((t) => e.searchParams.delete(t)), m(e.toString()), r.setHref(window.location.href));
                                }
                            }, [r, m, b, r.href]),
                                (0, i.useEffect)(() => {
                                    if (p.get(c.K.DEEPLINK) === u.v.PLAY_VIBE) {
                                        if (!a.isAuthorized || y.isFreeWebUser) return void E();
                                        (t.setShouldApplyYnisonState(!1), P(), 'true' === p.get(c.K.OPEN_PLAYER) && e.open(), E());
                                    }
                                    return () => {
                                        t.setShouldApplyYnisonState(!0);
                                    };
                                }, [y.isFreeWebUser, e, p, E, t, P, a.isAuthorized]));
                        })(),
                        null
                    ),
                );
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
                d = a(29993),
                u = a(7123),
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
                let { seeds: E = [m.M1], pageIdForFrom: S, blockIdForFrom: P, onPlayInterrupted: A, parentContextId: _ } = e,
                    { from: k } = (0, h.f)(
                        ((e, t) =>
                            !t || (null == e ? void 0 : e.includes(f)) || t.includes(f) ? { pageId: e, blockId: t } : { pageId: e, blockId: ''.concat(t, '-').concat(f) })(
                            S,
                            P,
                        ),
                    ),
                    { formatMessage: I } = (0, s.A)(),
                    C = (0, b.e)(),
                    { notify: R } = (0, y.l)(),
                    { sonataState: T, vibe: x, fullscreenPlayer: D, user: w, freeAccess: M } = (0, p.g)(),
                    [O, N] = (0, i.useState)(null),
                    F = (0, d.c)(() => (D.isOpened ? v.u.FULLSCREEN_ERROR : v.u.ERROR));
                ((0, i.useEffect)(() => {
                    let e =
                        null == C
                            ? void 0
                            : C.state.currentContext.onChange(() => {
                                  (0, n.i)(C.state.currentContext.value) ? N(C.state.currentContext.value) : N(null);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [C]),
                    (0, i.useEffect)(() => {
                        let e =
                            null == O
                                ? void 0
                                : O.observableActiveSession.onChange(() => {
                                      var e, t;
                                      (null == O || null == (e = O.observableActiveSession.value) ? void 0 : e.wave) &&
                                          x.setVibe(null == O || null == (t = O.observableActiveSession.value) ? void 0 : t.wave);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [O, x]));
                let L = (0, d.c)(async (e) => {
                        try {
                            await (null == C
                                ? void 0
                                : C.playContext({
                                      contextData: {
                                          type: o.K.Vibe,
                                          meta: { id: (0, l.f)(e) },
                                          seeds: e,
                                          from: k,
                                          includeTracksInResponse: !0,
                                          interactive: !0,
                                          parentContextId: _,
                                      },
                                      loadContextMeta: !0,
                                  }));
                        } catch (e) {
                            R((0, r.jsx)(c.h, { error: I({ id: 'vibe-errors.start-vibe' }) }), { containerId: F() });
                        }
                    }),
                    q = (0, d.c)(async (e) => {
                        if (C && O)
                            try {
                                await O.setSettings({ seeds: e, queueState: C.state.queueState, interactive: !0, from: k });
                            } catch (e) {
                                R((0, r.jsx)(c.h, { error: I({ id: 'vibe-errors.apply-vibe-setting' }) }), { containerId: F() });
                            }
                    }),
                    V = (0, d.c)(async (e) => {
                        if (C)
                            try {
                                await C.restartContext({ playAfterRestart: e });
                            } catch (e) {
                                R((0, r.jsx)(c.h, { error: I({ id: 'error-messages.something-went-wrong' }) }), { containerId: F() });
                            }
                    }),
                    B = !!O,
                    U = B && (0, g._)(null != (a = null == (t = x.meta) ? void 0 : t.seeds) ? a : [], E),
                    K = U && T.status === u.MT.PLAYING,
                    W = U && T.status === u.MT.PAUSED;
                (0, i.useEffect)(() => {
                    K && x.setIsApplying(!1);
                }, [K, x]);
                let j = (0, d.c)(async () => {
                        if (!K && (M.isFreeWebUser || !w.isAuthorized)) {
                            null == A || A();
                            return;
                        }
                        (x.setIsApplying(!0), await L(E), x.setIsApplying(!1));
                    }),
                    G = (0, d.c)(async (e, t) => {
                        var a;
                        x.setIsApplying(!0);
                        let r = [];
                        if (x.meta && Array.isArray(null == (a = x.meta) ? void 0 : a.seeds))
                            if (x.meta.seeds.includes(e)) r = x.meta.seeds.filter((t) => t !== e);
                            else if (t) r = [e, ...x.meta.seeds.filter((e) => e.includes('setting'))];
                            else {
                                let t = e.split(':')[0];
                                r = t
                                    ? ['settingDiversity', 'settingMoodEnergy', 'settingLanguage'].includes(t)
                                        ? [...x.meta.seeds.filter((e) => !e.startsWith(''.concat(t, ':'))), e]
                                        : [...x.meta.seeds, e]
                                    : [...x.meta.seeds];
                            }
                        else r = [e];
                        (O ? (await q(r), await V(!0)) : await L(r), x.setIsApplying(!1));
                    });
                return {
                    isVibeContext: B,
                    isPlaying: K,
                    isPaused: W,
                    isCurrent: U,
                    togglePlay: j,
                    resetContext: (0, d.c)(async function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [m.M1];
                        (x.setIsApplying(!0), O ? (await q(e), await V(!0)) : await L(e), x.setIsApplying(!1));
                    }),
                    applySetting: G,
                    // for PulseSync: BEGIN play native wave seeds through the authorized playback flow
                    playSeeds: (0, d.c)(async (e) => {
                        let t = Array.isArray(e) && e.length > 0 ? e : E;
                        if (M.isFreeWebUser || !w.isAuthorized) {
                            null == A || A();
                            return;
                        }
                        (x.setIsApplying(!0), O ? (await q(t), await V(!0)) : await L(t), x.setIsApplying(!1));
                    }),
                    // for PulseSync: END play native wave seeds through the authorized playback flow
                };
            };
        },
        49602: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => i });
            var r = a(18593);
            function i(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Artist;
            }
        },
        51646: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { r: () => r }),
                (function (e) {
                    ((e.TRACK = 'track'), (e.SET = 'set'), (e.TRAILER = 'trailer'), (e.NON_MUSIC = 'non_music'));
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
        56717: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i, Z: () => r });
            let r = Math.floor(2147483.647),
                i = (e) => 'number' == typeof e && Number.isInteger(e) && e > 0 && e <= r;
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
            a.d(t, { CrackdownInitializer: () => u });
            var r = a(84961),
                i = a(72288),
                s = a(97956),
                n = a(53548),
                o = a(29993),
                l = a(7123),
                d = a(9630);
            let u = (0, r.PA)(() => {
                var e;
                let {
                    user: t,
                    modals: { crackdownModal: a },
                    settings: { isMobile: r },
                    experiments: u,
                    sonataState: c,
                    desktopPaywall: h,
                    freeAccess: v,
                } = (0, i.g)();
                ((e) => {
                    let { isEnabled: t, intervalMs: a, modal: r, playbackId: i, sonataState: s, isPaywallOpen: u } = e,
                        c = (0, n.useRef)(new Date()),
                        h = (0, d.e)(),
                        v = (0, o.c)(() => {
                            c.current = new Date();
                        }),
                        y = (0, o.c)(() => {
                            c.current.getTime() < Date.now() - (null != a ? a : 18e5) && !u && (r.open(), v());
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
                    })(null == (e = u.getExperiment(s.z.WebNextCrackdownInterval)) ? void 0 : e.value.interval),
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
            a.d(t, { ShortcutsProvider: () => _ });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(41168),
                o = a(9519),
                l = a(51235),
                d = a(39947),
                u = a(51318);
            let c = () => ({
                [u.l.TOGGLE_PLAY]: {},
                [u.l.TOGGLE_MUTE]: {},
                [u.l.INCREASE_VOLUME]: { repeatable: !0 },
                [u.l.DECREASE_VOLUME]: { repeatable: !0 },
                [u.l.LIKE]: {},
                [u.l.DISLIKE]: {},
                [u.l.MOVE_FORWARD]: { repeatable: !0 },
                [u.l.MOVE_BACKWARD]: { repeatable: !0 },
                [u.l.SLIDE_FORWARD]: { repeatable: !0 },
                [u.l.SLIDE_BACKWARD]: { repeatable: !0 },
                [u.l.TOGGLE_REPEAT]: {},
                [u.l.TOGGLE_SHUFFLE]: {},
                [u.l.TOGGLE_FULLSCREEN_PLAYER]: {},
                [u.l.CLOSE]: {},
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
                                    (s === d.Y.ARROW_LEFT || s === d.Y.ARROW_RIGHT || s === d.Y.ARROW_UP || s === d.Y.ARROW_DOWN))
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
                [u.l.TOGGLE_PLAY]: [new y({ code: d.Y.KEY_K })],
                [u.l.TOGGLE_MUTE]: [new y({ code: d.Y.KEY_M })],
                [u.l.INCREASE_VOLUME]: [new y({ code: d.Y.ARROW_UP })],
                [u.l.DECREASE_VOLUME]: [new y({ code: d.Y.ARROW_DOWN })],
                [u.l.LIKE]: [new y({ code: d.Y.KEY_F })],
                [u.l.DISLIKE]: [new y({ code: d.Y.KEY_D })],
                [u.l.MOVE_FORWARD]: [new y({ code: d.Y.KEY_N })],
                [u.l.MOVE_BACKWARD]: [new y({ code: d.Y.KEY_P })],
                [u.l.SLIDE_FORWARD]: [new y({ code: d.Y.ARROW_RIGHT }), new y({ code: d.Y.KEY_L })],
                [u.l.SLIDE_BACKWARD]: [new y({ code: d.Y.ARROW_LEFT }), new y({ code: d.Y.KEY_J })],
                [u.l.TOGGLE_REPEAT]: [new y({ code: d.Y.KEY_R })],
                [u.l.TOGGLE_SHUFFLE]: [new y({ code: d.Y.KEY_S })],
                [u.l.TOGGLE_FULLSCREEN_PLAYER]: [new y({ code: d.Y.KEY_W })],
                [u.l.CLOSE]: [new y({ code: d.Y.ESC })],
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
                S = a(41928),
                P = a(9630);
            let A = null,
                _ = (0, i.PA)((e) => {
                    let { children: t } = e,
                        { sonataState: a } = (0, g.g)(),
                        i = (0, s.useMemo)(() => (A || (A = new p(new f())), A), []);
                    return (
                        ((e) => {
                            let { controller: t, sonataState: a, playbackId: r, groupId: i } = e,
                                n = (0, P.e)(),
                                o = (0, S.N)(),
                                l = (0, b.d)(),
                                d = o.get(E.oo);
                            ((0, s.useEffect)(
                                () => (
                                    null == t ||
                                        t.addShortcutsListener(i, u.l.DECREASE_VOLUME, () => {
                                            null == n || n.decreaseExponentVolume(0.05, r);
                                        }),
                                    null == t ||
                                        t.addShortcutsListener(i, u.l.INCREASE_VOLUME, () => {
                                            null == n || n.increaseExponentVolume(0.05, r);
                                        }),
                                    null == t ||
                                        t.addShortcutsListener(i, u.l.TOGGLE_MUTE, async () => {
                                            let e = null == n ? void 0 : n.getState(r).playerState.exponentVolume.value;
                                            void 0 !== e && (await l(a, e, r));
                                        }),
                                    () => {
                                        (null == t || t.removeShortcutsListener(i, u.l.DECREASE_VOLUME),
                                            null == t || t.removeShortcutsListener(i, u.l.INCREASE_VOLUME),
                                            null == t || t.removeShortcutsListener(i, u.l.TOGGLE_MUTE));
                                    }
                                ),
                                [t, r, n, d, l, a, i],
                            ),
                                (0, s.useEffect)(() => {
                                    if (!a.isGenerativeContext)
                                        return (
                                            null == t ||
                                                t.addShortcutsListener(i, u.l.MOVE_BACKWARD, async () => {
                                                    var e;
                                                    (null == n || null == (e = n.getState(r).currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                                        (await n.moveBackward(r));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, u.l.MOVE_FORWARD, async () => {
                                                    var e;
                                                    (null == n || null == (e = n.getState(r).currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                                        (await (null == n ? void 0 : n.moveForward(r)));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, u.l.SLIDE_BACKWARD, async () => {
                                                    (null == n ? void 0 : n.getState(r).playerState.progress.value.duration) &&
                                                        (await (null == n ? void 0 : n.slideBackward(2, r)));
                                                }),
                                            null == t ||
                                                t.addShortcutsListener(i, u.l.SLIDE_FORWARD, async () => {
                                                    (null == n ? void 0 : n.getState(r).playerState.progress.value.duration) &&
                                                        (await (null == n ? void 0 : n.slideForward(2, r)));
                                                }),
                                            () => {
                                                (null == t || t.removeShortcutsListener(i, u.l.MOVE_FORWARD),
                                                    null == t || t.removeShortcutsListener(i, u.l.MOVE_BACKWARD),
                                                    null == t || t.removeShortcutsListener(i, u.l.SLIDE_BACKWARD),
                                                    null == t || t.removeShortcutsListener(i, u.l.SLIDE_FORWARD));
                                            }
                                        );
                                }, [t, n, d, a.isGenerativeContext, r, i]));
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
                    d = window.location.host,
                    u = t || d,
                    c = 'https://'.concat(u),
                    h = 'https://'
                        .concat(u)
                        .concat(r)
                        .concat(l ? '?' : '')
                        .concat(l);
                ((c = u),
                    (h = ''
                        .concat(u)
                        .concat(r)
                        .concat(l ? '?' : '')
                        .concat(l)),
                    a.setPathname(r),
                    a.setSearchParams(l),
                    a.setHost(u),
                    a.setTld((0, s.f)(u) || o.l),
                    a.setOrigin(c),
                    a.setHref(h));
            });
        },
        60826: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => v }));
            var r = a(88800),
                i = a(65724),
                s = a(53548),
                n = a(78275),
                o = a(53647),
                l = a(41731),
                d = a(66470),
                u = a(61435),
                c = a(34058),
                h = a.n(c);
            let v = (e) => {
                let { children: t } = e,
                    // for PulseSync: BEGIN start with the window minimized preference
                    { state: a, toggleTrue: c } = (0, n.e)(Boolean(window.nativeSettings?.get?.('modSettings.window.minimizedStart'))),
                    // for PulseSync: END start with the window minimized preference
                    { state: v, toggleTrue: y } = (0, n.e)(!1),
                    { getThemeFromStorage: p } = (0, u.Q)(new o.si()),
                    m = (0, s.useMemo)(() => {
                        var e;
                        return null != (e = p()) ? e : (0, d.V)();
                    }, [p]),
                    f = (0, s.useMemo)(() => ''.concat('', '/media/splash_screen/splash_screen_').concat(m, '.webm'), [m]),
                    g = (0, s.useMemo)(() => ({ isVisible: !a }), [a]);
                return (0, r.jsxs)(l.n.Provider, {
                    value: g,
                    children: [
                        !a &&
                            (0, r.jsx)('div', {
                                className: (0, i.$)(h().root, h()['root_'.concat(m)], { [h().root_hidden]: v }),
                                onAnimationEnd: c,
                                children: (0, r.jsx)('video', {
                                    className: h().video,
                                    autoPlay: !0,
                                    muted: !0,
                                    playsInline: !0,
                                    onEnded: y,
                                    onError: c,
                                    children: (0, r.jsx)('source', { src: f, type: 'video/webm' }),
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
                // for PulseSync: BEGIN native experiment override row CSS class bindings
                row: 'OverwrittenExperimentsModal_row__W6A7r',
                textContainer: 'OverwrittenExperimentsModal_textContainer__5m84F',
                title: 'OverwrittenExperimentsModal_title__kMZ2J',
                description: 'OverwrittenExperimentsModal_description__m9r4M',
                selectButton: 'OverwrittenExperimentsModal_selectButton__P0v2_',
                // for PulseSync: END native experiment override row CSS class bindings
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
        72542: (e, t, a) => {
            'use strict';
            a.d(t, { Xn: () => s, cy: () => i, pE: () => r });
            let r = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                i = 'yandex',
                s = 'ru-RU';
        },
        74559: (e, t, a) => {
            'use strict';
            a.d(t, { UgcUploadInitializer: () => S });
            var r = a(84961),
                i = a(53548),
                s = a(72288),
                n = a(88800),
                o = a(50987),
                l = a(29595),
                d = a(74965),
                u = a(66943),
                c = a(74648),
                h = a(17392),
                v = a(29504),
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
                                children: (0, n.jsx)(v.HL, { className: f().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: t }),
                            }),
                        [t, a],
                    ),
                    o = (0, i.useMemo)(
                        () =>
                            'error' === r
                                ? (0, n.jsx)(v.HL, {
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      'data-test-id': h.S7.BASE_NOTIFICATION_UGC_TRACK_ERROR_TEXT,
                                      children: (0, n.jsx)(c.A, { id: 'ugc.notification-unknown-error', values: { playlistName: s } }),
                                  })
                                : (0, n.jsxs)(v.HL, {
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
            let S = (0, r.PA)(() => {
                let { ugcUploadCenter: e } = (0, s.g)(),
                    t = (0, i.useRef)(void 0);
                (() => {
                    var e;
                    let {
                            ugcUploadCenter: { notifications: t },
                            playlist: a,
                        } = (0, s.g)(),
                        { notify: r } = (0, d.l)(),
                        { formatMessage: c } = (0, o.A)();
                    (0, i.useEffect)(() => {
                        t.showAllNotifications().forEach((e) => {
                            switch (e.type) {
                                case E.u.FILE_TOO_LARGE:
                                    r((0, n.jsx)(u.h, { error: c({ id: 'ugc.notification-too-large-file-error' }) }), { containerId: l.u.ERROR });
                                    break;
                                case E.u.TOO_MANY_FILES:
                                    r((0, n.jsx)(u.h, { error: c({ id: 'ugc.notification-too-many-files-error' }) }), { containerId: l.u.ERROR });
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
            a.d(t, { UlitochkaInitializer: () => d });
            var r = a(88800),
                i = a(84961),
                s = a(55555),
                n = a(29993),
                o = a(72288),
                l = a(97956);
            let d = (0, i.PA)((e) => {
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
        81710: (e, t, a) => {
            'use strict';
            (a.d(t, { AuthorizationChecker: () => c }), a(88800));
            var r = a(84961),
                i = a(58390),
                s = a(53548),
                n = a(30282);
            a(35412);
            var o = a(4086),
                l = a(41928),
                d = a(72288),
                u = a(97956);
            let c = (0, r.PA)((e) => {
                var t;
                let { nonce: a } = e,
                    r = (0, s.useContext)(i.ServerInsertedHTMLContext),
                    c = (0, l.N)(),
                    {
                        experiments: h,
                        user: v,
                        location: { pathname: y, searchParams: p, host: m, tld: f },
                    } = (0, d.g)(),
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
                            i = t.getExperiment(u.z.WebNextAuthPerf),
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
            a.d(t, { SavedOfferInitializer: () => d });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(15253);
            let d = (0, r.PA)(() => {
                let {
                        paymentWidgetModal: {
                            modal: e,
                            setTarget: t,
                            setTariffOfferName: a,
                            setServiceSessionId: r,
                            setIsSilent: d,
                            setOffersBatchId: u,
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
                    (p.remove(l.c.Offer), t(s), d(y), r(n), u(m), c(f), o && a(o), e.open());
                }, [v.isFreeUser, p, e, a, t, r, d, u, c, h.isAuthorized]);
            });
        },
        85230: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => n });
            var r = a(30282),
                i = a(83210),
                s = a(8438);
            let n = () => {
                let e = (0, i.B)(),
                    t = (0, s.y)();
                return (0, r.CP)(t, e);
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
                d = a(88349);
            let u = o.gK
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
                                            i = (0, d.f)(r.host);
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
                    d = o.get(c.V4),
                    m = o.get(c.QG),
                    [f] = (0, s.useState)(() => u.create()),
                    {
                        loadingState: g,
                        data: { hasPlus: b, userSessionRegionIso: E, geoRegionIso: S },
                    } = a.account,
                    P = i.loadingState,
                    A = g === l.G.RESOLVE && P === l.G.RESOLVE && i.checkExperiment(y.z.WebNextLegalRedirects, 'on'),
                    _ = A && i.checkExperiment(y.z.WebNextLegalRedirectsToKG, 'on');
                return (
                    (0, s.useEffect)(() => {
                        f.resolve({
                            accountLoadingState: g,
                            experimentsLoadingState: P,
                            isExperimentEnabled: A,
                            hasPlus: b,
                            userSessionRegionIso: E,
                            geoRegionIso: S,
                            href: window.location.href,
                            rules: (0, n.z)(d.legalRedirects, _),
                        });
                        let e = f.takeRedirect();
                        e && window.location.replace(m.getPassportPushUrl(e));
                    }, [f, g, P, A, _, b, E, S, d, m]),
                    f.isWaiting ? (0, r.jsx)(p.AppSuspenseLoader, {}) : t
                );
            });
        },
        88726: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { N: () => r }),
                (function (e) {
                    ((e.MP3 = 'mp3'),
                        (e.FLAC = 'flac'),
                        (e.AAC = 'aac'),
                        (e.HEAAC = 'he-aac'),
                        (e.FLACMP4 = 'flac-mp4'),
                        (e.AACMP4 = 'aac-mp4'),
                        (e.HEAACMP4 = 'he-aac-mp4'));
                })(r || (r = {})));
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
            a.d(t, { TagSandboxInitializer: () => u });
            var r = a(84961),
                i = a(53548),
                s = a(4086),
                n = a(41928),
                o = a(72288),
                l = a(97956),
                d = a(74773);
            let u = (0, r.PA)(() => {
                let { experiments: e } = (0, o.g)(),
                    t = (0, n.N)().get(s.RD),
                    a = e.loadingState === d.G.RESOLVE && e.isExperimentActive(l.z.WebNextTagSandbox);
                return (
                    (0, i.useEffect)(() => {
                        a && t.connect();
                    }, [a, t]),
                    null
                );
            });
        },
        92503: (e, t, a) => {
            'use strict';
            a.d(t, { SonataProvider: () => sP });
            // for PulseSync: BEGIN report player state, actions, queue neighbors and volume to the desktop bridge
            function getPulseSyncPlaybackCodec(entity) {
                const source = entity?.mediaSourceData;
                const trackId = entity?.data?.meta?.id;
                const sourceTrackId = source?.data?.trackId;
                if (source?.type !== 'downloadInfoSource' || trackId == null) return null;
                if (sourceTrackId != null && String(sourceTrackId) !== String(trackId)) return null;
                const codec = source.data.codec;
                return typeof codec === 'string' ? codec.trim().toUpperCase() || null : null;
            }
            // for PulseSync: BEGIN distinguish unloaded library from an explicit unlike
            function getPulseSyncTrackLike(entity) {
                const library = entity?.likeStore;
                const id = entity?.data?.meta?.id;
                if (id == null || !library || (library.tracks && library.tracks.revision == null)) return;
                return library.isTrackLiked?.(id);
            }
            // for PulseSync: END distinguish unloaded library from an explicit unlike
            function reportPulseSyncPlayerState(player) {
                if (!player) return;
                const state = player.state;
                const queue = state.queueState;
                const index = queue.index.value ?? 0;
                const order = queue.order.value;
                const entities = queue.entityList.value;
                const entity = queue.currentEntity.value?.entity;
                const track = entity?.data?.meta;
                const actions = state.currentContext.value?.availableActions;
                const previousIndex = index > 0 ? (order?.[index - 1] ?? index - 1) : null;
                const nextIndex = index + 1 < (entities?.length ?? 0) ? (order?.[index + 1] ?? index + 1) : null;
                window.musicDesktop?.player.reportState({
                    status: state.playerState.status.value,
                    isPlaying: state.playerState.status.value === 'playing',
                    canMoveBackward: actions?.moveBackward?.value,
                    canMoveForward: actions?.moveForward?.value,
                    track,
                    playbackCodec: getPulseSyncPlaybackCodec(entity),
                    progress: state.playerState.progress.value,
                    availableActions: {
                        moveBackward: actions?.moveBackward?.value,
                        moveForward: actions?.moveForward?.value,
                        repeat: actions?.repeat?.value,
                        shuffle: actions?.shuffle?.value,
                        speed: actions?.speed?.value,
                    },
                    actionsStore: {
                        repeat: queue.repeat.value,
                        shuffle: queue.shuffle.value,
                        isLiked: getPulseSyncTrackLike(entity),
                        isDisliked: !!entity?.likeStore?.isTrackDisliked?.(track?.id),
                    },
                    previousTrack: previousIndex == null ? void 0 : entities?.[previousIndex]?.entity?.data?.meta,
                    nextTrack: nextIndex == null ? void 0 : entities?.[nextIndex]?.entity?.data?.meta,
                    volume: state.playerState.exponentVolume.value,
                });
            }
            // for PulseSync: END report player state, actions, queue neighbors and volume to the desktop bridge
            var r,
                i,
                s,
                n,
                o,
                l,
                d,
                u,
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
                S,
                P,
                A,
                _,
                k,
                I,
                C,
                R,
                T,
                x,
                D = a(88800),
                w = a(71625),
                M = a(84961),
                O = a(53548),
                N = a(30282),
                F = a(9519),
                L = a(7123),
                q = a(54667),
                V = a(44349),
                B = a(61499),
                U = a(56928);
            !(function (e) {
                ((e.PLAYING = 'playing'), (e.NOT_PLAYING = 'not-playing'));
            })(r || (r = {}));
            let K = (e) =>
                !!(
                    'object' == typeof e &&
                    e &&
                    'streamProgress' in e &&
                    'object' == typeof e.streamProgress &&
                    e.streamProgress &&
                    'endPositionSec' in e.streamProgress &&
                    'number' == typeof e.streamProgress.endPositionSec
                );
            class W {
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
                    return 'contentWarning' in this.entityData.meta && this.entityData.meta.contentWarning === B.K.EXPLICIT;
                }
                get everFinished() {
                    return K(this.entityData.meta) ? this.entityData.meta.streamProgress.everFinished : null;
                }
                set everFinished(e) {
                    K(this.entityData.meta) && null !== e && (this.entityData.meta.streamProgress.everFinished = e);
                }
                hasPlayId() {
                    return '' !== this.playId;
                }
                constructor(e) {
                    ((0, F._)(this, 'entityData', void 0),
                        (0, F._)(this, 'likeStore', void 0),
                        (0, F._)(this, 'entityPlayId', ''),
                        (0, F._)(this, 'entityAddTracksToPlayerTime', ''),
                        (0, F._)(this, 'entityTimeStagesOfPlayback', []),
                        (0, F._)(this, 'mediaElementErrorReloadCounter', 0),
                        (0, F._)(this, 'mediaSourceData', null),
                        (0, F._)(this, 'expectedQuality', null),
                        (0, F._)(this, 'startPosition', null),
                        (0, F._)(this, 'contentType', U.e.AUDIO),
                        (0, F._)(this, 'hidden', !1),
                        (this.entityData = e.data),
                        (this.likeStore = e.likeStore));
                }
            }
            class j extends W {}
            class G extends W {
                constructor(...e) {
                    (super(...e), (0, F._)(this, 'contentType', U.e.DOWNLOADED_AUDIO));
                }
            }
            class Y extends W {}
            class z extends W {
                get isAvailable() {
                    return !1;
                }
                get isDisliked() {
                    return !1;
                }
            }
            var Q = a(39499);
            class H extends Q.t {
                constructor(e, { code: t = 'E_ENTITY_FACTORY', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'EntityFactoryException'), Object.setPrototypeOf(this, H.prototype));
                }
            }
            class X extends W {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, F._)(this, 'contentType', U.e.HLS));
                }
            }
            class Z extends W {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
            }
            class J extends W {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, F._)(this, 'contentType', U.e.CLIP));
                }
            }
            class $ extends W {
                get isAvailable() {
                    return !0;
                }
                get isDisliked() {
                    return !1;
                }
                constructor(...e) {
                    (super(...e), (0, F._)(this, 'contentType', U.e.HLS));
                }
            }
            class ee {
                create(e) {
                    let t = null,
                        { data: a } = e;
                    void 0 === a.fromCurrentContext && (a.fromCurrentContext = !0);
                    try {
                        switch (a.type) {
                            case V.R.Music:
                                t = new j({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.DownloadedMusic:
                                t = new G({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.VibeTrack:
                                t = new Y({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.Generative:
                                t = new X({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.SmartPreview:
                                t = new Z({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.Clip:
                                t = new J({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.Radio:
                                t = new $({ data: a, likeStore: this.likeStore });
                                break;
                            case V.R.Unknown:
                                (a.meta.type, q.S.MUSIC, (t = new j({ data: { ...a, type: V.R.Music }, likeStore: this.likeStore })));
                                break;
                            case L.z4.Unloaded:
                                t = new z({ data: a, likeStore: this.likeStore });
                        }
                    } catch (e) {
                        throw new H('Error while creating entity', { cause: e, data: { type: a.type, meta: a.meta } });
                    }
                    if (null !== t) return t;
                    throw new H('Cannot create entities with nonexistent type', { code: 'E_NONEXISTENT_ENTITY_TYPE', data: { type: a.type, meta: a.meta } });
                }
                constructor(e) {
                    ((0, F._)(this, 'likeStore', void 0), (this.likeStore = e.likeStore));
                }
            }
            var et = a(68211),
                ea = a(18593);
            function er(e, t) {
                let a = [];
                for (let r of e) for (let e of r) a.push({ type: L.z4.Unloaded, meta: e, additional: t });
                return a;
            }
            var ei = a(82141);
            class es extends Q.t {
                constructor(e, { code: t = 'E_CONTEXT', name: a, ...r } = {}) {
                    (super(e, { code: t, ...r }),
                        (0, F._)(this, 'name', void 0),
                        (this.name = null != a ? a : 'ContextException'),
                        Object.setPrototypeOf(this, es.prototype));
                }
            }
            class en extends L.EX {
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
                    ((t = n instanceof Q.t ? n : new es(r, { name: a, cause: (0, et.createObjectFromError)(s), data: i })),
                        this.logger.error(t, { ...t.data, code: t.code, cause: t.cause, stack: t.stack, message: t.message }));
                }
                constructor({ logger: e }) {
                    (super(),
                        (0, F._)(this, 'isCurrent', !1),
                        (0, F._)(this, 'actions', {
                            moveBackward: new ei.cJ(!1),
                            moveForward: new ei.cJ(!0),
                            repeat: new ei.cJ(null),
                            shuffle: new ei.cJ(null),
                            speed: new ei.cJ(null),
                        }),
                        (0, F._)(this, 'from', ''),
                        (0, F._)(this, 'utmLink', void 0),
                        (0, F._)(this, 'logger', void 0),
                        (this.logger = e));
                }
            }
            function eo(e, t) {
                return e.map((e) => ({ type: V.R.SmartPreview, meta: e, additional: t }));
            }
            class el extends en {
                loadTrailer() {
                    return this.albumsResource
                        .getTrailer({ albumId: Number(this.contextData.meta.id) })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new es('Error in AlbumContext', {
                                code: 'E_ALBUM_LOAD_TRAILER',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    return this.albumsResource
                        .getAlbumWithRichTracks({ albumId: Number(this.contextData.meta.id), resumeStream: !0 })
                        .then((e) => ((this.contextData.meta = e), e))
                        .catch((e) => {
                            throw new es('Error in AlbumContext', {
                                code: 'E_ALBUM_LOAD_CONTEXT_META',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    return this.contextData.trailer
                        ? this.loadTrailer().then((t) => eo(t.trailer.tracks, e))
                        : this.contextData.meta.volumes
                          ? Promise.resolve(er(this.contextData.meta.volumes, e))
                          : this.loadContextMeta().then((t) => Promise.resolve(er(t.volumes, e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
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
                    (super(e), (0, F._)(this, 'contextData', void 0), (0, F._)(this, 'albumsResource', void 0), (0, F._)(this, 'variables', void 0));
                    let { data: t, albumsResource: a, variables: r } = e;
                    ((this.albumsResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            var ed = a(67960);
            class eu extends en {
                loadTrailer() {
                    let { uid: e, kind: t } = (0, ed.I)(this.contextData.meta.id);
                    return this.usersResource
                        .getPlaylistTrailer({ userId: e, playlistKind: t })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new es('Error in PlaylistContext', {
                                code: 'E_PLAYLIST_LOAD_TRAILER',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                apply(e) {}
                loadContextMeta() {
                    let e = this.contextData.meta.uuid,
                        { uid: t, kind: a } = (0, ed.I)(this.contextData.meta.id),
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
                            throw new es('Error in PlaylistContext', {
                                code: 'E_PLAYLIST_LOAD_CONTEXT_META',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    if (this.contextData.trailer) return this.loadTrailer().then((t) => eo(t.trailer.tracks, e));
                    if (this.contextData.meta.tracks) {
                        let t = [];
                        for (let a of this.contextData.meta.tracks) t.push({ type: L.z4.Unloaded, meta: a, additional: e });
                        return Promise.resolve(t);
                    }
                    return this.loadContextMeta().then((t) => {
                        let a = [];
                        for (let r of t.tracks) a.push({ type: L.z4.Unloaded, meta: r, additional: e });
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
                        (0, F._)(this, 'contextData', void 0),
                        (0, F._)(this, 'usersResource', void 0),
                        (0, F._)(this, 'playlistResource', void 0),
                        (0, F._)(this, 'variables', void 0));
                    let { data: t, playlistResource: a, usersResource: r, variables: i } = e;
                    ((this.usersResource = r), (this.playlistResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = i));
                }
            }
            class ec extends en {
                loadTrailer() {
                    return this.artistsResource
                        .getTrailer({ artistId: String(this.contextData.meta.id) })
                        .then((e) => ((this.contextData.meta.trailerTracks = e.trailer.tracks), e))
                        .catch((e) => {
                            throw new es('Error in ArtistContext', {
                                code: 'E_ARTIST_LOAD_TRAILER',
                                cause: (0, et.createObjectFromError)(e),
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
                                throw new es('Error in ArtistContext', {
                                    code: 'E_ARTIST_LOAD_CONTEXT_META',
                                    cause: (0, et.createObjectFromError)(e),
                                    data: { contextId: this.contextData.meta.id },
                                });
                            }),
                        this.artistsResource
                            .getArtistTrackIds({ artistId: String(this.contextData.meta.id) })
                            .then((e) => ((this.contextData.meta.trackIds = e), this.contextData.meta))
                            .catch((e) => {
                                throw new es('Error in ArtistContext', {
                                    code: 'E_ARTIST_LOAD_CONTEXT_META',
                                    cause: (0, et.createObjectFromError)(e),
                                    data: { contextId: this.contextData.meta.id },
                                });
                            })
                    );
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    if (this.contextData.trailer) return this.loadTrailer().then((t) => eo(t.trailer.tracks, e));
                    if (this.contextData.meta.trackIds) {
                        let t = [];
                        for (let a of this.contextData.meta.trackIds) t.push({ type: L.z4.Unloaded, meta: { id: a }, additional: e });
                        return Promise.resolve(t);
                    }
                    return this.loadContextMeta().then((t) => {
                        let a = [];
                        if (t.trackIds) for (let r of t.trackIds) a.push({ type: L.z4.Unloaded, meta: { id: r }, additional: e });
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
                    (super(e), (0, F._)(this, 'contextData', void 0), (0, F._)(this, 'artistsResource', void 0), (0, F._)(this, 'variables', void 0));
                    let { data: t, artistsResource: a, variables: r } = e;
                    ((this.artistsResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            var eh = a(11105);
            function ev(e) {
                return (null == e ? void 0 : e.data.type) === V.R.VibeTrack;
            }
            let ey = 'user:onyourwave';
            function ep(e) {
                var t;
                let a;
                if (!(a = e.data.type === L.z4.Unloaded ? e.data.meta.id : 'realId' in e.data.meta ? e.data.meta.realId : e.data.meta.id))
                    throw new Q.t('Can not create trackId for entity.');
                let r = 'albums' in e.data.meta ? e.data.meta.albums : [];
                return r && (null == (t = r[0]) ? void 0 : t.id) ? ''.concat(a, ':').concat(r[0].id) : String(a);
            }
            function em() {
                return new Date().toISOString();
            }
            function ef(e) {
                let t,
                    a,
                    r,
                    { entity: i, type: s, from: n } = e;
                'batchId' in i.data && void 0 !== i.data.batchId && (t = i.data.batchId);
                try {
                    switch (s) {
                        case eh.O.RADIO_STARTED:
                            r = { event: { type: s, timestamp: em(), from: n }, from: n };
                            break;
                        case eh.O.TRACK_STARTED:
                        case eh.O.LIKE:
                        case eh.O.UNLIKE:
                        case eh.O.UNDISLIKE:
                            r = { batchId: t, event: { type: s, timestamp: em(), trackId: ep(i) }, from: n };
                            break;
                        case eh.O.TRACK_FINISHED:
                            if (ev(i) && i.data.meta.durationMs) {
                                let e = i.data.meta.durationMs / 1e3;
                                a = e % 1 == 0 ? e : Number(e.toFixed(3));
                            }
                            r = {
                                batchId: t,
                                event: { type: s, timestamp: em(), trackId: ep(i), totalPlayedSeconds: i.totalPlayedSeconds, trackLengthSeconds: a },
                                from: n,
                            };
                            break;
                        case eh.O.SKIP:
                        case eh.O.DISLIKE:
                            r = { batchId: t, event: { type: s, timestamp: em(), trackId: ep(i), totalPlayedSeconds: i.totalPlayedSeconds }, from: n };
                    }
                    return { feedback: r };
                } catch (e) {
                    return { feedback: void 0, error: e };
                }
            }
            function eg(e, t) {
                if (e === t) return !0;
                let a = [eh.O.SKIP, eh.O.TRACK_FINISHED];
                return a.includes(e) && a.includes(t);
            }
            let eb = new Set([eh.O.LIKE, eh.O.UNLIKE, eh.O.DISLIKE, eh.O.UNDISLIKE]),
                eE = (e) => eb.has(e);
            function eS(e, t) {
                return e.some(
                    (e) =>
                        eg(t.event.type, e.event.type) &&
                        'trackId' in t.event &&
                        'trackId' in e.event &&
                        t.event.trackId === e.event.trackId &&
                        (!eE(e.event.type) || t.event.timestamp === e.event.timestamp),
                );
            }
            var eP = a(76794);
            let eA = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
                e_ = (e) => eA.test(String(e)),
                ek = (e) => {
                    let { meta: t } = e.data,
                        a = 'trackSource' in t ? t.trackSource : void 0;
                    return void 0 !== a ? a === eP.J.UGC || a === eP.J.OWN_REPLACED_TO_UGC : e_(t.id);
                };
            var eI = a(17055);
            function eC(e) {
                if (ev(e) || (0, eI.b)(e)) return e.data.radioSessionId;
            }
            class eR {
                set afterErrorHook(e) {
                    this.afterError = e;
                }
                storeFeedbacksForWasPlayedTracks(e, t) {
                    for (let i of e)
                        if (ev(i.entity) && i.entity.data.wasPlayed) {
                            var a, r;
                            let { feedback: e, error: s } = ef({ entity: i.entity, type: eh.O.TRACK_STARTED, from: t }),
                                { feedback: n, error: o } = ef({ entity: i.entity, type: eh.O.TRACK_FINISHED, from: t }),
                                l = eC(i.entity);
                            (e || null == (a = this.afterError) || a.promise(new Q.t('[VibeContext] Can not create feedback for history vibe track', { cause: s })),
                                n || null == (r = this.afterError) || r.promise(new Q.t('[VibeContext] Can not create feedback for history vibe track', { cause: o })),
                                e && n && l && this.sessionStore.storeSessionFeedbacksInHistory([e, n], l));
                        }
                }
                storeDeferredSkip(e) {
                    var t, a, r;
                    let { entity: i, from: s } = e,
                        n = eC(i);
                    if (!n) return !1;
                    let { feedback: o, error: l } = ef({ entity: i, type: eh.O.SKIP, from: s });
                    if (!o) return (null == (t = this.afterError) || t.promise(new Q.t('[VibeContext] Cannot create deferred SKIP feedback', { cause: l })), !1);
                    if ('trackId' in o.event && ek(i)) return !1;
                    let d = this.sessionStore.store.get(n);
                    return (
                        !(eS(null != (a = null == d ? void 0 : d.historyFeedbacks) ? a : [], o) || eS(null != (r = null == d ? void 0 : d.feedbacks) ? r : [], o)) &&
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
                    let { entity: i, type: s, from: n, session: o, sendWithSessionTracks: l = !1, saveFeedbackToHistory: d = !1 } = e,
                        u = s === eh.O.RADIO_STARTED ? o.radioSessionId : eC(i);
                    if (!u) return Promise.reject(new Q.t('Cannot create feedback. No radioSessionId.'));
                    let { feedback: c, error: h } = ef({ entity: i, type: s, from: n });
                    if (!c) return Promise.reject(new Q.t('Cannot create feedback', { data: { type: s }, cause: h }));
                    if ('trackId' in c.event && ek(i)) return Promise.resolve();
                    let v = this.sessionStore.store.get(u);
                    return eS(null != (a = null == v ? void 0 : v.historyFeedbacks) ? a : [], c) || eS(null != (r = null == v ? void 0 : v.feedbacks) ? r : [], c)
                        ? Promise.resolve()
                        : (this.validateFeedback(c), (null == (t = this.variables) ? void 0 : t.sendFeedbacksWithTracks) || l)
                          ? (this.sessionStore.storeSessionFeedbacks(c, u), Promise.resolve())
                          : this.rotorResource
                                .sessionFeedback({ radioSessionId: u, feedback: c })
                                .catch((e) => {
                                    try {
                                        this.sessionStore.storeSessionFeedbacks(c, u);
                                    } catch (e) {}
                                    throw e;
                                })
                                .then(() => (d && this.sessionStore.storeSessionFeedbacksInHistory([c], u), Promise.resolve()));
                }
                validateFeedback(e) {
                    let t = [eh.O.TRACK_STARTED, eh.O.TRACK_FINISHED, eh.O.SKIP, eh.O.LIKE, eh.O.UNLIKE, eh.O.DISLIKE, eh.O.UNDISLIKE];
                    if (!e.batchId && t.includes(e.event.type)) {
                        var a;
                        null == (a = this.afterError) || a.promise(new Q.t('[VibeContext] No batchId in feedback', { data: { feedback: e } }));
                    }
                }
                constructor({ rotorResource: e, sessionStore: t, deferredFeedbacksQueue: a, variables: r }) {
                    ((0, F._)(this, 'rotorResource', void 0),
                        (0, F._)(this, 'sessionStore', void 0),
                        (0, F._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'afterError', void 0),
                        (this.rotorResource = e),
                        (this.sessionStore = t),
                        (this.deferredFeedbacksQueue = a),
                        (this.variables = r));
                }
            }
            function eT(e) {
                let { targetEntityWasPlayed: t, hasSourceContext: a, targetEntityIndex: r, livePlayableIndex: i, targetEntityIsLastEntity: s, useWaveQueue: n } = e;
                return !1 === n ? !s && t : !s && (t || a || r <= i);
            }
            function ex(e) {
                return e.filter((e) => {
                    if ('string' == typeof e) {
                        let [t] = e.split(':');
                        return !e_(null != t ? t : '');
                    }
                    return !e.ugc;
                });
            }
            let eD = (e, t) => {
                var a;
                let r = [
                    e,
                    null != (a = t.batchId) ? a : 'no-batch',
                    ((e) => {
                        let { type: t } = e.event;
                        return t === eh.O.SKIP || t === eh.O.TRACK_FINISHED ? 'track-ending' : t;
                    })(t),
                    ((e) => {
                        let { event: t } = e;
                        return 'trackId' in t && t.trackId ? t.trackId : 'playable' in t && t.playable ? ''.concat(t.playable.type, ':').concat(t.playable.id) : t.timestamp;
                    })(t),
                ];
                return (eE(t.event.type) && r.push(t.event.timestamp), r.map((e) => encodeURIComponent(e)).join(':'));
            };
            class ew {
                needToReset() {
                    var e;
                    let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                    return (
                        (!!t && !!this.terminated) ||
                        (!((null == (e = this.wave) ? void 0 : e.seeds) && 1 === this.wave.seeds.length && this.wave.seeds.includes(ey)) &&
                            Date.now() - this.lastInteractionTime >= 324e5)
                    );
                }
                constructor(e) {
                    ((0, F._)(this, 'radioSessionId', void 0),
                        (0, F._)(this, 'feedbacks', void 0),
                        (0, F._)(this, 'historyFeedbacks', void 0),
                        (0, F._)(this, 'active', void 0),
                        (0, F._)(this, 'lastInteractionTime', void 0),
                        (0, F._)(this, 'wave', void 0),
                        (0, F._)(this, 'acceptedSeeds', void 0),
                        (0, F._)(this, 'descriptionSeed', void 0),
                        (0, F._)(this, 'batchId', void 0),
                        (0, F._)(this, 'pumpkin', void 0),
                        (0, F._)(this, 'terminated', void 0),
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
            class eM {
                setLastInteractionTime() {
                    this.observableActiveSession.value && (this.observableActiveSession.value.lastInteractionTime = Date.now());
                }
                storeSessionFeedbacksInHistory(e, t) {
                    let a = this.store.get(t);
                    if (a) a.historyFeedbacks.push(...e);
                    else throw new Q.t('Can not store history feedback. No session was created in map.');
                }
                storeSessionFeedbacks(e, t) {
                    let a = this.store.get(t);
                    if (a) {
                        var r, i;
                        let s = Array.isArray(e) ? e : [e];
                        (a.feedbacks.push(...s), this.storePersistentFeedbacks(s, t, null != (i = null == (r = a.wave) ? void 0 : r.seeds) ? i : []));
                    } else throw new Q.t('Can not store feedbacks for sending. No session was created in map.');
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
                            .map((e) => ({ id: eD(t, e), radioSessionId: t, seeds: a, feedback: e, createdAt: r }))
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
                    let { radioSessionId: r, wave: i, acceptedSeeds: s, pumpkin: n, batchId: o, descriptionSeed: l, terminated: d } = t,
                        u = new ew({
                            radioSessionId: r,
                            wave: i,
                            acceptedSeeds: s,
                            pumpkin: n,
                            descriptionSeed: l,
                            batchId: o,
                            feedbacks: a,
                            terminated: d,
                            historyFeedbacks: [],
                            active: !0,
                            lastInteractionTime: Date.now(),
                        });
                    (this.store.set(r, u), (this.observableActiveSession.value = u));
                }
                addClonedSession(e) {
                    let { radioSessionId: t, feedbacks: a = [], lastInteractionTime: r } = e;
                    this.store.set(t, new ew({ radioSessionId: t, feedbacks: a, historyFeedbacks: [], active: !1, lastInteractionTime: r }));
                }
                constructor({ variables: e, deferredFeedbacksStore: t }) {
                    ((0, F._)(this, 'store', new Map()),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'deferredFeedbacksStore', void 0),
                        (0, F._)(this, 'observableActiveSession', new ei.cJ(void 0)),
                        (this.variables = e),
                        (this.deferredFeedbacksStore = t));
                }
            }
            !(function (e) {
                ((e.CLONED = 'cloned'), (e.RESTORED_TO_DEFAULT_SEED = 'restoredToDefaultSeed'));
            })(i || (i = {}));
            var eO = a(80989);
            function eN(e) {
                let { sequence: t, batchId: a, radioSessionId: r, additional: i } = e,
                    s = [];
                for (let e of t)
                    s.push({
                        type: V.R.VibeTrack,
                        additional: i,
                        batchId: a,
                        radioSessionId: r,
                        meta: { ...e.track, liked: e.liked, trackParameters: e.trackParameters },
                        fromCurrentContext: !0,
                        wasPlayed: !1,
                    });
                return s;
            }
            class eF {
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
                    return ((this.contextData.meta.session = e), (this.contextData.meta.id = (0, eO.f)(e.wave.seeds)), this.sessionStore.addActiveSession({ session: e }), e);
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
                              throw (this.deferredFeedbacksQueue.rollback(e), new Q.t('Error in clone vibe session', { cause: t }));
                          })
                        : Promise.reject(new Q.t('Error in clone vibe session. No cloneSessionId'));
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
                        throw (this.deferredFeedbacksQueue.rollback(e), new Q.t('Error in create new vibe session', { cause: t }));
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
                            throw (this.deferredFeedbacksQueue.rollback(e), new Q.t('Error in create new vibe session with settings', { cause: t }));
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
                            seeds: [ey],
                            queue: null != t ? t : s,
                            includeWaveModel: !0,
                            allowExplicit: i,
                            includeTracksInResponse: r,
                            interactive: !0,
                        },
                        request: (e) => this.rotorResource.sessionNew(e),
                        process: (e) => this.deferredFeedbacksQueue.commit(a).then(() => this.applyNewSession(e)),
                    }).catch((e) => {
                        throw (this.deferredFeedbacksQueue.rollback(a), new Q.t('Error in create new vibe session', { cause: e }));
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
                            return eN({ batchId: a, sequence: r, radioSessionId: i, additional: t });
                        });
                }
                getEntitiesFromCurrentSession(e) {
                    var t, a;
                    if (!this.contextData.meta.session) return Promise.reject(new Q.t('Cannot get next vibe tracks. No session'));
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
                                        n = eN({ batchId: t, sequence: a, radioSessionId: s, additional: i });
                                    return (
                                        this.sessionStore.observableActiveSession.value && (this.sessionStore.observableActiveSession.value.terminated = r),
                                        (this.contextData.meta.sessionTracks = e),
                                        (this.contextData.meta.sessionTracks.sequence = []),
                                        n
                                    );
                                }),
                        }).catch(
                            (e) => (this.deferredFeedbacksQueue.rollback(t), Promise.reject(new Q.t('Error in getting next vibe tracks from current session', { cause: e }))),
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
                        i = eN({ batchId: t, sequence: a, radioSessionId: r, additional: e });
                    return ((this.contextData.meta.session.sequence = []), i);
                }
                constructor({ contextData: e, rotorResource: t, sessionStore: a, deferredFeedbacksQueue: r, variables: i, onSessionDiagnosticEvent: s }) {
                    ((0, F._)(this, 'contextData', void 0),
                        (0, F._)(this, 'onSessionDiagnosticEvent', void 0),
                        (0, F._)(this, 'diagnosticOperationId', 0),
                        (0, F._)(this, 'rotorResource', void 0),
                        (0, F._)(this, 'sessionStore', void 0),
                        (0, F._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, F._)(this, 'timeOfLastInteractionWithVibe', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'restoreMethod', void 0),
                        (this.contextData = e),
                        (this.onSessionDiagnosticEvent = s),
                        (this.rotorResource = t),
                        (this.sessionStore = a),
                        (this.deferredFeedbacksQueue = r),
                        (this.variables = i),
                        (this.timeOfLastInteractionWithVibe = e.timeOfLastInteractionWithVibe ? e.timeOfLastInteractionWithVibe : Date.now()));
                }
            }
            function eL(e, t, a) {
                let r = void 0 !== a ? a : t;
                return ex(e.slice(r, r + 2));
            }
            function eq(e, t) {
                let a = null,
                    r = null;
                for (let i = e.length - 1; i >= 0; i--) {
                    let s = e[i];
                    if (!s || !ev(s.entity)) continue;
                    let { entity: n, sourceContext: o } = s;
                    if (!o) {
                        if (n.data.wasPlayed || t === i) break;
                        ((a = s), (r = i));
                    }
                }
                let i = null !== r ? r + 1 : e.length;
                return { vibeHistory: e.slice(0, i), firstNotPlayedVibeEntity: a, firstNotPlayedVibeEntityIndex: r };
            }
            function eV(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                    { entityList: a, livePlayableIndex: r, index: i } = e;
                return t
                    ? eL(
                          a.value.map((e) => ep(e.entity)),
                          i.value,
                          r.value,
                      )
                    : ex(
                          (function (e, t) {
                              let { vibeHistory: a } = eq(e, t);
                              return a.filter((e) => !ek(e.entity)).map((e) => ep(e.entity));
                          })(a.value, i.value),
                      ).slice(-100);
            }
            class eB {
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
            class eU {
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
                            let r = eD(a.radioSessionId, e);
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
                    for (let a of t) eS(e, a) || e.push(a);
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
                    let t = eU.runtimeStateByStore.get(e);
                    if (t) return t;
                    let a = this.createRuntimeState();
                    return (eU.runtimeStateByStore.set(e, a), a);
                }
                createRuntimeState() {
                    return { prepareLock: Promise.resolve(), claimedStoredFeedbackIds: new Set() };
                }
                constructor({ sessionStore: e, variables: t, deferredFeedbacksStore: a, logger: r }) {
                    ((0, F._)(this, 'sessionStore', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'deferredFeedbacksStore', void 0),
                        (0, F._)(this, 'logger', void 0),
                        (0, F._)(this, 'runtimeState', void 0),
                        (this.sessionStore = e),
                        (this.variables = t),
                        (this.deferredFeedbacksStore = a),
                        (this.logger = r),
                        (this.runtimeState = this.getRuntimeState(a)));
                }
            }
            (0, F._)(eU, 'runtimeStateByStore', new WeakMap());
            class eK extends en {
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
                                          ? this.sendFeedback({ type: eh.O.TRACK_STARTED, entity: r, saveFeedbackToHistory: !0 })
                                          : (this.sendFeedback({ type: eh.O.RADIO_STARTED, entity: r }).then(() => {
                                                this.sendFeedback({ type: eh.O.TRACK_STARTED, entity: r, saveFeedbackToHistory: !0 });
                                            }),
                                            (this.isVibeStarted = !0)),
                                          e());
                                  })
                                : Promise.resolve(),
                        ),
                        t.beforeFindPlayableEntityIndex.tapPromise('VibeContext', async (e) => {
                            if (!this.isCurrentContext) return;
                            let t =
                                e.method === L.So.AUTO_MOVE_FORWARD ||
                                e.method === L.So.ERROR_MOVE_FORWARD ||
                                e.method === L.So.MOVE_FORWARD ||
                                e.method === L.So.DISLIKE_MOVE_FORWARD;
                            if (t && this.refreshPromise && (await this.refreshPromise, !this.isCurrentContext)) return;
                            let r = Promise.resolve();
                            switch (e.method) {
                                case L.So.AUTO_MOVE_FORWARD:
                                case L.So.ERROR_MOVE_FORWARD:
                                    r = this.onAutoMoveForward(a);
                                    break;
                                case L.So.MOVE_FORWARD:
                                case L.So.DISLIKE_MOVE_FORWARD:
                                    r = this.onMoveForward(a, e.method);
                                    break;
                                case L.So.MOVE_BACKWARD:
                                    r = this.onMoveBackward(a);
                                    break;
                                case L.So.SET_INDEX:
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
                                if ((ev(e.entity) || (0, eI.b)(e.entity)) && !e.entity.data.fromCurrentContext) {
                                    var r, i;
                                    ((e.entity.data.batchId = ((i = e.entity), 'user-queue-'.concat(i.data.meta.id, '-').concat(Date.now()))),
                                        (e.entity.data.radioSessionId = null == (r = this.contextData.meta.session) ? void 0 : r.radioSessionId));
                                } else a.hooks.afterError.promise(new Q.t('Can not manualy set batchId/radioSessionId for '.concat(e.entity.data.type, ' entity.')));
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
                    if (((this.contextData.queue = this.contextData.queue ? ex(this.contextData.queue) : void 0), t)) {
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
                        { seeds: s, queueState: n, allowExplicit: o, interactive: l, from: d } = e;
                    this.contextData.interactive = l;
                    let u = eV(n, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam),
                        c = n.currentEntity.value,
                        h = null != o ? o : n.filterParams.value.allowExplicit;
                    if (null != (r = null == (a = this.variables) ? void 0 : a.batchFeedbacksOnVibeSettingsChange) && r)
                        (c && ev(c.entity) && this.feedbacksController.storeDeferredSkip({ entity: c.entity, from: this.contextData.from }),
                            (i = this.sessionController.createSessionWithSettings({ seeds: s, rotorQueueParam: u, allowExplicit: h, interactive: l, from: d })));
                    else {
                        let e = Promise.resolve();
                        (c && ev(c.entity) && (e = this.sendFeedback({ entity: c.entity, type: eh.O.SKIP })),
                            (i = e.then(() =>
                                this.sessionController.createSessionWithSettings({ seeds: s, rotorQueueParam: u, allowExplicit: h, interactive: l, from: d }),
                            )));
                    }
                    return i
                        .then(() => {
                            var e;
                            ((null == (e = this.variables) ? void 0 : e.sendRadioStartedOnVibeSettingsChange) && (this.isVibeStarted = !1), d && (this.from = d));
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
                            new Q.t('[VibeContext] '.concat(i || 'Error in VibeContext'), {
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
                        type: eh.O.TRACK_FINISHED,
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
                        t === L.So.DISLIKE_MOVE_FORWARD
                            ? Promise.resolve()
                            : this.sendFeedback({
                                  type: eh.O.SKIP,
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
                            d = o === i.value.length - 1;
                        if (
                            eT({
                                targetEntityWasPlayed: !!(l && ev(l.entity) && l.entity.data.wasPlayed),
                                hasSourceContext: !!(null == l ? void 0 : l.sourceContext),
                                targetEntityIndex: o,
                                livePlayableIndex: s.value,
                                targetEntityIsLastEntity: d,
                                useWaveQueue: !!(null == (t = this.variables) ? void 0 : t.useWaveQueue),
                            })
                        )
                            return Promise.resolve();
                        this.removeVibeTracksBeforeMoveForward(e);
                        let u = this.loadAndAppendNextTracks(e, r);
                        return n ? u : (u.catch((e) => this.logVibeError({ cause: e })), Promise.resolve());
                    });
                }
                onMoveBackward(e) {
                    this.removeNotPlayedVibeTracksByTtl(e);
                    let t = e.state.queueState.currentEntity.value;
                    if (!t) return Promise.resolve();
                    let { entity: a } = t;
                    return (this.sendFeedback({ entity: a, type: eh.O.SKIP, saveFeedbackToHistory: !0 }), Promise.resolve());
                }
                onSetIndex(e, t) {
                    var a;
                    if (this.sessionTracksPromise || !this.contextData.meta.session) return Promise.resolve();
                    let r = this.onQueueNavigationCommon(e);
                    return this.sendFeedback({
                        type: eh.O.SKIP,
                        entity: null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity,
                        sendWithSessionTracks: !0,
                        saveFeedbackToHistory: !0,
                    }).then(() => {
                        var a;
                        let { index: i, entityList: s, livePlayableIndex: n } = e.state.queueState,
                            o = i.value === s.value.length - 1,
                            l = e.getEntityByIndex({ index: t });
                        if (
                            eT({
                                targetEntityWasPlayed: !!(l && ev(l.entity) && l.entity.data.wasPlayed),
                                hasSourceContext: !!(null == l ? void 0 : l.sourceContext),
                                targetEntityIndex: t,
                                livePlayableIndex: n.value,
                                targetEntityIsLastEntity: t === s.value.length - 1,
                                useWaveQueue: !!(null == (a = this.variables) ? void 0 : a.useWaveQueue),
                            })
                        )
                            return Promise.resolve();
                        this.removeVibeTracksBeforeMoveForward(e);
                        let d = this.loadAndAppendNextTracks(e, r).catch((e) => this.logVibeError({ cause: e }));
                        return o ? d : Promise.resolve();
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
                                        r = eV(a, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam);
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
                            t && ev(t.entity) && !t.entity.data.wasPlayed && r.push(e);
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
                    let a = eV(e.state.queueState, null == (t = this.variables) ? void 0 : t.sendCorrectRotorQueueParam);
                    return (this.removeNotPlayedVibeTracksByTtl(e), a);
                }
                remove(e, t) {
                    ((this.handleAfterEntityRemoveHook = !1), e.remove(t, !0));
                }
                constructor(e) {
                    (super(e),
                        (0, F._)(this, 'contextData', void 0),
                        (0, F._)(this, 'isVibeStarted', !1),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'sessionTracksPromise', null),
                        (0, F._)(this, 'refreshPromise', null),
                        (0, F._)(this, 'refreshRequested', !1),
                        (0, F._)(this, 'feedbacksController', void 0),
                        (0, F._)(this, 'sessionStore', void 0),
                        (0, F._)(this, 'deferredFeedbacksQueue', void 0),
                        (0, F._)(this, 'sessionController', void 0),
                        (0, F._)(this, 'afterErrorHook', void 0),
                        (0, F._)(this, 'handleAfterEntityRemoveHook', !0));
                    let { data: t, rotorResource: a, variables: r, deferredFeedbacksStore: i, logger: s } = e;
                    this.contextData = t;
                    let n = null != i ? i : new eB();
                    ((this.from = t.from),
                        (this.utmLink = t.utmLink),
                        (this.availableActions.repeat.value = !1),
                        (this.availableActions.shuffle.value = !1),
                        (this.availableActions.moveForward.value = !1),
                        (this.variables = r),
                        (this.sessionStore = new eM({ variables: r, deferredFeedbacksStore: n, logger: s })),
                        (this.deferredFeedbacksQueue = new eU({ sessionStore: this.sessionStore, variables: r, deferredFeedbacksStore: n, logger: s })),
                        (this.feedbacksController = new eR({
                            rotorResource: a,
                            variables: r,
                            sessionStore: this.sessionStore,
                            deferredFeedbacksQueue: this.deferredFeedbacksQueue,
                        })),
                        (this.sessionController = new eF({
                            variables: this.variables,
                            contextData: this.contextData,
                            onSessionDiagnosticEvent: e.onSessionDiagnosticEvent,
                            rotorResource: a,
                            sessionStore: this.sessionStore,
                            deferredFeedbacksQueue: this.deferredFeedbacksQueue,
                        })));
                }
            }
            class eW extends en {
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
                            throw new es('Error in PlaylistContext', { code: 'E_PLAYLIST_LOAD_TRAILER', cause: e, data: { contextId: this.contextData.meta.id } });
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
                            throw new es('Error in VariousContext. Track not found', { code: 'E_VARIOUS_LOAD_CONTEXT_META', data: { contextId: e } });
                        })
                        .catch((t) => {
                            throw new es('Error in VariousContext', { code: 'E_VARIOUS_LOAD_CONTEXT_META', cause: t, data: { contextId: e } });
                        });
                }
                getContextEntitiesData() {
                    let e = { from: this.from, utmLink: this.utmLink };
                    return this.contextData.trailer
                        ? this.loadTrailer().then((t) => [{ meta: t.track, type: V.R.SmartPreview, additional: e }])
                        : this.contextData.meta
                          ? Promise.resolve([{ meta: this.contextData.meta, type: V.R.Unknown, additional: e }])
                          : this.loadContextMeta().then((t) => [{ meta: t, type: V.R.Unknown, additional: e }]);
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e), (0, F._)(this, 'contextData', void 0), (0, F._)(this, 'tracksResource', void 0), (0, F._)(this, 'variables', void 0));
                    let { data: t, tracksResource: a, variables: r } = e;
                    ((this.tracksResource = a), (this.contextData = t), (this.from = t.from), (this.utmLink = t.utmLink), (this.variables = r));
                }
            }
            class ej extends Q.t {
                constructor(e, { code: t = 'E_CONTEXT_FACTORY', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'ContextFactoryException'), Object.setPrototypeOf(this, ej.prototype));
                }
            }
            var eG = a(72193);
            let eY = (e) => [{ type: V.R.Generative, meta: e }],
                ez = 'E_GENERATIVE_RESTART_LIMIT',
                eQ = 'E_GENERATIVE_RESTART_FAILED',
                eH = new Set([L.QC.PLAY, L.QC.RESUME, L.QC.MEDIA_ELEMENT_ERROR, L.QC.PRE_FETCH]);
            class eX extends en {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    (a.state.playerState.status.onChange((e) => {
                        this.isCurrentContext &&
                            e &&
                            (e === L.MT.PLAYING
                                ? (this.isPaused && this.sendFeedback(eG.Q.StreamPlay, a), (this.isPaused = !1))
                                : e === L.MT.PAUSED && (this.sendFeedback(eG.Q.StreamPause, a), (this.isPaused = !0)));
                    }),
                        t.afterError.tap('GenerativeContext', (e) => {
                            let t = e && e instanceof es && e.code === ez,
                                r = e && e instanceof es && e.code === eQ,
                                i = e instanceof L.LI && eH.has(e.code);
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
                            throw new es('Error GenerativeContext', {
                                code: 'E_GENERATIVE_LOAD_CONTEXT_META',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e;
                    return (null == (e = this.contextData.meta.stream) ? void 0 : e.id)
                        ? Promise.resolve(eY(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(eY(e)));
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
                            timestamp: em(),
                        })
                        .then((a) => {
                            if (a.reload_stream) {
                                let a = e === eG.Q.TimestampDislike;
                                this.restart(t, a);
                            }
                        });
                }
                restart(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    if (this.restartsCount >= 5) {
                        let t = new es('Error GenerativeContext', { code: ez, data: { contextId: this.contextData.meta.id } });
                        return (e.hooks.afterError.promise(t), Promise.reject(t));
                    }
                    return (
                        this.restartsCount++,
                        this.loadContextMeta()
                            .then(() => {
                                let a = t || !this.isPaused;
                                return (t && this.isPaused && (this.isPaused = !1), e.restartContext({ playAfterRestart: a, entitiesData: eY(this.contextData.meta) }));
                            })
                            .catch((t) => {
                                let a = new es('Error GenerativeContext restart', {
                                    code: eQ,
                                    cause: (0, et.createObjectFromError)(t),
                                    data: { contextId: this.contextData.meta.id, restartsCount: this.restartsCount },
                                });
                                throw (e.hooks.afterError.promise(a), a);
                            })
                    );
                }
                constructor(e) {
                    (super(e),
                        (0, F._)(this, 'contextData', void 0),
                        (0, F._)(this, 'rotorResource', void 0),
                        (0, F._)(this, 'isPaused', !1),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'restartsCount', 0));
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
            let eZ = (e) => [{ type: V.R.Radio, meta: e }];
            class eJ extends en {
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
                            throw new es('Error RadioContext', {
                                code: 'E_RADIO_LOAD_CONTEXT_META',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e, t;
                    return (null == (t = this.contextData.meta) || null == (e = t.stream) ? void 0 : e.slug)
                        ? Promise.resolve(eZ(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(eZ(e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e), (0, F._)(this, 'contextData', void 0), (0, F._)(this, 'radioStationsResource', void 0), (0, F._)(this, 'variables', void 0));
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
            let e$ = (e) => [{ type: V.R.Radio, meta: e }];
            class e0 extends en {
                apply(e) {}
                loadContextMeta() {
                    return this.radioStreamResource
                        .getByRadioId({ radioId: String(this.contextData.meta.id) })
                        .then((e) => {
                            let t = { id: String(this.contextData.meta.id), ...e };
                            return ((this.contextData.meta = t), t);
                        })
                        .catch((e) => {
                            throw new es('Error RadioContext', {
                                code: 'E_RADIO_LOAD_CONTEXT_META',
                                cause: (0, et.createObjectFromError)(e),
                                data: { contextId: this.contextData.meta.id },
                            });
                        });
                }
                getContextEntitiesData() {
                    var e;
                    return (null == (e = this.contextData.meta) ? void 0 : e.uuid)
                        ? Promise.resolve(e$(this.contextData.meta))
                        : this.loadContextMeta().then((e) => Promise.resolve(e$(e)));
                }
                get type() {
                    return this.contextData.type;
                }
                get data() {
                    return this.contextData;
                }
                constructor(e) {
                    (super(e),
                        (0, F._)(this, 'contextData', void 0),
                        (0, F._)(this, 'radioStreamResource', void 0),
                        (0, F._)(this, 'isPaused', !1),
                        (0, F._)(this, 'restartsCount', 0),
                        (0, F._)(this, 'variables', void 0));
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
            class e1 {
                create(e) {
                    let t = null,
                        { data: a } = e;
                    try {
                        var r, i, s, n, o, l, d, u;
                        switch (a.type) {
                            case ea.K.Album:
                                if (!this.albumsResource)
                                    throw new ej('Albums resource is not provided', { code: 'E_ALBUMS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new el({
                                    data: a,
                                    albumsResource: this.albumsResource,
                                    logger: this.logger,
                                    variables: null == (r = this.variables) ? void 0 : r[ea.K.Album],
                                });
                                break;
                            case ea.K.Playlist:
                                if (!this.usersResource || !this.playlistResource)
                                    throw new ej('Users and playlist resources are not provided', {
                                        code: 'E_USERS_AND_PLAYLIST_RESOURCES_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new eu({
                                    data: a,
                                    usersResource: this.usersResource,
                                    playlistResource: this.playlistResource,
                                    logger: this.logger,
                                    variables: null == (i = this.variables) ? void 0 : i[ea.K.Playlist],
                                });
                                break;
                            case ea.K.Artist:
                                if (!this.artistsResource)
                                    throw new ej('Artists resource is not provided', { code: 'E_ARTISTS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new ec({
                                    data: a,
                                    artistsResource: this.artistsResource,
                                    logger: this.logger,
                                    variables: null == (s = this.variables) ? void 0 : s[ea.K.Artist],
                                });
                                break;
                            case ea.K.Vibe:
                                if (!this.rotorResource)
                                    throw new ej('Rotor resource is not provided', { code: 'E_ROTOR_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new eK({
                                    data: a,
                                    rotorResource: this.rotorResource,
                                    logger: this.logger,
                                    variables: null == (n = this.variables) ? void 0 : n[ea.K.Vibe],
                                    deferredFeedbacksStore: this.deferredFeedbacksStore,
                                    onSessionDiagnosticEvent: this.onSessionDiagnosticEvent,
                                });
                                break;
                            case ea.K.Various:
                                if (!this.tracksResource)
                                    throw new ej('Tracks resource is not provided', { code: 'E_TRACKS_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new eW({
                                    data: a,
                                    tracksResource: this.tracksResource,
                                    logger: this.logger,
                                    variables: null == (o = this.variables) ? void 0 : o[ea.K.Various],
                                });
                                break;
                            case ea.K.Generative:
                                if (!this.rotorResource)
                                    throw new ej('Rotor resource is not provided', { code: 'E_ROTOR_RESOURCE_NOT_PROVIDED', data: { type: a.type, meta: a.meta } });
                                t = new eX({
                                    data: a,
                                    rotorResource: this.rotorResource,
                                    logger: this.logger,
                                    variables: null == (l = this.variables) ? void 0 : l[ea.K.Generative],
                                });
                                break;
                            case ea.K.Radio:
                                if (!this.radioStationsResource)
                                    throw new ej('Radio stations resource is not provided', {
                                        code: 'E_RADIO_STATIONS_RESOURCE_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new eJ({
                                    data: a,
                                    radioStationsResource: this.radioStationsResource,
                                    logger: this.logger,
                                    variables: null == (d = this.variables) ? void 0 : d[ea.K.Radio],
                                });
                                break;
                            case ea.K.LegacyRadio:
                                if (!this.radioStreamResource)
                                    throw new ej('Radio stream resource is not provided', {
                                        code: 'E_RADIO_STREAM_RESOURCE_NOT_PROVIDED',
                                        data: { type: a.type, meta: a.meta },
                                    });
                                t = new e0({
                                    data: a,
                                    radioStreamResource: this.radioStreamResource,
                                    logger: this.logger,
                                    variables: null == (u = this.variables) ? void 0 : u[ea.K.LegacyRadio],
                                });
                        }
                    } catch (e) {
                        throw new ej('Error while creating context', { cause: (0, et.createObjectFromError)(e), data: { type: a.type, meta: a.meta } });
                    }
                    if (null !== t) return t;
                    throw new ej('Cannot create context with nonexistent type', { code: 'E_NONEXISTENT_CONTEXT_TYPE', data: { type: a.type, meta: a.meta } });
                }
                constructor(e) {
                    ((0, F._)(this, 'logger', void 0),
                        (0, F._)(this, 'onSessionDiagnosticEvent', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'albumsResource', void 0),
                        (0, F._)(this, 'usersResource', void 0),
                        (0, F._)(this, 'artistsResource', void 0),
                        (0, F._)(this, 'rotorResource', void 0),
                        (0, F._)(this, 'tracksResource', void 0),
                        (0, F._)(this, 'playlistResource', void 0),
                        (0, F._)(this, 'radioStationsResource', void 0),
                        (0, F._)(this, 'radioStreamResource', void 0),
                        (0, F._)(this, 'deferredFeedbacksStore', void 0));
                    let {
                        variables: t,
                        logger: a,
                        rotorResource: r,
                        usersResource: i,
                        playlistResource: s,
                        tracksResource: n,
                        albumsResource: o,
                        artistsResource: l,
                        radioStreamResource: d,
                        radioStationsResource: u,
                        deferredFeedbacksStore: c,
                    } = e;
                    ((this.albumsResource = null != o ? o : null),
                        (this.artistsResource = null != l ? l : null),
                        (this.rotorResource = null != r ? r : null),
                        (this.usersResource = null != i ? i : null),
                        (this.tracksResource = null != n ? n : null),
                        (this.playlistResource = null != s ? s : null),
                        (this.radioStationsResource = null != u ? u : null),
                        (this.radioStreamResource = null != d ? d : null),
                        (this.variables = t),
                        (this.deferredFeedbacksStore = null != c ? c : new eB()),
                        (this.logger = a),
                        (this.onSessionDiagnosticEvent = e.onSessionDiagnosticEvent));
                }
            }
            var e3 = a(188);
            function e5(e) {
                return !!(0, e3.i)(e) && !!e.data.meta.session && e.data.meta.session.wave.type === s.MIX;
            }
            !(function (e) {
                ((e.DEFAULT = 'DEFAULT'), (e.MIX = 'MIX'), (e.Q2V = 'Q2V'), (e.MULTIVIBE = 'MULTIVIBE'));
            })(s || (s = {}));
            var e4 = a(6858);
            class e2 {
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
                        : !this.isPulseSyncReplacement && e5(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
                          ? this.entity.data.meta.mixFade.inStart
                          : void 0;
                }
                // for PulseSync: END avoid native mix offsets for replacement sources

                // for PulseSync: BEGIN allow replacement tracks outside native mix transitions
                get canBePlayedOnlyWithCrossing() {
                    return !this.isPulseSyncReplacement && e5(this.context);
                }
                // for PulseSync: END allow replacement tracks outside native mix transitions

                canBePlayed(e) {
                    var t;
                    if ((null == (t = this.isAllowedByContentRestrictions) ? void 0 : t.call(this, this.entity.data)) === !1) return !1;
                    let a = 'playDisliked' in this.context.data && void 0 !== this.context.data.playDisliked && this.context.data.playDisliked,
                        { entityChangeMethod: r, index: i } = e,
                        s = a || r === L.So.SET_INDEX || (r === L.So.PLAY_CONTEXT && void 0 !== i),
                        n = r === L.So.SET_INDEX,
                        o = !s && this.entity.isDisliked,
                        l = !n && this.entity.hidden,
                        d = (0, e3.i)(this.context) || !this.entity.isExplicit || !1 !== e.filterParams.allowExplicit;
                    return !!(this.entity.isAvailable && d) && (o ? !!(0, e3.i)(this.context) : !l);
                }
                // for PulseSync: BEGIN custom crossfade parameters for music and uploaded tracks
                getPulseSyncCrossParams() {
                    if (this.isPulseSyncReplacement || e5(this.context) || (0, e4.F)(this.context)) return null;
                    const settings = window.nativeSettings?.get?.('modSettings.crossfade');
                    const legacyMode = settings?.enabled === true ? (settings.mode === 'adjust' ? 'adjust' : 'custom') : 'yandex';
                    const mode = ['yandex', 'adjust', 'custom'].includes(settings?.preset) ? settings.preset : legacyMode;
                    if (mode === 'yandex') return null;
                    const { type } = this.entity.data.meta;
                    const uploadedMusic = mode === 'custom' && (type == null || type === q.S.TRACK) && ek(this.entity);
                    if (type !== q.S.MUSIC && !uploadedMusic) return null;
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
                    return e5(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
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
                    return (
                        !(
                            !('type' in this.entity.data.meta) ||
                            !('type' in e.entity.data.meta) ||
                            !('fade' in this.entity.data.meta) ||
                            !('fade' in e.entity.data.meta) ||
                            (0, e4.F)(this.context)
                        ) &&
                        this.entity.data.meta.type === q.S.MUSIC &&
                        e.entity.data.meta.type === q.S.MUSIC &&
                        void 0 !== this.entity.data.meta.fade &&
                        void 0 !== e.entity.data.meta.fade
                    );
                }
                // for PulseSync: END gate native crossfades for replacement playback

                // for PulseSync: BEGIN resolve crossfade mode for addon playback
                getFadeMode() {
                    if (this.isPulseSyncReplacement) return L.OQ.NONE;
                    // for PulseSync: BEGIN report custom crossfade mode for playback consumers
                    if (this.getPulseSyncCrossParams()) return L.OQ.CROSSFADE;
                    // for PulseSync: END report custom crossfade mode for playback consumers
                    return e5(this.context) && 'mixFade' in this.entity.data.meta && void 0 !== this.entity.data.meta.mixFade
                        ? L.OQ.MIX
                        : !('type' in this.entity.data.meta) ||
                            !('fade' in this.entity.data.meta) ||
                            (0, e4.F)(this.context) ||
                            this.entity.data.meta.type !== q.S.MUSIC ||
                            void 0 === this.entity.data.meta.fade
                          ? L.OQ.NONE
                          : L.OQ.CROSSFADE;
                }
                // for PulseSync: END resolve crossfade mode for addon playback

                constructor(e, t, a, r) {
                    ((0, F._)(this, 'context', void 0),
                        (0, F._)(this, 'entity', void 0),
                        (0, F._)(this, 'lastChangeMethod', null),
                        (0, F._)(this, 'lastSeekPosition', void 0),
                        (0, F._)(this, 'internalPositionSec', void 0),
                        (0, F._)(this, 'sourceContext', void 0),
                        (0, F._)(this, 'isAllowedByContentRestrictions', void 0),
                        (this.context = e),
                        (this.entity = t),
                        (this.sourceContext = a),
                        (this.isAllowedByContentRestrictions = r));
                }
            }
            class e8 {
                createContext(e) {
                    return this.contextFactory.create(e);
                }
                createEntity(e) {
                    return this.entityFactory.create(e);
                }
                createContextEntityPair(e, t, a) {
                    return new e2(e, t, a, this.isAllowedByContentRestrictions);
                }
                constructor(e) {
                    ((0, F._)(this, 'entityFactory', void 0),
                        (0, F._)(this, 'contextFactory', void 0),
                        (0, F._)(this, 'isAllowedByContentRestrictions', void 0),
                        (this.isAllowedByContentRestrictions = e.isAllowedByContentRestrictions),
                        (this.entityFactory = new ee(e.entityFactoryParams)),
                        (this.contextFactory = new e1(e.contextFactoryParams)));
                }
            }
            var e6 = a(81969);
            let e9 = 'deferred-feedbacks';
            class e7 extends Q.t {
                constructor(e, { code: t = 'E_DEFERRED_FEEDBACKS_IDB_STORE', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'DeferredFeedbacksStoreException'), Object.setPrototypeOf(this, e7.prototype));
                }
            }
            let te = (e, t) => (void 0 === e && void 0 === t) || (void 0 !== e && void 0 !== t && e === t),
                tt = (e) => ('trackId' in e.event ? e.event.trackId : void 0),
                ta = (e) => {
                    let { event: t } = e;
                    if (!('trackId' in t) || !t.trackId) return 'playable' in t && t.playable ? ''.concat(t.playable.type, ':').concat(t.playable.id) : t.timestamp;
                };
            class tr {
                deleteDatabase() {
                    return window.indexedDB
                        .databases()
                        .then((e) => (e.find((e) => this.idbName === e.name) ? new e6.h(this.idbName).deleteDB({ onBlocked: () => void 0 }) : Promise.resolve()))
                        .catch((e) => {
                            this.logError('Error while deleting database', e);
                        });
                }
                isAvailable() {
                    return this.idbIsAvailable;
                }
                openDatabase() {
                    return (this.idb || (this.idb = this.openIdb({ onBlocked: () => this.onBlockedHandler(), onTerminated: () => this.onTerminatedHandler() })), this.idb);
                }
                setErrorLogger(e) {
                    this.errorLogger = e;
                }
                storeFeedbackData(e) {
                    let t = this.pendingFeedbackIds.has(e.id);
                    return (
                        t || this.pendingFeedbackIds.add(e.id),
                        this.executeTransaction((a) =>
                            a.get(e9, e.id).then((r) =>
                                r || t
                                    ? a.count(e9)
                                    : a
                                          .add(e9, e)
                                          .catch((e) => (this.isConstraintError(e) ? Promise.resolve() : Promise.reject(e)))
                                          .then(() => a.count(e9)),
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
                        (a) => ('number' == typeof t ? a.getAllFromIndex(e9, 'createdAt', IDBKeyRange.upperBound(t, !0), e) : a.getAll(e9, null, e)),
                        { defaultValue: [] },
                    ).catch((e) => {
                        throw this.generateAndLogError('Error getting Deferred Feedbacks', e);
                    });
                }
                deleteFeedbacksData(e) {
                    return Promise.all(
                        e.map((e) => {
                            let { id: t } = e;
                            return this.executeTransaction((e) => e.delete(e9, t));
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
                                          !(e.radioSessionId !== t || !eg(r.event.type, a.event.type) || (eE(r.event.type) && r.event.timestamp !== a.event.timestamp)) &&
                                          !!te(r.batchId, a.batchId) &&
                                          !!te(tt(r), tt(a)) &&
                                          te(ta(r), ta(a))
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
                    return new e6.h(this.idbName)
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
                                let t = e.createObjectStore(e9, { keyPath: 'id' });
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
                            let s = i.transaction([e9], a).objectStore(e9);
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
                    let r = '[IndexedDB]['.concat(this.idbName, '.').concat(e9, ']: ').concat(e),
                        i = String(t);
                    return (
                        (''.concat(t).includes('QuotaExceededError') || /connection.*lost/i.test(''.concat(t))) && this.closeConnection(),
                        new e7(r, { data: { originalError: i, storageEstimate: null != (a = this.storageEstimate) ? a : {} } })
                    );
                }
                isConstraintError(e) {
                    return e instanceof DOMException && 'ConstraintError' === e.name;
                }
                constructor(e = 500) {
                    ((0, F._)(this, 'storedFeedbacksLimit', void 0),
                        (0, F._)(this, 'idb', void 0),
                        (0, F._)(this, 'errorLogger', void 0),
                        (0, F._)(this, 'pendingFeedbackIds', new Set()),
                        (0, F._)(this, 'idbIsAvailable', !1),
                        (0, F._)(this, 'idbName', void 0),
                        (0, F._)(this, 'storageEstimate', void 0),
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
            var ti = a(33871);
            // for PulseSync: BEGIN import the saved player volume key for analyser compensation
            var pulseSyncVolumeStorage = a(15253);
            // for PulseSync: END import the saved player volume key for analyser compensation
            class ts {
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
                    if (!t) throw new Q.t('No analyser node has been created');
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
                    ((0, F._)(this, 'currentGraph', null),
                        (0, F._)(this, 'graphs', void 0),
                        // for PulseSync: BEGIN initialize reusable analyser buffers and RMS smoothing state
                        (0, F._)(this, 'timeDomainBuffer', new Float32Array()),
                        (0, F._)(this, 'frequencyDomainBuffer', new Float32Array()),
                        (0, F._)(this, 'normalizedSpectrum', new Float32Array()),
                        (0, F._)(this, '_prevTimeRms', void 0),
                        (0, F._)(this, '_prevFrequencyRms', void 0),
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
            })(n || (n = {}));
            class tn {
                enable() {
                    this.state !== n.ENABLED &&
                        (this.graphs.forEach((e) => {
                            e.connectEqualizer();
                        }),
                        (this.state = n.ENABLED));
                }
                disable() {
                    this.state !== n.DISABLED &&
                        (this.graphs.forEach((e) => {
                            e.disconnectEqualizer();
                        }),
                        (this.state = n.DISABLED));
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
                        this.state === n.ENABLED &&
                            t.forEach((e) => {
                                e.connectEqualizer();
                            }));
                }
                constructor({ preset: e, graphs: t }) {
                    ((0, F._)(this, 'graphs', void 0),
                        (0, F._)(this, 'state', n.DISABLED),
                        (0, F._)(this, 'preset', void 0),
                        (this.graphs = [...t]),
                        e && this.applyPreset(e));
                }
            }
            var to = (function (e, t, a) {
                var r;
                return function (t) {
                    var a, i, s;
                    return new Worker(
                        (r =
                            r ||
                            ((i = (a = atob(e)).indexOf('\n', 10) + 1), (s = new Blob([a.substring(i) + ''], { type: 'application/javascript' })), URL.createObjectURL(s))),
                        t,
                    );
                };
            })(
                'Lyogcm9sbHVwLXBsdWdpbi13ZWItd29ya2VyLWxvYWRlciAqLwooZnVuY3Rpb24gKCkgewogICAgJ3VzZSBzdHJpY3QnOwoKICAgIGxldCB0aW1lciA9IG51bGw7CiAgICBmdW5jdGlvbiBvbk1lc3NhZ2UoZSkgewogICAgICAgIHN3aXRjaCAoZS5kYXRhLmNvbW1hbmQpIHsKICAgICAgICAgICAgY2FzZSAnc3RhcnQnOgogICAgICAgICAgICAgICAgc3RhcnQoZS5kYXRhLmludGVydmFsKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgICAgICBjYXNlICdzdG9wJzoKICAgICAgICAgICAgICAgIHN0b3AoKTsKICAgICAgICAgICAgICAgIGJyZWFrOwogICAgICAgIH0KICAgIH0KICAgIGZ1bmN0aW9uIHN0YXJ0KGludGVydmFsKSB7CiAgICAgICAgc3RvcCgpOwogICAgICAgIHRpbWVyID0gc2VsZi5zZXRJbnRlcnZhbCgoKSA9PiB7CiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSB7CiAgICAgICAgICAgICAgICBtZXNzYWdlOiAndGljaycKICAgICAgICAgICAgfTsKICAgICAgICAgICAgc2VsZi5wb3N0TWVzc2FnZShkYXRhKTsKICAgICAgICB9LCBpbnRlcnZhbCk7CiAgICB9CiAgICBmdW5jdGlvbiBzdG9wKCkgewogICAgICAgIGlmICh0aW1lciAhPT0gbnVsbCkgewogICAgICAgICAgICBzZWxmLmNsZWFySW50ZXJ2YWwodGltZXIpOwogICAgICAgIH0KICAgICAgICB0aW1lciA9IG51bGw7CiAgICB9CiAgICBzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBvbk1lc3NhZ2UpOwoKfSkoKTsK',
            );
            class tl {
                init() {
                    try {
                        return ((this.worker = new to()), this.worker.addEventListener('message', this.onMessage.bind(this)), Promise.resolve());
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
                    ((0, F._)(this, 'worker', null), (0, F._)(this, 'callback', null), (0, F._)(this, 'isTrackingInWorker', !1), (0, F._)(this, 'errorListeners', []));
                }
            }
            class td {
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
                    (0, F._)(this, 'intervalId', null);
                }
            }
            class tu {
                get isIntervalRunning() {
                    return !!this.ticker.isIntervalRunning;
                }
                init() {
                    return this.ticker.init().catch((e) => {
                        throw ((this.ticker = new td()), Error('Error in creating WorkerTicker. Fallback to IntervalTicker', { cause: e }));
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
                    (0, F._)(this, 'ticker', new tl());
                }
            }
            !(function (e) {
                ((e.IDLE = 'IDLE'), (e.ENABLED = 'ENABLED'), (e.DISABLED = 'DISABLED'));
            })(o || (o = {}));
            // for PulseSync: BEGIN remove fixed frame deltas from fade timing
            let tc = 1e3 / 60;
            // for PulseSync: END remove fixed frame deltas from fade timing
            class tv {
                updateGain() {
                    if (this.state !== o.ENABLED) return;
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
                        (this.state = o.ENABLED),
                        this.ticker.isIntervalRunning || this.ticker.setInterval(this.updateGain.bind(this), tc));
                }
                // for PulseSync: BEGIN schedule crossfade gains on the audio clock with media lifecycle cleanup
                enableFadeIn() {
                    this.stopGainAutomation();
                    (this.saveAudioElementVolumeBeforeFade(), (this.volume = 0), (this.state = o.ENABLED));
                    if (!this.config.useVolumeForAudioEffect) return this.startGainAutomation('in');
                    this.ticker.isIntervalRunning || this.ticker.setInterval(this.fadeIn.bind(this), tc);
                }
                // for PulseSync: END schedule crossfade gains on the audio clock with media lifecycle cleanup
                fadeIn() {
                    if (this.state !== o.ENABLED) return;
                    let e = this.audioElement.currentTime,
                        t = e >= this.inStart && e <= this.inStop,
                        a = this.getFadeInVolume(e);
                    (t && (this.volumeAtTime = a), e > this.inStop && e < this.outStart && ((this.volumeAtTime = this.maxVolume), this.disable()));
                }
                // for PulseSync: BEGIN schedule outgoing crossfade gains on the audio clock
                enableFadeOut() {
                    this.stopGainAutomation();
                    (this.saveAudioElementVolumeBeforeFade(), (this.state = o.ENABLED));
                    if (!this.config.useVolumeForAudioEffect) return this.startGainAutomation('out');
                    this.ticker.isIntervalRunning || this.ticker.setInterval(this.fadeOut.bind(this), tc);
                }
                // for PulseSync: END schedule outgoing crossfade gains on the audio clock
                fadeOut() {
                    if (this.state !== o.ENABLED) return;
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
                        if (this.state !== o.ENABLED) return;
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
                    ((this.state = o.DISABLED), this.ticker.clearInterval(), e && (this.volume = t), (this.audioElementVolumeBeforeFade = null));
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
                    if (!e || !t) throw new Q.t('FadeEffect. WebAudio target is required for gain-based fade.');
                    return { gainNode: e, context: t };
                }
                handleTickerError(e) {
                    this.disable();
                    let t = new Q.t('FadeEffect. Error in ticker runtime.', { cause: (0, et.createObjectFromError)(e) });
                    this.hooks.afterError.promise(t);
                }
                constructor({ target: e, hooks: t, config: a }) {
                    var r, i;
                    ((0, F._)(this, 'state', o.IDLE),
                        (0, F._)(this, 'inStart', 0),
                        (0, F._)(this, 'inStop', 0),
                        (0, F._)(this, 'outStart', 0),
                        (0, F._)(this, 'outStop', 0),
                        (0, F._)(this, 'ticker', void 0),
                        (0, F._)(this, 'audioElement', void 0),
                        (0, F._)(this, 'target', void 0),
                        (0, F._)(this, 'hooks', void 0),
                        (0, F._)(this, 'config', void 0),
                        (0, F._)(this, 'audioElementVolumeBeforeFade', null),
                        (this.target = e),
                        (this.audioElement = e.audioElement),
                        (this.hooks = t),
                        (this.config = { useVolumeForAudioEffect: null != (r = a.useVolumeForAudioEffect) && r, useWorker: null == (i = a.useWorker) || i }),
                        this.config.useVolumeForAudioEffect || this.getWebAudioTarget(),
                        this.config.useWorker ? (this.ticker = new tu()) : (this.ticker = new td()),
                        this.ticker
                            .init()
                            .then(() => {
                                this.ticker.onError(this.handleTickerError.bind(this));
                            })
                            .catch((e) => {
                                let t = new Q.t('FadeEffect. Error in ticker init().', { cause: (0, et.createObjectFromError)(e) });
                                this.hooks.afterError.promise(t);
                            }));
                }
            }
            class ty {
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
                    ((0, F._)(this, 'fadeEffects', []),
                        (0, F._)(this, 'currentFadeEffect', null),
                        t.forEach((e) => {
                            this.fadeEffects.push(
                                new tv({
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
            class tp {
                enableCrossfade() {
                    let { currentEntity: e, nextEntity: t } = this.playback.state.queueState,
                        a = this.playback.state.mediaPlayersStore.value[U.e.AUDIO];
                    if (!e.value || !t.value || !a || !(0, L.uo)(a)) return;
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
                        t = this.playback.state.mediaPlayersStore.value[U.e.AUDIO];
                    if (!e.value || !t || !(0, L.uo)(t)) return;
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
                    return !!(t.value && !e && e5(t.value.context));
                }
                constructor({ graphs: e, playback: t, config: a = {} }) {
                    ((0, F._)(this, 'playback', void 0), (0, F._)(this, 'fadeEffects', []), (this.playback = t));
                    let r = t.state.mediaPlayersStore.value[U.e.AUDIO];
                    (a.useVolumeForAudioEffect && r && (0, L.uo)(r)
                        ? r.audioElementsStore.forEach((e) => {
                              this.fadeEffects.push(
                                  new tv({
                                      target: { audioElement: e },
                                      hooks: t.hooks,
                                      config: { useVolumeForAudioEffect: a.useVolumeForAudioEffect, useWorker: a.useWorker },
                                  }),
                              );
                          })
                        : null == e ||
                          e.forEach((e) => {
                              this.fadeEffects.push(
                                  new tv({
                                      target: { audioElement: e.audioElement, gainNode: e.gainNode, context: e.context },
                                      hooks: t.hooks,
                                      config: { useVolumeForAudioEffect: a.useVolumeForAudioEffect, useWorker: a.useWorker },
                                  }),
                              );
                          }),
                        r &&
                            (0, L.uo)(r) &&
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
            function tm(e) {
                return e === U.e.AUDIO;
            }
            let tf = [U.e.AUDIO, U.e.DOWNLOADED_AUDIO];
            function tg(e) {
                return tf.includes(e);
            }
            class tb {
                apply(e) {
                    this.durationMs = e;
                }
                constructor({ playback: e }) {
                    ((0, F._)(this, 'playback', null),
                        (0, F._)(this, 'durationMs', void 0),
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
            })(l || (l = {})),
                (function (e) {
                    ((e.HIGHSHELF = 'highshelf'), (e.PEAKING = 'peaking'), (e.LOWSHELF = 'lowshelf'));
                })(d || (d = {})));
            // for PulseSync: BEGIN read the R128 loudness normalization preference
            let pulseSyncR128NormalizationEnabled = window.nativeSettings?.get?.('modSettings.r128Normalization') ?? true;
            // for PulseSync: END read the R128 loudness normalization preference
            class tE {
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
                    return 0 === e ? d.LOWSHELF : e === t - 1 ? d.HIGHSHELF : d.PEAKING;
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
                    e.state === l.SUSPENDED &&
                        (document.body.addEventListener('touchend', t, !0), document.body.addEventListener('click', t, !0), document.body.addEventListener('keydown', t, !0));
                }
                constructor(e, t) {
                    ((0, F._)(this, 'audioElement', void 0),
                        (0, F._)(this, 'context', void 0),
                        (0, F._)(this, 'sourceNode', void 0),
                        (0, F._)(this, 'preamp', void 0),
                        (0, F._)(this, 'bands', []),
                        (0, F._)(this, 'analyserNode', void 0),
                        (0, F._)(this, 'bufferLength', 0),
                        (0, F._)(this, 'spectrum', new Uint8Array()),
                        (0, F._)(this, 'gainNode', void 0),
                        // for PulseSync: BEGIN initialize R128 gain-node and loudness metadata fields
                        (0, F._)(this, 'r128GainNode', void 0),
                        (0, F._)(this, 'lastR128', null),
                        // for PulseSync: END initialize R128 gain-node and loudness metadata fields
                        (0, F._)(this, 'config', void 0),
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
            class tS {
                createGraphs(e, t) {
                    let { useAnalyser: a, useGain: r } = t;
                    if ((0, L.s4)(e)) return [new tE(e.currentAudioElement.value, { useAnalyser: a, useGain: r })];
                    if ((0, L.uo)(e)) return e.audioElementsStore.map((e) => new tE(e, { useAnalyser: a, useGain: r }));
                    throw new Q.t('Can not create audio graph for this type of media player');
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
                    tm(a) && this.options.useAnalyser && !this.analyser && (this.analyser = new ts({ currentAudioElement: e.currentAudioElement, graphs: t }));
                }
                initializeEqualizer(e, t) {
                    if (!tg(t) || !this.options.useEqualizer) return;
                    let a = 'object' == typeof this.options.useEqualizer ? this.options.useEqualizer : void 0;
                    if (this.equalizer.value) return void this.equalizer.value.addGraphs(e);
                    this.equalizer.value = new tn({ graphs: e, preset: null == a ? void 0 : a.preset });
                }
                initializeFade(e, t, a, r) {
                    tm(r) && this.options.useFade && !this.fade && (this.fade = new ty({ currentAudioElement: e.currentAudioElement, graphs: a, playback: t }));
                }
                initializeCrossfade(e, t, a) {
                    tm(a) &&
                        this.options.useCrossFade &&
                        !this.crossfade &&
                        (t || this.isVolumeCrossfadeEnabled()) &&
                        (this.crossfade = new tp({ playback: e, graphs: t, config: this.options.crossFadeConfig }));
                }
                isVolumeCrossfadeEnabled() {
                    var e;
                    return !!(this.options.useCrossFade && (null == (e = this.options.crossFadeConfig) ? void 0 : e.useVolumeForAudioEffect));
                }
                initializeSmartPreview(e, t) {
                    tm(t) && this.options.useSmartPreview && !this.smartPreview && (this.smartPreview = new tb({ playback: e }));
                }
                initializeContext(e, t, a) {
                    if (
                        !(function (e, t) {
                            if (tm(e)) {
                                var a;
                                let e = !!t.useCrossFade && !(null == (a = t.crossFadeConfig) ? void 0 : a.useVolumeForAudioEffect);
                                return !!t.useEqualizer || !!t.useAnalyser || !!t.useFade || e;
                            }
                            return tg(e) && !!t.useEqualizer;
                        })(a, this.options)
                    ) {
                        (this.initializeCrossfade(t, void 0, a), this.initializeSmartPreview(t, a));
                        return;
                    }
                    let r = this.getOrCreateGraphs(
                        e,
                        (function (e, t) {
                            var a;
                            let r = tm(e),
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
                        tf.forEach((a) => {
                            let r = e[a];
                            void 0 !== r && ((0, L.s4)(r) || (0, L.uo)(r)) && this.initializeContext(r, t, a);
                        });
                }
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    // for PulseSync: BEGIN apply measured UGC loudness to the current track without restarting playback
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
                        const element = a.state.mediaPlayersStore.value[U.e.AUDIO]?.currentAudioElement.value;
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
                                    case L.Iu.PLAYING:
                                        this.fade.enable();
                                        break;
                                    case L.Iu.PAUSED:
                                    case L.Iu.STOP:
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
                            if (
                                pulseSyncR128NormalizationEnabled &&
                                track &&
                                !track.r128 &&
                                ['UGC', 'OWN_REPLACED_TO_UGC'].includes(track.trackSource) &&
                                !o.mediaSourceData?.data?.pulseSyncReplacement &&
                                !window.pulsesyncApi?.getTrackReplacement?.(track.id)
                            ) {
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
                                if (n.value?.entity !== o) return;
                            }
                            // for PulseSync: END use cached UGC loudness and schedule missing measurements
                            return (
                                (0, ti.l)(o) &&
                                    ((i = null == (t = o.data.meta.smartPreviewParams) ? void 0 : t.fade),
                                    (s = null == (r = o.data.meta.smartPreviewParams) ? void 0 : r.durationMs)),
                                (0, eI.b)(o) && ((i = o.data.meta.fade), (s = o.data.meta.durationMs)),
                                // for PulseSync: BEGIN apply current-track R128 metadata to its audio graph
                                this.graphs.forEach((graph) => {
                                    const element = a.state.mediaPlayersStore.value[U.e.AUDIO]?.currentAudioElement.value;
                                    const metadata = o?.data.meta.r128 ?? ugcR128 ?? null;
                                    if (!element || graph.audioElement === element) graph.setR128Gain(metadata);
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
                    ((0, F._)(this, 'options', void 0),
                        (0, F._)(this, 'graphsByMediaPlayer', new WeakMap()),
                        // for PulseSync: BEGIN track audio graphs for live R128 normalization updates
                        (0, F._)(this, 'graphs', new Set()),
                        // for PulseSync: END track audio graphs for live R128 normalization updates
                        (0, F._)(this, 'analyser', void 0),
                        (0, F._)(this, 'equalizer', new ei.cJ(null)),
                        (0, F._)(this, 'fade', void 0),
                        (0, F._)(this, 'smartPreview', void 0),
                        (0, F._)(this, 'crossfade', void 0),
                        (this.options = e));
                }
            }
            function tP(e) {
                return (null == e ? void 0 : e.data.type) === V.R.Clip;
            }
            (!(function (e) {
                ((e.AD = 'ad'), (e.SHOT = 'shot'));
            })(u || (u = {})),
                (function (e) {
                    ((e.NONE = 'none'), (e.AD = 'ad'), (e.JINGLE = 'jingle'));
                })(c || (c = {})),
                (function (e) {
                    ((e.NONE = 'none'), (e.AD = 'ad'), (e.JINGLE = 'jingle'));
                })(h || (h = {})),
                (function (e) {
                    ((e.VIDEO = 'video'), (e.AUDIO = 'audio'));
                })(v || (v = {})));
            class tA {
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
                                        y = i[r - 1],
                                        p = void 0 !== y ? s[y] : void 0,
                                        m = p ? String(p.entity.data.meta.id) : void 0,
                                        f =
                                            ((null == n ? void 0 : n.entity.totalPlayedSeconds) || 0) /
                                            ((((null == n ? void 0 : n.entity.data.meta) && 'durationMs' in n.entity.data.meta && n.entity.data.meta.durationMs) || 1) / 1e3);
                                    ((this.currentTrackId = String(null == n ? void 0 : n.entity.data.meta.id)),
                                        (this.from = a.value.from),
                                        this.afterTrackResource
                                            .getAfterTrack({ contextItem: String(a.value.data.meta.id), from: a.value.from, types: u.AD, nextTrackId: d, prevTrackId: m })
                                            .then((a) => {
                                                var r, i, s;
                                                let n =
                                                    (f >= 0.5 && (null == (r = a.ad) ? void 0 : r.afterPlay) === c.AD) ||
                                                    (f < 0.5 && (null == (i = a.ad) ? void 0 : i.afterSkip) === h.AD);
                                                if ('ad' in a && this.advertModule && n) {
                                                    let r = tP(null == (s = t.state.queueState.currentEntity.value) ? void 0 : s.entity) ? v.VIDEO : void 0;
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
                    ((0, F._)(this, 'advertModule', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'afterTrackResource', void 0),
                        (0, F._)(this, 'adsResource', void 0),
                        (0, F._)(this, 'currentTrackId', ''),
                        (0, F._)(this, 'from', ''));
                    let { afterTrackResource: a, advertModule: r, adsResource: i, variables: s } = e;
                    ((this.afterTrackResource = a),
                        (this.adsResource = i),
                        (this.variables = s),
                        (this.advertModule = r),
                        null == (t = this.advertModule) || t.setAdvertFeedbackCallback(this.advertFeedbackCallback.bind(this)));
                }
            }
            var t_ = a(91954),
                tk = a(88485),
                tI = a(16133),
                tC = a(45028);
            function tR(e) {
                let t = t_.FM.r.PAUSE;
                switch (e.status.value) {
                    case L.MT.BUFFERING:
                        t = t_.FM.r.BUFFERING;
                        break;
                    case L.MT.ENDED:
                    case L.MT.STOPPED:
                        t = t_.FM.r.END;
                        break;
                    case L.MT.PLAYING:
                        t = t_.FM.r.PLAY;
                        break;
                    case L.MT.PAUSED:
                    case L.MT.IDLE:
                    case L.MT.LOADING_MEDIA_SOURCE:
                        t = t_.FM.r.PAUSE;
                }
                return t;
            }
            class tT {
                createTelemetry(e) {
                    ((this.vsid = (0, et.createVsid)(e.playbackInitializationTime, this.playerTypeForVsid)),
                        (this.telemetry = new t_.YT({
                            getState: () => {
                                var t;
                                let {
                                    progress: {
                                        value: { duration: a, position: r, remainingBufferedTime: i },
                                    },
                                    volume: s,
                                } = e.state.playerState;
                                return (
                                    (null == (t = e.state.currentContext.value) ? void 0 : t.data.type) === ea.K.Radio &&
                                    e.state.currentContext.value.data.meta.streamEpisodeId
                                        ? this.setStaticParams({ videoContentId: e.state.currentContext.value.data.meta.streamEpisodeId })
                                        : this.setStaticParams({ videoContentId: void 0 }),
                                    {
                                        duration: (0, tC.fP)(a),
                                        currentTime: (0, tC.fP)(r),
                                        utcStartTime: void 0,
                                        videoType: 'VOD',
                                        isFullscreen: !1,
                                        volume: s.value,
                                        muted: 0 === s.value,
                                        remainingBufferedTime: { total: (0, tC.fP)(null != i ? i : 0) },
                                        playingState: tR(e.state.playerState),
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
                        (this.resourceTimingsMonitor = new t_.yv({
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
                    let a = tR(e);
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
                    let { location: a, referrer: r } = (0, tI.V)(window.document);
                    null == (t = this.telemetry) || t.onCreatePlayer(e, { location: (0, tk.K)(window), topLocation: a, referrer: window.document.referrer, topReferrer: r });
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
                    ((0, F._)(this, 'telemetry', void 0),
                        (0, F._)(this, 'resourceTimingsMonitor', void 0),
                        (0, F._)(this, 'telemetryResource', void 0),
                        (0, F._)(this, 'from', void 0),
                        (0, F._)(this, 'service', void 0),
                        (0, F._)(this, 'playerTypeForVsid', void 0),
                        (0, F._)(this, 'vsid', void 0),
                        (this.telemetryResource = e),
                        (this.service = t),
                        (this.from = a),
                        (this.playerTypeForVsid = r));
                }
            }
            class tx {
                send(e) {
                    return this.transport.send(e, { topLevelParameter: 'player-metrics' });
                }
                constructor(e) {
                    ((0, F._)(this, 'transport', void 0), (this.transport = e));
                }
            }
            class tD {
                send(e) {
                    return this.transport.send(e, { service: 'Player' });
                }
                constructor(e) {
                    ((0, F._)(this, 'transport', void 0), (this.transport = e));
                }
            }
            var tw = a(36217),
                tM = a(88726);
            let tO = { [tM.N.AACMP4]: 'mp4a.40.2', [tM.N.HEAACMP4]: 'mp4a.40.5', [tM.N.FLACMP4]: 'flac' };
            class tN {
                get src() {
                    var e, t;
                    if ('error' in this.data) throw new Q.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    if (!this.data.urls[0]) throw new Q.t('No urls in DownloadInfoSource');
                    let a = this.getQueryParamsString();
                    return a
                        ? ''
                              .concat(this.data.urls[0])
                              .concat(a, '#t=')
                              .concat(null != (e = this.positionSec) ? e : 0)
                        : ''.concat(this.data.urls[0], '#t=').concat(null != (t = this.positionSec) ? t : 0);
                }
                get mirrorUrls() {
                    if ('error' in this.data) throw new Q.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    let e = this.getQueryParamsString(),
                        t = this.data.urls.slice(1);
                    return e ? t.map((t) => ''.concat(t).concat(e)) : t;
                }
                get key() {
                    if ('error' in this.data) throw new Q.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    if (this.data.transport === tw.o.ENCRAW) return this.data.key;
                }
                get canBePreloaded() {
                    if ('error' in this.data) throw new Q.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    return [tM.N.FLACMP4, tM.N.AACMP4, tM.N.HEAACMP4].includes(this.data.codec);
                }
                getQueryParamsString() {
                    if ('error' in this.data) throw new Q.t('Error in DownloadInfoSource data', { data: { error: this.data.error } });
                    let e = tO[this.data.codec],
                        t = e ? 'mp4' : void 0,
                        a = void 0 === this.sourceIndex ? void 0 : String(this.sourceIndex),
                        r = new URLSearchParams();
                    (t && r.append('container', t), e && r.append('codec', e), this.vsid && r.append('vsid', this.vsid), a && r.append('source_index', a));
                    let i = r.toString();
                    return i ? '?'.concat(i) : void 0;
                }
                constructor(e) {
                    ((0, F._)(this, 'type', 'downloadInfoSource'),
                        (0, F._)(this, 'data', void 0),
                        (0, F._)(this, 'vsid', void 0),
                        (0, F._)(this, 'sourceIndex', void 0),
                        (0, F._)(this, 'loadingTime', void 0),
                        (0, F._)(this, 'getFileInfoResponseTime', void 0),
                        (0, F._)(this, 'url', void 0),
                        (0, F._)(this, 'positionSec', void 0),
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
            })(y || (y = {}));
            let tF = { history: 30, rotor: 5, ynison: 2 };
            class tL {
                set(e, t, a) {
                    this.records = this.records.filter((a) => a.category !== e || a.key !== t);
                    let r = JSON.stringify(a);
                    (this.records.filter((t) => t.category === e).length >= tF[e] &&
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
                    ((0, F._)(this, 'records', []), (0, F._)(this, 'evicted', 0));
                }
            }
            class tq {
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
                        o = (0, e3.i)(e.context) ? e.context.data : void 0,
                        l = (e) => this.store.values(e).filter((e) => e.contextDebugId === n),
                        d = new Map();
                    t.order.value.forEach((e, t) => d.set(e, t));
                    let u = [],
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
                                return { entityListIndex: e, orderIndex: null != (a = d.get(e)) ? a : -1, ...this.projectEntity(t.entityList.value[e]) };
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
                            coverage: { ...this.store.coverage, omittedSections: u },
                        },
                        h = new TextEncoder();
                    for (let { section: e } of ['history', 'rotor', 'ynison', 'queue', 'occurrences', 'context', 'current', 'puid']
                        .map((e) => ({ section: e, bytes: h.encode(JSON.stringify(c[e])).length }))
                        .sort((e, t) => t.bytes - e.bytes)) {
                        if (h.encode(JSON.stringify(c)).length <= 32768) break;
                        (delete c[e], u.push(e));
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
                        wasPlayed: ev(r) ? r.data.wasPlayed : void 0,
                        radioSessionId: ev(r) ? r.data.radioSessionId : void 0,
                        batchId: ev(r) ? r.data.batchId : void 0,
                        lastChangeMethod: e.lastChangeMethod,
                        sourceContext: s ? { type: s.type, id: s.meta.id } : void 0,
                    };
                }
                constructor(e) {
                    ((0, F._)(this, 'getPuid', void 0),
                        (0, F._)(this, 'store', new tL()),
                        (0, F._)(this, 'identities', new WeakMap()),
                        (0, F._)(this, 'nextIdentity', 0),
                        (0, F._)(this, 'nextHistoryId', 0),
                        (0, F._)(this, 'destroyed', !1),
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
            })(p || (p = {}));
            var tV = a(70936);
            let tB = {
                [p.WANT_PLAY_TRACK]: 'want_play_track',
                [p.TRACK_IS_PLAYING]: 'track_is_playing',
                [p.TRACK_IS_PLAYING_MISSED]: 'track_is_playing_missed',
                [p.TRACK_IS_BUFFERING]: 'track_is_buffering',
                [p.TRACK_ERROR_PREPARE]: 'track_error_prepare',
                [p.TRACK_ERROR_INITIAL_BUFFERING]: 'track_error_initial_buffering',
                [p.TRACK_ERROR_PLAYING]: 'track_error_playing',
                [p.WANT_PLAY_STREAM]: 'want_play_stream',
                [p.STREAM_IS_PLAYING]: 'stream_is_playing',
                [p.STREAM_IS_PLAYING_MISSED]: 'stream_is_playing_missed',
                [p.STREAM_IS_BUFFERING]: 'stream_is_buffering',
                [p.STREAM_ERROR_PREPARE]: 'stream_error_prepare',
                [p.STREAM_ERROR_INITIAL_BUFFERING]: 'stream_error_initial_buffering',
                [p.STREAM_ERROR_PLAYING]: 'stream_error_playing',
            };
            var tU = a(76761),
                tK = a(16473);
            function tW(e) {
                switch (e) {
                    case tU.e.LOSSLESS:
                    case tK.e.HIGH_QUALITY:
                        return m.LOSSLESS;
                    case tU.e.NQ:
                    case tK.e.BALANCED:
                        return m.NQ;
                    case tU.e.LQ:
                    case tK.e.EFFICIENT:
                        return m.LQ;
                    case tU.e.PREVIEW:
                    case tK.e.PREVIEW:
                        return m.PREVIEW;
                    case tU.e.SMART_PREVIEW:
                        return m.SMART_PREVIEW;
                    default:
                        return;
                }
            }
            function tj(e, t, a, r) {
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
            })(m || (m = {}));
            class tG {
                buildWantPlayCtx() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.trunc(performance.now());
                    return { now: e, expectedQuality: this.mediaConfigController ? tW(this.mediaConfigController.quality.value) : void 0 };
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
                    if (null === i || (i instanceof L.LI && i.code === L.QC.PRE_FETCH && !this.shouldReportPreFetchError(t))) return null;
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
                    return e instanceof Q.t && !(e instanceof L.LI) && e.code === L.QC.MEDIA_ELEMENT_ERROR
                        ? new L.LI('Core media element error', { code: L.QC.MEDIA_ELEMENT_ERROR, cause: e })
                        : e;
                }
                normalizeInitialBufferingError(e, t) {
                    if (!(e instanceof L.LI) || 0 !== t.entity.totalPlayedSeconds) return e;
                    let a = t.entity.playId;
                    if (
                        ((e.code === L.QC.MEDIA_ELEMENT_ERROR && this.wantPlayEvents.has(a)) || (e.code === L.QC.PLAY && !this.isAbortError(e.cause))) &&
                        this.reportedInitialBufferingPlayIds.has(a)
                    )
                        return null;
                    if (e.code === L.QC.MEDIA_ELEMENT_ERROR && this.wantPlayEvents.has(a)) {
                        var r;
                        return new L.LI('Core play error', { code: L.QC.PLAY, cause: null != (r = e.cause) ? r : e });
                    }
                    return e;
                }
                isInitialBufferingEvent(e) {
                    return e.name === p.TRACK_ERROR_INITIAL_BUFFERING || e.name === p.STREAM_ERROR_INITIAL_BUFFERING;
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
                    e instanceof L.LI &&
                        this.wantPlayEvents.has(t.entity.playId) &&
                        e.code !== L.QC.MEDIA_ELEMENT_ERROR &&
                        e.code !== L.QC.PRE_FETCH &&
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
                                    null == a || a(new Q.t('Failed to send metrics', { code: 'E_METRICS_SEND', cause: (0, et.createObjectFromError)(e) }));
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
                    tj(e, null == e ? void 0 : e.name, this.enableDebugMode);
                }
                constructor(e) {
                    let t;
                    ((0, F._)(this, 'builder', void 0),
                        (0, F._)(this, 'buildEventDataExtension', void 0),
                        (0, F._)(this, 'transports', void 0),
                        (0, F._)(this, 'onMetricsEvent', void 0),
                        (0, F._)(this, 'logger', void 0),
                        (0, F._)(this, 'mediaConfigController', void 0),
                        (0, F._)(this, 'enableDebugMode', void 0),
                        (0, F._)(this, 'onSendError', void 0),
                        (0, F._)(this, 'wantPlayEvents', new Map()),
                        (0, F._)(this, 'reportedInitialBufferingPlayIds', new Set()),
                        (0, F._)(this, 'reportedPreFetchTrackIds', new Set()),
                        (this.builder = e.builder),
                        (this.buildEventDataExtension = e.buildEventDataExtension),
                        (this.transports = e.transports),
                        (this.onMetricsEvent = e.reporter
                            ? ((t = e.reporter),
                              (e) => {
                                  if (!Object.hasOwn(tB, e.name)) return;
                                  let a = { content_type: e.data.contentType },
                                      r = tB[e.name],
                                      i = [{ kind: 'count', name: r, labels: a }];
                                  switch (e.name) {
                                      case p.TRACK_IS_PLAYING:
                                      case p.STREAM_IS_PLAYING: {
                                          let { time: t, extraTrackType: s } = e.data;
                                          if (!Number.isSafeInteger(t) || t < 0) break;
                                          let n = e.name === p.TRACK_IS_PLAYING && s ? { ...a, extra_track_type: s.toLowerCase() } : a;
                                          i.push(new tV.d.Millis({ name: ''.concat(r, '_time'), value: t, labels: n }));
                                      }
                                  }
                                  t.send(i);
                              })
                            : void 0),
                        (this.logger = e.logger),
                        (this.mediaConfigController = e.mediaConfigController),
                        (this.enableDebugMode = e.enableDebugMode));
                }
            }
            class tY extends Q.t {
                constructor(e, { code: t = 'E_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'MediaProviderException'), Object.setPrototypeOf(this, tY.prototype));
                }
            }
            function tz(e) {
                let t, a, r;
                return (
                    !e.mediaSourceData ||
                        'error' in e.mediaSourceData.data ||
                        'downloadInfoSource' !== e.mediaSourceData.type ||
                        ((t = e.mediaSourceData.data.codec), (a = e.mediaSourceData.data.bitrate)),
                    e.expectedQuality && (r = tW(e.expectedQuality)),
                    { codec: t, bitrate: a, expectedQuality: r }
                );
            }
            function tQ(e) {
                if (e instanceof Error) {
                    if ('statusCode' in e && 'number' == typeof e.statusCode) return e.statusCode;
                    if ('cause' in e && void 0 !== e.cause) return tQ(e.cause);
                }
                if ('object' == typeof e && null !== e) {
                    if ('statusCode' in e && 'number' == typeof e.statusCode) return e.statusCode;
                    if ('cause' in e && void 0 !== e.cause) return tQ(e.cause);
                }
            }
            (!(function (e) {
                ((e.GET_FILE_INFO = 'GetFileInfo'), (e.GET_URL = 'GetUrl'), (e.SOURCE = 'Source'));
            })(f || (f = {})),
                !(function (e) {
                    ((e.E_GET_MEDIA_SRC = 'E_GET_MEDIA_SRC'), (e.E_CREATE_SIGN = 'E_CREATE_SIGN'), (e.E_UNSUITABLE_ENTITY_TYPE = 'E_UNSUITABLE_ENTITY_TYPE'));
                })(g || (g = {})),
                (function (e) {
                    ((e.NETWORK = 'NETWORK'), (e.OTHER = 'OTHER'));
                })(b || (b = {})),
                (function (e) {
                    ((e.RESPONSE_CODE = 'ResponseCode'), (e.OTHER = 'OTHER'));
                })(E || (E = {})));
            let tH = new Set(Object.values(g));
            function tX(e) {
                return e instanceof tY || ('object' == typeof e && null !== e && 'code' in e && 'string' == typeof e.code && tH.has(e.code));
            }
            var tZ = a(61691);
            let tJ = [q.S.AUDIOBOOK, q.S.FAIRY_TALE, q.S.PODCAST, q.S.COMMENT],
                t$ = (e) => {
                    let { meta: t } = e.data,
                        a = 'albums' in t && t.albums && t.albums.length > 0 && t.albums[0] && t.albums[0].type === tZ._.PODCAST;
                    return !!(('type' in t && t.type && tJ.includes(t.type)) || a);
                };
            function t0(e) {
                return (null == e ? void 0 : e.data.type) === V.R.Generative;
            }
            var t1 = a(51646);
            let t3 = (e) => {
                let { entity: t } = e;
                return e.getFadeMode() === L.OQ.MIX ? t1.r.SET : (0, ti.l)(t) ? t1.r.TRAILER : t$(t) || t0(t) ? t1.r.NON_MUSIC : t1.r.TRACK;
            };
            class t5 {
                buildWantPlayEvent(e, t) {
                    let { entity: a } = e,
                        r = this.profile.getIdentity(a),
                        i = t3(e);
                    return {
                        event: { name: this.profile.eventNames.wantPlay, data: { ...r, uuid: a.playId, expectedQuality: t.expectedQuality, contentType: i } },
                        payload: { ...r, time: t.now, contentType: i },
                    };
                }
                buildPlayingEvent(e, t, a, r) {
                    var i, s, n;
                    let { entity: o } = e,
                        l = this.profile.getIdentity(o),
                        { codec: d, bitrate: u, expectedQuality: c } = tz(o),
                        h = t3(e);
                    return {
                        name: this.profile.eventNames.isPlaying,
                        data: {
                            ...l,
                            time: r.now - t.time,
                            uuid: o.playId,
                            codec: d,
                            bitrate: u,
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
                        { codec: r, bitrate: i } = tz(t),
                        s = t3(e);
                    return { name: this.profile.eventNames.isBuffering, data: { ...a, uuid: t.playId, codec: r, bitrate: i, contentType: s } };
                }
                buildErrorEvent(e, t) {
                    var a, r, i;
                    let { entity: s } = t,
                        n = this.profile.getIdentity(s),
                        o = tz(s),
                        l = t3(t),
                        d = (function (e) {
                            let t = (function e(t) {
                                    return tX(t)
                                        ? t.code
                                        : (t instanceof Error && 'cause' in t && void 0 !== t.cause) ||
                                            ('object' == typeof t && null !== t && 'cause' in t && void 0 !== t.cause)
                                          ? e(t.cause)
                                          : void 0;
                                })(e),
                                a = tQ(e),
                                r = t === g.E_GET_MEDIA_SRC || 'number' == typeof a,
                                i = r ? b.NETWORK : b.OTHER,
                                s = r && 'number' == typeof a ? E.RESPONSE_CODE : E.OTHER,
                                n = 'object' == typeof e && null !== e && 'code' in e && 'string' == typeof e.code ? e.code : 'E_UNKNOWN',
                                o = r && 'number' == typeof a ? String(a) : n;
                            return { type: i, subType: s, responseCode: a, code: o };
                        })(e);
                    if (e instanceof tY)
                        return {
                            name: this.profile.eventNames.errorPrepare,
                            data: {
                                ...n,
                                uuid: s.playId,
                                type: d.type,
                                subType: d.subType,
                                name: e.name,
                                code: d.code,
                                bitrate: o.bitrate,
                                codec: o.codec,
                                expectedQuality: o.expectedQuality,
                                contentType: l,
                                place: this.profile.errorPreparePlace,
                            },
                        };
                    if (e instanceof L.LI && e.code === L.QC.PLAY)
                        return this.isAbortError(e.cause)
                            ? null
                            : {
                                  name: this.profile.eventNames.errorInitialBuffering,
                                  data: {
                                      ...n,
                                      uuid: s.playId,
                                      type: d.type,
                                      subType: d.subType,
                                      name: e.name,
                                      code: d.code,
                                      bitrate: o.bitrate,
                                      codec: o.codec,
                                      expectedQuality: o.expectedQuality,
                                      contentType: l,
                                      place: f.SOURCE,
                                      ...(e.cause instanceof DOMException
                                          ? { causeCode: e.cause.code, causeMessage: e.cause.message, causeName: e.cause.name }
                                          : { causeCode: -1, causeMessage: 'Unknown error message', causeName: 'Unknown error name' }),
                                  },
                              };
                    if (e instanceof L.LI && e.code === L.QC.MEDIA_ELEMENT_ERROR)
                        return 0 === s.totalPlayedSeconds
                            ? null
                            : {
                                  name: this.profile.eventNames.errorPlaying,
                                  data: {
                                      ...n,
                                      uuid: s.playId,
                                      type: d.type,
                                      subType: d.subType,
                                      name: e.name,
                                      code: d.code,
                                      bitrate: o.bitrate,
                                      codec: o.codec,
                                      expectedQuality: o.expectedQuality,
                                      contentType: l,
                                      place: f.SOURCE,
                                      ...(e.cause instanceof MediaError
                                          ? { causeCode: e.cause.code, causeMessage: e.cause.message }
                                          : { causeCode: -1, causeMessage: 'Unknown cause' }),
                                  },
                              };
                    return null !=
                        (i =
                            null == (a = (r = this.profile).buildExtraErrorEvent)
                                ? void 0
                                : a.call(r, { error: e, identity: n, quality: o, contentType: l, errorTypeInfo: d }))
                        ? i
                        : null;
                }
                isAbortError(e) {
                    return 'object' == typeof e && null !== e && 'name' in e && 'AbortError' === e.name;
                }
                constructor(e) {
                    ((0, F._)(this, 'profile', void 0), (this.profile = e));
                }
            }
            let t4 = new Set([p.WANT_PLAY_STREAM, p.STREAM_IS_PLAYING, p.STREAM_ERROR_PREPARE, p.STREAM_ERROR_INITIAL_BUFFERING, p.STREAM_ERROR_PLAYING]);
            var t2 = a(94746);
            let t8 = {
                eventNames: {
                    wantPlay: p.WANT_PLAY_STREAM,
                    isPlaying: p.STREAM_IS_PLAYING,
                    isPlayingMissed: p.STREAM_IS_PLAYING_MISSED,
                    isBuffering: p.STREAM_IS_BUFFERING,
                    errorPrepare: p.STREAM_ERROR_PREPARE,
                    errorInitialBuffering: p.STREAM_ERROR_INITIAL_BUFFERING,
                    errorPlaying: p.STREAM_ERROR_PLAYING,
                },
                errorPreparePlace: f.GET_URL,
                getIdentity: (e) => ({ radioStreamSlug: String(e.data.meta.id) }),
                getExtraTrackType: () => t2.p.OTHER,
            };
            class t6 {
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
                    ((0, F._)(this, 'runner', void 0),
                        (this.runner = new tG({
                            builder: new t5(t8),
                            buildEventDataExtension: (function (e) {
                                return (t) => {
                                    if (!t4.has(t)) return;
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
            (S || (S = {})).GET_FILE_INFO = 'get_file_info';
            let t9 = {
                eventNames: {
                    wantPlay: p.WANT_PLAY_TRACK,
                    isPlaying: p.TRACK_IS_PLAYING,
                    isPlayingMissed: p.TRACK_IS_PLAYING_MISSED,
                    isBuffering: p.TRACK_IS_BUFFERING,
                    errorPrepare: p.TRACK_ERROR_PREPARE,
                    errorInitialBuffering: p.TRACK_ERROR_INITIAL_BUFFERING,
                    errorPlaying: p.TRACK_ERROR_PLAYING,
                },
                errorPreparePlace: f.GET_FILE_INFO,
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
                    return t instanceof L.LI && t.code === L.QC.PRE_FETCH
                        ? {
                              name: p.TRACK_ERROR_PRE_FETCH,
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
                                          !!tX(t) ||
                                          (((t instanceof Error && 'cause' in t && void 0 !== t.cause) ||
                                              ('object' == typeof t && null !== t && 'cause' in t && void 0 !== t.cause)) &&
                                              e(t.cause))
                                      );
                                  })(t.cause)
                                      ? f.SOURCE
                                      : f.GET_FILE_INFO,
                              },
                          }
                        : null;
                },
            };
            class t7 {
                setHooks(e) {
                    this.runner.setOnSendError((t) => {
                        e.afterError.promise(t);
                    });
                }
                onCurrentEntityVisit(e, t, a) {
                    let r;
                    if (!ev(e.entity) || e.entity.data.sourceContextData || e.entity.data.wasPlayed || this.visitedWaveTrackEntities.has(e.entity)) return null;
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
                    let o = { name: p.FIRST_WAVE_TRACK_VISIT, data: { isDuplicated: n, ...(r ? { debug: r } : {}) } };
                    return (
                        this.visitedWaveTrackEntities.add(e.entity), tj(o, o.name, this.enableDebugMode, { trackId: i, playId: e.entity.playId }), this.runner.emit(o), o
                    );
                }
                onBeforeMediaStartPlaying(e) {
                    var t, a;
                    if (!(e.mediaSourceData instanceof tN)) return null;
                    let r = String(e.data.meta.id),
                        i = null == (t = e.mediaSourceData) ? void 0 : t.getFileInfoResponseTime,
                        s = null == (a = e.mediaSourceData) ? void 0 : a.url,
                        n = null;
                    if ('number' == typeof i) {
                        let t = this.startupStageInfoByPlayId.get(e.playId);
                        this.startupStageInfoByPlayId.set(e.playId, { ...t, trackUrlReceivedTime: i });
                    }
                    return (
                        'number' == typeof i && s && (n = { name: p.REQUEST_TIME, data: { trackId: r, urlType: S.GET_FILE_INFO, url: s, time: i } }),
                        tj(n, null == n ? void 0 : n.name, this.enableDebugMode),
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
                                case L.So.SET_INDEX:
                                case L.So.MOVE_BACKWARD:
                                    return t2.p.FROM_QUEUE;
                                case L.So.AUTO_MOVE_FORWARD:
                                    return t2.p.NEXT;
                                case L.So.ERROR_MOVE_FORWARD:
                                case L.So.DISLIKE_MOVE_FORWARD:
                                case L.So.MOVE_FORWARD:
                                    return t2.p.SKIPPED;
                                default:
                                    return t2.p.OTHER;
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
                    ((0, F._)(this, 'runner', void 0),
                        (0, F._)(this, 'addtionalInfoByPlayId', new Map()),
                        (0, F._)(this, 'startupStageInfoByPlayId', new Map()),
                        (0, F._)(this, 'lastAdditionalInfoKey', null),
                        (0, F._)(this, 'visitedWaveTrackEntities', new WeakSet()),
                        (0, F._)(this, 'enableDebugMode', void 0),
                        (this.runner = new tG({
                            builder: new t5(t9),
                            transports: e.transports,
                            reporter: e.reporter,
                            logger: e.logger,
                            mediaConfigController: e.mediaConfigController,
                            enableDebugMode: null == (t = e.variables) ? void 0 : t.enableDebugMode,
                        })),
                        (this.enableDebugMode = null == (a = e.variables) ? void 0 : a.enableDebugMode));
                }
            }
            class ae {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    if (
                        (this.metricsStore.setHooks(t),
                        this.subscribeOnBufferedInfoChanged(a),
                        a.state.playerState.event.onChange(() => {
                            let e = a.state.playerState.event.value,
                                t = a.state.queueState.currentEntity.value;
                            (t &&
                                (e === L.Iu.CANPLAY && this.metricsStore.onCanPlay(t),
                                e === L.Iu.WAITING && this.recentMediaPlayerEventType !== L.Iu.SETTING_PROGRESS && this.metricsStore.onBuffering(t)),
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
                                i = e instanceof L.LI && e.code === L.QC.PRE_FETCH && null != r ? r : t;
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
                    if (!(e.mediaSourceData instanceof tN)) return !1;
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
                    ((0, F._)(this, 'waveDuplicateDiagnostics', void 0),
                        (0, F._)(this, 'diagnosticUnlisteners', []),
                        (0, F._)(this, 'recordSessionDiagnosticEvent', (e, t) => {
                            var a;
                            null == (a = this.waveDuplicateDiagnostics) || a.recordSessionDiagnosticEvent(e, t);
                        }),
                        (0, F._)(this, 'recordYnisonQueueDiagnosticEvent', (e, t) => {
                            var a;
                            null == (a = this.waveDuplicateDiagnostics) || a.recordYnisonQueueDiagnosticEvent(e, t);
                        }),
                        (0, F._)(this, 'metricsStore', void 0),
                        (0, F._)(this, 'recentMediaPlayerEventType', null),
                        (0, F._)(this, 'bufferedInfoChangedMessenger', void 0),
                        (0, F._)(this, 'bufferedInfoChangedHandler', void 0),
                        (0, F._)(this, 'firstDataReceivedPlayId', null));
                    let r = null != (a = null == (t = e.variables) ? void 0 : t.profile) ? a : y.TRACK;
                    ((this.metricsStore = (function (e, t) {
                        switch (e) {
                            case y.STREAM:
                                return new t6(t);
                            case y.TRACK:
                            default:
                                return new t7(t);
                        }
                    })(r, e)),
                        r === y.TRACK && e.waveDuplicateDiagnostics && (this.waveDuplicateDiagnostics = new tq(e.waveDuplicateDiagnostics.getPuid)));
                }
            }
            var at = a(40700);
            let aa = [];
            function ar(e, t) {
                let a,
                    r,
                    i = e.state.queueState.order.value,
                    s = e.state.queueState.index.value,
                    n = e.state.currentContext.value,
                    o = e.state.queueState.entityList.value,
                    l = e.state.queueState.repeat.value === L.pM.CONTEXT;
                aa.forEach((e) => e());
                for (let t = s - 1; t >= 0; t--) {
                    let r = i[t];
                    if ('number' != typeof r) break;
                    let s = o[r],
                        n = null == s ? void 0 : s.canBePlayed({ index: t, entityChangeMethod: L.So.MOVE_BACKWARD, filterParams: e.state.queueState.filterParams.value });
                    if (void 0 !== s && !s.entity.hidden && n) {
                        a = s.entity;
                        break;
                    }
                }
                let d = !!a || l;
                for (let t = s + 1; t < i.length; t++) {
                    let a = i[t];
                    if ('number' != typeof a) break;
                    let s = o[a],
                        n = null == s ? void 0 : s.canBePlayed({ index: t, entityChangeMethod: L.So.MOVE_FORWARD, filterParams: e.state.queueState.filterParams.value });
                    if (void 0 !== s && !s.entity.hidden && n) {
                        r = s.entity;
                        break;
                    }
                }
                let u = () => (0, e3.i)(n) && (!n.data.meta.session || n.isLoadingTracks),
                    c = !!r || (l && !!a) || (!l && t);
                if (
                    (n &&
                        ((n.availableActions.moveBackward.value = d),
                        (n.availableActions.moveForward.value = c && !(0, at.S)(n) && !u()),
                        a || r || !l || ((n.availableActions.moveBackward.value = !1), (n.availableActions.moveForward.value = !1))),
                    (0, at.S)(n))
                )
                    return;
                if (!a) {
                    let t = e.state.playerState.progress.onChange((t) => {
                        n && t && (((l = e.state.queueState.repeat.value === L.pM.CONTEXT) && !a && !r) || !l) && (n.availableActions.moveBackward.value = t.position > L.DS);
                    });
                    aa.push(t);
                }
                let h = e.state.queueState.repeat.onChange((e) => {
                    if (n) {
                        if ((0, e3.i)(n) && !n.data.meta.session) {
                            n.availableActions.moveForward.value = !1;
                            return;
                        }
                        if (e === L.pM.CONTEXT) {
                            ((n.availableActions.moveBackward.value = !!a || (0 === s && !!r)), (n.availableActions.moveForward.value = !u() && (!!r || !!a)));
                            return;
                        }
                        ((n.availableActions.moveBackward.value = !!a), (n.availableActions.moveForward.value = !u() && (!!r || t)));
                    }
                });
                aa.push(h);
            }
            class ai {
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
                                    n = (0, e3.i)(r),
                                    o = (0, at.S)(r),
                                    l = 'type' in s && s.type && tJ.includes(s.type),
                                    d = !n && !o && !l,
                                    u = (!n || a) && !o && !l;
                                ((r.availableActions.shuffle.value = d), (r.availableActions.repeat.value = u), !d && t.state.queueState.shuffle.value && t.toggleShuffle());
                                let c = t.state.queueState.repeat.value,
                                    h = !u && c !== L.pM.NONE,
                                    v = u && n && c === L.pM.CONTEXT;
                                (h || v) && t.setRepeatMode(L.pM.NONE);
                            })({ playback: r, isVibeRepeatEnabled: this.variables.isVibeRepeatEnabled });
                            let { value: e } = r.state.currentContext,
                                { value: t } = r.state.queueState.currentEntity,
                                a = void 0 !== t;
                            if (void 0 !== e && a) {
                                let a = t$(t.entity);
                                e.availableActions.speed.value = !!a;
                            }
                        };
                    (a.afterContextSet.tap('AvailableActionsPlugin', i), a.beforeMediaStartPlaying.tap('AvailableActionsPlugin', i));
                    let s =
                        null == (t = this.contentRestrictionMode)
                            ? void 0
                            : t.onChange(
                                  () => {
                                      ar(r, this.variables.isAutoflowEnabled);
                                  },
                                  { skipFirstChange: !0 },
                              );
                    (s && a.beforeDestroy.tap('AvailableActionsPlugin', s),
                        r.state.queueState.entityList.onChange(() => {
                            (i(), ar(r, this.variables.isAutoflowEnabled));
                        }),
                        r.state.queueState.filterParams.onChange(() => {
                            (i(), ar(r, this.variables.isAutoflowEnabled));
                        }),
                        r.state.queueState.index.onChange(() => {
                            ar(r, this.variables.isAutoflowEnabled);
                        }),
                        r.state.queueState.repeat.onChange((e) => {
                            let { value: t } = r.state.currentContext;
                            (0, e3.i)(t) && this.variables.isVibeRepeatEnabled && e === L.pM.CONTEXT && r.setRepeatMode(L.pM.ONE);
                        }));
                }
                constructor({ variables: e, contentRestrictionMode: t }) {
                    ((0, F._)(this, 'variables', void 0), (0, F._)(this, 'contentRestrictionMode', void 0), (this.variables = e), (this.contentRestrictionMode = t));
                }
            }
            class as {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    t.afterContextSet.tap('ApplyContextPlugin', () => {
                        let e = a.state.currentContext.value;
                        e && e instanceof L.EX && e.apply({ hooks: t, playback: a });
                    });
                }
            }
            class an {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    (t.state.playerState.event.onChange(() => {
                        let { currentEntity: e } = t.state.queueState;
                        if (e.value)
                            switch (t.state.playerState.event.value) {
                                case L.Iu.PAUSED:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(L.Iu.PAUSED) });
                                    break;
                                case L.Iu.WAITING:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(L.Iu.WAITING) });
                                    break;
                                case L.Iu.PLAYING:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.PLAYING, reason: 'event-'.concat(L.Iu.PLAYING) });
                                    break;
                                case L.Iu.MEDIA_ELEMENT_ERROR:
                                    e.value.entity.saveTimeStageOfPlayback({ stage: r.NOT_PLAYING, reason: 'event-'.concat(L.Iu.MEDIA_ELEMENT_ERROR) });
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
            var ao = a(55532),
                al = a(13964);
            class ad extends ao.X {
                async sendPlays(e, t) {
                    return (
                        await this.httpClient.post(
                            'plays',
                            this.createHttpOptions({
                                timeoutKey: 'sendPlays',
                                params: e,
                                searchParams: (0, al.P)({ clientNow: e.clientNow }),
                                json: { plays: e.plays },
                                signal: null == t ? void 0 : t.signal,
                            }),
                        )
                    ).json();
                }
                constructor(e, t) {
                    (super(e, t), (0, F._)(this, 'httpClient', void 0), (0, F._)(this, 'config', void 0), (this.httpClient = e), (this.config = t));
                }
            }
            var au = a(51235),
                ac = a(3125),
                ah = a(89916);
            (!(function (e) {
                ((e.AFTER_MEDIA_END_PLAYING = 'AFTER_MEDIA_END_PLAYING'),
                    (e.AFTER_MEDIA_INTERRUPT = 'AFTER_MEDIA_INTERRUPT'),
                    (e.BEFORE_CONTEXT_SET = 'BEFORE_CONTEXT_SET'),
                    (e.BEFORE_ENTITY_CHANGE = 'BEFORE_ENTITY_CHANGE'),
                    (e.AFTER_CONTEXT_END = 'AFTER_CONTEXT_END'));
            })(P || (P = {})),
                (function (e) {
                    ((e.START = 'start'), (e.END = 'end'), (e.PLAYING = 'playing'), (e.PAUSE = 'pause'));
                })(A || (A = {})));
            var av = a(2573),
                ay = a(6173),
                ap = a(73636),
                am = a(42933),
                af = a(21413);
            let ag = (e) => !!(e && 'object' == typeof e && 'playId' in e && 'totalPlayedSeconds' in e),
                ab = (e) => {
                    let t = [e.find((e) => 0 === e.totalPlayedSeconds), (0, ap.A)(e, 'totalPlayedSeconds')];
                    return (0, am.A)(t.filter(ag), 'totalPlayedSeconds');
                };
            class aE {
                use(e) {
                    return (this.middlewares.push(e), this);
                }
                run(e) {
                    let t = (a) => (a >= this.middlewares.length ? Promise.resolve() : (0, this.middlewares[a])(e, () => t(a + 1)));
                    return t(0);
                }
                constructor() {
                    (0, F._)(this, 'middlewares', []);
                }
            }
            class aS {
                getResult() {
                    return this.playData;
                }
                constructor(e) {
                    ((0, F._)(this, 'contextEntityPair', void 0),
                        (0, F._)(this, 'playType', void 0),
                        (0, F._)(this, 'totalPlayedSeconds', void 0),
                        (0, F._)(this, 'endPositionSeconds', void 0),
                        (0, F._)(this, 'dynamicData', void 0),
                        (0, F._)(this, 'hooks', void 0),
                        (0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'operation', void 0),
                        (0, F._)(this, 'clock', void 0),
                        (0, F._)(this, 'isCrossfadeEnabled', void 0),
                        (0, F._)(this, 'playData', {}),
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
            class aP extends Q.t {
                constructor(e, { code: t = 'E_PLAYS', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'PlaysException'), Object.setPrototypeOf(this, aP.prototype));
                }
            }
            let aA = (e, t) => {
                var a, r, i;
                let { entity: s, context: n } = e.contextEntityPair;
                if (!s.playId) {
                    let t = {};
                    ((t.contextId = n.data.meta.id), (t.entityId = s.data.meta.id));
                    let a = new aP('Trying to '.concat(e.operation, ' without playId'), { data: t });
                    throw (null == (r = e.hooks) || r.afterError.promise(a), a);
                }
                let o = (null == (a = s.data.additional) ? void 0 : a.from) || n.from;
                if (!o) {
                    let t = new aP('from field is required for '.concat(e.operation, ', but was not found in plays data'));
                    throw (null == (i = e.hooks) || i.afterError.promise(t), t);
                }
                return ((e.playData.playId = s.playId), (e.playData.from = o), t());
            };
            function a_(e) {
                return (null == e ? void 0 : e.data.type) === ea.K.Radio;
            }
            function ak(e) {
                if ((0, ti.l)(e)) {
                    var t;
                    if ('smartPreviewParams' in e.data.meta && (null == (t = e.data.meta.smartPreviewParams) ? void 0 : t.durationMs))
                        return e.data.meta.smartPreviewParams.durationMs / 1e3;
                } else if ('durationMs' in e.data.meta && e.data.meta.durationMs) return e.data.meta.durationMs / 1e3;
                return 0;
            }
            let aI = (e, t) => {
                    let { entity: a, context: r } = e.contextEntityPair,
                        i = ak(a),
                        s = e.totalPlayedSeconds,
                        n = e.endPositionSeconds;
                    return (
                        0.5 > Math.abs(i - e.totalPlayedSeconds) && (s = i),
                        0.5 > Math.abs(i - e.endPositionSeconds) && (n = i),
                        a_(r) && (n = s),
                        (e.playData.totalPlayedSeconds = s),
                        (e.playData.endPositionSeconds = n),
                        (e.playData.trackLengthSeconds = i),
                        t()
                    );
                },
                aC = (e) => {
                    if (e.mediaSourceData && 'urls' in e.mediaSourceData.data) {
                        let t = e.mediaSourceData.data.urls[0];
                        if (t && t.startsWith('blob:')) return !0;
                    }
                    return !1;
                };
            function aR(e) {
                return (null != e ? e : new Date()).toISOString();
            }
            let aT = (e, t) => {
                    var a;
                    let { entity: r, context: i } = e.contextEntityPair;
                    ((e.playData.timestamp = aR(e.clock())),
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
                        (e.playData.fromCache = aC(r)),
                        (e.playData.isRestored = !!r.data.isRestored));
                    let s = (null == (a = r.data.additional) ? void 0 : a.utmLink) || i.utmLink || {};
                    return ((e.playData = { ...e.playData, ...s }), t());
                },
                ax = (e, t) => ((e.playData.audioAuto = 'none'), (e.playData.audioOutputName = 'Динамик'), (e.playData.audioOutputType = 'Speaker'), t()),
                aD = (e, t) => {
                    let a,
                        { entity: r, context: i } = e.contextEntityPair,
                        s = String(r.data.meta.id);
                    if ((0, at.S)(i)) {
                        var n;
                        a = { generativeStreamId: (null == (n = i.data.meta.stream) ? void 0 : n.id) ? String(i.data.meta.stream.id) : void 0 };
                    } else a = { trackId: s };
                    return ((e.playData = { ...e.playData, ...a }), t());
                },
                aw = (e, t) => {
                    let { context: a } = e.contextEntityPair;
                    if ((0, e3.i)(a) && a.data.meta.session) {
                        var r, i, s;
                        let { dynamicData: t } = e,
                            n = ev(e.contextEntityPair.entity) || (0, eI.b)(e.contextEntityPair.entity) ? e.contextEntityPair.entity.data.batchId : void 0,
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
            var aM = a(99344);
            let aO = (e, t) => {
                let { context: a } = e.contextEntityPair;
                return (
                    (0, aM.K)(a) &&
                        ((e.playData.playlistId = ''.concat(a.data.meta.uid, ':').concat(a.data.meta.kind)),
                        (e.playData.contextItem = ''.concat(a.data.meta.uid, ':').concat(a.data.meta.kind))),
                    t()
                );
            };
            var aN = a(27294),
                aF = a(59758);
            let aL = (e, t) => {
                    let { context: a } = e.contextEntityPair;
                    if ((0, aN.p)(a)) {
                        var r;
                        let t = [aF.b.Search, aF.b.Other],
                            i = null != (r = a.data.overrideContextType) ? r : aF.b.Other;
                        ((e.playData.context = i), t.includes(i) && (e.playData.contextItem = null));
                    }
                    return t();
                },
                aq = (e, t) => {
                    let { entity: a } = e.contextEntityPair;
                    return ((0, ti.l)(a) && (e.playData.smartPreview = !0), t());
                },
                aV = (e, t) => {
                    var a, r;
                    let { dynamicData: i, playType: s } = e;
                    return (
                        (e.playData.seek = null != (a = i.seek) && a),
                        (e.playData.pause = null != (r = i.pause) && r),
                        (e.playData.startTimestamp = i.startTimestamp),
                        s !== A.START && (e.playData.maxPlayerStage = i.maxPlayerStage),
                        (e.playData.isRepeated = i.hookSource === P.AFTER_MEDIA_END_PLAYING && i.repeatMode === L.pM.ONE),
                        t()
                    );
                };
            !(function (e) {
                ((e.FINISH = 'finish'),
                    (e.SKIP = 'skip'),
                    (e.DISLIKE = 'dislike'),
                    (e.BACK_SKIP = 'back_skip'),
                    (e.OTHER_TRACK = 'other_track'),
                    (e.IN_PROGRESS = 'in_progress'));
            })(_ || (_ = {}));
            let aB = (e, t) => {
                let a,
                    { dynamicData: r, playType: i } = e;
                if (void 0 !== r.changeReason) return ((e.playData.changeReason = r.changeReason), t());
                if (!r.hookSource) return (i === A.PLAYING && (e.playData.changeReason = _.IN_PROGRESS), t());
                switch (r.hookSource) {
                    case P.AFTER_MEDIA_END_PLAYING:
                        a = _.FINISH;
                        break;
                    case P.AFTER_MEDIA_INTERRUPT:
                        a = _.IN_PROGRESS;
                        break;
                    case P.BEFORE_CONTEXT_SET:
                        a = _.OTHER_TRACK;
                        break;
                    case P.BEFORE_ENTITY_CHANGE:
                    case P.AFTER_CONTEXT_END:
                        a = (function (e, t) {
                            if (!e) return _.OTHER_TRACK;
                            switch (e) {
                                case L.So.AUTO_MOVE_FORWARD:
                                    return _.FINISH;
                                case L.So.ERROR_MOVE_FORWARD:
                                case L.So.DISLIKE_MOVE_FORWARD:
                                case L.So.MOVE_FORWARD:
                                    return t ? _.DISLIKE : _.SKIP;
                                case L.So.MOVE_BACKWARD:
                                    return _.BACK_SKIP;
                                default:
                                    return _.OTHER_TRACK;
                            }
                        })(r.entityChangeMethod, r.wasDislikedOnChange);
                }
                return ((e.playData.changeReason = a), t());
            };
            function aU(e) {
                let t = e.state.mediaPlayersStore.value[U.e.AUDIO];
                return !!t && !!(0, L.uo)(t) && t.isReadyForAudioEffect.value;
            }
            let aK = (e, t) => {
                    if ((0, at.S)(e.contextEntityPair.context)) return t();
                    let a = aU(e.playback),
                        r = e.contextEntityPair.getCrossParams(),
                        i = e.contextEntityPair.getFadeMode();
                    if (
                        ((e.playData.fadeMode = a && r ? i : L.OQ.NONE),
                        !(function (e) {
                            let t = e.contextEntityPair.getCrossParams(),
                                a = e5(e.contextEntityPair.context),
                                r = !!e.isCrossfadeEnabled && e.isCrossfadeEnabled.value,
                                i = a || (r && e.contextEntityPair.getFadeMode() !== L.OQ.NONE);
                            if (!t || !i) {
                                e.playData.expectedTrackLengthSeconds = ak(e.contextEntityPair.entity);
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
                aW = (e, t) => {
                    let { context: a } = e.contextEntityPair,
                        { livePlayableIndex: r, index: i } = e.playback.state.queueState,
                        s = i.value === r.value;
                    return ((0, at.S)(a) || ((0, e3.i)(a) ? (e.playData.isLivePlayableIndex = s) : (e.playData.isLivePlayableIndex = !1)), t());
                },
                aj = (e, t) => {
                    let { context: a, sourceContext: r } = e.contextEntityPair;
                    return ((0, e3.i)(a) && r && ((e.playData.context = r.data.type), (e.playData.contextItem = String(r.data.meta.id))), t());
                };
            class aG {
                buildPlayDataPipeline() {
                    let e = new aE().use(aA).use(aI).use(aT).use(ax).use(aD).use(aw).use(aO).use(aL).use(aq).use(aV).use(aB).use(aW);
                    return (this.toggles.enableSendFadeFieldsInPlays && e.use(aK), this.toggles.enableSendOriginalContextInVibePlays && e.use(aj), e);
                }
                createPlay(e) {
                    let t = new aS({ ...e, hooks: this.hooks, playback: this.playback, clock: this.clock, isCrossfadeEnabled: this.isCrossfadeEnabled });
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
                        playType: A.START,
                        totalPlayedSeconds: 0,
                        endPositionSeconds: 0,
                        dynamicData: t,
                        operation: 'send start entity play',
                    });
                }
                createProgressPlay(e, t, a, r) {
                    if (this.interruptedPlayIds.has(e.entity.playId)) return Promise.resolve(null);
                    let i = this.dynamicDataManager.getDynamicDataByPlayId(e.entity.playId);
                    return this.createPlay({ contextEntityPair: e, playType: A.PLAYING, totalPlayedSeconds: t, endPositionSeconds: a, dynamicData: i, operation: r });
                }
                createEndPlay(e, t, a) {
                    let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.dynamicDataManager.getDynamicDataByPlayId(e.entity.playId);
                    return this.createPlay({
                        contextEntityPair: e,
                        playType: A.END,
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
                        if (!(0, at.S)(e.context) && (i || s))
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
                            playType: A.PAUSE,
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
                    if ((this.lastEndedPlayIds.set(e.entity, t), this.toggles.enableRemoveDuplicatePlays && this.hasSentPlayId(e.entity.playId))) return Promise.resolve();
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
                    if (i.playId !== t || this.interruptedPlayIds.has(t) || this.lastEndedPlayIds.get(i) === t || (this.interruptedPlayIds.add(t), i.totalPlayedSeconds <= 0))
                        return;
                    let s = this.dynamicDataManager.getDynamicDataByPlayId(t),
                        n = await this.createEndPlay(r, i.totalPlayedSeconds, a, { ...s, hookSource: P.AFTER_MEDIA_INTERRUPT });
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
                                              e instanceof ah.GX && e.statusCode === ah.X1.BAD_REQUEST && this.deletePlaysData(t),
                                              null == (a = this.hooks) || a.afterError.promise(new aP('Error while sending plays', { cause: e })));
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
                                a instanceof ah.GX && a.statusCode === ah.X1.BAD_REQUEST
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
                        null == (r = this.hooks) || r.afterError.promise(new aP(t, { cause: e, data: { contextId: i, entityId: s } })));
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
                    let a = (0, ay.A)((0, av.A)(t, 'playId'), ab);
                    return (0, af.A)(a);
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
                    return (0, au.A)((0, ac.A)(e, 'id'), (0, ac.A)(t, 'id'));
                }
                storePlay(e) {
                    return this.storeAndReplace(e).catch((e) => {
                        this.handleSendingError(e, 'Error while storing play');
                    });
                }
                sendCurrentEntityEndPlay() {
                    let e = this.playback.state.queueState.currentEntity.value;
                    if (e && this.playback.state.currentContext.value) {
                        if ((0, e3.i)(this.playback.state.currentContext.value)) return this.sendEndEntityPlay(e);
                        this.sendEndEntityPlay(e);
                    }
                    return Promise.resolve();
                }
                constructor(e) {
                    ((0, F._)(this, 'store', void 0),
                        (0, F._)(this, 'gateway', void 0),
                        (0, F._)(this, 'dynamicDataManager', void 0),
                        (0, F._)(this, 'clock', void 0),
                        (0, F._)(this, 'toggles', void 0),
                        (0, F._)(this, 'hooks', void 0),
                        (0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'isCrossfadeEnabled', void 0),
                        (0, F._)(this, 'sentPlayIds', new Set()),
                        (0, F._)(this, 'interruptedPlayIds', new Set()),
                        (0, F._)(this, 'interruptedPlays', new Map()),
                        (0, F._)(this, 'pendingStorageOperations', new Map()),
                        (0, F._)(this, 'lastEndedPlayIds', new WeakMap()),
                        (0, F._)(this, 'sentPartialPlayReportIds', new Set()),
                        (0, F._)(this, 'sendingInProgressForPlayId', new Map()),
                        (0, F._)(this, 'nextPeriodicSendTotalPlayedSeconds', 0),
                        (0, F._)(this, 'isSendingPlays', void 0),
                        (0, F._)(this, 'periodicSendIntervalSeconds', void 0),
                        (0, F._)(this, 'playDataPipeline', void 0),
                        (this.store = e.store),
                        (this.gateway = e.gateway),
                        (this.dynamicDataManager = e.dynamicDataManager),
                        (this.clock = e.clock),
                        (this.toggles = e.toggles),
                        (this.hooks = e.hooks),
                        (this.playback = e.playback),
                        (this.isCrossfadeEnabled = e.isCrossfadeEnabled),
                        (this.periodicSendIntervalSeconds = e.periodicSendIntervalSeconds),
                        (this.isSendingPlays = new ei.cJ(!1)),
                        (this.playDataPipeline = this.buildPlayDataPipeline()));
                }
            }
            !(function (e) {
                ((e.PREPARE = 'prepare'), (e.PLAY = 'play'));
            })(k || (k = {}));
            class aY {
                getDynamicDataByPlayId(e) {
                    var t, a, r;
                    let i = this.dynamicDataByPlayId.get(e);
                    return {
                        seek: null != (t = null == i ? void 0 : i.seek) && t,
                        pause: null != (a = null == i ? void 0 : i.pause) && a,
                        maxPlayerStage: null != (r = null == i ? void 0 : i.maxPlayerStage) ? r : k.PREPARE,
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
                    (0, F._)(this, 'dynamicDataByPlayId', new Map());
                }
            }
            var az = a(61013);
            function aQ(e, t) {
                let a;
                if (!(0, e3.i)(null == e ? void 0 : e.context) || !e) return;
                let {
                        meta: { session: r, sessionTracks: i },
                        parentContext: s,
                    } = e.context.data,
                    n = null == r ? void 0 : r.radioSessionId;
                (ev(e.entity) || (0, eI.b)(e.entity)) && ((n = e.entity.data.radioSessionId), (a = e.entity.data.batchId));
                let o = null != a ? a : i ? i.batchId : null == r ? void 0 : r.batchId,
                    l = t.getDynamicDataByPlayId(e.entity.playId).contextItem,
                    d = r ? r.wave.seeds.join() || r.wave.stationId : void 0,
                    u = i ? i.pumpkin : null == r ? void 0 : r.pumpkin;
                t.updateDynamicData(e.entity.playId, { radioSessionId: n, radioBatchId: o, contextItem: null != l ? l : d, isFromPumpkin: u, isFromAutoflow: !!s });
            }
            class aH {
                attachSubscriptions() {
                    (this.attachPlayerStateEventSubscription(), this.attachProgressSubscriptions());
                }
                attachPlayerStateEventSubscription() {
                    this.playback.state.playerState.event.onChange(() => {
                        let { currentEntity: e } = this.playback.state.queueState;
                        if (!e.value) return;
                        let t = e.value.entity.playId;
                        switch (this.playback.state.playerState.event.value) {
                            case L.Iu.PLAYING:
                                this.handlePlayingEvent(e.value, t);
                                break;
                            case L.Iu.PAUSED:
                                this.handlePausedEvent(e.value, t);
                                break;
                            case L.Iu.SET_PROGRESS:
                                this.handleSetProgressEvent(e.value, t);
                        }
                    });
                }
                handlePlayingEvent(e, t) {
                    (aQ(e, this.dynamicDataManager), this.dynamicDataManager.updateDynamicData(t, { maxPlayerStage: k.PLAY }));
                }
                handlePausedEvent(e, t) {
                    let a = this.playback.state.playerState.progress.value;
                    (Math.abs(a.position - a.duration) > 0.2 && this.dynamicDataManager.updateDynamicData(t, { pause: !0 }),
                        a_(e.context) && this.service.sendPausePlayReport(e));
                }
                handleSetProgressEvent(e, t) {
                    (0, at.S)(e.context) || a_(e.context) || this.dynamicDataManager.updateDynamicData(t, { seek: !0 });
                }
                attachProgressSubscriptions() {
                    (this.toggles.enableHeartbeats && this.attachStorePlayOnProgress(),
                        (this.toggles.enablePartialPlayReporting || this.toggles.enablePeriodicSendPlays) && this.attachPartialPlayReporting());
                }
                attachStorePlayOnProgress() {
                    let e = (0, az.A)(
                        () => {
                            let e = this.playback.state.queueState.currentEntity.value;
                            !e ||
                                (0, at.S)(e.context) ||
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
                    let e = (0, az.A)(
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
                    ((0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'service', void 0),
                        (0, F._)(this, 'dynamicDataManager', void 0),
                        (0, F._)(this, 'toggles', void 0),
                        (0, F._)(this, 'storePlaysProgressIntervalMs', void 0),
                        (this.playback = e.playback),
                        (this.service = e.service),
                        (this.dynamicDataManager = e.dynamicDataManager),
                        (this.toggles = e.toggles),
                        (this.storePlaysProgressIntervalMs = e.storePlaysProgressIntervalMs));
                }
            }
            class aX extends tY {
                constructor(e, { code: t = 'E_GET_FILE_INFO_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'GetFileInfoMediaProviderException'), Object.setPrototypeOf(this, aX.prototype));
                }
            }
            class aZ {
                sendPlays(e) {
                    return this.playsResource.sendPlays({ clientNow: aR(), plays: e });
                }
                constructor(e) {
                    ((0, F._)(this, 'playsResource', void 0), (this.playsResource = e));
                }
            }
            class aJ {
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
            class a$ {
                apply(e) {
                    var t, a;
                    let { hooks: r, playback: i } = e,
                        s = this.params.store || new aJ(),
                        n = new aZ(new ad(this.params.httpClient, this.params.playsResourceConfig));
                    ((this.dynamicDataManager = new aY()),
                        (this.service = new aG({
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
                        (this.playerStateSubscriptions = new aH({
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
                        service: d,
                        dynamicDataManager: u,
                        toggles: c,
                        clock: h,
                    } = { playback: i, hooks: r, service: this.service, dynamicDataManager: this.dynamicDataManager, toggles: this.toggles, clock: () => new Date() };
                    (l.afterMediaInterrupt.tapPromise('PlaysPlugin', (e) => d.finalizeInterruptedPlay(e)),
                        l.beforeEntityPlayingProcessStart.tapPromise('PlaysPlugin', () => {
                            c.enableRemoveDuplicatePlays && d.clearSentPlayIds();
                            let { queueState: e } = o.state,
                                t = e.currentEntity.value;
                            if ((aQ(t, u), t)) {
                                let e = aU(o),
                                    a = t.entity.playId;
                                u.updateDynamicData(a, { startedWithCrossfade: e });
                            }
                            return (d.sendStartEntityPlay(t), d.clearPeriodicSendInterval(), Promise.resolve());
                        }),
                        l.beforeMediaStartPlaying.tapPromise('PlaysPlugin', () => {
                            let { currentEntity: e } = o.state.queueState;
                            if (e.value) {
                                let t = e.value.entity.playId;
                                (e.value.entity.isDisliked && u.markAsAlreadyDisliked(t),
                                    u.getDynamicDataByPlayId(t).startTimestamp || u.updateDynamicData(t, { startTimestamp: aR(h()) }));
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
                                i = t === L.pM.CONTEXT && 1 === e.length,
                                s = t === L.pM.ONE || i,
                                n = (null == a ? void 0 : a.entity.isDisliked) && r && !u.isAlreadyDisliked(r);
                            return (
                                s && a && r && !0 !== n && (u.updateDynamicData(r, { hookSource: P.AFTER_MEDIA_END_PLAYING, repeatMode: t }), d.sendEndEntityPlay(a)),
                                Promise.resolve()
                            );
                        }),
                        l.afterError.tapPromise('PlaysPlugin', (e) => {
                            if (e instanceof aX || e instanceof L.LI) {
                                let e = o.state.queueState.currentEntity.value;
                                d.sendEndEntityPlay(e);
                            }
                            return Promise.resolve();
                        }),
                        l.beforeContextSet.tapPromise('PlaysPlugin', () => {
                            let e = o.state.queueState.currentEntity.value;
                            return (e && u.updateDynamicData(e.entity.playId, { hookSource: P.BEFORE_CONTEXT_SET }), d.sendCurrentEntityEndPlay());
                        }),
                        l.afterContextEnd.tapPromise('PlaysPlugin', (e) => {
                            let t = o.state.queueState.currentEntity.value,
                                a = null == t ? void 0 : t.entity.playId;
                            return (
                                t &&
                                    a &&
                                    (u.updateDynamicData(a, {
                                        hookSource: P.AFTER_CONTEXT_END,
                                        entityChangeMethod: e,
                                        wasDislikedOnChange: t.entity.isDisliked && !u.isAlreadyDisliked(a),
                                    }),
                                    d.sendEndEntityPlay(t)),
                                Promise.resolve()
                            );
                        }),
                        l.afterSetupQueue.tap('PlaysPlugin', () => {
                            let { queueState: e } = o.state;
                            aQ(e.currentEntity.value, u);
                        }),
                        l.beforeEntityChange.tapPromise('PlaysPlugin', (e) => {
                            var t;
                            let { currentEntity: a } = o.state.queueState,
                                { method: r } = e,
                                i = null == (t = a.value) ? void 0 : t.entity.playId;
                            return a.value && i
                                ? (u.updateDynamicData(i, {
                                      hookSource: P.BEFORE_ENTITY_CHANGE,
                                      entityChangeMethod: r,
                                      wasDislikedOnChange: a.value.entity.isDisliked && !u.isAlreadyDisliked(i),
                                  }),
                                  d.sendCurrentEntityEndPlay())
                                : Promise.resolve();
                        }),
                        l.beforeDestroy.tap(
                            'PlaysPlugin',
                            () =>
                                new Promise((e) => {
                                    if (!d.isSendingPlaysValue()) return void e();
                                    let t = d.onSendingPlaysStateChange((a) => {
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
                    var t, a, r, i, s, n, o, l, d, u, c, h, v, y, p, m, f;
                    ((0, F._)(this, 'service', void 0),
                        (0, F._)(this, 'dynamicDataManager', void 0),
                        (0, F._)(this, 'playerStateSubscriptions', void 0),
                        (0, F._)(this, 'toggles', void 0),
                        (0, F._)(this, 'params', void 0),
                        (this.params = e),
                        (this.toggles = {
                            disableSendPlaysOnTrackStart: null != (u = null == (t = e.variables) ? void 0 : t.disableSendPlaysOnTrackStart) && u,
                            enableHeartbeats: !!(null == (a = e.variables) ? void 0 : a.enableHeartbeats),
                            limitOfSendingPlaysData: null != (c = null == (r = e.variables) ? void 0 : r.limitOfSendingPlaysData) ? c : 25,
                            shouldDeletePlaysObjectStore: null != (h = null == (i = e.variables) ? void 0 : i.shouldDeletePlaysObjectStore) && h,
                            enableRemoveDuplicatePlays: null != (v = null == (s = e.variables) ? void 0 : s.enableRemoveDuplicatePlays) && v,
                            enablePartialPlayReporting: null != (y = null == (n = e.variables) ? void 0 : n.enablePartialPlayReporting) && y,
                            enablePeriodicSendPlays: null != (p = null == (o = e.variables) ? void 0 : o.enablePeriodicSendPlays) && p,
                            enableSendFadeFieldsInPlays: null != (m = null == (l = e.variables) ? void 0 : l.enableSendFadeFieldsInPlays) && m,
                            enableSendOriginalContextInVibePlays: null != (f = null == (d = e.variables) ? void 0 : d.enableSendOriginalContextInVibePlays) && f,
                        }));
                }
            }
            var a0 = a(93609);
            let a1 = 'playsHeartBeats';
            class a3 extends Q.t {
                constructor(e, { code: t = 'E_PLAYS_IDB_STORE', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'PlaysStoreException'), Object.setPrototypeOf(this, a3.prototype));
                }
            }
            class a5 {
                deleteDatabase() {
                    return window.indexedDB
                        .databases()
                        .then((e) => (e.find((e) => this.idbName === e.name) ? new e6.h(this.idbName).deleteDB({ onBlocked: a0.A }) : Promise.resolve()))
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
                    return this.executeTransaction((t) => t.put(a1, e).then(() => t.count(a1)))
                        .then((e) => ('number' == typeof e && e > this.storedPlaysLimit ? this.deleteOverLimitPlays(this.storedPlaysLimit) : Promise.resolve()))
                        .catch((e) => {
                            throw this.generateError('Saving Play Error', e);
                        });
                }
                getStoredPlaysData(e) {
                    return this.executeTransaction((t) => t.getAll(a1, null, e), { defaultValue: [] }).catch((e) => {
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
                        .then(a0.A)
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
                    return new e6.h(this.idbName)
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
                                let t = e.createObjectStore(a1, { keyPath: 'id', autoIncrement: !0 });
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
                            let i = r.transaction([a1], a).objectStore(a1);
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
                    let r = '[IndexedDB]['.concat(this.idbName, '.').concat(a1, ']: ').concat(e),
                        i = String(t);
                    return (
                        (''.concat(t).includes('QuotaExceededError') || /connection.*lost/i.test(''.concat(t))) && this.closeConnection(),
                        new a3(r, { data: { originalError: i, storageEstimate: null != (a = this.storageEstimate) ? a : {} } })
                    );
                }
                constructor(e = 100) {
                    ((0, F._)(this, 'storedPlaysLimit', void 0),
                        (0, F._)(this, 'idb', void 0),
                        (0, F._)(this, 'errorLogger', void 0),
                        (0, F._)(this, 'idbIsAvailable', !1),
                        (0, F._)(this, 'idbName', void 0),
                        (0, F._)(this, 'storageEstimate', void 0),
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
            })(I || (I = {}));
            let a4 = [40, 50, 80, 100, 200, 300, 400],
                a2 = [I.PLAY, I.PAUSE, I.STOP, I.SEEK];
            class a8 {
                isSupported() {
                    return 'mediaSession' in window.navigator && 'MediaMetadata' in window;
                }
                handleMediaActionEvents(e, t) {
                    let { action: a } = e;
                    switch (a) {
                        case I.PLAY:
                            t.resume();
                            break;
                        case I.PAUSE:
                        case I.STOP:
                            t.pause();
                            break;
                        case I.NEXT:
                            t.moveForward();
                            break;
                        case I.PREV:
                            t.moveBackward();
                            break;
                        case I.SEEK: {
                            var r;
                            if (t0(null == (r = t.state.queueState.currentEntity.value) ? void 0 : r.entity)) return;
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
                            (a = a4.map((e) => {
                                let a = ''.concat(e, 'x').concat(e);
                                'Safari' === this.browserName && (a = ''.concat(2 * e, 'x').concat(2 * e));
                                let r = '';
                                return (
                                    'string' == typeof t && (r = t.startsWith('blob:') ? t : 'https://'.concat(t.replace('%%', a))), { sizes: a, src: r, type: 'image/jpg' }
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
                subscribeToCrossfadeEnd(e) {
                    var t;
                    let a = null == (t = e.state.mediaPlayersStore.value) ? void 0 : t[U.e.AUDIO];
                    a &&
                        (0, L.uo)(a) &&
                        a.isCrossing.onChange(
                            (t) => {
                                !1 === t && (this.updateCurrentEntityMetadata(e), this.updatePositionState(e));
                            },
                            { skipFirstChange: !0 },
                        );
                }
                updateMediaSessionPlaybackState(e) {
                    if (e === L.MT.PAUSED || e === L.MT.STOPPED || e === L.MT.ENDED || e === L.MT.IDLE) {
                        window.navigator.mediaSession.playbackState = 'paused';
                        return;
                    }
                    (e === L.MT.PLAYING || e === L.MT.BUFFERING || e === L.MT.LOADING_MEDIA_SOURCE) && (window.navigator.mediaSession.playbackState = 'playing');
                }
                updateCurrentEntityMetadata(e) {
                    var t;
                    let a = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta;
                    this.updateMetadata(a);
                }
                updatePositionState(e) {
                    var t, a, r;
                    if (t0(null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity)) return void navigator.mediaSession.setPositionState();
                    let i = null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity.data.meta,
                        s = e.state.playerState.progress.value,
                        n = 'number' == typeof (null == s ? void 0 : s.duration) && Number.isFinite(s.duration) ? s.duration : null,
                        o = i && 'durationMs' in i && 'number' == typeof i.durationMs && Number.isFinite(i.durationMs) ? i.durationMs / 1e3 : null,
                        l = null != (r = null != n ? n : o) ? r : 0,
                        d = 'number' == typeof (null == s ? void 0 : s.position) && Number.isFinite(s.position) ? s.position : 0;
                    l > 0 && navigator.mediaSession.setPositionState({ duration: l, position: Math.min(d, l) });
                }
                // for PulseSync: BEGIN update desktop media state throughout playback transitions
                handlePlayerEvents(e) {
                    let t, a;
                    // for PulseSync: BEGIN refresh Media Session metadata after crossfade ends
                    e.state.currentMediaPlayer?.onChange((currentPlayer) => {
                        currentPlayer?.isCrossing?.onChange?.((isCrossing) => {
                            if (!isCrossing) {
                                this.updateMetadata();
                                this.updateMetadata(e.state.queueState.currentEntity.value?.entity?.data?.meta);
                            }
                        });
                    });
                    // for PulseSync: END refresh Media Session metadata after crossfade ends
                    (e.state.queueState.currentEntity.onChange(() => {
                        (this.updateCurrentEntityMetadata(e), this.updatePositionState(e));
                    }),
                        e.state.playerState.status.onChange((e) => {
                            this.updateMediaSessionPlaybackState(e);
                        }),
                        this.subscribeToCrossfadeEnd(e),
                        e.state.playerState.event.onChange(() => {
                            e.state.playerState.event.value === L.Iu.UPDATING_PROGRESS &&
                                // for PulseSync: BEGIN defer Media Session metadata updates during crossfade
                                !e.state.currentMediaPlayer?.value?.isCrossing?.value &&
                                // for PulseSync: END defer Media Session metadata updates during crossfade
                                (this.updateCurrentEntityMetadata(e),
                                this.updatePositionState(e),
                                a2.forEach((t) => {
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
                                              window.navigator.mediaSession.setActionHandler(I.PREV, r ? (t) => this.handleMediaActionEvents(t, e) : null);
                                          })),
                                (a =
                                    null == (i = e.state.currentContext.value)
                                        ? void 0
                                        : i.availableActions.moveForward.onChange(() => {
                                              var t, a;
                                              let r = null != (a = null == (t = e.state.currentContext.value) ? void 0 : t.availableActions.moveForward.value) && a;
                                              window.navigator.mediaSession.setActionHandler(I.NEXT, r ? (t) => this.handleMediaActionEvents(t, e) : null);
                                          })));
                        }));
                }
                // for PulseSync: END update desktop media state throughout playback transitions

                apply(e) {
                    let { playback: t } = e;
                    this.isSupported() && this.handlePlayerEvents(t);
                }
                constructor({ browserName: e, browserVersion: t }) {
                    ((0, F._)(this, 'browserName', void 0), (0, F._)(this, 'browserVersion', void 0), (this.browserName = e), (this.browserVersion = t));
                }
            }
            class a6 {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    t.afterError.tapPromise('LoggerPlugin', (e) => {
                        let t,
                            r = a.state.queueState.currentEntity.value ? a.state.queueState.currentEntity.value.entity.mediaSourceData : null;
                        (t = e instanceof Q.t ? e : new Q.t('Error in Sonata player', { code: 'E_SONATA', cause: e })).name = '[Sonata] '.concat(t.name);
                        let i = t.cause ? (0, et.createObjectFromError)(t.cause) : void 0;
                        return (this.logger.error(t, { ...t.data, ...(r || {}), code: t.code, cause: i, stack: t.stack, message: t.message }), Promise.resolve());
                    });
                }
                constructor(e) {
                    (0, F._)(this, 'logger', void 0);
                    let { logger: t } = e;
                    this.logger = t;
                }
            }
            (C || (C = {})).QUALITY_CHANGE = 'QUALITY_CHANGE';
            class a9 {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    this.quality.onChange(() => {
                        t.state.playerState.status.value !== L.MT.IDLE &&
                            t.reloadEntity(C.QUALITY_CHANGE).catch((e) => {
                                a.afterError.promise(e);
                            });
                    });
                }
                constructor(e) {
                    ((0, F._)(this, 'quality', void 0), (this.quality = e));
                }
            }
            var a7 = a(28800);
            let re = (e) => 'object' == typeof e && e && 'rememberPosition' in e && 'boolean' == typeof e.rememberPosition;
            class rt {
                apply(e) {
                    let { hooks: t, playback: a } = e;
                    (t.beforeEntityChange.tapPromise('ContinuePlayingPlugin', () => {
                        let { position: e, duration: t } = this.getTimingsFromPlayback(a);
                        return new Promise((r) => {
                            (e !== t && this.checkBeforeProgressSync(a), r());
                        });
                    }),
                        a.state.playerState.status.onChange((e) => {
                            ((e === L.MT.PAUSED || e === L.MT.STOPPED) && (this.clearTimeout(), this.checkBeforeProgressSync(a)),
                                e === L.MT.PLAYING && this.shouldSendProgressSync(a) && this.setTimeout(a));
                        }),
                        a.state.playerState.event.onChange(() => {
                            if (a.state.playerState.event.value === L.Iu.SET_PROGRESS) {
                                let e = a.state.queueState.currentEntity.value,
                                    t = a.state.playerState.progress.value.position;
                                if (!e) return;
                                let { entity: r } = e;
                                re(r.data.meta) && r.data.meta.rememberPosition && (e.lastSeekPosition = t);
                            }
                        }),
                        a.state.queueState.currentEntity.onChange(() => {
                            let e = a.state.queueState.currentEntity.value;
                            if (!e) return;
                            let { entity: t } = e;
                            if (re(t.data.meta) && t.data.meta.rememberPosition && K(t.data.meta)) {
                                let { endPositionSec: a } = t.data.meta.streamProgress;
                                t.everFinished ? (e.positionSec = a) : (e.positionSec = void 0 !== e.lastSeekPosition ? e.lastSeekPosition : a);
                            }
                        }));
                }
                checkBeforeProgressSync(e) {
                    var t;
                    if ((this.clearTimeout(), !this.shouldSendProgressSync(e))) return;
                    let { position: a, duration: r } = this.getTimingsFromPlayback(e),
                        i = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta.id;
                    Number.isFinite(r) &&
                        Number.isFinite(a) &&
                        r &&
                        a &&
                        i &&
                        (this.sendProgressSync({ duration: r, position: a, trackId: i }), e.state.playerState.status.value === L.MT.PLAYING && this.setTimeout(e));
                }
                sendProgressSync(e) {
                    let t = new Date().toISOString(),
                        { duration: a, position: r, trackId: i } = e;
                    this.streamsResource.progressSync({
                        lastSyncTimestamp: t,
                        trackStreams: [{ trackId: i, positionSec: r, trackLengthSec: a, finished: r === a, timestamp: t }],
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
                    ((0, F._)(this, 'streamsResource', void 0), (0, F._)(this, 'variables', void 0), (0, F._)(this, 'timeoutId', 0));
                    let { httpClient: t, streamsResourceConfig: a, variables: r } = e;
                    ((this.streamsResource = new a7.c(t, a)), (this.variables = r));
                }
            }
            let ra = [401, 429],
                rr = new Set([ea.K.Generative]);
            class ri {
                apply(e) {
                    let { playback: t, hooks: a } = e;
                    (a.afterErrorProcessed.tapPromise('ErrorAutoSkipPlugin', (e) => {
                        var r;
                        if (!this.variables.enabled || this.isSkipping) return Promise.resolve();
                        let i = null == (r = t.state.queueState.currentEntity.value) ? void 0 : r.context.data.type;
                        return (i && rr.has(i)) ||
                            !(function (e) {
                                if (!(e instanceof aX)) return !1;
                                let t = tQ(e);
                                return void 0 !== t && t >= 400 && t < 500 && !ra.includes(t);
                            })(e) ||
                            this.consecutiveSkipCount >= this.consecutiveSkipLimit
                            ? Promise.resolve()
                            : ((this.consecutiveSkipCount += 1),
                              (this.isSkipping = !0),
                              t
                                  .moveForward(L.So.ERROR_MOVE_FORWARD)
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
                    ((0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'consecutiveSkipLimit', void 0),
                        (0, F._)(this, 'consecutiveSkipCount', 0),
                        (0, F._)(this, 'isSkipping', !1),
                        (this.variables = e),
                        (this.consecutiveSkipLimit = null != t ? t : 10));
                }
            }
            var rs = a(55482);
            function rn(e, t, a) {
                return (
                    !(e instanceof z) &&
                    !!e.isAvailable &&
                    (null === e.mediaSourceData ||
                        (!('downloadInfoSource' !== e.mediaSourceData.type || 'error' in e.mediaSourceData.data || aC(e)) &&
                            (!!(performance.now() - e.mediaSourceData.loadingTime > t) ||
                                (function (e) {
                                    switch (e) {
                                        case tU.e.LOSSLESS:
                                        case tU.e.HQ:
                                            return tK.e.HIGH_QUALITY;
                                        case tU.e.NQ:
                                            return tK.e.BALANCED;
                                        case tU.e.LQ:
                                    }
                                    return tK.e.EFFICIENT;
                                })(e.mediaSourceData.data.quality) !== a.quality.value)))
                );
            }
            class ro extends Q.t {
                constructor(e = 'Preload aborted', { code: t = 'E_MEDIA_SOURCE_PRELOAD_ABORTED', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'PreloadAbortedException'), Object.setPrototypeOf(this, ro.prototype));
                }
            }
            function rl(e) {
                if (e.aborted)
                    throw (function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'Preload aborted';
                        return new ro(e);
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
            class rd {
                // for PulseSync: BEGIN refresh adjacent preloads across queue, quality and playback changes
                apply(e) {
                    let { hooks: t, playback: a } = e,
                        r = (0, rs.A)(
                            () => {
                                this.abortActivePreloadRun();
                                this.releaseAllPreloadedSrc(a);
                                this.preload(a, t);
                            },
                            this.isGaplessEnabled() ? 100 : 1e3,
                            { trailing: !0 },
                        );
                    this.variables.isMediaSourcePreloadEnabled &&
                        (a.state.queueState.nextEntity.onChange(r),
                        this.mediaConfigController.quality.onChange(() => {
                            if (this.isGaplessEnabled()) a.state.currentMediaPlayer.value?.cancelPreparedPlayback?.();
                            (this.abortActivePreloadRun(), this.releaseAllPreloadedSrc(a, [], false), this.preload(a, t));
                        }),
                        t.beforeEntityChange.tapPromise('MediaSourcePreloadPlugin', ({ index } = {}) => {
                            this.abortActivePreloadRun();
                            if (this.isGaplessEnabled()) this.rememberPreloadedSrc(a.state.queueState.currentEntity.value?.entity.mediaSourceData);
                            const queue = a.state.queueState;
                            this.releaseAllPreloadedSrc(a, [queue.entityList.value[queue.order.value[index]]]);
                            return Promise.resolve();
                        }),
                        t.beforeEntityPlayingProcessStart.tapPromise(
                            'MediaSourcePreloadPlugin',
                            () => (this.abortActivePreloadRun(), this.releaseAllPreloadedSrc(a), Promise.resolve()),
                        ),
                        t.afterMediaStartPlaying.tap('MediaSourcePreloadPlugin', () => {
                            if (this.isGaplessEnabled()) r();
                        }));
                }
                // for PulseSync: END refresh adjacent preloads across queue, quality and playback changes
                // for PulseSync: BEGIN identify retained sources and resolve the previous queue entity
                isGaplessEnabled() {
                    return this.config.preserveAdjacentSources && pulseSyncCanRetainAudioPreloads();
                }
                getSourceKey(source) {
                    try {
                        const url = new URL(source.src);
                        return url.origin + url.pathname;
                    } catch {
                        return undefined;
                    }
                }
                rememberPreloadedSrc(source) {
                    const key = this.getSourceKey(source);
                    if (!key) return;
                    const snapshot = { src: source.src };
                    if (!this.preloadedSrcArray.some((entry) => this.getSourceKey(entry) === key)) this.preloadedSrcArray.push(snapshot);
                }
                getPreviousEntity(playback) {
                    const queue = playback.state.queueState;
                    let index = queue.index.value - 1;
                    if (index < 0 && queue.repeat.value === L.pM.CONTEXT) index = queue.order.value.length - 1;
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
                    return e instanceof ro || ('object' == typeof e && null !== e && 'name' in e && 'AbortError' === e.name);
                }
                reportPrefetchError(e, t, a, r, i) {
                    t.aborted || this.isPreloadCancellation(r) || e.afterError.promise(new L.LI(i, { code: L.QC.PRE_FETCH, cause: r }));
                }
                // for PulseSync: BEGIN preload adjacent sources and clean up cancelled preload runs
                preloadSources(e, t, a, r) {
                    return 0 === a.length
                        ? Promise.resolve()
                        : (rl(r),
                          Promise.allSettled(
                              a.slice(0, this.config.entitiesToPreloadSourceCount + (this.isGaplessEnabled() ? 1 : 0)).map(
                                  (a) => (
                                      rl(r),
                                      e
                                          .preloadSrc({ entity: a.entity, bufferGoal: this.config.bufferGoal, positionSec: a.positionSec })
                                          .then(() => {
                                              if (this.isGaplessEnabled()) {
                                                  this.rememberPreloadedSrc(a.entity.mediaSourceData);
                                                  if (r.aborted) this.releaseAllPreloadedSrc(e);
                                              }
                                              (rl(r), !this.isGaplessEnabled() && this.preloadedSrcArray.push(structuredClone(a.entity.mediaSourceData)));
                                          })
                                          .catch((e) => {
                                              this.reportPrefetchError(t, r, a.entity, e, 'Preload source error');
                                          })
                                  ),
                              ),
                          ).then(() => Promise.resolve()));
                }
                // for PulseSync: END preload adjacent sources and clean up cancelled preload runs
                preload(e, t) {
                    let a = this.startPreloadRun(),
                        r = this.getPreloadStrmContext(e);
                    if (!r) return void this.abortActivePreloadRun();
                    let { contextEntiyPairsToPreload: i, entitiesToPreloadStrmUrl: s } = r;
                    (s.length > 0 ? this.mediaProvider.getMediaSourceBatch({ entities: s }) : Promise.resolve())
                        .then(() => (rl(a), this.preloadSources(e, t, i, a)))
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
                                  entitiesToPreloadStrmUrl: rn(previous.entity, this.config.strmUrlsTtlMs, this.mediaConfigController) ? [previous.entity] : [],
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
                            return t.filter((e) => rn(e.entity, a, r));
                        })({ contextEntityPairs: i, mediaSourceTtlMs: this.config.strmUrlsTtlMs, mediaConfigController: this.mediaConfigController }).map((e) => e.entity);
                    // for PulseSync: BEGIN include the previous track in adjacent source preloads
                    if (this.isGaplessEnabled() && !e.state.currentMediaPlayer.value?.isCrossfadeActive?.()) {
                        const previous = this.getPreviousEntity(e);
                        if (previous && previous.entity !== e.state.queueState.currentEntity.value?.entity && !i.some((pair) => pair.entity === previous.entity)) {
                            i.push(previous);
                            if (rn(previous.entity, this.config.strmUrlsTtlMs, this.mediaConfigController)) s.push(previous.entity);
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
                    if (this.isGaplessEnabled()) {
                        const queue = e.state.queueState;
                        const retained = keepAdjacent ? [queue.currentEntity.value, queue.nextEntity.value, this.getPreviousEntity(e), ...incoming] : [];
                        const sources = retained.map((pair) => pair?.entity.mediaSourceData).filter(Boolean);
                        const currentSource = e.state.currentMediaPlayer.value?.currentAudioElement.value?.src;
                        if (currentSource) sources.push({ src: currentSource });
                        const keys = new Set(sources.map((source) => this.getSourceKey(source)).filter(Boolean));
                        this.preloadedSrcArray = this.preloadedSrcArray.filter((source) => {
                            if (keys.has(this.getSourceKey(source))) return true;
                            e.releaseSrc(source).catch((error) => console.warn('[PulseSync] Failed to release an unused audio preload:', error));
                            return false;
                        });
                        return;
                    }
                    for (; this.preloadedSrcArray.length;) {
                        let t = this.preloadedSrcArray.shift();
                        t && e.releaseSrc(t);
                    }
                }
                // for PulseSync: END retain current, adjacent and incoming sources during preload cleanup
                constructor({ mediaProvider: e, config: t, mediaConfigController: a, variables: r }) {
                    var i;
                    ((0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'mediaProvider', void 0),
                        (0, F._)(this, 'config', void 0),
                        (0, F._)(this, 'mediaConfigController', void 0),
                        (0, F._)(this, 'preloadedSrcArray', []),
                        (0, F._)(this, 'activePreloadAbortController', null),
                        (this.variables = { isMediaSourcePreloadEnabled: null != (i = null == r ? void 0 : r.isMediaSourcePreloadEnabled) && i }),
                        (this.mediaProvider = e),
                        (this.mediaConfigController = a),
                        (this.config = t));
                }
            }
            class ru {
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
                        ((0, F._)(this, 'onTrailerPaused', void 0),
                        (0, F._)(this, 'onTrailerPlaying', void 0),
                        (0, F._)(this, 'trailerPlayback', void 0),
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
            var rc = a(54020);
            (R || (R = {})).START = 'start';
            class rh {
                apply(e) {
                    let { playback: t } = e;
                    this.channel &&
                        ((this.channel.onmessage = (e) => {
                            let { type: a, id: r } = e.data;
                            t.state.playerState.status.value === L.MT.PLAYING && a === R.START && r !== this.activeStreamId && t.pause();
                        }),
                        t.state.playerState.status.onChange((e) => {
                            if (e === L.MT.PLAYING) {
                                var t;
                                null == (t = this.channel) || t.postMessage({ type: R.START, id: this.activeStreamId });
                            }
                        }));
                }
                constructor() {
                    ((0, F._)(this, 'channel', void 0),
                        (0, F._)(this, 'activeStreamId', void 0),
                        (this.activeStreamId = (0, rc.A)()),
                        (this.channel = new BroadcastChannel('ya_music_playback')));
                }
            }
            class rv {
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
                    (0, F._)(this, 'callbacks', []);
                }
            }
            let ry = {
                ynisonToPlayback: (e) => {
                    switch (e) {
                        case w.Ye.ONE:
                            return L.pM.ONE;
                        case w.Ye.ALL:
                            return L.pM.CONTEXT;
                        default:
                            return L.pM.NONE;
                    }
                },
            };
            class rp extends Q.t {
                constructor(e, { code: t = 'E_YNISON', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'YnisonException'), Object.setPrototypeOf(this, rp.prototype));
                }
            }
            let rm = (e, t) => new rp('[YnisonException] '.concat(e), { cause: (0, et.createObjectFromError)(t) }),
                rf = (e, t) => {
                    var a;
                    let r = null == (a = e.player_state) ? void 0 : a.player_queue,
                        i = (null == r ? void 0 : r.current_playable_index) || 0,
                        s = ((null == r ? void 0 : r.playable_list) || [])[i],
                        n = null == r ? void 0 : r.entity_type;
                    return !s || t.includes(n) ? { index: 0 } : { entityId: s.playable_id, index: i };
                },
                rg = (e) => {
                    let { playableList: t, radioSessionId: a, getEntityData: r, restoredParams: { currentPlayableIndex: i } = {} } = e,
                        s = t
                            .filter((e) => {
                                let { playable_type: t, playable_id: a } = e;
                                return t === w.si.TRACK && a;
                            })
                            .map((e, t) => r({ playable: e, wasPlayed: 'number' == typeof i && i >= t, radioSessionId: a })),
                        n = 'number' == typeof i && s[i];
                    return (n && (n.isRestored = !0), s);
                };
            function rb(e) {
                let { playable: t, wasPlayed: a } = e;
                return { type: L.z4.Unloaded, meta: { id: t.playable_id, albumId: t.album_id_optional }, wasPlayed: a };
            }
            function rE(e) {
                var t, a;
                let { playable: r, radioSessionId: i } = e;
                return {
                    type: V.R.VibeTrack,
                    meta: { id: r.playable_id, albumId: r.album_id_optional },
                    loadEntityMeta: !0,
                    wasPlayed: !0,
                    batchId: null != (a = null == (t = r.track_info) ? void 0 : t.batch_id_optional) ? a : void 0,
                    radioSessionId: i,
                };
            }
            let rS = (e) => !isNaN(Number(e)) && Number(e) > 0,
                rP = (e) => {
                    var t, a;
                    let r = null == (t = e.player_state) ? void 0 : t.player_queue,
                        i = (null == r ? void 0 : r.playable_list) || [];
                    return r.from_optional || (null == (a = i[0]) ? void 0 : a.from) || 'embedded-radio';
                },
                rA = (e) => {
                    var t, a, r, i;
                    let s = null == (t = e.player_state) ? void 0 : t.player_queue,
                        n = (null == s ? void 0 : s.playable_list) || [],
                        o = null == (i = n[null == (r = e.player_state) || null == (a = r.player_queue) ? void 0 : a.current_playable_index]) ? void 0 : i.playable_id;
                    return o && n.length ? { type: ea.K.Various, from: rP(e), meta: { id: o } } : null;
                },
                r_ = (e) => {
                    var t, a, r, i, s;
                    let n = null != (s = null == (a = e.player_state) || null == (t = a.player_queue) ? void 0 : t.current_playable_index) ? s : 0;
                    return ((null == (i = e.player_state) || null == (r = i.player_queue) ? void 0 : r.playable_list) || []).slice(0, n + 1);
                };
            function rk(e, t, a) {
                return !(function (e, t, a) {
                    let r = e.length - 1;
                    return t !== r && a <= r;
                })(e, t, a)
                    ? e
                    : e.slice(0, -1);
            }
            let rI = (e) => (e.album_id_optional ? ''.concat(e.playable_id, ':').concat(e.album_id_optional) : e.playable_id),
                rC = function (e) {
                    var t, a, r, i, s, n, o, l;
                    let d = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                        u = null == (t = e.player_state) ? void 0 : t.player_queue,
                        c = u.version.timestamp_ms,
                        h = null == u ? void 0 : u.entity_id,
                        v =
                            null == (s = u.queue) || null == (i = s.wave_queue) || null == (r = i.entity_options) || null == (a = r.wave_entity_optional)
                                ? void 0
                                : a.session_id,
                        y = null != (l = null == (o = e.player_state.player_queue.queue) || null == (n = o.wave_queue) ? void 0 : n.live_playable_index) ? l : 0,
                        p = e.player_state.player_queue.current_playable_index,
                        m = u.playable_list,
                        f = [];
                    return ((f = d ? eL(rk(m, p, y).map(rI), p, y) : r_(e).map(rI).slice(-100)), 'string' == typeof h || v)
                        ? {
                              type: ea.K.Vibe,
                              from: rP(e),
                              seeds: [],
                              includeTracksInResponse: !0,
                              cloneSessionId: v,
                              meta: { id: h },
                              queue: f,
                              interactive: !1,
                              timeOfLastInteractionWithVibe: c,
                          }
                        : rA(e);
                },
                rR = 'user:onyourwave',
                rT = (e, t, a) => {
                    var r;
                    let i = null == (r = e.player_state) ? void 0 : r.player_queue,
                        s = null == i ? void 0 : i.entity_type;
                    if (!s) return null;
                    if (t.includes(s)) return { type: ea.K.Vibe, from: rP(e), seeds: [rR], includeTracksInResponse: !0, meta: { id: rR } };
                    switch (s) {
                        case w.lv.ALBUM:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id;
                                return rS(r) ? { type: ea.K.Album, from: rP(e), meta: { id: r } } : rA(e);
                            })(e);
                        case w.lv.ARTIST:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id;
                                return rS(r) ? { type: ea.K.Artist, from: rP(e), meta: { id: r } } : rA(e);
                            })(e);
                        case w.lv.PLAYLIST:
                            return ((e) => {
                                var t;
                                let a = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    r = null == a ? void 0 : a.entity_id,
                                    i = rP(e),
                                    [s, n] = String(r).split(':');
                                if (rS(s) && rS(n)) {
                                    let e = { uid: Number(s) };
                                    return { type: ea.K.Playlist, from: i, meta: { id: r, kind: Number(n), owner: e } };
                                }
                                return rA(e);
                            })(e);
                        case w.lv.RADIO:
                            return rC(e, a.sendCorrectRotorQueueParam);
                        case w.lv.GENERATIVE:
                            return ((e) => {
                                var t, a;
                                let r = null == (t = e.player_state) ? void 0 : t.player_queue,
                                    [i, s] = (null == r || null == (a = r.entity_id) ? void 0 : a.split(' ')) || [];
                                return i ? { type: ea.K.Generative, from: rP(e), meta: { id: i, stream: s ? { id: i, url: s } : void 0 } } : null;
                            })(e);
                        case w.lv.VARIOUS:
                            return rA(e);
                        default:
                            return null;
                    }
                };
            function rx(e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                switch (e.state.playerState.status.value) {
                    case L.MT.PLAYING:
                        return !1;
                    case L.MT.PAUSED:
                    case L.MT.STOPPED:
                    case L.MT.IDLE:
                        return !0;
                    default:
                        return t;
                }
            }
            let rD = (e, t) => ({ ...e, filterParams: t.queueState.filterParams.value }),
                rw = (e, t) => {
                    if (!e) return null;
                    let a = { ...e };
                    return (a.type === ea.K.Vibe && (a.allowExplicit = t.queueState.filterParams.value.allowExplicit), a);
                };
            function rM(e) {
                let { playableList: t, trackSourcesMap: a, from: r, livePlayableIndex: i, currentPlayableIndex: s, radioSessionId: n, getEntityData: o } = e,
                    l = t
                        .filter((e) => {
                            let { playable_type: t, playable_id: a } = e;
                            return t === w.si.TRACK && a;
                        })
                        .map((e, t) => o({ playable: e, trackSourcesMap: a, from: r, wasPlayed: t <= i, radioSessionId: n })),
                    d = l[s];
                return (d && (d.isRestored = !0), l);
            }
            var rO = a(20584);
            function rN(e, t) {
                var a, r;
                if (!e || e.wave_source) return;
                let i = e.phonoteka_source;
                if (!i) return;
                let s = null != (a = i.entity_context) ? a : rO.h.BASED_ON_ENTITY_BY_DEFAULT;
                return i.playlist_id
                    ? {
                          type: ea.K.Playlist,
                          sourceContextType: s,
                          from: t,
                          meta: { id: i.playlist_id.id },
                          filter: null != (r = i.playlist_id.filter_optional) ? r : void 0,
                      }
                    : i.album_id
                      ? { type: ea.K.Album, sourceContextType: s, from: t, meta: { id: Number(i.album_id.id) } }
                      : i.artist_id
                        ? { type: ea.K.Artist, sourceContextType: s, from: t, meta: { id: Number(i.artist_id.id) } }
                        : { type: ea.K.Various, sourceContextType: s, from: t, meta: { id: '' } };
            }
            function rF(e) {
                var t, a, r;
                let { playable: i, trackSourcesMap: s, from: n, wasPlayed: o, radioSessionId: l } = e,
                    d = null == (t = i.track_info) ? void 0 : t.track_source_key,
                    u = rN(void 0 !== d ? s.get(d) : void 0, n);
                return {
                    type: V.R.VibeTrack,
                    meta: { id: i.playable_id, albumId: i.album_id_optional },
                    loadEntityMeta: !0,
                    wasPlayed: o,
                    batchId: null != (r = null == (a = i.track_info) ? void 0 : a.batch_id_optional) ? r : void 0,
                    sourceContextData: u,
                    radioSessionId: l,
                };
            }
            function rL(e) {
                var t;
                let { playable: a, trackSourcesMap: r, from: i, wasPlayed: s } = e,
                    n = null == (t = a.track_info) ? void 0 : t.track_source_key,
                    o = rN(void 0 !== n ? r.get(n) : void 0, i);
                return { type: L.z4.Unloaded, meta: { id: a.playable_id, albumId: a.album_id_optional }, wasPlayed: s, sourceContextData: o };
            }
            // for PulseSync: BEGIN initialize remote-device connection event subscribers
            window.onRemoteDeviceConnected ??= [];
            window.onRemoteDeviceDisconnected ??= [];
            // for PulseSync: END initialize remote-device connection event subscribers
            class rq {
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
                    // for PulseSync: BEGIN track remote Ynison device connection state for mod controls and indicators
                    const remoteControlEnabled = window.ENABLE_YNISON_REMOTE_CONTROL;
                    const localDeviceId = window.ynison?.connector?.config?.device?.device_id;
                    const sourceDeviceId = e.state.player_state?.status?.version?.device_id;
                    const currentStatus = this.playback.state.playerState.status.value;
                    const deviceMatches = !!localDeviceId && e.state.active_device_id_optional === localDeviceId;
                    const selfState = !!localDeviceId && sourceDeviceId === localDeviceId;
                    const idleStatuses = [L.MT.ENDED, L.MT.IDLE, L.MT.STOPPED, L.MT.MEDIA_ELEMENT_ERROR];
                    const canReportRemote = remoteControlEnabled
                        ? this.variables.shouldApplyState && ((!selfState && deviceMatches) || idleStatuses.includes(currentStatus))
                        : this.variables.shouldApplyState && [...idleStatuses, L.MT.PAUSED].includes(currentStatus);
                    if (canReportRemote) {
                        if (remoteControlEnabled && sourceDeviceId && !selfState) {
                            const remoteDevice = e.state.devices?.find((device) => device.info?.device_id === sourceDeviceId);
                            window.isRemoteDeviceConnected = true;
                            window.remoteDevice = remoteDevice;
                            window.onRemoteDeviceConnected.forEach((listener) => listener(remoteDevice));
                            window.remoteDeviceConnected = true;
                        }
                    } else if (remoteControlEnabled && localDeviceId && !deviceMatches) {
                        window.isRemoteDeviceConnected = false;
                        window.remoteDevice = null;
                        window.onRemoteDeviceDisconnected.forEach((listener) => listener());
                        window.remoteDeviceConnected = false;
                    }
                    // for PulseSync: END track remote Ynison device connection state for mod controls and indicators
                    var t;
                    // for PulseSync: BEGIN expose completion while preserving serialized native Ynison updates
                    if (this.variables.shouldApplyState) {
                        const applying = this.variables.stopOnActivityLoss
                            ? (this.pendingStateApplication = this.pendingStateApplication
                                  .then(async () => {
                                      var t;
                                      !this.destroyed &&
                                          this.variables.shouldApplyState &&
                                          (this.shouldRestoreMusicAsVibe(e.state) && (null == (t = e.options) ? void 0 : t.isStateForRestore)
                                              ? await this.setDefaultVibeContext(e.state)
                                              : await this.applyYnisonDiff(e));
                                  })
                                  .catch((e) => {
                                      this.playback.hooks.afterError.promise(rm('ApplyYnisonStateError', e));
                                  }))
                            : this.shouldRestoreMusicAsVibe(e.state) && (null == (t = e.options) ? void 0 : t.isStateForRestore)
                              ? this.setDefaultVibeContext(e.state)
                              : this.applyYnisonDiff(e);
                        this.pendingStateApply = Promise.allSettled([this.pendingStateApply, applying]).then(() => {});
                        return applying;
                    }
                    // for PulseSync: END expose completion while preserving serialized native Ynison updates
                }
                shouldRestoreMusicAsVibe(e) {
                    var t, a, r, i;
                    let s = this.variables.restoreMusicAsVibe,
                        n = null == s ? void 0 : s.stateAgeThresholdMin;
                    if (!(null == s ? void 0 : s.enabled) || 'number' != typeof n || !Number.isFinite(n) || n <= 0) return !1;
                    let o = e.player_state.player_queue,
                        l = null == (t = o.queue) ? void 0 : t.wave_queue;
                    if (!l) return !1;
                    let d = null == (a = l.entity_options) ? void 0 : a.track_sources,
                        u = o.playable_list[o.current_playable_index],
                        c = null == u || null == (r = u.track_info) ? void 0 : r.track_source_key,
                        h =
                            null == d
                                ? void 0
                                : d.find((e) => {
                                      let { key: t } = e;
                                      return t === c;
                                  }),
                        v = null == h ? void 0 : h.phonoteka_source,
                        y = null == v ? void 0 : v.album_id,
                        p = null == v ? void 0 : v.playlist_id,
                        m = null == v ? void 0 : v.artist_id;
                    if (!y && !p && !m) return !1;
                    let f = null == y ? void 0 : y.album_type;
                    if (f === w.XF.PODCAST || f === w.XF.AUDIOBOOK || f === w.XF.FAIRY_TALE) return !1;
                    let g = Number(null == (i = o.version) ? void 0 : i.timestamp_ms);
                    return Date.now() - g >= 6e4 * n;
                }
                async setDefaultVibeContext(e) {
                    let t,
                        a = ++this.diagnosticOperationId,
                        r = this.getQueueDiagnosticSnapshot(e);
                    try {
                        let i = 'user:onyourwave',
                            s = this.factory.createContext({ data: { type: ea.K.Vibe, meta: { id: i }, seeds: [i], from: rP(e), includeTracksInResponse: !0 } });
                        ((t = s.data),
                            r && this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: 'applying', mode: 'defaultVibe', snapshot: r }),
                            await this.playback.stop(),
                            await this.playback.setContext({ context: s, loadContextMeta: !0 }),
                            this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: 'applied' }));
                    } catch (e) {
                        (t && this.emitQueueDiagnosticEvent(t, { operationId: a, timestamp: Date.now(), phase: e instanceof L.WT ? 'superseded' : 'failed' }),
                            e instanceof L.WT || (await this.playback.hooks.afterError.promise(rm('PlaybackSetContextError', e))));
                    }
                }
                async applyYnisonDiff(e) {
                    var t, a, r, i, s, n;
                    let o = new rv(),
                        l = (function (e) {
                            if (!e.player_state || !e.player_state.player_queue) return !1;
                            let t = e.player_state.player_queue;
                            return 'playable_list' in t || 'entity_id' in t;
                        })(e.diff),
                        d =
                            !!(n = e.diff).player_state &&
                            !!n.player_state.player_queue &&
                            'number' == typeof n.player_state.player_queue.current_playable_index &&
                            !n.player_state.player_queue.playable_list &&
                            !n.player_state.player_queue.entity_id,
                        u = !1;
                    if (
                        (this.variables.stopOnActivityLoss &&
                            this.deviceId &&
                            e.prevState.active_device_id_optional === this.deviceId &&
                            e.state.active_device_id_optional !== this.deviceId &&
                            ((this.pendingPlaybackStart = void 0), await this.playback.interrupt()),
                        l
                            ? o.push(() =>
                                  this.changeContext(e.state).then((e) => {
                                      u = e;
                                  }),
                              )
                            : d && o.push(() => this.changeEntityInCurrentContext(e.state)),
                        null == (a = e.diff.player_state) || null == (t = a.player_queue) ? void 0 : t.shuffle_optional)
                    ) {
                        let t = e.diff.player_state.player_queue.shuffle_optional;
                        o.push(() => this.changeShuffle(t));
                    }
                    if (null == (i = e.diff.player_state) || null == (r = i.player_queue) ? void 0 : r.options) {
                        let t = e.diff.player_state.player_queue.options;
                        if (e.state.player_state.player_queue.entity_type === w.lv.RADIO) {
                            let e = t.repeat_mode === w.Ye.ALL,
                                a = t.repeat_mode === w.Ye.ONE && !0 !== this.variables.useWaveQueue;
                            (e || a) && (t = { ...t, repeat_mode: w.Ye.NONE });
                        }
                        o.push(() => this.changeOptions(t));
                    }
                    let c = l || (this.variables.stopOnActivityLoss && d) ? e.state.player_state.status : null == (s = e.diff.player_state) ? void 0 : s.status;
                    // for PulseSync: BEGIN scope precise seeks to local listening commands
                    return (c && o.push(() => (l && !u ? Promise.resolve() : this.changeStatus(c, e.options?.pulseSyncListening === true))), o.exec());
                    // for PulseSync: END scope precise seeks to local listening commands
                }
                changeOptions(e) {
                    let t = ry.ynisonToPlayback(e.repeat_mode);
                    return (this.playback.setRepeatMode(t), Promise.resolve());
                }
                changeShuffle(e) {
                    let t = !!(Array.isArray(e.playable_indices) && e.playable_indices.length);
                    return (this.playback.setShuffle(t), Promise.resolve());
                }
                // for PulseSync: BEGIN scope precise seeks to local listening commands
                changeStatus(e, listening = false) {
                    let t = new rv(),
                        a = Number(e.playback_speed),
                        r = Number(e.progress_ms) / 1e3;
                    if (
                        (Number.isNaN(a) || t.push(() => this.playback.setSpeed(a).then(() => Promise.resolve())),
                        Number.isNaN(r) ||
                            t.push(() => {
                                let e = this.playback.state.playerState.status.value,
                                    t = e === L.MT.PLAYING,
                                    a = Math.abs(this.playback.state.playerState.progress.value.position - r);
                                if ((t && a > (listening ? 0.2 : w.O5)) || e === L.MT.IDLE) return this.playback.setProgress(r).then(() => Promise.resolve());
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
                    if (e) return rx(this.playback, !0) ? Promise.resolve() : this.playback.togglePause();
                    let t = this.playback.state.queueState.currentEntity.value,
                        a = this.pendingPlaybackStart;
                    if (a && a.contextEntityPair === t) return this.variables.stopOnActivityLoss ? Promise.resolve() : a.promise;
                    if (!rx(this.playback, !1)) return Promise.resolve();
                    let r = {
                        contextEntityPair: t,
                        promise: this.playback
                            .togglePause()
                            .catch((e) => this.playback.hooks.afterError.promise(rm('PlaybackStartError', e)))
                            .finally(() => {
                                this.pendingPlaybackStart === r && (this.pendingPlaybackStart = void 0);
                            }),
                    };
                    return ((this.pendingPlaybackStart = r), this.variables.stopOnActivityLoss) ? Promise.resolve() : r.promise;
                }
                // for PulseSync: END scope precise seeks to local listening commands
                changeContext(e) {
                    var t, a, r;
                    let i = ++this.diagnosticOperationId,
                        s = this.getQueueDiagnosticSnapshot(e),
                        n =
                            this.variables.useWaveQueue &&
                            (null == (r = e.player_state) || null == (a = r.player_queue) || null == (t = a.queue) ? void 0 : t.wave_queue) !== void 0,
                        o = n ? this.getContextParamsWithWaveQueue(e) : this.getContextParams(e);
                    // for PulseSync: BEGIN load listening queues without inherited shuffle or overlapping audio
                    const listening =
                        e.player_state.player_queue.from_optional === 'pulsesync-listening' &&
                        window.pulseSyncListeningRole === 'listener' &&
                        performance.now() < window.__pulseSyncListeningLockUntil;
                    if (listening && o) o.queueParams = { ...o.queueParams, shuffle: false };
                    // for PulseSync: END load listening queues without inherited shuffle or overlapping audio
                    return o
                        ? (s &&
                              this.emitQueueDiagnosticEvent(o.context.data, {
                                  operationId: i,
                                  timestamp: Date.now(),
                                  phase: 'applying',
                                  mode: n ? 'waveQueue' : 'legacy',
                                  snapshot: s,
                              }),
                          // for PulseSync: BEGIN stop the old listening stream before replacing its context
                          (listening ? this.playback.stop().then(() => this.playback.setContext(o)) : this.playback.setContext(o))
                              // for PulseSync: END stop the old listening stream before replacing its context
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
                                  // for PulseSync: BEGIN preserve the newly loaded listening stream
                                  return listening ? this.changeOptions(e.player_state.player_queue.options) : this.playback.stop();
                                  // for PulseSync: END preserve the newly loaded listening stream
                              })
                              .then(() => (this.emitQueueDiagnosticEvent(o.context.data, { operationId: i, timestamp: Date.now(), phase: 'applied' }), !0))
                              .catch(
                                  (e) => (
                                      this.emitQueueDiagnosticEvent(o.context.data, {
                                          operationId: i,
                                          timestamp: Date.now(),
                                          phase: e instanceof L.WT ? 'superseded' : 'failed',
                                      }),
                                      e instanceof L.WT || this.playback.hooks.afterError.promise(rm('PlaybackSetContextError', e)),
                                      !1
                                  ),
                              ))
                        : Promise.resolve(!1);
                }
                changeEntityInCurrentContext(e) {
                    let t = e.player_state.player_queue.current_playable_index;
                    if (this.variables.stopOnActivityLoss) return this.playback.setEntityByIndex(t, !0).then(() => this.playback.stop({ triggerAfterMediaEndPlaying: !1 }));
                    let a = !1 !== e.player_state.status.paused;
                    return this.playback.setEntityByIndex(t, a);
                }
                getInitialProgress(e) {
                    return { duration: Number(e.player_state.status.duration_ms) / 1e3, position: Number(e.player_state.status.progress_ms) / 1e3, loaded: 0 };
                }
                getContextParamsWithWaveQueue(e) {
                    try {
                        var t, a, r, i, s, n, o, l, d, u, c;
                        let h = rw(rT(e, this.fallbackTypesQueueToVibe, this.variables), this.playback.state);
                        if (!h) return null;
                        let v = this.factory.createContext({ data: h }),
                            y = this.getInitialProgress(e),
                            p = null == (t = e.player_state) ? void 0 : t.player_queue,
                            m = null == p || null == (a = p.queue) ? void 0 : a.wave_queue,
                            f = null == m || null == (r = m.entity_options) ? void 0 : r.track_sources,
                            g = null != (i = null == m ? void 0 : m.live_playable_index) ? i : 0,
                            b = null != (s = null == p ? void 0 : p.from_optional) ? s : '',
                            E = null != (n = null == p ? void 0 : p.current_playable_index) ? n : 0,
                            S = rD(rf(e, this.fallbackTypesQueueToVibe), this.playback.state),
                            P = null != (o = null == p ? void 0 : p.playable_list) ? o : [];
                        if ((0, at.S)(v)) return { context: v, loadContextMeta: !0, progress: y };
                        let A = (function (e) {
                            let t = new Map();
                            if (!e) return t;
                            for (let a of e) t.set(a.key, a);
                            return t;
                        })(f);
                        if ((0, e3.i)(v)) {
                            let e = rk(P, E, g),
                                t =
                                    null == (c = p.queue) || null == (u = c.wave_queue) || null == (d = u.entity_options) || null == (l = d.wave_entity_optional)
                                        ? void 0
                                        : l.session_id,
                                a = rM({
                                    playableList: e,
                                    trackSourcesMap: A,
                                    from: b,
                                    livePlayableIndex: g,
                                    currentPlayableIndex: E,
                                    radioSessionId: t,
                                    getEntityData: rF,
                                });
                            return { context: v, entitiesData: a.length ? a : void 0, loadContextMeta: !0, queueParams: S, progress: y };
                        }
                        let _ = rM({ playableList: P, trackSourcesMap: A, from: b, livePlayableIndex: g, currentPlayableIndex: E, getEntityData: rL });
                        if ((0, aN.p)(v)) return { context: v, entitiesData: _, loadContextMeta: !1, queueParams: S, progress: y };
                        return { context: v, entitiesData: _, loadContextMeta: !0, queueParams: S, progress: y };
                    } catch (e) {
                        return (this.playback.hooks.afterError.promise(rm('GetContextParamsWithWaveQueueError', e)), null);
                    }
                }
                getContextParams(e) {
                    try {
                        var t, a, r, i, s, n, o;
                        let l = rw(rT(e, this.fallbackTypesQueueToVibe, this.variables), this.playback.state);
                        if (!l) return null;
                        let d = this.factory.createContext({ data: l }),
                            u = this.getInitialProgress(e),
                            c = null == (a = e.player_state) || null == (t = a.player_queue) ? void 0 : t.playable_list,
                            h = rD(rf(e, this.fallbackTypesQueueToVibe), this.playback.state);
                        if ((0, e3.i)(d)) {
                            let t = null == (r = e.player_state) ? void 0 : r.player_queue,
                                a =
                                    null == (o = t.queue) || null == (n = o.wave_queue) || null == (s = n.entity_options) || null == (i = s.wave_entity_optional)
                                        ? void 0
                                        : i.session_id,
                                l = rg({ playableList: r_(e), getEntityData: rE, radioSessionId: a, restoredParams: { currentPlayableIndex: t.current_playable_index } });
                            return { context: d, entitiesData: l.length ? l : void 0, loadContextMeta: !0, queueParams: h, progress: u };
                        }
                        let v = rg({ playableList: c, getEntityData: rb, restoredParams: { currentPlayableIndex: e.player_state.player_queue.current_playable_index } });
                        if ((0, aN.p)(d)) return { context: d, entitiesData: v, loadContextMeta: !1, queueParams: h, progress: u };
                        if ((0, at.S)(d)) return { context: d, loadContextMeta: !0, progress: u };
                        return { context: d, entitiesData: v, loadContextMeta: !0, queueParams: h, progress: u };
                    } catch (e) {
                        return (this.playback.hooks.afterError.promise(rm('GetContextParamsError', e)), null);
                    }
                }
                destroy() {
                    ((this.destroyed = !0), this.unlisteners.forEach((e) => e()));
                }
                constructor({ deviceId: e, factory: t, playback: a, ynisonStateController: r, variables: i, fallbackTypesQueueToVibe: s, onQueueDiagnosticEvent: n }) {
                    ((0, F._)(this, 'deviceId', void 0),
                        (0, F._)(this, 'pendingStateApplication', Promise.resolve()),
                        (0, F._)(this, 'pendingPlaybackStart', void 0),
                        (0, F._)(this, 'destroyed', !1),
                        (0, F._)(this, 'onQueueDiagnosticEvent', void 0),
                        (0, F._)(this, 'diagnosticOperationId', 0),
                        (0, F._)(this, 'factory', void 0),
                        (0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'unlisteners', void 0),
                        (0, F._)(this, 'fallbackTypesQueueToVibe', void 0),
                        (this.deviceId = e),
                        (this.factory = t),
                        (this.onQueueDiagnosticEvent = n),
                        (this.playback = a),
                        (this.variables = i),
                        (this.unlisteners = []),
                        (this.fallbackTypesQueueToVibe = null != s ? s : []));
                    let o = r.on(w.p$.UPDATED, this.onYnisonStateUpdated.bind(this), 'YnisonPlugin');
                    this.unlisteners.push(o);
                    // for PulseSync: BEGIN expose completion of native Ynison playback updates
                    const whenPlaybackSettled = async () => {
                        let pending;
                        do {
                            pending = this.pendingStateApply;
                            await pending;
                            await this.pendingPlaybackStart?.promise;
                        } while (pending !== this.pendingStateApply || this.pendingPlaybackStart?.promise);
                    };
                    r.whenPlaybackSettled = whenPlaybackSettled;
                    this.unlisteners.push(() => {
                        if (r.whenPlaybackSettled === whenPlaybackSettled) delete r.whenPlaybackSettled;
                    });
                    // for PulseSync: END expose completion of native Ynison playback updates
                    let l = r.fullState;
                    this.onYnisonStateUpdated({ prevState: l.prevState, state: l.state, diff: l.state });
                }
            }
            let rV = (e) => e.hidden,
                rB = (e) => {
                    var t, a, r, i, s, n, o;
                    switch (null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.type) {
                        case V.R.Music:
                        case V.R.VibeTrack:
                            return (null == (a = e.state.currentContext.value) ? void 0 : a.data.meta.id)
                                ? String(null == (r = e.state.currentContext.value) ? void 0 : r.data.meta.id)
                                : '';
                        case V.R.Generative:
                            return (null == (i = e.state.currentContext.value) ? void 0 : i.data.meta.id)
                                ? String(null == (s = e.state.currentContext.value) ? void 0 : s.data.meta.id)
                                : '';
                        default:
                            return (null == (n = e.state.currentContext.value) ? void 0 : n.data.meta.id)
                                ? String(null == (o = e.state.currentContext.value) ? void 0 : o.data.meta.id)
                                : '';
                    }
                },
                rU = (e) => {
                    switch (e) {
                        case ea.K.Album:
                            return w.lv.ALBUM;
                        case ea.K.Playlist:
                            return w.lv.PLAYLIST;
                        case ea.K.Artist:
                            return w.lv.ARTIST;
                        case ea.K.Vibe:
                            return w.lv.RADIO;
                        case ea.K.Various:
                            return w.lv.VARIOUS;
                        case ea.K.Generative:
                            return w.lv.GENERATIVE;
                        default:
                            return w.lv.VARIOUS;
                    }
                },
                rK = (e) => {
                    var t, a, r;
                    return ((e) => 'object' == typeof e && e && 'durationMs' in e && 'number' == typeof e.durationMs)(
                        null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.entity.data.meta,
                    ) && null != (r = null == (a = e.state.queueState.currentEntity.value) ? void 0 : a.entity.data.meta.durationMs)
                        ? r
                        : 0;
                },
                rW = (e, t, a) => ''.concat(e, ':').concat(t, ':').concat(a);
            var rj = a(49602);
            function rG(e) {
                var t, a, r, i, s, n, o;
                if (!e) return;
                let l = { entityContext: null != (t = e.data.sourceContextType) ? t : rO.h.BASED_ON_ENTITY_BY_DEFAULT };
                if ((0, aM.K)(e)) {
                    let { uid: t, kind: n, id: o } = null != (a = e.data.meta) ? a : {},
                        d = void 0 !== o ? String(o) : void 0,
                        [u, c] = null != (r = null == d ? void 0 : d.split(':')) ? r : [];
                    return (
                        u && c
                            ? ((l.playlistId = d), (l.filterOptional = null != (i = e.data.filter) ? i : null))
                            : void 0 !== t && void 0 !== n && ((l.playlistId = ''.concat(t, ':').concat(n)), (l.filterOptional = null != (s = e.data.filter) ? s : null)),
                        l
                    );
                }
                if ((0, e4.F)(e)) {
                    let { id: t } = null != (n = e.data.meta) ? n : {};
                    return (void 0 !== t && (l.albumId = String(t)), l);
                }
                if ((0, rj.T)(e)) {
                    let { id: t } = null != (o = e.data.meta) ? o : {};
                    void 0 !== t && (l.artistId = String(t));
                }
                return l;
            }
            function rY(e, t, a) {
                return t && 0 !== t.length
                    ? a
                        ? (function (e, t) {
                              let a = rG(e);
                              if (!a) {
                                  var r;
                                  return null != (r = t.waveSourceKey) ? r : 0;
                              }
                              let { entityContext: i, playlistId: s, albumId: n, artistId: o } = a;
                              if (s) {
                                  let e = rW(i, 'playlist', s),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (n) {
                                  let e = rW(i, 'album', n),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              if (o) {
                                  let e = rW(i, 'artist', o),
                                      a = t.exactMatchMap.get(e);
                                  if (void 0 !== a) return a;
                              }
                              let l = t.contextOnlyMap.get(i);
                              return null != l ? l : 0;
                          })(e, a)
                        : (function (e, t) {
                              var a, r;
                              let i = rG(e);
                              if (!i) {
                                  let e = t.find((e) => void 0 !== e.wave_source);
                                  return null != (a = null == e ? void 0 : e.key) ? a : 0;
                              }
                              let { entityContext: s, playlistId: n, albumId: o, artistId: l } = i,
                                  d = t.find((e) => {
                                      var t, a, r;
                                      return (
                                          !!e.phonoteka_source &&
                                          e.phonoteka_source.entity_context === s &&
                                          ((!!n && (null == (t = e.phonoteka_source.playlist_id) ? void 0 : t.id) === n) ||
                                              (!!o && (null == (a = e.phonoteka_source.album_id) ? void 0 : a.id) === o) ||
                                              (!!l && (null == (r = e.phonoteka_source.artist_id) ? void 0 : r.id) === l))
                                      );
                                  });
                              if (d) return d.key;
                              let u = t.find(
                                  (e) =>
                                      !!e.phonoteka_source &&
                                      e.phonoteka_source.entity_context === s &&
                                      (!n || !e.phonoteka_source.playlist_id) &&
                                      (!o || !e.phonoteka_source.album_id) &&
                                      (!l || !e.phonoteka_source.artist_id),
                              );
                              return null != (r = null == u ? void 0 : u.key) ? r : 0;
                          })(e, t)
                    : 0;
            }
            function rz(e) {
                let { playableList: t, rangeStart: a, livePlayableIndex: r, isVibeQueue: i } = e;
                return i ? Math.max(0, Math.min(r - a, t.length)) : t.length;
            }
            let rQ = [rO.h.BASED_ON_ENTITY_BY_DEFAULT, rO.h.ARTIST_MY_COLLECTION, rO.h.ARTIST_FAMILIAR_FROM_WAVE];
            function rH(e) {
                return { wave_source: { source_type: e } };
            }
            function rX(e) {
                return { phonoteka_source: e };
            }
            // for PulseSync: BEGIN project Ynison playback status independently of the queue
            function getYnisonPlaybackStatus(playback, fallbackPaused, deviceId, localSnapshot = false) {
                const { playerState, queueState } = playback.state;
                const duration = rK(playback);
                const paused = rx(playback, fallbackPaused);
                // for PulseSync: BEGIN preserve precise position in local Ynison snapshots
                const pendingPosition = queueState.currentEntity.value?.positionSec;
                const position = localSnapshot && paused && Number.isFinite(pendingPosition) ? pendingPosition : playerState.progress.value.position;
                const progress = localSnapshot ? Math.round(1000 * position) : 1000 * Math.floor(position);
                // for PulseSync: END preserve precise position in local Ynison snapshots
                return {
                    duration_ms: duration,
                    progress_ms: localSnapshot
                        ? (duration > 0 ? Math.min(duration, Math.max(0, progress)) : 0)
                        : (queueState.currentEntity.value?.context.data.type !== ea.K.Generative && progress < duration ? progress : 0),
                    paused,
                    playback_speed: playerState.speed.value,
                    version: (0, w.fD)(deviceId),
                };
            }
            // for PulseSync: END project Ynison playback status independently of the queue
            class rZ {
                subscribeOnPlayerEvents() {
                    let e = this.playback.state.playerState.status.onChange((e) => {
                            switch (e) {
                                case L.MT.PLAYING:
                                case L.MT.PAUSED:
                                    this.updateYnisonState();
                            }
                        }),
                        t = this.playback.state.playerState.event.onChange((e) => {
                            switch (e) {
                                case L.Iu.SET_PROGRESS:
                                    this.ynisonStateController.currentState.player_state.status.progress_ms / 1e3 !==
                                        this.playback.state.playerState.progress.value.position && this.updateYnisonState();
                                    break;
                                case L.Iu.SET_SPEED:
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
                // for PulseSync: BEGIN project complete local playback snapshots independently of network state
                updateYnisonState(e) {
                    const update = () => {
                        if (!this.playback.state.queueState.currentEntity.value) return;
                        let t = (function (e) {
                            var t, a, r, i, s, n, o, l;
                            let { playback: u, ynisonStateController: d, deviceId: c, variables: h } = e,
                                {
                                    devices: v,
                                    active_device_id_optional: y,
                                    player_state: { player_queue_inject_optional: p, status: m },
                                } = d.currentState,
                                f = h.useWaveQueue && !(0, at.S)(u.state.currentContext.value),
                                { filteredEntityList: g, firstNotPlayedVibeEntity: b } = (function (e, t) {
                                    let a = e.state.queueState.index.value,
                                        r = e.state.queueState.entityList.value,
                                        i = null,
                                        s = null;
                                    return (
                                        t.enableSendLimitedEntityListToYnison && !t.localSnapshot && (r = r.filter((e) => !rV(e.entity))),
                                        (0, e3.i)(e.state.currentContext.value) &&
                                            t.enableSendLimitedEntityListToYnison &&
                                            !t.localSnapshot &&
                                            ({ vibeHistory: r, firstNotPlayedVibeEntity: i, firstNotPlayedVibeEntityIndex: s } = eq(r, a)),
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
                                            o = rG(t),
                                            l = (0, e3.i)(t),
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
                                                if (!e) return { uniqueKey: 'wave_source', payload: rH(w.Fz.UNRECOGNIZED) };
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
                                                                    payload: rX({ entity_context: a, playlist_id: { id: r, filter_optional: o } }),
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
                                                                payload: rX({
                                                                    entity_context: a,
                                                                    album_id: {
                                                                        id: i,
                                                                        album_type: ((e) => {
                                                                            switch (e) {
                                                                                case tZ._.SINGLE:
                                                                                    return w.XF.SINGLE;
                                                                                case tZ._.COMPILATION:
                                                                                    return w.XF.COMPILATION;
                                                                                case tZ._.PODCAST:
                                                                                    return w.XF.PODCAST;
                                                                                case tZ._.FAIRY_TALE:
                                                                                    return w.XF.FAIRY_TALE;
                                                                                case tZ._.AUDIOBOOK:
                                                                                    return w.XF.AUDIOBOOK;
                                                                                case tZ._.VIDEO_SINGLE:
                                                                                    return w.XF.VIDEO_SINGLE;
                                                                                case tZ._.VIDEO_ALBUM:
                                                                                    return w.XF.VIDEO_ALBUM;
                                                                                case tZ._.RADIO:
                                                                                    return w.XF.RADIO;
                                                                                case tZ._.ASMR:
                                                                                    return w.XF.ASMR;
                                                                                case tZ._.NOISE:
                                                                                    return w.XF.NOISE;
                                                                                case tZ._.ALBUM:
                                                                                case tZ._.UNKNOWN:
                                                                                default:
                                                                                    return w.XF.UNKNOWN;
                                                                            }
                                                                        })(t),
                                                                    },
                                                                }),
                                                            };
                                                        }
                                                        return s
                                                            ? { uniqueKey: 'artist_'.concat(a, '_').concat(s), payload: rX({ entity_context: a, artist_id: { id: s } }) }
                                                            : null;
                                                    })(e, a);
                                                    if (t) return t;
                                                }
                                                return rQ.includes(r) && t
                                                    ? { uniqueKey: 'wave_source', payload: rH(w.Fz.ONLINE_BY_DEFAULT) }
                                                    : { uniqueKey: 'context_'.concat(r), payload: rX({ entity_context: r }) };
                                            })(o, l, null == h ? void 0 : h.type);
                                        r.has(v) || (r.add(v), i.push({ key: i.length, ...y }));
                                    }
                                    return i;
                                })(u, g),
                                S = (function (e) {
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
                                                        let i = rW(e, 'playlist', r.id);
                                                        t.exactMatchMap.has(i) || t.exactMatchMap.set(i, a.key);
                                                    } else if (i) {
                                                        let r = rW(e, 'album', i.id);
                                                        t.exactMatchMap.has(r) || t.exactMatchMap.set(r, a.key);
                                                    } else if (s) {
                                                        let r = rW(e, 'artist', s.id);
                                                        t.exactMatchMap.has(r) || t.exactMatchMap.set(r, a.key);
                                                    } else t.contextOnlyMap.has(e) || t.contextOnlyMap.set(e, a.key);
                                                }
                                            }
                                            return t;
                                        })(r);
                                    return t.map((e) =>
                                        ((e) => {
                                            var t, a, r, i, s, n, o, l, d, u, c, h, v;
                                            let { entityPair: y, from: p = '', trackSources: m, trackSourceIndex: f, useWaveQueue: g = !1 } = e,
                                                { entity: b, sourceContext: E } = y;
                                            switch (b.data.type) {
                                                case V.R.Music:
                                                    return {
                                                        album_id_optional:
                                                            'number' == typeof (null == (a = b.data.meta.albums) || null == (t = a[0]) ? void 0 : t.id)
                                                                ? String(null == (r = b.data.meta.albums) ? void 0 : r[0].id)
                                                                : null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: w.si.TRACK,
                                                        title: null != (i = b.data.meta.title) ? i : '',
                                                        cover_url_optional: null != (s = b.data.meta.coverUri) ? s : null,
                                                        ...(g && {
                                                            track_info: { batch_id_optional: null != (n = b.data.batchId) ? n : null, track_source_key: rY(E, m, f) },
                                                        }),
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                case V.R.Generative:
                                                    return {
                                                        album_id_optional: null,
                                                        from: p,
                                                        playable_id: '',
                                                        playable_type: w.si.INFINITE,
                                                        title: null != (o = b.data.meta.title) ? o : '',
                                                        cover_url_optional: null,
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                case V.R.VibeTrack:
                                                    return {
                                                        album_id_optional:
                                                            'number' == typeof (null == (d = b.data.meta.albums) || null == (l = d[0]) ? void 0 : l.id)
                                                                ? String(null == (u = b.data.meta.albums) ? void 0 : u[0].id)
                                                                : null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: w.si.TRACK,
                                                        title: null != (c = b.data.meta.title) ? c : '',
                                                        cover_url_optional: null != (h = b.data.meta.coverUri) ? h : null,
                                                        track_info: { batch_id_optional: null != (v = b.data.batchId) ? v : null, track_source_key: rY(E, m, f) },
                                                        navigation_id_optional: null,
                                                        playback_action_id_optional: null,
                                                    };
                                                default:
                                                    return {
                                                        album_id_optional: null,
                                                        from: p,
                                                        playable_id: String(b.data.meta.id),
                                                        playable_type: w.si.TRACK,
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
                                    playableIndices: _,
                                    currentPlayableIndex: A,
                                    playableList: P,
                                    livePlayableIndex: k,
                                } = (function (e) {
                                    let { playableList: t, currentPlayableIndex: a, playback: r, newIndexOrderMap: i, variables: s } = e,
                                        n = r.state.queueState.order.value,
                                        o = (0, e3.i)(r.state.currentContext.value),
                                        { livePlayableIndex: l } = r.state.queueState;
                                    if (
                                        (s.enableSendLimitedEntityListToYnison && !s.localSnapshot && (n = n.filter((e) => i.has(e)).map((e) => i.get(e))),
                                        s.localSnapshot || t.length <= 200)
                                    )
                                        return {
                                            playableList: t,
                                            currentPlayableIndex: a,
                                            playableIndices: n,
                                            livePlayableIndex: rz({ playableList: t, rangeStart: 0, livePlayableIndex: l.value, isVibeQueue: o }),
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
                                        livePlayableIndex: rz({ playableList: c, rangeStart: d, livePlayableIndex: l.value, isVibeQueue: o }),
                                        playableIndices: n,
                                    };
                                })({
                                    playableList: S,
                                    currentPlayableIndex: (function (e, t, localSnapshot) {
                                        let {
                                                order: { value: a },
                                                index: { value: r },
                                                entityList: { value: i },
                                            } = e.state.queueState,
                                            s = a[r];
                                        if ('number' != typeof s) return -1;
                                        if (localSnapshot) return s;
                                        let n = i[s];
                                        return t.findIndex((e) => {
                                            let { entity: t } = e;
                                            return t.data.meta.id === (null == n ? void 0 : n.entity.data.meta.id);
                                        });
                                    })(u, g, h.localSnapshot),
                                    newIndexOrderMap: (function (e, t) {
                                        let a = new Map(),
                                            r = 0;
                                        for (let i = 0; i < e.length; i++) {
                                            let s = e[i];
                                            s && !t(s.entity) && (a.set(i, r), r++);
                                        }
                                        return a;
                                    })(u.state.queueState.entityList.value, rV),
                                    playback: u,
                                    variables: h,
                                }),
                                I = (function (e) {
                                    let { playback: t, playableList: a, firstNotPlayedVibeEntity: r } = e;
                                    if (!(0, e3.i)(t.state.currentContext.value) || !r) return [];
                                    let i = a.findLast((e) => String(r.entity.data.meta.id) === e.playable_id);
                                    return i ? [i] : [];
                                })({ playback: u, playableList: P, firstNotPlayedVibeEntity: b }),
                                x = getYnisonPlaybackStatus(u, m.paused, c, h.localSnapshot),
                                T = ((e) => {
                                    var t, a;
                                    let r = null == (t = e.state.queueState.currentEntity.value) ? void 0 : t.context;
                                    return (0, e3.i)(r) && (null == (a = r.data.meta.session) ? void 0 : a.radioSessionId)
                                        ? { session_id: r.data.meta.session.radioSessionId, seeds: r.data.seeds }
                                        : null;
                                })(u);
                            return {
                                active_device_id_optional: y,
                                devices: v,
                                player_state: {
                                    player_queue_inject_optional: p,
                                    status: h.useYnisonStatus ? m : x,
                                    player_queue: {
                                        entity_id: rB(u),
                                        entity_type: rU(null == (a = u.state.currentContext.value) ? void 0 : a.data.type),
                                        current_playable_index: A,
                                        playable_list: P,
                                        shuffle_optional: u.state.queueState.shuffle.value ? { playable_indices: _ } : null,
                                        options: {
                                            repeat_mode: ((e) => {
                                                switch (e) {
                                                    case L.pM.NONE:
                                                        return w.Ye.NONE;
                                                    case L.pM.ONE:
                                                        return w.Ye.ONE;
                                                    case L.pM.CONTEXT:
                                                        return w.Ye.ALL;
                                                    default:
                                                        return w.Ye.NONE;
                                                }
                                            })(u.state.queueState.repeat.value),
                                        },
                                        entity_context: w.az.BASED_ON_ENTITY_BY_DEFAULT,
                                        from_optional: null != (i = null == (r = u.state.currentContext.value) ? void 0 : r.from) ? i : null,
                                        initial_entity_optional: (0, at.S)(null == (s = u.state.queueState.currentEntity.value) ? void 0 : s.context)
                                            ? { entity_id: rB(u), entity_type: rU(null == (n = u.state.currentContext.value) ? void 0 : n.data.type) }
                                            : null,
                                        adding_options_optional:
                                            (0, e3.i)(null == (o = u.state.queueState.currentEntity.value) ? void 0 : o.context) &&
                                            (null == (l = u.state.queueState.currentEntity.value) ? void 0 : l.context.data.meta.session)
                                                ? { radio_options: { session_id: u.state.queueState.currentEntity.value.context.data.meta.session.radioSessionId } }
                                                : null,
                                        queue: f
                                            ? {
                                                  wave_queue: {
                                                      recommended_playable_list: I,
                                                      live_playable_index: k,
                                                      entity_options: { track_sources: E, wave_entity_optional: T },
                                                      navigation_id_optional: null,
                                                      playback_action_id_optional: null,
                                                  },
                                              }
                                            : null,
                                        version: (0, w.fD)(c),
                                    },
                                },
                            };
                        })({
                            playback: this.playback,
                            ynisonStateController: this.ynisonStateController,
                            deviceId: this.deviceConfig.info.device_id,
                            variables: { ...this.variables, ...e },
                        });
                        if (e?.localSnapshot) return t;
                        this.ynisonStateController.updateState({ newState: t, skipVersionCompare: !0, trigger: 'YnisonPlugin' });
                        // for PulseSync: BEGIN notify listening runtime after native playback changes
                        window.dispatchEvent(new Event('pulsesync:local-playback-change'));
                        // for PulseSync: END notify listening runtime after native playback changes
                    };
                    if (e?.localSnapshot) return update();
                    setTimeout(update, 0);
                }
                // for PulseSync: END project complete local playback snapshots independently of network state

                // for PulseSync: BEGIN detach the local playback snapshot callback
                destroy() {
                    var e;
                    null == (e = this.unsubscribeFromPlayerEvents) || e.call(this);
                    if (this.ynisonStateController.getLocalPlaybackSnapshot === this.getLocalPlaybackSnapshot) delete this.ynisonStateController.getLocalPlaybackSnapshot;
                }
                // for PulseSync: END detach the local playback snapshot callback

                // for PulseSync: BEGIN register the local playback snapshot provider
                constructor({ playback: e, ynisonStateController: t, deviceConfig: a, variables: r }) {
                    ((0, F._)(this, 'unsubscribeFromPlayerEvents', void 0),
                        (0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'ynisonStateController', void 0),
                        (0, F._)(this, 'deviceConfig', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (this.playback = e),
                        (this.ynisonStateController = t),
                        (this.deviceConfig = a),
                        (this.variables = r),
                        (this.getLocalPlaybackSnapshot = () => {
                            const { currentContext, playerState, queueState } = this.playback.state;
                            const current = queueState.currentEntity.value;
                            const context = current?.context;
                            const remote = this.ynisonStateController.state.player_state;
                            // for PulseSync: BEGIN identify private local tracks before sharing playback
                            const isLocalTrack = (entry) => ['UGC', 'OWN_REPLACED_TO_UGC'].includes(entry?.entity.data.meta.trackSource);
                            const readLocalTrackIds = () => queueState.entityList.value.filter(isLocalTrack).map((entry) => String(entry.entity.data.meta.id));
                            // for PulseSync: END identify private local tracks before sharing playback
                            const snapshot = {
                                canRestore: this.variables.shouldApplyState,
                                // for PulseSync: BEGIN expose actual native status in local Ynison snapshots
                                playbackStatus: playerState.status.value,
                                // for PulseSync: END expose actual native status in local Ynison snapshots
                                volume: playerState.exponentVolume.value,
                                // for PulseSync: BEGIN identify current private local track
                                localTrackId: isLocalTrack(current) ? String(current.entity.data.meta.id) : null,
                                // for PulseSync: END identify current private local track
                            };
                            if (!current) return snapshot;
                            const readPlayerState = () => this.updateYnisonState({ localSnapshot: true, useWaveQueue: true, useYnisonStatus: false })?.player_state;
                            return {
                                ...snapshot,
                                queueInputs: [
                                    queueState.localQueueRevision,
                                    queueState.entityList.value,
                                    queueState.entityList.value.length,
                                    queueState.order.value,
                                    queueState.order.value.length,
                                    queueState.index.value,
                                    queueState.livePlayableIndex.value,
                                    queueState.repeat.value,
                                    queueState.shuffle.value,
                                    current,
                                    current.entity?.data?.meta?.id,
                                    currentContext.value,
                                    currentContext.value?.from,
                                    rB(this.playback),
                                    context?.data?.meta?.session?.radioSessionId,
                                    context?.data?.seeds,
                                    remote.player_queue_inject_optional,
                                ],
                                status: getYnisonPlaybackStatus(this.playback, remote.status.paused, this.deviceConfig.info.device_id, true),
                                // for PulseSync: BEGIN identify private queue tracks lazily
                                get localTrackIds() {
                                    return readLocalTrackIds();
                                },
                                // for PulseSync: END identify private queue tracks lazily
                                get playerState() {
                                    return readPlayerState();
                                },
                            };
                        }),
                        (this.ynisonStateController.getLocalPlaybackSnapshot = this.getLocalPlaybackSnapshot),
                        this.subscribeOnPlayerEvents(),
                        this.updateYnisonState());
                }
                // for PulseSync: END register the local playback snapshot provider

            }
            class rJ {
                apply(e) {
                    let { playback: t, hooks: a } = e,
                        r = new rq({
                            deviceId: this.deviceConfig.info.device_id,
                            playback: t,
                            onQueueDiagnosticEvent: this.onQueueDiagnosticEvent,
                            factory: this.factory,
                            ynisonStateController: this.ynisonStateController,
                            variables: this.variables,
                            fallbackTypesQueueToVibe: this.fallbackTypesQueueToVibe,
                        }),
                        i = new rZ({ playback: t, ynisonStateController: this.ynisonStateController, deviceConfig: this.deviceConfig, variables: this.variables });
                    (a.beforeEntityChange.tapPromise('YnisonPlugin', () => {
                        let {
                            currentEntity: { value: e },
                        } = t.state.queueState;
                        return (e && (e.positionSec = void 0), Promise.resolve());
                    }),
                        a.beforeDestroy.tapPromise('YnisonPlugin', () => (r.destroy(), i.destroy(), Promise.resolve())));
                }
                constructor({ factory: e, deviceConfig: t, ynisonStateController: a, variables: r, fallbackTypesQueueToVibe: i, onQueueDiagnosticEvent: s }) {
                    ((0, F._)(this, 'onQueueDiagnosticEvent', void 0),
                        (0, F._)(this, 'factory', void 0),
                        (0, F._)(this, 'deviceConfig', void 0),
                        (0, F._)(this, 'ynisonStateController', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'fallbackTypesQueueToVibe', void 0),
                        (this.factory = e),
                        (this.onQueueDiagnosticEvent = s),
                        (this.deviceConfig = t),
                        (this.ynisonStateController = a),
                        (this.variables = r),
                        (this.fallbackTypesQueueToVibe = null != i ? i : []));
                }
            }
            class r$ {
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
                                    volume: (0, w.F4)(this.playback.state.playerState.exponentVolume.value, this.deviceConfig.volumeGranularity),
                                    version: (0, w.fD)(this.deviceConfig.info.device_id),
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
                    ((0, F._)(this, 'unsubscribeFromPlayerEvents', void 0),
                        (0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'ynisonStateController', void 0),
                        (0, F._)(this, 'deviceConfig', void 0),
                        (this.playback = e),
                        (this.ynisonStateController = t),
                        (this.deviceConfig = a),
                        this.subscribeOnPlayerEvents(),
                        this.updateYnisonState());
                }
            }
            class r0 {
                onYnisonStateUpdated(e) {
                    this.variables.shouldApplyState && this.applyYnisonDiff(e);
                }
                // for PulseSync: BEGIN restore saved local volume without a remote Ynison update
                applyYnisonDiff(e) {
                    const volume =
                        e.options?.trigger === 'PulseSyncLocalRestore'
                            ? e.state.devices.find((device) => device.info?.device_id === e.state.active_device_id_optional)?.volume_info
                            : e.diff.deviceVolume;
                    if (volume) {
                        let t = volume.volume;
                        if (void 0 !== t) return this.changeVolume(t);
                    }
                    return Promise.resolve();
                }
                // for PulseSync: END restore saved local volume without a remote Ynison update

                changeVolume(e) {
                    return (this.playback.setExponentVolume(e), Promise.resolve());
                }
                destroy() {
                    this.unlisteners.forEach((e) => e());
                }
                constructor({ playback: e, ynisonStateController: t, variables: a }) {
                    ((0, F._)(this, 'playback', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'unlisteners', void 0),
                        (this.playback = e),
                        (this.variables = a),
                        (this.unlisteners = []));
                    let r = t.on(w.p$.UPDATED, this.onYnisonStateUpdated.bind(this), 'YnisonVolumePlugin');
                    (this.unlisteners.push(r), this.onYnisonStateUpdated(t.fullState));
                }
            }
            class r1 {
                apply(e) {
                    let { playback: t, hooks: a } = e,
                        r = new r0({ playback: t, ynisonStateController: this.ynisonStateController, variables: this.variables }),
                        i = new r$({ playback: t, ynisonStateController: this.ynisonStateController, deviceConfig: this.deviceConfig });
                    a.beforeDestroy.tapPromise('YnisonVolumePlugin', () => (r.destroy(), i.destroy(), Promise.resolve()));
                }
                constructor({ deviceConfig: e, ynisonStateController: t, variables: a }) {
                    ((0, F._)(this, 'deviceConfig', void 0),
                        (0, F._)(this, 'ynisonStateController', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (this.deviceConfig = e),
                        (this.ynisonStateController = t),
                        (this.variables = a));
                }
            }
            let r3 = [ea.K.Album, ea.K.Artist, ea.K.Playlist, ea.K.Various];
            class r5 {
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
                                (i = ea.K.Various),
                            i && r3.includes(i) && this.playAutoflow(t),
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
                        (s = ea.K.Various);
                    let n = ((e, t) => {
                            var a, r, i, s;
                            let n = null == (a = t.state.currentContext.value) ? void 0 : a.data;
                            if (n) {
                                if (e === ea.K.Album) return ['album:'.concat(n.meta.id)];
                                if (e === ea.K.Artist) return ['artist:'.concat(n.meta.id)];
                                if (e === ea.K.Playlist && 'owner' in n.meta && (null == (r = n.meta.owner) ? void 0 : r.uid) && 'kind' in n.meta && n.meta.kind)
                                    return ['playlist:'.concat(null == (i = n.meta.owner) ? void 0 : i.uid, '_').concat(n.meta.kind)];
                                if (e === ea.K.Various) {
                                    if ('overrideAutoflowSeeds' in n && n.overrideAutoflowSeeds) return n.overrideAutoflowSeeds;
                                    let e = null == (s = t.state.queueState.currentEntity.value) ? void 0 : s.entity.data.meta.id;
                                    return ['track:'.concat(e)];
                                }
                            }
                        })(s, e),
                        o = e.state.currentContext.value;
                    this.variables.sendCorrectRotorQueueParam &&
                        (i = eL(
                            e.state.queueState.entityList.value.map((e) => ep(e.entity)),
                            e.state.queueState.index.value,
                            e.state.queueState.livePlayableIndex.value,
                        ));
                    let l = Object.create(null != o ? o : null);
                    if (!(s && n)) return;
                    let d = this.factory.createContext({
                        data: {
                            type: ea.K.Vibe,
                            meta: { id: (0, eO.f)(n) },
                            seeds: n,
                            from: ((e, t, a) => {
                                var r;
                                let i = null == (r = t.state.currentContext.value) ? void 0 : r.data;
                                if (!i) return '';
                                let s = e,
                                    n = t.state.queueState.entityList.value.length || 0;
                                return (
                                    s === ea.K.Various && 1 === n && (s = 'track'),
                                    e === ea.K.Various && 'overrideContextType' in i && i.overrideContextType && (s = i.overrideContextType),
                                    ''.concat(a, '-radio-').concat(s, '-autoflow')
                                );
                            })(s, e, this.platform),
                            includeTracksInResponse: !0,
                            parentContext: l,
                            interactive: !1,
                            queue: i,
                        },
                    });
                    e.playContext({ context: d, loadContextMeta: !0 });
                }
                constructor({ platform: e, factory: t, variables: a }) {
                    ((0, F._)(this, 'platform', void 0),
                        (0, F._)(this, 'factory', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (this.platform = e),
                        (this.factory = t),
                        (this.variables = a));
                }
            }
            class r4 {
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
                            e && e !== L.Iu.UPDATING_PROGRESS && this.telemetry.logEvent({ name: e });
                        }),
                        a.afterError.tapPromise(
                            'TelemetryPlugin',
                            (e) => (e instanceof L.LI && this.telemetry.logError({ error: { ...e, isFatal: !1 } }), Promise.resolve()),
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
                    if (!e || aC(e)) return;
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
                    ((0, F._)(this, 'telemetry', void 0),
                        (0, F._)(this, 'puid', void 0),
                        (0, F._)(this, 'yaspVersion', void 0),
                        (0, F._)(this, 'getTelemetryTestIds', void 0),
                        (this.telemetry = e),
                        (this.puid = t),
                        (this.yaspVersion = a),
                        (this.getTelemetryTestIds = r));
                }
            }
            let r2 = { ADULT: 'adult' };
            class r8 {
                setQuality(e) {
                    this.quality.value = e;
                }
                setContentRestrictionMode(e) {
                    this.contentRestrictionMode.value = null != e ? e : r2.ADULT;
                }
                constructor(e) {
                    ((0, F._)(this, 'quality', new ei.cJ(tK.e.BALANCED)),
                        (0, F._)(this, 'isCrossfadeEnabled', new ei.cJ(!0)),
                        (0, F._)(this, 'contentRestrictionMode', new ei.cJ(r2.ADULT)),
                        this.setQuality(e));
                }
            }
            function r6(e) {
                return (null == e ? void 0 : e.data.type) === V.R.Radio;
            }
            class r9 {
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
                    ((0, F._)(this, 'type', 'generativeSource'),
                        (0, F._)(this, 'data', void 0),
                        (0, F._)(this, 'vsid', void 0),
                        (0, F._)(this, 'sourceIndex', void 0),
                        (0, F._)(this, 'getFileInfoResponseTime', void 0),
                        (0, F._)(this, 'url', void 0),
                        (this.data = e.data),
                        (this.vsid = e.vsid),
                        (this.sourceIndex = e.sourceIndex));
                }
            }
            class r7 extends tY {
                constructor(e, { code: t = 'E_GENERATIVE_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'GenerativeMediaProviderException'), Object.setPrototypeOf(this, r7.prototype));
                }
            }
            class ie {
                getMediaSource(e) {
                    if (t0(e.entity)) {
                        var t;
                        if (null == (t = e.entity.data.meta.stream) ? void 0 : t.url) {
                            let t = new r9({ data: e.entity.data.meta.stream });
                            return ((e.entity.mediaSourceData = t), Promise.resolve(t));
                        }
                        return Promise.reject(new r7('Failed to create generative src link', { code: g.E_GET_MEDIA_SRC }));
                    }
                    return Promise.reject(new r7('Provided entity is not generative entity', { code: g.E_UNSUITABLE_ENTITY_TYPE }));
                }
            }
            var it = a(3371),
                ia = a(23797),
                ir = a(35723);
            class ii {
                // for PulseSync: BEGIN exclude replacement tracks from native preloaded file lookup
                getPreloadedFileInfo(e) {
                    let { entity: t, disableCache: a = !1 } = e;
                    if (t.mediaSourceData?.data?.pulseSyncReplacement) return;
                    if (!(a || rn(t, this.mediaSourceTtlMs, this.mediaConfigController)) && t.mediaSourceData && 'downloadInfoSource' === t.mediaSourceData.type)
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
                        s = (0, it.T)(),
                        n = r.join(''),
                        o = i.join(''),
                        l = '',
                        d = ''.concat(s).concat(t).concat(a).concat(n).concat(o);
                    try {
                        l = await this.tools.createSign({ data: d, secretKey: this.secretKey });
                    } catch (e) {
                        throw new aX('Error in creating sign for get-file-info request', {
                            code: g.E_CREATE_SIGN,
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
                        throw new aX('Error in get-file-info request', { code: g.E_GET_MEDIA_SRC, cause: e, data: { trackId: t, quality: a, codecs: n } });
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
                        r = (0, ia.i)({ productQuality: this.mediaConfigController.quality.value, entity: t }),
                        i = (0, ti.l)(t) ? tw.o.RAW : this.transport;
                    t.expectedQuality = r;
                    // for PulseSync: BEGIN reuse valid compatible preloads while preserving track replacements
                    if (e.diagnostic) e.diagnostic.cacheHit = false;
                    const cachedSource = t.mediaSourceData;
                    if (
                        pulseSyncCanRetainAudioPreloads() &&
                        this.variables.isMediaSourcePreloadEnabled &&
                        !window.pulsesyncApi?.getTrackReplacement?.(t.data.meta.id) &&
                        cachedSource instanceof tN &&
                        this.getPreloadedFileInfo({ entity: t, disableCache: a }) &&
                        (cachedSource.data.transport !== tw.o.ENCRAW || ir.DM.includes(cachedSource.data.codec))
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
                    if (!('error' in s) && !ir.DM.includes(s.codec) && s.transport === tw.o.ENCRAW) {
                        t.mediaSourceData = null;
                        try {
                            let {
                                    downloadInfo: e,
                                    responseTime: i,
                                    url: s,
                                } = await this.getFileInfo({ entity: t, disableCache: a, quality: r, transports: [tw.o.RAW], codecs: this.codecs }),
                                n = this.createMediaSource({
                                    downloadInfo: e,
                                    trackId: t.data.meta.id,
                                    quality: r,
                                    codecs: this.codecs,
                                    getFileInfoResponseTime: i,
                                    getFileInfoUrl: s,
                                });
                            return ((t.mediaSourceData = n), (t.expectedQuality = r), n);
                        } catch (a) {
                            let e = this.createMediaSource({ downloadInfo: s, trackId: t.data.meta.id, quality: r, codecs: this.codecs, getFileInfoResponseTime: n });
                            throw (
                                (t.mediaSourceData = e),
                                new aX('Error in get-file-info retry enclaw request', {
                                    code: g.E_GET_MEDIA_SRC,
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
                // for PulseSync: BEGIN resolve addon replacements before loading the native media batch
                async getMediaSourceBatch(e) {
                    const pulseSyncEntities = new Set(e.entities.filter((entity) => window.pulsesyncApi?.getTrackReplacement?.(entity.data.meta.id)));
                    if (pulseSyncEntities.size) {
                        const pulseSyncReplacements = await Promise.all([...pulseSyncEntities].map(async (entity) => (await this.getMediaSource({ entity })).data));
                        const remaining = e.entities.filter((entity) => !pulseSyncEntities.has(entity));
                        const native = remaining.length ? await this.getMediaSourceBatch({ ...e, entities: remaining }) : [];
                        const byId = new Map([...native, ...pulseSyncReplacements].map((info) => [String(info.trackId), info]));
                        return e.entities.flatMap((entity) => {
                            const info = byId.get(String(entity.data.meta.id));
                            return info ? [info] : [];
                        });
                    }
                    let t,
                        a,
                        { entities: r } = e,
                        i = (0, it.T)(),
                        s = (0, ia.i)({ productQuality: this.mediaConfigController.quality.value, entities: r }),
                        n = this.codecs.join(''),
                        o = r.reduce((e, t) => ''.concat(e).concat(t.data.meta.id, ','), '').slice(0, -1),
                        l = r.some((e) => (0, ti.l)(e)) ? tw.o.RAW : this.transport,
                        d = ''.concat(i).concat(o).concat(s).concat(n).concat(l);
                    try {
                        t = await this.tools.createSign({ data: d, secretKey: this.secretKey });
                    } catch (e) {
                        throw new aX('Error in creating sign for get-file-info request', {
                            code: g.E_CREATE_SIGN,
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
                        throw new aX('Error in get-file-info/batch request', { code: g.E_GET_MEDIA_SRC, cause: e, data: { trackId: o, quality: s, codecs: n } });
                    }
                    let u = 'downloadInfos' in a ? a.downloadInfos : a.fileInfos;
                    for (let e of u) {
                        let t = r.find((t) => t.data.meta.id === e.trackId);
                        t &&
                            ((t.mediaSourceData = this.createMediaSource({ downloadInfo: e, trackId: e.trackId, quality: s, codecs: this.codecs })), (t.expectedQuality = s));
                    }
                    return u;
                }
                // for PulseSync: END resolve addon replacements before loading the native media batch

                createMediaSource(e) {
                    let { downloadInfo: t, trackId: a, codecs: r, quality: i, getFileInfoResponseTime: s, getFileInfoUrl: n } = e,
                        o = r.join('');
                    if ('error' in t)
                        throw new aX('Error message in get-file-info response', { code: g.E_GET_MEDIA_SRC, data: { trackId: a, quality: i, codecs: o, mediaSource: t } });
                    if (!t.urls[0])
                        throw new aX('No urls in get-file-info response', { code: g.E_GET_MEDIA_SRC, data: { trackId: a, quality: i, codecs: o, mediaSource: t } });
                    return new tN({ data: t, loadingTime: performance.now(), getFileInfoResponseTime: s, url: n });
                }
                constructor(e) {
                    var t, a;
                    ((0, F._)(this, 'secretKey', void 0),
                        (0, F._)(this, 'resource', void 0),
                        (0, F._)(this, 'resourcesFileInfoResource', void 0),
                        (0, F._)(this, 'mediaConfigController', void 0),
                        (0, F._)(this, 'transport', void 0),
                        (0, F._)(this, 'codecs', void 0),
                        (0, F._)(this, 'variables', void 0),
                        (0, F._)(this, 'mediaSourceTtlMs', void 0),
                        (0, F._)(this, 'tools', void 0));
                    let {
                        resource: r,
                        secretKey: i,
                        mediaConfigController: s,
                        transport: n,
                        variables: o,
                        mediaSourceTtlMs: l,
                        codecs: d,
                        tools: u,
                        resourcesFileInfoResource: c,
                    } = e;
                    ((this.resource = r),
                        (this.resourcesFileInfoResource = c),
                        (this.secretKey = i),
                        (this.mediaConfigController = s),
                        (this.transport = n),
                        (this.codecs = d),
                        (this.variables = {
                            isMediaSourcePreloadEnabled: null != (t = null == o ? void 0 : o.isMediaSourcePreloadEnabled) && t,
                            isResourcesFileInfoEnabled: null != (a = null == o ? void 0 : o.isResourcesFileInfoEnabled) && a,
                            fromPromoLanding: null == o ? void 0 : o.fromPromoLanding,
                        }),
                        (this.mediaSourceTtlMs = null != l ? l : 0),
                        (this.tools = u || ir.$n));
                }
            }
            class is {
                get src() {
                    return this.data.src;
                }
                constructor(e) {
                    ((0, F._)(this, 'type', 'clipSource'),
                        (0, F._)(this, 'data', void 0),
                        (0, F._)(this, 'vsid', void 0),
                        (0, F._)(this, 'getFileInfoResponseTime', void 0),
                        (0, F._)(this, 'url', void 0),
                        (this.data = e.data));
                }
            }
            class io {
                getMediaSource(e) {
                    let { entity: t } = e;
                    if (tP(t)) {
                        let e = new is({
                            data: { src: ''.concat(this.vhUrl).concat(t.data.meta.playerId, '?service=').concat(this.service, '&from=').concat(this.from) },
                        });
                        return ((t.mediaSourceData = e), Promise.resolve(e));
                    }
                    return Promise.reject(new Q.t('Provided entity is not clip entity', { code: g.E_UNSUITABLE_ENTITY_TYPE }));
                }
                constructor({ service: e, from: t, vhUrl: a }) {
                    ((0, F._)(this, 'service', void 0),
                        (0, F._)(this, 'from', void 0),
                        (0, F._)(this, 'vhUrl', void 0),
                        (this.service = e),
                        (this.from = t),
                        (this.vhUrl = a));
                }
            }
            class il {
                get src() {
                    let e = new URL(this.data.streamUrl);
                    return (
                        this.vsid && e.searchParams.set('vsid', this.vsid),
                        void 0 !== this.sourceIndex && e.searchParams.set('source_index', String(this.sourceIndex)),
                        e.toString()
                    );
                }
                constructor(e) {
                    ((0, F._)(this, 'type', 'radioSource'),
                        (0, F._)(this, 'data', void 0),
                        (0, F._)(this, 'manualQualitySourceKey', void 0),
                        (0, F._)(this, 'vsid', void 0),
                        (0, F._)(this, 'sourceIndex', void 0),
                        (0, F._)(this, 'playId', void 0),
                        (0, F._)(this, 'getFileInfoResponseTime', void 0),
                        (0, F._)(this, 'url', void 0),
                        (this.data = e.data),
                        (this.manualQualitySourceKey = e.manualQualitySourceKey),
                        (this.vsid = e.vsid),
                        (this.sourceIndex = e.sourceIndex),
                        (this.playId = e.playId));
                }
            }
            class id extends tY {
                constructor(e, { code: t = 'E_RADIO_MEDIA_PROVIDER', ...a } = {}) {
                    (super(e, { code: t, ...a }), (0, F._)(this, 'name', 'RadioMediaProviderException'), Object.setPrototypeOf(this, id.prototype));
                }
            }
            let iu = 'E_RADIO_STREAM_URL_INVALID',
                ic = (e) => {
                    if ('object' != typeof e || null === e || !('response' in e)) return;
                    let { response: t } = e;
                    if ('object' == typeof t && null !== t && 'statusCode' in t) return 'number' == typeof t.statusCode ? t.statusCode : void 0;
                },
                ih = (e) => {
                    if ('string' != typeof e || 0 === e.trim().length) return !1;
                    try {
                        let { protocol: t, hostname: a } = new URL(e);
                        return ('http:' === t || 'https:' === t) && a.length > 0;
                    } catch (e) {
                        return !1;
                    }
                };
            class iv {
                async getMediaSource(e) {
                    let { entity: t, disableCache: a = !1 } = e;
                    if (!r6(t)) throw new id('Provided entity is not fm radio entity', { code: g.E_UNSUITABLE_ENTITY_TYPE });
                    let r = new il({
                        data: { streamUrl: await this.resolveStreamUrl(t, a) },
                        manualQualitySourceKey: t.data.meta.manualQualitySourceKey,
                        playId: t.playId,
                    });
                    return ((t.mediaSourceData = r), r);
                }
                async resolveStreamUrl(e, t) {
                    let a = e.data.meta.streamUrl;
                    if (!t && ih(a)) return a;
                    let r = this.radioStationsResource,
                        { stationSlug: i, streamSlug: s } = e.data.meta;
                    if (!r || !i || !s) {
                        if (ih(a)) return a;
                        throw new id('Failed to create fm radio src link: entity meta has no resolved "streamUrl" and the stream cannot be requested', { code: iu });
                    }
                    let n = e.playId,
                        { url: o, episodeId: l } = await this.requestStreamUrl(r, { stationSlug: i, streamSlug: s });
                    if (!ih(o)) throw new id('Failed to create fm radio src link: resolved "streamUrl" is empty or is not an absolute http(s) URL', { code: iu });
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
                                let t = ic(e);
                                return void 0 === t || t >= 500;
                            })(r)
                        )
                            return this.requestStreamUrl(e, t, a - 1);
                        throw new id('Failed to request fm radio stream url', {
                            code: g.E_GET_MEDIA_SRC,
                            cause: { name: 'RadioStreamUrlRequestError', statusCode: ic(r) },
                        });
                    }
                }
                constructor({ radioStationsResource: e } = {}) {
                    ((0, F._)(this, 'radioStationsResource', void 0), (this.radioStationsResource = e));
                }
            }
            class iy {
                async getMediaSource(e) {
                    return t0(e.entity)
                        ? this.generativeProvider.getMediaSource(e)
                        : tP(e.entity)
                          ? this.vhMediaProvider.getMediaSource(e)
                          : r6(e.entity)
                            ? this.radioProvider.getMediaSource(e)
                            : this.getFileInfoProvider.getMediaSource(e);
                }
                getMediaSourceBatch(e) {
                    let { entities: t } = e;
                    return t.some((e) => t0(e))
                        ? Promise.reject(new tY('Can not use getMediaSourceBatch for generative entities', { code: g.E_UNSUITABLE_ENTITY_TYPE }))
                        : this.getFileInfoProvider.getMediaSourceBatch({ entities: t });
                }
                constructor(e) {
                    ((0, F._)(this, 'generativeProvider', new ie()),
                        (0, F._)(this, 'radioProvider', new iv()),
                        (0, F._)(this, 'getFileInfoProvider', void 0),
                        (0, F._)(this, 'vhMediaProvider', void 0),
                        (this.getFileInfoProvider = new ii(e.getFileInfoProviderParams)),
                        (this.vhMediaProvider = new io(e.vhMediaProviderParams)));
                }
            }
            class ip {
                async loadEntities(e) {
                    let { trackIds: t } = (function (e) {
                            let t = [];
                            return (
                                e.forEach((e) => {
                                    let { context: a, entity: r } = e,
                                        i = r.data.meta.id,
                                        s = 'string' == typeof i && i.includes(':');
                                    if (!r.data.fromCurrentContext || s) return void t.push(r.data.meta.id);
                                    ((0, e4.F)(a) && (i = ''.concat(r.data.meta.id, ':').concat(a.data.meta.id)),
                                        'albumId' in r.data.meta && r.data.meta.albumId && (i = ''.concat(r.data.meta.id, ':').concat(r.data.meta.albumId)),
                                        t.push(i));
                                }, {}),
                                { trackIds: t }
                            );
                        })(e),
                        a = e.some((e) => {
                            let { context: t } = e;
                            return (0, e3.i)(t);
                        });
                    return this.resource
                        .getTracksMeta({ trackIds: t, withProgress: !0, withMixData: a })
                        .then((t) => {
                            let a = [];
                            for (let r of t) {
                                let t = e.find((e) => String(e.entity.data.meta.id).includes(String(r.id)));
                                if (t) {
                                    let e = t.entity.data.type === L.z4.Unloaded ? V.R.Unknown : t.entity.data.type;
                                    e !== V.R.Clip && a.push({ ...t.entity.data, type: e, meta: r, loadEntityMeta: !1 });
                                }
                            }
                            return a;
                        })
                        .catch((e) => {
                            throw new Q.t('Failed to get track meta', { code: 'E_TRACK_META_PROVIDER', cause: (0, et.createObjectFromError)(e) });
                        });
                }
                constructor(e) {
                    (0, F._)(this, 'resource', void 0);
                    let { tracksResource: t } = e;
                    this.resource = t;
                }
            }
            class im {
                loadEntities(e) {
                    let t = e.map((e) => e.entity.data.meta.id);
                    return this.resource
                        .getClip({ clipIds: t })
                        .then((t) => {
                            let a = [];
                            for (let r of t) {
                                let t = e.find((e) => String(e.entity.data.meta.id) === String(r.clipId));
                                t && a.push({ ...t.entity.data, type: V.R.Clip, meta: { id: r.clipId, ...r }, loadEntityMeta: !1 });
                            }
                            return a;
                        })
                        .catch((e) => {
                            throw new Q.t('Failed to get clip meta', { code: 'E_CLIP_META_PROVIDER', cause: (0, et.createObjectFromError)(e) });
                        });
                }
                constructor(e) {
                    ((0, F._)(this, 'resource', void 0), (this.resource = e.clipsResource));
                }
            }
            class ig {
                loadEntities(e) {
                    return e.some((e) => tP(e.entity)) ? this.clipMetaProvider.loadEntities(e) : this.trackMetaProvider.loadEntities(e);
                }
                constructor(e) {
                    ((0, F._)(this, 'trackMetaProvider', void 0),
                        (0, F._)(this, 'clipMetaProvider', void 0),
                        (this.trackMetaProvider = new ip({ tracksResource: e.tracksResource })),
                        (this.clipMetaProvider = new im({ clipsResource: e.clipsResource })));
                }
            }
            (T || (T = {})).MAIN = 'MAIN';
            class ib {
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
                    let t = this.playbacks.get(T.MAIN);
                    if (void 0 !== t) return t;
                    throw new Q.t('MAIN playback was not created', { code: 'NO_MAIN_PLAYBACK' });
                }
                checkPlaybackBlockingStatus() {
                    var e, t;
                    let a = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : T.MAIN,
                        r = null == (e = this.activePlayback.value) ? void 0 : e.getId(),
                        i = r === a;
                    return ((null == (t = this.activePlayback.value) ? void 0 : t.isBlocking) || i) && !i
                        ? { status: L.N.BLOCKED, blockingPlaybackId: r }
                        : { status: L.N.UNBLOCKED };
                }
                // for PulseSync: BEGIN block listener controls at the native public playback boundary
                callIfUnblocked(e, t, operation) {
                    if ((void 0 === t || t === T.MAIN) && performance.now() < window.__pulseSyncListeningLockUntil && operation !== 'volume') return Promise.resolve();
                    let { status: a, blockingPlaybackId: r } = this.checkPlaybackBlockingStatus(t);
                    return a === L.N.UNBLOCKED
                        ? e()
                        : (this.getPlayback(t).hooks.afterPlaybackCheckBlockingStatus.promise({ status: a, blockingPlaybackId: r }), Promise.resolve());
                }
                // for PulseSync: END block listener controls at the native public playback boundary
                createPlayback(e, t) {
                    if (!this.playbacks.has(e)) {
                        let a = new L.VE({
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
                    if (e.getId() === T.MAIN)
                        return void this.playbacksWaitingForSync.forEach((t) => {
                            this.syncVolume(e, t);
                        });
                    let a = this.playbacks.get(T.MAIN);
                    if (t && a) return void this.syncVolume(a, e);
                    t && !a && this.playbacksWaitingForSync.push(e);
                }
                syncVolume(e, t) {
                    (this.useExponentVolume ? e.state.playerState.exponentVolume : e.state.playerState.volume).onChange((e) => {
                        void 0 !== e && this.useExponentVolume ? t.setExponentVolume(e) : void 0 === e || this.useExponentVolume || t.setVolume(e);
                    });
                }
                constructor(e) {
                    ((0, F._)(this, 'activePlayback', new ei.cJ(null)),
                        (0, F._)(this, 'playbacks', new Map()),
                        (0, F._)(this, 'playbacksWaitingForSync', []),
                        (0, F._)(this, 'useExponentVolume', void 0),
                        (this.useExponentVolume = !!e.useExponentVolume));
                }
            }
            class iE {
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
                                    e instanceof L.WT || a.hooks.afterError.promise(e);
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
                                    e instanceof L.WT || a.hooks.afterError.promise(e);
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
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.setExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
                }
                setVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.setVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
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
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.increaseExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
                }
                increaseVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.increaseVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
                }
                decreaseVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.decreaseVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
                }
                decreaseExponentVolume(e, t) {
                    let a = this.playbackController.getPlayback(t);
                    // for PulseSync: BEGIN keep local listening volume controls available
                    return this.playbackController.callIfUnblocked(() => a.decreaseExponentVolume(e).catch((e) => (a.hooks.afterError.promise(e), 0)), t, 'volume');
                    // for PulseSync: END keep local listening volume controls available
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
                moveBackward(e) {
                    let t = this.playbackController.getPlayback(e);
                    return this.playbackController.callIfUnblocked(
                        () =>
                            t.moveBackward().catch((e) => {
                                t.hooks.afterError.promise(e);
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
                        ((0, F._)(this, 'factory', void 0),
                        (0, F._)(this, 'playbackController', void 0),
                        (this.factory = e.factory),
                        (this.playbackController = e.playbackController),
                        this.playbackController.createPlayback(T.MAIN, {
                            factory: e.factory,
                            mediaPlayerParams: e.mediaPlayerParams,
                            entityProvider: e.entityProvider,
                            playbackConfig: e.playbackConfig,
                            variables: e.variables,
                        }),
                        e.plugins)
                    ) {
                        let t = this.playbackController.getPlayback(T.MAIN);
                        for (let a of e.plugins) a.apply({ playback: t, hooks: t.hooks });
                    }
                }
            }
            var iS = a(53647),
                iP = a(72288),
                iA = a(9630);
            let i_ = (0, M.PA)(() => {
                ((e) => {
                    var t;
                    let { sonataState: a, continueListen: r } = (0, iP.g)();
                    (0, O.useEffect)(() => {
                        var t, i, s, n, o, l, d, u;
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
                                        return (0, af.A)(e).reduce((e, r) => {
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
                                    null == (d = r.albumStreamProgress) || d.updateEndPositionSec(t));
                            }
                            'listeningFinished' in h && (null == (u = r.albumStreamProgress) || u.updateEverFinished(h.listeningFinished || !1));
                        }
                    }, [null == (t = a.entityMeta) ? void 0 : t.id, a.entityMeta, a.contextType, a.contextId, e, r]);
                })((0, iA.e)());
            });
            !(function (e) {
                ((e.PLAY = 'PLAY'), (e.PAUSE = 'PAUSE'), (e.MOVE_BACKWARD = 'MOVE_BACKWARD'), (e.MOVE_FORWARD = 'MOVE_FORWARD'));
            })(x || (x = {}));
            var ik = a(29993),
                iI = a(85230),
                iC = a(44181);
            class iR {
                async getMediaSource(e) {
                    let { entity: t } = e,
                        a = '';
                    return (t instanceof iC.y && t.data.meta.src && (a = t.data.meta.src), Promise.resolve({ src: a }));
                }
            }
            var iT = a(91467);
            let ix = !1,
                iD = async () => {
                    if (ix) return;
                    let e = window.document.createElement('audio');
                    ((e.src =
                        'data:audio/mp3;base64,//uQZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAADAAAC2QBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr///////////////////////////////////////////8AAAA8TEFNRTMuOThyBK8AAAAAAAAAADQgJAimTQABzAAAAtmIVtmVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//sQZAAO4AAAf4AAAAgAAA/wAAABAoQDLmAAACBYgGYMAAAE+oH///////0WKFRVzjKnAmjp+XX9qP//////p0USaKtMwpjZNhNFyEM61QAAOAP////////nfSpMQU1FMy45OC4yqqr/+xBEDI/wAAB/gAAACAxgGaMAAAEAAAH+AAAAIAAAP8AAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7EGQoD/AAAGkAAAAIAAANIAAAAQAAAaQAAAAgAAA0gAAABKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq'),
                        e.load());
                    try {
                        (await e.play(), e.pause(), (ix = !0));
                    } catch (e) {}
                },
                iw = async () => iD();
            var iM = a(3629),
                iO = a(4086),
                iN = a(41928),
                iF = a(51611),
                iL = a(65523),
                iq = a(12149),
                iV = a(47720);
            function iB(e) {
                let t = 'MobileSafari' === e.name || 'iOS' === e.OSFamily,
                    a = 'MacOS' === e.OSFamily && 'Safari' === e.name,
                    r = e.version ? Number(e.version.split('.')[0]) : void 0;
                return t
                    ? r && r >= 18
                        ? { transport: tw.o.ENCRAW, codecs: [tM.N.MP3, tM.N.AAC, tM.N.HEAAC, tM.N.AACMP4, tM.N.HEAACMP4] }
                        : { transport: tw.o.RAW, codecs: [tM.N.MP3] }
                    : a
                      ? r && r >= 18
                          ? { transport: tw.o.ENCRAW, codecs: [tM.N.MP3, tM.N.AAC, tM.N.HEAAC, tM.N.AACMP4, tM.N.HEAACMP4] }
                          : { transport: tw.o.ENCRAW, codecs: [tM.N.MP3, tM.N.AACMP4, tM.N.HEAACMP4] }
                      : { transport: tw.o.ENCRAW, codecs: [...ir.iy, ...ir.DM] };
            }
            var iU = (function (e) {
                    return ((e.HQ_PLUS = 'hqPlus'), (e.HQ = 'hq'), (e.NQ = 'nq'), (e.LQ = 'lq'), (e.PREVIEW = 'preview'), e);
                })({}),
                iK = a(35412),
                iW = a(97956),
                ij = a(20585),
                iG = a(7748),
                iY = a(78638),
                iz = a(34961),
                iQ = a(53892),
                iH = a(15253),
                iX = a(72042);
            let iZ = (e) => {
                let { audioLoader: t, children: a } = e;
                return ((0, O.use)(t), a);
            };
            var iJ = a(96706),
                i$ = a(18052);
            let i0 = (0, M.PA)(() => {
                let e = (0, i$.S)(),
                    t = (0, iY.i)(),
                    { sonataState: a } = (0, iP.g)();
                ((0, O.useEffect)(() => {
                    e.loadPresets();
                }, [e]),
                    (0, O.useEffect)(() => {
                        e.isAvailable &&
                            (null == t ? void 0 : t.equalizer.value) &&
                            (e.isEnabled
                                ? (e.currentPreset && t.equalizer.value.applyPreset((0, iJ.HO)(e.currentPreset)), t.equalizer.value.enable())
                                : t.equalizer.value.disable());
                    }, [e.currentPreset, e.isEnabled, null == t ? void 0 : t.equalizer, a.areCoresRegistered, e.isAvailable]));
            });
            var i1 = a(79070),
                i3 = a(70787),
                i5 = a(50987),
                i4 = a(44702);
            let i2 = (0, M.PA)((e) => {
                let { sonata: t } = e,
                    { experiments: a, slam: r, user: h, freeAccess: f } = (0, iP.g)(),
                    i = (0, iN.N)(),
                    s = (0, iX.M)(),
                    // for PulseSync: BEGIN retain account and subscription gates for Ynison connections
                    n = (0, i1.L)(
                        () =>
                            !a.checkExperiment(iW.z.WebNextYnisonEnabled, 'on') ||
                            !h.isAuthorized ||
                            f.isFreeUser ||
                            (void 0 === r.isOfflineModeEnabled ? (0, i3.g)(i.get(iO.U2)) : r.isOfflineModeEnabled),
                    )
                    // for PulseSync: END retain account and subscription gates for Ynison connections
                    ,
                    o = a.checkExperiment(iW.z.WebNextYnisonActivityInterception, 'on'),
                    l = a.checkExperiment(iW.z.WebNextYnisonUseConnectionType, 'on'),
                    d = !o,
                    u = ((e) => {
                        let { isConnectionTypeEnabled: t, isShadow: a } = e;
                        if (t) return a ? w.Xt.SPECTATOR : w.Xt.STANDARD;
                    })({ isConnectionTypeEnabled: l, isShadow: d });
                // for PulseSync: BEGIN expose the effective Ynison experiment state to settings
                const pulseSyncYnisonExperimentEnabled = a.checkExperiment(iW.z.WebNextYnisonEnabled, 'on');
                (0, O.useEffect)(() => {
                    window.__PULSESYNC_YNISON_EXPERIMENT_ENABLED__ = pulseSyncYnisonExperimentEnabled;
                    window.dispatchEvent(new Event('pulsesync:ynison-experiment-change'));
                }, [pulseSyncYnisonExperimentEnabled]);
                // for PulseSync: END expose the effective Ynison experiment state to settings
                // for PulseSync: BEGIN attach eligible Ynison plugins after asynchronous account initialization
                (0, O.useEffect)(() => {
                    if (!s || !t || !h.isAuthorized || f.isFreeUser || !pulseSyncYnisonPlugins || s.stateController.getLocalPlaybackSnapshot) return;
                    const playback = t.playbackController.getPlayback(T.MAIN);
                    for (const plugin of pulseSyncYnisonPlugins) plugin.apply({ playback, hooks: playback.hooks });
                    if (n) setTimeout(() => s.localState.onConnectionDisabled(), 0);
                }, [t, h.isAuthorized, f.isFreeUser, n, s]);
                // for PulseSync: END attach eligible Ynison plugins after asynchronous account initialization
                ((0, O.useEffect)(() => {
                    null !== s && s.updateVariables({ connectionType: u, isShadow: d });
                }, [u, d, s]),
                    ((e) => {
                        let t = (0, iN.N)(),
                            { formatMessage: a } = (0, i5.A)(),
                            { experiments: r } = (0, iP.g)(),
                            i = (0, O.useRef)(null),
                            s = (0, iX.M)(),
                            n = r.checkExperiment(iW.z.WebNextYnisonNetworkMonitoring, 'on');
                        (0, O.useEffect)(() => {
                            if (null === s) return;
                            let e = a(
                                { id: 'ynison.desktop-device-title' },
                                {
                                    platformName: (0, i4.$)((0, iq.u)()),
                                    hostname: (() => {
                                        if (void 0 !== window.musicDesktop && N.NN) return window.musicDesktop.runtime.deviceHostname;
                                    })(),
                                },
                            );
                            s.updateDeviceInfo({ title: e });
                        }, [a, s]);
                        let { networkMonitorRef: o } = ((e) => {
                            let { isConnectionDisabled: t, isNetworkMonitoringEnabled: a, checkConnectionReasonRef: r } = e,
                                i = (0, iN.N)(),
                                s = (0, O.useRef)(null);
                            return (
                                (0, O.useEffect)(() => {
                                    if (t || !a) return;
                                    let e = i.get(iO.VR)();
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
                        })({ isConnectionDisabled: e.isConnectionDisabled, isNetworkMonitoringEnabled: n, checkConnectionReasonRef: i });
                        ((0, O.useEffect)(() => {
                            if (null === s) return;
                            // for PulseSync: BEGIN skip the server fallback delay when the Ynison connection is disabled
                            if (e.isConnectionDisabled) {
                                s.localState.onConnectionDisabled();
                                return void s.connector.disconnect();
                            }
                            // for PulseSync: END skip the server fallback delay when the Ynison connection is disabled
                            let a = () => {
                                if (!document.hidden) {
                                    var e;
                                    (n && (null == (e = o.current) ? void 0 : e.getStatus()) === 'offline') ||
                                        s.connector.connect({ oauth: t.get(iO.QG).token, multiAuthUserId: t.get(iO.WA).getPassportUid() });
                                }
                            };
                            i.current = a;
                            let r = s.stateController.on(
                                w.p$.UPDATED,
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
                                let t = (0, O.useRef)(0),
                                    { experiments: a } = (0, iP.g)(),
                                    r = (0, iX.M)(),
                                    i = a.checkExperiment(iW.z.WebNextYnisonInactiveTimerDesktop, 'on'),
                                    s = a.getExperiment(iW.z.WebNextYnisonInactiveTimerDesktop);
                                ((0, O.useEffect)(() => {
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
                                    (0, O.useEffect)(() => {
                                        if (!e.isEnabled || null === r) return;
                                        let a = r.stateController.on(
                                            w.p$.UPDATED,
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
                    (0, O.useEffect)(() => {
                        if (null === s || n || !o) return;
                        let e = s.stateController.on(
                            w.p$.UPDATED,
                            () => {
                                var e, t;
                                let a = (null == (t = s.stateController.fullState.diff.player_state) || null == (e = t.status) ? void 0 : e.paused) === !1;
                                // for PulseSync: BEGIN intercept inactive Ynison playback only when enabled in mod settings
                                !s.isActive && a && (window.YNISON_INTERCEPT_PLAYBACK ?? false) && s.interceptActivity();
                                // for PulseSync: END intercept inactive Ynison playback only when enabled in mod settings
                            },
                            'App',
                        );
                        return () => {
                            e();
                        };
                    }, [n, o, s]));
            });
            var i8 = a(73596),
                i6 = a(40753),
                i9 = a(51814);
            let i7 = {
                [i9.f.CUSTOM]: {
                    id: i9.f.CUSTOM,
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
                [i9.f.DEFAULT]: {
                    id: i9.f.DEFAULT,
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
                [i9.f.CLASSICAL]: {
                    id: i9.f.CLASSICAL,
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
                [i9.f.CLUB]: {
                    id: i9.f.CLUB,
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
                [i9.f.DANCE]: {
                    id: i9.f.DANCE,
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
                [i9.f.BASS_BOOST]: {
                    id: i9.f.BASS_BOOST,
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
                [i9.f.BASS_AND_TREBLE_BOOST]: {
                    id: i9.f.BASS_AND_TREBLE_BOOST,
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
                [i9.f.TREBLE_BOOST]: {
                    id: i9.f.TREBLE_BOOST,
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
                [i9.f.SPEAKERS]: {
                    id: i9.f.SPEAKERS,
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
                [i9.f.LARGE_HALL]: {
                    id: i9.f.LARGE_HALL,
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
                [i9.f.CONCERT]: {
                    id: i9.f.CONCERT,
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
                [i9.f.PARTY]: {
                    id: i9.f.PARTY,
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
                [i9.f.POP]: {
                    id: i9.f.POP,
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
                [i9.f.REGGAE]: {
                    id: i9.f.REGGAE,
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
                [i9.f.ROCK]: {
                    id: i9.f.ROCK,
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
                [i9.f.SKA]: {
                    id: i9.f.SKA,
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
                [i9.f.SOFT]: {
                    id: i9.f.SOFT,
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
                [i9.f.SOFT_ROCK]: {
                    id: i9.f.SOFT_ROCK,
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
                [i9.f.TECHNO]: {
                    id: i9.f.TECHNO,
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
            var se = a(32298);
            let st = i6.gK.model('EqualizerFrequency', { key: i6.gK.number, value: i6.gK.number }),
                sa = i6.gK.model('EqualizerPreset', { id: i6.gK.enumeration(Object.values(i9.f)), preamp: i6.gK.number, frequencies: i6.gK.array(st) }).actions((e) => ({
                    setPreamp(t) {
                        e.preamp = t;
                    },
                    setAmp(t, a) {
                        e.frequencies.forEach((e) => {
                            e.key === t && (e.value = a);
                        });
                    },
                })),
                sr = i6.gK
                    .model('Equalizer', {
                        modal: se.q,
                        isAvailable: i6.gK.optional(i6.gK.boolean, !1),
                        isEnabled: i6.gK.boolean,
                        currentPreset: i6.gK.optional(sa, i7[i9.f.DEFAULT]),
                        customPreset: i6.gK.optional(sa, i7[i9.f.CUSTOM]),
                    })
                    .actions((e) => ({
                        setIsAvailable(t) {
                            e.isAvailable = t;
                        },
                        setEnabled(t) {
                            let { localStorage: a } = (0, i6._$)(e);
                            e.isEnabled = t;
                            let r = a.get(iH.c.EqualizerConfig);
                            a.set(iH.c.EqualizerConfig, { ...r, isEnabled: t, version: '6' });
                        },
                        loadPresets() {
                            let { localStorage: t } = (0, i6._$)(e),
                                a = t.get(iH.c.EqualizerConfig);
                            if (
                                ((null == a ? void 0 : a.version) !== '6' && (t.remove(iH.c.EqualizerConfig), (a = null)),
                                a && ((e.isEnabled = a.isEnabled), a.customPreset && (e.customPreset = (0, i6.wg)(a.customPreset)), a.lastPresetId))
                            ) {
                                if (a.lastPresetId === i9.f.CUSTOM) {
                                    e.currentPreset = (0, i6.o8)(e.customPreset);
                                    return;
                                }
                                let t = i7[a.lastPresetId];
                                e.currentPreset = sa.create(t);
                            }
                        },
                        changeCurrentPreset(t) {
                            let { localStorage: a } = (0, i6._$)(e),
                                r = a.get(iH.c.EqualizerConfig);
                            if ((a.set(iH.c.EqualizerConfig, { ...r, lastPresetId: t, version: '6' }), t === i9.f.CUSTOM)) {
                                e.currentPreset = (0, i6.o8)(e.customPreset);
                                return;
                            }
                            let i = i7[t];
                            e.currentPreset = sa.create(i);
                        },
                        changePreamp(t) {
                            let { localStorage: a } = (0, i6._$)(e),
                                r = (0, i6.dV)(e.currentPreset);
                            ((e.customPreset = (0, i6.wg)({ ...r, id: i9.f.CUSTOM })), e.customPreset.setPreamp(t), (e.currentPreset = (0, i6.o8)(e.customPreset)));
                            let i = a.get(iH.c.EqualizerConfig);
                            a.set(iH.c.EqualizerConfig, { ...i, customPreset: (0, iJ.HO)(e.customPreset), lastPresetId: i9.f.CUSTOM, version: '6' });
                        },
                        changeAmp(t, a) {
                            let { localStorage: r } = (0, i6._$)(e),
                                i = (0, i6.dV)(e.currentPreset);
                            ((e.customPreset = (0, i6.wg)({ ...i, id: i9.f.CUSTOM })), e.customPreset.setAmp(t, a), (e.currentPreset = (0, i6.o8)(e.customPreset)));
                            let s = r.get(iH.c.EqualizerConfig);
                            r.set(iH.c.EqualizerConfig, { ...s, customPreset: (0, iJ.HO)(e.customPreset), lastPresetId: i9.f.CUSTOM, version: '6' });
                        },
                    }));
            var si = a(16818);
            let ss = (e) => {
                    let { children: t } = e,
                        a = (0, iY.i)(),
                        r = (0, si.Y)(),
                        [i] = (0, O.useState)(() => sr.create({ isEnabled: !1, modal: {} }, r));
                    return (
                        (0, O.useEffect)(() => {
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
                        (0, D.jsx)(i$.i.Provider, { value: i, children: t })
                    );
                },
                sn = !1,
                so = new Set([T.MAIN, ij.V.TRAILER, ij.V.PROMO_LANDING, ij.V.CLIP]);
            var sl = a(28692);
            let sd = null,
                su = null,
                // for PulseSync: BEGIN retain deferred local persistence plugins
                pulseSyncYnisonPlugins = null
                // for PulseSync: END retain deferred local persistence plugins
                ,
                sc = null,
                sh = null,
                sv = null,
                sy = null,
                sp = null,
                sm = null,
                sf = null,
                sg = null,
                sb = null,
                sE = [iH.c.YmPlayerQuality, iH.c.YmPlayerShuffle, iH.c.YmPlayerPrevVolume, iH.c.YmPlayerVolume, iH.c.YmPlayerRepeatMode, iH.c.CrossFadeMode],
                sS = (e) => {
                    var t;
                    let { children: r, quality: i, withPromoLandingPlayback: s } = e,
                        n = (0, iN.N)(),
                        o = (0, iX.M)(),
                        {
                            sonataState: l,
                            experiments: d,
                            library: u,
                            trailer: c,
                            user: h,
                            advert: v,
                            settings: y,
                            album: p,
                            albumCPA: { isPlusCPAPlayerBarEnabled: m },
                            freeAccess: f,
                            slam: g,
                        } = (0, iP.g)(),
                        b = (0, iz.s)(iQ.n.PROMOLANDING, { throwOnAbsence: !1 }),
                        E = (0, iL.U)(),
                        S = n.get(iO.oo),
                        P = n.get(iO.QG),
                        A = n.get(iO.V4),
                        _ = n.get(iO.qt),
                        k = (0, N.Ef)(A, (0, iq.u)()),
                        I = n.get(iO.P0),
                        { language: C } = (0, iF.h)(),
                        R = (0, iT.r)(),
                        T = (function () {
                            let { experiments: e } = (0, iP.g)();
                            return (0, ik.c)(() => {
                                var t, a, r;
                                let i = null == (t = e.getExperiment(iW.z.ABTestIds)) ? void 0 : t.group,
                                    { testids: s } = null != (r = null == (a = window.Ya.YaspAudioElement) ? void 0 : a.getExpConfig()) ? r : {};
                                return (0, iK.Vb)(s, i);
                            });
                        })(),
                        M = d.checkExperiment(iW.z.WebNextCrossMediaPlayer, 'on'),
                        q = h.isAuthorized && !f.isFreeWebUser,
                        V = I.get(iM.qV),
                        B = I.get(iM.W4),
                        K = !!V && !!S.get(iH.c.EnableMetricsPluginDebugMode),
                        W = !!V && !!S.get(iH.c.EnableYnisonMetricsDebugMode),
                        j = (0, O.useMemo)(() => (sd || (sd = new r8(i)), sd), [i]),
                        G = (() => {
                            let e = (0, iN.N)(),
                                { experiments: t } = (0, iP.g)(),
                                a = e.get(iO.V4),
                                r = a.player.yaspExpName,
                                i = a.player.yaspCandidateVersion;
                            return r && i && t.checkExperiment(r, 'on') ? i : a.player.yaspVersionStable;
                        })(),
                        Y = (() => {
                            let e = (0, iN.N)(),
                                { experiments: t } = (0, iP.g)(),
                                {
                                    player: { yaspSourceLimit: a },
                                } = e.get(iO.V4);
                            try {
                                var r;
                                let e = t.checkExperiment(iW.z.WebNextYaspSourceLimit, 'on'),
                                    i = t.getExperiment(iW.z.WebNextYaspSourceLimit);
                                if (e && (null == i || null == (r = i.value.metadata) ? void 0 : r.yaspSourceLimit)) {
                                    let e = Number(i.value.metadata.yaspSourceLimit);
                                    if (!Number.isNaN(e)) return e;
                                }
                                return a;
                            } catch (e) {
                                return a;
                            }
                        })(),
                        z = (() => {
                            let { experiments: e } = (0, iP.g)();
                            try {
                                var t, a;
                                if (!e.isExperimentActive(iW.z.WebNextYnisonRestoreMusicAsVibe)) return { enabled: !1 };
                                let r = Number(
                                    null == (a = e.getExperiment(iW.z.WebNextYnisonRestoreMusicAsVibe)) || null == (t = a.value.metadata) ? void 0 : t.stateAgeThresholdMin,
                                );
                                return { enabled: !0, stateAgeThresholdMin: r };
                            } catch (e) {
                                return { enabled: !1 };
                            }
                        })(),
                        Q = y.browserInfo,
                        H = 'Safari' !== Q.name && 'iOS' !== Q.OSFamily,
                        X = (null == Q ? void 0 : Q.isTouch) && m(p.id, null == (t = p.meta) ? void 0 : t.isNonMusic),
                        // for PulseSync: BEGIN reuse the audio graph plugin and expose live R128 normalization updates
                        Z = (0, O.useMemo)(() => {
                            sc ||= new tS({
                                useAnalyser: H,
                                useEqualizer: H,
                                useFade: !1,
                                useCrossFade: M,
                                crossFadeConfig: { useVolumeForAudioEffect: !H, useWorker: !!window.Worker },
                            });
                            window.__PULSESYNC_APPLY_R128_NORMALIZATION__ = (enabled) => {
                                pulseSyncR128NormalizationEnabled = Boolean(enabled);
                                sc.graphs.forEach((graph) => graph.setR128Gain(undefined, pulseSyncR128NormalizationEnabled));
                            };
                            return sc;
                        }, [H, M, H]),
                        // for PulseSync: END reuse the audio graph plugin and expose live R128 normalization updates
                        J = (0, O.useMemo)(() => {
                            if (null !== sh) return sh;
                            let e = n.get(iO.gd);
                            return (sh = new tA({
                                advertModule: R,
                                afterTrackResource: n.get(iO.EN),
                                adsResource: e,
                                variables: {
                                    get enabled() {
                                        return !h.hasPlus;
                                    },
                                },
                            }));
                        }, [R, n, h.hasPlus]),
                        $ = (0, O.useMemo)(() => {
                            if (sy) return sy;
                            let e = n.get(iO.qT),
                                { transport: t, codecs: a } = iB(Q);
                            return (sy = new iy({
                                getFileInfoProviderParams: {
                                    resource: e,
                                    secretKey: k,
                                    mediaConfigController: j,
                                    transport: t,
                                    codecs: a,
                                    variables: {
                                        get fromPromoLanding() {
                                            return !0;
                                        },
                                    },
                                    mediaSourceTtlMs: A.player.configVariablesPromoLandingPlayback.strmUrlsTtlMs,
                                },
                                vhMediaProviderParams: A.player.vhMediaProvider,
                            }));
                        }, [Q, A.player.configVariablesPromoLandingPlayback.strmUrlsTtlMs, A.player.vhMediaProvider, n, j, k]),
                        ee = (0, O.useMemo)(() => {
                            if (sv) return sv;
                            let e = n.get(iO.qT),
                                t = n.get(iO.DV),
                                { transport: a, codecs: r } = iB(Q);
                            return (sv = new iy({
                                getFileInfoProviderParams: {
                                    resource: e,
                                    resourcesFileInfoResource: t,
                                    secretKey: k,
                                    mediaConfigController: j,
                                    transport: a,
                                    codecs: r,
                                    variables: {
                                        get isMediaSourcePreloadEnabled() {
                                            // for PulseSync: BEGIN enable source preloading when audio sources can be retained
                                            return pulseSyncCanRetainAudioPreloads() || d.checkExperiment(iW.z.WebNextTracksPreload, 'on');
                                            // for PulseSync: END enable source preloading when audio sources can be retained
                                        },
                                        get isResourcesFileInfoEnabled() {
                                            return d.checkExperiment(iW.z.WebNextResourcesFileInfo, 'on');
                                        },
                                    },
                                    mediaSourceTtlMs: A.player.configVariablesMainPlayback.strmUrlsTtlMs,
                                },
                                vhMediaProviderParams: A.player.vhMediaProvider,
                            }));
                        }, [Q, A.player.configVariablesMainPlayback.strmUrlsTtlMs, A.player.vhMediaProvider, n, d, j, k]),
                        et = (0, O.useMemo)(() => sp || (sp = new ib({ useExponentVolume: !0 })), []);
                    (0, O.useEffect)(() => {
                        R && et && (R.createAudioAdvertPlayback({ playbackController: et }), v.setIsAdvertPlaybackCreated(!0));
                    }, [v, R, et]);
                    let er = (0, O.useMemo)(() => (sm ? sm : (sm = new ig({ tracksResource: n.get(iO.Oo), clipsResource: n.get(iO.jQ) }))), [n]),
                        ei = (0, O.useMemo)(() => {
                            if (sf) return sf;
                            let e = n.get(iO.Oo),
                                t = n.get(iO._1),
                                a = n.get(iO.ok),
                                r = n.get(iO.qN),
                                i = n.get(iO.tz),
                                s = n.get(iO.O9),
                                o = d.checkExperiment(iW.z.WebNextStoreDeferredVibeFeedbacks, 'on'),
                                l = d.checkExperiment(iW.z.WebNextDeleteDeferredVibeFeedbacksStore, 'on');
                            return (sf = new e8({
                                contextFactoryParams: {
                                    logger: E,
                                    onSessionDiagnosticEvent: (e, t) => {
                                        null == sg || sg.recordSessionDiagnosticEvent(e, t);
                                    },
                                    deferredFeedbacksStore: o || l ? new tr() : void 0,
                                    variables: {
                                        vibe: {
                                            useWaveQueue: !0,
                                            get sendFeedbacksWithTracks() {
                                                return d.checkExperiment(iW.z.WebNextSendVibeFeedbacksWithTracks, 'on');
                                            },
                                            get useTerminated() {
                                                return d.checkExperiment(iW.z.WebNextVibeTerminated, 'on');
                                            },
                                            multipleSessions: { sessionLifeTimeMin: A.player.sessionLifeTimeMin },
                                            get batchFeedbacksOnVibeSettingsChange() {
                                                return d.checkExperiment(iW.z.WebNextBatchFeedbacksOnVibeSettingsChange, 'on');
                                            },
                                            get sendRadioStartedOnVibeSettingsChange() {
                                                return d.checkExperiment(iW.z.WebNextSendRadioStartedOnVibeSettingsChange, 'on');
                                            },
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(iW.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                            get aiContentReductionEnabled() {
                                                return h.settings.aiContentReductionEnabled;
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
                                entityFactoryParams: { likeStore: u },
                            }));
                        }, [A.player.sessionLifeTimeMin, n, d, u, E, h]),
                        es = (0, O.useMemo)(() => sb || (sb = new tT({ telemetryResource: n.get(iO.LC), ...A.player.telemetry })), [n, A.player.telemetry]),
                        // for PulseSync: BEGIN initialize local persistence independently of the Ynison connection
                        en = (0, O.useMemo)(() => {
                            if (!ee || !et || !er || !ei || !o) return null;
                            if (su) return su;
                            let e = n.get(iO.A4)({ credentials: 'include' }),
                                { configVariablesMainPlayback: t, configVariablesTrailerPlayback: a } = A.player,
                                r = n.get(iO.UB),
                                i = n.get(iO.Tq),
                                s = [new tx(r)];
                            i && s.push(new tD(i));
                            let u = d.checkExperiment(iW.z.WebNextOtelTechMetrics, 'on') ? n.get(iO.G4) : void 0,
                                v = {
                                    mediaConfigController: j,
                                    transports: s,
                                    reporter: null != u ? u : void 0,
                                    logger: E,
                                    variables: {
                                        get enableDebugMode() {
                                            return K;
                                        },
                                    },
                                },
                                y = new ae({
                                    ...v,
                                    waveDuplicateDiagnostics: {
                                        getPuid: () => {
                                            let e = n.get(iO.WA).getPassportUid();
                                            return void 0 === e ? void 0 : String(e);
                                        },
                                    },
                                });
                            sg = y;
                            let p = [
                                new ai({
                                    variables: {
                                        get isAutoflowEnabled() {
                                            return q && !g.isOfflineModeEnabled;
                                        },
                                        get isVibeRepeatEnabled() {
                                            return !0;
                                        },
                                    },
                                }),
                                new as(),
                                new an(),
                                new a$({
                                    httpClient: e,
                                    playsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, iI._)(),
                                                device: (0, iV.h)(),
                                                language: C,
                                                oauth: P.token,
                                                get multiAuthUserId() {
                                                    return n.get(iO.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: _,
                                    },
                                    variables: {
                                        get disableSendPlaysOnTrackStart() {
                                            return d.checkExperiment(iW.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                        },
                                        enableHeartbeats: !0,
                                        get shouldDeletePlaysObjectStore() {
                                            return d.checkExperiment(iW.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                        },
                                        get enableRemoveDuplicatePlays() {
                                            return d.checkExperiment(iW.z.WebNextRemoveDuplicatePlays, 'on');
                                        },
                                        get enableSendFadeFieldsInPlays() {
                                            return d.checkExperiment(iW.z.WebNextEnableSendFadeFieldsInPlays, 'on');
                                        },
                                        get enableSendOriginalContextInVibePlays() {
                                            return d.checkExperiment(iW.z.WebNextEnableSendOriginalContextInVibePlays, 'on');
                                        },
                                    },
                                    isCrossfadeEnabled: j.isCrossfadeEnabled,
                                    store: new a5(),
                                }),
                                new a8({ browserName: Q.name, browserVersion: Q.version }),
                                new a6({ logger: E }),
                                new a9(j.quality),
                                new rt({
                                    httpClient: e,
                                    streamsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, iI._)(),
                                                device: (0, iV.h)(),
                                                language: C,
                                                oauth: P.token,
                                                get multiAuthUserId() {
                                                    return n.get(iO.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: _,
                                    },
                                    variables: {
                                        get isEnabled() {
                                            return h.isAuthorized;
                                        },
                                    },
                                }),
                                new ri({
                                    variables: {
                                        get enabled() {
                                            return d.checkExperiment(iW.z.WebNextErrorAutoSkip, 'on');
                                        },
                                    },
                                }),
                                y,
                                new rd({
                                    mediaProvider: ee,
                                    mediaConfigController: j,
                                    config: {
                                        entitiesToPreloadStrmUrlsCount: t.entitiesToPreloadStrmUrlsCount,
                                        entitiesToPreloadSourceCount: t.entitiesToPreloadSourceCount,
                                        preloadedSourcesMaxCount: t.preloadedSourcesMaxCount,
                                        strmUrlsTtlMs: t.strmUrlsTtlMs,
                                        bufferGoal: t.bufferGoal,
                                        // for PulseSync: BEGIN preserve adjacent sources for prepared track handoffs
                                        preserveAdjacentSources: true,
                                        // for PulseSync: END preserve adjacent sources for prepared track handoffs
                                    },
                                    variables: {
                                        get isMediaSourcePreloadEnabled() {
                                            // for PulseSync: BEGIN enable adjacent preloading when audio sources can be retained
                                            return pulseSyncCanRetainAudioPreloads() || d.checkExperiment(iW.z.WebNextTracksPreload, 'on');
                                            // for PulseSync: END enable adjacent preloading when audio sources can be retained
                                        },
                                    },
                                }),
                                new ru({
                                    onTrailerPaused: () => {
                                        c.setIsManuallyPaused(!0);
                                    },
                                    onTrailerPlaying: () => {
                                        c.setIsManuallyPaused(!1);
                                    },
                                    playbackController: et,
                                    trailerPlaybackParams: {
                                        id: ij.V.TRAILER,
                                        plugins: [
                                            new tS({ useFade: H, useSmartPreview: !0 }),
                                            new ai({
                                                variables: {
                                                    get isAutoflowEnabled() {
                                                        return !1;
                                                    },
                                                    get isVibeRepeatEnabled() {
                                                        return !1;
                                                    },
                                                },
                                            }),
                                            new a6({ logger: E }),
                                            new an(),
                                            new ae(v),
                                            new a$({
                                                httpClient: e,
                                                playsResourceConfig: {
                                                    params: {
                                                        common: {
                                                            client: (0, iI._)(),
                                                            device: (0, iV.h)(),
                                                            language: C,
                                                            oauth: P.token,
                                                            get multiAuthUserId() {
                                                                return n.get(iO.WA).getPassportUid();
                                                            },
                                                        },
                                                    },
                                                    prefixUrl: _,
                                                },
                                                variables: {
                                                    get disableSendPlaysOnTrackStart() {
                                                        return d.checkExperiment(iW.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                                    },
                                                    enableHeartbeats: !0,
                                                    get shouldDeletePlaysObjectStore() {
                                                        return d.checkExperiment(iW.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                                    },
                                                },
                                                storePlaysProgressIntervalMs: 5e3,
                                                store: new a5(),
                                            }),
                                            new rh(),
                                        ],
                                        factory: ei,
                                        entityProvider: er,
                                        playbackConfig: {
                                            mediaElementErrorReloadCount: a.mediaElementErrorReloadCount,
                                            windowSize: a.windowSize,
                                            setupQueueWindowSize: a.setupQueueWindowSize,
                                        },
                                    },
                                }),
                                J,
                                new rh(),
                            ];
                            // for PulseSync: BEGIN keep local player state persistence available when the Ynison experiment is disabled
                            {
                                o.updateVariables({ enableDebugMode: W });
                                let e = new rJ({
                                        onQueueDiagnosticEvent: y.recordYnisonQueueDiagnosticEvent,
                                        factory: ei,
                                        deviceConfig: o.deviceConfig,
                                        ynisonStateController: o.stateController,
                                        fallbackTypesQueueToVibe: [w.lv.UNSPECIFIED, w.lv.FM_RADIO, w.lv.VIDEO_WAVE, w.lv.LOCAL_TRACKS],
                                        variables: {
                                            get stopOnActivityLoss() {
                                                return d.checkExperiment(iW.z.WebNextYnisonActivityInterception, 'on');
                                            },
                                            get shouldApplyState() {
                                                return h.isAuthorized && !f.isFreeUser && l.shouldApplyYnisonState;
                                            },
                                            get enableSendLimitedEntityListToYnison() {
                                                return d.checkExperiment(iW.z.WebNextEnableSendLimitedEntityListToYnison, 'on');
                                            },
                                            useWaveQueue: !0,
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(iW.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                            get restoreMusicAsVibe() {
                                                return z;
                                            },
                                        },
                                    }),
                                    t = new r1({
                                        deviceConfig: o.deviceConfig,
                                        ynisonStateController: o.stateController,
                                        variables: {
                                            get shouldApplyState() {
                                                return h.isAuthorized && !f.isFreeUser && l.shouldApplyYnisonState;
                                            },
                                        },
                                    });
                                pulseSyncYnisonPlugins = [t, e];
                            }
                            if ((Z && p.push(Z), h.isAuthorized && !f.isFreeUser)) p.push(...pulseSyncYnisonPlugins);
                            // for PulseSync: END keep local player state persistence available when the Ynison experiment is disabled
                            return (
                                p.push(
                                    new r5({
                                        factory: ei,
                                        platform: 'desktop',
                                        variables: {
                                            // for PulseSync: BEGIN read live autoflow eligibility after authorization changes
                                            get enabled() {
                                                return h.isAuthorized && !f.isFreeWebUser && !g.isOfflineModeEnabled;
                                            },
                                            // for PulseSync: END read live autoflow eligibility after authorization changes
                                            get sendCorrectRotorQueueParam() {
                                                return d.checkExperiment(iW.z.WebNextCorrectRotorQueueParam, 'on');
                                            },
                                        },
                                    }),
                                ),
                                es &&
                                    p.push(
                                        new r4({
                                            telemetry: es,
                                            get puid() {
                                                return h.puid;
                                            },
                                            yaspVersion: G,
                                            getTelemetryTestIds: T,
                                        }),
                                    ),
                                (su = new iE({
                                    factory: ei,
                                    playbackController: et,
                                    plugins: p,
                                    entityProvider: er,
                                    playbackConfig: {
                                        mediaElementErrorReloadCount: t.mediaElementErrorReloadCount,
                                        windowSize: t.windowSize,
                                        setupQueueWindowSize: t.setupQueueWindowSize,
                                    },
                                    variables: {
                                        get isSkipDebounceEnabled() {
                                            return d.checkExperiment(iW.z.WebNextEnableSkipDebounce, 'on');
                                        },
                                        get enableBurstDebounceDebugLogging() {
                                            return !!V && !!S.get(iH.c.EnableBurstDebounceDebugMode);
                                        },
                                    },
                                }))
                            );
                        }, [
                            ee,
                            _,
                            et,
                            er,
                            ei,
                            n,
                            A,
                            C,
                            P.token,
                            Q.name,
                            Q.version,
                            E,
                            j,
                            H,
                            J,
                            Z,
                            es,
                            q,
                            d,
                            h.isAuthorized,
                            h.puid,
                            K,
                            W,
                            c,
                            l.shouldApplyYnisonState,
                            z,
                            G,
                            T,
                            V,
                            S,
                            o,
                            g,
                        ])
                        // for PulseSync: END initialize local persistence independently of the Ynison connection
                        ;
                    (((e) => {
                        // for PulseSync: BEGIN desktop player action handler and native track like/dislike actions
                        const { sonataState } = (0, iP.g)();
                        const likeTrack = (0, O.useCallback)(
                            async (action) => {
                                const track = sonataState.entityMeta;
                                if (!e || !track) return;
                                if (action === 'TOGGLE_LIKE' || (action === 'LIKE' && !track.isLiked) || (action === 'LIKE_NONE' && track.isLiked)) {
                                    await track.toggleLike?.();
                                }
                                reportPulseSyncPlayerState(e);
                            },
                            [e, sonataState],
                        );
                        const dislikeTrack = (0, O.useCallback)(
                            async (action) => {
                                const track = sonataState.entityMeta;
                                if (!e || !track) return;
                                const shouldToggle =
                                    action === 'TOGGLE_DISLIKE' || (action === 'DISLIKE' && !track.isDisliked) || (action === 'DISLIKE_NONE' && track.isDisliked);
                                if (shouldToggle) {
                                    await track.toggleDislike?.();
                                    if (!track.isDisliked && track.id === e.state.queueState.currentEntity.value?.entity?.data?.meta?.id) e.moveForward();
                                }
                                reportPulseSyncPlayerState(e);
                            },
                            [e, sonataState],
                        );
                        const onAction = (0, O.useCallback)(
                            (action, value) => {
                                switch (action) {
                                    // for PulseSync: BEGIN keep desktop play requests from pausing active playback
                                    case x.PLAY:
                                        if (e && ![L.MT.PLAYING, L.MT.LOADING_MEDIA_SOURCE, L.MT.BUFFERING].includes(e.state.playerState.status.value)) e.togglePause();
                                        break;
                                    // for PulseSync: END keep desktop play requests from pausing active playback
                                    // for PulseSync: BEGIN keep desktop pause requests from starting inactive playback
                                    case x.PAUSE:
                                        if (e && [L.MT.PLAYING, L.MT.LOADING_MEDIA_SOURCE, L.MT.BUFFERING].includes(e.state.playerState.status.value)) e.togglePause();
                                        break;
                                    // for PulseSync: END keep desktop pause requests from starting inactive playback
                                    // for PulseSync: BEGIN desktop toggle-play player action
                                    case 'TOGGLE_PLAY':
                                        // for PulseSync: END desktop toggle-play player action
                                        null == e || e.togglePause();
                                        break;
                                    case x.MOVE_BACKWARD:
                                        null == e || e.moveBackward();
                                        break;
                                    case x.MOVE_FORWARD:
                                        null == e || e.moveForward();
                                        // for PulseSync: BEGIN desktop repeat, shuffle, like/dislike, volume and seek actions
                                        break;
                                    case 'REPEAT_NONE':
                                        e?.setRepeatMode('none');
                                        break;
                                    case 'REPEAT_CONTEXT':
                                        e?.setRepeatMode('context');
                                        break;
                                    case 'REPEAT_ONE':
                                        e?.setRepeatMode('one');
                                        break;
                                    case 'TOGGLE_REPEAT': {
                                        const current = e?.state?.queueState?.repeat?.value;
                                        const mode =
                                            current === 'none'
                                                ? e?.state?.currentContext?.value?.contextData?.type === 'vibe'
                                                    ? 'one'
                                                    : 'context'
                                                : current === 'context'
                                                  ? 'one'
                                                  : 'none';
                                        e?.setRepeatMode(mode);
                                        break;
                                    }
                                    case 'TOGGLE_SHUFFLE':
                                        e?.toggleShuffle();
                                        break;
                                    case 'SHUFFLE':
                                    case 'SHUFFLE_NONE':
                                        e?.setShuffle(action === 'SHUFFLE');
                                        break;
                                    case 'TOGGLE_LIKE':
                                    case 'LIKE':
                                    case 'LIKE_NONE':
                                        void likeTrack(action).catch((error) => console.error('PulseSync player like action failed', error));
                                        break;
                                    case 'TOGGLE_DISLIKE':
                                    case 'DISLIKE':
                                    case 'DISLIKE_NONE':
                                        void dislikeTrack(action).catch((error) => console.error('PulseSync player dislike action failed', error));
                                        break;
                                    case 'INCREASE_VOLUME':
                                        if (Number.isFinite(value)) e?.increaseExponentVolume(value);
                                        break;
                                    case 'DECREASE_VOLUME':
                                        if (Number.isFinite(value)) e?.decreaseExponentVolume(value);
                                        break;
                                    case 'SET_VOLUME':
                                        if (Number.isFinite(value)) e?.setExponentVolume(Math.min(Math.max(value, 0), 1));
                                        break;
                                    // for PulseSync: BEGIN apply mini-player volume actions to the current player volume
                                    case 'ADJUST_VOLUME': {
                                        const currentVolume = e?.state.playerState.exponentVolume.value;
                                        if (Number.isFinite(currentVolume) && Number.isFinite(value)) {
                                            e.setExponentVolume(Math.min(Math.max(currentVolume + value, 0), 1));
                                        }
                                        break;
                                    }
                                    case 'TOGGLE_MUTE': {
                                        const currentVolume = e?.state.playerState.exponentVolume.value;
                                        if (currentVolume > 0) {
                                            S.set(iH.c.YmPlayerPrevVolume, currentVolume, { expires: 365 });
                                            e.setExponentVolume(0);
                                        } else if (currentVolume === 0) {
                                            const previousVolume = S.get(iH.c.YmPlayerPrevVolume);
                                            S.remove(iH.c.YmPlayerPrevVolume);
                                            e.setExponentVolume(Number.isFinite(previousVolume) && previousVolume > 0 && previousVolume <= 1 ? previousVolume : 1);
                                        }
                                        break;
                                    }
                                    // for PulseSync: END apply mini-player volume actions to the current player volume
                                    case 'SET_PROGRESS':
                                        if (Number.isFinite(value)) e?.setProgress(Math.max(value, 0));
                                    // for PulseSync: END desktop repeat, shuffle, like/dislike, volume and seek actions
                                }
                            },
                            // for PulseSync: BEGIN refresh the desktop action handler when its dependencies change
                            [e, likeTrack, dislikeTrack, S],
                            // for PulseSync: END refresh the desktop action handler when its dependencies change
                        );
                        // for PulseSync: END desktop player action handler and native track like/dislike actions
                        // for PulseSync: BEGIN subscribe to desktop player actions
                        (0, O.useEffect)(() => window.musicDesktop?.player.onAction(onAction), [onAction]);
                        // for PulseSync: END subscribe to desktop player actions
                        // for PulseSync WebHost: BEGIN expose native track like/dislike methods to addons
                        (0, O.useEffect)(() => {
                            let registeredApi;
                            let previousMethods;
                            const methods = {
                                likeTrack: () => likeTrack('LIKE'),
                                unlikeTrack: () => likeTrack('LIKE_NONE'),
                                dislikeTrack: () => dislikeTrack('DISLIKE'),
                                undislikeTrack: () => dislikeTrack('DISLIKE_NONE'),
                            };
                            const register = () => {
                                const api = window.pulsesyncApi;
                                if (!api || registeredApi === api) return;
                                registeredApi = api;
                                previousMethods = Object.fromEntries(Object.keys(methods).map((key) => [key, api[key]]));
                                Object.assign(api, methods);
                            };
                            document.addEventListener('pulsesync:runtime-ready', register);
                            register();
                            return () => {
                                document.removeEventListener('pulsesync:runtime-ready', register);
                                if (!registeredApi) return;
                                for (const key of Object.keys(methods)) {
                                    if (registeredApi[key] !== methods[key]) continue;
                                    if (previousMethods[key] === undefined) delete registeredApi[key];
                                    else registeredApi[key] = previousMethods[key];
                                }
                            };
                        }, [likeTrack, dislikeTrack]);
                        // for PulseSync WebHost: END expose native track like/dislike methods to addons
                    })(en),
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
                                    browserInfo: d,
                                } = e,
                                u = (0, iN.N)(),
                                c = (0, iL.U)(),
                                { experiments: h } = (0, iP.g)(),
                                { language: v } = (0, iF.h)();
                            if (!n || !a || !r || !t || !i || !s || sn) return;
                            let y = u.get(iO.QG),
                                p = u.get(iO.V4),
                                m = u.get(iO.A4)({ credentials: 'include' }),
                                { configVariablesPromoLandingPlayback: f } = p.player,
                                g = u.get(iO.UB),
                                b = u.get(iO.Tq),
                                E = [new tx(g)];
                            (b && E.push(new tD(b)),
                                null == a ||
                                    a.createPlayback(ij.V.PROMO_LANDING, {
                                        factory: r,
                                        entityProvider: i,
                                        playbackConfig: {
                                            mediaElementErrorReloadCount: f.mediaElementErrorReloadCount,
                                            windowSize: f.windowSize,
                                            setupQueueWindowSize: f.setupQueueWindowSize,
                                        },
                                    }));
                            let S = a.getPlayback(ij.V.PROMO_LANDING);
                            for (let e of [
                                new ai({
                                    variables: {
                                        get isAutoflowEnabled() {
                                            return !1;
                                        },
                                        get isVibeRepeatEnabled() {
                                            return !1;
                                        },
                                    },
                                }),
                                new as(),
                                new an(),
                                new a$({
                                    httpClient: m,
                                    playsResourceConfig: {
                                        params: {
                                            common: {
                                                client: (0, iI._)(),
                                                device: (0, iV.h)(),
                                                language: v,
                                                oauth: y.token,
                                                get multiAuthUserId() {
                                                    return u.get(iO.WA).getPassportUid();
                                                },
                                            },
                                        },
                                        prefixUrl: l,
                                    },
                                    variables: {
                                        get disableSendPlaysOnTrackStart() {
                                            return h.checkExperiment(iW.z.WebNextDisableSendPlaysOnTrackStart, 'on');
                                        },
                                        enableHeartbeats: !0,
                                        get shouldDeletePlaysObjectStore() {
                                            return h.checkExperiment(iW.z.WebNextDeleteIndexedDbPlaysStore, 'on');
                                        },
                                        get enablePartialPlayReporting() {
                                            return !0;
                                        },
                                    },
                                    store: new a5(),
                                }),
                                new a8({ browserName: d.name, browserVersion: d.version }),
                                new a6({ logger: c }),
                                new ae({
                                    mediaConfigController: s,
                                    transports: E,
                                    variables: {
                                        get enableDebugMode() {
                                            return o;
                                        },
                                    },
                                }),
                                new rh(),
                            ])
                                e.apply({ playback: S, hooks: S.hooks });
                            sn = !0;
                        })({
                            isEnabled: !!s,
                            playbackController: et,
                            entityProvider: er,
                            factory: ei,
                            mediaConfigController: j,
                            isNonSafariBrowser: H,
                            isMetricsDebugEnabled: K,
                            musicExternalApiPrefixUrl: _,
                            browserInfo: Q,
                            mediaProvider: $,
                        }),
                        ((e) => {
                            let { sonata: t, isEnabled: a } = e;
                            (0, O.useEffect)(() => {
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
                                                so.has(t) && (e[t] = a.state);
                                            }
                                            return e;
                                        },
                                    }));
                            }, [a, t]);
                        })({ sonata: en, isEnabled: !!B }),
                        (0, O.useEffect)(() => {
                            en &&
                                ee &&
                                $ &&
                                es &&
                                !l.areCoresRegistered &&
                                (Promise.all([a.e(4246), a.e(2551), a.e(9200)])
                                    .then(a.bind(a, 29200))
                                    .then((e) => {
                                        let { YaspCoreAdapter: t, YaspLoader: a, HlsCoreAdapter: r, HtmlAudioCoreAdapter: i } = e,
                                            n = new a({ logger: E, yaspTelemetry: es, getTelemetryTestIds: T }),
                                            o = H ? new r({ hlsErrorRetryLimit: A.player.hlsErrorRetryLimit }) : new i();
                                        (en.registerMediaPlayer({
                                            mediaPlayerParams: { core: o, mediaProvider: ee, mediaPlayerType: 'audioMediaPlayer', contentType: U.e.HLS },
                                        }),
                                            R &&
                                                en.registerMediaPlayer({
                                                    mediaPlayerParams: {
                                                        core: new i(),
                                                        mediaProvider: new iR(),
                                                        mediaPlayerType: 'audioMediaPlayer',
                                                        contentType: U.e.AUDIO,
                                                    },
                                                    playbackId: ij.V.ADVERT,
                                                }),
                                            en.registerMediaPlayer({
                                                mediaPlayerParams: {
                                                    core: new i(),
                                                    mediaProvider: ee,
                                                    mediaPlayerType: 'audioMediaPlayer',
                                                    contentType: U.e.DOWNLOADED_AUDIO,
                                                },
                                            }),
                                            n
                                                .loadYasp({
                                                    version: G,
                                                    sourceLimit: Y,
                                                    retryDelayMs: A.player.yaspLoadRetryDelayMs,
                                                    perfLogUrl: A.player.telemetry.perfLogUrl,
                                                })
                                                .then(() => {
                                                    let e,
                                                        a = n.getYaspAudioElement();
                                                    ((e = window.Worker ? new tu() : new td()),
                                                        // for PulseSync: BEGIN register two audio players for gapless handoffs independently of crossfade
                                                        M || pulseSyncCanRetainAudioPreloads()
                                                            ? en.registerMediaPlayer({
                                                                  mediaPlayerParams: {
                                                                      mediaPlayerType: 'crossMediaPlayer',
                                                                      mediaProvider: ee,
                                                                      ticker: e,
                                                                      contentType: U.e.AUDIO,
                                                                      core: new t({ yaspAudioElement: a, yaspTelemetry: es }),
                                                                      additionalCore: new t({ yaspAudioElement: a, yaspTelemetry: es }),
                                                                      config: { useVolumeForAudioEffect: !H, useGapless: true, useCrossfade: M },
                                                                      variables: {
                                                                          get enableDebugLogging() {
                                                                              return !!V && !!S.get(iH.c.EnableCrossfadeDebugMode);
                                                                          },
                                                                      },
                                                                      isEnabled: j.isCrossfadeEnabled,
                                                                  },
                                                              })
                                                            : en.registerMediaPlayer({
                                                                  mediaPlayerParams: {
                                                                      mediaPlayerType: 'audioMediaPlayer',
                                                                      core: new t({ yaspAudioElement: a, yaspTelemetry: es }),
                                                                      mediaProvider: ee,
                                                                      contentType: U.e.AUDIO,
                                                                  },
                                                              }),
                                                        // for PulseSync: END register two audio players for gapless handoffs independently of crossfade
                                                        en.registerMediaPlayer({
                                                            mediaPlayerParams: {
                                                                core: new t({ yaspAudioElement: a }),
                                                                mediaProvider: ee,
                                                                mediaPlayerType: 'audioMediaPlayer',
                                                                contentType: U.e.AUDIO,
                                                            },
                                                            playbackId: ij.V.TRAILER,
                                                        }),
                                                        s &&
                                                            $ &&
                                                            en.registerMediaPlayer({
                                                                mediaPlayerParams: {
                                                                    core: new t({ yaspAudioElement: a }),
                                                                    mediaProvider: $,
                                                                    mediaPlayerType: 'audioMediaPlayer',
                                                                    contentType: U.e.AUDIO,
                                                                },
                                                                playbackId: ij.V.PROMO_LANDING,
                                                            }));
                                                })
                                                .catch((e) => {
                                                    E.error('[SonataProvider] Error trying to register media players', { error: e });
                                                }));
                                    }),
                                l.setCoresAsRegistered(!0));
                        }, [
                            R,
                            A.player.hlsErrorRetryLimit,
                            V,
                            G,
                            Y,
                            H,
                            E,
                            ee,
                            $,
                            en,
                            l,
                            s,
                            n,
                            l.areCoresRegistered,
                            S,
                            es,
                            M,
                            T,
                            A.player.yaspSourceLimit,
                            A.player.yaspLoadRetryDelayMs,
                            A.player.telemetry.perfLogUrl,
                            j.isCrossfadeEnabled,
                        ]),
                        (0, O.useEffect)(() => {
                            a.e(5965)
                                .then(a.bind(a, 35965))
                                .then((e) => {
                                    let { loadVHPlayerSdk: t, VHPlayerCoreAdapter: a } = e;
                                    if (!en || !ee || !et || !er || !ei) return;
                                    let r = new a({ hideAds: !0 }),
                                        { configVariablesMainPlayback: i } = A.player,
                                        s = async () =>
                                            t(A.player.vhPlayerSdkVersion)
                                                .then(() => {
                                                    et.createPlayback(ij.V.CLIP, {
                                                        mediaPlayerParams: { core: r, mediaProvider: ee, mediaPlayerType: 'videoMediaPlayer', contentType: U.e.CLIP },
                                                        entityProvider: er,
                                                        factory: ei,
                                                        playbackConfig: {
                                                            mediaElementErrorReloadCount: i.mediaElementErrorReloadCount,
                                                            windowSize: i.windowSize,
                                                            setupQueueWindowSize: i.setupQueueWindowSize,
                                                        },
                                                        syncVolumeWithMainPlayback: !0,
                                                    });
                                                    let e = et.getPlayback(ij.V.CLIP);
                                                    for (let t of [
                                                        new ai({
                                                            variables: {
                                                                get isAutoflowEnabled() {
                                                                    return !1;
                                                                },
                                                                get isVibeRepeatEnabled() {
                                                                    return !1;
                                                                },
                                                            },
                                                        }),
                                                        new an(),
                                                        J,
                                                    ])
                                                        t.apply({ playback: e, hooks: e.hooks });
                                                    l.setIsVHCoreRegistered(!0);
                                                })
                                                .catch(() => {
                                                    setTimeout(s, 1e3);
                                                });
                                    s();
                                });
                        }, [J, A.player, n, er, ei, ee, et, en, l, h.hasPlus]),
                        ((e) => {
                            // for PulseSync: BEGIN access the player instance for desktop state reporting
                            const { sonata: t } = e;
                            // for PulseSync: END access the player instance for desktop state reporting
                            // for PulseSync: BEGIN bind desktop state-reporting subscriptions to the player instance
                            (0, O.useEffect)(() => {
                                // for PulseSync: BEGIN subscribe to player and queue changes for desktop state reporting
                                if (!t) return;
                                const report = () => reportPulseSyncPlayerState(t);
                                const cleanups = [];
                                let actionCleanups = [];
                                const subscribe = (observable, listener = report, disposers = cleanups) => {
                                    const cleanup = observable?.onChange(listener);
                                    if (typeof cleanup === 'function') disposers.push(cleanup);
                                };
                                const bindActions = () => {
                                    actionCleanups.forEach((cleanup) => cleanup());
                                    actionCleanups = [];
                                    const actions = t.state.currentContext.value?.availableActions;
                                    for (const key of ['moveBackward', 'moveForward', 'repeat', 'shuffle', 'speed']) subscribe(actions?.[key], report, actionCleanups);
                                    report();
                                };
                                for (const observable of [
                                    t.state.playerState.status,
                                    t.state.playerState.exponentVolume,
                                    t.state.queueState.currentEntity,
                                    t.state.queueState.entityList,
                                    t.state.queueState.index,
                                    t.state.queueState.order,
                                    t.state.queueState.repeat,
                                    t.state.queueState.shuffle,
                                ])
                                    subscribe(observable);
                                // for PulseSync: BEGIN report library likes independently of playback status
                                let disposeLike;
                                const observeLike = () => {
                                    disposeLike?.();
                                    const entity = t.state.queueState.currentEntity.value?.entity;
                                    disposeLike = entity ? (0, iJ.mJ)(() => getPulseSyncTrackLike(entity), report) : undefined;
                                };
                                subscribe(t.state.queueState.currentEntity, observeLike);
                                cleanups.push(() => disposeLike?.());
                                // for PulseSync: END report library likes independently of playback status
                                subscribe(t.state.playerState.event, () => {
                                    const event = t.state.playerState.event.value;
                                    if (event === 'SET_PROGRESS' || event === L.Iu?.SET_PROGRESS) report();
                                });
                                // for PulseSync: END subscribe to player and queue changes for desktop state reporting
                                // for PulseSync WebHost: BEGIN handle desktop current-track requests and expose the player instance to addons
                                subscribe(t.state.currentContext, bindActions);
                                const unsubscribeCurrentTrack = window.musicDesktop?.pulsesync.player.onCurrentTrackRequest?.(report);
                                if (typeof unsubscribeCurrentTrack === 'function') cleanups.push(unsubscribeCurrentTrack);
                                window.__pulseSyncPendingPlayerInstance = t;
                                window.pulsesyncApi?.setPlayerInstance?.(t);
                                bindActions();
                                // for PulseSync WebHost: END handle desktop current-track requests and expose the player instance to addons
                                // for PulseSync: BEGIN report source metadata that arrives after the current track notification
                                let sourceEntity = t.state.queueState.currentEntity.value?.entity;
                                let sourceCodec = getPulseSyncPlaybackCodec(sourceEntity);
                                let sourceMetadataTimer;
                                const checkSourceMetadata = () => {
                                    const entity = t.state.queueState.currentEntity.value?.entity;
                                    const codec = getPulseSyncPlaybackCodec(entity);
                                    if (entity === sourceEntity && codec === sourceCodec) return;
                                    sourceEntity = entity;
                                    sourceCodec = codec;
                                    report();
                                };
                                const refreshSourceMetadata = () => {
                                    clearInterval(sourceMetadataTimer);
                                    checkSourceMetadata();
                                    let attempts = 50;
                                    sourceMetadataTimer = setInterval(() => {
                                        checkSourceMetadata();
                                        if (--attempts === 0 || sourceCodec) clearInterval(sourceMetadataTimer);
                                    }, 200);
                                };
                                subscribe(t.state.queueState.currentEntity, refreshSourceMetadata);
                                subscribe(t.state.playerState.status, refreshSourceMetadata);
                                refreshSourceMetadata();
                                cleanups.push(() => clearInterval(sourceMetadataTimer));
                                // for PulseSync: END report source metadata that arrives after the current track notification
                                return () => {
                                    // for PulseSync WebHost: BEGIN clean up desktop state subscriptions and the exposed addon player instance
                                    cleanups.forEach((cleanup) => cleanup());
                                    actionCleanups.forEach((cleanup) => cleanup());
                                    if (window.__pulseSyncPendingPlayerInstance === t) delete window.__pulseSyncPendingPlayerInstance;
                                    if (window.pulsesyncApi?.playerInstance === t) window.pulsesyncApi.playerInstance = null;
                                    // for PulseSync WebHost: END clean up desktop state subscriptions and the exposed addon player instance
                                };
                            }, [t]);
                            // for PulseSync: END bind desktop state-reporting subscriptions to the player instance
                        })({ sonata: en }),
                        ((e) => {
                            let { sonata: t } = e,
                                { sonataState: a } = (0, iP.g)();
                            (0, O.useEffect)(() => {
                                let e =
                                    null == t
                                        ? void 0
                                        : t.state.queueState.currentEntity.onChange((e) => {
                                              if (null == e ? void 0 : e.context.data) {
                                                  if ('filter' in e.context.data) {
                                                      let t = null == e ? void 0 : e.context.data.filter;
                                                      a.setPlaylistFilter(t);
                                                  }
                                                  (null == e ? void 0 : e.context.data.type) === ea.K.Vibe && a.setPlaylistFilter(void 0);
                                              }
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [null == t ? void 0 : t.state.queueState.currentEntity, a]);
                        })({ sonata: en }),
                        ((e) => {
                            let { sonata: t, playbackId: a, withStorage: r, sonataState: i } = e,
                                s = (0, iN.N)().get(iO.oo);
                            (0, O.useEffect)(() => {
                                var e;
                                let n, o, l, d, u, c;
                                if (!t) return;
                                let h = s.get(iH.c.YmPlayerVolume);
                                ((n = 'number' != typeof h || isNaN(h) ? 1 : h),
                                    t.setExponentVolume(n),
                                    t.setExponentVolume(n, ij.V.TRAILER),
                                    a && t.setExponentVolume(n, a));
                                let v = t.getState(a).queueState.currentEntity.onChange((e) => {
                                        let t = null == e ? void 0 : e.context.data.type,
                                            a = null == e ? void 0 : e.context.data.meta.id,
                                            r = null == e ? void 0 : e.entity;
                                        (r && i.setEntityMeta(r), t && i.setContextType(t), a && i.setContextId(a));
                                    }),
                                    y = t.getState(a).playerState.status.onChange((e) => {
                                        e && i.setStatus(e);
                                    }),
                                    p = t.getState(a).currentContext.onChange(() => {
                                        var e, n, h, v, y, p;
                                        if ((null == o || o(), null == l || l(), null == d || d(), null == u || u(), null == c || c(), r)) {
                                            let e = null != (p = s.get(iH.c.YmPlayerRepeatMode)) ? p : sl.pM.NONE;
                                            t.setRepeatMode(e, a);
                                            let r = !!s.get(iH.c.YmPlayerShuffle);
                                            t.setShuffle(r, a);
                                        }
                                        ((o =
                                            null == (e = t.getState(a).currentContext.value)
                                                ? void 0
                                                : e.availableActions.moveBackward.onChange((e) => {
                                                      i.setCanMoveBackward(!!e);
                                                  })),
                                            (l =
                                                null == (n = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : n.availableActions.moveForward.onChange((e) => {
                                                          i.setCanMoveForward(!!e);
                                                      })),
                                            (d =
                                                null == (h = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : h.availableActions.repeat.onChange((e) => {
                                                          'boolean' == typeof e && i.setCanChangeRepeatMode(e);
                                                      })),
                                            (u =
                                                null == (v = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : v.availableActions.shuffle.onChange((e) => {
                                                          'boolean' == typeof e && i.setCanShuffle(e);
                                                      })),
                                            (c =
                                                null == (y = t.getState(a).currentContext.value)
                                                    ? void 0
                                                    : y.availableActions.speed.onChange((e) => {
                                                          'boolean' == typeof e && (i.setCanSpeed(e), e || t.setSpeed(1, a));
                                                      })));
                                    }),
                                    m =
                                        null == (e = t.getState(a).playerState)
                                            ? void 0
                                            : e.progress.onChange((e) => {
                                                  e && (i.setPosition(e.position), i.setDuration(e.duration));
                                              }),
                                    f = t.getState(a).playerState.volume.onChange(() => {
                                        let e = t.getState(a).playerState.exponentVolume.value;
                                        (i.setVolume(e), r && s.set(iH.c.YmPlayerVolume, e, { expires: 365 }));
                                    }),
                                    g = t.getState(a).queueState.repeat.onChange((e) => {
                                        e && (i.setRepeatMode(e), r && s.set(iH.c.YmPlayerRepeatMode, e, { expires: 365 }));
                                    }),
                                    b = t.getState(a).queueState.shuffle.onChange((e) => {
                                        'boolean' == typeof e && (i.setShuffle(e), r && s.set(iH.c.YmPlayerShuffle, e, { expires: 365 }));
                                    });
                                return () => {
                                    (null == v || v(),
                                        null == y || y(),
                                        null == p || p(),
                                        null == f || f(),
                                        null == g || g(),
                                        null == d || d(),
                                        null == u || u(),
                                        null == b || b(),
                                        null == m || m(),
                                        null == o || o(),
                                        null == l || l(),
                                        null == c || c());
                                };
                            }, [a, t, i, s, r]);
                        })({ sonata: en, playbackId: s ? ij.V.PROMO_LANDING : void 0, withStorage: !s, sonataState: s && (null == b ? void 0 : b.state) ? b.state : l }));
                    let eo = (0, O.useCallback)(() => {
                        if (!h.isAuthorized || f.isFreeDesktopUser || X || f.limitedFreePlayback) return tK.e.PREVIEW;
                        if (f.isFreeWebUser) return tK.e.EFFICIENT;
                        let e = S.get(iH.c.YmPlayerQuality);
                        if (e) {
                            if (Object.values(iU).includes(e)) {
                                let t = (function (e) {
                                    switch (e) {
                                        case iU.HQ_PLUS:
                                            return tK.e.HIGH_QUALITY;
                                        case iU.HQ:
                                            return tK.e.BALANCED;
                                        case iU.NQ:
                                        case iU.LQ:
                                            return tK.e.EFFICIENT;
                                        default:
                                            return tK.e.BALANCED;
                                    }
                                })(e);
                                return (S.set(iH.c.YmPlayerQuality, t, { expires: 365 }), t);
                            }
                            return e;
                        }
                        return (S.set(iH.c.YmPlayerQuality, tK.e.BALANCED, { expires: 365 }), tK.e.BALANCED);
                    }, [S, f.isFreeDesktopUser, f.isFreeWebUser, f.limitedFreePlayback, h.isAuthorized, X]);
                    return (
                        (0, O.useEffect)(
                            () => (
                                s &&
                                    (null == en || en.stop(),
                                    Object.values(ij.V).forEach((e) => {
                                        e !== ij.V.PROMO_LANDING && (null == en || en.stop(e));
                                    })),
                                () => {
                                    s && (null == en || en.stop(ij.V.PROMO_LANDING));
                                }
                            ),
                            [en, s],
                        ),
                        (0, O.useEffect)(() => {
                            s || (j.setQuality(eo()), l.setQuality(eo()));
                        }, [j, eo, l, s]),
                        (0, O.useEffect)(() => {
                            let e = S.get(iH.c.CrossFadeMode),
                                t = !!M && (null == e || e);
                            (S.set(iH.c.CrossFadeMode, t, { expires: 365 }), (j.isCrossfadeEnabled.value = t));
                        }, [j, l, S, M]),
                        (0, O.useEffect)(() => {
                            (0, iS.Bx)(S, sE);
                        }, [S]),
                        (0, D.jsx)(iG.c.Provider, {
                            value: j,
                            children: (0, D.jsxs)(iA.G.Provider, {
                                value: en,
                                children: [
                                    (0, D.jsx)(i_, {}),
                                    (0, D.jsx)(i2, { sonata: en }),
                                    (0, D.jsx)(iY.W.Provider, { value: Z, children: (0, D.jsxs)(ss, { children: [(0, D.jsx)(i0, {}), r] }) }),
                                ],
                            }),
                        })
                    );
                },
                sP = (0, M.PA)((e) => {
                    let { children: t, quality: a, ...r } = e,
                        i = iw();
                    return (0, D.jsx)(O.Suspense, {
                        fallback: (0, D.jsx)(i8.AppSuspenseLoader, {}),
                        children: (0, D.jsx)(iZ, { audioLoader: i, children: (0, D.jsx)(sS, { quality: a, ...r, children: t }) }),
                    });
                });
        },
        92632: (e, t, a) => {
            'use strict';
            a.d(t, { SlamProvider: () => L });
            var r = a(88800),
                i = a(84961),
                s = a(53548),
                n = a(74648),
                o = a(30282),
                l = a(23797),
                d = a(35723),
                u = a(36217),
                c = a(96820),
                h = a(29993),
                v = a(52300),
                y = a(29504),
                p = a(59304),
                m = a(34948),
                f = a.n(m);
            let g = (e) => {
                let { message: t } = e;
                return (0, r.jsx)(p.$, {
                    cover: (0, r.jsx)(v.I, { variant: 'unavailable', size: 'xs', className: f().icon }),
                    message: (0, r.jsx)(y.HL, { className: f().message, variant: 'div', type: 'controls', size: 'm', children: t }),
                    coverRadius: 's',
                });
            };
            var b = a(63771),
                E = a(99305),
                S = a(58977);
            let P = { 51: '1-50', 101: '51-100', 201: '101-200', 301: '201-300' };
            var A = a(4086),
                _ = a(41928),
                k = a(29595),
                I = a(74965),
                C = a(70787),
                R = a(12149),
                T = a(71978),
                x = a(43506),
                D = a(24609),
                w = a(7748),
                M = a(72288),
                O = a(97956),
                N = a(15253);
            let F = !0,
                L = (0, i.PA)((e) => {
                    var t, a, i;
                    let { children: v } = e,
                        { slam: y, user: p, experiments: m, library: f, fullscreenPlayer: L } = (0, M.g)(),
                        q = (0, b.j)(),
                        V = (0, T.j)(),
                        B = (0, _.N)(),
                        U = B.get(A.U2),
                        K = B.get(A.vg),
                        W = (0, w.g)(),
                        { notify: j } = (0, I.l)(),
                        G = (0, h.c)((e) => {
                            y.setNetworkStatus(e);
                        }),
                        Y = (0, h.c)((e) => {
                            let { id: t, state: a } = e;
                            (y.setTrack(t, a),
                                a.loadingState === c.DT.DOWNLOAD_FAILED &&
                                    j((0, r.jsx)(g, { message: (0, r.jsx)(n.A, { id: 'offline.track-download-error' }) }), {
                                        containerId: L.isOpened ? k.u.FULLSCREEN_ERROR : k.u.ERROR,
                                    }));
                        }),
                        z = (0, h.c)((e) => {
                            y.setTracks(e);
                        });
                    return (
                        p.account.data.uid &&
                            p.hasPlus &&
                            V.init({
                                userConfig: { uid: p.account.data.uid },
                                resources: { tracksResource: B.get(A.Oo), getFileInfoResource: B.get(A.qT), availabilityResource: B.get(A.$5) },
                                downloaderVariables: { maxConcurrentDownloads: 5, getQuality: () => (0, l.i)({ productQuality: null == W ? void 0 : W.quality.value }) },
                                featureFlags: { entities: !0 },
                                tracksControllerVariables: { requestTrackChunkSize: 100 },
                                trackDownloadTaskParams: {
                                    secretKey: (0, o.Ef)(B.get(A.V4), (0, R.u)()),
                                    transport: u.o.ENCRAW,
                                    variables: { chunkSize: 1048576, coverSize: 1e3, codecs: d.iy },
                                },
                            }),
                        // for PulseSync: BEGIN register the native offline downloader for addon operations
                        (0, s.useEffect)(() => {
                            const controller = V.tracksController;
                            const tracks = V.store?.tracks;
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
                        }, [V.tracksController, V.store?.tracks, p.account.data.uid, p.hasPlus, p.isAuthorized, y.isOfflineModeEnabled]),
                        // for PulseSync: END register the native offline downloader for addon operations
                        (0, s.useEffect)(() => {
                            if (F) {
                                var e;
                                (null == (e = V.tracksController) ||
                                    e.getTracksCount().then((e) => {
                                        let t = ((e) => {
                                            if (0 === e) return '0';
                                            if (e > 300) return '>300';
                                            for (let t of Object.keys(P)) if (e < Number(t)) return P[Number(t)];
                                        })(e);
                                        t && K.count({ [E.x.TRACKS_COUNT]: t }, S.l);
                                    }),
                                    (F = !1));
                            }
                        }, [K, V.tracksController]),
                        (0, s.useEffect)(() => {
                            if (!q.isActive && !q.isLoading && void 0 !== p.puid && !m.checkExperiment(O.z.WebNextOfflineDegradation, 'default')) {
                                var e, t;
                                let a = null == (e = m.getExperiment(O.z.WebNextOfflineDegradation)) ? void 0 : e.group,
                                    r = ''.concat(N.c.OfflineDegradation, '_').concat(p.puid),
                                    i = U.get(r);
                                a && a !== i && (null == (t = V.tracksController) || t.clearAll(), U.set(r, a));
                            }
                        }, [q.isActive, q.isLoading, m, U, V, p.puid]),
                        (0, s.useEffect)(() => {
                            var e, t, a;
                            return (
                                null == (e = V.store) || e.tracks.events.on(c.je.ENTITY_CHANGED, Y),
                                null == (t = V.store) || t.tracks.events.on(c.je.STATE_CHANGED, z),
                                null == (a = V.tracksController) || a.initState(),
                                () => {
                                    var e, t;
                                    (null == (e = V.store) || e.tracks.events.off(c.je.ENTITY_CHANGED, Y),
                                        null == (t = V.store) || t.tracks.events.off(c.je.STATE_CHANGED, z));
                                }
                            );
                        }, [Y, z, null == (t = V.store) ? void 0 : t.tracks.events, V.tracksController]),
                        (0, s.useEffect)(() => {
                            var e;
                            return (
                                null == (e = V.network) || e.subscribe(G),
                                () => {
                                    var e;
                                    null == (e = V.network) || e.unsubscribe(G);
                                }
                            );
                        }, [G, V.network, null == (a = V.network) ? void 0 : a.subscribe, null == (i = V.network) ? void 0 : i.unsubscribe]),
                        (0, s.useEffect)(() => {
                            if (q.isActive) return;
                            let e = (0, C.g)(U);
                            y.setOfflineMode(e);
                        }, [q.isActive, U, y]),
                        (0, s.useEffect)(() => {
                            p.account.isNeededToLoad || p.account.isLoading || q.checkDownloads();
                        }, [q, V.tracksController, p.account.isNeededToLoad, p.account.isLoading]),
                        (0, s.useEffect)(() => {
                            p.isAuthorized && !y.isOfflineModeEnabled && (f.isNeededToLoad || f.isRejected) && f.getData();
                        }, [f, y.isOfflineModeEnabled, p.isAuthorized]),
                        (0, r.jsx)(x.h.Provider, { value: V.artistsController, children: (0, r.jsx)(D.m.Provider, { value: V.playlistsController, children: v }) })
                    );
                });
        },
        94746: (e, t, a) => {
            'use strict';
            var r;
            (a.d(t, { p: () => r }),
                (function (e) {
                    ((e.SKIPPED = 'SKIPPED'), (e.NEXT = 'NEXT'), (e.FROM_QUEUE = 'FROM_QUEUE'), (e.OTHER = 'OTHER'));
                })(r || (r = {})));
        },
        97854: (e, t, a) => {
            'use strict';
            (a.d(t, { RumScript: () => r }), a(88800));
            let r = (e) => {
                let { nonce: t, requestId: a, assetPrefix: r, rumSettings: i } = e;
                return null;
            };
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
                4389, 4146, 4505, 6488, 9904, 438, 2828, 6706, 4771, 4487, 3075, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 2837, 1223, 9907, 6602, 1782, 5973, 4618,
                4732, 9087, 1598, 6719, 1928, 943, 9124, 9934, 1372, 6820, 5638, 389, 3492, 8128, 1625, 3357, 617, 867, 763, 2670, 7358,
            ],
            () => e((e.s = 33629)),
        ),
            (_N_E = e.O()));
    },
]);

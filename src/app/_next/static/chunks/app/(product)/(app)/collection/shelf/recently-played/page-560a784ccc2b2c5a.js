(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2995, 6363],
    {
        4044: (e) => {
            e.exports = {
                root: 'NotificationReloadBlocks_root__qNd_1',
                important: 'NotificationReloadBlocks_important__QsAfb',
                text: 'NotificationReloadBlocks_text__TN_U0',
                icon: 'NotificationReloadBlocks_icon__vVN__',
                button: 'NotificationReloadBlocks_button__uXYiL',
                message: 'NotificationReloadBlocks_message__uQ1hC',
            };
        },
        4682: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionShelfRecentlyPlayedPage: () => z });
            var r = s(88800),
                o = s(65724),
                a = s(84961),
                n = s(53548),
                i = s(50987),
                l = s(74648),
                c = s(17392),
                d = s(29993),
                u = s(29504),
                h = s(99279),
                m = s(69630),
                _ = s(76843),
                g = s(46422),
                p = s(44230),
                v = s(37670),
                x = s(6668),
                f = s(72288),
                y = s(98644),
                k = s(54320),
                b = s(86790),
                j = s(60266),
                S = s(93317),
                N = s(93015),
                w = s(79418),
                C = s(71104),
                R = s(95259),
                P = s(40068),
                L = s(31582),
                q = s.n(L);
            let z = (0, a.PA)(() => {
                let {
                        settings: { isMobile: e },
                        collection: { shelfRecentlyPlayed: t },
                    } = (0, f.g)(),
                    { contentScrollRef: s, setContentScrollRef: a } = (0, p.g)(),
                    L = (0, g.W)(),
                    { formatMessage: z } = (0, i.A)(),
                    A = (0, x.w)(),
                    E = (0, d.c)((e) => {
                        t.getData({ page: e, pageSize: C.c });
                    });
                (0, k.X)(t.pagesLoader, E);
                let H = (0, n.useMemo)(() => ({ Footer: () => (0, r.jsx)(j.A, { children: (0, r.jsx)(b.w, { className: q().footer }) }) }), []),
                    T = t.isShimmerVisible ? 20 : t.items.length;
                return ((0, n.useEffect)(
                    () => () => {
                        t.reset();
                    },
                    [t],
                ),
                (0, v.J)(t.isResolved),
                t.isNeededToLoad && (0, n.use)(t.getData({ pageSize: C.c })),
                t.isRejected)
                    ? (0, r.jsx)(h.SomethingWentWrong, {})
                    : t.isEmpty
                      ? (0, r.jsx)(P.F, { title: z({ id: 'error-messages.empty-shelf-page-title' }) })
                      : (0, r.jsx)(m.h, {
                            scrollElement: s,
                            outerTitle: z({ id: 'podcast.shelf-recently-played-title' }),
                            children: (0, r.jsxs)('div', {
                                className: q().root,
                                'data-test-id': c.Xk.collection.COLLECTION_SHELF_RECENTLY_PLAYED_PAGE,
                                children: [
                                    (0, r.jsx)(S.Y, {
                                        variant: S.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: L.canBack,
                                        children: (0, r.jsx)(u.DZ, {
                                            variant: 'h2',
                                            weight: 'bold',
                                            size: 'xl',
                                            lineClamp: 1,
                                            children: (0, r.jsx)(l.A, { id: 'podcast.shelf-recently-played-title' }),
                                        }),
                                    }),
                                    (0, r.jsx)(w.$, {
                                        className: (0, o.$)(q().scrollContainer, q().important),
                                        customComponents: H,
                                        itemContentCallback: (e) => {
                                            let s = t.items[e];
                                            if (!s) return (0, r.jsx)(N.D, { variant: y.X.PLAYLIST, isActive: !0 }, e);
                                            let o = (0, R.T)(s, t.typeForFrom);
                                            return (0, r.jsx)(
                                                _.K,
                                                {
                                                    track: s.track,
                                                    playContextParams: A(e, { contextData: o, queueParams: { entityId: s.track.id, index: e } }),
                                                    withPodcastName: !0,
                                                },
                                                e,
                                            );
                                        },
                                        initialItemCount: T,
                                        totalCount: T,
                                        onGetDataByPage: E,
                                        pageSize: C.c,
                                        totalRequests: t.requestsCount,
                                        listClassName: q().content,
                                        itemClassName: q().item,
                                        handleRef: a,
                                        context: { listAriaLabel: z({ id: 'podcast.shelf-recently-played-title' }) },
                                        isMobileLayout: e,
                                        useWindowScroll: e,
                                    }),
                                ],
                            }),
                        });
            });
        },
        4795: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => a });
            var r = s(72288),
                o = s(97956);
            let a = () => {
                var e, t;
                let {
                    user: s,
                    settings: { browserInfo: a },
                    experiments: n,
                } = (0, r.g)();
                return (
                    !(null == a ? void 0 : a.isTouch) &&
                    s.isAuthorized &&
                    !s.hasPlus &&
                    (null == (t = n.getExperiment(o.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        6668: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => a });
            var r = s(53548),
                o = s(29993);
            let a = () => {
                let e = (0, r.useRef)(new Map());
                return (
                    (0, r.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, o.c)((t, s) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, s), s)))
                );
            };
        },
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => m });
            var r = s(88800),
                o = s(74648),
                a = s(58390),
                n = s(17392),
                i = s(29993),
                l = s(96817),
                c = s(29504),
                d = s(99890),
                u = s(4086),
                h = s(41928);
            let m = (e) => {
                let { size: t = 'm', variant: s = 'default', color: m = 'primary', withRipple: _ = !0, buttonText: g, isBlock: p, key: v, className: x } = e,
                    f = (0, a.useRouter)(),
                    y = (0, h.N)().get(u.QG),
                    k = (0, i.c)(() => {
                        y.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), f.push(y.authorizationUrl));
                    });
                return (0, r.jsx)(
                    l.$,
                    {
                        onClick: k,
                        className: x,
                        isBlock: p,
                        color: m,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: g || (0, r.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(o.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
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
        9492: (e, t, s) => {
            'use strict';
            s.d(t, { L: () => _ });
            var r = s(88800),
                o = s(65724),
                a = s(53548),
                n = s(50987),
                i = s(74648),
                l = s(96817),
                c = s(52300),
                d = s(29504),
                u = s(59304),
                h = s(4044),
                m = s.n(h);
            let _ = (e) => {
                let { reloadBlocks: t, closeToast: s } = e,
                    h = (0, a.useRef)(null),
                    { formatMessage: _ } = (0, n.A)();
                (0, a.useEffect)(() => {
                    var e;
                    null == (e = h.current) || e.focus();
                }, []);
                let g = (0, a.useMemo)(
                    () =>
                        (0, r.jsxs)('div', {
                            className: m().message,
                            children: [
                                (0, r.jsx)(d.HL, {
                                    className: m().text,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: (0, r.jsx)(i.A, { id: 'error-messages.error-load-part-page' }),
                                }),
                                (0, r.jsx)(l.$, {
                                    ref: h,
                                    className: m().button,
                                    onClick: t,
                                    variant: 'text',
                                    'aria-label': _({ id: 'interface-actions.reload-part-page' }),
                                    icon: (0, r.jsx)(c.I, { variant: 'reset', size: 'xxs', className: m().icon }),
                                }),
                            ],
                        }),
                    [_, t],
                );
                return (0, r.jsx)(u.$, { className: (0, o.$)(m().root, m().important), message: g, closeToast: s });
            };
        },
        16348: (e) => {
            e.exports = {
                root: 'CollectionShelfPageEmpty_root__KrMco',
                iconBackground: 'CollectionShelfPageEmpty_iconBackground__limUg',
                title: 'CollectionShelfPageEmpty_title__cwF4m',
                button: 'CollectionShelfPageEmpty_button___uzMX',
            };
        },
        16434: (e) => {
            e.exports = {
                root: 'VirtualScroll_root__pCptn',
                root_scrolling: 'VirtualScroll_root_scrolling__dsQ6K',
                root_notScrolling: 'VirtualScroll_root_notScrolling__x4qdd',
                scroller_withFooter: 'VirtualScroll_scroller_withFooter__ntDaU',
                scroller_withHeader: 'VirtualScroll_scroller_withHeader__9yzCK',
                scroller_withForceScroll: 'VirtualScroll_scroller_withForceScroll__w7q1L',
            };
        },
        28914: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 4682)));
        },
        31582: (e) => {
            e.exports = {
                root: 'CollectionShelfRecentlyPlayedPage_root__1eSLj',
                footer: 'CollectionShelfRecentlyPlayedPage_footer__5pPcU',
                scrollContainer: 'CollectionShelfRecentlyPlayedPage_scrollContainer__2ErJI',
                important: 'CollectionShelfRecentlyPlayedPage_important___ajYP',
                content: 'CollectionShelfRecentlyPlayedPage_content__p4qEp',
                item: 'CollectionShelfRecentlyPlayedPage_item__gQR_c',
            };
        },
        37670: (e, t, s) => {
            'use strict';
            s.d(t, { J: () => a });
            var r = s(53548);
            s(30282);
            var o = s(58390);
            let a = (e) => {
                let t = (0, o.usePathname)(),
                    [s, a] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !s && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), a(!0));
                    }, [e, s, t]));
            };
        },
        40068: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => m });
            var r = s(88800),
                o = s(84961),
                a = s(74648),
                n = s(96817),
                i = s(52300),
                l = s(29504),
                c = s(4370),
                d = s(78940),
                u = s(16348),
                h = s.n(u);
            let m = (0, o.PA)((e) => {
                let { title: t } = e,
                    s = (0, d.Z)(c.Z.nonMusic.href);
                return (0, r.jsxs)('div', {
                    className: h().root,
                    children: [
                        (0, r.jsx)('div', { className: h().iconBackground, children: (0, r.jsx)(i.I, { variant: 'like', size: 'l' }) }),
                        (0, r.jsx)(l.DZ, { className: h().title, variant: 'h3', size: 'xs', children: t }),
                        (0, r.jsx)(n.$, {
                            onClick: s,
                            className: h().button,
                            role: 'link',
                            color: 'secondary',
                            size: 's',
                            radius: 'xxxl',
                            children: (0, r.jsx)(l.HL, {
                                type: 'controls',
                                variant: 'span',
                                size: 'm',
                                children: (0, r.jsx)(a.A, { id: 'error-messages.empty-shelf-liked-page-link' }),
                            }),
                        }),
                    ],
                });
            });
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        54320: (e, t, s) => {
            'use strict';
            s.d(t, { X: () => d });
            var r = s(88800),
                o = s(53548),
                a = s(29993),
                n = s(9492),
                i = s(29595),
                l = s(74965),
                c = s(74773);
            let d = (e, t) => {
                let { notify: s, dismiss: d } = (0, l.l)(),
                    u = (0, o.useRef)(void 0),
                    h = (0, a.c)(() => {
                        var s;
                        (d({ notificationId: u.current }), (u.current = 0));
                        let r = [...(null != (s = e.lastRejectedPagesList) ? s : [])].reverse().filter((t) => {
                            var s;
                            return (null == (s = e.pageStates) ? void 0 : s[t]) === c.G.REJECT;
                        });
                        (e.resetRejectedPagesState(),
                            r.forEach((e) => {
                                t(e);
                            }));
                    });
                (0, o.useEffect)(() => {
                    e.rejectedPagesCount > 0 && !u.current && (u.current = s((0, r.jsx)(n.L, { reloadBlocks: h }), { containerId: i.u.ERROR, autoClose: !1 }));
                }, [d, h, s, e.rejectedPagesCount]);
            };
        },
        56446: (e, t, s) => {
            'use strict';
            s.d(t, { k: () => u });
            var r = s(88800),
                o = s(53548),
                a = s(50987),
                n = s(17392),
                i = s(96817),
                l = s(52300),
                c = s(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: s,
                            size: o,
                            radius: d,
                            iconSize: u,
                            disabled: h,
                            onClick: m,
                            iconClassName: _,
                            className: g,
                            forwardRef: p,
                            style: v,
                            children: x,
                        } = e,
                        { formatMessage: f } = (0, a.A)(),
                        y = f({ id: 'trailer.button-aria-label' });
                    return (0, r.jsx)(i.$, {
                        className: g,
                        color: 'secondary',
                        radius: d,
                        size: o,
                        variant: t,
                        withRipple: s,
                        flexIcon: !0,
                        'aria-label': y,
                        onClick: m,
                        ref: p,
                        icon: (0, r.jsx)(l.I, { variant: 'trailer', size: u, className: _ }),
                        disabled: h,
                        'data-intersection-property-id': c.N,
                        style: v,
                        'data-test-id': n.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, o.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => g });
            var r = s(88800),
                o = s(84961),
                a = s(58390),
                n = s(65724),
                i = s(74648),
                l = s(29504),
                c = s(7628),
                d = s(42674),
                u = s.n(d);
            let h = (0, o.PA)(() =>
                (0, r.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, r.jsx)(l.DZ, {
                            className: (0, n.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, r.jsx)(i.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(l.HL, {
                            className: (0, n.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, r.jsx)(i.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var m = s(4370),
                _ = s(72288);
            let g = (0, o.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: o } = (0, _.g)();
                return o.isAuthorized ? t : (s && (0, a.redirect)(m.Z.main.href), (0, r.jsx)(h, {}));
            });
        },
        66363: (e, t, s) => {
            'use strict';
            s.d(t, { NS: () => a, Nh: () => o, xW: () => n });
            var r = s(9519);
            let o = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class a {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, r._)(this, 'beforeRetryHook', (e, t) => {
                            let s = e.cause;
                            if (o(s)) {
                                var r, a, n, i, l, c, d, u, h, m, _, g, p, v;
                                let o = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (r = s.request) ? void 0 : r.method) || (null == (a = s.options) ? void 0 : a.method),
                                        url: (null == (n = s.request) ? void 0 : n.url) || (null == (i = s.options) ? void 0 : i.url),
                                        headers: this.getHeaders((null == (l = s.request) ? void 0 : l.headers) || (null == (c = s.options) ? void 0 : c.headers)),
                                        body: (null == (d = s.request) ? void 0 : d.json) || (null == (u = s.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== s.response &&
                                    (o.response = {
                                        statusCode: s.response.statusCode,
                                        headers: this.getHeaders(s.response.headers),
                                        time: null == (v = s.response.timings) || null == (p = v.phases) ? void 0 : p.total,
                                    });
                                let x = this.getUrl((null == (h = s.request) ? void 0 : h.url) || (null == (m = s.options) ? void 0 : m.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (_ = s.request) ? void 0 : _.method) || (null == (g = s.options) ? void 0 : g.method), ' ')
                                        .concat(x.origin, ' ')
                                        .concat(x.pathname)
                                        .concat(x.search),
                                    o,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, r._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, s;
                                let r = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(r.origin, ' ')
                                        .concat(r.pathname)
                                        .concat(r.search),
                                    {
                                        request: { method: e.request.method, url: e.url, headers: this.getHeaders(e.request.headers), body: e.request.body },
                                        response: {
                                            statusCode: e.statusCode || e.status,
                                            headers: this.getHeaders(e.headers),
                                            time: null == (s = e.timings) || null == (t = s.phases) ? void 0 : t.total,
                                        },
                                    },
                                );
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (o(t)) {
                                var s, r, a, n, i, l, c, d, u, h, m, _, g, p;
                                let o = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (s = t.request) ? void 0 : s.method) || (null == (r = t.options) ? void 0 : r.method),
                                        url: (null == (a = t.request) ? void 0 : a.url) || (null == (n = t.options) ? void 0 : n.url),
                                        headers: this.getHeaders((null == (i = t.request) ? void 0 : i.headers) || (null == (l = t.options) ? void 0 : l.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (o.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (p = t.response.timings) || null == (g = p.phases) ? void 0 : g.total,
                                    });
                                let v = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (h = t.options) ? void 0 : h.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (m = t.request) ? void 0 : m.method) || (null == (_ = t.options) ? void 0 : _.method), ' ')
                                        .concat(v.origin, ' ')
                                        .concat(v.pathname)
                                        .concat(v.search, ', reason: ')
                                        .concat(e.name),
                                    o,
                                );
                            } else
                                this.logger.error('[Resource] Request failed (unknown), reason: '.concat(e.name), {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                            return e;
                        }),
                        (this.logger = e));
                }
            }
            (s(35412), s(69629));
            let n = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
        },
        71104: (e, t, s) => {
            'use strict';
            s.d(t, { c: () => r });
            let r = 20;
        },
        79418: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => p });
            var r = s(88800),
                o = s(65724),
                a = s(61013),
                n = s(53548);
            let i = (e) => {
                    let { style: t, forwardRef: s, context: o, ...a } = e,
                        n = (null == o ? void 0 : o.listAriaLabel) || void 0,
                        i = (null == o ? void 0 : o.listRole) || 'region';
                    return (0, r.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: i, 'aria-label': n, style: { ...t }, ref: s, ...a });
                },
                l = (0, n.forwardRef)((e, t) => (0, r.jsx)(i, { forwardRef: t, ...e }));
            var c = s(16434),
                d = s.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: s, withFooter: a, withHeader: n, withForceScroll: i, ...l } = e;
                    return (0, r.jsx)('div', {
                        className: (0, o.$)(d().scroller, { [d().scroller_withFooter]: a, [d().scroller_withHeader]: n, [d().scroller_withForceScroll]: i }),
                        style: { ...t },
                        ref: s,
                        ...l,
                        tabIndex: -1,
                    });
                },
                h = (0, n.forwardRef)((e, t) => (0, r.jsx)(u, { forwardRef: t, ...e }));
            var m = s(55482),
                _ = s(75151);
            let g = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: s,
                            onRangeHandler: o,
                            debounceDurationInMs: a = 100,
                            totalCount: i = 0,
                            shouldTriggerRangeChangedOn: l = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [h, g] = (0, n.useState)(null),
                        p = (0, n.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == o || o(e), l.length > 0 && g(e), t && s)) {
                                        let r = Math.floor(e.endIndex / t) + 1,
                                            o = Math.floor(e.startIndex / t);
                                        for (let e = o; e < r; e++) s(e);
                                    }
                                }, a),
                            [a, o, t, s, l],
                        );
                    (0, n.useEffect)(() => {
                        l.length > 0 && h && p(h);
                    }, l);
                    let v = (0, n.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, a);
                    }, [c, a]);
                    return (0, r.jsx)(_.sN, { ref: d, rangeChanged: p, totalCount: i, endReached: v, ...u });
                },
                p = (e) => {
                    let {
                            className: t,
                            customComponents: s,
                            onGetDataByPage: i,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: _,
                            overscan: p = 700,
                            pageSize: v = 20,
                            totalCount: x,
                            totalRequests: f,
                            debounceDurationInMs: y,
                            initialItemCount: k,
                            minInitialItemCount: b = 20,
                            handleRef: j,
                            alwaysShowScrollbar: S = !1,
                            testId: N,
                            isMobileLayout: w = !1,
                            shouldTriggerRangeChangedOn: C,
                            ...R
                        } = e,
                        [P, L] = (0, n.useState)(!1),
                        q = (0, n.useMemo)(
                            () =>
                                (0, a.A)((e) => {
                                    L(e);
                                }, 100),
                            [],
                        ),
                        z = (0, n.useMemo)(() => {
                            var e, t;
                            return w
                                ? {
                                      Scroller: h,
                                      List: null != (e = null == s ? void 0 : s.List) ? e : l,
                                      Item: null == s ? void 0 : s.Item,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: h,
                                      List: null != (t = null == s ? void 0 : s.List) ? t : l,
                                      Item: null == s ? void 0 : s.Item,
                                      Header: null == s ? void 0 : s.Header,
                                      Footer: null == s ? void 0 : s.Footer,
                                      ScrollSeekPlaceholder: null == s ? void 0 : s.ScrollSeekPlaceholder,
                                  };
                        }, [s, f, w]),
                        A = k ? Math.min(k, b) : void 0;
                    return (0, r.jsxs)('div', {
                        className: (0, o.$)(d().root, { [d().root_scrolling]: P || S, [d().root_notScrolling]: !P && !S }, t),
                        'data-test-id': N,
                        children: [
                            w && (null == s ? void 0 : s.Header) && s.Header(),
                            (0, r.jsx)(g, {
                                overscan: p,
                                components: z,
                                listClassName: _,
                                itemClassName: u,
                                isScrolling: q,
                                itemContent: m,
                                scrollerRef: j,
                                totalCount: x,
                                pageSize: v,
                                onPageHandler: i,
                                onRangeHandler: c,
                                debounceDurationInMs: y,
                                initialItemCount: A,
                                shouldTriggerRangeChangedOn: C,
                                ...R,
                            }),
                            w && (null == s ? void 0 : s.Footer) && s.Footer(),
                        ],
                    });
                };
        },
        95259: (e, t, s) => {
            'use strict';
            s.d(t, { T: () => a });
            var r,
                o = s(18593);
            !(function (e) {
                ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'));
            })(r || (r = {}));
            let a = (e, t) => {
                var s, a;
                return e.type === r.ALBUM
                    ? { type: o.K.Album, meta: { id: (null == (a = e.album) ? void 0 : a.id) || 0 }, from: t || '' }
                    : { type: o.K.Playlist, meta: { id: (null == (s = e.playlist) ? void 0 : s.id) || '' }, from: t || '' };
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
        99279: (e, t, s) => {
            'use strict';
            s.d(t, { SomethingWentWrong: () => P });
            var r = s(88800),
                o = s(65724),
                a = s(84961),
                n = s(53548),
                i = s(74648);
            s(30282);
            var l = s(7356),
                c = s(15816),
                d = s(94159),
                u = s(65338),
                h = s(96817),
                m = s(52300),
                _ = s(29504),
                g = s(44230),
                p = s(4370),
                v = s(72288),
                x = s(97956),
                f = s(56248),
                y = s(90688),
                k = s(78940);
            let b = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var j = s(96856),
                S = s.n(j);
            let N = (0, a.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: a } = e,
                    { slam: n } = (0, v.g)(),
                    { contentRef: l } = (0, g.g)(),
                    c = (0, k.Z)(p.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, o.$)(S().root, t),
                    children: [
                        s &&
                            (0, r.jsx)(f.L, {
                                withBackwardFallback: '/',
                                className: (0, o.$)(S().navigation, { [S().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: a,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, o.$)(S().content, { [S().content_shrink]: !s }),
                            children: [
                                (0, r.jsx)(y._V, { className: S().image, src: b.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: S().message,
                                    children: [
                                        (0, r.jsx)(_.DZ, {
                                            className: S().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(i.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(_.HL, {
                                            className: S().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(i.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, r.jsx)(h.$, {
                                        className: S().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(_.HL, {
                                            className: S().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(i.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var w = s(9184),
                C = s.n(w);
            let R = (0, a.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: a } = e,
                        u = (0, n.useContext)(v.P),
                        { contentRef: y } = (0, g.g)(),
                        k = null == u ? void 0 : u.experiments.checkExperiment(x.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let b = (0, d.I)(),
                        j = (0, n.useCallback)(() => {
                            (b({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = p.Z.main.href));
                        }, [b]);
                    return k
                        ? (0, r.jsx)(N, { className: t, withBackwardControl: s, onBack: a })
                        : (0, r.jsxs)('div', {
                              className: (0, o.$)(C().root, t),
                              children: [
                                  s &&
                                      (0, r.jsx)(f.L, {
                                          withBackwardFallback: '/',
                                          className: (0, o.$)(C().navigation, { [C().navigation_desktop]: !y }),
                                          withForwardControl: !1,
                                          onBackwardClick: a,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, o.$)(C().content, { [C().content_shrink]: !s }),
                                      children: [
                                          (0, r.jsx)(m.I, { className: C().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(_.DZ, {
                                              className: (0, o.$)(C().title, C().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(i.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(_.HL, {
                                              className: (0, o.$)(C().text, C().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(i.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(h.$, {
                                              onClick: j,
                                              className: C().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(_.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(i.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                P = (e) =>
                    (0, r.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(R, { ...e }),
                    });
            P.displayName = 'SomethingWentWrong';
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => a, UC: () => n, dM: () => i, uV: () => l });
            var r = s(89916),
                o = s(66363);
            let a = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                i = (e) => {
                    if (!(e instanceof r.m5) || !(0, o.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, o.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                l = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                2828, 9904, 5047, 4988, 8809, 1191, 4829, 8546, 5213, 8735, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 7846, 4732,
                9087, 1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 8979, 818, 7053, 763, 2670, 7358,
            ],
            () => e((e.s = 28914)),
        ),
            (_N_E = e.O()));
    },
]);

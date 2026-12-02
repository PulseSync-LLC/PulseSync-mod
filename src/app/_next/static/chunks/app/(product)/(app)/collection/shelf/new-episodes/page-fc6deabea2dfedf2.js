(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5646, 6363],
    {
        4364: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionShelfNewEpisodesPage: () => D });
            var n = s(88800),
                r = s(84961),
                o = s(53548),
                i = s(58390),
                a = s(17392),
                l = s(29993),
                c = s(66719),
                d = s(29504),
                u = s(99279),
                p = s(69630),
                h = s(46422),
                m = s(44230),
                g = s(37670),
                _ = s(72288),
                x = s(86790),
                v = s(60266),
                y = s(93317),
                f = s(65724),
                b = s(74648),
                E = s(18593),
                j = s(96817),
                k = s(52300),
                S = s(76843),
                N = s(4370),
                O = s(78940),
                w = s(98644),
                T = s(93015),
                C = s(81013),
                I = s.n(C);
            let A = (0, r.PA)(() => {
                let {
                        sonataState: e,
                        collection: {
                            shelf: { newEpisodes: t },
                        },
                    } = (0, _.g)(),
                    s = (0, O.Z)(N.Z.nonMusic.href),
                    r = (0, o.useMemo)(() => {
                        var s;
                        return null == (s = t.tracks)
                            ? void 0
                            : s.map((s, r) =>
                                  (0, n.jsx)(
                                      S.K,
                                      {
                                          track: s,
                                          playContextParams: {
                                              contextData: { type: E.K.Album, meta: { id: s.entityId }, from: t.typeForFrom || '' },
                                              queueParams: { index: r, entityId: s.id },
                                              loadContextMeta: !0,
                                              entitiesData: e.unloadedEntitiesDataFromModels,
                                          },
                                          withPodcastName: !0,
                                      },
                                      s.entityId,
                                  ),
                              );
                    }, [t.tracks, t.typeForFrom, e.unloadedEntitiesDataFromModels]),
                    i = (0, o.useMemo)(
                        () =>
                            t.isEmpty
                                ? (0, n.jsx)(b.A, { id: 'error-messages.empty-shelf-new-episodes-title-no-tracks' })
                                : (0, n.jsx)(b.A, { id: 'error-messages.empty-shelf-new-episodes-title' }),
                        [t.isEmpty],
                    );
                return (t.isNeededToLoad && (0, o.use)(t.getData()), t.isLoading)
                    ? (0, n.jsx)(T.D, { variant: w.X.PLAYLIST, isActive: !0 })
                    : (0, n.jsxs)('div', {
                          className: (0, f.$)(I().root, { [I().root_emptyList]: t.isEmpty }),
                          children: [
                              r,
                              (0, n.jsxs)('div', {
                                  className: I().wrapper,
                                  children: [
                                      (0, n.jsx)('div', { className: I().iconBackground, children: (0, n.jsx)(k.I, { variant: 'like', size: 'l' }) }),
                                      (0, n.jsx)(d.DZ, { className: I().title, variant: 'h3', size: 'xs', children: i }),
                                      !t.isEmpty &&
                                          (0, n.jsx)(d.HL, {
                                              type: 'controls',
                                              variant: 'span',
                                              size: 'l',
                                              weight: 'normal',
                                              children: (0, n.jsx)(b.A, { id: 'error-messages.empty-shelf-new-episodes-text' }),
                                          }),
                                      (0, n.jsx)(j.$, {
                                          onClick: s,
                                          className: I().button,
                                          role: 'link',
                                          color: 'secondary',
                                          size: 's',
                                          radius: 'xxxl',
                                          children: (0, n.jsx)(d.HL, {
                                              type: 'controls',
                                              variant: 'span',
                                              size: 'm',
                                              children: (0, n.jsx)(b.A, { id: 'error-messages.empty-shelf-liked-page-link' }),
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      });
            });
            var R = s(43470),
                P = s.n(R);
            let D = (0, r.PA)(() => {
                let {
                        collection: {
                            shelf: { newEpisodes: e },
                        },
                    } = (0, _.g)(),
                    { contentScrollRef: t, setContentScrollRef: s } = (0, m.g)(),
                    r = (0, h.W)(),
                    f = (0, i.useRouter)(),
                    b = (0, l.c)(() => {
                        var t;
                        (null == (t = e.playlist) ? void 0 : t.uuid) && f.replace(e.playlist.url);
                    });
                return ((0, o.useEffect)(() => {
                    e.isResolved && e.withPlaylist && b();
                }, [e.isResolved, e.withPlaylist, b]),
                (0, o.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                (0, g.J)(e.isResolved),
                e.isRejected)
                    ? (0, n.jsx)(u.SomethingWentWrong, {})
                    : (0, n.jsxs)(p.h, {
                          scrollElement: t,
                          outerTitle: e.title,
                          children: [
                              (0, n.jsx)(y.Y, {
                                  variant: y.V.TEXT,
                                  withForwardControl: !1,
                                  withBackwardControl: r.canBack,
                                  children: (0, n.jsx)(d.DZ, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: e.title }),
                              }),
                              (0, n.jsxs)(c.N, {
                                  ref: s,
                                  containerClassName: P().scrollableContainer,
                                  className: P().root,
                                  'data-test-id': a.Xk.collection.COLLECTION_SHELF_NEW_EPISODES_PAGE,
                                  children: [(0, n.jsx)(A, {}), (0, n.jsx)(v.A, { children: (0, n.jsx)(x.w, { className: P().footer }) })],
                              }),
                          ],
                      });
            });
        },
        4795: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => o });
            var n = s(72288),
                r = s(97956);
            let o = () => {
                var e, t;
                let {
                    user: s,
                    settings: { browserInfo: o },
                    experiments: i,
                } = (0, n.g)();
                return (
                    !(null == o ? void 0 : o.isTouch) &&
                    s.isAuthorized &&
                    !s.hasPlus &&
                    (null == (t = i.getExperiment(r.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => h });
            var n = s(88800),
                r = s(74648),
                o = s(58390),
                i = s(17392),
                a = s(29993),
                l = s(96817),
                c = s(29504),
                d = s(99890),
                u = s(4086),
                p = s(41928);
            let h = (e) => {
                let { size: t = 'm', variant: s = 'default', color: h = 'primary', withRipple: m = !0, buttonText: g, isBlock: _, key: x, className: v } = e,
                    y = (0, o.useRouter)(),
                    f = (0, p.N)().get(u.QG),
                    b = (0, a.c)(() => {
                        f.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), y.push(f.authorizationUrl));
                    });
                return (0, n.jsx)(
                    l.$,
                    {
                        onClick: b,
                        className: v,
                        isBlock: _,
                        color: h,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: m,
                        'data-test-id': i.S7.UNAUTHORIZED_BUTTON,
                        children: g || (0, n.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, n.jsx)(r.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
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
        15816: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => p });
            var n = s(53548),
                r = s(32384),
                o = s(92009),
                i = s(90796),
                a = s(6890),
                l = s(62939),
                c = s(19025),
                d = s(58096),
                u = s(84429);
            let p = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: s, tab: o } = (0, d.j)(),
                    p = (0, n.useContext)(l.k)?.session,
                    { current: h } = (0, n.useRef)(Symbol()),
                    m = !!s,
                    g = (n) => {
                        if (!e || !p || !s?.pageId || void 0 === t || !m) return !1;
                        let i = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(o ?? a.Ve),
                        };
                        return (n ? p.open(h, () => (0, r.Fn)(e, i)) : p.close(h, () => (0, r.PO)(e, i)), !0);
                    },
                    [_, x] = (0, n.useState)(() => ({ session: p, send: g, opened: !1 })),
                    v = _;
                (_.session !== p && x((v = { session: p, send: g, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        m && void 0 !== t && (v.send = g);
                    }, [v, t, m, g]));
                let y = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        y(v, !0),
                        () => {
                            (v.opened && y(v, !1), v.session?.release(h));
                        }
                    ),
                    [h, v, y],
                ),
                    (0, n.useEffect)(() => {
                        y(v, !0);
                    }, [v, t, m, y]));
            });
        },
        17017: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { Z: () => n }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(n || (n = {})));
        },
        19840: (e, t, s) => {
            'use strict';
            (s.d(t, { G: () => r }), s(46606));
            var n = s(91136);
            class r extends n.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        37670: (e, t, s) => {
            'use strict';
            s.d(t, { J: () => o });
            var n = s(53548);
            s(30282);
            var r = s(58390);
            let o = (e) => {
                let t = (0, r.usePathname)(),
                    [s, o] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !s && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), o(!0));
                    }, [e, s, t]));
            };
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
        43470: (e) => {
            e.exports = {
                root: 'CollectionShelfNewEpisodesPage_root__HTWkS',
                scrollableContainer: 'CollectionShelfNewEpisodesPage_scrollableContainer__xGZcJ',
                footer: 'CollectionShelfNewEpisodesPage_footer__0i466',
            };
        },
        46606: (e, t, s) => {
            'use strict';
            var n;
            (s.d(t, { X: () => n }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(n || (n = {})));
        },
        56446: (e, t, s) => {
            'use strict';
            s.d(t, { k: () => u });
            var n = s(88800),
                r = s(53548),
                o = s(50987),
                i = s(17392),
                a = s(96817),
                l = s(52300),
                c = s(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: s,
                            size: r,
                            radius: d,
                            iconSize: u,
                            disabled: p,
                            onClick: h,
                            iconClassName: m,
                            className: g,
                            forwardRef: _,
                            style: x,
                            children: v,
                        } = e,
                        { formatMessage: y } = (0, o.A)(),
                        f = y({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(a.$, {
                        className: g,
                        color: 'secondary',
                        radius: d,
                        size: r,
                        variant: t,
                        withRipple: s,
                        flexIcon: !0,
                        'aria-label': f,
                        onClick: h,
                        ref: _,
                        icon: (0, n.jsx)(l.I, { variant: 'trailer', size: u, className: m }),
                        disabled: p,
                        'data-intersection-property-id': c.N,
                        style: x,
                        'data-test-id': i.S7.TRAILER_BUTTON,
                        children: v,
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => g });
            var n = s(88800),
                r = s(84961),
                o = s(58390),
                i = s(65724),
                a = s(74648),
                l = s(29504),
                c = s(7628),
                d = s(42674),
                u = s.n(d);
            let p = (0, r.PA)(() =>
                (0, n.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, n.jsx)(l.DZ, {
                            className: (0, i.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, n.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, n.jsx)(l.HL, {
                            className: (0, i.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, n.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, n.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var h = s(4370),
                m = s(72288);
            let g = (0, r.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: r } = (0, m.g)();
                return r.isAuthorized ? t : (s && (0, o.redirect)(h.Z.main.href), (0, n.jsx)(p, {}));
            });
        },
        65338: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => h });
            var n = s(88800),
                r = s(53548),
                o = s(62939),
                i = s(92009),
                a = s(67890),
                l = s(7356),
                c = s(32384),
                d = s(19025);
            let u = new WeakMap();
            class p {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let s =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                s = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                s();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (s(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (u.set(t, s), (this.queue = s));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let h = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let i = (0, a.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [h, m] = (0, r.useState)(() => {
                            let e = new p(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: s, isReady: u, scope: u ? i.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: n }) => {
                            let { hash: o } = (0, d.g)(),
                                i = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = i.current;
                                r &&
                                    s &&
                                    o &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: n,
                                        hash: o,
                                        deepLink: r,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, s, n]);
                        })({ client: i, enabled: t, isScreenReady: u, to: s.pageId }),
                        h.client !== i || h.input.pageId !== s.pageId || h.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new p(i.createScreenSession().screenViewUuid, i),
                            r = { client: i, input: s, isReady: u, scope: u ? i.createScreenScope(s, t) : null, session: t };
                        return (m(r), (0, n.jsx)(o.k, { value: r, children: e }));
                    }
                    if (
                        h.isReady !== u ||
                        h.input.mainObjectType !== s.mainObjectType ||
                        h.input.mainObjectId !== s.mainObjectId ||
                        h.input.displayReasonId !== s.displayReasonId ||
                        h.input.pageIdForFrom !== s.pageIdForFrom ||
                        h.input.pagePlacement !== s.pagePlacement ||
                        h.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ...h, input: s, isReady: u, scope: u ? i.createScreenScope(s, h.session) : null };
                        return (m(t), (0, n.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(o.k, { value: h, children: e });
                },
            );
        },
        66363: (e, t, s) => {
            'use strict';
            s.d(t, { NS: () => o, Nh: () => r, xW: () => i });
            var n = s(9519);
            let r = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class o {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, n._)(this, 'beforeRetryHook', (e, t) => {
                            let s = e.cause;
                            if (r(s)) {
                                var n, o, i, a, l, c, d, u, p, h, m, g, _, x;
                                let r = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (n = s.request) ? void 0 : n.method) || (null == (o = s.options) ? void 0 : o.method),
                                        url: (null == (i = s.request) ? void 0 : i.url) || (null == (a = s.options) ? void 0 : a.url),
                                        headers: this.getHeaders((null == (l = s.request) ? void 0 : l.headers) || (null == (c = s.options) ? void 0 : c.headers)),
                                        body: (null == (d = s.request) ? void 0 : d.json) || (null == (u = s.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== s.response &&
                                    (r.response = {
                                        statusCode: s.response.statusCode,
                                        headers: this.getHeaders(s.response.headers),
                                        time: null == (x = s.response.timings) || null == (_ = x.phases) ? void 0 : _.total,
                                    });
                                let v = this.getUrl((null == (p = s.request) ? void 0 : p.url) || (null == (h = s.options) ? void 0 : h.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (m = s.request) ? void 0 : m.method) || (null == (g = s.options) ? void 0 : g.method), ' ')
                                        .concat(v.origin, ' ')
                                        .concat(v.pathname)
                                        .concat(v.search),
                                    r,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, n._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, s;
                                let n = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(n.origin, ' ')
                                        .concat(n.pathname)
                                        .concat(n.search),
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
                        (0, n._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (r(t)) {
                                var s, n, o, i, a, l, c, d, u, p, h, m, g, _;
                                let r = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (s = t.request) ? void 0 : s.method) || (null == (n = t.options) ? void 0 : n.method),
                                        url: (null == (o = t.request) ? void 0 : o.url) || (null == (i = t.options) ? void 0 : i.url),
                                        headers: this.getHeaders((null == (a = t.request) ? void 0 : a.headers) || (null == (l = t.options) ? void 0 : l.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (r.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (_ = t.response.timings) || null == (g = _.phases) ? void 0 : g.total,
                                    });
                                let x = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (p = t.options) ? void 0 : p.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (h = t.request) ? void 0 : h.method) || (null == (m = t.options) ? void 0 : m.method), ' ')
                                        .concat(x.origin, ' ')
                                        .concat(x.pathname)
                                        .concat(x.search, ', reason: ')
                                        .concat(e.name),
                                    r,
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
            let i = [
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
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function s(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== n.indexOf(r)) return '[Circular]';
                    if ((n.push(r), 'function' == typeof r.toJSON))
                        try {
                            var o = e(r.toJSON());
                            return (n.pop(), o);
                        } catch (e) {
                            return s(e);
                        }
                    if (Array.isArray(r)) {
                        var i = r.map(e);
                        return (n.pop(), i);
                    }
                    var a = Object.keys(r).reduce(function (n, o) {
                        return (
                            (n[o] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return s(e);
                                        }
                                    return e[n];
                                })(r, o),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, s) {
                return JSON.stringify(n(e), t, s);
            }),
                (e.exports.ensureProperties = n));
        },
        81013: (e) => {
            e.exports = {
                title: 'CollectionShelfNewEpisodes_title__y_SoT',
                root: 'CollectionShelfNewEpisodes_root__VojSS',
                root_emptyList: 'CollectionShelfNewEpisodes_root_emptyList__jsjSW',
                wrapper: 'CollectionShelfNewEpisodes_wrapper__Z2EOe',
                iconBackground: 'CollectionShelfNewEpisodes_iconBackground__K4Xui',
                button: 'CollectionShelfNewEpisodes_button__3DALk',
            };
        },
        83709: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 4364)));
        },
        89916: (e, t, s) => {
            'use strict';
            s.d(t, { GX: () => o.G, X1: () => n.X, m5: () => r.m });
            var n = s(46606),
                r = s(91136),
                o = s(19840);
            s(17017);
        },
        91136: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => r });
            class n extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: r = {}, ...o } = t,
                        i = e || 'Internal error';
                    (super(i, o), (this.message = i), (this.code = s), (this.data = r), (this.stack = Error(i).stack), Object.setPrototypeOf(this, n.prototype));
                }
            }
            class r extends n {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...s } = {}) {
                    (super(e, { code: t, ...s }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        94159: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => u });
            var n = s(53548),
                r = s(32384),
                o = s(92009),
                i = s(90796),
                a = s(6890),
                l = s(19025),
                c = s(58096),
                d = s(84429);
            let u = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(i.I),
                    { hash: t } = (0, l.g)(),
                    { screen: s, tab: o } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(o ?? a.Ve),
                        });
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
        99279: (e, t, s) => {
            'use strict';
            s.d(t, { SomethingWentWrong: () => T });
            var n = s(88800),
                r = s(65724),
                o = s(84961),
                i = s(53548),
                a = s(74648);
            s(30282);
            var l = s(7356),
                c = s(15816),
                d = s(94159),
                u = s(65338),
                p = s(96817),
                h = s(52300),
                m = s(29504),
                g = s(44230),
                _ = s(4370),
                x = s(72288),
                v = s(97956),
                y = s(56248),
                f = s(90688),
                b = s(78940);
            let E = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var j = s(96856),
                k = s.n(j);
            let S = (0, o.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: o } = e,
                    { slam: i } = (0, x.g)(),
                    { contentRef: l } = (0, g.g)(),
                    c = (0, b.Z)(_.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, r.$)(k().root, t),
                    children: [
                        s &&
                            (0, n.jsx)(y.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(k().navigation, { [k().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: o,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, r.$)(k().content, { [k().content_shrink]: !s }),
                            children: [
                                (0, n.jsx)(f._V, { className: k().image, src: E.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: k().message,
                                    children: [
                                        (0, n.jsx)(m.DZ, {
                                            className: k().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(m.HL, {
                                            className: k().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                i.hasDownloadedTracks &&
                                    (0, n.jsx)(p.$, {
                                        className: k().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(m.HL, {
                                            className: k().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var N = s(9184),
                O = s.n(N);
            let w = (0, o.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: o } = e,
                        u = (0, i.useContext)(x.P),
                        { contentRef: f } = (0, g.g)(),
                        b = null == u ? void 0 : u.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let E = (0, d.I)(),
                        j = (0, i.useCallback)(() => {
                            (E({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = _.Z.main.href));
                        }, [E]);
                    return b
                        ? (0, n.jsx)(S, { className: t, withBackwardControl: s, onBack: o })
                        : (0, n.jsxs)('div', {
                              className: (0, r.$)(O().root, t),
                              children: [
                                  s &&
                                      (0, n.jsx)(y.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(O().navigation, { [O().navigation_desktop]: !f }),
                                          withForwardControl: !1,
                                          onBackwardClick: o,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, r.$)(O().content, { [O().content_shrink]: !s }),
                                      children: [
                                          (0, n.jsx)(h.I, { className: O().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(m.DZ, {
                                              className: (0, r.$)(O().title, O().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(m.HL, {
                                              className: (0, r.$)(O().text, O().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(p.$, {
                                              onClick: j,
                                              className: O().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(m.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                T = (e) =>
                    (0, n.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(w, { ...e }),
                    });
            T.displayName = 'SomethingWentWrong';
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => o, UC: () => i, dM: () => a, uV: () => l });
            var n = s(89916),
                r = s(66363);
            let o = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                i = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof n.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, r.Nh)(e.cause)) return;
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
                2828, 9904, 8546, 5047, 4988, 8809, 1191, 4829, 1296, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 6949, 4732, 9087, 1598,
                6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 8979, 818, 7053, 763, 2670, 7358,
            ],
            () => e((e.s = 83709)),
        ),
            (_N_E = e.O()));
    },
]);

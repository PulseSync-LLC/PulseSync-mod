(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7312],
    {
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => i });
            var s = n(67174);
            let i = {
                main: (0, s.u)('/'),
                chart: (0, s.u)('/chart'),
                chartPodcasts: (0, s.u)('/chart/podcasts'),
                collection: (0, s.u)('/collection'),
                collectionAlbums: (0, s.u)('/collection/albums'),
                collectionArtists: (0, s.u)('/collection/artists'),
                collectionClips: (0, s.u)('/collection/clips'),
                collectionDislikes: (0, s.u)('/collection/dislikes'),
                collectionKids: (0, s.u)('/collection/kids'),
                collectionKidsAlbums: (0, s.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, s.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, s.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, s.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, s.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, s.u)('/collection/multivibes'),
                collectionVibes: (0, s.u)('/collection/vibes'),
                collectionPlaylists: (0, s.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, s.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, s.u)('/collection/playlists/liked'),
                collectionShelf: (0, s.u)('/collection/shelf'),
                collectionShelfLiked: (0, s.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, s.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, s.u)('/collection/shelf/recently-played'),
                concerts: (0, s.u)('/concerts'),
                kids: (0, s.u)('/kids'),
                mixes: (0, s.u)('/mixes'),
                musicHistory: (0, s.u)('/music-history'),
                muzmarket: (0, s.u)('/muzmarket'),
                mymusic: (0, s.u)('/mymusic'),
                mymusicDownloadsTracks: (0, s.u)('/mymusic/downloads/tracks'),
                multivibe: (0, s.u)('/multivibe'),
                nonMusic: (0, s.u)('/non-music'),
                pay: (0, s.u)('/pay'),
                userSlides: (0, s.u)('/slides/user'),
                search: (0, s.u)('/search'),
                searchHistory: (0, s.u)('/search/history'),
                settings: (0, s.u)('/settings'),
                video: (0, s.u)('/video'),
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
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => p });
            var s = n(53548),
                i = n(32384),
                l = n(92009),
                o = n(90796),
                a = n(6890),
                c = n(62939),
                r = n(19025),
                d = n(58096),
                u = n(84429);
            let p = (0, l.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, r.g)(),
                    { screen: n, tab: l } = (0, d.j)(),
                    p = (0, s.useContext)(c.k)?.session,
                    { current: m } = (0, s.useRef)(Symbol()),
                    h = !!n,
                    g = (s) => {
                        if (!e || !p || !n?.pageId || void 0 === t || !h) return !1;
                        let o = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(l ?? a.Ve),
                        };
                        return (s ? p.open(m, () => (0, i.Fn)(e, o)) : p.close(m, () => (0, i.PO)(e, o)), !0);
                    },
                    [y, _] = (0, s.useState)(() => ({ session: p, send: g, opened: !1 })),
                    k = y;
                (y.session !== p && _((k = { session: p, send: g, opened: !1 })),
                    (0, s.useInsertionEffect)(() => {
                        h && void 0 !== t && (k.send = g);
                    }, [k, t, h, g]));
                let b = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, s.useEffect)(
                    () => (
                        b(k, !0),
                        () => {
                            (k.opened && b(k, !1), k.session?.release(m));
                        }
                    ),
                    [m, k, b],
                ),
                    (0, s.useEffect)(() => {
                        b(k, !0);
                    }, [k, t, h, b]));
            });
        },
        15947: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => a });
            var s = n(35412),
                i = n(28166),
                l = n(97261);
            let o = [s.cy.HTTP, s.cy.HTTPS, s.cy.MAILTO, s.cy.TEL, i.Lz],
                a = (e, t, n) => {
                    let a;
                    try {
                        a = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let c = (0, s.Rj)(e, { allowedProtocols: new Set([...o, a.protocol]), baseUrl: a.href });
                    return c.isAllowed
                        ? c.url.protocol === i.Lz
                            ? { type: l.I.DEEPLINK, href: e }
                            : '_blank' !== n && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(c.url, a)
                              ? { type: l.I.INTERNAL, href: e }
                              : { type: l.I.EXTERNAL, href: e }
                        : null;
                };
        },
        28166: (e, t, n) => {
            'use strict';
            n.d(t, { Lz: () => s, ov: () => i });
            let s = ''.concat('yandexmusic', ':'),
                i = ''.concat(s, '//');
        },
        33364: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 99279));
        },
        44230: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => i, g: () => l });
            var s = n(53548);
            let i = (0, s.createContext)({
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
                l = () => (0, s.useContext)(i);
        },
        46777: (e, t, n) => {
            'use strict';
            n.d(t, { J: () => o });
            var s = n(55482),
                i = n(53548),
                l = n(46422);
            let o = (e) => {
                let t = (0, l.W)(),
                    n = (0, i.useMemo)(
                        () =>
                            (0, s.A)(() => {
                                if (e && !t.canBack) return void t.replaceState({ href: e });
                                null == t || t.back();
                            }, 200),
                        [t, e],
                    ),
                    o = (0, i.useMemo)(
                        () =>
                            (0, s.A)(() => {
                                null == t || t.forward();
                            }, 200),
                        [t],
                    );
                return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: n, moveForward: o };
            };
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        56248: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => g });
            var s = n(88800),
                i = n(65724),
                l = n(84961),
                o = n(53548),
                a = n(50987),
                c = n(17392),
                r = n(29993),
                d = n(96817),
                u = n(52300),
                p = n(46777),
                m = n(50320),
                h = n.n(m);
            let g = (0, l.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: n = !0,
                        shouldFocusOnMount: l = !0,
                        className: m,
                        withBackwardFallback: g,
                        buttonSize: y = 'xxs',
                        onBackwardClick: _,
                    } = e,
                    { formatMessage: k } = (0, a.A)(),
                    { canBack: b, canForward: f, moveBack: x, moveForward: S } = (0, p.J)(g),
                    v = (0, o.useRef)(null),
                    j = (0, r.c)((e) => {
                        if ((e.stopPropagation(), _)) return void _();
                        x();
                    }),
                    I = (0, r.c)((e) => {
                        (e.stopPropagation(), S());
                    });
                return (
                    (0, o.useEffect)(() => {
                        l && v.current && b && v.current.focus();
                    }, [b]),
                    (0, s.jsxs)('div', {
                        className: (0, i.$)(h().root, m),
                        'data-test-id': c.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, s.jsx)(d.$, {
                                    ref: v,
                                    'aria-label': k({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !b,
                                    size: y,
                                    icon: (0, s.jsx)(u.I, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: j,
                                    'data-test-id': c.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            n &&
                                (0, s.jsx)(d.$, {
                                    'aria-label': k({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !f,
                                    size: y,
                                    icon: (0, s.jsx)(u.I, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: I,
                                    'data-test-id': c.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => m });
            var s = n(88800),
                i = n(53548),
                l = n(62939),
                o = n(92009),
                a = n(67890),
                c = n(7356),
                r = n(32384),
                d = n(19025);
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
                    let n =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                s = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && s());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), s());
                                },
                            };
                        })();
                    (u.set(t, n), (this.queue = n));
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
            let m = (0, o.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let o = (0, a.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === c.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [m, h] = (0, i.useState)(() => {
                            let e = new p(o.createScreenSession().screenViewUuid, o);
                            return { client: o, input: n, isReady: u, scope: u ? o.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: s }) => {
                            let { hash: l } = (0, d.g)(),
                                o = (0, i.useRef)(void 0);
                            (0, i.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === o.current) {
                                    let { href: e, search: t } = window.location;
                                    o.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let i = o.current;
                                i &&
                                    n &&
                                    l &&
                                    ((o.current = null),
                                    (0, r.ID)(e, {
                                        pageId: c.AppScreen.Link,
                                        from: c.AppScreen.Link,
                                        to: s,
                                        hash: l,
                                        deepLink: i,
                                        entityType: c.EntityTypes.Deeplink,
                                        entityId: c.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, l, n, s]);
                        })({ client: o, enabled: t, isScreenReady: u, to: n.pageId }),
                        m.client !== o || m.input.pageId !== n.pageId || m.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new p(o.createScreenSession().screenViewUuid, o),
                            i = { client: o, input: n, isReady: u, scope: u ? o.createScreenScope(n, t) : null, session: t };
                        return (h(i), (0, s.jsx)(l.k, { value: i, children: e }));
                    }
                    if (
                        m.isReady !== u ||
                        m.input.mainObjectType !== n.mainObjectType ||
                        m.input.mainObjectId !== n.mainObjectId ||
                        m.input.displayReasonId !== n.displayReasonId ||
                        m.input.pageIdForFrom !== n.pageIdForFrom ||
                        m.input.pagePlacement !== n.pagePlacement ||
                        m.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...m, input: n, isReady: u, scope: u ? o.createScreenScope(n, m.session) : null };
                        return (h(t), (0, s.jsx)(l.k, { value: t, children: e }));
                    }
                    return (0, s.jsx)(l.k, { value: m, children: e });
                },
            );
        },
        78940: (e, t, n) => {
            'use strict';
            (n.d(t, { Z: () => c }), n(30282));
            var s = n(58390),
                i = n(29993),
                l = n(67174),
                o = n(15947),
                a = n(97261);
            let c = (e) => {
                let t = (0, s.useRouter)(),
                    { href: n, target: c } = (0, l.u)(e);
                return (0, i.c)((e) => {
                    let s = (0, o.U)(n, window.location.href, c);
                    if (!s) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (s.type === a.I.EXTERNAL || s.type === a.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: n } = (0, l.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, n);
                              })(s.href)
                            : t.push(s.href));
                });
            };
        },
        94159: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => u });
            var s = n(53548),
                i = n(32384),
                l = n(92009),
                o = n(90796),
                a = n(6890),
                c = n(19025),
                r = n(58096),
                d = n(84429);
            let u = (0, l.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, s.useContext)(o.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: l } = (0, r.j)();
                return (0, d.c)((s) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, i.rw)(e, {
                            ...s,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(l ?? a.Ve),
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
        97261: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => s });
            var s = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        99279: (e, t, n) => {
            'use strict';
            n.d(t, { SomethingWentWrong: () => O });
            var s = n(88800),
                i = n(65724),
                l = n(84961),
                o = n(53548),
                a = n(74648);
            n(30282);
            var c = n(7356),
                r = n(15816),
                d = n(94159),
                u = n(65338),
                p = n(96817),
                m = n(52300),
                h = n(29504),
                g = n(44230),
                y = n(4370),
                _ = n(72288),
                k = n(97956),
                b = n(56248),
                f = n(90688),
                x = n(78940);
            let S = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var v = n(96856),
                j = n.n(v);
            let I = (0, l.PA)((e) => {
                let { className: t, withBackwardControl: n = !0, onBack: l } = e,
                    { slam: o } = (0, _.g)(),
                    { contentRef: c } = (0, g.g)(),
                    r = (0, x.Z)(y.Z.mymusicDownloadsTracks.href);
                return (0, s.jsxs)('div', {
                    className: (0, i.$)(j().root, t),
                    children: [
                        n &&
                            (0, s.jsx)(b.L, {
                                withBackwardFallback: '/',
                                className: (0, i.$)(j().navigation, { [j().navigation_desktop]: !c }),
                                withForwardControl: !1,
                                onBackwardClick: l,
                            }),
                        (0, s.jsxs)('div', {
                            className: (0, i.$)(j().content, { [j().content_shrink]: !n }),
                            children: [
                                (0, s.jsx)(f._V, { className: j().image, src: S.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, s.jsxs)('div', {
                                    className: j().message,
                                    children: [
                                        (0, s.jsx)(h.DZ, {
                                            className: j().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, s.jsx)(h.HL, {
                                            className: j().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, s.jsx)(p.$, {
                                        className: j().button,
                                        onClick: r,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, s.jsx)(h.HL, {
                                            className: j().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, s.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var w = n(9184),
                T = n.n(w);
            let N = (0, l.PA)((e) => {
                    let { className: t, withBackwardControl: n = !0, onBack: l } = e,
                        u = (0, o.useContext)(_.P),
                        { contentRef: f } = (0, g.g)(),
                        x = null == u ? void 0 : u.experiments.checkExperiment(k.z.WebNextUnstableMusicScreen, 'on');
                    (0, r.u)();
                    let S = (0, d.I)(),
                        v = (0, o.useCallback)(() => {
                            (S({
                                actionType: c.ActionType.Refresh,
                                userInteractionType: c.UserInteractionType.Tap,
                                entityType: c.EntityTypes.Error,
                                entityId: c.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = y.Z.main.href));
                        }, [S]);
                    return x
                        ? (0, s.jsx)(I, { className: t, withBackwardControl: n, onBack: l })
                        : (0, s.jsxs)('div', {
                              className: (0, i.$)(T().root, t),
                              children: [
                                  n &&
                                      (0, s.jsx)(b.L, {
                                          withBackwardFallback: '/',
                                          className: (0, i.$)(T().navigation, { [T().navigation_desktop]: !f }),
                                          withForwardControl: !1,
                                          onBackwardClick: l,
                                      }),
                                  (0, s.jsxs)('div', {
                                      className: (0, i.$)(T().content, { [T().content_shrink]: !n }),
                                      children: [
                                          (0, s.jsx)(m.I, { className: T().icon, variant: 'attention', size: 'xxl' }),
                                          (0, s.jsx)(h.DZ, {
                                              className: (0, i.$)(T().title, T().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, s.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, s.jsxs)(h.HL, {
                                              className: (0, i.$)(T().text, T().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, s.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, s.jsx)(p.$, {
                                              onClick: v,
                                              className: T().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, s.jsxs)(h.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, s.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                O = (e) =>
                    (0, s.jsx)(u.a, {
                        pageId: c.AppScreen.ErrorScreen,
                        pageStyle: c.PageStyles.Fullscreen,
                        pagePlacement: c.PagePlacements.Fullscreen,
                        mainObjectType: c.DomainObjectType.NonApplicable,
                        mainObjectId: c.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, s.jsx)(N, { ...e }),
                    });
            O.displayName = 'SomethingWentWrong';
        },
    },
    (e) => {
        (e.O(0, [9904, 2828, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 4732, 9087, 1598, 1928, 763, 2670, 7358], () => e((e.s = 33364))), (_N_E = e.O()));
    },
]);

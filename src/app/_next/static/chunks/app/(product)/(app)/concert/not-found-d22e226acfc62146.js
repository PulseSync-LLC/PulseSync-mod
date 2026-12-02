(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7290],
    {
        4370: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => o });
            var i = n(67174);
            let o = {
                main: (0, i.u)('/'),
                chart: (0, i.u)('/chart'),
                chartPodcasts: (0, i.u)('/chart/podcasts'),
                collection: (0, i.u)('/collection'),
                collectionAlbums: (0, i.u)('/collection/albums'),
                collectionArtists: (0, i.u)('/collection/artists'),
                collectionClips: (0, i.u)('/collection/clips'),
                collectionDislikes: (0, i.u)('/collection/dislikes'),
                collectionKids: (0, i.u)('/collection/kids'),
                collectionKidsAlbums: (0, i.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, i.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, i.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, i.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, i.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, i.u)('/collection/multivibes'),
                collectionVibes: (0, i.u)('/collection/vibes'),
                collectionPlaylists: (0, i.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, i.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, i.u)('/collection/playlists/liked'),
                collectionShelf: (0, i.u)('/collection/shelf'),
                collectionShelfLiked: (0, i.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, i.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, i.u)('/collection/shelf/recently-played'),
                concerts: (0, i.u)('/concerts'),
                kids: (0, i.u)('/kids'),
                mixes: (0, i.u)('/mixes'),
                musicHistory: (0, i.u)('/music-history'),
                muzmarket: (0, i.u)('/muzmarket'),
                mymusic: (0, i.u)('/mymusic'),
                mymusicDownloadsTracks: (0, i.u)('/mymusic/downloads/tracks'),
                multivibe: (0, i.u)('/multivibe'),
                nonMusic: (0, i.u)('/non-music'),
                pay: (0, i.u)('/pay'),
                userSlides: (0, i.u)('/slides/user'),
                search: (0, i.u)('/search'),
                searchHistory: (0, i.u)('/search/history'),
                settings: (0, i.u)('/settings'),
                video: (0, i.u)('/video'),
            };
        },
        15816: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => N });
            var i = n(53548),
                o = n(32384),
                s = n(92009),
                a = n(90796),
                l = n(6890),
                r = n(62939),
                c = n(19025),
                b = n(58096),
                d = n(84429);
            let N = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(a.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, b.j)(),
                    N = (0, i.useContext)(r.k)?.session,
                    { current: u } = (0, i.useRef)(Symbol()),
                    x = !!n,
                    W = (i) => {
                        if (!e || !N || !n?.pageId || void 0 === t || !x) return !1;
                        let a = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(s ?? l.Ve),
                        };
                        return (i ? N.open(u, () => (0, o.Fn)(e, a)) : N.close(u, () => (0, o.PO)(e, a)), !0);
                    },
                    [p, S] = (0, i.useState)(() => ({ session: N, send: W, opened: !1 })),
                    m = p;
                (p.session !== N && S((m = { session: N, send: W, opened: !1 })),
                    (0, i.useInsertionEffect)(() => {
                        x && void 0 !== t && (m.send = W);
                    }, [m, t, x, W]));
                let _ = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, i.useEffect)(
                    () => (
                        _(m, !0),
                        () => {
                            (m.opened && _(m, !1), m.session?.release(u));
                        }
                    ),
                    [u, m, _],
                ),
                    (0, i.useEffect)(() => {
                        _(m, !0);
                    }, [m, t, x, _]));
            });
        },
        15947: (e, t, n) => {
            'use strict';
            n.d(t, { U: () => l });
            var i = n(35412),
                o = n(28166),
                s = n(97261);
            let a = [i.cy.HTTP, i.cy.HTTPS, i.cy.MAILTO, i.cy.TEL, o.Lz],
                l = (e, t, n) => {
                    let l;
                    try {
                        l = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let r = (0, i.Rj)(e, { allowedProtocols: new Set([...a, l.protocol]), baseUrl: l.href });
                    return r.isAllowed
                        ? r.url.protocol === o.Lz
                            ? { type: s.I.DEEPLINK, href: e }
                            : '_blank' !== n && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(r.url, l)
                              ? { type: s.I.INTERNAL, href: e }
                              : { type: s.I.EXTERNAL, href: e }
                        : null;
                };
        },
        19996: (e, t, n) => {
            'use strict';
            n.d(t, { F: () => b });
            var i = n(88800),
                o = n(53548),
                s = n(92009),
                a = n(62939),
                l = n(25356),
                r = n(67890);
            let c = (e, t, n) => {
                    let i = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), i)), client: e, identity: t, loadedSession: i, screenSession: n };
                },
                b = (0, s.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: b, children: d, objectsCount: N }) => {
                        let u = (0, r.N)(),
                            x = (0, o.useContext)(a.k)?.session,
                            W = [e, b, n, s].join(':'),
                            [p, S] = (0, o.useState)(() => c(u, W, x));
                        (p.client !== u || p.identity !== W || p.screenSession !== x) && S(c(u, W, x));
                        let m = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: p.claimLoadedSession,
                                loadedSession: p.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: n, blockPosY: s, blockType: b, objectsCount: N },
                            }),
                            [e, t, n, s, b, N, p.claimLoadedSession, p.loadedSession],
                        );
                        return (0, i.jsx)(l.p, { value: m, children: d });
                    },
                );
        },
        23248: (e, t, n) => {
            'use strict';
            n.d(t, { B: () => c });
            var i = n(88800),
                o = n(53548),
                s = n(92009),
                a = n(25356),
                l = n(69952),
                r = n(67890);
            let c = (0, s.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: n, objectPosY: s, objectType: c }) => {
                    let b = (0, r.N)(),
                        d = (0, o.useContext)(a.p)?.loadedSession,
                        N = [c, t, n, s].join(':'),
                        [u, x] = (0, o.useState)(() => ({ client: b, identity: N, blockSession: d, viewSession: b.createBlockViewSession() }));
                    (u.client !== b || u.identity !== N || u.blockSession !== d) &&
                        x({ client: b, identity: N, blockSession: d, viewSession: b.createBlockViewSession() });
                    let W = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: n, objectPosY: s, objectType: c }, viewSession: u.viewSession }),
                        [t, n, s, c, u.viewSession],
                    );
                    return (0, i.jsx)(l.l, { value: W, children: e });
                },
            );
        },
        24975: (e, t, n) => {
            'use strict';
            (n.r(t), n.d(t, { NotFound: () => E }));
            var i = n(88800),
                o = n(65724),
                s = n(84961),
                a = n(74648);
            n(30282);
            var l = n(7356),
                r = n(15816),
                c = n(19996),
                b = n(23248),
                d = n(65338),
                N = n(17392),
                u = n(52300),
                x = n(66719),
                W = n(29504),
                p = n(98427),
                S = n(44230),
                m = n(4370),
                _ = n(95210),
                T = n(56248),
                y = n(53548),
                I = n(72288),
                k = n(26827),
                C = n.n(k),
                A = n(67618),
                g = n(29993),
                L = n(96817),
                P = n(78940);
            let h = () => {
                    let e = (0, A.S)(),
                        t = (0, P.Z)(m.Z.main.href),
                        n = (0, g.c)(() => {
                            (e({ to: l.AppScreen.MainScreen }), t());
                        });
                    return (0, i.jsx)(L.$, {
                        onClick: n,
                        className: C().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, i.jsx)(W.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, i.jsx)(a.A, { id: 'navigation.page-main' }) }),
                    });
                },
                v = (0, s.PA)((e) => {
                    let { className: t, title: n, description: s, iconVariant: d = 'musicLogo', iconClassName: p, iconSize: k } = e,
                        { contentRef: A, setContentScrollRef: g } = (0, S.g)();
                    return (
                        (0, r.u)(),
                        (0, _.N)(!0),
                        !(function () {
                            let { location: e } = (0, I.g)();
                            (0, y.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, i.jsxs)(x.N, {
                            className: (0, o.$)(C().root, { [C().root_desktop]: !A }, t),
                            containerClassName: C().container,
                            ref: g,
                            'data-test-id': N.e8.notFound.NOT_FOUND,
                            children: [
                                (0, i.jsx)(T.L, { withBackwardFallback: '/', className: C().navigation, withForwardControl: !1 }),
                                (0, i.jsx)(c.F, {
                                    blockId: l.EntityTypes.Error,
                                    blockType: l.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, i.jsxs)('div', {
                                        className: C().content,
                                        children: [
                                            (0, i.jsx)(u.I, { className: (0, o.$)(C().icon, p), variant: d, size: k }),
                                            (0, i.jsx)(W.DZ, {
                                                className: (0, o.$)(C().title, C().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': N.e8.notFound.NOT_FOUND_TITLE,
                                                children: n || (0, i.jsx)(a.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, i.jsx)(W.HL, {
                                                className: (0, o.$)(C().text, C().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: s || (0, i.jsx)(a.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, i.jsx)(b.B, {
                                                objectType: l.DomainObjectType.Link,
                                                objectId: m.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, i.jsx)(h, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                E = (e) =>
                    (0, i.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: l.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: p.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        children: (0, i.jsx)(v, { ...e }),
                    });
        },
        26827: (e) => {
            e.exports = {
                root: 'NotFound_root__47ZX6',
                root_desktop: 'NotFound_root_desktop___QqSb',
                container: 'NotFound_container__h1XeE',
                navigation: 'NotFound_navigation__q8rIW',
                content: 'NotFound_content__3kry_',
                icon: 'NotFound_icon___Wa9y',
                title: 'NotFound_title__akG_o',
                important: 'NotFound_important__z1LWl',
                text: 'NotFound_text__oxDZv',
                button: 'NotFound_button__jF4uH',
            };
        },
        27759: (e, t, n) => {
            Promise.resolve().then(n.bind(n, 31347));
        },
        28166: (e, t, n) => {
            'use strict';
            n.d(t, { Lz: () => i, ov: () => o });
            let i = ''.concat('yandexmusic', ':'),
                o = ''.concat(i, '//');
        },
        31347: (e, t, n) => {
            'use strict';
            (n.r(t), n.d(t, { default: () => u }));
            var i = n(88800),
                o = n(84961),
                s = n(53548),
                a = n(50987),
                l = n(24975),
                r = n(72288),
                c = n(97956),
                b = n(55963),
                d = n.n(b);
            let N = (0, o.PA)(() => {
                    let { experiments: e, concert: t } = (0, r.g)(),
                        { formatMessage: n } = (0, a.A)(),
                        o = e.checkExperiment(c.z.WebNextConcertPage, 'on');
                    if (
                        ((0, s.useEffect)(
                            () => () => {
                                t.reset();
                            },
                            [t],
                        ),
                        !o)
                    )
                        return (0, i.jsx)(l.NotFound, {});
                    let b = n({ id: 'page-error.concert-page-does-not-exist' }),
                        N = n({ id: 'page-error.concert-page-does-not-exist-description' });
                    return (0, i.jsx)(l.NotFound, { title: b, description: N, iconVariant: 'attention', iconSize: 'xxl', iconClassName: d().icon });
                }),
                u = () => (0, i.jsx)(N, {});
        },
        38860: (e, t, n) => {
            'use strict';
            n.d(t, { z: () => s });
            var i = n(53548),
                o = n(41168);
            let s = () => (0, i.useContext)(o.P);
        },
        41168: (e, t, n) => {
            'use strict';
            n.d(t, { P: () => i });
            let i = (0, n(53548).createContext)(null);
        },
        44230: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => o, g: () => s });
            var i = n(53548);
            let o = (0, i.createContext)({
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
                s = () => (0, i.useContext)(o);
        },
        46422: (e, t, n) => {
            'use strict';
            n.d(t, { Q: () => o, W: () => s });
            var i = n(53548);
            let o = (0, i.createContext)({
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
                return (0, i.useContext)(o);
            }
        },
        46777: (e, t, n) => {
            'use strict';
            n.d(t, { J: () => a });
            var i = n(55482),
                o = n(53548),
                s = n(46422);
            let a = (e) => {
                let t = (0, s.W)(),
                    n = (0, o.useMemo)(
                        () =>
                            (0, i.A)(() => {
                                if (e && !t.canBack) return void t.replaceState({ href: e });
                                null == t || t.back();
                            }, 200),
                        [t, e],
                    ),
                    a = (0, o.useMemo)(
                        () =>
                            (0, i.A)(() => {
                                null == t || t.forward();
                            }, 200),
                        [t],
                    );
                return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: n, moveForward: a };
            };
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        55963: (e) => {
            e.exports = { icon: 'ConcertNotFoundPage_icon__9yJIB' };
        },
        56248: (e, t, n) => {
            'use strict';
            n.d(t, { L: () => W });
            var i = n(88800),
                o = n(65724),
                s = n(84961),
                a = n(53548),
                l = n(50987),
                r = n(17392),
                c = n(29993),
                b = n(96817),
                d = n(52300),
                N = n(46777),
                u = n(50320),
                x = n.n(u);
            let W = (0, s.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: n = !0,
                        shouldFocusOnMount: s = !0,
                        className: u,
                        withBackwardFallback: W,
                        buttonSize: p = 'xxs',
                        onBackwardClick: S,
                    } = e,
                    { formatMessage: m } = (0, l.A)(),
                    { canBack: _, canForward: T, moveBack: y, moveForward: I } = (0, N.J)(W),
                    k = (0, a.useRef)(null),
                    C = (0, c.c)((e) => {
                        if ((e.stopPropagation(), S)) return void S();
                        y();
                    }),
                    A = (0, c.c)((e) => {
                        (e.stopPropagation(), I());
                    });
                return (
                    (0, a.useEffect)(() => {
                        s && k.current && _ && k.current.focus();
                    }, [_]),
                    (0, i.jsxs)('div', {
                        className: (0, o.$)(x().root, u),
                        'data-test-id': r.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, i.jsx)(b.$, {
                                    ref: k,
                                    'aria-label': m({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !_,
                                    size: p,
                                    icon: (0, i.jsx)(d.I, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: C,
                                    'data-test-id': r.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            n &&
                                (0, i.jsx)(b.$, {
                                    'aria-label': m({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !T,
                                    size: p,
                                    icon: (0, i.jsx)(d.I, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: A,
                                    'data-test-id': r.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        59886: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => b });
            var i = n(53548),
                o = n(25356),
                s = n(905),
                a = n(69952),
                l = n(62939),
                r = n(55490),
                c = n(6890);
            let b = () => {
                let e = (0, i.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, i.useContext)(r.F) ?? c.Ve,
                    b = (0, i.useContext)(s.S),
                    d = (0, i.useContext)(o.p),
                    N = (0, i.useContext)(a.l),
                    u = (0, i.useMemo)(() => (t && d ? { block: d.scope, filter: b, object: N?.scope ?? null, screen: t, tab: n } : null), [d, b, N, t, n]);
                return (0, i.useMemo)(() => (d && u ? { block: d, object: N, snapshot: u } : null), [d, N, u]);
            };
        },
        65338: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => u });
            var i = n(88800),
                o = n(53548),
                s = n(62939),
                a = n(92009),
                l = n(67890),
                r = n(7356),
                c = n(32384),
                b = n(19025);
            let d = new WeakMap();
            class N {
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
                        d.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                i = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && i());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), i());
                                },
                            };
                        })();
                    (d.set(t, n), (this.queue = n));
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
            let u = (0, a.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let a = (0, l.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === r.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [u, x] = (0, o.useState)(() => {
                            let e = new N(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: n, isReady: d, scope: d ? a.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: i }) => {
                            let { hash: s } = (0, b.g)(),
                                a = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = a.current;
                                o &&
                                    n &&
                                    s &&
                                    ((a.current = null),
                                    (0, c.ID)(e, {
                                        pageId: r.AppScreen.Link,
                                        from: r.AppScreen.Link,
                                        to: i,
                                        hash: s,
                                        deepLink: o,
                                        entityType: r.EntityTypes.Deeplink,
                                        entityId: r.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, i]);
                        })({ client: a, enabled: t, isScreenReady: d, to: n.pageId }),
                        u.client !== a || u.input.pageId !== n.pageId || u.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new N(a.createScreenSession().screenViewUuid, a),
                            o = { client: a, input: n, isReady: d, scope: d ? a.createScreenScope(n, t) : null, session: t };
                        return (x(o), (0, i.jsx)(s.k, { value: o, children: e }));
                    }
                    if (
                        u.isReady !== d ||
                        u.input.mainObjectType !== n.mainObjectType ||
                        u.input.mainObjectId !== n.mainObjectId ||
                        u.input.displayReasonId !== n.displayReasonId ||
                        u.input.pageIdForFrom !== n.pageIdForFrom ||
                        u.input.pagePlacement !== n.pagePlacement ||
                        u.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...u, input: n, isReady: d, scope: d ? a.createScreenScope(n, u.session) : null };
                        return (x(t), (0, i.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, i.jsx)(s.k, { value: u, children: e });
                },
            );
        },
        67618: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => r });
            var i = n(53548),
                o = n(92009),
                s = n(67890),
                a = n(59886),
                l = n(84429);
            let r = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, a.w)(),
                    n = (0, i.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        78940: (e, t, n) => {
            'use strict';
            (n.d(t, { Z: () => r }), n(30282));
            var i = n(58390),
                o = n(29993),
                s = n(67174),
                a = n(15947),
                l = n(97261);
            let r = (e) => {
                let t = (0, i.useRouter)(),
                    { href: n, target: r } = (0, s.u)(e);
                return (0, o.c)((e) => {
                    let i = (0, a.U)(n, window.location.href, r);
                    if (!i) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (i.type === l.I.EXTERNAL || i.type === l.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: n } = (0, s.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, n);
                              })(i.href)
                            : t.push(i.href));
                });
            };
        },
        95210: (e, t, n) => {
            'use strict';
            n.d(t, { N: () => s });
            var i = n(53548),
                o = n(38860);
            let s = (e) => {
                let t = (0, i.useRef)(!1),
                    n = (0, o.z)();
                (0, i.useEffect)(() => {
                    (e && (null == n || n.disable(), (t.current = !0)), !e && t.current && (null == n || n.enable(), (t.current = !1)));
                }, [e, n]);
            };
        },
        97261: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => i });
            var i = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97956: (e, t, n) => {
            'use strict';
            n.d(t, { z: () => i });
            var i = (function (e) {
                return (
                    (e.WebNextNewTrackModelOnAlbumPage = 'WebNextNewTrackModelOnAlbumPage'),
                    (e.WebEditorsFeatures = 'WebEditorsFeatures'),
                    (e.WebNextAuthPerf = 'WebNextAuthPerf'),
                    (e.WebNextTagSandbox = 'WebNextTagSandbox'),
                    (e.WebNextServiceWorkerCache = 'WebNextServiceWorkerCache'),
                    (e.WebNextUnauthorizedProbe = 'WebNextUnauthorizedProbe'),
                    (e.WebNextForcedLogin = 'WebNextForcedLogin'),
                    (e.WebNextBlockFullscreen = 'WebNextBlockFullscreen'),
                    (e.WebNextDisableCollection = 'WebNextDisableCollection'),
                    (e.WebNextDisableVibe = 'WebNextDisableVibe'),
                    (e.WebNextDisableVibeSettings = 'WebNextDisableVibeSettings'),
                    (e.WebNextProductWithoutRecommendation = 'WebNextProductWithoutRecommendation'),
                    (e.WebNextDisableSearch = 'WebNextDisableSearch'),
                    (e.WebNextDisableKids = 'WebNextDisableKids'),
                    (e.WebNextDisableNonMusic = 'WebNextDisableNonMusic'),
                    (e.WebNextDisablePlus = 'WebNextDisablePlus'),
                    (e.WebNextDisableSendPlaysOnTrackStart = 'WebNextDisableSendPlaysOnTrackStart'),
                    (e.WebNextPlayQueueDnD = 'WebNextPlayQueueDnD'),
                    (e.WebNextCollectionPlaylistsDnD = 'WebNextCollectionPlaylistsDnD'),
                    (e.WebNextCrackdownInterval = 'WebNextCrackdownInterval'),
                    (e.WebNextAdvertTest = 'WebNextAdvertTest'),
                    (e.WebNextBrandedPlayerErids = 'WebNextBrandedPlayerErids'),
                    (e.WebNextConcertsCashback = 'WebNextConcertsCashback'),
                    (e.WebNextBetaLabel = 'WebNextBetaLabel'),
                    (e.WebNextRewind2024 = 'WebNextRewind2024'),
                    (e.WebNextOfflineDegradation = 'WebNextOfflineDegradation'),
                    (e.WebNextLatestGenreAlbumsDegradation = 'WebNextLatestGenreAlbumsDegradation'),
                    (e.WebNextPlaylistFiltersDegradation = 'WebNextPlaylistFiltersDegradation'),
                    (e.WebNextUgcUploadDegradation = 'WebNextUgcUploadDegradation'),
                    (e.WebNextLibrarySyncLimits = 'WebNextLibrarySyncLimits'),
                    (e.WebNextDesktopPaywallInterval = 'WebNextDesktopPaywallInterval'),
                    (e.WebNextPaywallCrackdownInterval = 'WebNextPaywallCrackdownInterval'),
                    (e.WebNextShaderFallbackEnabled = 'WebNextShaderFallbackEnabled'),
                    (e.WebNextShaderV3 = 'WebNextShaderV3'),
                    (e.WebNextDisablePrefetchRequests = 'WebNextDisablePrefetchRequests'),
                    (e.WebNextDeleteIndexedDbPlaysStore = 'WebNextDeleteIndexedDbPlaysStore'),
                    (e.WebNextDeeplinksToMobile = 'WebNextDeeplinksToMobile'),
                    (e.WebNextDownloadAppFullscreen = 'WebNextDownloadAppFullscreen'),
                    (e.WebNextPromoLanding = 'WebNextPromoLanding'),
                    (e.WebNextPromoLandingCrackdownInterval = 'WebNextPromoLandingCrackdownInterval'),
                    (e.WebNextPromoLandingAdvert = 'WebNextPromoLandingAdvert'),
                    (e.WebNextAlbumImpulseBanner = 'WebNextAlbumImpulseBanner'),
                    (e.WebNextPlaylistImpulseBanner = 'WebNextPlaylistImpulseBanner'),
                    (e.WebNextArtistInfo = 'WebNextArtistInfo'),
                    (e.WebNextEnableSendLimitedEntityListToYnison = 'WebNextEnableSendLimitedEntityListToYnison'),
                    (e.WebNextPromoVeryBestRecommendations = 'WebNextPromoVeryBestRecommendations'),
                    (e.WebNextLegalRedirects = 'WebNextLegalRedirects'),
                    (e.WebNextLegalRedirectsToKG = 'WebNextLegalRedirectsToKG'),
                    (e.WebNextRemoveDuplicatePlays = 'WebNextRemoveDuplicatePlays'),
                    (e.WebNextVirtualSkeleton = 'WebNextVirtualSkeleton'),
                    (e.WebNextAlbumDonationButton = 'WebNextAlbumDonationButton'),
                    (e.WebNextAlbumNotModified = 'WebNextAlbumNotModified'),
                    (e.WebNextTrackNotModified = 'WebNextTrackNotModified'),
                    (e.WebNextDisableAds = 'WebNextDisableAds'),
                    (e.WebNextAlbumCPA = 'WebNextAlbumCPA'),
                    (e.WebNextPlusCPA = 'WebNextPlusCPA'),
                    (e.WebNextNewConcertCard = 'WebNextNewConcertCard'),
                    (e.NewConcertsTicketRedesign = 'newConcertsTicketRedesign'),
                    (e.WebNextConcertsTab = 'WebNextConcertsTab'),
                    (e.WebNextTracksPreload = 'WebNextTracksPreload'),
                    (e.WebNextResourcesFileInfo = 'WebNextResourcesFileInfo'),
                    (e.WebNextDisableConcertsTab = 'WebNextDisableConcertsTab'),
                    (e.WebNextFooterDisclaimer = 'WebNextFooterDisclaimer'),
                    (e.WebNextYnisonActivityInterception = 'WebNextYnisonActivityInterception'),
                    (e.WebNextYnisonEnabled = 'WebNextYnisonEnabled'),
                    (e.WebNextYnisonRestoreMusicAsVibe = 'WebNextYnisonRestoreMusicAsVibe'),
                    (e.WebNextVibeDescription = 'WebNextVibeDescription'),
                    (e.WebNextVibeTerminated = 'WebNextVibeTerminated'),
                    (e.WebNextConcertsTicketIcon = 'WebNextConcertsTicketIcon'),
                    (e.WebNextConcertPage = 'WebNextConcertPage'),
                    (e.WebNextCrossMediaPlayer = 'WebNextCrossMediaPlayer'),
                    (e.WebNextConcertTabOnboarding = 'WebNextConcertTabOnboarding'),
                    (e.WebNextPlusOptionsMarketplace = 'WebNextPlusOptionsMarketplace'),
                    (e.WebNextMarketLanding = 'WebNextMarketLanding'),
                    (e.ABTestIds = 'ABTestIds'),
                    (e.WebNextWaveAgentExperiment = 'WebNextWaveAgentExperiment'),
                    (e.WebNextUlitochka = 'WebNextUlitochka'),
                    (e.WebNextPromoLandingLayout = 'WebNextPromoLandingLayout'),
                    (e.WebNextToggleFavouritePlaylistVisibility = 'WebNextToggleFavouritePlaylistVisibility'),
                    (e.WebNextBrandedPlaylistsAxe = 'WebNextBrandedPlaylistsAxe'),
                    (e.WebNextNavbarExplicit = 'WebNextNavbarExplicit'),
                    (e.WebNextEnableSendFadeFieldsInPlays = 'WebNextEnableSendFadeFieldsInPlays'),
                    (e.WebNextSlidesPage = 'WebNextSlidesPage'),
                    (e.WebNextSlidesWebview = 'WebNextSlidesWebview'),
                    (e.WebNextYnisonInactiveTimerDesktop = 'WebNextYnisonInactiveTimerDesktop'),
                    (e.WebNextPaywallTopSection = 'WebNextPaywallTopSection'),
                    (e.WebNextPaywallDisclaimer = 'WebNextPaywallDisclaimer'),
                    (e.WebNextSearchConcerts = 'WebNextSearchConcerts'),
                    (e.WebNextConcertsDetailsPage = 'WebNextConcertsDetailsPage'),
                    (e.WebNextYaspSourceLimit = 'WebNextYaspSourceLimit'),
                    (e.WebNextWaveLikesAndShares = 'WebNextWaveLikesAndShares'),
                    (e.WebNextWaveLikesAndSharesNdaLabel = 'WebNextWaveLikesAndSharesNdaLabel'),
                    // for PulseSync: BEGIN yellow play button experiment ID for mod settings
                    (e.WebNextPlayerBarYellowButton = 'WebNextPlayerBarYellowButton'),
                    // for PulseSync: END yellow play button experiment ID for mod settings
                    (e.WebNextNewWaveTab = 'WebNextNewWaveTab'),
                    (e.WebNextWavePauseState = 'WebNextWavePauseState'),
                    (e.WebNextNewWaveEntryPoint = 'WebNextNewWaveEntryPoint'),
                    (e.WebNextMainPlayerAnimation = 'WebNextMainPlayerAnimation'),
                    (e.WebNextPlayerTimecodeTooltip = 'WebNextPlayerTimecodeTooltip'),
                    (e.WebNextNewWaveTabFeedbackForm = 'WebNextNewWaveTabFeedbackForm'),
                    (e.WebNextNdaLabelOnWaveTab = 'WebNextNdaLabelOnWaveTab'),
                    (e.WebNextPaidPerformancePaywallTopSection = 'WebNextPaidPerformancePaywallTopSection'),
                    (e.WebNextConcertsIdentityEventType = 'WebNextConcertsIdentityEventType'),
                    (e.WebNextWaveScreenWordsInWave = 'WebNextWaveScreenWordsInWave'),
                    (e.WebNextWaveScreenWordsInWaveBigReplica = 'WebNextWaveScreenWordsInWaveBigReplica'),
                    (e.WebNextReplicsLumenUI = 'WebNextReplicsLumenUI'),
                    (e.WebNextReplicsLumenOption = 'WebNextReplicsLumenOption'),
                    (e.WebNextWaveScreenWordsInWaveDirectLinks = 'WebNextWaveScreenWordsInWaveDirectLinks'),
                    (e.WebNextEnableSkipDebounce = 'WebNextEnableSkipDebounce'),
                    (e.WebNextYaspVersion15267 = 'WebNextYaspVersion15267'),
                    (e.WebNextQueryToVibe = 'WebNextQueryToVibe'),
                    (e.WebNextQueryToVibeXLumen = 'WebNextQueryToVibeXLumen'),
                    (e.WebNextQueryToVibeLumenOptionCheck = 'WebNextQueryToVibeLumenOptionCheck'),
                    (e.WebNextErrorAutoSkip = 'WebNextErrorAutoSkip'),
                    (e.WebNextConcertsLocation = 'WebNextConcertsLocation'),
                    (e.WebNextConcertsLocationAll = 'WebNextConcertsLocationAll'),
                    (e.WebNextDesktopWebFreemium = 'WebNextDesktopWebFreemium'),
                    (e.WebNextBatchFeedbacksOnVibeSettingsChange = 'WebNextBatchFeedbacksOnVibeSettingsChange'),
                    (e.WebNextSendRadioStartedOnVibeSettingsChange = 'WebNextSendRadioStartedOnVibeSettingsChange'),
                    (e.WebNextRadioStartedOnSessionCreation = 'WebNextRadioStartedOnSessionCreation'),
                    (e.WebNextStoreDeferredVibeFeedbacks = 'WebNextStoreDeferredVibeFeedbacks'),
                    (e.WebNextDeleteDeferredVibeFeedbacksStore = 'WebNextDeleteDeferredVibeFeedbacksStore'),
                    (e.WebNextYnisonNetworkMonitoring = 'WebNextYnisonNetworkMonitoring'),
                    (e.WebNextYnisonNewConnector = 'WebNextYnisonNewConnector'),
                    (e.WebNextCorrectRotorQueueParam = 'WebNextCorrectRotorQueueParam'),
                    (e.WebNextNewWaveWizard = 'WebNextNewWaveWizard'),
                    (e.WebNextWizard3 = 'WebNextWizard3'),
                    (e.WebNextTrackModalCloseOnNavigate = 'WebNextTrackModalCloseOnNavigate'),
                    (e.WebNextEnableSendOriginalContextInVibePlays = 'WebNextEnableSendOriginalContextInVibePlays'),
                    (e.WebNextWaveForTwo = 'WebNextWaveForTwo'),
                    (e.WebNextTrackComplaintForm = 'WebNextTrackComplaintForm'),
                    (e.WebNextLandingSdk = 'WebNextLandingSdk'),
                    (e.WebNextYnisonUseConnectionType = 'WebNextYnisonUseConnectionType'),
                    (e.WebNextWaveForTwoOnboarding = 'WebNextWaveForTwoOnboarding'),
                    (e.WebNextAIContentReductionSetting = 'WebNextAIContentReductionSetting'),
                    (e.WebNextQueryToVibeInputAnimation = 'WebNextQueryToVibeInputAnimation'),
                    (e.WebNextSendVibeFeedbacksWithTracks = 'WebNextSendVibeFeedbacksWithTracks'),
                    (e.WebNextArtistRecommendationsAutoScroll = 'WebNextArtistRecommendationsAutoScroll'),
                    (e.WebNextOtelTechMetrics = 'WebNextOtelTechMetrics'),
                    (e.WebNextMainPlayerTitle = 'WebNextMainPlayerTitle'),
                    (e.WebNextUnstableMusicScreen = 'WebNextUnstableMusicScreen'),
                    (e.WebNextLumenCollectionEntryPoint = 'WebNextLumenCollectionEntryPoint'),
                    (e.WebNextWebView = 'WebNextWebView'),
                    e
                );
            })({});
        },
        98427: (e, t, n) => {
            'use strict';
            n.d(t, { b: () => i });
            var i = (function (e) {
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
                    (e.TRAILER_OF_THE_YEAR = 'trailer_of_the_year'),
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
                    (e.SLIDES_SCREEN = 'slides_screen'),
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
    },
    (e) => {
        (e.O(0, [9904, 5442, 6050, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 4732, 9087, 1598, 6719, 763, 2670, 7358], () => e((e.s = 27759))), (_N_E = e.O()));
    },
]);

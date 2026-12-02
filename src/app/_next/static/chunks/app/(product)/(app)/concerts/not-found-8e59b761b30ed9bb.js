(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7779],
    {
        4370: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => o });
            var n = s(67174);
            let o = {
                main: (0, n.u)('/'),
                chart: (0, n.u)('/chart'),
                chartPodcasts: (0, n.u)('/chart/podcasts'),
                collection: (0, n.u)('/collection'),
                collectionAlbums: (0, n.u)('/collection/albums'),
                collectionArtists: (0, n.u)('/collection/artists'),
                collectionClips: (0, n.u)('/collection/clips'),
                collectionDislikes: (0, n.u)('/collection/dislikes'),
                collectionKids: (0, n.u)('/collection/kids'),
                collectionKidsAlbums: (0, n.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, n.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, n.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, n.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, n.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, n.u)('/collection/multivibes'),
                collectionVibes: (0, n.u)('/collection/vibes'),
                collectionPlaylists: (0, n.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, n.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, n.u)('/collection/playlists/liked'),
                collectionShelf: (0, n.u)('/collection/shelf'),
                collectionShelfLiked: (0, n.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, n.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, n.u)('/collection/shelf/recently-played'),
                concerts: (0, n.u)('/concerts'),
                kids: (0, n.u)('/kids'),
                mixes: (0, n.u)('/mixes'),
                musicHistory: (0, n.u)('/music-history'),
                muzmarket: (0, n.u)('/muzmarket'),
                mymusic: (0, n.u)('/mymusic'),
                mymusicDownloadsTracks: (0, n.u)('/mymusic/downloads/tracks'),
                multivibe: (0, n.u)('/multivibe'),
                nonMusic: (0, n.u)('/non-music'),
                pay: (0, n.u)('/pay'),
                userSlides: (0, n.u)('/slides/user'),
                search: (0, n.u)('/search'),
                searchHistory: (0, n.u)('/search/history'),
                settings: (0, n.u)('/settings'),
                video: (0, n.u)('/video'),
            };
        },
        15816: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => p });
            var n = s(53548),
                o = s(32384),
                i = s(92009),
                l = s(90796),
                c = s(6890),
                a = s(62939),
                r = s(19025),
                u = s(58096),
                d = s(84429);
            let p = (0, i.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(l.I),
                    { hash: t } = (0, r.g)(),
                    { screen: s, tab: i } = (0, u.j)(),
                    p = (0, n.useContext)(a.k)?.session,
                    { current: _ } = (0, n.useRef)(Symbol()),
                    S = !!s,
                    I = (n) => {
                        if (!e || !p || !s?.pageId || void 0 === t || !S) return !1;
                        let l = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(i ?? c.Ve),
                        };
                        return (n ? p.open(_, () => (0, o.Fn)(e, l)) : p.close(_, () => (0, o.PO)(e, l)), !0);
                    },
                    [m, T] = (0, n.useState)(() => ({ session: p, send: I, opened: !1 })),
                    N = m;
                (m.session !== p && T((N = { session: p, send: I, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        S && void 0 !== t && (N.send = I);
                    }, [N, t, S, I]));
                let y = (0, d.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        y(N, !0),
                        () => {
                            (N.opened && y(N, !1), N.session?.release(_));
                        }
                    ),
                    [_, N, y],
                ),
                    (0, n.useEffect)(() => {
                        y(N, !0);
                    }, [N, t, S, y]));
            });
        },
        15947: (e, t, s) => {
            'use strict';
            s.d(t, { U: () => c });
            var n = s(35412),
                o = s(28166),
                i = s(97261);
            let l = [n.cy.HTTP, n.cy.HTTPS, n.cy.MAILTO, n.cy.TEL, o.Lz],
                c = (e, t, s) => {
                    let c;
                    try {
                        c = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let a = (0, n.Rj)(e, { allowedProtocols: new Set([...l, c.protocol]), baseUrl: c.href });
                    return a.isAllowed
                        ? a.url.protocol === o.Lz
                            ? { type: i.I.DEEPLINK, href: e }
                            : '_blank' !== s && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(a.url, c)
                              ? { type: i.I.INTERNAL, href: e }
                              : { type: i.I.EXTERNAL, href: e }
                        : null;
                };
        },
        19996: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => u });
            var n = s(88800),
                o = s(53548),
                i = s(92009),
                l = s(62939),
                c = s(25356),
                a = s(67890);
            let r = (e, t, s) => {
                    let n = e.createBlockViewSession(),
                        o = !1;
                    return { claimLoadedSession: () => (o ? null : ((o = !0), n)), client: e, identity: t, loadedSession: n, screenSession: s };
                },
                u = (0, i.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: u, children: d, objectsCount: p }) => {
                        let _ = (0, a.N)(),
                            S = (0, o.useContext)(l.k)?.session,
                            I = [e, u, s, i].join(':'),
                            [m, T] = (0, o.useState)(() => r(_, I, S));
                        (m.client !== _ || m.identity !== I || m.screenSession !== S) && T(r(_, I, S));
                        let N = (0, o.useMemo)(
                            () => ({
                                claimLoadedSession: m.claimLoadedSession,
                                loadedSession: m.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: i, blockType: u, objectsCount: p },
                            }),
                            [e, t, s, i, u, p, m.claimLoadedSession, m.loadedSession],
                        );
                        return (0, n.jsx)(c.p, { value: N, children: d });
                    },
                );
        },
        23248: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => r });
            var n = s(88800),
                o = s(53548),
                i = s(92009),
                l = s(25356),
                c = s(69952),
                a = s(67890);
            let r = (0, i.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: s, objectPosY: i, objectType: r }) => {
                    let u = (0, a.N)(),
                        d = (0, o.useContext)(l.p)?.loadedSession,
                        p = [r, t, s, i].join(':'),
                        [_, S] = (0, o.useState)(() => ({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() }));
                    (_.client !== u || _.identity !== p || _.blockSession !== d) &&
                        S({ client: u, identity: p, blockSession: d, viewSession: u.createBlockViewSession() });
                    let I = (0, o.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: s, objectPosY: i, objectType: r }, viewSession: _.viewSession }),
                        [t, s, i, r, _.viewSession],
                    );
                    return (0, n.jsx)(c.l, { value: I, children: e });
                },
            );
        },
        24975: (e, t, s) => {
            'use strict';
            (s.r(t), s.d(t, { NotFound: () => v }));
            var n = s(88800),
                o = s(65724),
                i = s(84961),
                l = s(74648);
            s(30282);
            var c = s(7356),
                a = s(15816),
                r = s(19996),
                u = s(23248),
                d = s(65338),
                p = s(17392),
                _ = s(52300),
                S = s(66719),
                I = s(29504),
                m = s(98427),
                T = s(44230),
                N = s(4370),
                y = s(95210),
                h = s(56248),
                A = s(53548),
                E = s(72288),
                b = s(26827),
                O = s.n(b),
                k = s(67618),
                R = s(29993),
                L = s(96817),
                C = s(78940);
            let f = () => {
                    let e = (0, k.S)(),
                        t = (0, C.Z)(N.Z.main.href),
                        s = (0, R.c)(() => {
                            (e({ to: c.AppScreen.MainScreen }), t());
                        });
                    return (0, n.jsx)(L.$, {
                        onClick: s,
                        className: O().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, n.jsx)(I.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, n.jsx)(l.A, { id: 'navigation.page-main' }) }),
                    });
                },
                g = (0, i.PA)((e) => {
                    let { className: t, title: s, description: i, iconVariant: d = 'musicLogo', iconClassName: m, iconSize: b } = e,
                        { contentRef: k, setContentScrollRef: R } = (0, T.g)();
                    return (
                        (0, a.u)(),
                        (0, y.N)(!0),
                        !(function () {
                            let { location: e } = (0, E.g)();
                            (0, A.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, n.jsxs)(S.N, {
                            className: (0, o.$)(O().root, { [O().root_desktop]: !k }, t),
                            containerClassName: O().container,
                            ref: R,
                            'data-test-id': p.e8.notFound.NOT_FOUND,
                            children: [
                                (0, n.jsx)(h.L, { withBackwardFallback: '/', className: O().navigation, withForwardControl: !1 }),
                                (0, n.jsx)(r.F, {
                                    blockId: c.EntityTypes.Error,
                                    blockType: c.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, n.jsxs)('div', {
                                        className: O().content,
                                        children: [
                                            (0, n.jsx)(_.I, { className: (0, o.$)(O().icon, m), variant: d, size: b }),
                                            (0, n.jsx)(I.DZ, {
                                                className: (0, o.$)(O().title, O().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': p.e8.notFound.NOT_FOUND_TITLE,
                                                children: s || (0, n.jsx)(l.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, n.jsx)(I.HL, {
                                                className: (0, o.$)(O().text, O().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: i || (0, n.jsx)(l.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, n.jsx)(u.B, {
                                                objectType: c.DomainObjectType.Link,
                                                objectId: N.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, n.jsx)(f, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                v = (e) =>
                    (0, n.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: m.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: c.PageStyles.Fullscreen,
                        pagePlacement: c.PagePlacements.Fullscreen,
                        mainObjectType: c.DomainObjectType.NonApplicable,
                        mainObjectId: c.DomainObjectType.NonApplicable,
                        children: (0, n.jsx)(g, { ...e }),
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
        28166: (e, t, s) => {
            'use strict';
            s.d(t, { Lz: () => n, ov: () => o });
            let n = ''.concat('yandexmusic', ':'),
                o = ''.concat(n, '//');
        },
        29725: (e, t, s) => {
            'use strict';
            (s.r(t), s.d(t, { default: () => r }));
            var n = s(88800),
                o = s(84961),
                i = s(53548),
                l = s(24975),
                c = s(72288);
            let a = (0, o.PA)(() => {
                    let { concerts: e } = (0, c.g)();
                    return (
                        (0, i.useEffect)(
                            () => () => {
                                e.resetPageData();
                            },
                            [e],
                        ),
                        (0, n.jsx)(l.NotFound, {})
                    );
                }),
                r = () => (0, n.jsx)(a, {});
        },
        38860: (e, t, s) => {
            'use strict';
            s.d(t, { z: () => i });
            var n = s(53548),
                o = s(41168);
            let i = () => (0, n.useContext)(o.P);
        },
        41168: (e, t, s) => {
            'use strict';
            s.d(t, { P: () => n });
            let n = (0, s(53548).createContext)(null);
        },
        44230: (e, t, s) => {
            'use strict';
            s.d(t, { M: () => o, g: () => i });
            var n = s(53548);
            let o = (0, n.createContext)({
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
                i = () => (0, n.useContext)(o);
        },
        46422: (e, t, s) => {
            'use strict';
            s.d(t, { Q: () => o, W: () => i });
            var n = s(53548);
            let o = (0, n.createContext)({
                pushState: () => {},
                replaceState: () => {},
                forward: () => {},
                back: () => {},
                canForward: !1,
                canBack: !1,
                state: null,
                length: 0,
            });
            function i() {
                return (0, n.useContext)(o);
            }
        },
        46777: (e, t, s) => {
            'use strict';
            s.d(t, { J: () => l });
            var n = s(55482),
                o = s(53548),
                i = s(46422);
            let l = (e) => {
                let t = (0, i.W)(),
                    s = (0, o.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                if (e && !t.canBack) return void t.replaceState({ href: e });
                                null == t || t.back();
                            }, 200),
                        [t, e],
                    ),
                    l = (0, o.useMemo)(
                        () =>
                            (0, n.A)(() => {
                                null == t || t.forward();
                            }, 200),
                        [t],
                    );
                return { canBack: !!e || t.canBack, canForward: t.canForward, moveBack: s, moveForward: l };
            };
        },
        50320: (e) => {
            e.exports = { root: 'NavigationControls_root__V2A3_' };
        },
        56248: (e, t, s) => {
            'use strict';
            s.d(t, { L: () => I });
            var n = s(88800),
                o = s(65724),
                i = s(84961),
                l = s(53548),
                c = s(50987),
                a = s(17392),
                r = s(29993),
                u = s(96817),
                d = s(52300),
                p = s(46777),
                _ = s(50320),
                S = s.n(_);
            let I = (0, i.PA)((e) => {
                let {
                        withBackwardControl: t = !0,
                        withForwardControl: s = !0,
                        shouldFocusOnMount: i = !0,
                        className: _,
                        withBackwardFallback: I,
                        buttonSize: m = 'xxs',
                        onBackwardClick: T,
                    } = e,
                    { formatMessage: N } = (0, c.A)(),
                    { canBack: y, canForward: h, moveBack: A, moveForward: E } = (0, p.J)(I),
                    b = (0, l.useRef)(null),
                    O = (0, r.c)((e) => {
                        if ((e.stopPropagation(), T)) return void T();
                        A();
                    }),
                    k = (0, r.c)((e) => {
                        (e.stopPropagation(), E());
                    });
                return (
                    (0, l.useEffect)(() => {
                        i && b.current && y && b.current.focus();
                    }, [y]),
                    (0, n.jsxs)('div', {
                        className: (0, o.$)(S().root, _),
                        'data-test-id': a.Kq.navigation.NAVIGATION_CONTROLS,
                        children: [
                            t &&
                                (0, n.jsx)(u.$, {
                                    ref: b,
                                    'aria-label': N({ id: 'navigation.go-back' }),
                                    radius: 'round',
                                    disabled: !y,
                                    size: m,
                                    icon: (0, n.jsx)(d.I, { size: 'xxs', variant: 'arrowLeft' }),
                                    onClick: O,
                                    'data-test-id': a.Kq.navigation.NAVIGATION_BACKWARD_BUTTON,
                                }),
                            s &&
                                (0, n.jsx)(u.$, {
                                    'aria-label': N({ id: 'navigation.go-forward' }),
                                    radius: 'round',
                                    disabled: !h,
                                    size: m,
                                    icon: (0, n.jsx)(d.I, { size: 'xxs', variant: 'arrowRight' }),
                                    onClick: k,
                                    'data-test-id': a.Kq.navigation.NAVIGATION_FORWARD_BUTTON,
                                }),
                        ],
                    })
                );
            });
        },
        59886: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => u });
            var n = s(53548),
                o = s(25356),
                i = s(905),
                l = s(69952),
                c = s(62939),
                a = s(55490),
                r = s(6890);
            let u = () => {
                let e = (0, n.useContext)(c.k),
                    t = e?.isReady ? e.scope : null,
                    s = (0, n.useContext)(a.F) ?? r.Ve,
                    u = (0, n.useContext)(i.S),
                    d = (0, n.useContext)(o.p),
                    p = (0, n.useContext)(l.l),
                    _ = (0, n.useMemo)(() => (t && d ? { block: d.scope, filter: u, object: p?.scope ?? null, screen: t, tab: s } : null), [d, u, p, t, s]);
                return (0, n.useMemo)(() => (d && _ ? { block: d, object: p, snapshot: _ } : null), [d, p, _]);
            };
        },
        65338: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => _ });
            var n = s(88800),
                o = s(53548),
                i = s(62939),
                l = s(92009),
                c = s(67890),
                a = s(7356),
                r = s(32384),
                u = s(19025);
            let d = new WeakMap();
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
                        d.get(t) ??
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
                    (d.set(t, s), (this.queue = s));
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
            let _ = (0, l.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let l = (0, c.N)(),
                        d = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [_, S] = (0, o.useState)(() => {
                            let e = new p(l.createScreenSession().screenViewUuid, l);
                            return { client: l, input: s, isReady: d, scope: d ? l.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: n }) => {
                            let { hash: i } = (0, u.g)(),
                                l = (0, o.useRef)(void 0);
                            (0, o.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === l.current) {
                                    let { href: e, search: t } = window.location;
                                    l.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let o = l.current;
                                o &&
                                    s &&
                                    i &&
                                    ((l.current = null),
                                    (0, r.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: n,
                                        hash: i,
                                        deepLink: o,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, i, s, n]);
                        })({ client: l, enabled: t, isScreenReady: d, to: s.pageId }),
                        _.client !== l || _.input.pageId !== s.pageId || _.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new p(l.createScreenSession().screenViewUuid, l),
                            o = { client: l, input: s, isReady: d, scope: d ? l.createScreenScope(s, t) : null, session: t };
                        return (S(o), (0, n.jsx)(i.k, { value: o, children: e }));
                    }
                    if (
                        _.isReady !== d ||
                        _.input.mainObjectType !== s.mainObjectType ||
                        _.input.mainObjectId !== s.mainObjectId ||
                        _.input.displayReasonId !== s.displayReasonId ||
                        _.input.pageIdForFrom !== s.pageIdForFrom ||
                        _.input.pagePlacement !== s.pagePlacement ||
                        _.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ..._, input: s, isReady: d, scope: d ? l.createScreenScope(s, _.session) : null };
                        return (S(t), (0, n.jsx)(i.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(i.k, { value: _, children: e });
                },
            );
        },
        67618: (e, t, s) => {
            'use strict';
            s.d(t, { S: () => a });
            var n = s(53548),
                o = s(92009),
                i = s(67890),
                l = s(59886),
                c = s(84429);
            let a = (0, o.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, i.N)(),
                    t = (0, l.w)(),
                    s = (0, n.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, c.c)((e) => {
                    t?.object &&
                        s &&
                        s.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        75722: (e, t, s) => {
            Promise.resolve().then(s.bind(s, 29725));
        },
        78940: (e, t, s) => {
            'use strict';
            (s.d(t, { Z: () => a }), s(30282));
            var n = s(58390),
                o = s(29993),
                i = s(67174),
                l = s(15947),
                c = s(97261);
            let a = (e) => {
                let t = (0, n.useRouter)(),
                    { href: s, target: a } = (0, i.u)(e);
                return (0, o.c)((e) => {
                    let n = (0, l.U)(s, window.location.href, a);
                    if (!n) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (n.type === c.I.EXTERNAL || n.type === c.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: s } = (0, i.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, s);
                              })(n.href)
                            : t.push(n.href));
                });
            };
        },
        95210: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => i });
            var n = s(53548),
                o = s(38860);
            let i = (e) => {
                let t = (0, n.useRef)(!1),
                    s = (0, o.z)();
                (0, n.useEffect)(() => {
                    (e && (null == s || s.disable(), (t.current = !0)), !e && t.current && (null == s || s.enable(), (t.current = !1)));
                }, [e, s]);
            };
        },
        97261: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => n });
            var n = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        98427: (e, t, s) => {
            'use strict';
            s.d(t, { b: () => n });
            var n = (function (e) {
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
        (e.O(0, [9904, 5442, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 4732, 9087, 1598, 6719, 763, 2670, 7358], () => e((e.s = 75722))), (_N_E = e.O()));
    },
]);

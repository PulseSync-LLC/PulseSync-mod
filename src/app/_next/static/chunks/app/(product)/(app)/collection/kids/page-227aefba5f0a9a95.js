(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6363, 6413],
    {
        6322: (e, t, s) => {
            'use strict';
            s.d(t, { l: () => r });
            var i = s(88800),
                n = s(15077),
                a = s(33719);
            let r = (e) => {
                let { playlist: t, closeToast: s } = e;
                return (0, i.jsx)(a.k, {
                    closeToast: s,
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => p });
            var i = s(88800),
                n = s(74648),
                a = s(58390),
                r = s(17392),
                o = s(29993),
                l = s(96817),
                c = s(29504),
                d = s(99890),
                u = s(4086),
                m = s(41928);
            let p = (e) => {
                let { size: t = 'm', variant: s = 'default', color: p = 'primary', withRipple: h = !0, buttonText: _, isBlock: k, key: g, className: y } = e,
                    v = (0, a.useRouter)(),
                    x = (0, m.N)().get(u.QG),
                    C = (0, o.c)(() => {
                        x.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), v.push(x.authorizationUrl));
                    });
                return (0, i.jsx)(
                    l.$,
                    {
                        onClick: C,
                        className: y,
                        isBlock: k,
                        color: p,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': r.S7.UNAUTHORIZED_BUTTON,
                        children: _ || (0, i.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(n.A, { id: 'authorization.enter-button' }) }),
                    },
                    g,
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
        10829: (e, t, s) => {
            'use strict';
            s.d(t, { K: () => y });
            var i = s(88800),
                n = s(65724),
                a = s(84961),
                r = s(53548),
                o = s(17392),
                l = s(34126),
                c = s(39079),
                d = s(72288),
                u = s(39267),
                m = s(13619),
                p = s(73805),
                h = s(15232),
                _ = s(56712),
                k = s(26243),
                g = s.n(k);
            let y = (0, a.PA)((e) => {
                var t;
                let {
                        track: s,
                        playContextParams: a,
                        className: k,
                        withDNDBlock: y,
                        isDragging: v,
                        draggingClassName: x,
                        ignoreDislikedStyles: C,
                        withSecondaryColor: b,
                        handleRemove: j,
                        withDislike: f,
                        withTrailer: S = !0,
                        beforeTitle: T,
                        removeButtonAriaLabel: N,
                        hideControls: A,
                    } = e,
                    O = (0, c.D)({ playContextParams: a, entityId: s.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, d.g)(),
                    P = (0, l.X)(s.trackSource, { isMobile: L }),
                    w = (0, r.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.q, {
                                isAvailable: s.isAvailable,
                                isDisliked: s.isDisliked,
                                coverUri: s.coverUri,
                                title: s.title,
                                className: g().playButtonCell,
                                ignoreDislikedStyles: C,
                                radius: 'xs',
                                ...e,
                            }),
                        [C, s.coverUri, s.isAvailable, s.isDisliked, s.title],
                    );
                return (0, i.jsx)(_.C, {
                    className: (0, n.$)(k, { [g().trackWithDots]: y, [g().important]: y }),
                    track: s,
                    beforeBlock: y ? (0, i.jsx)(m.O, { className: (0, n.$)(g().dots, x), isDragging: v }) : void 0,
                    meta: (0, i.jsx)(h.j, { withArtistLink: P, beforeTitle: T, track: s, ignoreDislikedStyles: C, withSecondaryColor: b }),
                    playButtonCellRender: w,
                    controls: (0, i.jsx)(p.Q, {
                        track: s,
                        className: g().controlsBarCell,
                        ignoreDislikedStyles: C,
                        utmLink: null == (t = a.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: b,
                        handleRemove: j,
                        withDislike: f,
                        withTrailer: S,
                        removeButtonAriaLabel: N,
                        hideControls: A,
                    }),
                    ...O,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        14586: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 63828)));
        },
        15232: (e, t, s) => {
            'use strict';
            s.d(t, { j: () => S });
            var i = s(88800),
                n = s(65724),
                a = s(84961),
                r = s(53548),
                o = s(50987),
                l = s(58390),
                c = s(17392),
                d = s(79070),
                u = s(17610),
                m = s(29504),
                p = s(13946),
                h = s(55693),
                _ = s(72288),
                k = s(24548),
                g = s(85587),
                y = s(90224),
                v = s(91292),
                x = s(7608),
                C = s(6667),
                b = s(85463),
                j = s(65462),
                f = s.n(j);
            let S = (0, a.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: s,
                        track: a,
                        albumArtists: j,
                        withExplicitMark: S,
                        withSecondaryColor: T,
                        captionSize: N = 'm',
                        explicitSize: A = 'xxxs',
                        withAllArtistsTitle: O,
                        textClassName: L,
                        artistsClassName: P,
                        ignoreDislikedStyles: w,
                        withCustomTooltip: I = !0,
                        hasLineClamp: E = !0,
                        withSavingQueryParams: B,
                        beforeTitle: R,
                        withArtistLink: D,
                        variant: U,
                        withTrackLink: q,
                        afterTitle: z,
                        withContextMenuArtists: M,
                    } = e,
                    { formatMessage: K } = (0, o.A)(),
                    { sendNavigateSearchFeedback: W } = (0, h.z)(),
                    {
                        settings: { isMobile: H },
                        slam: V,
                    } = (0, _.g)(),
                    $ = (0, C.$)({ withCustomTooltip: I }),
                    F = (0, l.useSearchParams)(),
                    Y = (0, x.B)(a, {
                        isMobile: H,
                        isOfflineModeEnabled: V.isOfflineModeEnabled,
                        albumArtists: j,
                        withTrackLink: q,
                        withArtistLink: D,
                        variant: U,
                        withExplicitMark: S,
                        query: B ? Object.fromEntries(F) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: Z,
                        tooltipText: G,
                        titleAttribute: Q,
                        versionTitleAttribute: J,
                        isTooltipEnabled: ee,
                    } = ((e, t, s, i) => {
                        var n, a;
                        let { canEnableCustomTooltip: r, isMobile: o } = s,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, i),
                            c = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (n = t.version) ? n : ''),
                            d = i({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (a = e.version) ? a : ''),
                            tooltipText: c,
                            isTooltipEnabled: r && !o,
                            titleAttribute: !r && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: r ? void 0 : t.version,
                        };
                    })(a, Y, { canEnableCustomTooltip: $, isMobile: H }, K),
                    et = (0, b.O)({ track: a, onNavigate: W, withSavingQueryParams: B, entityType: g.n.TRACK }),
                    es = (0, r.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.m_, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: G,
                                hoverSettings: k.V,
                                children: (0, i.jsx)(m.HL, {
                                    className: (0, n.$)(f().text, f().title),
                                    type: 'entity',
                                    size: N,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: X,
                                }),
                            }),
                        [N, X, G, ee],
                    ),
                    ei = (0, d.L)(() =>
                        Y.shouldShowRemovedTitle
                            ? (0, i.jsx)(u.m_, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: G,
                                  hoverSettings: k.V,
                                  children: (0, i.jsx)(m.HL, {
                                      className: (0, n.$)(f().text, f().title),
                                      type: 'entity',
                                      size: N,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: Q,
                                      children: X,
                                  }),
                              })
                            : Y.link
                              ? (0, i.jsx)(v.N, {
                                    onClick: et,
                                    className: f().albumLink,
                                    href: Y.link.href,
                                    'aria-label': Z,
                                    title: Q,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: es(),
                                })
                              : es({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    en = (0, r.useMemo)(() => +!!E, [E]);
                return (0, i.jsx)('div', {
                    className: (0, n.$)(f().root, { [f().root_disabled]: !a.isAvailable, [f().root_disliked]: a.isDisliked && !w, [f().root_withSecondaryColor]: T }, t),
                    children: (0, i.jsxs)('div', {
                        className: f().metaContainer,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, n.$)(f().titleContainer, { [f().titleContainer_withVersion]: a.version }, s),
                                children: [
                                    (0, i.jsxs)(m.HL, {
                                        className: (0, n.$)(f().text, L),
                                        type: 'entity',
                                        size: N,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            R,
                                            ei,
                                            Y.version &&
                                                (0, i.jsxs)(m.HL, {
                                                    className: (0, n.$)(f().text, f().version),
                                                    type: 'entity',
                                                    size: N,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: J,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', Y.version],
                                                }),
                                        ],
                                    }),
                                    Y.explicitMark &&
                                        (0, i.jsx)(y.N, {
                                            containerClassName: f().explicitMarkContainer,
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            size: A,
                                            variant: Y.explicitMark,
                                            className: f().explicitMark,
                                            trackId: a.id,
                                        }),
                                    z,
                                ],
                            }),
                            Y.artists.length > 0 &&
                                (0, i.jsx)(p.i, {
                                    className: (0, n.$)(f().text, { [f().artists]: E }, P, L),
                                    withAllArtistsTitle: O,
                                    linkClassName: (0, n.$)(f().text, f().link),
                                    captionClassName: (0, n.$)(f().text, f().artistCaption),
                                    artists: Y.artists,
                                    withLink: Y.withArtistLink,
                                    lineClamp: en,
                                    captionSize: N,
                                    withContextMenu: M,
                                }),
                        ],
                    }),
                });
            });
        },
        15816: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => m });
            var i = s(53548),
                n = s(32384),
                a = s(92009),
                r = s(90796),
                o = s(6890),
                l = s(62939),
                c = s(19025),
                d = s(58096),
                u = s(84429);
            let m = (0, a.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: s, tab: a } = (0, d.j)(),
                    m = (0, i.useContext)(l.k)?.session,
                    { current: p } = (0, i.useRef)(Symbol()),
                    h = !!s,
                    _ = (i) => {
                        if (!e || !m || !s?.pageId || void 0 === t || !h) return !1;
                        let r = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(a ?? o.Ve),
                        };
                        return (i ? m.open(p, () => (0, n.Fn)(e, r)) : m.close(p, () => (0, n.PO)(e, r)), !0);
                    },
                    [k, g] = (0, i.useState)(() => ({ session: m, send: _, opened: !1 })),
                    y = k;
                (k.session !== m && g((y = { session: m, send: _, opened: !1 })),
                    (0, i.useInsertionEffect)(() => {
                        h && void 0 !== t && (y.send = _);
                    }, [y, t, h, _]));
                let v = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, i.useEffect)(
                    () => (
                        v(y, !0),
                        () => {
                            (y.opened && v(y, !1), y.session?.release(p));
                        }
                    ),
                    [p, y, v],
                ),
                    (0, i.useEffect)(() => {
                        v(y, !0);
                    }, [y, t, h, v]));
            });
        },
        17017: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { Z: () => i }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(i || (i = {})));
        },
        17657: (e) => {
            e.exports = {
                root: 'PlaylistCard_root__i3pR4',
                srTitleLink: 'PlaylistCard_srTitleLink__Gg2Dy',
                controls: 'PlaylistCard_controls__Ej8Rz',
                cover: 'PlaylistCard_cover__tpK5L',
                coverBlock: 'PlaylistCard_coverBlock__1slsN',
                image: 'PlaylistCard_image__Li6oy',
                titleLink: 'PlaylistCard_titleLink__H8qEc',
                artists: 'PlaylistCard_artists__HtVIF',
                artistLink: 'PlaylistCard_artistLink__jx3KB',
                playButton: 'PlaylistCard_playButton__eaduk',
                likeButton: 'PlaylistCard_likeButton__RYXJz',
                menuButton: 'PlaylistCard_menuButton__jFcWr',
                pinButton: 'PlaylistCard_pinButton__jhWnL',
                trailerButton: 'PlaylistCard_trailerButton__Qjg_U',
                control: 'PlaylistCard_control__73YUq',
            };
        },
        19548: (e, t, s) => {
            'use strict';
            s.d(t, { W: () => l });
            var i = s(53548),
                n = s(92009),
                a = s(19025),
                r = s(67890),
                o = s(59886);
            let l = (0, n.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, i.useRef)(!1),
                    s = (0, r.N)(),
                    { hash: n } = (0, a.g)(),
                    l = (0, o.w)(),
                    c = (0, i.useMemo)(() => (l ? s.createBlockReporter(l.snapshot) : null), [s, l]);
                (0, i.useEffect)(() => {
                    e && l && c && !t.current && c.loaded({ objectsCount: l.snapshot.block.objectsCount, viewUuid: l.block.loadedSession.start() }) && (t.current = !0);
                }, [e, n, c, l]);
            });
        },
        19840: (e, t, s) => {
            'use strict';
            (s.d(t, { G: () => n }), s(46606));
            var i = s(91136);
            class n extends i.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, t) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: t.cause }),
                        (this.statusCode = t.statusCode),
                        Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        23248: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => c });
            var i = s(88800),
                n = s(53548),
                a = s(92009),
                r = s(25356),
                o = s(69952),
                l = s(67890);
            let c = (0, a.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: s, objectPosY: a, objectType: c }) => {
                    let d = (0, l.N)(),
                        u = (0, n.useContext)(r.p)?.loadedSession,
                        m = [c, t, s, a].join(':'),
                        [p, h] = (0, n.useState)(() => ({ client: d, identity: m, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (p.client !== d || p.identity !== m || p.blockSession !== u) &&
                        h({ client: d, identity: m, blockSession: u, viewSession: d.createBlockViewSession() });
                    let _ = (0, n.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: s, objectPosY: a, objectType: c }, viewSession: p.viewSession }),
                        [t, s, a, c, p.viewSession],
                    );
                    return (0, i.jsx)(o.l, { value: _, children: e });
                },
            );
        },
        24460: (e, t, s) => {
            'use strict';
            s.d(t, { A: () => m });
            var i = s(88800),
                n = s(96706),
                a = s(53548),
                r = s(50987),
                o = s(29595),
                l = s(74965),
                c = s(72288),
                d = s(66943),
                u = s(6322);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: s } = (0, l.l)(),
                    { formatMessage: m } = (0, r.A)(),
                    [p, h] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void s((0, i.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let r = await e.togglePin();
                    (h(!1),
                        r
                            ? s((0, i.jsx)(u.l, { playlist: a }), { containerId: o.u.INFO })
                            : s((0, i.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t.isAuthorized, p, e, s, m]);
            };
        },
        26243: (e) => {
            e.exports = {
                playButtonCell: 'TrackPlaylist_playButtonCell__Q6YT_',
                controlsBarCell: 'TrackPlaylist_controlsBarCell__6clda',
                dots: 'TrackPlaylist_dots__nLYej',
                trackWithDots: 'TrackPlaylist_trackWithDots__EU6LD',
                important: 'TrackPlaylist_important__n8Tjb',
            };
        },
        30832: (e, t, s) => {
            'use strict';
            s.d(t, { T: () => r });
            var i = s(88800),
                n = s(15077),
                a = s(42729);
            let r = (e) => {
                let { playlist: t, closeToast: s } = e;
                return (0, i.jsx)(a.O, {
                    entityVariant: n.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: s,
                    coverUri: t.coverUri,
                });
            };
        },
        41911: (e, t, s) => {
            'use strict';
            // for PulseSync: BEGIN import the download icon for playlist menu actions

            var pulseSyncPlaylistDownloadIcons = s(52300);
            // for PulseSync: END import the download icon for playlist menu actions
            s.d(t, { B: () => J });
            // for PulseSync WebHost: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = s(88800),
                pulseSyncMenuItems = s(19934),
                pulseSyncMenuIcons = s(52300);
            // for PulseSync WebHost: END imports for native addon context menu items
            var i = s(88800),
                n = s(65724),
                a = s(84961),
                r = s(53548),
                o = s(50987),
                l = s(7356),
                c = s(45149),
                d = s(67618),
                u = s(4638),
                m = s(17392),
                p = s(18593),
                h = s(29993),
                _ = s(79070),
                k = s(29832),
                g = s(52300),
                y = s(7555),
                v = s(29504),
                x = s(13946),
                C = s(85902),
                b = s(24460),
                j = s(5407),
                f = s(57934),
                S = s(84384),
                T = s(4795),
                N = s(78940),
                A = s(55693),
                O = s(39079),
                L = s(72288),
                P = s(86298),
                w = s(81877),
                I = s(49738),
                E = s(91292),
                B = s(56862),
                R = s(16704),
                D = s(56446),
                U = s(36207),
                q = s(47513),
                z = s(19934),
                M = s(48749),
                K = s(22505),
                W = s(9618),
                H = s(95210),
                V = s(46936),
                $ = s(97956),
                F = s(93091),
                Y = s(27817),
                X = s(15425);
            let Z = (0, a.PA)((e) => {
                var t;
                let { playlist: s, onOpenChange: n, open: a, ...r } = e,
                    { shouldShowBuySubscriptionModal: c, showBuySubscriptionModal: d } = (0, W.q)(),
                    {
                        experiments: u,
                        settings: { isMobile: p },
                        trailer: _,
                        user: k,
                    } = (0, L.g)(),
                    g = (0, C.K)(s),
                    y = (0, b.A)(s),
                    v = (0, f.F)(),
                    { formatMessage: x } = (0, o.A)(),
                    S = (0, j.P)(),
                    T = u.checkExperiment($.z.WebEditorsFeatures, 'on'),
                    N = (0, M.A)({ entityVariant: V.D.PLAYLIST, urlParams: { id: s.uid, kind: s.kind } });
                (0, H.N)(a);
                let A = (0, h.c)(() => {
                    if (c) return void d();
                    S() || (_.openPlaylistTrailer(s.id), v(l.DomainObjectType.Playlist, s.id));
                });
                // for PulseSync WebHost: BEGIN playlist context and native addon menu item rendering
                let pulseSyncInjectPlaylistMenuItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                        eventDetail: {
                            id: String(s.kind ?? s.id),
                            uuid: String(s.uuid ?? ''),
                            url: String(s.url ?? ''),
                            ...(s.title
                                ? {
                                      title: String(s.title),
                                  }
                                : {}),
                        },
                        renderItem: ({ key, payload, activate }) => {
                            const label = String(payload?.label ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim();
                            if (!label || !icon) return null;
                            return (0, pulseSyncMenuJsx.jsx)(
                                pulseSyncMenuItems.Dr,
                                {
                                    icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.I, {
                                        variant: icon,
                                        size: 'xxs',
                                    }),
                                    onClick: () => {
                                        (activate(), n?.(!1));
                                    },
                                    children: label,
                                    'data-pulsesync-addon-menu-item': '',
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END playlist context and native addon menu item rendering
                return (0, i.jsxs)(z.W1, {
                    title: s.title,
                    onOpenChange: n,
                    open: a,
                    offsetOptions: 10,
                    isMobile: p,
                    ariaLabel: x({ id: 'interface-actions.context-menu' }),
                    containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                    ...r,
                    // for PulseSync WebHost: BEGIN inject native addon items into the playlist context menu
                    children: pulseSyncInjectPlaylistMenuItems([
                        T && (0, i.jsx)(K.d, { entityVariant: V.D.PLAYLIST, adminUrl: s.isFavouritePlaylist ? void 0 : N }),
                        !p && (0, i.jsx)(Y.L, { onClick: y, isPinned: s.isPinned }),
                        !s.isFavouritePlaylist && (0, i.jsx)(F.T, { onClick: g, isLiked: s.isLiked, disabled: !k.isAuthorized }),
                        // for PulseSync: BEGIN download-to-file action in the playlist context menu
                        (s.tracksCount ?? 1) > 0 &&
                            (0, i.jsx)(z.Dr, {
                                onClick: s.downloadToFile,
                                icon: (0, i.jsx)(pulseSyncPlaylistDownloadIcons.I, { variant: 'download', size: 'xxs' }),
                                children: 'Скачать в файл',
                            }),
                        // for PulseSync: END download-to-file action in the playlist context menu
                        (null == (t = s.trailer) ? void 0 : t.isAvailable) && (0, i.jsx)(X.N, { onClick: A, disabled: !s.isAvailable }),
                    ]),
                    // for PulseSync WebHost: END inject native addon items into the playlist context menu
                });
            });
            var G = s(17657),
                Q = s.n(G);
            let J = (0, a.PA)((e) => {
                let { className: t, playlist: s, children: a, contentLinesCount: z, customDescription: M, onCoverMouseDown: K } = e,
                    W = (0, c.D)(),
                    {
                        trailer: H,
                        user: V,
                        paywall: { modal: $ },
                    } = (0, L.g)(),
                    { from: F, utmLink: Y } = (0, S.f)({ contextId: s.uuid, contextType: p.K.Playlist }),
                    { formatMessage: X } = (0, o.A)(),
                    { sendLikeSearchFeedback: G, sendNavigateSearchFeedback: J, sendPlaySearchFeedback: ee } = (0, A.z)(),
                    [et, es] = (0, r.useState)(!1),
                    [ei, en] = (0, r.useState)(!1),
                    [ea, er] = (0, r.useState)(!1),
                    eo = (0, q.r)(s),
                    el = (0, C.K)(s),
                    ec = (0, b.A)(s),
                    ed = (0, d.S)(),
                    eu = (0, u.g)(),
                    em = (0, N.Z)(s.url),
                    ep = (0, f.F)(),
                    eh = (0, j.P)(),
                    e_ = (0, h.c)((e) => {
                        if ((e.stopPropagation(), eh())) return void e.preventDefault();
                        (H.setUtmLink(Y), H.openPlaylistTrailer(s.id), ep(l.DomainObjectType.Playlist, s.id));
                    }),
                    [ek, eg] = (0, r.useState)(!1),
                    { isPlaying: ey, togglePlay: ev } = (0, O.D)({
                        playContextParams: { contextData: { type: p.K.Playlist, meta: { id: s.id, uuid: s.uuid }, from: F, utmLink: Y }, loadContextMeta: !0 },
                    }),
                    ex = (0, h.c)(() => {
                        (ed({ to: l.AppScreen.PlaylistScreen }), null == J || J());
                    }),
                    eC = (0, h.c)((e) => {
                        (ex(), em(e));
                    }),
                    eb = (0, T.N)(),
                    ej = (0, h.c)(() => {
                        if (!eh()) {
                            if (eb) return void $.open();
                            (et || ey || (es(!0), null == ee || ee()), ev(), ey || eu());
                        }
                    }),
                    ef = (0, h.c)(() => {
                        (ei || s.isLiked || (en(!0), null == G || G()), el());
                    }),
                    eS = (0, h.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eT = (0, h.c)((e) => {
                        (er(e), eg(e));
                    }),
                    eN = (0, r.useMemo)(() => {
                        var e;
                        return M
                            ? (0, i.jsx)(v.HL, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: M }, s.getKey('description'))
                            : (null == (e = s.artists) ? void 0 : e.length)
                              ? (0, i.jsx)(
                                    x.i,
                                    { className: Q().artists, artists: s.artists, lineClamp: 1, linkClassName: Q().artistLink, captionSize: 's' },
                                    s.getKey('description'),
                                )
                              : void 0;
                    }, [M, s]),
                    eA = (0, _.L)(() => {
                        if (!s.isFavouritePlaylist)
                            return (0, i.jsx)(
                                I.c,
                                {
                                    className: (0, n.$)(Q().likeButton, Q().control),
                                    isLiked: s.isLiked,
                                    onClick: ef,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !V.isAuthorized,
                                },
                                s.getKey('LikeButton'),
                            );
                    }),
                    eO = (0, r.useMemo)(() => {
                        var e;
                        if (null == s || null == (e = s.trailer) ? void 0 : e.isAvailable)
                            return (0, i.jsx)(
                                U.n,
                                {
                                    children: (0, i.jsx)(
                                        D.k,
                                        { className: (0, n.$)(Q().trailerButton, Q().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: e_ },
                                        s.getKey('TrailerButton'),
                                    ),
                                },
                                s.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [e_, s]),
                    eL = (0, r.useMemo)(
                        () => (0, i.jsx)(B.O, { onClick: ec, isPinned: s.isPinned, className: (0, n.$)(Q().pinButton, Q().control), withRipple: !1 }, s.getKey('PinButton')),
                        [ec, s],
                    ),
                    eP = (0, r.useMemo)(
                        () =>
                            (0, i.jsx)(y.t, {
                                className: Q().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, i.jsxs)('div', {
                                    className: Q().coverBlock,
                                    onClick: eC,
                                    onMouseDown: K,
                                    children: [
                                        (0, i.jsx)(w.B, {
                                            className: Q().image,
                                            src: s.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: eo,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, i.jsx)(k.hg, {
                                            isVisible: ea || ek,
                                            className: Q().controls,
                                            playControl: (0, i.jsx)(
                                                R.D,
                                                {
                                                    className: (0, n.$)(Q().playButton, Q().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: ej,
                                                    isPlaying: ey,
                                                    disabled: !s.isAvailable,
                                                },
                                                s.getKey('PlayButton'),
                                            ),
                                            likeControl: eA,
                                            menuControl: (0, i.jsx)(
                                                Z,
                                                {
                                                    playlist: s,
                                                    onOpenChange: eT,
                                                    open: ea,
                                                    onClick: eS,
                                                    className: (0, n.$)(Q().menuButton, Q().control),
                                                    icon: (0, i.jsx)(g.I, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                s.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eL,
                                            trailerControl: eO,
                                        }),
                                    ],
                                }),
                            }),
                        [eC, K, s, eo, ea, ek, ej, ey, eA, eT, eS, eL, eO],
                    ),
                    ew = !!s.actualLikesCount && !s.isLikesCountHidden;
                return (0, i.jsxs)(k.MN, {
                    ref: W,
                    'aria-label': eo,
                    className: (0, n.$)(Q().root, t),
                    title: (0, i.jsx)(v.HL, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, i.jsx)(E.N, { className: Q().titleLink, href: s.url, tabIndex: -1, onClick: ex, children: s.title }),
                    }),
                    srTitle: (0, i.jsx)(E.N, { className: Q().srTitleLink, href: s.url, onClick: ex, children: s.title }),
                    contentLinesCount: z,
                    view: eP,
                    description: eN,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        ew &&
                            (0, i.jsx)(P.x, {
                                ariaLabel: X({ id: 'entity-names.likes-counter' }, { counter: s.actualLikesCount }),
                                likesCount: s.actualLikesCount,
                                isLiked: s.isLiked,
                                handleLikeClick: el,
                            }),
                        a,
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
        44616: (e) => {
            e.exports = {
                root: 'CarouselWithColumnsBlock_root__v_qoo',
                controls: 'CarouselWithColumnsBlock_controls__yCSFo',
                item: 'CarouselWithColumnsBlock_item__RBGs4',
                item_columns_one: 'CarouselWithColumnsBlock_item_columns_one__GuhDB',
                item_columns_two: 'CarouselWithColumnsBlock_item_columns_two__46rgZ',
                column: 'CarouselWithColumnsBlock_column__oMRES',
                backwardControl: 'CarouselWithColumnsBlock_backwardControl__b_uKR',
                controlsContainer: 'CarouselWithColumnsBlock_controlsContainer__4_1Ao',
            };
        },
        46606: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { X: () => i }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(i || (i = {})));
        },
        47513: (e, t, s) => {
            'use strict';
            s.d(t, { r: () => a });
            var i = s(53548),
                n = s(50987);
            let a = (e) => {
                let { formatMessage: t } = (0, n.A)();
                return (0, i.useMemo)(() => {
                    let s = '';
                    e.isLiked && !e.actualLikesCount
                        ? (s = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (s =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let i = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(i, ' ').concat(s);
                }, [t, e]);
            };
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => _ });
            var i = s(88800),
                n = s(84961),
                a = s(58390),
                r = s(65724),
                o = s(74648),
                l = s(29504),
                c = s(7628),
                d = s(42674),
                u = s.n(d);
            let m = (0, n.PA)(() =>
                (0, i.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, i.jsx)(l.DZ, {
                            className: (0, r.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(l.HL, {
                            className: (0, r.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var p = s(4370),
                h = s(72288);
            let _ = (0, n.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: n } = (0, h.g)();
                return n.isAuthorized ? t : (s && (0, a.redirect)(p.Z.main.href), (0, i.jsx)(m, {}));
            });
        },
        63828: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionKidsPage: () => q });
            var i = s(88800),
                n = s(65724),
                a = s(84961),
                r = s(53548),
                o = s(50987),
                l = s(74648),
                c = s(7356),
                d = s(65338),
                u = s(17392),
                m = s(18593),
                p = s(54667),
                h = s(79070),
                _ = s(52300),
                k = s(66719),
                g = s(29504),
                y = s(99279),
                v = s(74929),
                x = s(69630),
                C = s(80715),
                b = s(76843),
                j = s(10829),
                f = s(98427),
                S = s(84384),
                T = s(46422),
                N = s(44230),
                A = s(37670),
                O = s(4370),
                L = s(72288),
                P = s(98644),
                w = s(67984),
                I = s(86790),
                E = s(60266),
                B = s(93317),
                R = s(93015),
                D = s(95332),
                U = s.n(D);
            let q = (0, a.PA)(() => {
                let {
                        collection: { kids: e },
                    } = (0, L.g)(),
                    { contentScrollRef: t, setContentScrollRef: s } = (0, N.g)(),
                    a = (0, T.W)(),
                    { from: D } = (0, S.f)({ pageId: f.b.COLLECTION_KIDS }),
                    { formatMessage: q } = (0, o.A)();
                ((0, r.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                    (0, A.J)(e.isResolved));
                let z = (0, h.L)(() =>
                    e.tracks.loadedItems.slice(0, 5).map((t, s) => {
                        let n = {
                            contextData: { type: m.K.Various, meta: { id: t.entityId }, from: D },
                            queueParams: { index: s },
                            loadContextMeta: !1,
                            entitiesData: e.tracks.sonataEntitiesData,
                        };
                        return t.type === p.S.MUSIC
                            ? (0, i.jsx)(j.K, { track: t, playContextParams: n }, s)
                            : (0, i.jsx)(b.K, { track: t, playContextParams: n, withPodcastName: t.isTrackPodcast }, s);
                    }),
                );
                if (e.isNeededToLoad) {
                    let t = [e.albums.getData({ pageSize: 8 }), e.playlists.getData({ pageSize: 8 }), e.tracks.getData({ pageSize: 5 })];
                    (0, r.use)(Promise.allSettled(t));
                }
                return e.isRejected
                    ? (0, i.jsx)(y.SomethingWentWrong, {})
                    : (0, i.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: c.AppScreen.CollectionKids,
                          pageIdForFrom: f.b.COLLECTION_KIDS,
                          children: (0, i.jsxs)(x.h, {
                              scrollElement: t,
                              outerTitle: q({ id: 'kids.for-kids' }),
                              children: [
                                  (0, i.jsx)(B.Y, {
                                      variant: B.V.TEXT,
                                      withForwardControl: !1,
                                      withBackwardControl: a.canBack,
                                      children: (0, i.jsx)(g.DZ, { variant: 'h2', weight: 'bold', size: 'xl', children: (0, i.jsx)(l.A, { id: 'kids.for-kids' }) }),
                                  }),
                                  (0, i.jsxs)(k.N, {
                                      className: U().root,
                                      containerClassName: U().content,
                                      ref: s,
                                      'data-test-id': u.Xk.collection.COLLECTION_KIDS_PAGE,
                                      children: [
                                          !e.shouldShowContent &&
                                              (0, i.jsxs)('div', {
                                                  className: U().emptyBlock,
                                                  children: [
                                                      (0, i.jsx)(_.I, { className: U().emptyBlockIcon, variant: 'album' }),
                                                      (0, i.jsx)(g.DZ, {
                                                          className: U().emptyBlockTitle,
                                                          variant: 'h3',
                                                          size: 'xs',
                                                          children: (0, i.jsx)(l.A, { id: 'kids.empty-collection-text' }),
                                                      }),
                                                  ],
                                              }),
                                          e.tracks.shouldShowContent &&
                                              (0, i.jsx)(w.$, {
                                                  blockHeaderClassName: (0, n.$)(U().carouselBlockHeader, U().carouselBlock),
                                                  carouselItemClassName: (0, n.$)(U().tracksCarouselItem, U().important),
                                                  blockHeaderTitle: q({ id: 'kids.favourite-tracks-and-episodes' }),
                                                  shimmer: (0, i.jsx)(R.D, { variant: P.X.PLAYLIST, isActive: !0 }),
                                                  maxColumnsCount: w.D.ONE,
                                                  isShimmerVisible: e.tracks.isShimmerVisible,
                                                  isShimmerActive: !0,
                                                  itemsCountPerColumn: 5,
                                                  viewAllActionLink: O.Z.collectionKidsTracks.href,
                                                  children: z,
                                              }),
                                          e.albums.shouldShowContent &&
                                              (0, i.jsx)(v.p, {
                                                  headerClassName: (0, n.$)(U().carouselBlock, U().carouselBlockHeader),
                                                  containerClassName: U().carouselBlock,
                                                  title: q({ id: 'kids.albums-and-podcasts' }),
                                                  albums: e.albums.loadedItems,
                                                  headingVariant: 'h2',
                                                  isShimmerVisible: e.albums.isShimmerVisible,
                                                  isShimmerActive: !0,
                                                  viewAllActionLink: O.Z.collectionKidsAlbums.href,
                                              }),
                                          e.playlists.shouldShowContent &&
                                              (0, i.jsx)(C.E, {
                                                  headerClassName: (0, n.$)(U().carouselBlock, U().carouselBlockHeader),
                                                  containerClassName: U().carouselBlock,
                                                  title: q({ id: 'entity-names.artist-playlist' }),
                                                  playlists: e.playlists.loadedItems,
                                                  headingVariant: 'h2',
                                                  isShimmerVisible: e.playlists.isShimmerVisible,
                                                  isShimmerActive: !0,
                                                  viewAllActionLink: O.Z.collectionKidsPlaylists.href,
                                              }),
                                          (0, i.jsx)(E.A, { children: (0, i.jsx)(I.w, { className: U().footer }) }),
                                      ],
                                  }),
                              ],
                          }),
                      });
            });
        },
        65338: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => p });
            var i = s(88800),
                n = s(53548),
                a = s(62939),
                r = s(92009),
                o = s(67890),
                l = s(7356),
                c = s(32384),
                d = s(19025);
            let u = new WeakMap();
            class m {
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
                                i = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                s();
                                            } finally {
                                                ((t = !1), e.length > 0 && i());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (s(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), i());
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
            let p = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let r = (0, o.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === l.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [p, h] = (0, n.useState)(() => {
                            let e = new m(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: i }) => {
                            let { hash: a } = (0, d.g)(),
                                r = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: t } = window.location;
                                    r.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = r.current;
                                n &&
                                    s &&
                                    a &&
                                    ((r.current = null),
                                    (0, c.ID)(e, {
                                        pageId: l.AppScreen.Link,
                                        from: l.AppScreen.Link,
                                        to: i,
                                        hash: a,
                                        deepLink: n,
                                        entityType: l.EntityTypes.Deeplink,
                                        entityId: l.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, a, s, i]);
                        })({ client: r, enabled: t, isScreenReady: u, to: s.pageId }),
                        p.client !== r || p.input.pageId !== s.pageId || p.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new m(r.createScreenSession().screenViewUuid, r),
                            n = { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, t) : null, session: t };
                        return (h(n), (0, i.jsx)(a.k, { value: n, children: e }));
                    }
                    if (
                        p.isReady !== u ||
                        p.input.mainObjectType !== s.mainObjectType ||
                        p.input.mainObjectId !== s.mainObjectId ||
                        p.input.displayReasonId !== s.displayReasonId ||
                        p.input.pageIdForFrom !== s.pageIdForFrom ||
                        p.input.pagePlacement !== s.pagePlacement ||
                        p.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ...p, input: s, isReady: u, scope: u ? r.createScreenScope(s, p.session) : null };
                        return (h(t), (0, i.jsx)(a.k, { value: t, children: e }));
                    }
                    return (0, i.jsx)(a.k, { value: p, children: e });
                },
            );
        },
        66363: (e, t, s) => {
            'use strict';
            s.d(t, { NS: () => a, Nh: () => n, xW: () => r });
            var i = s(9519);
            let n = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class a {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            let s = e.cause;
                            if (n(s)) {
                                var i, a, r, o, l, c, d, u, m, p, h, _, k, g;
                                let n = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (i = s.request) ? void 0 : i.method) || (null == (a = s.options) ? void 0 : a.method),
                                        url: (null == (r = s.request) ? void 0 : r.url) || (null == (o = s.options) ? void 0 : o.url),
                                        headers: this.getHeaders((null == (l = s.request) ? void 0 : l.headers) || (null == (c = s.options) ? void 0 : c.headers)),
                                        body: (null == (d = s.request) ? void 0 : d.json) || (null == (u = s.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== s.response &&
                                    (n.response = {
                                        statusCode: s.response.statusCode,
                                        headers: this.getHeaders(s.response.headers),
                                        time: null == (g = s.response.timings) || null == (k = g.phases) ? void 0 : k.total,
                                    });
                                let y = this.getUrl((null == (m = s.request) ? void 0 : m.url) || (null == (p = s.options) ? void 0 : p.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (h = s.request) ? void 0 : h.method) || (null == (_ = s.options) ? void 0 : _.method), ' ')
                                        .concat(y.origin, ' ')
                                        .concat(y.pathname)
                                        .concat(y.search),
                                    n,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, s;
                                let i = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(i.origin, ' ')
                                        .concat(i.pathname)
                                        .concat(i.search),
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
                        (0, i._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (n(t)) {
                                var s, i, a, r, o, l, c, d, u, m, p, h, _, k;
                                let n = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (s = t.request) ? void 0 : s.method) || (null == (i = t.options) ? void 0 : i.method),
                                        url: (null == (a = t.request) ? void 0 : a.url) || (null == (r = t.options) ? void 0 : r.url),
                                        headers: this.getHeaders((null == (o = t.request) ? void 0 : o.headers) || (null == (l = t.options) ? void 0 : l.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (n.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (k = t.response.timings) || null == (_ = k.phases) ? void 0 : _.total,
                                    });
                                let g = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (m = t.options) ? void 0 : m.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (p = t.request) ? void 0 : p.method) || (null == (h = t.options) ? void 0 : h.method), ' ')
                                        .concat(g.origin, ' ')
                                        .concat(g.pathname)
                                        .concat(g.search, ', reason: ')
                                        .concat(e.name),
                                    n,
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
            let r = [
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
        67984: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => y, D: () => k });
            var i = s(88800),
                n = s(65724),
                a = s(35802),
                r = s(53548),
                o = s(35412),
                l = s(7356),
                c = s(23248),
                d = s(17392),
                u = s(53323),
                m = s(18486),
                p = s(31764),
                h = s(44616),
                _ = s.n(h),
                k = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let g = (e) => {
                    let {
                            className: t,
                            forwardRef: s,
                            isShimmerVisible: h,
                            isColumnsShimmerVisible: k,
                            isHeaderWithoutControls: g,
                            maxColumnsCount: y,
                            carouselItemClassName: v,
                            carouselClassName: x,
                            children: C,
                            itemsCountPerColumn: b,
                            shimmer: j,
                            viewAllActionLink: f,
                            blockHeaderClassName: S,
                            additionalControl: T,
                            blockHeaderDescription: N,
                            blockHeaderTitle: A,
                            blockHeaderCoverUrl: O,
                            withBlockHeaderDescription: L,
                            withBlockHeaderCover: P,
                            blockHeaderHeadingVariant: w,
                            isShimmerActive: I,
                            shouldResetCarouselScroll: E,
                            beforeCarousel: B,
                            ...R
                        } = e,
                        [D, U] = (0, r.useState)(),
                        q = (0, r.useId)(),
                        z = (0, r.useRef)(null),
                        M = 'two' === y,
                        K = 'string' == typeof f ? String(f) : '',
                        W = null != k ? k : h,
                        H = (0, r.useCallback)(
                            (e) => {
                                let t = (0, a.A)(e, b).slice(0, M ? 2 : 1);
                                return (
                                    1 === t.length ? U('one') : U('two'),
                                    t.map((e, t) => (0, i.jsx)('div', { className: _().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [b, M],
                        ),
                        V = (0, r.useMemo)(() => {
                            if (W) return H(Array.from({ length: 2 * b }, (e, t) => (0, r.cloneElement)(j, { key: t })));
                            return H(C);
                        }, [C, H, W, b, j]),
                        $ = (0, r.useMemo)(
                            () =>
                                g
                                    ? null
                                    : (0, i.jsxs)('div', {
                                          className: _().controlsContainer,
                                          children: [T, (0, i.jsx)(p.X, { carouselRef: z, className: _().controls, backwardControlClassName: _().backwardControl })],
                                      }),
                            [T, g],
                        );
                    return (
                        (0, r.useEffect)(() => {
                            z.current && E && z.current.scrollTo(0, 0);
                        }, [E]),
                        (0, i.jsxs)('section', {
                            ref: s,
                            className: (0, n.$)(_().root, t),
                            ...(0, o.OZ)(R),
                            children: [
                                (0, i.jsx)(c.B, {
                                    objectType: l.DomainObjectType.Shortcut,
                                    objectId: K,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(m.T, {
                                        coverUrl: O,
                                        title: A,
                                        description: N,
                                        className: S,
                                        labeledForId: q,
                                        viewAllActionLink: f,
                                        controls: $,
                                        isShimmerVisible: h,
                                        isShimmerActive: I,
                                        withDescription: L,
                                        withCover: P,
                                        headingVariant: w,
                                    }),
                                }),
                                B,
                                (0, i.jsx)(u.F, {
                                    itemClassName: (0, n.$)(_().item, _()['item_columns_'.concat(W && M ? 'two' : D)], v),
                                    className: x,
                                    ref: z,
                                    'aria-labelledby': q,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: V,
                                }),
                            ],
                        })
                    );
                },
                y = (0, r.forwardRef)((e, t) => (0, i.jsx)(g, { forwardRef: t, ...e }));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function s(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function i(e) {
                var i = [];
                return (function e(n) {
                    if (null === n || 'object' != typeof n) return n;
                    if (-1 !== i.indexOf(n)) return '[Circular]';
                    if ((i.push(n), 'function' == typeof n.toJSON))
                        try {
                            var a = e(n.toJSON());
                            return (i.pop(), a);
                        } catch (e) {
                            return s(e);
                        }
                    if (Array.isArray(n)) {
                        var r = n.map(e);
                        return (i.pop(), r);
                    }
                    var o = Object.keys(n).reduce(function (i, a) {
                        return (
                            (i[a] = e(
                                (function (e, i) {
                                    if (t.call(e, i))
                                        try {
                                            return e[i];
                                        } catch (e) {
                                            return s(e);
                                        }
                                    return e[i];
                                })(n, a),
                            )),
                            i
                        );
                    }, {});
                    return (i.pop(), o);
                })(e);
            }
            ((e.exports = function (e, t, s) {
                return JSON.stringify(i(e), t, s);
            }),
                (e.exports.ensureProperties = i));
        },
        74929: (e, t, s) => {
            'use strict';
            s.d(t, { p: () => u });
            var i = s(88800),
                n = s(53548),
                a = s(7356),
                r = s(19548),
                o = s(23248),
                l = s(47934),
                c = s(10079);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: s,
                        isShimmerActive: n,
                        title: d,
                        description: u,
                        albums: m,
                        className: p,
                        containerClassName: h,
                        headerClassName: _,
                        viewAllActionLink: k,
                        headingRef: g,
                        headingVariant: y,
                        shouldSendAnalyticsOnLoaded: v,
                        ...x
                    } = e;
                    return (
                        (0, r.W)({ enabled: !!v && !s }),
                        (0, i.jsx)(l.O, {
                            isShimmerVisible: s,
                            isShimmerActive: n,
                            className: p,
                            headerClassName: _,
                            containerClassName: h,
                            ref: t,
                            title: d,
                            description: u,
                            viewAllActionLink: k,
                            headingRef: g,
                            headingVariant: y,
                            ...x,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, i.jsx)(
                                              o.B,
                                              {
                                                  objectType: a.DomainObjectType.Album,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, i.jsx)(c.a, {
                                                      album: e,
                                                      contentLinesCount: 3,
                                                      withAddition: !e.isNonMusic,
                                                      withLikesCount: e.isNonMusic,
                                                  }),
                                              },
                                              e.id,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, n.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        80715: (e, t, s) => {
            'use strict';
            s.d(t, { E: () => u });
            var i = s(88800),
                n = s(53548),
                a = s(7356),
                r = s(19548),
                o = s(23248),
                l = s(47934),
                c = s(41911);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: s,
                        isShimmerActive: n,
                        title: d,
                        description: u,
                        playlists: m,
                        containerClassName: p,
                        className: h,
                        headerClassName: _,
                        viewAllActionLink: k,
                        headingVariant: g,
                        shouldSendAnalyticsOnLoaded: y,
                        ...v
                    } = e;
                    return (
                        (0, r.W)({ enabled: !!y && !s }),
                        (0, i.jsx)(l.O, {
                            isShimmerVisible: s,
                            isShimmerActive: n,
                            className: h,
                            headerClassName: _,
                            containerClassName: p,
                            ref: t,
                            title: d,
                            description: u,
                            viewAllActionLink: k,
                            headingVariant: g,
                            ...v,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, i.jsx)(
                                              o.B,
                                              {
                                                  objectType: a.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, i.jsx)(c.B, { playlist: e, contentLinesCount: 3 }),
                                              },
                                              e.key,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, n.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        85902: (e, t, s) => {
            'use strict';
            s.d(t, { K: () => p });
            var i = s(88800),
                n = s(96706),
                a = s(53548),
                r = s(50987),
                o = s(79390),
                l = s(29595),
                c = s(74965),
                d = s(72288),
                u = s(66943),
                m = s(30832);
            let p = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: s } = (0, c.l)(),
                    [p, h] = (0, a.useState)(!1),
                    { formatMessage: _ } = (0, r.A)();
                return (0, a.useCallback)(async () => {
                    if (!t.isAuthorized) return void s((0, i.jsx)(u.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), url: e.url, isLiked: !e.isLiked };
                    h(!0);
                    let r = await e.toggleLike();
                    (h(!1),
                        r === o.f.OK
                            ? s((0, i.jsx)(m.T, { playlist: a }), { containerId: l.u.INFO })
                            : s((0, i.jsx)(u.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t.isAuthorized, p, e, _, s]);
            };
        },
        89916: (e, t, s) => {
            'use strict';
            s.d(t, { GX: () => a.G, X1: () => i.X, m5: () => n.m });
            var i = s(46606),
                n = s(91136),
                a = s(19840);
            s(17017);
        },
        91136: (e, t, s) => {
            'use strict';
            s.d(t, { m: () => n });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: n = {}, ...a } = t,
                        r = e || 'Internal error';
                    (super(r, a), (this.message = r), (this.code = s), (this.data = n), (this.stack = Error(r).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class n extends i {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: t = 'E_HTTP_CLIENT', ...s } = {}) {
                    (super(e, { code: t, ...s }), Object.setPrototypeOf(this, n.prototype));
                }
            }
        },
        94159: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => u });
            var i = s(53548),
                n = s(32384),
                a = s(92009),
                r = s(90796),
                o = s(6890),
                l = s(19025),
                c = s(58096),
                d = s(84429);
            let u = (0, a.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(r.I),
                    { hash: t } = (0, l.g)(),
                    { screen: s, tab: a } = (0, c.j)();
                return (0, d.c)((i) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...i,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(a ?? o.Ve),
                        });
                });
            });
        },
        95332: (e) => {
            e.exports = {
                root: 'CollectionKidsPage_root__nfE01',
                content: 'CollectionKidsPage_content__hVB40',
                carouselBlocks: 'CollectionKidsPage_carouselBlocks__q7f0T',
                tracksCarouselItem: 'CollectionKidsPage_tracksCarouselItem__8WvD0',
                important: 'CollectionKidsPage_important__GkZJX',
                carouselBlock: 'CollectionKidsPage_carouselBlock___6XRJ',
                carouselBlockHeader: 'CollectionKidsPage_carouselBlockHeader__fqs_v',
                emptyBlock: 'CollectionKidsPage_emptyBlock__dc50I',
                emptyBlockIcon: 'CollectionKidsPage_emptyBlockIcon__eVAMs',
                emptyBlockTitle: 'CollectionKidsPage_emptyBlockTitle__TYUpU',
                footer: 'CollectionKidsPage_footer__wEREs',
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
            s.d(t, { SomethingWentWrong: () => O });
            var i = s(88800),
                n = s(65724),
                a = s(84961),
                r = s(53548),
                o = s(74648);
            s(30282);
            var l = s(7356),
                c = s(15816),
                d = s(94159),
                u = s(65338),
                m = s(96817),
                p = s(52300),
                h = s(29504),
                _ = s(44230),
                k = s(4370),
                g = s(72288),
                y = s(97956),
                v = s(56248),
                x = s(90688),
                C = s(78940);
            let b = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var j = s(96856),
                f = s.n(j);
            let S = (0, a.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: a } = e,
                    { slam: r } = (0, g.g)(),
                    { contentRef: l } = (0, _.g)(),
                    c = (0, C.Z)(k.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, n.$)(f().root, t),
                    children: [
                        s &&
                            (0, i.jsx)(v.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(f().navigation, { [f().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: a,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, n.$)(f().content, { [f().content_shrink]: !s }),
                            children: [
                                (0, i.jsx)(x._V, { className: f().image, src: b.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: f().message,
                                    children: [
                                        (0, i.jsx)(h.DZ, {
                                            className: f().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(h.HL, {
                                            className: f().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                r.hasDownloadedTracks &&
                                    (0, i.jsx)(m.$, {
                                        className: f().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(h.HL, {
                                            className: f().buttonText,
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
            var T = s(9184),
                N = s.n(T);
            let A = (0, a.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: a } = e,
                        u = (0, r.useContext)(g.P),
                        { contentRef: x } = (0, _.g)(),
                        C = null == u ? void 0 : u.experiments.checkExperiment(y.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let b = (0, d.I)(),
                        j = (0, r.useCallback)(() => {
                            (b({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = k.Z.main.href));
                        }, [b]);
                    return C
                        ? (0, i.jsx)(S, { className: t, withBackwardControl: s, onBack: a })
                        : (0, i.jsxs)('div', {
                              className: (0, n.$)(N().root, t),
                              children: [
                                  s &&
                                      (0, i.jsx)(v.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(N().navigation, { [N().navigation_desktop]: !x }),
                                          withForwardControl: !1,
                                          onBackwardClick: a,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, n.$)(N().content, { [N().content_shrink]: !s }),
                                      children: [
                                          (0, i.jsx)(p.I, { className: N().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.DZ, {
                                              className: (0, n.$)(N().title, N().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(h.HL, {
                                              className: (0, n.$)(N().text, N().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(m.$, {
                                              onClick: j,
                                              className: N().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(h.HL, {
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
                O = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(A, { ...e }),
                    });
            O.displayName = 'SomethingWentWrong';
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => a, UC: () => r, dM: () => o, uV: () => l });
            var i = s(89916),
                n = s(66363);
            let a = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                r = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof i.m5) || !(0, n.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, n.Nh)(e.cause)) return;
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
                2828, 9904, 8809, 1713, 4988, 4829, 1191, 5047, 8546, 1061, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 2837, 6949, 4732, 9087,
                1598, 6719, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 2088, 8979, 818, 7053, 3300, 763, 2670, 7358,
            ],
            () => e((e.s = 14586)),
        ),
            (_N_E = e.O()));
    },
]);

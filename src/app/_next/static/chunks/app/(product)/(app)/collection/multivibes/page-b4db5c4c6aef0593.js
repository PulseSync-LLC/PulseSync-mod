(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9754],
    {
        188: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var r = i(18593);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === r.K.Vibe;
            }
        },
        202: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => a });
            var r = i(39499),
                n = i(18755);
            let a = (e) => {
                let { format: t, onSuccess: i, onError: a } = e;
                return {
                    startClipboardWrite: (0, n.c)(() => {
                        let e = () => void 0,
                            n = () => void 0,
                            o = !1,
                            l = new Promise((t, i) => {
                                ((e = t), (n = i));
                            }),
                            s = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == i || i());
                                } catch (e) {
                                    o || null == a || a(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await l], { type: 'text/plain' }))() }));
                        return {
                            copy: (i) => (e(t(i)), s),
                            cancel: () => {
                                ((o = !0), n(new r.t('Clipboard write cancelled')));
                            },
                        };
                    }),
                };
            };
        },
        1344: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => n });
            let r = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                n = (e) =>
                    r.reduce((t, i) => {
                        let { queryKey: r, resultKey: n } = i;
                        return ('string' == typeof e[r] && (t[n] = e[r]), t);
                    }, {});
        },
        1500: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => C });
            var r = i(88800),
                n = i(50987),
                a = i(80822),
                o = i(7600),
                l = i(17392),
                s = i(18755),
                c = i(31006),
                u = i(4370),
                d = i(78940);
            let C = (e) => {
                let { isBlock: t = !0, onButtonClick: i } = e,
                    { formatMessage: C } = (0, n.A)(),
                    m = (0, d.Z)(u.Z.collectionVibeRooms.href),
                    _ = (0, o.S)(),
                    p = (0, s.c)(() => {
                        (m(), null == i || i(), _({ to: a.AppScreen.MultivibeScreen }));
                    });
                return (0, r.jsx)(c.t, {
                    color: 'secondary',
                    size: 'default',
                    onClick: p,
                    radius: 'xxxl',
                    isBlock: t,
                    'data-test-id': l.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                    children: C({ id: 'multivibe.go-to-collection-button-text' }),
                });
            };
        },
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => n });
            var r = i(67174);
            let n = {
                main: (0, r.u)('/'),
                chart: (0, r.u)('/chart'),
                chartPodcasts: (0, r.u)('/chart/podcasts'),
                collection: (0, r.u)('/collection'),
                collectionAlbums: (0, r.u)('/collection/albums'),
                collectionArtists: (0, r.u)('/collection/artists'),
                collectionClips: (0, r.u)('/collection/clips'),
                collectionDislikes: (0, r.u)('/collection/dislikes'),
                collectionKids: (0, r.u)('/collection/kids'),
                collectionKidsAlbums: (0, r.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, r.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, r.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, r.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, r.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, r.u)('/collection/multivibes'),
                collectionVibes: (0, r.u)('/collection/vibes'),
                collectionPlaylists: (0, r.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, r.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, r.u)('/collection/playlists/liked'),
                collectionShelf: (0, r.u)('/collection/shelf'),
                collectionShelfLiked: (0, r.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, r.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, r.u)('/collection/shelf/recently-played'),
                concerts: (0, r.u)('/concerts'),
                kids: (0, r.u)('/kids'),
                mixes: (0, r.u)('/mixes'),
                musicHistory: (0, r.u)('/music-history'),
                muzmarket: (0, r.u)('/muzmarket'),
                mymusic: (0, r.u)('/mymusic'),
                mymusicDownloadsTracks: (0, r.u)('/mymusic/downloads/tracks'),
                multivibe: (0, r.u)('/multivibe'),
                nonMusic: (0, r.u)('/non-music'),
                pay: (0, r.u)('/pay'),
                userSlides: (0, r.u)('/slides/user'),
                search: (0, r.u)('/search'),
                searchHistory: (0, r.u)('/search/history'),
                settings: (0, r.u)('/settings'),
                video: (0, r.u)('/video'),
            };
        },
        5407: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => _ });
            var r = i(88800),
                n = i(18755),
                a = i(74648),
                o = i(24767),
                l = i(59304),
                s = i(51028),
                c = i.n(s);
            let u = () =>
                (0, r.jsx)(l.$, {
                    message: (0, r.jsx)(o.t, { variant: 'div', size: 'm', className: c().notification, children: (0, r.jsx)(a.A, { id: 'ads.continue-ad' }) }),
                    coverRadius: 's',
                });
            var d = i(29595),
                C = i(74965),
                m = i(72288);
            let _ = () => {
                let { notify: e } = (0, C.l)(),
                    { advert: t } = (0, m.g)();
                return (0, n.c)(() => (t.isAdvertShown && e((0, r.jsx)(u, {}), { containerId: d.u.INFO }), !!t.isAdvertShown));
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => m });
            var r = i(88800),
                n = i(74648),
                a = i(58390),
                o = i(17392),
                l = i(18755),
                s = i(31006),
                c = i(24767),
                u = i(99890),
                d = i(4086),
                C = i(41928);
            let m = (e) => {
                let { size: t = 'm', variant: i = 'default', color: m = 'primary', withRipple: _ = !0, buttonText: p, isBlock: f, key: v, className: h } = e,
                    L = (0, a.useRouter)(),
                    g = (0, C.N)().get(d.QG),
                    b = (0, l.c)(() => {
                        g.authorizationUrl && ((0, u.uV)({ stage: 'attempt-start', trigger: 'user' }), L.push(g.authorizationUrl));
                    });
                return (0, r.jsx)(
                    s.t,
                    {
                        onClick: b,
                        className: h,
                        isBlock: f,
                        color: m,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: _,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(n.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
            };
        },
        8962: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => a });
            var r = i(51235),
                n = i(80989);
            let a = (e, t) => (0, r.A)((0, n.f)(e), (0, n.f)(t));
        },
        9630: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => n, e: () => a });
            var r = i(53548);
            let n = (0, r.createContext)(null);
            function a() {
                return (0, r.useContext)(n);
            }
        },
        11325: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'PlayButtonWithCover_root__s6Orw',
                coverImage: 'PlayButtonWithCover_coverImage__DhS1R',
                cover: 'PlayButtonWithCover_cover__5__Ms',
                playingAnimation: 'PlayButtonWithCover_playingAnimation__HWuOW',
                control: 'PlayButtonWithCover_control__iZy3t',
                playButton: 'PlayButtonWithCover_playButton__rV9pQ',
                playButton_loading: 'PlayButtonWithCover_playButton_loading__bqydK',
                'applying-setting': 'PlayButtonWithCover_applying-setting__ZvViA',
                root_current: 'PlayButtonWithCover_root_current__2QYEm',
                root_playing: 'PlayButtonWithCover_root_playing__tAgph',
                root_disabled: 'PlayButtonWithCover_root_disabled__EHoIx',
                root_withModalAccess: 'PlayButtonWithCover_root_withModalAccess__vTl65',
                root_disliked: 'PlayButtonWithCover_root_disliked__FoWzV',
                spinner: 'PlayButtonWithCover_spinner__ryn04',
                playButtonIcon: 'PlayButtonWithCover_playButtonIcon__DRjkN',
            };
        },
        12863: (e) => {
            e.exports = { root: 'VibeRoomCreateSuccess_root__bCDqM' };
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
        15077: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => r });
            var r = (function (e) {
                return (
                    (e.ARTIST = 'artist'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.VIBE = 'vibe'),
                    (e.PODCAST = 'podcast'),
                    (e.PODCAST_EPISODE = 'podcast-episode'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.AUDIOBOOK_EPISODE = 'audiobook-episode'),
                    (e.FAIRY_TALE = 'fairy-tale'),
                    (e.CLIP = 'clip'),
                    e
                );
            })({});
        },
        15324: (e) => {
            e.exports = { root: 'VirtualGrid_root__nSEzJ', column: 'VirtualGrid_column__P8hJp', row: 'VirtualGrid_row__PL5V_' };
        },
        15947: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => l });
            var r = i(33580),
                n = i(28166),
                a = i(97261);
            let o = [r.cy.HTTP, r.cy.HTTPS, r.cy.MAILTO, r.cy.TEL, n.Lz],
                l = (e, t, i) => {
                    let l;
                    try {
                        l = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let s = (0, r.Rj)(e, { allowedProtocols: new Set([...o, l.protocol]), baseUrl: l.href });
                    return s.isAllowed
                        ? s.url.protocol === n.Lz
                            ? { type: a.I.DEEPLINK, href: e }
                            : '_blank' !== i && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(s.url, l)
                              ? { type: a.I.INTERNAL, href: e }
                              : { type: a.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16112: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => x });
            var r = i(88800),
                n = i(96706),
                a = i(53548),
                o = i(50987),
                l = i(88572),
                s = i(29595),
                c = i(74965),
                u = i(72288),
                d = i(66943),
                C = i(65724),
                m = i(84961),
                _ = i(17392),
                p = i(65840),
                f = i(74402),
                v = i(97956),
                h = i(90420),
                L = i(15077),
                g = i(33719),
                b = i(55211),
                y = i(14329),
                E = i.n(y);
            let I = (0, m.PA)((e) => {
                let { vibe: t, closeToast: i } = e,
                    { experiments: n } = (0, u.g)(),
                    a = n.checkExperiment(v.z.WebNextWaveAgentExperiment, 'on'),
                    o = t.type === h.q7,
                    l = (0, p.L)(() => {
                        var e;
                        return a && t.agent
                            ? (0, r.jsx)(b.n, {
                                  agent: t.agent,
                                  shouldShowControl: !1,
                                  className: (0, C.$)(E().view, { [E().multivibeContainer]: o }),
                                  coverClassName: (0, C.$)({ [E().multivibeCover]: o }),
                                  entityCoverClassName: (0, C.$)({ [E().multivibeAvatar]: o }),
                                  controlClassName: (0, C.$)({ [E().multivibeControl]: o }),
                              })
                            : (0, r.jsx)(f._, {
                                  className: E().image,
                                  src: t.backgroundImageUrl,
                                  size: 100,
                                  fit: 'cover',
                                  withAvatarReplace: !0,
                                  'aria-hidden': !0,
                                  style: { backgroundColor: null == (e = t.colors) ? void 0 : e.average },
                                  withLoadingIndicator: !1,
                                  'data-test-id': _.S7.BASE_NOTIFICATION_PIN_VIBE_COVER,
                              });
                    }),
                    s = a && t.agent ? void 0 : 'round';
                return (0, r.jsx)(g.k, {
                    closeToast: i,
                    entityVariant: L.c.VIBE,
                    entityTitle: t.title,
                    entityDescription: t.getDescription(),
                    isPinned: t.isPinned,
                    customCover: l,
                    radius: s,
                    className: E().root,
                });
            });
            var A = i(93512);
            let x = (e, t) => {
                let { user: i, pinsCollection: C } = (0, u.g)(),
                    { notify: m } = (0, c.l)(),
                    { formatMessage: _ } = (0, o.A)(),
                    [p, f] = (0, a.useState)(!1);
                return (0, a.useCallback)(async () => {
                    if (!e) return;
                    if (!i.isAuthorized) return void m((0, r.jsx)(d.h, { error: _({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s.u.ERROR });
                    if (p) return;
                    let a = { ...(0, n.HO)(e), title: null != t ? t : e.title, isPinned: !e.isPinned, getDescription: e.getDescription },
                        o = (0, n.HO)(C.get(e.pinId));
                    f(!0);
                    let c = await e.togglePin();
                    (f(!1),
                        o &&
                            o.type === l._.WAVE_ITEM &&
                            o.data.backgroundImageUrl &&
                            ((a.backgroundImageUrl = o.data.backgroundImageUrl), (a.colors = o.data.colors), (a.agent = o.data.agent)),
                        c &&
                            'object' == typeof c &&
                            'data' in c &&
                            (c.data.backgroundImageUrl && (a.backgroundImageUrl = c.data.backgroundImageUrl),
                            c.data.colors && (a.colors = { average: c.data.colors.average, waveText: c.data.colors.waveText }),
                            c.data.agent && (a.agent = (0, A.K)(c.data.agent))),
                        c
                            ? m((0, r.jsx)(I, { vibe: a }), { containerId: s.u.INFO })
                            : m((0, r.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: s.u.ERROR }));
                }, [_, m, p, C, t, i.isAuthorized, e]);
            };
        },
        16704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => m });
            var r = i(88800),
                n = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(52104),
                s = i(17392),
                c = i(18755),
                u = i(31006),
                d = i(19696);
            let C = (0, n.PA)((e) => {
                    let {
                            iconSize: t,
                            className: i,
                            size: n,
                            variant: a = 'default',
                            isPlaying: C = !1,
                            onClick: m,
                            iconClassName: _,
                            disabled: p,
                            color: f,
                            buttonVariant: v = 'text',
                            children: h,
                            radius: L = 'round',
                            withHover: g,
                            withRipple: b = !1,
                            ariaDescribedBy: y,
                            forwardRef: E,
                            tabIndex: I,
                            ariaHidden: A,
                            shouldSendAnalyticsOnPlayClick: x,
                        } = e,
                        N = (0, l.g)(),
                        { formatMessage: T } = (0, o.A)(),
                        R = ''.concat(C ? 'pause' : 'play').concat('filled' === a ? '_filled' : ''),
                        S = C ? s.S7.PAUSE_BUTTON : s.S7.PLAY_BUTTON,
                        O = T(C ? { id: 'player-actions.pause' } : { id: 'player-actions.play' }),
                        w = (0, c.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == m || m(e), x && !C && N());
                        });
                    return (0, r.jsx)(u.t, {
                        className: i,
                        variant: v,
                        color: f,
                        radius: L,
                        size: n,
                        flexIcon: !0,
                        withRipple: b,
                        'aria-label': O,
                        onClick: w,
                        icon: (0, r.jsx)(d.t, { variant: R, size: t, className: _ }),
                        disabled: p,
                        withHover: g,
                        'aria-describedby': y,
                        ref: E,
                        tabIndex: I,
                        'aria-hidden': A,
                        'data-test-id': S,
                        children: h,
                    });
                }),
                m = (0, a.forwardRef)((e, t) => (0, r.jsx)(C, { forwardRef: t, ...e }));
        },
        21576: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => d });
            var r = i(88800),
                n = i(84961),
                a = i(53548),
                o = i(88542),
                l = i(47969),
                s = i(53360),
                c = i(15324),
                u = i.n(c);
            let d = (0, n.PA)((e) => {
                let {
                        count: t,
                        rowGap: i,
                        columnGap: n,
                        getEstimateRowSize: c,
                        minColumnCount: d = 2,
                        minColumnWidth: C,
                        maxColumnWidth: m,
                        maxColumnCount: _,
                        renderItemByIndex: p,
                        onChangeRange: f,
                    } = e,
                    [v, h] = (0, o.d)(),
                    {
                        virtualizer: L,
                        rowResizeObserver: g,
                        columnCount: b,
                        indices: y,
                    } = (0, l.L)({
                        count: t,
                        rowGap: i,
                        columnGap: n,
                        getEstimateRowSize: c,
                        minColumnCount: d,
                        minColumnWidth: C,
                        maxColumnWidth: m,
                        maxColumnCount: _,
                        containerRef: v,
                    });
                (0, a.useEffect)(() => {
                    !L.isScrolling && L.range && (null == f || f(L.range, b));
                }, [f, L.isScrolling, L.range, b]);
                let E = { '--virtual-grid-height': ''.concat(L.getTotalSize(), 'px'), '--virtual-grid-column-count': b, '--virtual-grid-column-gap': ''.concat(n, 'px') };
                return (0, r.jsx)('div', {
                    ref: h,
                    style: E,
                    className: u().root,
                    children: L.getVirtualItems().map((e) =>
                        (0, r.jsx)(
                            s.U,
                            {
                                className: u().row,
                                columnClassName: u().column,
                                virtualItem: e,
                                resizeObserver: g,
                                indices: y,
                                renderItemByIndex: p,
                                scrollMargin: L.options.scrollMargin,
                            },
                            e.key,
                        ),
                    ),
                });
            });
        },
        25572: (e) => {
            e.exports = {
                root: 'MultivibeImage_root__X8dC_',
                root_marginBlockStart: 'MultivibeImage_root_marginBlockStart__HuA2M',
                image: 'MultivibeImage_image___49QZ',
            };
        },
        27262: (e) => {
            e.exports = {
                animation_scaled: 'PinButton_animation_scaled__Aj6LA',
                scale: 'PinButton_scale__nyvJS',
                animation_unscaled: 'PinButton_animation_unscaled__QM3sC',
                unscale: 'PinButton_unscale__a8LwS',
            };
        },
        27506: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => r });
            var r = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        27817: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => d });
            var r = i(88800),
                n = i(84961),
                a = i(53548),
                o = i(74648),
                l = i(17392),
                s = i(19696),
                c = i(42551),
                u = i(72288);
            let d = (0, n.PA)((e) => {
                let { isPinned: t, onClick: i, disabled: n, className: d, iconClassName: C } = e,
                    { user: m } = (0, u.g)(),
                    _ = t ? 'unpin' : 'pin',
                    p = t ? l.S7.CONTEXT_MENU_UNPIN_BUTTON : l.S7.CONTEXT_MENU_PIN_BUTTON,
                    f = (0, a.useMemo)(() => (t ? (0, r.jsx)(o.A, { id: 'interface-actions.unpin' }) : (0, r.jsx)(o.A, { id: 'interface-actions.pin' })), [t]);
                return (0, r.jsx)(c.Dr, {
                    className: d,
                    onClick: i,
                    icon: (0, r.jsx)(s.t, { className: C, variant: _, size: 'xxs' }),
                    'data-test-id': p,
                    disabled: n || !m.isAuthorized,
                    children: f,
                });
            });
        },
        28166: (e, t, i) => {
            'use strict';
            i.d(t, { Lz: () => r, ov: () => n });
            let r = ''.concat('yandexmusic', ':'),
                n = ''.concat(r, '//');
        },
        29595: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => r });
            var r = (function (e) {
                return (
                    (e.INFO = 'INFO'),
                    (e.WEB_VIEW_INFO = 'WEB_VIEW_INFO'),
                    (e.ERROR = 'ERROR'),
                    (e.IMPORTANT = 'IMPORTANT'),
                    (e.PRODUCT_WITHOUT_RECOMMENDATION = 'PRODUCT_WITHOUT_RECOMMENDATION'),
                    (e.FULLSCREEN_INFO = 'FULLSCREEN_INFO'),
                    (e.FULLSCREEN_ERROR = 'FULLSCREEN_ERROR'),
                    (e.AD_INFO = 'AD_INFO'),
                    e
                );
            })({});
        },
        30664: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => u });
            var r = i(88800),
                n = i(65724),
                a = i(17392),
                o = i(74402),
                l = i(15757),
                s = i(25572),
                c = i.n(s);
            let u = (e) => {
                let {
                    radius: t = 'l',
                    size: i = 150,
                    src: s = 'avatars.mds.yandex.net/get-music-misc/29541/img.6a58b7c40bdb737c087aeab6/%%',
                    className: u,
                    imageClassName: d,
                    withSrcSet: C = !0,
                    withAspectRatio: m = !0,
                    withTopSpace: _ = !0,
                } = e;
                return (0, r.jsx)(l.t, {
                    className: (0, n.$)(c().root, u, { [c().root_marginBlockStart]: _ }),
                    radius: t,
                    children: (0, r.jsx)(o._, {
                        className: (0, n.$)(c().image, d),
                        src: s,
                        size: i,
                        alt: '',
                        'aria-hidden': !0,
                        fit: 'cover',
                        withAvatarReplace: !0,
                        withAspectRatio: m,
                        withSrcSet: C,
                        'data-test-id': a.Kq.multivibe.MULTIVIBE_MODAL_IMAGE,
                    }),
                });
            };
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => ({ uri: e.uri, color: e.color });
        },
        33719: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => g });
            var r = i(88800),
                n = i(65724),
                a = i(53548),
                o = i(17392),
                l = i(74402),
                s = i(12737),
                c = i(24767),
                u = i(50987),
                d = i(74648),
                C = i(18755),
                m = i(15077),
                _ = i(72288),
                p = i(97956),
                f = i(91292),
                v = i(59304),
                h = i(95641),
                L = i.n(h);
            let g = (e) => {
                let {
                        closeToast: t,
                        className: i,
                        coverUri: h,
                        entityTitle: g,
                        entityDescription: b,
                        entityVariant: y,
                        entityUrl: E,
                        customCover: I,
                        radius: A,
                        isPinned: x,
                    } = e,
                    N = (() => {
                        let { formatMessage: e } = (0, u.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, C.c)((i) => {
                            let { entityVariant: n, values: a, entityTitle: o, entityDescription: l } = i;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.album-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.album-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.audiobook-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.fairytale-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.podcast-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.playlist-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.artist-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.artist-pinned-in-menu' }, { entity: o }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, r.jsx)(d.A, { id: 'notifications-info.my-vibe-pinned-in-menu', values: a }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-pinned-in-menu' }, { entity: o }),
                                        };
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.entity-pinned-in-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.entity-pinned-in-menu' }, { entity: o, description: l }),
                                    };
                            }
                        });
                    })(),
                    T = (() => {
                        let { formatMessage: e } = (0, u.A)(),
                            { experiments: t } = (0, _.g)();
                        return (0, C.c)((i) => {
                            let { entityVariant: n, values: a, entityTitle: o, entityDescription: l } = i;
                            switch (n) {
                                case m.c.ALBUM:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.album-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.album-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.AUDIOBOOK:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.audiobook-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.audiobook-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.FAIRY_TALE:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.fairytale-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.fairytale-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.PODCAST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.podcast-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.podcast-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.PLAYLIST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.playlist-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.playlist-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.ARTIST:
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.artist-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.artist-unpinned-from-menu' }, { entity: o }),
                                    };
                                case m.c.VIBE:
                                    if (!t.checkExperiment(p.z.WebNextVibeDescription, 'on'))
                                        return {
                                            caption: (0, r.jsx)(d.A, { id: 'notifications-info.my-vibe-unpinned-from-menu', values: a }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-unpinned-from-menu' }, { entity: o }),
                                        };
                                    return {
                                        caption: (0, r.jsx)(d.A, { id: 'notifications-info.entity-unpinned-from-menu', values: a }),
                                        ariaLabel: e({ id: 'notifications-info.entity-unpinned-from-menu' }, { entity: o, description: l }),
                                    };
                            }
                        });
                    })(),
                    R = (0, a.useMemo)(
                        () =>
                            E
                                ? (0, r.jsx)(f.N, {
                                      className: L().link,
                                      href: E,
                                      title: g,
                                      children: (0, r.jsxs)(c.t, {
                                          className: L().title,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', g, '\xa0'],
                                      }),
                                  })
                                : (0, r.jsxs)(c.t, {
                                      className: L().title,
                                      variant: 'span',
                                      type: 'controls',
                                      size: 'm',
                                      lineClamp: 1,
                                      title: g,
                                      children: ['\xa0', g, '\xa0'],
                                  }),
                        [g, E],
                    ),
                    S = (0, a.useMemo)(
                        () => I || (0, r.jsx)(l._, { className: L().image, src: h, size: 100, fit: 'cover', withAvatarReplace: !0, 'aria-hidden': !0 }),
                        [h, I],
                    ),
                    O = (0, a.useMemo)(() => {
                        let e = { entity: R, description: b };
                        return x
                            ? N({ entityVariant: y, values: e, entityTitle: g, entityDescription: b })
                            : T({ entityVariant: y, values: e, entityTitle: g, entityDescription: b });
                    }, [R, b, x, T, y, g, N]);
                return (0, r.jsx)(v.$, {
                    className: (0, n.$)(L().root, { [L().root_withLongText]: y === m.c.AUDIOBOOK }, i),
                    closeToast: t,
                    cover: S,
                    message: (0, r.jsxs)(r.Fragment, {
                        children: [
                            (0, r.jsx)(s.t, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': O.ariaLabel }) }),
                            (0, r.jsx)(c.t, {
                                className: L().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': o.S7.BASE_NOTIFICATION_PIN_TEXT,
                                'aria-hidden': !0,
                                children: O.caption,
                            }),
                        ],
                    }),
                    coverRadius: A,
                });
            };
        },
        34362: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 48820)), Promise.resolve().then(i.bind(i, 90036)));
        },
        34945: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => s });
            var r = i(88800),
                n = i(65724),
                a = i(17392),
                o = i(97811),
                l = i.n(o);
            let s = (e) => {
                let { className: t, stopAnimation: i } = e;
                return (0, r.jsx)('div', { className: (0, n.$)(l().root, { [l().root_stopAnimation]: i }, t), 'data-test-id': a.S7.PLAYING_ANIMATION });
            };
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => a });
            var r = i(53548);
            i(30282);
            var n = i(58390);
            let a = (e) => {
                let t = (0, n.usePathname)(),
                    [i, a] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), a(!0));
                    }, [e, i, t]));
            };
        },
        38860: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => a });
            var r = i(53548),
                n = i(41168);
            let a = () => (0, r.useContext)(n.P);
        },
        39267: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => h });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                o = i(53548),
                l = i(50987),
                s = i(17392),
                c = i(15757),
                u = i(81038),
                d = i(72288),
                C = i(81877),
                m = i(16704),
                _ = i(34945),
                p = i(11325),
                f = i.n(p);
            let v = (0, a.PA)((e) => {
                    let {
                            className: t,
                            isAvailable: i,
                            isCoverAvailable: a = i,
                            hasContentRestrictionModalAccess: o,
                            isDisliked: p,
                            coverUri: v,
                            title: h,
                            onPlayButtonClick: L,
                            isPlaying: g,
                            isCurrent: b,
                            radius: y,
                            isPlayButtonLoading: E,
                            isLoading: I,
                            shouldShowControl: A = !0,
                            ariaDescribedBy: x,
                            ignoreDislikedStyles: N,
                            entityCoverStyle: T,
                            forwardRef: R,
                            playButtonIconSize: S = 'xs',
                            alt: O,
                            withLoadingIndicator: w,
                            coverClassName: M,
                            entityCoverClassName: P,
                            controlClassName: j,
                            fallbackIconSize: V = 'xs',
                        } = e,
                        { formatMessage: H } = (0, l.A)(),
                        {
                            settings: { isMobile: k },
                        } = (0, d.g)();
                    return (0, r.jsx)('div', {
                        className: (0, n.$)(f().root, t, {
                            [f().root_disabled]: !i,
                            [f().root_withModalAccess]: o,
                            [f().root_current]: b,
                            [f().root_disliked]: p && !N,
                            [f().root_playing]: g,
                        }),
                        'data-test-id': s.S7.PLAY_BUTTON_WITH_COVER,
                        children: (0, r.jsxs)(c.t, {
                            className: (0, n.$)(f().cover, M),
                            radius: y,
                            children: [
                                (0, r.jsx)(C.B, {
                                    className: (0, n.$)(f().coverImage, P),
                                    src: v,
                                    size: 100,
                                    alt: null != O ? O : H({ id: 'entity-names.track-name' }, { trackName: h }),
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    isAvailable: a,
                                    fallbackIconSize: V,
                                    style: T,
                                    withLoadingIndicator: w,
                                }),
                                A &&
                                    (0, r.jsxs)('div', {
                                        className: (0, n.$)(f().control, j),
                                        children: [
                                            !I && (0, r.jsx)(_.P, { stopAnimation: !g, className: f().playingAnimation }),
                                            I && k && (0, r.jsx)(u.y, { size: 'xs', className: f().spinner }),
                                            !k &&
                                                (0, r.jsx)(m.D, {
                                                    ref: R,
                                                    variant: 'filled',
                                                    className: (0, n.$)(f().playButton, { [f().playButton_loading]: E }),
                                                    iconClassName: f().playButtonIcon,
                                                    isPlaying: g,
                                                    onClick: L,
                                                    iconSize: S,
                                                    ariaDescribedBy: x,
                                                    disabled: !i && !o,
                                                }),
                                        ],
                                    }),
                            ],
                        }),
                    });
                }),
                h = (0, o.forwardRef)((e, t) => (0, r.jsx)(v, { forwardRef: t, ...e }));
        },
        41168: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => r });
            let r = (0, i(53548).createContext)(null);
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
        44230: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => n, g: () => a });
            var r = i(53548);
            let n = (0, r.createContext)({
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
                a = () => (0, r.useContext)(n);
        },
        46079: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            let r = (0, i(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        46372: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => y });
            var r = i(88800),
                n = i(50987),
                a = i(33580),
                o = i(39499),
                l = i(4086),
                s = i(41928),
                c = i(65523),
                u = i(29595),
                d = i(74965),
                C = i(72131),
                m = i(202),
                _ = i(66943),
                p = i(74648),
                f = i(19696),
                v = i(24767),
                h = i(59304),
                L = i(12863),
                g = i.n(L);
            let b = (e) => {
                    let { closeToast: t } = e,
                        i = (0, r.jsx)(v.t, { variant: 'div', type: 'controls', size: 'm', children: (0, r.jsx)(p.A, { id: 'multivibe.link-successfully-copied' }) });
                    return (0, r.jsx)(h.$, {
                        className: g().root,
                        closeToast: t,
                        cover: (0, r.jsx)(f.t, { size: 'xs', variant: 'chain' }),
                        message: i,
                        coverRadius: 's',
                    });
                },
                y = (e) => {
                    let { onSuccess: t } = e,
                        { notify: i } = (0, d.l)(),
                        { formatMessage: p } = (0, n.A)(),
                        f = (0, c.U)(),
                        v = (0, s.N)().get(l.V4),
                        h = (0, C._)(v.webHost),
                        { startClipboardWrite: L } = (0, m.$)({
                            format: (e) => {
                                let { href: t } = (0, a.no)('/multivibe/:roomId', { params: { roomId: e }, options: { host: 'https://'.concat(h) } });
                                return t;
                            },
                            onSuccess: () => {
                                (i((0, r.jsx)(b, {}), { containerId: u.u.INFO }), null == t || t());
                            },
                            onError: (e) => {
                                (f.error(new o.t('Failed to copy vibe room invite link', { cause: e })),
                                    i((0, r.jsx)(_.h, { error: p({ id: 'error-messages.multivibe-create-link' }) }), { containerId: u.u.ERROR }));
                            },
                        });
                    return { initCopyVibeRoomInviteLink: L };
                };
        },
        47964: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => g });
            var r = i(88800),
                n = i(53548),
                a = i(50987),
                o = i(188),
                l = i(18593),
                s = i(80989),
                c = i(18755),
                u = i(27277),
                d = i(66943),
                C = i(84384),
                m = i(29595),
                _ = i(74965),
                p = i(72288),
                f = i(90420);
            let v = 'radio';
            var h = i(8962),
                L = i(9630);
            let g = (e) => {
                var t, i;
                let { seeds: g = [f.M1], pageIdForFrom: b, blockIdForFrom: y, onPlayInterrupted: E, onContextPlayback: I, parentContextId: A } = e,
                    { from: x } = (0, C.f)(
                        ((e, t) =>
                            !t || (null == e ? void 0 : e.includes(v)) || t.includes(v)
                                ? { pageId: e, blockId: t }
                                : { pageId: e, blockId: ''.concat(t, '-').concat(v) })(b, y),
                    ),
                    { formatMessage: N } = (0, a.A)(),
                    T = (0, L.e)(),
                    { notify: R } = (0, _.l)(),
                    { sonataState: S, vibe: O, fullscreenPlayer: w, user: M, freeAccess: P } = (0, p.g)(),
                    [j, V] = (0, n.useState)(null),
                    H = (0, c.c)(() => (w.isOpened ? m.u.FULLSCREEN_ERROR : m.u.ERROR));
                ((0, n.useEffect)(() => {
                    let e =
                        null == T
                            ? void 0
                            : T.state.currentContext.onChange(() => {
                                  (0, o.i)(T.state.currentContext.value) ? V(T.state.currentContext.value) : V(null);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [T]),
                    (0, n.useEffect)(() => {
                        let e =
                            null == j
                                ? void 0
                                : j.observableActiveSession.onChange(() => {
                                      var e, t;
                                      (null == j || null == (e = j.observableActiveSession.value) ? void 0 : e.wave) &&
                                          O.setVibe(null == j || null == (t = j.observableActiveSession.value) ? void 0 : t.wave);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [j, O]));
                let k = (0, c.c)(async (e) => {
                        try {
                            let t = [...e];
                            await (null == T
                                ? void 0
                                : T.playContext({
                                      contextData: {
                                          type: l.K.Vibe,
                                          meta: { id: (0, s.f)(t) },
                                          seeds: t,
                                          from: x,
                                          includeTracksInResponse: !0,
                                          interactive: !0,
                                          parentContextId: A,
                                      },
                                      loadContextMeta: !0,
                                  }));
                        } catch (e) {
                            R((0, r.jsx)(d.h, { error: N({ id: 'vibe-errors.start-vibe' }) }), { containerId: H() });
                        }
                    }),
                    B = (0, c.c)(async (e) => {
                        if (T && j)
                            try {
                                await j.setSettings({ seeds: [...e], queueState: T.state.queueState, interactive: !0, from: x });
                            } catch (e) {
                                R((0, r.jsx)(d.h, { error: N({ id: 'vibe-errors.apply-vibe-setting' }) }), { containerId: H() });
                            }
                    }),
                    U = (0, c.c)(async (e) => {
                        if (T)
                            try {
                                await T.restartContext({ playAfterRestart: e });
                            } catch (e) {
                                R((0, r.jsx)(d.h, { error: N({ id: 'error-messages.something-went-wrong' }) }), { containerId: H() });
                            }
                    }),
                    D = !!j,
                    z = D && (0, h._)(null != (i = null == (t = O.meta) ? void 0 : t.seeds) ? i : [], g),
                    F = z && S.status === u.MT.PLAYING,
                    Z = z && S.status === u.MT.PAUSED;
                (0, n.useEffect)(() => {
                    F && O.setIsApplying(!1);
                }, [F, O]);
                let K = (0, c.c)(async () => {
                        if (!F && (P.isFreeWebUser || !M.isAuthorized)) {
                            null == E || E();
                            return;
                        }
                        O.setIsApplying(!0);
                        let e = k(g);
                        (z || null == I || I(e), await e, O.setIsApplying(!1));
                    }),
                    W = (0, c.c)(async (e, t) => {
                        var i;
                        O.setIsApplying(!0);
                        let r = [];
                        if (O.meta && Array.isArray(null == (i = O.meta) ? void 0 : i.seeds))
                            if (O.meta.seeds.includes(e)) r = O.meta.seeds.filter((t) => t !== e);
                            else if (t) r = [e, ...O.meta.seeds.filter((e) => e.includes('setting'))];
                            else {
                                let t = e.split(':')[0];
                                r = t
                                    ? ['settingDiversity', 'settingMoodEnergy', 'settingLanguage'].includes(t)
                                        ? [...O.meta.seeds.filter((e) => !e.startsWith(''.concat(t, ':'))), e]
                                        : [...O.meta.seeds, e]
                                    : [...O.meta.seeds];
                            }
                        else r = [e];
                        (j ? (await B(r), await U(!0)) : await k(r), O.setIsApplying(!1));
                    });
                return {
                    isVibeContext: D,
                    isPlaying: F,
                    isPaused: Z,
                    isCurrent: z,
                    togglePlay: K,
                    resetContext: (0, c.c)(async function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [f.M1];
                        (O.setIsApplying(!0), j ? (await B(e), await U(!0)) : await k(e), O.setIsApplying(!1));
                    }),
                    applySetting: W,
                    // for PulseSync: BEGIN play native wave seeds through the authorized playback flow
                    playSeeds: (0, c.c)(async (e) => {
                        let t = Array.isArray(e) && e.length > 0 ? e : g;
                        if (P.isFreeWebUser || !M.isAuthorized) {
                            null == E || E();
                            return;
                        }
                        (O.setIsApplying(!0), j ? (await B(t), await U(!0)) : await k(t), O.setIsApplying(!1));
                    }),
                    // for PulseSync: END play native wave seeds through the authorized playback flow
                };
            };
        },
        47969: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => c });
            var r = i(11558),
                n = i(65840),
                a = i(61013),
                o = i(53548);
            let l = (e) => {
                let { minColumnWidth: t, maxColumnWidth: i, containerWidth: r, totalCount: n, columnGap: a, minColumnCount: o, maxColumnCount: l } = e,
                    s = Math.max(1, Math.floor((r + a) / (t + a))),
                    c = Math.max(o, Math.floor((r + a) / ((i + t) * 0.5 + a)));
                for (let e = o; e <= s; e++) {
                    let n = (r - (e - 1) * a) / e;
                    if (n >= t && n <= i) {
                        c = e;
                        break;
                    }
                }
                return { rowCount: Math.ceil(n / (c = l ? Math.min(c, l) : c)), columnCount: c };
            };
            var s = i(10270);
            let c = (e) => {
                let {
                        count: t,
                        getEstimateRowSize: i,
                        rowGap: c,
                        columnGap: u,
                        minColumnWidth: d,
                        maxColumnWidth: C,
                        minColumnCount: m,
                        maxColumnCount: _,
                        containerRef: p,
                    } = e,
                    { rowCount: f, columnCount: v } = ((e) => {
                        let { containerRef: t, minColumnCount: i, maxColumnWidth: r, minColumnWidth: n, totalCount: s, columnGap: c, maxColumnCount: u } = e,
                            [d, C] = (0, o.useState)({ rowCount: 0, columnCount: 0 }),
                            m = (0, o.useRef)(null),
                            _ = (0, o.useMemo)(
                                () =>
                                    (0, a.A)(
                                        (e) => {
                                            C(
                                                l({
                                                    minColumnWidth: n,
                                                    maxColumnWidth: r,
                                                    containerWidth: e.contentRect.width,
                                                    totalCount: s,
                                                    columnGap: c,
                                                    minColumnCount: i,
                                                    maxColumnCount: u,
                                                }),
                                            );
                                        },
                                        100,
                                        { trailing: !0 },
                                    ),
                                [c, u, r, i, n, s],
                            );
                        return (
                            (0, o.useLayoutEffect)(
                                () => (
                                    m.current && m.current.disconnect(),
                                    (m.current = new ResizeObserver((e) => {
                                        e.forEach(_);
                                    })),
                                    t &&
                                        (C(
                                            l({
                                                minColumnWidth: n,
                                                maxColumnWidth: r,
                                                containerWidth: t.getBoundingClientRect().width,
                                                totalCount: s,
                                                columnGap: c,
                                                minColumnCount: i,
                                                maxColumnCount: u,
                                            }),
                                        ),
                                        m.current.observe(t)),
                                    () => {
                                        var e;
                                        null == (e = m.current) || e.disconnect();
                                    }
                                ),
                                [c, t, _, u, r, i, n, s],
                            ),
                            d
                        );
                    })({ totalCount: t, columnGap: null != u ? u : 0, minColumnCount: m, maxColumnWidth: C, minColumnWidth: d, maxColumnCount: _, containerRef: p }),
                    { virtualizer: h, resizeObserver: L } = (0, s.r)({ count: f, getEstimateSize: i, gap: c, containerRef: p, useVirtualizerMeasurement: !1 }),
                    g = (0, r.A)(
                        Array.from({ length: t }, (e, t) => t),
                        v,
                    ),
                    b = (0, n.L)(() => {
                        var e, t;
                        if (!h.range) return null;
                        let i = null == (e = g[h.range.startIndex]) ? void 0 : e.at(0),
                            r = null == (t = g[h.range.endIndex]) ? void 0 : t.at(-1);
                        return void 0 !== i && void 0 !== r ? { startIndex: i, endIndex: r } : null;
                    });
                return { virtualizer: h, rowResizeObserver: L, indices: g, columnCount: v, visibleRange: b };
            };
        },
        48820: (e, t, i) => {
            'use strict';
            i.d(t, { WithWebNextWaveForTwo: () => l });
            var r = i(84961),
                n = i(58390),
                a = i(4370),
                o = i(72288);
            let l = (0, r.PA)((e) => {
                let { children: t } = e,
                    { multivibe: i } = (0, o.g)();
                return (i.isEnabled || (0, n.redirect)(a.Z.main.href), t);
            });
        },
        49397: (e) => {
            e.exports = { root: 'BaseNotificationError_root__FfGUZ', message: 'BaseNotificationError_message___W_xy' };
        },
        51028: (e) => {
            e.exports = { notification: 'NotificationAd_notification__DNmdu' };
        },
        51231: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => a });
            var r = i(40753),
                n = i(31510);
            let a = (e) => {
                let t = (0, n.e)(e);
                return (0, r.wg)(t);
            };
        },
        51516: (e) => {
            e.exports = { root: 'VirtualGridRow_root___UfbI' };
        },
        52819: (e) => {
            e.exports = {
                root: 'VibeRoomLimitExceeded_root__HYm6J',
                message: 'VibeRoomLimitExceeded_message__jXgyF',
                info: 'VibeRoomLimitExceeded_info__CYdxC',
                button: 'VibeRoomLimitExceeded_button__MrpbK',
            };
        },
        53360: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => c });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                o = i(53548),
                l = i(51516),
                s = i.n(l);
            let c = (0, a.PA)((e) => {
                let { indices: t, virtualItem: i, renderItemByIndex: a, columnClassName: l, className: c, resizeObserver: u, scrollMargin: d } = e,
                    C = (0, o.useRef)(null),
                    m = t[i.index],
                    _ = { '--virtual-grid-row-vertical-offset': ''.concat(i.start - d, 'px') };
                return (
                    (0, o.useEffect)(() => {
                        let e = C.current;
                        if (e)
                            return (
                                null == u || u.observe(e),
                                () => {
                                    null == u || u.unobserve(e);
                                }
                            );
                    }, [u]),
                    (0, r.jsx)('div', {
                        'data-index': i.index,
                        ref: C,
                        style: _,
                        className: (0, n.$)(s().root, c),
                        children: null == m ? void 0 : m.map((e, t) => (0, r.jsx)('div', { className: l, children: a(e, i.index, t) }, ''.concat(i.key, '_').concat(e))),
                    })
                );
            });
        },
        53580: (e) => {
            e.exports = {
                root: 'BaseNotification_root__FwcCd',
                message: 'BaseNotification_message__hjf_Z',
                message_withCover: 'BaseNotification_message_withCover__AoMQT',
                cover: 'BaseNotification_cover__vpBEb',
                controls: 'BaseNotification_controls__wl3PO',
                icon: 'BaseNotification_icon__WfvV3',
                button: 'BaseNotification_button__Ovwwo',
            };
        },
        53643: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => l });
            var r = i(53470),
                n = i(84188),
                a = i(72288),
                o = i(51611);
            let l = () => {
                let { language: e } = (0, o.h)(),
                    {
                        user: {
                            account: {
                                data: { userSessionRegionIso: t },
                            },
                        },
                    } = (0, a.g)();
                return 'kz' === t ? (e === r.$.RU || e === r.$.KK ? n.Sz.RU : n.Sz.EN) : 'uz' === t ? n.Sz.EN : e === r.$.RU ? n.Sz.RU : n.Sz.EN;
            };
        },
        55211: (e, t, i) => {
            'use strict';
            i.d(t, { n: () => u });
            var r = i(88800),
                n = i(65724),
                a = i(99074),
                o = i(65840),
                l = i(39267),
                s = i(85925),
                c = i.n(s);
            let u = (e) => {
                let {
                        agent: t,
                        isPlaying: i,
                        isCurrent: s,
                        onPlayButtonClick: u,
                        shouldShowControl: d = !0,
                        playButtonIconSize: C,
                        alt: m,
                        className: _,
                        coverClassName: p,
                        entityCoverClassName: f,
                        controlClassName: v,
                        fallbackIconSize: h,
                    } = e,
                    L = (0, o.L)(() => {
                        if (t.entityType) return t.entityType === a.h.ARTIST ? 'round' : 'xs';
                    });
                return (0, r.jsx)(l.q, {
                    isAvailable: !0,
                    coverUri: t.cover.uri,
                    className: (0, n.$)(c().root, c()['root_radius_'.concat(L)], { [c().root_withShadow]: !!t.entityType }, _),
                    radius: L,
                    onPlayButtonClick: u,
                    isPlaying: i,
                    isCurrent: s,
                    alt: m,
                    withLoadingIndicator: !1,
                    shouldShowControl: d,
                    playButtonIconSize: C,
                    fallbackIconSize: h,
                    coverClassName: p,
                    entityCoverClassName: f,
                    controlClassName: v,
                });
            };
        },
        55693: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => o });
            var r = i(53548),
                n = i(2111),
                a = i(91087);
            let o = () => {
                let { sendSearchFeedback: e, id: t, type: i, blockPosition: o, position: l } = (0, r.useContext)(a.N) || {};
                if (void 0 === t || void 0 === i || void 0 === o || void 0 === l) return {};
                let s = null == e ? void 0 : e.bind(null, { feedbackType: n.n.LIKE, id: t, type: i, blockPosition: o, position: l });
                return {
                    sendLikeSearchFeedback: s,
                    sendNavigateSearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: n.n.NAVIGATE, id: t, type: i, blockPosition: o, position: l }),
                    sendPlaySearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: n.n.PLAY, id: t, type: i, blockPosition: o, position: l }),
                };
            };
        },
        56862: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => p });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                o = i(53548),
                l = i(50987),
                s = i(17392),
                c = i(10889),
                u = i(31006),
                d = i(19696),
                C = i(72288),
                m = i(27262),
                _ = i.n(m);
            let p = (0, a.PA)((e) => {
                let { isPinned: t, onClick: i, className: a, size: m = 's', iconSize: p = 'xxs', withScaleAnimation: f = !0, withRipple: v, isDisabled: h } = e,
                    { user: L } = (0, C.g)(),
                    { formatMessage: g } = (0, l.A)(),
                    { scaleAnimation: b, unscaleAnimation: y, handleAnimationEnd: E, handleClick: I } = (0, c.C)({ shouldStartFromUnscale: t, onClick: i, isEnabled: f }),
                    A = t ? 'pin_filled' : 'pin',
                    x = (0, o.useMemo)(() => (t ? g({ id: 'interface-actions.unpin' }) : g({ id: 'interface-actions.pin' })), [g, t]);
                return (0, r.jsx)(u.t, {
                    className: (0, n.$)(_().root, { [_().animation_scaled]: b, [_().animation_unscaled]: y }, a),
                    onAnimationEnd: E,
                    variant: 'default',
                    color: 'secondary',
                    onClick: I,
                    'aria-label': x,
                    'aria-pressed': t,
                    size: m,
                    withRipple: v,
                    radius: 'round',
                    disabled: h || !L.isAuthorized,
                    icon: (0, r.jsx)(d.t, { className: _().icon, variant: A, size: p }),
                    'data-test-id': s.S7.PIN_BUTTON,
                });
            });
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => v });
            var r = i(88800),
                n = i(84961),
                a = i(58390),
                o = i(65724),
                l = i(74648),
                s = i(17392),
                c = i(97674),
                u = i(24767),
                d = i(7628),
                C = i(42674),
                m = i.n(C);
            let _ = (0, n.PA)(() =>
                (0, r.jsxs)('div', {
                    className: m().root,
                    'data-test-id': s.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, o.$)(m().title, m().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': s.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(u.t, {
                            className: (0, o.$)(m().text, m().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': s.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(l.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(d.H, { size: 'l', className: m().button }),
                    ],
                }),
            );
            var p = i(4370),
                f = i(72288);
            let v = (0, n.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: n } = (0, f.g)();
                return n.isAuthorized ? t : (i && (0, a.redirect)(p.Z.main.href), (0, r.jsx)(_, {}));
            });
        },
        59304: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => C });
            var r = i(88800),
                n = i(65724),
                a = i(53548),
                o = i(17392),
                l = i(31006),
                s = i(19696),
                c = i(15757),
                u = i(53580),
                d = i.n(u);
            let C = (e) => {
                // for PulseSync: BEGIN accept custom children in native notifications
                let {
                    message: t,
                    closeToast: i,
                    cover: u,
                    coverRadius: C,
                    className: m,
                    coverClassName: _,
                    closeButton: p,
                    withDefaultCloseButton: f = !0,
                    children: pulseSyncChildren,
                } = e;
                // for PulseSync: END accept custom children in native notifications
                return (0, r.jsxs)(c.t, {
                    radius: 'xl',
                    className: (0, n.$)(d().root, m),
                    'data-test-id': o.S7.NOTIFICATION,
                    children: [
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(d().message, { [d().message_withCover]: (0, a.isValidElement)(u) }),
                            'data-test-id': o.S7.NOTIFICATION_TEXT,
                            children: [
                                (0, a.isValidElement)(u) &&
                                    (0, r.jsx)(c.t, {
                                        className: (0, n.$)(d().cover, _),
                                        radius: C,
                                        'data-test-id': o.S7.NOTIFICATION_COVER,
                                        'aria-hidden': !0,
                                        children: u,
                                    }),
                                t,
                                // for PulseSync: BEGIN render custom children in native notifications
                                ...(pulseSyncChildren ? pulseSyncChildren : []),
                                // for PulseSync: END render custom children in native notifications
                            ],
                        }),
                        i &&
                            f &&
                            (0, r.jsx)('div', {
                                className: d().controls,
                                children: (0, r.jsx)(l.t, {
                                    variant: 'text',
                                    color: 'secondary',
                                    withRipple: !1,
                                    onClick: i,
                                    className: d().button,
                                    icon: (0, r.jsx)(s.t, { className: d().icon, size: 'xs', variant: 'close' }),
                                    'aria-hidden': !0,
                                    'data-test-id': o.S7.NOTIFICATION_CLOSE_BUTTON,
                                }),
                            }),
                        p,
                    ],
                });
            };
        },
        59378: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => c });
            var r = i(88800),
                n = i(65724),
                a = i(84961),
                o = i(53548),
                l = i(34970),
                s = i.n(l);
            let c = (0, a.PA)((e) => {
                let {
                        className: t,
                        text: i = '',
                        maxTextLength: a,
                        minTextLength: l,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: u = !1,
                        placeholder: d,
                        onChangeFinish: C,
                        withOutline: m = !1,
                        readOnly: _ = !1,
                        'aria-label': p,
                        'data-test-id': f,
                    } = e,
                    [v, h] = (0, o.useState)(i),
                    L = (0, o.useRef)(!1),
                    g = (0, o.useRef)(null),
                    b = (0, o.useCallback)((e) => {
                        h(e.target.value);
                    }, []),
                    y = (0, o.useCallback)(
                        (e) => {
                            if (u && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (L.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [u],
                    ),
                    E = (0, o.useCallback)(() => {
                        let e = v.trim();
                        L.current || (l && e.length < l) ? ((L.current = !1), null == C || C(i)) : null == C || C(e);
                    }, [v, L, l, C, i]);
                ((0, o.useEffect)(() => {
                    g.current && ((g.current.selectionStart = g.current.value.length), (g.current.selectionEnd = g.current.value.length));
                }, []),
                    (0, o.useLayoutEffect)(() => {
                        let e = g.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [g, v]));
                let I = (0, o.useMemo)(() => ('textarea' === c ? (e) => (0, r.jsx)('textarea', { ref: g, rows: 6, ...e }) : (e) => (0, r.jsx)('input', { ...e })), [c]);
                return (0, r.jsx)(I, {
                    className: (0, n.$)(s().root, t, { [s().root_textarea]: 'textarea' === c, [s().root_outline]: m }),
                    type: 'text',
                    value: v,
                    readOnly: _,
                    maxLength: a,
                    onBlur: E,
                    onChange: b,
                    onKeyDown: y,
                    placeholder: d,
                    'aria-label': p,
                    autoFocus: !0,
                    'data-test-id': f,
                });
            });
        },
        64284: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => r });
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
        64974: (e) => {
            e.exports = {
                root: 'CollectionVibeRoomsPage_root__rXIRS',
                container: 'CollectionVibeRoomsPage_container__EjxoE',
                shimmerGrid: 'CollectionVibeRoomsPage_shimmerGrid__vgYVO',
                gridContent: 'CollectionVibeRoomsPage_gridContent__Og3pw',
                emptyContent: 'CollectionVibeRoomsPage_emptyContent___1jjx',
                footer: 'CollectionVibeRoomsPage_footer__LaC0Q',
                multivibeCoBrand: 'CollectionVibeRoomsPage_multivibeCoBrand__qm6aU',
                onboardingImage: 'CollectionVibeRoomsPage_onboardingImage__lde_N',
                multivibeImage: 'CollectionVibeRoomsPage_multivibeImage__NFs_8',
                emptyContentTitle: 'CollectionVibeRoomsPage_emptyContentTitle__Hv_Vp',
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => l });
            var r = i(4086),
                n = i(41928),
                a = i(44084);
            let o = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof a.r) return e;
                        let t = o.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (o.set(e, i), i);
                    })((0, n.N)().get(r.Zf));
        },
        66943: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var r = i(88800),
                n = i(65724),
                a = i(12737),
                o = i(24767),
                l = i(59304),
                s = i(49397),
                c = i.n(s);
            let u = (e) => {
                let { error: t, closeToast: i, className: s } = e;
                return (0, r.jsx)(l.$, {
                    className: (0, n.$)(c().root, s),
                    message: (0, r.jsxs)(r.Fragment, {
                        children: [
                            (0, r.jsx)(a.t, { children: (0, r.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, r.jsx)(o.t, { className: c().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: i,
                });
            };
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var r = i(88800),
                n = i(61013),
                a = i(84961),
                o = i(53548),
                l = i(5332),
                s = i(72288),
                c = i(63807);
            let u = (e) => {
                    let { element: t, scrollTop: i, isMobile: r } = e,
                        n = 0.6 * t.clientHeight;
                    return i + (r ? 60 : 76) >= t.offsetTop + n;
                },
                d = (0, a.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: a = '', headerElement: d, headerThreshold: C, shouldHideHeader: m } = e,
                        [_, p] = (0, o.useState)(a),
                        [f, v] = (0, o.useState)(null),
                        [h, L] = (0, o.useState)(null),
                        [g, b] = (0, o.useState)(null),
                        [y, E] = (0, o.useState)(!1),
                        [I, A] = (0, o.useState)(!1),
                        [x, N] = (0, o.useState)(!1),
                        [T, R] = (0, o.useState)(!1),
                        {
                            settings: { isMobile: S },
                        } = (0, s.g)();
                    (0, o.useLayoutEffect)(() => {
                        p(a);
                    }, [a]);
                    let O = (0, o.useCallback)(() => {
                        let e = null != C ? C : 10,
                            t = d ? Number(d.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let r = (e) => {
                            (N(e > t),
                                m && R(e > 30),
                                (null == f ? void 0 : f.current) && E(u({ element: null == f ? void 0 : f.current, scrollTop: e, isMobile: S })),
                                (null == h ? void 0 : h.current) && A(u({ element: null == h ? void 0 : h.current, scrollTop: e, isMobile: S })));
                        };
                        S ? r(window.scrollY) : i && r(i.scrollTop);
                    }, [C, d, S, m, f, h, i]);
                    (0, o.useEffect)(() => {
                        S ? 0 === window.scrollY && N(!1) : (i && 0 !== i.scrollTop) || N(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, S]);
                    let w = (0, o.useMemo)(() => (S ? { onScroll: (0, n.A)(O, 200) } : { onScroll: (0, n.A)(O, 200), elementRef: i }), [O, i, S]);
                    (0, l.L)(w);
                    let M = (0, o.useMemo)(
                        () => ({
                            title: _,
                            setTitle: p,
                            titleElement: f,
                            scrollElement: S ? null : i,
                            setTitleElement: v,
                            childElement: h,
                            setChildElement: L,
                            child: g,
                            setChild: b,
                            isScrolledChild: I,
                            isScrolledTitle: y,
                            isScrolling: x,
                            isHeaderHidden: T,
                        }),
                        [_, y, f, i, x, S, g, h, I, T],
                    );
                    return (0, r.jsx)(c.B.Provider, { value: M, children: t });
                });
        },
        72131: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => o });
            var r = i(10285),
                n = i(42668),
                a = i(72288);
            let o = (e) => {
                let { location: t } = (0, a.g)();
                return (0, r.r)(e, t.tld, n.B);
            };
        },
        73531: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => P });
            var r = i(88800),
                n = i(84961),
                a = i(80822),
                o = i(46640),
                l = i(17392),
                s = i(18755),
                c = i(31006),
                u = i(81038),
                d = i(53548),
                C = i(50987),
                m = i(7600),
                _ = i(21377),
                p = i(29595),
                f = i(74965),
                v = i(72288),
                h = i(27506),
                L = i(66943),
                g = i(74648),
                b = i(58390),
                y = i(78126),
                E = i(37848),
                I = i(24767),
                A = i(98427),
                x = i(4370),
                N = i(59304),
                T = i(1500),
                R = i(52819),
                S = i.n(R);
            let O = (e) => {
                    let { closeToast: t } = e,
                        i = (0, b.usePathname)() !== x.Z.collectionVibeRooms.href;
                    return (
                        (0, y.u)(),
                        (0, r.jsx)(N.$, {
                            closeToast: t,
                            className: S().root,
                            message: (0, r.jsxs)('div', {
                                className: S().message,
                                children: [
                                    (0, r.jsxs)('div', {
                                        className: S().info,
                                        children: [
                                            (0, r.jsx)(I.t, {
                                                variant: 'h2',
                                                type: 'controls',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, r.jsx)(g.A, { id: 'multivibe.room-limit-exceeded-title' }),
                                            }),
                                            (0, r.jsx)(I.t, {
                                                variant: 'div',
                                                type: 'controls',
                                                size: 'xs',
                                                children: (0, r.jsx)(g.A, { id: 'multivibe.room-limit-exceeded-description' }),
                                            }),
                                        ],
                                    }),
                                    i && (0, r.jsx)('div', { className: S().button, children: (0, r.jsx)(T.m, { isBlock: !1 }) }),
                                ],
                            }),
                        })
                    );
                },
                w = (e) => {
                    let { closeToast: t } = e;
                    return (0, r.jsx)(E.a, {
                        shouldTrackIncomingDeeplink: !1,
                        pageId: a.AppScreen.MultivibeLimitScreen,
                        pageIdForFrom: A.b.MULTIVIBE_LIMIT_SCREEN,
                        pageStyle: a.PageStyles.Sheet,
                        pagePlacement: a.PagePlacements.Bottom,
                        children: (0, r.jsx)(O, { closeToast: t }),
                    });
                };
            var M = i(46372);
            let P = (0, n.PA)((e) => {
                let { title: t, isBlock: i = !1, onSuccess: n } = e,
                    { createVibeRoom: g, isPending: b } = ((e) => {
                        let { onSuccess: t } = e,
                            { multivibe: i } = (0, v.g)(),
                            { notify: n } = (0, f.l)(),
                            { formatMessage: o } = (0, C.A)(),
                            { initCopyVibeRoomInviteLink: l } = (0, M.r)({ onSuccess: t }),
                            c = (0, m.S)(),
                            [u, g] = (0, d.useState)(!1),
                            b = (0, d.useRef)(!1),
                            y = (0, s.c)(() => {
                                (g(!1), (b.current = !1));
                            });
                        return {
                            createVibeRoom: (0, s.c)(async () => {
                                if (b.current) return;
                                (g(!0), (b.current = !0));
                                let { copy: e, cancel: t } = l(),
                                    s = await i.createRoom(),
                                    u = i.createdRoomId;
                                if (s === h.F.ERROR && i.errorName === _.z.ROOM_LIMIT_EXCEEDED) {
                                    (t(), n((0, r.jsx)(w, {}), { containerId: p.u.INFO }), c({ to: a.AppScreen.MultivibeLimitScreen }), i.resetErrorName(), y());
                                    return;
                                }
                                if (s === h.F.OK && u) {
                                    (await e(u), y());
                                    return;
                                }
                                (t(), n((0, r.jsx)(L.h, { error: o({ id: 'error-messages.multivibe-create-link' }) }), { containerId: p.u.ERROR }), y());
                            }),
                            isPending: u,
                        };
                    })({ onSuccess: n }),
                    y = (0, o.D)(),
                    E = (0, s.c)(() => {
                        (y({ actionType: a.ActionType.Copied, userInteractionType: a.UserInteractionType.Tap }), g());
                    });
                return (0, r.jsx)(c.t, {
                    color: 'primary',
                    size: 'default',
                    onClick: E,
                    disabled: b,
                    spinner: b ? (0, r.jsx)(u.y, { size: 'xs' }) : void 0,
                    radius: 'xxxl',
                    isBlock: i,
                    'data-test-id': l.Kq.multivibe.MULTIVIBE_CREATE_ROOM_BUTTON,
                    children: t,
                });
            });
        },
        74965: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => l });
            var r = i(53548),
                n = i(95232),
                a = i(29595);
            let o = {
                    [a.u.INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [a.u.WEB_VIEW_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [a.u.ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !1 },
                    [a.u.AD_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [a.u.FULLSCREEN_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [a.u.FULLSCREEN_ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [a.u.IMPORTANT]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                    [a.u.PRODUCT_WITHOUT_RECOMMENDATION]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                },
                l = () => ({
                    notify: (0, r.useCallback)((e, t) => {
                        let { containerId: i, ...r } = t;
                        return (0, n.E)({ message: e, options: { ...o[i], containerId: i, ...r } });
                    }, []),
                    dismiss: n.X,
                });
        },
        76056: (e) => {
            e.exports = {
                root: 'MultivibeCoBrand_root__fwk54',
                coBrandLabel: 'MultivibeCoBrand_coBrandLabel__ZGpSB',
                coBrandLogo: 'MultivibeCoBrand_coBrandLogo__qJTKY',
            };
        },
        78940: (e, t, i) => {
            'use strict';
            (i.d(t, { Z: () => s }), i(30282));
            var r = i(58390),
                n = i(18755),
                a = i(67174),
                o = i(15947),
                l = i(97261);
            let s = (e) => {
                let t = (0, r.useRouter)(),
                    { href: i, target: s } = (0, a.u)(e);
                return (0, n.c)((e) => {
                    let r = (0, o.U)(i, window.location.href, s);
                    if (!r) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (r.type === l.I.EXTERNAL || r.type === l.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: i } = (0, a.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, i);
                              })(r.href)
                            : t.push(r.href));
                });
            };
        },
        79179: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => l });
            var r = i(53548),
                n = i(58390),
                a = i(4370),
                o = i(72288);
            let l = () => {
                let e = (0, n.useRouter)(),
                    { user: t, paywall: i, multivibe: l } = (0, o.g)(),
                    [s, c] = (0, r.useState)(!1),
                    u = !l.isEnabled,
                    d = t.hasPlus,
                    C = i.modal.isOpened,
                    m = !d && s && !C,
                    _ = !d && C;
                return (
                    (0, r.useEffect)(() => {
                        if (u || m) return void e.replace(a.Z.main.href);
                        d || s || (i.modal.isOpened || i.openModal(), c(!0));
                    }, [d, u, s, i, e, m]),
                    { hasPlus: d, isPaywallBlocking: _ }
                );
            };
        },
        80989: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => r });
            let r = (e) => String([...e].sort());
        },
        81217: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => eu });
            var r,
                n,
                a,
                o,
                l,
                s,
                c,
                u,
                d,
                C,
                m,
                _,
                p,
                f,
                v,
                h,
                L,
                g,
                b,
                y,
                E,
                I,
                A,
                x,
                N,
                T,
                R,
                S,
                O,
                w,
                M,
                P,
                j,
                V,
                H,
                k,
                B,
                U,
                D,
                z,
                F,
                Z,
                K,
                W,
                Y,
                G,
                q,
                $,
                X = i(88800),
                Q = i(65724),
                J = i(50987),
                ee = i(17392),
                et = i(84188),
                ei = i(53643),
                er = i(53548);
            function en() {
                return (en = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var r in i) ({}).hasOwnProperty.call(i, r) && (e[r] = i[r]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let ea = function (e) {
                return er.createElement(
                    'svg',
                    en({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    r ||
                        (r = er.createElement('path', {
                            d: 'M143.955 34.1578C152.203 34.1578 158.889 27.4714 158.889 19.2234C158.889 10.9754 152.203 4.28906 143.955 4.28906C135.707 4.28906 129.021 10.9754 129.021 19.2234C129.021 27.4714 135.707 34.1578 143.955 34.1578Z',
                            fill: '#1a1a1a',
                        })),
                    n ||
                        (n = er.createElement('path', {
                            d: 'M155.43 16.4506L155.367 15.9825L151.532 15.0874L153.513 12.148L153.279 11.8293L150.19 13.3407L150.531 9.22976L150.19 9.06051L148.273 12.3609L146.016 7.39844H145.59L146.143 12.2551L140.498 7.76074L140.009 7.88899L144.354 13.3407L135.727 10.4661L135.323 10.913L143.033 15.2791L132.425 16.1742L132.318 16.8129L143.353 18.0056L134.13 25.5464L134.556 26.1216L145.483 20.1569L143.331 30.6159H143.991L148.209 20.7757L150.765 28.4646L151.212 28.1235L150.253 20.4134L154.151 24.8218L154.387 24.3749L151.49 18.9219L155.601 20.3711L155.643 19.9228L152.214 17.1752L155.43 16.4506Z',
                            fill: 'white',
                        })),
                    a ||
                        (a = er.createElement('path', {
                            d: 'M215.61 24.5959C214.387 25.8513 213.165 26.5777 211.315 26.5777C209.465 26.5777 208.705 25.6187 208.705 23.8345V14.1211H200.675V24.2317C200.675 28.8579 203.386 30.9385 208.01 30.9385C210.918 30.9385 213.428 30.2779 215.412 28.8229H215.61L215.741 30.4425H223.638V14.1211H215.608V24.5959H215.61Z',
                            fill: 'currentColor',
                        })),
                    o ||
                        (o = er.createElement('path', {
                            d: 'M239.399 19.9696C236.689 19.6383 234.277 19.5066 234.277 18.2841C234.277 17.391 235.532 17.0947 237.681 17.0947C240.192 17.0947 243.96 17.5906 245.478 18.5476V14.8474C243.132 14.0551 240.455 13.625 236.854 13.625C229.484 13.625 226.247 15.9381 226.247 19.2761C226.247 22.614 228.692 23.9352 231.764 24.5629C235.366 25.2893 238.572 25.2235 238.572 26.3142C238.572 27.2073 237.284 27.5036 234.573 27.5036C231.567 27.5036 228.295 26.9089 226.346 25.917V29.5842C227.305 29.9814 230.443 30.9383 235.697 30.9383C242.768 30.9383 246.602 29.22 246.602 25.3531C246.602 21.2558 242.77 20.3976 239.399 19.9675V19.9696Z',
                            fill: 'currentColor',
                        })),
                    l ||
                        (l = er.createElement('path', {
                            d: 'M182.216 20.7146L176.587 7.91016H167.104V30.4444H170.706V13.8699L178.106 30.4444H182.203L189.507 13.8658V30.4444H197.568V7.91016H187.69L182.216 20.7146Z',
                            fill: 'currentColor',
                        })),
                    s || (s = er.createElement('path', { d: 'M256.98 14.1211H248.917V30.4116H256.98V14.1211Z', fill: 'currentColor' })),
                    c ||
                        (c = er.createElement('path', {
                            d: 'M252.914 7.54688C250.502 7.54688 248.553 8.5388 248.553 10.1893C248.553 11.8397 250.502 12.8316 252.914 12.8316C255.458 12.8316 257.343 11.8397 257.343 10.1893C257.343 8.5388 255.427 7.54688 252.914 7.54688Z',
                            fill: 'currentColor',
                        })),
                    u ||
                        (u = er.createElement('path', {
                            d: 'M272.244 17.0947C275.053 17.0947 277.232 17.9878 278.622 18.7801V15.1787C277.498 14.5181 274.557 13.625 270.791 13.625C263.191 13.625 259.226 17.2593 259.226 22.2498C259.226 26.9748 263.092 30.9404 270.791 30.9404C273.897 30.9404 277.07 30.2469 278.622 29.3866V25.7524C277.002 26.7772 274.623 27.4378 272.244 27.4378C268.972 27.4378 267.387 25.2564 267.387 22.3485C267.387 19.4407 269.04 17.0947 272.244 17.0947Z',
                            fill: 'currentColor',
                        })),
                    d ||
                        (d = er.createElement('path', {
                            d: 'M30.1723 7.91016H26.0894L33.4773 23.9846V30.4341H37.3977V26.6105C37.3977 23.7253 37.0416 22.8836 35.9386 20.4861L30.1723 7.91016Z',
                            fill: 'currentColor',
                        })),
                    C || (C = er.createElement('path', { d: 'M40.7707 7.91016L35.9736 18.7986H39.9598L44.7569 7.91016H40.7707Z', fill: 'currentColor' })),
                    m ||
                        (m = er.createElement('path', {
                            d: 'M56.0978 19.3164C56.0978 15.3631 54.0893 13.8711 50.0043 13.8711C47.4443 13.8711 45.4357 14.7457 44.2689 15.5236V18.7978C45.3699 17.9869 47.3805 16.9497 49.5516 16.9497C51.3996 16.9497 52.2413 17.598 52.2413 19.3472V20.2548H51.626C45.728 20.2548 43.1021 22.1995 43.1021 25.5045C43.1021 28.8096 45.1106 30.6576 48.0925 30.6576C50.3604 30.6576 51.3338 29.9126 52.0787 29.1347H52.2413C52.2742 29.5566 52.4039 30.1061 52.5335 30.4312H56.2934C56.1637 29.1018 56.0978 27.7744 56.0978 26.445V19.3164ZM52.2413 26.5438C51.7556 27.2558 50.8481 27.8403 49.4857 27.8403C47.8661 27.8403 47.0553 26.8689 47.0553 25.4099C47.0553 23.4981 48.3847 22.8169 51.6898 22.8169H52.2413V26.5438Z',
                            fill: 'currentColor',
                        })),
                    _ ||
                        (_ = er.createElement('path', {
                            d: 'M98.4235 13.8086C93.7252 13.8086 91.4883 17.4058 91.4883 22.3325C91.4883 28.0042 94.2747 30.7577 99.2014 30.7577C101.665 30.7577 103.48 30.1094 104.614 29.3315V26.187C103.414 26.9978 101.405 27.7099 99.5265 27.7099C96.7175 27.7099 95.6268 26.3846 95.4909 23.6599H104.776V21.6184C104.776 15.9468 102.28 13.8086 98.4235 13.8086ZM100.854 20.8076H95.4827C95.5733 18.229 96.5117 16.8543 98.3576 16.8543C100.204 16.8543 100.854 18.443 100.854 20.4845V20.8076Z',
                            fill: 'currentColor',
                        })),
                    p ||
                        (p = er.createElement('path', {
                            d: 'M67.7336 13.875C65.4328 13.875 64.0725 14.7167 63.2946 15.4946H63.1012L63.0045 14.1343H59.2446V30.4351H63.1012V18.7358C63.8132 17.8612 64.9492 17.1162 66.3424 17.1162C67.7356 17.1162 68.3201 17.6986 68.3201 18.9313V30.4351H72.1766V18.5424C72.1766 15.3011 70.8801 13.875 67.7377 13.875H67.7336Z',
                            fill: 'currentColor',
                        })),
                    f ||
                        (f = er.createElement('path', {
                            d: 'M115.508 22.0291L120.104 14.1328H116.247L113.448 19.0554L110.349 14.1328H106.007L110.946 21.957L105.812 30.4336H109.734L113.012 24.9349L116.474 30.4336H120.816L115.508 22.0291Z',
                            fill: 'currentColor',
                        })),
                    v ||
                        (v = er.createElement('path', {
                            d: 'M85.1684 16.039C84.1827 14.5778 82.771 13.8082 81.0855 13.8082C77.3586 13.8082 74.7656 16.9527 74.7656 22.3959C74.7656 27.8391 77.2928 30.7572 80.9229 30.7572C82.7339 30.7572 84.2403 29.9176 85.2569 28.3227L85.4586 30.4341H89.0229V7.91016H85.1664V16.039H85.1684ZM81.8943 27.7115C79.787 27.7115 78.7498 26.0919 78.7498 22.3959C78.7498 18.6999 79.8508 16.8539 82.0548 16.8539C84.1292 16.8539 85.1664 18.5064 85.1664 22.2662C85.1664 26.0261 84.0654 27.7115 81.8922 27.7115H81.8943Z',
                            fill: 'currentColor',
                        })),
                    h ||
                        (h = er.createElement('path', {
                            d: 'M323.414 8.05762L312.271 19.1992L323.415 30.3438L321.847 32.0732L310.623 20.8486L299.399 32.0732L297.831 30.3438L308.974 19.1992L297.832 8.05762L299.4 6.32812L310.623 17.5508L321.846 6.32812L323.414 8.05762Z',
                            fill: 'currentColor',
                        })),
                    L ||
                        (L = er.createElement('path', {
                            d: 'M356.484 5.33203C364.138 5.33203 370.344 11.5379 370.344 19.1919C370.344 26.846 364.138 33.0518 356.484 33.0518C348.83 33.0518 342.622 26.8487 342.622 19.1946C342.622 11.5406 348.83 5.33203 356.484 5.33203Z',
                            fill: 'white',
                        })),
                    g ||
                        (g = er.createElement('path', {
                            d: 'M362.445 29.5138C357.739 32.2336 352.639 32.7254 349.381 31.0979C353.552 33.5949 358.918 33.8041 363.423 31.2011C367.928 28.5954 370.436 23.8378 370.343 18.9688C370.123 22.6124 367.151 26.794 362.445 29.5138Z',
                            fill: '#141414',
                        })),
                    b ||
                        (b = er.createElement('path', {
                            d: 'M358.237 6.31939C359.19 7.97138 356.886 11.096 353.085 13.2887C349.284 15.4841 345.434 15.9243 344.48 14.2696C344.439 14.1908 344.401 14.1066 344.374 14.0169C344.127 13.248 344.423 12.2508 345.135 11.202C345.252 11.039 345.368 10.876 345.491 10.7184C346.567 9.31634 347.928 8.09908 349.553 7.16169C351.175 6.22157 352.908 5.65098 354.658 5.41731C354.862 5.38742 355.06 5.36569 355.256 5.3521C356.519 5.257 357.527 5.49883 358.071 6.0993C358.136 6.17266 358.193 6.24603 358.239 6.31939',
                            fill: '#141414',
                        })),
                    y ||
                        (y = er.createElement('path', {
                            d: 'M364.128 8.10908C365.793 10.9974 362.432 16.062 356.62 19.4203C350.811 22.7814 344.746 23.1618 343.084 20.2735C342.806 19.7926 342.66 19.2655 342.63 18.6894C342.548 20.6267 342.874 22.6075 343.651 24.4823C343.768 24.7622 343.91 25.0257 344.043 25.3001C344.048 25.311 344.056 25.3246 344.062 25.3355C344.564 26.2049 345.306 26.8896 346.23 27.3842C349.491 29.1312 355.001 28.5308 360.155 25.5501C365.307 22.5695 368.584 18.0917 368.703 14.3937C368.738 13.3504 368.521 12.3668 368.024 11.4973C367.836 11.2147 367.638 10.9376 367.431 10.674C366.209 9.08995 364.687 7.85639 362.997 6.95703C363.467 7.26678 363.85 7.63087 364.125 8.10636C364.125 8.10636 364.125 8.10636 364.125 8.1118V8.10636L364.128 8.10908Z',
                            fill: '#141414',
                        })),
                    E ||
                        (E = er.createElement('path', {
                            d: 'M383.126 15.6377C383.591 14.752 384.281 14.0374 385.197 13.4885C386.112 12.9424 387.221 12.6679 388.52 12.6679C390.052 12.6679 391.391 13.0293 392.541 13.7521C393.69 14.4748 394.589 15.4937 395.239 16.8088C395.888 18.1239 396.214 19.6808 396.214 21.474C396.214 23.2673 395.888 24.8405 395.239 26.1909C394.589 27.5413 393.685 28.5847 392.524 29.3183C391.364 30.0519 390.019 30.4187 388.487 30.4187C387.117 30.4187 385.968 30.1389 385.042 29.5791C384.112 29.0194 383.417 28.2505 382.955 27.2723V30.0682H379.578V6.40234H383.129V15.6377H383.126ZM387.723 26.6582C389.37 26.6582 390.606 26.1855 391.43 25.2399C392.253 24.2944 392.666 23.0391 392.666 21.474C392.666 19.909 392.253 18.6755 391.43 17.7761C390.606 16.8767 389.381 16.4257 387.759 16.4257C386.599 16.4257 385.628 16.5887 384.851 16.9148C384.074 17.2435 383.498 17.7679 383.129 18.4934V24.6259C383.498 25.3513 384.074 25.8703 384.851 26.1855C385.628 26.5006 386.585 26.6582 387.723 26.6582Z',
                            fill: 'currentColor',
                        })),
                    I ||
                        (I = er.createElement('path', {
                            d: 'M414.383 24.6395C414.152 25.6828 413.723 26.642 413.095 27.5114C412.467 28.3809 411.628 29.0846 410.571 29.6172C409.514 30.1497 408.21 30.4187 406.656 30.4187C405.101 30.4187 403.68 30.0356 402.46 29.2694C401.243 28.5032 400.289 27.4489 399.605 26.1013C398.92 24.7563 398.578 23.2347 398.578 21.542C398.578 19.8493 398.925 18.3005 399.621 16.9664C400.317 15.6323 401.273 14.5808 402.493 13.8173C403.71 13.0511 405.12 12.668 406.721 12.668C408.321 12.668 409.726 13.0457 410.932 13.7983C412.139 14.5536 413.079 15.6024 413.753 16.9474C414.426 18.2923 414.764 19.871 414.764 21.6806C414.764 21.7512 414.758 21.8708 414.747 22.0447C414.736 22.2185 414.731 22.3408 414.731 22.4115H402.096C402.235 23.8271 402.716 24.9302 403.542 25.7182C404.365 26.5061 405.427 26.9028 406.726 26.9028C407.908 26.9028 408.867 26.6936 409.598 26.2752C410.329 25.8567 410.856 25.3133 411.182 24.6395H414.386H414.383ZM406.726 16.1812C405.495 16.1812 404.487 16.5235 403.699 17.2082C402.909 17.893 402.398 18.8494 402.167 20.0802H411.218C411.054 18.92 410.595 17.9799 409.843 17.2599C409.087 16.5398 408.049 16.1812 406.726 16.1812Z',
                            fill: 'currentColor',
                        })),
                    A ||
                        (A = er.createElement('path', {
                            d: 'M432.796 24.6395C432.565 25.6828 432.136 26.642 431.508 27.5114C430.88 28.3809 430.041 29.0846 428.984 29.6172C427.927 30.1497 426.623 30.4187 425.069 30.4187C423.515 30.4187 422.094 30.0356 420.874 29.2694C419.656 28.5032 418.703 27.4489 418.018 26.1013C417.333 24.7563 416.991 23.2347 416.991 21.542C416.991 19.8493 417.339 18.3005 418.034 16.9664C418.73 15.6323 419.686 14.5808 420.906 13.8173C422.123 13.0511 423.533 12.668 425.134 12.668C426.734 12.668 428.139 13.0457 429.345 13.7983C430.552 14.5536 431.492 15.6024 432.166 16.9474C432.84 18.2923 433.177 19.871 433.177 21.6806C433.177 21.7512 433.171 21.8708 433.16 22.0447C433.149 22.2185 433.144 22.3408 433.144 22.4115H420.509C420.648 23.8271 421.129 24.9302 421.955 25.7182C422.778 26.5061 423.841 26.9028 425.139 26.9028C426.324 26.9028 427.28 26.6936 428.011 26.2752C428.742 25.8567 429.269 25.3133 429.596 24.6395H432.799H432.796ZM425.137 16.1812C423.906 16.1812 422.898 16.5235 422.11 17.2082C421.319 17.893 420.808 18.8494 420.577 20.0802H429.628C429.465 18.92 429.006 17.9799 428.253 17.2599C427.498 16.5398 426.46 16.1812 425.137 16.1812Z',
                            fill: 'currentColor',
                        })),
                    x || (x = er.createElement('path', { d: 'M439.931 6.40234H436.38V30.0709H439.931V6.40234Z', fill: 'currentColor' })),
                    N ||
                        (N = er.createElement('path', {
                            d: 'M445.952 6.01953C446.578 6.01953 447.107 6.24777 447.537 6.70424C447.966 7.16071 448.181 7.77749 448.181 8.56002C448.181 9.34254 447.966 9.96475 447.537 10.4348C447.107 10.9048 446.58 11.1385 445.952 11.1385C445.325 11.1385 444.792 10.9048 444.352 10.4348C443.912 9.96475 443.692 9.34254 443.692 8.56002C443.692 7.77749 443.912 7.16071 444.352 6.70424C444.792 6.24777 445.328 6.01953 445.952 6.01953ZM444.178 13.016H447.729V30.0712H444.178V13.016Z',
                            fill: 'currentColor',
                        })),
                    T ||
                        (T = er.createElement('path', {
                            d: 'M466.489 30.071H462.937V19.6373C462.937 18.4744 462.636 17.6484 462.033 17.1593C461.429 16.6703 460.56 16.4257 459.422 16.4257C458.471 16.4257 457.669 16.5887 457.02 16.9148C456.37 17.2408 455.87 17.7625 455.523 18.4853V30.071H451.971V13.0158H455.349V16.1214C455.743 15.1433 456.387 14.3254 457.28 13.6624C458.175 12.9995 459.294 12.668 460.639 12.668C462.495 12.668 463.932 13.1625 464.954 14.1515C465.975 15.1405 466.486 16.6214 466.486 18.5994V30.0737L466.489 30.071Z',
                            fill: 'currentColor',
                        })),
                    R ||
                        (R = er.createElement('path', {
                            d: 'M485.354 24.6395C485.123 25.6828 484.693 26.642 484.066 27.5114C483.438 28.3809 482.599 29.0846 481.542 29.6172C480.485 30.1497 479.18 30.4187 477.626 30.4187C476.072 30.4187 474.651 30.0356 473.431 29.2694C472.214 28.5032 471.26 27.4489 470.575 26.1013C469.891 24.7563 469.548 23.2347 469.548 21.542C469.548 19.8493 469.896 18.3005 470.592 16.9664C471.287 15.6323 472.244 14.5808 473.464 13.8173C474.681 13.0511 476.091 12.668 477.692 12.668C479.292 12.668 480.697 13.0457 481.903 13.7983C483.109 14.5536 484.049 15.6024 484.723 16.9474C485.397 18.2923 485.734 19.871 485.734 21.6806C485.734 21.7512 485.729 21.8708 485.718 22.0447C485.707 22.2185 485.702 22.3408 485.702 22.4115H473.067C473.206 23.8271 473.686 24.9302 474.513 25.7182C475.336 26.5061 476.398 26.9028 477.697 26.9028C478.881 26.9028 479.838 26.6936 480.569 26.2752C481.3 25.8567 481.827 25.3133 482.153 24.6395H485.356H485.354ZM477.697 16.1812C476.466 16.1812 475.458 16.5235 474.67 17.2082C473.879 17.893 473.369 18.8494 473.138 20.0802H482.188C482.025 18.92 481.566 17.9799 480.814 17.2599C480.058 16.5398 479.02 16.1812 477.697 16.1812Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function eo() {
                return (eo = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var r in i) ({}).hasOwnProperty.call(i, r) && (e[r] = i[r]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let el = function (e) {
                return er.createElement(
                    'svg',
                    eo({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    S ||
                        (S = er.createElement('path', {
                            d: 'M15.1044 30.398H19.0119V7.89844H13.3124C7.58795 7.89844 4.57639 10.8353 4.57639 15.1909C4.57639 18.6504 6.21906 20.6913 9.18084 22.782L4.07861 30.398H8.30972L14.0093 21.886L12.0431 20.5669C9.62884 18.9491 8.45906 17.6798 8.45906 14.9669C8.45906 12.5775 10.1515 10.9598 13.3373 10.9598H15.0795V30.398H15.1044ZM90.5924 30.7216C92.3595 30.7216 93.6288 30.398 94.5746 29.726V26.59C93.604 27.262 92.4342 27.6851 90.8164 27.6851C88.0537 27.6851 86.9337 25.5447 86.9337 22.1847C86.9337 18.6504 88.3275 16.8335 90.8413 16.8335C92.3346 16.8335 93.7782 17.3562 94.5497 17.8291V14.5687C93.7533 14.1207 92.3097 13.7971 90.4182 13.7971C85.4902 13.7971 82.9515 17.3313 82.9515 22.2842C82.9515 27.71 85.4404 30.7216 90.5924 30.7216ZM66.5248 29.3029V26.1669C65.3302 26.9633 63.3142 27.6851 61.4475 27.6851C58.6351 27.6851 57.5648 26.366 57.4155 23.6531H66.6991V21.6122C66.6991 15.9375 64.2102 13.822 60.3524 13.822C55.6484 13.7971 53.4084 17.3811 53.4084 22.3091C53.4084 27.9838 56.1959 30.7216 61.0991 30.7216C63.5631 30.7216 65.38 30.0744 66.5248 29.3029ZM31.2573 14.1207V20.5669H26.1053V14.1207H22.2475V30.398H26.1053V23.6033H31.2573V30.398H35.1151V14.1207H31.2573ZM52.4626 27.3616H50.7453V14.1207H39.5204V15.5144C39.5204 19.4967 39.2715 24.6487 37.9026 27.3616H36.7079V34.1313H40.2671V30.398H48.9035V34.1064H52.4626V27.3616ZM78.82 30.398H83.1755L77.0031 21.6371L82.4288 14.1207H78.5462L73.1204 21.6371V14.1207H69.2626V30.398H73.1204V22.4087L78.82 30.398ZM60.2777 16.8335C62.1942 16.8335 62.7666 18.4264 62.7666 20.4673V20.7909H57.3906C57.4902 18.2024 58.436 16.8335 60.2777 16.8335ZM46.9124 27.3616H41.4617C42.5319 24.8976 42.8306 20.4673 42.8306 17.6549V17.182H46.9124V27.3616Z',
                            fill: 'currentColor',
                        })),
                    O ||
                        (O = er.createElement('path', {
                            d: 'M116.964 34.1323C125.151 34.1323 131.787 27.4464 131.787 19.199C131.787 10.9515 125.151 4.26562 116.964 4.26562C108.777 4.26562 102.141 10.9515 102.141 19.199C102.141 27.4464 108.777 34.1323 116.964 34.1323Z',
                            fill: '#1a1a1a',
                        })),
                    w ||
                        (w = er.createElement('path', {
                            d: 'M128.229 16.2255L128.133 15.7728L124.354 15.1061L126.554 12.1038L126.301 11.8095L123.067 13.3796L123.476 9.21877L123.145 9.02328L121.178 12.398L118.976 7.375H118.588L119.113 12.2211L113.561 7.72688L113.093 7.86475L117.36 13.3014L108.906 10.4555L108.516 10.8876L116.074 15.244L105.652 16.1268L105.536 16.775L116.366 17.9705L107.327 25.5473L107.717 26.0761L118.469 20.1497L116.347 30.5909H116.991L121.119 20.7588L123.633 28.4508L124.081 28.0969L123.049 20.2876L126.963 24.7818L127.216 24.3682L124.217 18.7957L128.405 20.3658L128.444 19.8946L124.685 17.0877L128.229 16.2255Z',
                            fill: 'white',
                        })),
                    M ||
                        (M = er.createElement('path', {
                            d: 'M212.906 22.0459C215.931 21.4389 217.384 19.9511 217.384 18.3934C217.384 15.1236 212.826 13.5391 206.815 13.5391C202.687 13.5391 199.582 14.3313 197.435 15.4219V18.9551C199.318 17.9654 202.421 17.0064 205.658 17.0064C207.969 17.0064 209.323 17.5024 209.323 18.7576C209.323 20.0128 208.167 20.5088 205.426 20.5088H201.66V24.0091H205.393C208.926 24.0091 209.819 24.505 209.819 25.7602C209.819 26.8179 208.465 27.6102 205.294 27.6102C200.969 27.6102 198.458 26.2891 196.939 25.5627V29.1947C198.261 29.9869 201.333 30.9459 206.187 30.9459C213.782 30.9459 217.978 28.9642 217.978 25.7273C217.978 23.6572 216.153 22.511 212.906 22.048V22.0459Z',
                            fill: 'currentColor',
                        })),
                    P ||
                        (P = er.createElement('path', {
                            d: 'M155.042 20.7252L149.414 7.92578H139.936V30.4503H143.535V13.8851L150.933 30.4503H155.03L162.327 13.8789V30.4503H170.385V7.92578H160.512L155.042 20.7252Z',
                            fill: 'currentColor',
                        })),
                    j ||
                        (j = er.createElement('path', {
                            d: 'M192.348 14.1367L186.788 24.4421L180.757 14.1367H171.774L182.467 31.8625L179.238 36.9905H183.827L188.352 29.5269L196.939 14.1367H192.348Z',
                            fill: 'currentColor',
                        })),
                    V || (V = er.createElement('path', { d: 'M250.276 14.1367H242.25V30.4508H250.276V14.1367Z', fill: 'currentColor' })),
                    H ||
                        (H = er.createElement('path', {
                            d: 'M276.266 14.1367H270.223L261.504 20.6084V14.1367H253.479V30.4508H261.504V23.6478L267.218 30.4508H277.555L268.214 19.9993L276.266 14.1367Z',
                            fill: 'currentColor',
                        })),
                    k ||
                        (k = er.createElement('path', {
                            d: 'M231.585 18.592H228.282V14.1328H220.224V30.449H231.552C237.596 30.449 241.329 28.3356 241.329 24.4053C241.329 20.8721 238.026 18.592 231.585 18.592ZM230.462 27.0475H228.282V21.9935H230.462C232.213 21.9935 233.236 22.8187 233.236 24.504C233.236 26.4528 232.344 27.0475 230.462 27.0475Z',
                            fill: 'currentColor',
                        })),
                    B ||
                        (B = er.createElement('path', {
                            d: 'M293.54 14.1696L293.361 16.2213C291.725 14.7067 289.288 13.9062 286.175 13.9062C280.693 13.9062 276.201 16.8777 276.201 22.3946C276.201 27.9115 280.46 30.9159 286.142 30.9159C289.198 30.9159 291.694 30.1031 293.377 28.5268L293.54 30.4549H301.269V14.1696H293.54ZM288.85 27.2818C286.109 27.2818 284.424 25.9011 284.424 22.3617C284.424 18.6042 286.175 17.5403 288.85 17.5403C291.295 17.5403 293.243 18.5692 293.243 22.3617C293.243 26.1542 291.593 27.2818 288.85 27.2818Z',
                            fill: 'currentColor',
                        })),
                    U ||
                        (U = er.createElement('path', {
                            d: 'M346.124 8.05762L334.981 19.1992L346.125 30.3438L344.557 32.0732L333.333 20.8486L322.109 32.0732L320.541 30.3438L331.684 19.1992L320.542 8.05762L322.11 6.32812L333.333 17.5508L344.556 6.32812L346.124 8.05762Z',
                            fill: 'currentColor',
                        })),
                    D ||
                        (D = er.createElement('path', {
                            d: 'M482.764 11.5663C485.573 11.5663 487.57 10.0901 487.953 6.85547H485.193C484.908 7.99791 484.24 8.56777 482.767 8.56777C481.293 8.56777 480.531 7.99791 480.292 6.85547H477.532C477.909 10.0901 479.955 11.5663 482.761 11.5663',
                            fill: 'currentColor',
                        })),
                    z ||
                        (z = er.createElement('path', {
                            d: 'M426.114 24.7279V13.043H422.643V30.0764H426.26L433.253 18.1962V30.0764H436.727V13.043H433.112L426.114 24.7279Z',
                            fill: 'currentColor',
                        })),
                    F ||
                        (F = er.createElement('path', {
                            d: 'M411.712 13.1853C408.961 13.1853 406.614 14.4661 405.401 16.846C405.572 12.9845 406.34 10.6887 410.809 10.0917L417.756 9.13926L417.471 5.33203L410.239 6.33065C404.006 7.18544 402.245 11.994 402.245 19.5569C402.245 26.17 405.243 30.406 410.809 30.406C416.375 30.406 419.183 26.2162 419.183 21.318C419.183 16.4199 415.902 13.1826 411.712 13.1826M410.806 26.6476C407.664 26.6476 405.81 24.3655 405.81 20.9381V19.177C406.475 17.8446 408.239 16.7971 410.806 16.7971C413.52 16.7971 415.612 18.0807 415.612 21.318C415.612 24.5554 413.949 26.6476 410.806 26.6476Z',
                            fill: 'currentColor',
                        })),
                    Z ||
                        (Z = er.createElement('path', {
                            d: 'M504.446 13.043V19.4173H497.689V13.043H494.218V30.0764H497.689V22.9369H504.446V30.0764H507.922V13.043H504.446Z',
                            fill: 'currentColor',
                        })),
                    K ||
                        (K = er.createElement('path', {
                            d: 'M479.242 24.7279V13.043H475.768V30.0764H479.385L486.378 18.1962V30.0764H489.852V13.043H486.237L479.242 24.7279Z',
                            fill: 'currentColor',
                        })),
                    W ||
                        (W = er.createElement('path', {
                            d: 'M442.973 23.4633C442.594 25.3656 442.07 26.177 441.022 26.177C440.452 26.177 440.024 26.1281 439.739 26.0331V29.9815C440.168 30.1714 440.55 30.3152 441.451 30.3152C443.258 30.3152 444.545 29.2678 445.163 27.6505C445.543 26.6518 445.782 25.2706 445.975 23.5095C446.167 21.7483 446.308 19.4173 446.308 16.6602H450.924V30.0792H454.398V13.043H443.408C443.408 18.1826 443.264 21.5583 442.976 23.4633',
                            fill: 'currentColor',
                        })),
                    Y ||
                        (Y = er.createElement('path', {
                            d: 'M470.786 25.4604L470.834 18.7034C470.883 14.4213 468.265 12.6602 464.457 12.6602C461.315 12.6602 458.463 14.3725 458.034 18.3696H461.364C461.554 16.8012 462.791 16.2747 464.457 16.2747C466.124 16.2747 467.307 16.7984 467.48 18.5515L463.223 20.2719C460.322 21.4632 458.132 22.7929 458.132 25.6015C458.132 28.4101 459.749 30.3612 462.984 30.3612C465.217 30.3612 466.631 29.311 467.763 27.2595C467.931 29.311 469.293 30.2174 471.643 30.2174H472.596V26.9339H472.311C471.212 26.9339 470.786 26.5051 470.786 25.4577M464.265 26.7928C462.647 26.7928 461.456 26.364 461.456 24.8905C461.456 23.607 462.455 23.0371 464.17 22.3207L467.486 20.9422L467.45 25.5553C466.881 26.2717 465.738 26.7928 464.262 26.7928',
                            fill: 'currentColor',
                        })),
                    er.createElement('path', {
                        d: 'M379.176 5.36719C386.82 5.36719 393.018 11.5651 393.018 19.2094C393.018 26.8537 386.82 33.0517 379.176 33.0517C371.532 33.0517 365.331 26.8565 365.331 19.2121C365.331 11.5678 371.532 5.36719 379.176 5.36719Z',
                        fill: 'white',
                        style: { fill: 'white', fillOpacity: 1 },
                    }),
                    G ||
                        (G = er.createElement('path', {
                            d: 'M385.13 29.5199C380.43 32.2362 375.337 32.7274 372.083 31.1019C376.248 33.5958 381.608 33.8047 386.107 31.2051C390.606 28.6027 393.111 23.8511 393.019 18.9883C392.799 22.6273 389.83 26.8035 385.13 29.5199Z',
                            fill: '#141414',
                        })),
                    q ||
                        (q = er.createElement('path', {
                            d: 'M380.929 6.35329C381.882 8.00318 379.581 11.1239 375.784 13.3138C371.988 15.5064 368.143 15.946 367.19 14.2934C367.149 14.2147 367.112 14.1306 367.084 14.041C366.837 13.2731 367.133 12.2771 367.844 11.2297C367.961 11.0669 368.078 10.904 368.2 10.7467C369.274 9.34642 370.634 8.13072 372.257 7.19451C373.877 6.2556 375.608 5.68573 377.355 5.45236C377.559 5.42251 377.757 5.4008 377.952 5.38723C379.214 5.29226 380.221 5.53377 380.764 6.13348C380.829 6.20675 380.886 6.28002 380.932 6.35329',
                            fill: '#141414',
                        })),
                    $ ||
                        ($ = er.createElement('path', {
                            d: 'M386.813 8.14277C388.476 11.0274 385.119 16.0856 379.315 19.4396C373.513 22.7964 367.456 23.1763 365.795 20.2917C365.519 19.8114 365.372 19.2849 365.342 18.7097C365.261 20.6445 365.586 22.6227 366.363 24.4951C366.479 24.7746 366.62 25.0379 366.753 25.3119C366.759 25.3228 366.767 25.3363 366.772 25.3472C367.274 26.2156 368.015 26.8994 368.938 27.3933C372.194 29.1382 377.697 28.5384 382.845 25.5616C387.99 22.5847 391.263 18.1127 391.382 14.4194C391.418 13.3774 391.2 12.395 390.704 11.5267C390.517 11.2445 390.319 10.9677 390.112 10.7044C388.891 9.12239 387.372 7.8904 385.684 6.99219C386.153 7.30154 386.536 7.66517 386.81 8.14005C386.81 8.14005 386.81 8.14005 386.81 8.14548V8.14005L386.813 8.14277Z',
                            fill: '#141414',
                        })),
                );
            };
            var es = i(76056),
                ec = i.n(es);
            let eu = (e) => {
                let { className: t } = e,
                    { formatMessage: i } = (0, J.A)(),
                    r = (0, ei.j)() === et.Sz.EN ? ea : el;
                return (0, X.jsx)('div', {
                    className: (0, Q.$)(ec().root, t),
                    'aria-label': i({ id: 'multivibe.promo-modal-co-brand-a11y' }),
                    'data-test-id': ee.Kq.multivibe.MULTIVIBE_CO_BRAND,
                    children: (0, X.jsx)(r, { className: ec().coBrandLogo, 'aria-hidden': !0 }),
                });
            };
        },
        81877: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => s });
            var r = i(88800),
                n = i(53548),
                a = i(17392),
                o = i(74402);
            let l = (e) => {
                    let { isAvailable: t = !0, className: i, fallbackIconSize: n, forwardRef: l, ...s } = e;
                    return t
                        ? (0, r.jsx)(o._, { ref: l, className: i, fallbackIconSize: n, ...s, 'data-test-id': a.S7.ENTITY_COVER_IMAGE })
                        : (0, r.jsx)(o.A, { className: i, iconSize: n, iconVariant: 'unavailable', 'data-test-id': a.S7.ENTITY_COVER_FALLBACK_IMAGE });
                },
                s = (0, n.forwardRef)((e, t) => (0, r.jsx)(l, { forwardRef: t, ...e }));
        },
        84384: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => d });
            var r = i(53548);
            i(30282);
            var n = i(21646),
                a = i(58390),
                o = i(64284),
                l = i(18593),
                s = i(98427),
                c = i(1344);
            let u = [o.U.TRAILER],
                d = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                i = null == e ? void 0 : e.blockId,
                                a = null == e ? void 0 : e.pageEntityId,
                                { screen: o, block: l } = (0, n.j)(),
                                s = null == o ? void 0 : o.pageIdForFrom,
                                c = null == o ? void 0 : o.mainObjectId,
                                u = null == l ? void 0 : l.blockId;
                            return (0, r.useMemo)(() => ({ pageId: null != t ? t : s, blockId: null != i ? i : u, pageEntityId: null != a ? a : c }), [i, u, t, a, s, c]);
                        })(e),
                        i = ((e) => {
                            let { pageId: t, blockId: i } = e;
                            return (0, r.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), i && e.push(i.toLowerCase()), e.push('default'), e.join('-'));
                            }, [i, t]);
                        })(t),
                        o = ((e) => {
                            let { pageId: t, blockId: i, pageEntityId: n, contextType: o, contextId: d, utmForPageIds: C } = e,
                                m = (0, a.useSearchParams)();
                            return (0, r.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: i, pageEntityId: r, utmForPageIds: n, contextId: a, contextType: o, blockId: d } = e,
                                            C = t && Object.fromEntries(t),
                                            m = ((e) => {
                                                switch (e) {
                                                    case s.b.ALBUM:
                                                    case s.b.PROMOLANDING_ALBUM:
                                                    case s.b.AUDIOBOOK:
                                                    case s.b.PODCAST:
                                                        return l.K.Album;
                                                    case s.b.ARTIST:
                                                    case s.b.ARTIST_TRACKS:
                                                    case s.b.ARTIST_ALBUMS:
                                                    case s.b.ARTIST_DISCOGRAPHY:
                                                        return l.K.Artist;
                                                    case s.b.PLAYLIST:
                                                        return l.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(i);
                                        return !m || !C || !r || u.includes(d)
                                            ? null
                                            : (Array.isArray(n) ? n.map((e) => String(e)).includes(String(r)) : !!a && m === o && String(a) === String(r)) && C
                                              ? (0, c.Z)(C)
                                              : null;
                                    })({ searchParams: m, pageId: t, pageEntityId: n, utmForPageIds: C, contextId: d, contextType: o, blockId: i }),
                                [m, t, n, d, o, i, C],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, r.useMemo)(() => ({ from: i, utmLink: o || void 0 }), [i, o]);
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
        90036: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionVibeRoomsPage: () => z });
            var r = i(88800),
                n = i(84961),
                a = i(53548),
                o = i(74648),
                l = i(80822),
                s = i(37848),
                c = i(17392),
                u = i(97674),
                d = i(14847),
                C = i(69630),
                m = i(79179),
                _ = i(98427),
                p = i(46422),
                f = i(44230),
                v = i(37670),
                h = i(72288),
                L = i(93317),
                g = i(50987),
                b = i(78126),
                y = i(31266),
                E = i(94394),
                I = i(18755),
                A = i(65840),
                x = i(74402),
                N = i(72113),
                T = i(24767),
                R = i(73531),
                S = i(81217),
                O = i(30664),
                w = i(76830),
                M = i(21576),
                P = i(67174),
                j = i(91292),
                V = i(43378),
                H = i(88102);
            let k = (0, n.PA)((e) => {
                let { room: t } = e,
                    {
                        collection: { vibeRooms: i },
                    } = (0, h.g)(),
                    n = (0, I.c)(() => {
                        i.deleteRoomFromItems(t.id);
                    });
                return (0, r.jsx)(H.E, { room: t, contentLinesCount: 3, withMobileLayout: !0, onRoomSuccessExit: n });
            });
            var B = i(64974),
                U = i.n(B);
            let D = (0, n.PA)((e) => {
                    let { setContentScrollRef: t } = e,
                        {
                            collection: { vibeRooms: i },
                            settings: { isMobile: n },
                            multivibe: a,
                        } = (0, h.g)(),
                        { formatMessage: s } = (0, g.A)(),
                        u = s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'page.vibe-rooms' }) }),
                        d = (0, I.c)(() => 315),
                        C = a.isOnboardingEnabled,
                        { href: m } = (0, P.u)('/slides/special/:campaignId', { params: { campaignId: 'wave_for_two' } });
                    (0, b.u)();
                    let _ = (0, I.c)(() => void 0),
                        p = (0, I.c)(() => (i.isResolved ? i.items.length + 1 : 4)),
                        f = (0, I.c)((e) => {
                            var t, n;
                            if (!i.isResolved) return (0, r.jsx)(V.P, { isActive: !0, 'aria-label': u, withMobileLayout: !0 });
                            if (0 === e)
                                return (0, r.jsx)(y.F, {
                                    blockId: '',
                                    blockType: '',
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, r.jsx)(E.B, {
                                        objectType: l.DomainObjectType.Shortcut,
                                        objectId: '',
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, r.jsx)(w.f, { withMobileLayout: !0 }),
                                    }),
                                });
                            let a = e - 1,
                                o = i.items[a];
                            return o
                                ? (0, r.jsx)(y.F, {
                                      blockId: '',
                                      blockType: '',
                                      blockPosX: 1,
                                      blockPosY: 1,
                                      objectsCount: 1,
                                      children: (0, r.jsx)(E.B, {
                                          objectType: l.DomainObjectType.Wave,
                                          objectId: null != (n = null == (t = o.wave) ? void 0 : t.seedsId) ? n : '',
                                          objectPosX: e,
                                          objectPosY: 1,
                                          children: (0, r.jsx)(k, { room: o }, o.id),
                                      }),
                                  })
                                : (0, r.jsx)(V.P, { isActive: !0, 'aria-label': u, withMobileLayout: !0 });
                        }),
                        v = (0, A.L)(() =>
                            (0, r.jsxs)('div', {
                                className: U().emptyContent,
                                'data-test-id': c.Xk.collection.COLLECTION_VIBE_ROOMS_PAGE_EMPTY,
                                children: [
                                    (0, r.jsx)(O.t, { className: U().multivibeImage }),
                                    (0, r.jsx)(T.t, {
                                        className: U().emptyContentTitle,
                                        variant: 'div',
                                        size: 'l',
                                        weight: 'bold',
                                        'data-test-id': c.Xk.collection.COLLECTION_VIBE_ROOMS_PAGE_EMPTY_TITLE,
                                        children: (0, r.jsx)(o.A, { id: 'error-messages.empty-collection-vibe-rooms-title' }),
                                    }),
                                    (0, r.jsx)(R.M, { title: s({ id: 'interface-actions.copy-link' }) }),
                                ],
                            }),
                        ),
                        L = (0, A.L)(() =>
                            (0, r.jsx)('div', {
                                className: U().shimmerGrid,
                                children: Array.from({ length: 4 }, (e, t) => (0, r.jsx)(V.P, { isActive: !0, 'aria-label': u, withMobileLayout: !0 }, t)),
                            }),
                        ),
                        H = (0, A.L)(() =>
                            i.isLoading
                                ? L
                                : (0, r.jsx)(M.Q, {
                                      minColumnCount: n ? 1 : 2,
                                      maxColumnCount: n ? 1 : 7,
                                      count: p(),
                                      rowGap: 16,
                                      columnGap: 16,
                                      getEstimateRowSize: d,
                                      minColumnWidth: 170,
                                      maxColumnWidth: 270,
                                      onChangeRange: _,
                                      renderItemByIndex: f,
                                  }),
                        ),
                        B = (0, A.L)(() => (i.isResolved && i.isEmptyItems ? v : (0, r.jsx)('div', { className: U().gridContent, children: H }))),
                        D = (0, A.L)(() =>
                            C
                                ? (0, r.jsxs)(j.N, {
                                      className: U().footer,
                                      href: m,
                                      'aria-label': s({ id: 'page.vibe-rooms-onboarding' }),
                                      children: [
                                          (0, r.jsx)(x._, {
                                              className: U().onboardingImage,
                                              src: 'avatars.mds.yandex.net/get-music-misc/28592/img.6ac5050b5a32a672b2cdb08e/%%',
                                              size: 28,
                                              alt: '',
                                              'aria-hidden': !0,
                                              fit: 'cover',
                                              withAvatarReplace: !0,
                                              withAspectRatio: !0,
                                              withFallback: !1,
                                          }),
                                          (0, r.jsx)(S.j, { className: U().multivibeCoBrand }),
                                      ],
                                  })
                                : (0, r.jsx)('div', { className: U().footer, children: (0, r.jsx)(S.j, { className: U().multivibeCoBrand }) }),
                        );
                    return (0, r.jsxs)(N.N, {
                        ref: t,
                        className: U().root,
                        containerClassName: U().container,
                        'data-test-id': c.Xk.collection.COLLECTION_VIBE_ROOMS_PAGE_CONTENT,
                        children: [B, D],
                    });
                }),
                z = (0, n.PA)(() => {
                    let {
                            collection: { vibeRooms: e },
                        } = (0, h.g)(),
                        { contentScrollRef: t, setContentScrollRef: i } = (0, f.g)(),
                        n = (0, p.W)(),
                        { hasPlus: g, isPaywallBlocking: b } = (0, m.S)();
                    return ((0, a.useEffect)(() => {
                        if (g)
                            return (
                                e.isNeededToLoad && e.getData(),
                                () => {
                                    e.reset();
                                }
                            );
                    }, [g, e]),
                    (0, v.J)(e.isResolved),
                    b)
                        ? null
                        : e.isRejected
                          ? (0, r.jsx)(d.SomethingWentWrong, {})
                          : (0, r.jsx)(s.a, {
                                shouldTrackIncomingDeeplink: !0,
                                pageId: l.AppScreen.MultivibeScreen,
                                pageIdForFrom: _.b.COLLECTION_VIBE_ROOMS,
                                pageStyle: l.PageStyles.Fullscreen,
                                pagePlacement: l.PagePlacements.Fullscreen,
                                children: (0, r.jsx)(C.h, {
                                    scrollElement: t,
                                    children: (0, r.jsxs)('div', {
                                        className: U().root,
                                        'data-test-id': c.Xk.collection.COLLECTION_VIBE_ROOMS_PAGE,
                                        children: [
                                            (0, r.jsx)(L.Y, {
                                                variant: L.V.TEXT,
                                                withForwardControl: !1,
                                                withBackwardControl: n.canBack,
                                                children: (0, r.jsx)(u.t, {
                                                    variant: 'h2',
                                                    weight: 'bold',
                                                    size: 'xl',
                                                    lineClamp: 1,
                                                    children: (0, r.jsx)(o.A, { id: 'page.vibe-rooms' }),
                                                }),
                                            }),
                                            (0, r.jsx)(D, { setContentScrollRef: i }),
                                        ],
                                    }),
                                }),
                            });
                });
        },
        90420: (e, t, i) => {
            'use strict';
            i.d(t, { M1: () => r, N7: () => l, UM: () => n, q7: () => o, yx: () => a });
            let r = 'user:onyourwave',
                n = ['activity'],
                a = 'diversity:reshuffle',
                o = 'multivibe',
                l = 'user';
        },
        91087: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            let r = (0, i(53548).createContext)(null);
        },
        91292: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => m });
            var r = i(88800),
                n = i(53548),
                a = i(12389),
                o = i.n(a),
                l = i(18755),
                s = i(59583),
                c = i(46079),
                u = i(67174);
            let d = (e) => {
                    let [t, i] = (0, n.useState)(!1),
                        a = (0, l.c)(() => {
                            i(!0);
                        });
                    return (0, r.jsx)(o(), { prefetch: t, ...e, onMouseEnter: a });
                },
                C = (e) => {
                    let { forwardedRef: t, href: i, component: a, ...l } = e,
                        { isPrefetchDisabled: C, isPrefetchOnHover: m } = (0, n.useContext)(c.j),
                        { href: _, target: p, rel: f } = (0, u.u)(null != i ? i : ''),
                        v = (0, n.isValidElement)(a)
                            ? a
                            : (function (e, t, i) {
                                  return e ? (t ? (0, r.jsx)(o(), { prefetch: !1 }) : i ? (0, r.jsx)(d, { href: e }) : (0, r.jsx)(o(), {})) : (0, r.jsx)('a', {});
                              })(i, C, m);
                    return (0, r.jsx)(s.N, { ref: t, component: v, href: i ? _ : void 0, target: p, rel: f, ...l });
                },
                m = (0, n.forwardRef)((e, t) => (0, r.jsx)(C, { ...e, forwardedRef: t }));
        },
        93512: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => n });
            var r = i(51231);
            let n = (e) => {
                var t;
                if (e) return { animationUri: e.animationUri, cover: (0, r.p)(e.cover), entityType: null == (t = e.entity) ? void 0 : t.type };
            };
        },
        95210: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => a });
            var r = i(53548),
                n = i(38860);
            let a = (e) => {
                let t = (0, r.useRef)(!1),
                    i = (0, n.z)();
                (0, r.useEffect)(() => {
                    (e && (null == i || i.disable(), (t.current = !0)), !e && t.current && (null == i || i.enable(), (t.current = !1)));
                }, [e, i]);
            };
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
        97261: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => r });
            var r = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        97811: (e) => {
            e.exports = {
                root: 'PlayingAnimation_root__YrWz7',
                'bubble-out': 'PlayingAnimation_bubble-out__k2fBS',
                root_stopAnimation: 'PlayingAnimation_root_stopAnimation__qOw_g',
            };
        },
        98427: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => r });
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
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => p, Nh: () => f, xW: () => u });
            var r = i(9519),
                n = i(98331),
                a = i(95958),
                o = i(33580),
                l = i(16992),
                s = i(69629);
            function c(e, t, i) {
                let r = (function (e) {
                    try {
                        switch (typeof e) {
                            case 'string':
                            case 'number':
                            case 'boolean':
                                return e;
                            case 'object':
                                if (null === e) return;
                                if (Array.isArray(e))
                                    return e.flatMap((e) => {
                                        switch (typeof e) {
                                            case 'string':
                                            case 'number':
                                            case 'boolean':
                                                return [String(e)];
                                            case 'object':
                                                return [null === e ? 'null' : s(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return s(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== r && (e[t] = r);
            }
            let u = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.x-yandex-music-crowdtest-token',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.cookie',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
            function d(e, t) {
                let i = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    n = 'request' === t ? a.VT : a.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        a = u.includes('request.headers.'.concat(r)) || u.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(n, '.').concat(r), a);
                }
                return i;
            }
            function C(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function _(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, i, r) {
                    var n, a, o;
                    let l = C(i.cause),
                        s = C(l.request),
                        c = C(l.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (n = s.method) ? n : c.method,
                            url: m(s.url) || m(s.requestUrl) || m(c.url),
                            headers: null != (a = s.headers) ? a : c.headers,
                            body: 'function' == typeof s.json ? void 0 : null != (o = s.json) ? o : c.json,
                        },
                        response: void 0 === l.response ? void 0 : C(l.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: o, request: s, error: u } = e,
                        p = m(s.url),
                        f = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        v = (function (e, t, i) {
                            let { request: r, response: n, retryCount: o } = e,
                                l = {};
                            if (
                                (c(l, a.uU, r.method),
                                c(l, a.U_, t),
                                c(l, a.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(l, 'http.request.body', r.body),
                                c(l, 'http.request.retries', o),
                                Object.assign(l, d(r.headers, 'request')),
                                n)
                            ) {
                                let e = C(n.timings);
                                (c(l, a.z9, _(n)), c(l, a.n4, C(e.phases).total), Object.assign(l, d(n.headers, 'response')));
                            }
                            return l;
                        })(e, p, f),
                        h = 'string' == typeof s.method && s.method ? s.method : 'unknown',
                        L = (0, n.n)({
                            component: 'Resource',
                            status: o,
                            method: h,
                            host: null != (t = null == f ? void 0 : f.origin) ? t : 'unknown',
                            path: null != (i = null == f ? void 0 : f.pathname) ? i : 'unknown',
                        });
                    if (!u) return void this.logger[r](L, v);
                    let [g, b] = (0, l.$)(L, u),
                        y = { ...v, ...b };
                    (c(y, 'exception.data', u.data), this.logger[r](g, y));
                }
                constructor(e) {
                    ((0, r._)(this, 'logger', void 0),
                        (0, r._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, r._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, r._)(this, 'afterResponseHook', (e) => {
                            let t = C(e),
                                i = _(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = C(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let f = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => a, UC: () => o, dM: () => l, uV: () => s });
            var r = i(89916),
                n = i(98939);
            let a = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                l = (e) => {
                    if (!(e instanceof r.m5) || !(0, n.Nh)(e.cause)) return 'unexpected';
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
                s = (e) => {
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
                4262, 3089, 9150, 3418, 5926, 5389, 2431, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 9306, 4507, 5200, 1424, 3317,
                6939, 763, 2670, 7358,
            ],
            () => e((e.s = 34362)),
        ),
            (_N_E = e.O()));
    },
]);

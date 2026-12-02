(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4160],
    {
        5925: (e) => {
            e.exports = {
                root: 'CommonAlbumPage_root__E8c_3',
                content: 'CommonAlbumPage_content__vRSnu',
                scrollContent: 'CommonAlbumPage_scrollContent__0XS83',
                header: 'CommonAlbumPage_header__jS_be',
                text: 'CommonAlbumPage_text__kqBSb',
                footerContainer: 'CommonAlbumPage_footerContainer__JvjKN',
                footer: 'CommonAlbumPage_footer__dBXP4',
                averageColorBackground: 'CommonAlbumPage_averageColorBackground__hs1_3',
                virtualScroll: 'CommonAlbumPage_virtualScroll__Sc_gs',
                virtualItem: 'CommonAlbumPage_virtualItem__yhvPB',
                label: 'CommonAlbumPage_label__TErtx',
                labelLinkContainer: 'CommonAlbumPage_labelLinkContainer__fk6OB',
                labelLink: 'CommonAlbumPage_labelLink__v4EnM',
                important: 'CommonAlbumPage_important__GXaZH',
            };
        },
        6668: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => s });
            var i = a(53548),
                l = a(29993);
            let s = () => {
                let e = (0, i.useRef)(new Map());
                return (
                    (0, i.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, l.c)((t, a) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, a), a)))
                );
            };
        },
        8523: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => u });
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                o = a(19548),
                n = a(82212),
                r = a(72714),
                d = a(4465);
            let c = { [n.t.ARTIST_RECOMMENDATIONS_PROMO]: r.v, [n.t.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO]: d.i },
                u = (0, l.PA)((e) => {
                    let {
                            block: t,
                            title: a,
                            impId: l,
                            getArtistRecommendationsPromo: n,
                            className: r,
                            containerClassName: d,
                            headerClassName: u,
                            headingVariant: m = 'h2',
                        } = e,
                        { type: b, meta: p, isLoaded: v, isNeededToLoad: h, isVisible: x, setOutdated: _ } = t;
                    if (((0, o.W)({ enabled: x && v }), void 0 !== l && h && (0, s.use)(n({ impId: l, deduplicateNewReleases: !0 })), !x)) return null;
                    let A = c[b];
                    return (0, i.jsx)(A, {
                        ...t,
                        meta: { ...p, title: a },
                        isLoaded: v,
                        setOutdated: _,
                        className: r,
                        containerClassName: d,
                        headerClassName: u,
                        headingVariant: m,
                    });
                });
        },
        10270: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => d });
            var i = a(56949),
                l = a(53548),
                s = a(29993),
                o = a(44230),
                n = a(72288);
            let r = { width: 400, height: 400 },
                d = (e) => {
                    let { count: t, getEstimateSize: a, getItemKey: d, gap: c, containerRef: u, overscan: m = 2, useVirtualizerMeasurement: b } = e,
                        {
                            settings: { isMobile: p },
                        } = (0, n.g)(),
                        { contentScrollRef: v } = (0, o.g)(),
                        h = (0, l.useRef)(new Map()),
                        x = (0, l.useRef)(void 0),
                        _ = {
                            count: t,
                            gap: c,
                            getItemKey: d,
                            estimateSize: (e) => {
                                let t = h.current.get(String(e));
                                return null != t ? t : a(e);
                            },
                            overscan: m,
                            initialRect: r,
                            isScrollingResetDelay: 50,
                            scrollMargin: ((e, t, a, i) => {
                                if (!t) return 0;
                                let l = t.getBoundingClientRect().top;
                                return e && 1 ? l + window.scrollY : !e && a ? l - (i ? a.getBoundingClientRect().top + a.clientTop : 0) + a.scrollTop : 0;
                            })(p, u, v, b),
                        },
                        A = (0, i.XW)(_),
                        j = (0, i.Te)({ ..._, getScrollElement: () => v, initialOffset: null == v ? void 0 : v.scrollTop }),
                        y = p ? A : j;
                    b &&
                        (y.shouldAdjustScrollPositionOnItemSizeChange = (e) => {
                            let { scrollElement: t } = y;
                            if (!t) return !1;
                            let a = 'scrollY' in t ? t.scrollY : t.scrollTop;
                            return e.start < a && e.end <= a;
                        });
                    let g = (0, s.c)(() => {
                        y.measure();
                    });
                    return (
                        (0, l.useEffect)(() => {
                            b ||
                                x.current ||
                                (x.current = new ResizeObserver((e) => {
                                    let t = !1;
                                    (e.forEach((e) => {
                                        let a = e.target.getAttribute('data-index');
                                        if (e.target && a) {
                                            let i = e.contentRect.height;
                                            i && i !== h.current.get(a) && (h.current.set(a, e.contentRect.height), (t = !0));
                                        }
                                    }),
                                        t && g());
                                }));
                        }, [g, b]),
                        { virtualizer: y, resizeObserver: x.current }
                    );
                };
        },
        10325: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => l });
            var i = a(43522);
            let l = (e) => {
                var t, a;
                return null != (a = null == (t = (0, i.j)()) ? void 0 : t.get(e)) ? a : null;
            };
        },
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            let i = (e, t) => {
                let [a, i] = e.split('?'),
                    l = new URLSearchParams(i || '');
                for (let [e, a] of new URLSearchParams(t).entries()) l.set(e, a);
                let s = l.toString();
                return ''.concat(a).concat(s ? '?'.concat(s) : '');
            };
        },
        14347: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => v });
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                o = a(17392),
                n = a(39079),
                r = a(98644),
                d = a(73805),
                c = a(15232),
                u = a(99479),
                m = a(56712),
                b = a(33133),
                p = a.n(b);
            let v = (0, l.PA)((e) => {
                let { track: t, albumArtists: a, position: l, playContextParams: b, withLightning: v } = e,
                    h = (0, n.D)({ playContextParams: b, entityId: t.entityId }),
                    x = (0, s.useCallback)((e) => (0, i.jsx)(u.G, { track: t, position: l, className: p().playButtonCell, ...e }), [t, l]);
                return (0, i.jsx)(m.C, {
                    track: t,
                    withLightning: v,
                    meta: (0, i.jsx)(c.j, { variant: r.X.ALBUM, albumArtists: a, track: t, withSavingQueryParams: !0 }),
                    playButtonCellRender: x,
                    controls: (0, i.jsx)(d.Q, { withLightning: v, track: t, className: p().controlsBarCell, utmLink: b.contextData.utmLink }),
                    ...h,
                    'data-test-id': o.Kq.track.TRACK_ALBUM,
                });
            });
        },
        14533: (e) => {
            e.exports = {
                controlsContainer: 'CommonPageHeader_controlsContainer__4_h22',
                controls: 'CommonPageHeader_controls__c27E_',
                controls_withActionButton: 'CommonPageHeader_controls_withActionButton__pp0fV',
                controls_withPaywallButton: 'CommonPageHeader_controls_withPaywallButton__5xJUw',
                playControl: 'CommonPageHeader_playControl__gYOuR',
                playControl_withLogin: 'CommonPageHeader_playControl_withLogin__FL_L6',
            };
        },
        14912: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => l });
            var i = a(53548);
            let l = () =>
                (0, i.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        20012: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => i });
            var i = (function (e) {
                return ((e.TRACK = 'track'), (e.TEXT = 'text'), e);
            })({});
        },
        22126: (e) => {
            e.exports = {
                menuControl: 'PageHeaderAlbumControls_menuControl__wlqyr',
                likeControl: 'PageHeaderAlbumControls_likeControl__eohAO',
                pinOrDonationControl: 'PageHeaderAlbumControls_pinOrDonationControl__3aFUW',
                trailerControl: 'PageHeaderAlbumControls_trailerControl___HcW0',
            };
        },
        23717: (e) => {
            e.exports = {
                root: 'DonationCarousel_root__Uejjw',
                controls: 'DonationCarousel_controls__anVvP',
                item: 'DonationCarousel_item__89_B6',
                important: 'DonationCarousel_important__Y52Es',
            };
        },
        24586: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => s });
            var i = a(88800),
                l = a(35412);
            let s = (e) => {
                let { value: t } = e,
                    a = { '@context': 'https://schema.org', ...t };
                return (0, i.jsx)('script', { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: (0, l.Gr)(a) } });
            };
        },
        25506: (e) => {
            e.exports = { popover: 'AlbumDonationMenu_popover__Fswfa' };
        },
        27076: (e) => {
            e.exports = {
                root: 'Offline_root__IxjsY',
                container: 'Offline_container__2V5Vo',
                icon: 'Offline_icon__jDmpJ',
                title: 'Offline_title__Y2CtW',
                text: 'Offline_text__Nhult',
                buttons: 'Offline_buttons__ZOFI7',
                button: 'Offline_button__QSA_j',
            };
        },
        27169: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { Q: () => i }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(i || (i = {})));
        },
        27395: (e, t, a) => {
            'use strict';
            a.d(t, { Rk: () => n, VN: () => s, nd: () => o, vY: () => l });
            var i = a(70025);
            let l = 10,
                s = 1,
                o = [i.O.ABOUT, i.O.TRACKS],
                n = 5;
        },
        27533: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            let i = (e) => {
                let t = Math.floor(e / 1e3),
                    a = Math.floor(t / 3600),
                    i = Math.floor((t % 3600) / 60),
                    l = t % 60,
                    s = 'PT';
                return (a > 0 && (s += ''.concat(a, 'H')), i > 0 && (s += ''.concat(i, 'M')), (l > 0 || 'PT' === s) && (s += ''.concat(l, 'S')), s);
            };
        },
        31946: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => l });
            var i = a(67174);
            let l = (e) => (0, i.u)('/label/:labelId', { params: { labelId: e } });
        },
        33133: (e) => {
            e.exports = { playButtonCell: 'TrackAlbum_playButtonCell__pLJte', controlsBarCell: 'TrackAlbum_controlsBarCell__XUUCc' };
        },
        38628: (e) => {
            e.exports = {
                tabCarousel: 'NonMusicContent_tabCarousel__EBHWC',
                tab: 'NonMusicContent_tab__LIh_U',
                contentAbout: 'NonMusicContent_contentAbout__BMIP5',
                infoBlock: 'NonMusicContent_infoBlock__IyjXA',
                infoTitle: 'NonMusicContent_infoTitle__Wf9EC',
                lastEpisodes: 'NonMusicContent_lastEpisodes__Xa8Xp',
                label: 'NonMusicContent_label__9GlIS',
            };
        },
        41578: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => c });
            var i = a(53548),
                l = a(58390),
                s = a(8655),
                o = a(69704),
                n = a(12533),
                r = a(34303);
            let d = { [s.S.Light]: 'yandex_music', [s.S.Dark]: 'yandex_music_dark' },
                c = () => {
                    let e = (0, l.useSearchParams)(),
                        { theme: t } = (0, o.W)();
                    return (0, i.useCallback)(
                        (a) => {
                            if (!t) return a;
                            let i = new URLSearchParams(e);
                            i.set('wl', d[t]);
                            let l = e.get(r.K.UTM_CAMPAIGN);
                            return (l && i.set('meta', 'campaignid_'.concat(l)), (0, n.C)(a, i));
                        },
                        [t, e],
                    );
                };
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
        46474: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => c });
            var i = a(53548),
                l = a(29993),
                s = a(72288);
            a(97956);
            var o = a(34303),
                n = a(67174),
                r = (a(10325), a(43522)),
                d = (a(44440), a(14912));
            let c = () => {
                let {
                        experiments: e,
                        user: {
                            account: {
                                data: { hasPlus: t },
                            },
                        },
                    } = (0, s.g)(),
                    a = (0, d.X)(),
                    c = (0, i.useCallback)(() => {}, [!1]),
                    u = (0, l.c)((e, t) => {}),
                    m = (0, l.c)(() => {
                        let e = (0, r.j)();
                        if (null === e) return;
                        e.delete(o.K.CLID);
                        let t = new URL(window.location.href);
                        ((t.search = e.toString()), a(t.toString()));
                    }),
                    b = (0, l.c)((e, t) => {
                        if (!e || !t) return;
                        let a = c();
                        if (!a) return;
                        let { parsedClid: i } = a;
                        return t === i.albumId && e.clid === i.cpa.clid && e.artistId === i.cpa.artistId;
                    }),
                    p = (0, l.c)((e) => {
                        let t = c();
                        return (null == t ? void 0 : t.parsedClid.albumId) === e;
                    }),
                    v = (0, l.c)((e, t) => {
                        let a = c();
                        if (!a || a.parsedClid.albumId !== e) return t;
                        let { href: i } = (0, n.u)(t, { query: { [o.K.CLID]: a.queryClid } });
                        return i;
                    });
                return {
                    isCPAEnabled: !1,
                    getClidFromQuery: c,
                    setClidToQuery: u,
                    deleteClidFromQuery: m,
                    checkIsValidClid: b,
                    getAlbumUrlWithSavedClid: v,
                    checkIsCurrentAlbumPage: p,
                };
            };
        },
        47958: (e) => {
            e.exports = { root: 'PageHeaderAlbumActionButton_root__P_wcL' };
        },
        52589: (e) => {
            e.exports = {
                meta: 'PageHeaderNonMusic_meta__9DQPy',
                infoNote: 'PageHeaderNonMusic_infoNote__7xbV5',
                infoNoteIcon: 'PageHeaderNonMusic_infoNoteIcon__VDK7_',
                infoNoteText: 'PageHeaderNonMusic_infoNoteText__DCQq8',
                plusPaywallButton: 'PageHeaderNonMusic_plusPaywallButton__O7Tx_',
                controls_withPaywallButton: 'PageHeaderNonMusic_controls_withPaywallButton__Csp5U',
                booksLogo: 'PageHeaderNonMusic_booksLogo__4_TgU',
                controlsBlock: 'PageHeaderNonMusic_controlsBlock__jta99',
                controlsBlock_withPaywallButton: 'PageHeaderNonMusic_controlsBlock_withPaywallButton__vngBY',
            };
        },
        52632: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => d });
            var i = a(88800),
                l = a(65724),
                s = a(19994),
                o = a(90285),
                n = a.n(o);
            let r = (e) => {
                    let { isActive: t } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(n().shimmer, n().donation),
                        children: [
                            (0, i.jsx)(s.W, { isActive: t, radius: 'round', className: n().shimmerCover }),
                            (0, i.jsxs)('div', {
                                className: n().shimmerContainer,
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: n().shimmerText,
                                        children: [
                                            (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: n().shimmerArtist }),
                                            (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: n().shimmerGoal }),
                                        ],
                                    }),
                                    (0, i.jsx)(s.W, { isActive: t, radius: 'xxxl', className: n().shimmerButton }),
                                ],
                            }),
                        ],
                    });
                },
                d = (e) => Array.from({ length: 10 }, (t, a) => (0, i.jsx)(r, { isActive: e }, a));
        },
        58933: (e) => {
            e.exports = { root: 'Shimmer_root__NvUMY' };
        },
        59918: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => s });
            var i = a(27169),
                l = a(29201);
            let s = (e) => {
                var t, a, s, o, n;
                return e
                    ? {
                          id: e.id,
                          decomposed:
                              (null == (t = e.decomposed)
                                  ? void 0
                                  : t.map((e) => {
                                        var t;
                                        return {
                                            id: e.id,
                                            name: e.name,
                                            various: e.various || !1,
                                            composer: e.isComposer || !1,
                                            item: e.separator,
                                            available: null == (t = e.isAvailable) || t,
                                            disclaimers: (0, l.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: i.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, l.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (a = e.counts) ? void 0 : a.albums) || 0,
                              alsoAlbums: (null == (s = e.counts) ? void 0 : s.compilations) || 0,
                              tracks: (null == (o = e.counts) ? void 0 : o.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (n = e.trailer) ? void 0 : n.isAvailable) },
                          hasPromotions: !1,
                          genres: [],
                          links: [],
                          ticketsAvailable: !1,
                          ratings: { week: 0, month: 0, day: 0 },
                          composer: e.isComposer || !1,
                          various: e.various || !1,
                      }
                    : {
                          id: '',
                          name: '',
                          various: !1,
                          composer: !1,
                          decomposed: [],
                          ogImage: '',
                          hasPromotions: !1,
                          genres: [],
                          ticketsAvailable: !1,
                          links: [],
                          ratings: { week: 0, month: 0, day: 0 },
                          counts: { directAlbums: 0, alsoAlbums: 0, tracks: 0, alsoTracks: 0 },
                          available: !1,
                          disclaimers: [],
                      };
            };
        },
        61499: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { K: () => i }),
                (function (e) {
                    ((e.EXPLICIT = 'explicit'), (e.CLEAN = 'clean'));
                })(i || (i = {})));
        },
        64160: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => aU });
            // for PulseSync WebHost: BEGIN imports for native addon header metadata items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(29504),
                pulseSyncHeaderIcon = a(52300),
                pulseSyncHeaderClassNames = a(65724);

            // for PulseSync WebHost: END imports for native addon header metadata items
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                o = a(58390),
                n = a(7356),
                r = a(15816),
                d = a(65338),
                c = a(17392),
                u = a(79070),
                m = a(44236),
                b = a(74648),
                p = a(29993),
                v = a(96817),
                h = a(52300),
                x = a(29504),
                _ = a(4370),
                A = a(78940),
                j = a(72288),
                y = a(27076),
                g = a.n(y);
            let C = (0, l.PA)(() => {
                let { slam: e } = (0, j.g)(),
                    t = (0, A.Z)(_.Z.mymusicDownloadsTracks.href),
                    a = (0, A.Z)(_.Z.settings.href),
                    l = (0, p.c)(() => {
                        window.location.href = _.Z.main.href;
                    }),
                    o = (0, s.useMemo)(
                        () => (e.isOfflineModeEnabled ? (0, i.jsx)(b.A, { id: 'offline.offline-mode-enabled' }) : (0, i.jsx)(b.A, { id: 'offline.no-internet-connection' })),
                        [e.isOfflineModeEnabled],
                    ),
                    n = (0, s.useMemo)(
                        () =>
                            e.isOfflineModeEnabled
                                ? (0, i.jsx)(v.$, {
                                      onClick: a,
                                      className: g().button,
                                      color: 'secondary',
                                      size: 'l',
                                      radius: 'xxxl',
                                      children: (0, i.jsx)(x.HL, {
                                          type: 'controls',
                                          variant: 'span',
                                          size: 'm',
                                          children: (0, i.jsx)(b.A, { id: 'offline.disable-offline-mode' }),
                                      }),
                                  })
                                : (0, i.jsx)(v.$, {
                                      onClick: l,
                                      className: g().button,
                                      color: 'secondary',
                                      size: 'l',
                                      radius: 'xxxl',
                                      children: (0, i.jsx)(x.HL, {
                                          type: 'controls',
                                          variant: 'span',
                                          size: 'm',
                                          children: (0, i.jsx)(b.A, { id: 'page-error.restart-app-button' }),
                                      }),
                                  }),
                        [l, a, e.isOfflineModeEnabled],
                    );
                return (0, i.jsx)('div', {
                    className: g().root,
                    children: (0, i.jsxs)('div', {
                        className: g().container,
                        children: [
                            (0, i.jsx)(h.I, { className: g().icon, variant: 'offline', size: 'xxl' }),
                            (0, i.jsx)(x.DZ, { className: g().title, variant: 'div', size: 'xs', children: o }),
                            (0, i.jsx)(x.HL, {
                                className: g().text,
                                variant: 'span',
                                type: 'text',
                                size: 'l',
                                weight: 'normal',
                                children: (0, i.jsx)(b.A, { id: 'offline.listen-downloaded-content' }),
                            }),
                            (0, i.jsxs)('div', {
                                className: g().buttons,
                                children: [
                                    n,
                                    (0, i.jsx)(v.$, {
                                        color: 'primary',
                                        onClick: t,
                                        role: 'link',
                                        size: 'l',
                                        radius: 'xxxl',
                                        className: g().button,
                                        children: (0, i.jsx)(b.A, { id: 'interface-actions.go-to-collection' }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            });
            var k = a(34303),
                f = a(3685),
                T = a(69630),
                P = a(67174),
                N = a(60757),
                L = a(98427),
                I = a(50327),
                S = a(52150);
            let E = (e) => {
                let { pageAlbumId: t, children: a } = e,
                    l = (0, s.useMemo)(() => ({ pageAlbumId: t }), [t]);
                return (0, i.jsx)(S.H.Provider, { value: l, children: a });
            };
            var O = a(46474),
                B = a(44230),
                w = a(37670),
                M = a(19998),
                R = a(93317),
                D = a(70278),
                U = a(30144),
                H = a(20775),
                z = a(324),
                X = a(46511),
                V = a(97826),
                F = a(13012),
                K = a(57297),
                Y = a(2218),
                G = a(77863),
                $ = a(45383),
                W = a(61691),
                q = a(47580);
            function Z(e) {
                let { type: t, genre: a } = e;
                return [W._.AUDIOBOOK, W._.FAIRY_TALE].includes(null != t ? t : '') || ['audiobooksinenglish', 'fiction'].includes(null != a ? a : '');
            }
            function Q(e) {
                return { minutes: Math.floor((e / 60) % 60), hours: Math.floor(e / 60 / 60) };
            }
            var J = a(19049);
            function ee(e) {
                let { albumType: t, messageFormatter: a } = e;
                switch (t) {
                    case W._.SINGLE:
                        return a({ id: 'metadata.single' });
                    case W._.PODCAST:
                        return a({ id: 'metadata.podcast' });
                    case W._.AUDIOBOOK:
                        return a({ id: 'metadata.audiobook' });
                    case W._.FAIRY_TALE:
                        return a({ id: 'metadata.fairy-tale' });
                    default:
                        return a({ id: 'metadata.album' });
                }
            }
            async function et(e, t) {
                var a, i, l, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let o = await (0, X.W)(t.locale),
                    n = (0, F.N)(e.title);
                return {
                    robots: (0, H.x)(!!e.available, e.disclaimers) ? { index: !1, follow: !0 } : void 0,
                    title:
                        null != (a = t.disclaimerTitle)
                            ? a
                            : (function (e) {
                                  let { albumMeta: t, messageFormatter: a } = e,
                                      i = (0, q.j)(t.artists);
                                  return Z({ type: t.type, genre: t.genre })
                                      ? i
                                          ? a({ id: 'metadata.audiobook-title-with-artists' }, { albumTitle: t.title, artistsNames: i, artistsNamesCount: t.artists.length })
                                          : a({ id: 'metadata.audiobook-title-without-artists' }, { albumTitle: t.title })
                                      : t.type === W._.PODCAST
                                        ? a({ id: 'metadata.podcast-title' }, { albumTitle: t.title })
                                        : i
                                          ? a({ id: 'metadata.album-title-with-artists' }, { albumTitle: t.title, artistsNames: i })
                                          : a({ id: 'metadata.album-title-without-artists' }, { albumTitle: t.title });
                              })({ albumMeta: e, messageFormatter: o }),
                    description: (function (e) {
                        let { albumMeta: t, messageFormatter: a } = e,
                            i = (0, q.j)(t.artists);
                        return Z({ type: t.type, genre: t.genre })
                            ? i
                                ? a({ id: 'metadata.audiobook-title-with-artists' }, { albumTitle: t.title, artistsNames: i, artistsNamesCount: t.artists.length })
                                : a({ id: 'metadata.audiobook-title-without-artists' }, { albumTitle: t.title })
                            : t.type === W._.PODCAST
                              ? a({ id: 'metadata.podcast-title' }, { albumTitle: t.title })
                              : i
                                ? a({ id: 'metadata.album-title-with-artists' }, { albumTitle: t.title, artistsNames: i })
                                : a({ id: 'metadata.album-title-without-artists' }, { albumTitle: t.title });
                    })({ albumMeta: e, messageFormatter: o }),
                    openGraph: (0, K.i)({
                        ogTitle: n,
                        ogDescription: (function (e) {
                            var t, a, i;
                            let { albumMeta: l, messageFormatter: s } = e,
                                o = (0, J.Y)((0, q.j)(l.artists), 96, !1);
                            if (Z({ type: l.type, genre: l.genre })) {
                                let { hours: e, minutes: a } = Q(null != (t = l.durationSec) ? t : 0),
                                    i = s({ id: 'metadata.hours-and-minutes' }, { hours: e, minutes: a });
                                return [o, ee({ albumType: l.type, messageFormatter: s }), i].join(' • ');
                            }
                            return l.type === W._.PODCAST
                                ? [
                                      (0, J.Y)(null != (a = l.description) ? a : '', 96, !1),
                                      ee({ albumType: l.type, messageFormatter: s }),
                                      s({ id: 'metadata.subscribers' }, { subscribers: null != (i = l.likesCount) ? i : 0 }),
                                  ].join(' • ')
                                : [o, ee({ albumType: l.type, messageFormatter: s }), l.year].join(' • ');
                        })({ albumMeta: e, messageFormatter: o }),
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        ogImage: e.ogImage,
                        siteName: o({ id: 'metadata.yandex-music' }),
                        ogType: 'music.album',
                    }),
                    twitter: (0, Y.H)({ cardType: G.W.APP, title: n, url: t.url, appName: o({ id: 'metadata.yandex-music' }) }),
                    appLinks: (0, z.X)({
                        additional: { ...t, url: null != (l = t.url) ? l : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: o({ id: 'metadata.yandex-music' }),
                    }),
                    other: { 'music:musician': (0, V.x)(e.artists, t.host) },
                    alternates: (0, $.S)('/album/:albumId', t.tld, { params: { albumId: e.id } }),
                };
            }
            var ea = a(50987),
                ei = a(29595),
                el = a(74965),
                es = a(66943),
                eo = a(94144),
                en = a(35412),
                er = a(27533),
                ed = a(24586);
            let ec = (0, l.PA)((e) => {
                var t, a, l, s, o, n, r, d, c, u, m, b, p, v;
                let { user: h, album: x } = e;
                return h.isAuthorized
                    ? null
                    : (0, i.jsx)(ed.S, {
                          value: {
                              '@type': 'MusicAlbum',
                              name: null != (u = null == (t = x.meta) ? void 0 : t.title) ? u : void 0,
                              description: null != (m = x.description) ? m : void 0,
                              url: null != (b = null == (a = x.meta) ? void 0 : a.url) ? b : void 0,
                              image: (null == (l = x.meta) ? void 0 : l.coverUri) ? (0, en.lU)(null == (s = x.meta) ? void 0 : s.coverUri, 'orig') : void 0,
                              genre: null != (p = null == (o = x.meta) ? void 0 : o.genre) ? p : void 0,
                              datePublished: null != (v = null == (r = x.meta) || null == (n = r.year) ? void 0 : n.toString()) ? v : void 0,
                              tracks:
                                  null == (d = x.tracks)
                                      ? void 0
                                      : d
                                            .map((e) => e.data)
                                            .filter((e) => !!(null == e ? void 0 : e.url))
                                            .map((e) => {
                                                var t;
                                                return { '@type': 'MusicRecording', name: e.title, duration: (0, er.F)(null != (t = e.durationMs) ? t : 0), url: e.url };
                                            }),
                              potentialAction: {
                                  '@type': 'ListenAction',
                                  expectsAcceptanceOf: {
                                      '@type': 'Offer',
                                      category: 'free',
                                      target: { '@type': 'EntryPoint', actionPlatform: null == (c = x.meta) ? void 0 : c.url },
                                  },
                              },
                          },
                      });
            });
            var eu = a(5925),
                em = a.n(eu),
                eb = a(65724),
                ep = a(19996),
                ev = a(23248),
                eh = a(97882),
                ex = a(18593),
                e_ = a(7123),
                eA = a(8523),
                ej = a(50493),
                ey = a(88894),
                eg = a(19548),
                eC = a(29008),
                ek = a(5407),
                ef = a(64284),
                eT = a(84384),
                eP = a(9618),
                eN = a(4795),
                eL = a(53643),
                eI = a(39079),
                eS = a(16704),
                eE = a(72858),
                eO = a.n(eE);
            let eB = (e) => {
                let { className: t, albumType: a } = e,
                    {
                        settings: { isMobile: l },
                        paywall: o,
                    } = (0, j.g)(),
                    { formatMessage: n } = (0, ea.A)(),
                    r = (0, s.useCallback)(
                        (e) => {
                            (o.openModal(), e.stopPropagation());
                        },
                        [o],
                    ),
                    d = (0, s.useMemo)(() => {
                        switch (a) {
                            case W._.SINGLE:
                                return n({ id: 'payment.single-offer-button-title' });
                            case W._.PODCAST:
                                return n({ id: 'payment.podcast-offer-button-title' });
                            case W._.AUDIOBOOK:
                                return n({ id: 'payment.books-offer-button-title' });
                            case W._.FAIRY_TALE:
                                return n({ id: 'payment.fairy-tale-offer-button-title' });
                            default:
                                return n({ id: 'payment.album-offer-button-title' });
                        }
                    }, [a, n]);
                return l
                    ? (0, i.jsxs)(v.$, {
                          onClick: r,
                          className: (0, eb.$)(eO().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          children: [
                              (0, i.jsx)(x.HL, { className: eO().title, weight: 'bold', variant: 'div', size: 'l', children: d }),
                              (0, i.jsx)(x.HL, {
                                  className: eO().subtitle,
                                  weight: 'normal',
                                  variant: 'div',
                                  size: 'xs',
                                  children: (0, i.jsx)(b.A, { id: 'payment.yandex-plus-offer-button' }),
                              }),
                          ],
                      })
                    : (0, i.jsxs)(v.$, {
                          onClick: r,
                          className: (0, eb.$)(eO().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          'data-test-id': c.S7.PLUS_PAYWALL_BUTTON,
                          children: [
                              (0, i.jsx)(x.HL, { className: eO().title, weight: 'bold', variant: 'div', size: 'm', children: d }),
                              (0, i.jsx)(x.HL, {
                                  className: eO().subtitle,
                                  weight: 'normal',
                                  variant: 'div',
                                  size: 'xs',
                                  children: (0, i.jsx)(b.A, { id: 'payment.yandex-plus-offer-button' }),
                              }),
                          ],
                      });
            };
            var ew = a(99409),
                eM = a(91292),
                eR = a(47958),
                eD = a.n(eR);
            let eU = (0, l.PA)((e) => {
                let { button: t } = e,
                    a = { '--action-button-color-background': t.color };
                return (0, i.jsx)(eM.N, {
                    href: t.url,
                    className: eD().root,
                    style: a,
                    'data-test-id': c.e8.pageHeader.ALBUM_ACTION_BUTTON,
                    children: (0, i.jsx)(x.HL, { variant: 'span', size: 's', weight: 'medium', lineClamp: 1, children: t.text }),
                });
            });
            var eH = a(41918),
                ez = a(95756),
                eX = a(92966),
                eV = a(56651),
                eF = a(57934),
                eK = a(87762),
                eY = a(49738),
                eG = a(56862),
                e$ = a(56446),
                eW = a(19038),
                eq = a(22126),
                eZ = a.n(eq);
            let eQ = (0, l.PA)((e) => {
                var t;
                let { album: a, likeButtonAriaLabel: l, withLikeButton: o = !0, donationButton: r, contextMenuChildren: d } = e,
                    {
                        user: m,
                        settings: { isMobile: v },
                        trailer: _,
                        albumCPA: { isPlusCPAEnabled: A, isPlusCPAPlayerBarEnabled: y },
                    } = (0, j.g)(),
                    { shouldShowBuySubscriptionModal: g, showBuySubscriptionModal: C } = (0, eP.q)(),
                    [k, f] = (0, s.useState)(!1),
                    T = (0, eX.K)(a),
                    P = (0, eV.A)(a),
                    { formatNumber: N } = (0, ea.A)(),
                    L = (0, eF.F)(),
                    { utmLink: I } = (0, eT.f)({ contextId: a.id, contextType: ex.K.Album }),
                    S = (0, ek.P)(),
                    { controlSize: E, iconSize: O } = (0, ew.q)(v),
                    { pageAlbumId: B } = (0, eK.T)(),
                    w = A({ pageAlbumId: B, albumId: a.id, isNonMusic: a.isNonMusic }),
                    M = y(a.id, a.isNonMusic),
                    R = !w && !m.isAuthorized,
                    D = (0, p.c)(() => {
                        if (g && !M) return void C();
                        S() || (_.setUtmLink(I), _.openAlbumTrailer(a.id), L(n.DomainObjectType.Album, String(a.id)));
                    }),
                    U = (0, s.useMemo)(() => {
                        var e;
                        return (null == (e = a.trailer) ? void 0 : e.isAvailable) && !v
                            ? (0, i.jsx)(eW.L, {
                                  children: (0, i.jsx)(e$.k, {
                                      size: 's',
                                      radius: 'xxxl',
                                      iconSize: 'xxs',
                                      className: eZ().trailerControl,
                                      disabled: !a.isAvailable,
                                      onClick: D,
                                      children: (0, i.jsx)(b.A, { id: 'entity-names.trailer' }),
                                  }),
                              })
                            : null;
                    }, [null == (t = a.trailer) ? void 0 : t.isAvailable, a.isAvailable, D, v]),
                    H = (0, u.L)(() => {
                        if (!v) return (0, s.isValidElement)(r) ? r : (0, i.jsx)(eG.O, { size: E, iconSize: O, onClick: P, isPinned: a.isPinned });
                    }),
                    z = (0, u.L)(() => {
                        if (a.actualLikesCount && 0 !== a.actualLikesCount && !v)
                            return (0, i.jsx)(x.HL, {
                                variant: 'span',
                                type: 'controls',
                                size: 's',
                                weight: 'medium',
                                children: a.actualLikesCount && N(a.actualLikesCount),
                            });
                    }),
                    X = (0, u.L)(() => {
                        if (o)
                            return (0, i.jsx)(ev.B, {
                                objectType: a.mainObjectType,
                                objectId: String(a.id),
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, i.jsx)(eY.c, {
                                    className: eZ().likeControl,
                                    isLiked: a.isLiked,
                                    onClick: T,
                                    variant: 'default',
                                    size: E,
                                    iconSize: O,
                                    withRipple: !v,
                                    disabled: R,
                                    'aria-label': l,
                                    children: z,
                                }),
                            });
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        U,
                        X,
                        (0, s.isValidElement)(H) && (0, i.jsx)('div', { className: eZ().pinOrDonationControl, children: H }),
                        (0, i.jsx)(ez.x, {
                            album: a,
                            open: k,
                            onOpenChange: f,
                            wrapperClassName: eZ().menuControl,
                            size: E,
                            icon: (0, i.jsx)(h.I, { size: O, variant: 'more' }),
                            variant: eH.z.PAGE,
                            'data-test-id': c.e8.pageHeader.ALBUM_HEADER_CONTEXT_MENU_BUTTON,
                            children: d,
                        }),
                    ],
                });
            });
            var eJ = a(7555),
                e0 = a(13946),
                e1 = a(81877);
            let e8 = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                    t = e.filter((e) => !e.isComposer),
                    a = t.filter((e) => !e.various),
                    i = e.filter((e) => e.isComposer && !e.various),
                    l = [];
                return (a.length > 0 ? (l = a) : t.length > 0 && (l = t), l.concat(i));
            };
            var e5 = a(86854),
                e4 = a.n(e5);
            let e9 = (0, l.PA)((e) => {
                // for PulseSync WebHost: BEGIN refresh header metadata when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerInfoItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);

                // for PulseSync WebHost: END refresh header metadata when native addon slots change
                var t, a, l;
                let { album: o, withArtistLink: n = !0 } = e,
                    {
                        settings: { isMobile: r },
                    } = (0, j.g)(),
                    d = (0, s.useMemo)(() => e8(o.artists), [o.artists]),
                    u = (null == d ? void 0 : d.length) === 1 && !(null == (t = d[0]) ? void 0 : t.decomposed) && !(null == (a = d[0]) ? void 0 : a.various);
                // for PulseSync WebHost: BEGIN render native addon items in album header metadata
                const pulseSyncInjectHeaderAlbumItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerInfoItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload, position }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim(),
                                variant = 'block' === payload?.display ? 'div' : 'span';
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.HL,
                                {
                                    variant,
                                    type: 'text',
                                    size: 'm',
                                    weight: 'medium',
                                    className: (0, pulseSyncHeaderClassNames.$)(e4().year, {
                                        [e4().year_dot]: position > 0,
                                    }),
                                    ...(label
                                        ? {
                                              'aria-label': label,
                                          }
                                        : {}),
                                    'data-pulsesync-addon-header-item': 'meta',
                                    children: [
                                        icon &&
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.I, {
                                                variant: icon,
                                                size: 'xxxs',
                                            }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync WebHost: END render native addon items in album header metadata
                return (0, i.jsx)(ev.B, {
                    objectType: o.mainObjectType,
                    objectId: String(o.id),
                    objectPosX: 1,
                    objectPosY: 1,
                    children: (0, i.jsxs)('div', {
                        className: e4().meta,
                        // for PulseSync WebHost: BEGIN inject native addon items into album header metadata
                        children: pulseSyncInjectHeaderAlbumItems(
                            // for PulseSync WebHost: BEGIN drop empty header metadata items before addon injection
                            [
                                (0, pulseSyncHeaderJsx.jsxs)(pulseSyncHeaderJsx.Fragment, {
                                    children: [
                                        u &&
                                            (0, i.jsx)(eJ.t, {
                                                radius: 'round',
                                                className: e4().artistCover,
                                                children: (0, i.jsx)(e1.B, { src: null == (l = d[0]) ? void 0 : l.coverUri, size: 30, withAvatarReplace: !0 }),
                                            }),
                                        (0, i.jsx)(e0.i, {
                                            artists: d,
                                            lineClamp: r ? 1 : void 0,
                                            className: e4().artists,
                                            spoilerClassName: e4().artistsSpoiler,
                                            visibleArtistsCount: r ? void 0 : 2,
                                            linkClassName: e4().artistLink,
                                            captionClassName: e4().artistLabel,
                                            variant: r ? 'breakAll' : 'breakWord',
                                            withLink: n,
                                        }),
                                    ],
                                }),
                                o.year &&
                                    (0, i.jsx)(x.HL, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: (0, eb.$)(e4().year, { [e4().year_dot]: d.length > 0 }),
                                        'data-test-id': c.e8.pageHeader.ALBUM_RELEASE_DATE,
                                        children: o.year,
                                    }),
                            ].filter(Boolean),
                            // for PulseSync WebHost: END drop empty header metadata items before addon injection
                        ),
                        // for PulseSync WebHost: END inject native addon items into album header metadata
                    }),
                });
            });
            var e2 = a(61097),
                e7 = a(60902),
                e3 = a(14533),
                e6 = a.n(e3),
                te = a(91147),
                tt = a.n(te);
            let ta = (0, l.PA)((e) => {
                    let { album: t, donationButton: a, contextMenuChildren: l, className: o, 'aria-labelledby': r, forwardRef: d, onVersionClick: c } = e,
                        { formatMessage: m } = (0, ea.A)(),
                        { shouldShowBuySubscriptionModal: v, showBuySubscriptionModal: x } = (0, eP.q)();
                    (0, eg.W)();
                    let { from: _, utmLink: A } = (0, eT.f)({ pageId: L.b.ALBUM, blockId: ef.U.ALBUM, contextType: ex.K.Album, contextId: t.id }),
                        y = (0, ek.P)(),
                        {
                            user: g,
                            settings: { isMobile: C },
                            sonataState: k,
                            track: { isTrackPage: f },
                            modals: { imageSliderModal: T },
                            albumCPA: { isPlusCPAPlayerBarEnabled: P },
                            paywall: { modal: N },
                        } = (0, j.g)(),
                        { iconSize: I, controlSize: S } = (0, ew.q)(C),
                        E = C && !g.isAuthorized && t.isAvailable,
                        O = C && !g.hasPlus && g.isAuthorized && t.isAvailable,
                        B = E || O,
                        w = (0, eN.N)(),
                        M = !g.hasPlus && t.isAvailableOnlyForPlus,
                        R = !!t.coverUri,
                        D = P(t.id, t.isNonMusic),
                        U = (0, eC.r)(t.type),
                        H = (0, eL.j)(),
                        z = (0, s.useMemo)(() => {
                            if (t.shouldShowBooksBadge) return (0, i.jsx)(h.I, { variant: 'yandexBooks'.concat(H), className: tt().booksLogo });
                        }, [t.shouldShowBooksBadge, H]),
                        { isPlaying: X, togglePlay: V } = (0, eI.D)({
                            playContextParams: {
                                contextData: { type: ex.K.Album, meta: { id: t.id }, from: _, utmLink: A },
                                loadContextMeta: !0,
                                entitiesData: k.unloadedEntitiesDataFromModels,
                            },
                        }),
                        F = (0, p.c)(() => {
                            t.coverUri && T.openImages({ images: [t.coverUri] });
                        }),
                        K = (0, p.c)(() => {
                            if (!y()) {
                                if (v && !D) return void x();
                                if (w && !D) return void N.open();
                                V();
                            }
                        }),
                        Y = (0, s.useMemo)(
                            () =>
                                M
                                    ? (0, i.jsx)(eB, { className: tt().plusPaywallButton, albumType: t.type })
                                    : C
                                      ? (0, i.jsx)(eS.D, {
                                            className: (0, eb.$)(e6().playControl, { [e6().playControl_withLogin]: B }),
                                            buttonVariant: 'default',
                                            iconSize: B ? I : 'xxl',
                                            size: B ? S : void 0,
                                            isPlaying: X,
                                            onClick: K,
                                            variant: B ? 'default' : 'filled',
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                        })
                                      : (0, i.jsx)(eS.D, {
                                            className: e6().playControl,
                                            withRipple: !0,
                                            buttonVariant: 'default',
                                            radius: 'xxxl',
                                            size: 's',
                                            color: 'primary',
                                            iconSize: 'xxs',
                                            isPlaying: X,
                                            onClick: K,
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                            children: (0, i.jsx)(b.A, { id: 'player-actions.listen' }),
                                        }),
                            [M, C, X, K, t.isAvailable, t.type, B, I, S],
                        ),
                        { actionButton: G } = t,
                        $ = (0, u.L)(() =>
                            (0, i.jsxs)('div', {
                                className: (0, eb.$)(e6().controls, {
                                    [e6().controls_withActionButton]: null == G ? void 0 : G.url,
                                    [e6().controls_withPaywallButton]: M,
                                }),
                                children: [
                                    (0, i.jsx)(ev.B, { objectType: n.DomainObjectType.Album, objectId: String(t.id), objectPosX: 1, objectPosY: 1, children: Y }),
                                    (null == G ? void 0 : G.url) && (0, i.jsx)(eU, { button: G }),
                                    (0, i.jsx)(eQ, { donationButton: a, album: t, withLikeButton: !M, contextMenuChildren: l }),
                                ],
                            }),
                        );
                    return (0, i.jsx)(e2.k, {
                        ref: d,
                        headingVariant: f ? 'div' : 'h1',
                        className: o,
                        controls: $,
                        meta: (0, i.jsx)(e9, { album: t }),
                        entityName: U,
                        entityNameIcon: z,
                        title: t.title,
                        cover: (0, i.jsx)(e7.I, {
                            coverVariant: 'square',
                            coverUri: t.coverUri,
                            isAvailable: t.isAvailable,
                            withPlusBadge: t.isAvailableOnlyForPlus,
                            onClick: R ? F : void 0,
                            'aria-label': R ? m({ id: 'slider.view-cover' }) : void 0,
                        }),
                        'aria-labelledby': r,
                        version: t.version,
                        onVersionClick: c,
                        showMobileLoginButton: E,
                        showMobileSubscriptionButton: O,
                    });
                }),
                ti = (0, s.forwardRef)((e, t) => (0, i.jsx)(ta, { forwardRef: t, ...e }));
            var tl = a(74929),
                ts = a(41578),
                to = a(14347),
                tn = a(20012),
                tr = a(6668),
                td = a(97956),
                tc = a(86790),
                tu = a(60266),
                tm = a(54667),
                tb = a(74773);
            let tp = (e) => {
                let { album: t } = e;
                return (0, s.useCallback)(
                    (e) => {
                        let a = [];
                        for (let i = e.startIndex; i <= e.endIndex; i++) {
                            let e = t.items[i];
                            (null == e ? void 0 : e.type) === tm.S.TRACK && (null == e ? void 0 : e.loadingState) === tb.G.IDLE && a.push(e.id);
                        }
                        a.length && t.getTracks({ trackIds: a });
                    },
                    [t],
                );
            };
            var tv = a(98644),
                th = a(64310),
                tx = a(93015),
                t_ = (function (e) {
                    return ((e.TRACK = 'TRACK'), (e.TEXT = 'TEXT'), e);
                })({}),
                tA = a(58933),
                tj = a.n(tA);
            let ty = (e) => {
                let { shimmerVariant: t, trackVariant: a = tv.X.ALBUM } = e;
                switch (t) {
                    case t_.TRACK:
                        return (0, i.jsx)(tx.D, { isActive: !0, className: (0, eb.$)({ [tj().root]: a === tv.X.ALBUM }), variant: a });
                    case t_.TEXT:
                        return (0, i.jsx)(th.n, { className: tj().root });
                }
            };
            var tg = a(83357),
                tC = a.n(tg);
            let tk = (e) => {
                    let { text: t } = e;
                    return (0, i.jsx)('div', {
                        className: tC().root,
                        children: (0, i.jsx)(x.DZ, { variant: 'h2', className: em().text, 'data-test-id': c.e8.album.ALBUM_VOLUME_TITLE, children: t }),
                    });
                },
                tf = (e) => !!e && 'object' == typeof e && (('type' in e && e.type === tn.r.TEXT) || ('id' in e && 'positionInContext' in e)),
                tT = (e) => {
                    let { element: t, isNonMusic: a, album: l } = e,
                        { formatMessage: s } = (0, ea.A)();
                    return (e) => {
                        var o;
                        let n = null == l || null == (o = l.items) ? void 0 : o[e],
                            r = ((e, t, a) => {
                                let { hasAlbum: i, isAlbumRejected: l, isNonMusic: s } = e;
                                return a && i && !l
                                    ? a.type === tn.r.TEXT
                                        ? a.data || a.loadingState === tb.G.REJECT
                                            ? s
                                                ? { kind: 'season', number: a.data, text: t({ id: 'entity-names.season-number' }, { number: a.data }) }
                                                : { kind: 'disk', number: a.data, text: t({ id: 'entity-names.disk-number' }, { number: a.data }) }
                                            : null
                                        : a.data
                                          ? { kind: 'track', track: a.data, withLightning: a.isBest && !a.data.isRemoved }
                                          : null
                                    : null;
                            })({ hasAlbum: !!l.meta, isAlbumRejected: l.isRejected, isNonMusic: !!a }, s, tf(n) ? n : void 0);
                        if (n && (null == r ? void 0 : r.kind) === 'track') return t(n, e, r.withLightning);
                        if ((null == r ? void 0 : r.kind) === 'season' || (null == r ? void 0 : r.kind) === 'disk') return (0, i.jsx)(tk, { text: r.text });
                        if (!n || !l.meta || l.isRejected || !tf(n)) return (0, i.jsx)(ty, { shimmerVariant: t_.TRACK, trackVariant: tv.X.ALBUM });
                        if (!n.data && !n.isRejected)
                            switch (n.type) {
                                case tn.r.TEXT:
                                    return (0, i.jsx)(ty, { shimmerVariant: t_.TEXT });
                                case tm.S.TRACK:
                                    return (0, i.jsx)(ty, { shimmerVariant: t_.TRACK, trackVariant: tv.X.ALBUM });
                                default:
                                    if (a) return (0, i.jsx)(ty, { shimmerVariant: t_.TRACK, trackVariant: tv.X.PLAYLIST });
                            }
                    };
                };
            var tP = a(67618),
                tN = a(45149),
                tL = a(71227);
            let tI = (0, l.PA)((e) => {
                let { url: t } = e,
                    a = (0, tP.S)(),
                    l = (0, tN.D)(),
                    s = (0, A.Z)(t),
                    o = (0, p.c)((e) => {
                        (a({ to: n.AppScreen.Link, deepLink: t }), s(e));
                    });
                return (0, i.jsx)(tL.v, { onClick: o, ref: l });
            });
            var tS = a(77783),
                tE = a(52632),
                tO = a(72503),
                tB = a(91959);
            let tw = (0, l.PA)((e) => {
                    let { donation: t } = e,
                        a = (0, tP.S)(),
                        l = (0, ts.Q)()(t.url),
                        s = (0, tN.D)(),
                        o = (0, A.Z)(l),
                        r = (0, A.Z)(t.artist.url),
                        d = (0, p.c)((e) => {
                            (a({ to: n.AppScreen.ArtistScreen }), r(e));
                        }),
                        c = (0, p.c)(() => {
                            (a({ to: n.AppScreen.Link, deepLink: l }), o());
                        }),
                        u = (0, tB.S)({ artist: t.artist, callback: d });
                    return (0, i.jsx)(tO.X, { ref: s, artist: t.artist, goal: t.goal, onNavigateToArtist: u, onNavigateToDonation: c });
                }),
                tM = (0, l.PA)((e) => {
                    var t, a;
                    let { className: l, headerClassName: o, containerClassName: r, headingVariant: d } = e,
                        { formatMessage: c } = (0, ea.A)(),
                        { album: u } = (0, j.g)(),
                        m = (0, s.useMemo)(() => {
                            var e, t;
                            return (null == (e = u.donations) ? void 0 : e.isLoading) || !(null == (t = u.donations) ? void 0 : t.items)
                                ? (0, tE.k)(!0)
                                : u.donations.items.map((e, t) =>
                                      (0, i.jsx)(
                                          ev.B,
                                          {
                                              objectType: n.DomainObjectType.Donation,
                                              objectId: e.artist.id,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              children: (0, i.jsx)(tw, { donation: e }, e.artist.id),
                                          },
                                          e.artist.id,
                                      ),
                                  );
                        }, [null == (t = u.donations) ? void 0 : t.isLoading, null == (a = u.donations) ? void 0 : a.items]);
                    return (0, i.jsx)(tS.x, {
                        className: l,
                        headerClassName: o,
                        containerClassName: r,
                        title: c({ id: 'donation.support-text' }),
                        headingVariant: d,
                        children: m,
                    });
                });
            var tR = a(19934),
                tD = a(25506),
                tU = a.n(tD),
                tH = a(94854),
                tz = a(90688),
                tX = a(72074),
                tV = a.n(tX);
            let tF = (0, l.PA)((e) => {
                    let { donation: t } = e,
                        a = (0, ts.Q)()(t.url),
                        l = (0, A.Z)(a),
                        s = (0, tH.D)(),
                        o = (0, tN.D)(),
                        r = (0, p.c)(() => {
                            (s({ actionType: n.UserInteractionType.Tap, userInteractionType: n.UserInteractionType.Tap }), l());
                        });
                    return (0, i.jsxs)(
                        tR.Dr,
                        {
                            ref: o,
                            className: tV().root,
                            isBlock: !0,
                            onClick: r,
                            children: [
                                (0, i.jsx)(eJ.t, {
                                    radius: 'round',
                                    className: tV().cover,
                                    children: (0, i.jsx)(tz._V, { withAvatarReplace: !0, src: t.artist.coverUri, size: 100, fit: 'contain', className: tV().image }),
                                }),
                                (0, i.jsx)(x.HL, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.artist.name }),
                            ],
                        },
                        a,
                    );
                }),
                tK = (0, l.PA)((e) => {
                    let { donations: t } = e;
                    return (
                        (0, r.u)(),
                        null == t
                            ? void 0
                            : t.map((e, t) =>
                                  (0, i.jsx)(
                                      ev.B,
                                      {
                                          objectType: n.DomainObjectType.Donation,
                                          objectId: e.artist.id,
                                          objectPosX: 1,
                                          objectPosY: t + 1,
                                          children: (0, i.jsx)(tF, { donation: e }),
                                      },
                                      e.artist.id,
                                  ),
                              )
                    );
                }),
                tY = (0, l.PA)(() => {
                    let {
                            settings: { isMobile: e },
                            album: { donations: t, meta: a },
                        } = (0, j.g)(),
                        { formatMessage: l } = (0, ea.A)(),
                        [o, r] = (0, s.useState)(!1),
                        c = null == a ? void 0 : a.id;
                    return (0, i.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !1,
                        pageId: n.AppScreen.AlbumScreen,
                        pageStyle: n.PageStyles.ContextMenu,
                        pagePlacement: n.PagePlacements.Hover,
                        mainObjectType: n.DomainObjectType.Album,
                        mainObjectId: null == c ? void 0 : c.toString(),
                        children: (0, i.jsx)(tR.W1, {
                            ariaLabel: l({ id: 'donation.button-text' }),
                            size: 's',
                            variant: 'default',
                            radius: 'round',
                            color: 'secondary',
                            icon: (0, i.jsx)(h.I, { size: 'xxs', variant: 'ruble' }),
                            onOpenChange: r,
                            open: o,
                            isMobile: e,
                            placement: 'bottom',
                            offsetOptions: 8,
                            listClassName: tU().popover,
                            children: (0, i.jsx)(tK, { donations: null == t ? void 0 : t.items }),
                        }),
                    });
                });
            var tG = a(50408),
                t$ = a(10270);
            let tW = (0, l.PA)((e) => {
                    let { item: t, itemContentCallback: a, resizeObserver: l, scrollMargin: o } = e,
                        [n, r] = (0, tG.d)();
                    (0, s.useEffect)(
                        () => (
                            n && l && l.observe(n),
                            () => {
                                n && l && l.unobserve(n);
                            }
                        ),
                        [n, l],
                    );
                    let d = { transform: 'translate3d(0, '.concat(t.start - o, 'px, 0)') };
                    return (0, i.jsx)('div', { 'data-index': t.index, className: em().virtualItem, ref: r, style: d, children: a(t.index) }, t.key);
                }),
                tq = (0, l.PA)((e) => {
                    let { count: t, getDataByRange: a, itemContentCallback: l, role: o = 'region', ariaLabel: n } = e;
                    (0, eg.W)();
                    let [r, d] = (0, tG.d)(),
                        { virtualizer: u, resizeObserver: m } = (0, t$.r)({ count: t, getEstimateSize: () => 56, containerRef: r, useVirtualizerMeasurement: !1 });
                    (0, s.useEffect)(() => {
                        !u.isScrolling && u.range && a(u.range);
                    }, [a, u.isScrolling, u.range]);
                    let b = u.getTotalSize(),
                        p = u.getVirtualItems();
                    return (0, i.jsx)('div', {
                        className: em().virtualScroll,
                        style: { height: ''.concat(b, 'px') },
                        ref: d,
                        role: o,
                        'aria-label': n,
                        'data-test-id': c.S7.TRACK_LIST,
                        children: p.map((e) => (0, i.jsx)(tW, { item: e, itemContentCallback: l, resizeObserver: m, scrollMargin: u.options.scrollMargin }, e.key)),
                    });
                }),
                tZ = (e, t) => ({
                    title: e.isPublisher ? t({ id: 'page.album-publisher-title' }, { count: e.count }) : t({ id: 'page.album-label-title' }, { count: e.count }),
                    items: e.items,
                    count: e.count,
                });
            var tQ = a(77560);
            let tJ = (e) => {
                    let { url: t, name: a } = e,
                        l = (0, tP.S)(),
                        s = (0, tN.D)(),
                        o = (0, p.c)(() => {
                            l({ to: n.AppScreen.LabelScreen, deepLink: t });
                        });
                    return (0, i.jsx)('span', {
                        ref: s,
                        className: em().labelLinkContainer,
                        children: (0, i.jsx)(eM.N, {
                            role: 'link',
                            'aria-label': a,
                            href: t,
                            className: (0, eb.$)(em().labelLink, em().important),
                            onClick: o,
                            'data-test-id': c.Xk.album.ALBUM_LABEL_LINK,
                            children: (0, i.jsx)(x.HL, { variant: 'span', children: a }),
                        }),
                    });
                },
                t0 = (0, l.PA)((e) => {
                    var t;
                    let { album: a, size: l, weight: s, className: o } = e,
                        { formatMessage: r } = (0, ea.A)();
                    (0, eg.W)();
                    let { items: d, title: c } = tZ((0, tQ.p)({ labels: a.labels, type: null == (t = a.meta) ? void 0 : t.type }), r);
                    return (0, i.jsxs)('div', {
                        className: (0, eb.$)(em().label, o),
                        children: [
                            (0, i.jsx)(x.HL, { variant: 'span', size: l, weight: s, children: c }),
                            '\xa0',
                            (0, i.jsx)(x.HL, {
                                variant: 'span',
                                size: l,
                                weight: s,
                                lineClamp: 1,
                                children:
                                    null == d
                                        ? void 0
                                        : d.map((e, t) => {
                                              let { id: a, name: l, link: s } = e;
                                              return (0, i.jsx)(
                                                  ev.B,
                                                  {
                                                      objectType: n.DomainObjectType.Link,
                                                      objectId: s.href,
                                                      objectPosX: t + 1,
                                                      objectPosY: 1,
                                                      children: (0, i.jsx)(tJ, { url: s.href, name: l }),
                                                  },
                                                  a,
                                              );
                                          }),
                            }),
                        ],
                    });
                });
            var t1 = a(40700),
                t8 = a(98158),
                t5 = a(79546),
                t4 = a(9630),
                t9 = a(93039),
                t2 = a(15077);
            let t7 = (0, l.PA)((e) => {
                var t;
                let { albumId: a, albumTitle: l, albumCoverUri: o } = e,
                    {
                        user: n,
                        album: r,
                        sonataState: { entityMeta: d },
                    } = (0, j.g)(),
                    u = (0, t4.e)(),
                    m = (0, t1.S)(null == u ? void 0 : u.state.currentContext.value),
                    v = ((e) =>
                        (0, p.c)((t) =>
                            t.data ? (!t.data.isRemoved && t.data.isAvailable ? t.data.entityId : void 0) : 'number' == typeof e ? ''.concat(t.id, ':').concat(e) : void 0,
                        ))(null == (t = r.meta) ? void 0 : t.id),
                    x = (0, s.useMemo)(() => (0, t9.t)({ contextType: ex.K.Album, contextId: String(a) }), [a]),
                    _ = (0, t8.m)(r.tracks, t5.N.NEXT, x, { entityVariant: t2.c.ALBUM, entityTitle: l, coverUri: o }, v),
                    A = (0, t8.m)(r.tracks, t5.N.LAST, x, { entityVariant: t2.c.ALBUM, entityTitle: l, coverUri: o }, v);
                return d && !m
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(tR.Dr, {
                                  onClick: _,
                                  icon: (0, i.jsx)(h.I, { variant: 'playNext', size: 'xxs' }),
                                  disabled: !n.isAuthorized,
                                  'data-test-id': c.Kq.album.ALBUM_CONTEXT_MENU_PLAY_NEXT_BUTTON,
                                  children: (0, i.jsx)(b.A, { id: 'play-queue.play-next' }),
                              }),
                              (0, i.jsx)(tR.Dr, {
                                  onClick: A,
                                  icon: (0, i.jsx)(h.I, { variant: 'playLast', size: 'xxs' }),
                                  disabled: !n.isAuthorized,
                                  'data-test-id': c.Kq.album.ALBUM_CONTEXT_MENU_PLAY_LAST_BUTTON,
                                  children: (0, i.jsx)(b.A, { id: 'play-queue.play-last' }),
                              }),
                          ],
                      })
                    : null;
            });
            var t3 = a(69750),
                t6 = a.n(t3);
            let ae = (0, l.PA)(() => {
                var e, t, a, l, o, r;
                let d = (0, s.useRef)(null),
                    m = (0, s.useRef)(0),
                    b = (0, tr.w)(),
                    { notify: p } = (0, el.l)(),
                    v = (0, ts.Q)(),
                    {
                        album: h,
                        albumCPA: x,
                        experiments: _,
                        sonataState: A,
                        settings: { isMobile: y },
                        track: { isTrackPage: g },
                    } = (0, j.g)(),
                    { from: C, utmLink: k } = (0, eT.f)({ pageId: L.b.ALBUM, blockId: ef.U.ALBUM, contextType: ex.K.Album, contextId: h.id }),
                    { formatMessage: f } = (0, ea.A)(),
                    [T, P] = (0, s.useState)(!1),
                    N = tp({ album: h }),
                    I = g ? 'div' : 'h2',
                    S = h.items.length || 10,
                    { isCPAEnabled: E } = (0, O.I)(),
                    B = !E || (E && !x.cpa),
                    w = _.checkExperiment(td.z.WebNextAlbumDonationButton, 'on') && h.hasDonations,
                    M = w && y,
                    { showBuySubscriptionModal: R } = (0, eP.q)(),
                    D = x.isPlusCPAPlayerBarEnabled(h.id, null == (e = h.meta) ? void 0 : e.isNonMusic) && y;
                ((0, s.useEffect)(
                    () => () => {
                        m.current = 0;
                    },
                    [h],
                ),
                    (0, s.useEffect)(() => {
                        D && A.status === e_.MT.ENDED && R();
                    }, [A.status, R, D]),
                    (0, s.useEffect)(() => {
                        var e, t;
                        if ((null == (e = h.otherArtistAlbums) ? void 0 : e.isRejected) || (null == (t = h.latestGenreAlbums) ? void 0 : t.isRejected)) {
                            if (!m || m.current > 0) return;
                            (p((0, i.jsx)(es.h, { error: f({ id: 'album-errors.error-during-loading-similar-albums' }) }), { containerId: ei.u.ERROR }), m.current++);
                        }
                    }, [null == (t = h.latestGenreAlbums) ? void 0 : t.isRejected, null == (a = h.otherArtistAlbums) ? void 0 : a.isRejected, f, p]),
                    (0, s.useEffect)(() => {
                        h.isResolved && h.hasOtherAlbumVersions && P(!0);
                    }, [h.hasOtherAlbumVersions, h.isResolved]));
                let U = (0, s.useCallback)(() => {
                        let e = d.current;
                        null == e || e.scrollIntoView({ behavior: 'smooth' });
                    }, []),
                    H = (0, u.L)(() => {
                        var e, t, a;
                        if (!w || !(null == (e = h.donations) ? void 0 : e.items)) return;
                        if (Number(null == (a = h.meta) || null == (t = a.artists) ? void 0 : t.length) > 1)
                            return (0, i.jsx)(ep.F, {
                                blockType: n.EntityTypes.Donations,
                                blockId: ef.U.DONATY,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: h.donations.items.length,
                                children: (0, i.jsx)(tY, {}),
                            });
                        let [l] = h.donations.items;
                        if (l)
                            return (0, i.jsx)(ep.F, {
                                blockType: n.EntityTypes.Donations,
                                blockId: ef.U.DONATY,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, i.jsx)(ev.B, {
                                    objectType: n.DomainObjectType.Donation,
                                    objectId: l.artist.id,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(tI, { url: v(l.url) }),
                                }),
                            });
                    }),
                    z = (0, s.useMemo)(
                        () =>
                            h.isLoading || !h.meta || h.isRejected
                                ? (0, i.jsx)(ey.c, { className: em().header, isActive: !0 })
                                : (0, i.jsx)(ti, {
                                      album: h.meta,
                                      donationButton: H,
                                      className: em().header,
                                      onVersionClick: T ? U : void 0,
                                      contextMenuChildren: (0, i.jsx)(t7, { albumId: h.meta.id, albumTitle: h.meta.title, albumCoverUri: h.meta.coverUri }),
                                  }),
                        [h.isLoading, h.meta, h.isRejected, H, T, U],
                    ),
                    X = tT({
                        element: (e, t, a) => {
                            var l;
                            if (e.data && e.type !== tn.r.TEXT)
                                return (0, i.jsx)(ev.B, {
                                    objectType: n.DomainObjectType.Track,
                                    objectId: String(e.data.id),
                                    objectPosX: 1,
                                    objectPosY: t + 1,
                                    children: (0, i.jsx)(to.F, {
                                        withLightning: a,
                                        track: e.data,
                                        position: e.position,
                                        albumArtists: null == h || null == (l = h.meta) ? void 0 : l.artists,
                                        playContextParams: b(t, {
                                            contextData: { type: ex.K.Album, meta: h.contextMeta, from: C, utmLink: k },
                                            queueParams: { index: e.positionInContext, entityId: e.data.id },
                                            loadContextMeta: !0,
                                            entitiesData: A.unloadedEntitiesDataFromModels,
                                        }),
                                    }),
                                });
                        },
                        album: h,
                    }),
                    V = (0, u.L)(() => {
                        var e, t, a, l, s, o, r, u, m, b, p, v;
                        let x = [],
                            _ = 4;
                        return (
                            M &&
                                (null == (e = h.donations) ? void 0 : e.items) &&
                                (x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockType: n.EntityTypes.Donations,
                                            blockId: ef.U.DONATY,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: h.donations.items.length,
                                            children: (0, i.jsx)(tM, {
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                            }),
                                        },
                                        n.EntityTypes.Donations,
                                    ),
                                ),
                                _++),
                            h.hasSimilarEntities &&
                                (x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockType: n.EntityTypes.SimilarEntities,
                                            blockId: n.EntityTypes.SimilarEntities,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (l = null == (a = h.similarEntities.data) ? void 0 : a.items.length) ? l : 0,
                                            children: (0, i.jsx)(ej.Q, {
                                                ...h.similarEntities,
                                                meta: { title: f({ id: 'page.similar-entities-block-title' }) },
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                setHasSentAnalyticsOnLoaded: h.similarEntities.setHasSentAnalyticsOnLoaded,
                                            }),
                                        },
                                        n.EntityTypes.SimilarEntities,
                                    ),
                                ),
                                _++),
                            h.hasOtherAlbumVersions &&
                                (null == (t = h.otherAlbumVersions) ? void 0 : t.length) &&
                                (x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockType: n.EntityTypes.OtherAlbumVersions,
                                            blockId: n.EntityTypes.OtherAlbumVersions,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (o = null == (s = h.otherAlbumVersions) ? void 0 : s.length) ? o : 0,
                                            children: (0, i.jsx)(tl.p, {
                                                isShimmerVisible: h.isLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: f({ id: 'entity-names.other-album-versions' }),
                                                albums: h.otherAlbumVersions,
                                                headingRef: d,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.OTHER_VERSIONS_CAROUSEL,
                                            }),
                                        },
                                        n.EntityTypes.OtherAlbumVersions,
                                    ),
                                ),
                                _++),
                            h.hasLatestGenreAlbums &&
                                B &&
                                (x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockType: n.EntityTypes.GenreAlbums,
                                            blockId: n.EntityTypes.GenreAlbums,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (m = null == (r = h.latestGenreAlbums) ? void 0 : r.items.length) ? m : 0,
                                            children: (0, i.jsx)(tl.p, {
                                                isShimmerVisible: h.isLatestGenreAlbumsLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: f({ id: 'entity-names.new-albums-in-genre' }),
                                                albums: null == (u = h.latestGenreAlbums) ? void 0 : u.items,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.GENRE_ALBUMS_CAROUSEL,
                                            }),
                                        },
                                        n.EntityTypes.GenreAlbums,
                                    ),
                                ),
                                _++),
                            h.hasOtherArtistAlbums &&
                                (x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockType: n.EntityTypes.OtherAlbums,
                                            blockId: n.EntityTypes.OtherAlbums,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: null != (v = null == (b = h.otherArtistAlbums) ? void 0 : b.items.length) ? v : 0,
                                            children: (0, i.jsx)(tl.p, {
                                                isShimmerVisible: h.isOtherArtistAlbumsLoading,
                                                isShimmerActive: !0,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                                title: f({ id: 'entity-names.other-albums-of-artist' }),
                                                albums: null == (p = h.otherArtistAlbums) ? void 0 : p.items,
                                                headingVariant: I,
                                                shouldSendAnalyticsOnLoaded: !0,
                                                'data-test-id': c.Xk.album.OTHER_ARTIST_ALBUMS_CAROUSEL,
                                            }),
                                        },
                                        n.EntityTypes.OtherAlbums,
                                    ),
                                ),
                                _++),
                            h.isArtistRecommendationsPromoAllowed &&
                                h.artistRecommendationsPromo &&
                                x.push(
                                    (0, i.jsx)(
                                        ep.F,
                                        {
                                            blockId: h.artistRecommendationsPromo.id,
                                            blockType: h.artistRecommendationsPromo.type,
                                            blockPosX: 1,
                                            blockPosY: _,
                                            objectsCount: h.artistRecommendationsPromo.objectsCount,
                                            children: (0, i.jsx)(eA.x, {
                                                block: h.artistRecommendationsPromo,
                                                title: f({ id: 'page.artist-recommendations-promo-more-music-title' }),
                                                impId: h.artistRecommendationsPromoImpId,
                                                getArtistRecommendationsPromo: h.getArtistRecommendationsPromo,
                                                headingVariant: I,
                                                className: t6().carouselContainer,
                                                headerClassName: (0, eb.$)(t6().carouselBlock, t6().carouselBlockHeader),
                                                containerClassName: t6().carouselBlock,
                                            }),
                                        },
                                        h.artistRecommendationsPromo.id,
                                    ),
                                ),
                            x
                        );
                    });
                return (
                    h.id && h.isResolved && h.similarEntities.isNeededToLoad && h.isSimilarEntitiesEnabled && (0, s.use)(h.getSimilarEntities({ albumId: h.id })),
                    (0, i.jsxs)(eh.h, {
                        tabId: '',
                        tabPos: 0,
                        isTabSelectedByDefault: !1,
                        children: [
                            (0, i.jsx)(ep.F, {
                                blockType: n.EntityTypes.Header,
                                blockId: n.EntityTypes.Header,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: z,
                            }),
                            (0, i.jsx)(ep.F, {
                                blockType: n.EntityTypes.Tracks,
                                blockId: n.EntityTypes.Tracks,
                                blockPosX: 1,
                                blockPosY: 2,
                                objectsCount: S,
                                children: (0, i.jsx)(tq, {
                                    count: S,
                                    itemContentCallback: X,
                                    getDataByRange: N,
                                    ariaLabel: f({ id: 'entity-names.albums-tracks-list' }, { albumName: (null == (l = h.meta) ? void 0 : l.title) || '' }),
                                }),
                            }),
                            h.hasLabel &&
                                (0, i.jsx)(ep.F, {
                                    blockType: n.EntityTypes.Labels,
                                    blockId: n.EntityTypes.Labels,
                                    blockPosX: 1,
                                    blockPosY: 3,
                                    objectsCount: null != (r = null == (o = h.labels) ? void 0 : o.length) ? r : 0,
                                    children: (0, i.jsx)(t0, { album: h, size: 's', weight: 'normal', className: t6().label }),
                                }),
                            (0, i.jsxs)('div', {
                                className: em().footerContainer,
                                children: [
                                    (0, i.jsxs)('div', { className: t6().carouselBlocks, children: [V, ' '] }),
                                    (0, i.jsx)(tu.A, { children: (0, i.jsx)(tc.w, { className: em().footer }) }),
                                ],
                            }),
                        ],
                    })
                );
            });
            var at = a(98225),
                aa = a(27395),
                ai = a(62837),
                al = a(81828),
                as = a(70025);
            let ao = (e) => {
                var t;
                let a = null != (t = aa.nd.find((t) => t === e)) ? t : as.O.ABOUT;
                return { tab: a, index: aa.nd.indexOf(a) };
            };
            var an = a(44440),
                ar = a(14912),
                ad = a(38628),
                ac = a.n(ad);
            let au = (e) => {
                    let { title: t, description: a } = e;
                    return (0, i.jsxs)('div', {
                        className: ac().infoBlock,
                        children: [
                            (0, i.jsx)(x.HL, { variant: 'span', type: 'entity', size: 'm', className: ac().infoTitle, children: t }),
                            (0, i.jsx)(x.HL, { variant: 'span', type: 'entity', size: 'm', children: a }),
                        ],
                    });
                },
                am = (e) => {
                    let { album: t, content: a } = e;
                    if (!a) return null;
                    switch (a.kind) {
                        case 'labels':
                            return (0, i.jsx)(t0, { album: t, size: 'm', weight: 'medium', className: ac().label });
                        case 'text':
                            return (0, i.jsx)(au, { title: a.title, description: a.names });
                    }
                },
                ab = (e) => {
                    let { album: t, about: a, tabValue: l, tabElementId: s } = e,
                        { index: o } = ao(as.O.ABOUT);
                    return (0, i.jsx)(at.Kp, {
                        name: o,
                        value: l,
                        elementId: s,
                        children: (0, i.jsxs)('div', {
                            className: ac().contentAbout,
                            children: [
                                null !== a.description &&
                                    (0, i.jsx)(x.HL, {
                                        variant: 'div',
                                        type: 'entity',
                                        size: 'm',
                                        className: em().text,
                                        children: (0, i.jsx)('span', { dangerouslySetInnerHTML: { __html: a.description } }),
                                    }),
                                a.hasInfo &&
                                    (0, i.jsxs)('div', {
                                        className: em().text,
                                        children: [
                                            a.readers && (0, i.jsx)(au, { title: a.readersTitle, description: a.readers }),
                                            a.withDuration && (0, i.jsx)(au, { title: a.durationTitle, description: a.durationText }),
                                            (0, i.jsx)(am, { album: t, content: a.publisher }),
                                            a.isExplicit && (0, i.jsx)(au, { title: a.ageLimitTitle, description: a.ageLimit }),
                                        ],
                                    }),
                            ],
                        }),
                    });
                };
            var ap = a(76843),
                av = a(18486),
                ah = a(72086),
                ax = a.n(ah);
            let a_ = (0, l.PA)((e) => {
                let { className: t, headingVariant: a = 'h2', title: l, ariaLabel: o } = e;
                (0, eg.W)();
                let { album: r, sonataState: d } = (0, j.g)(),
                    { from: c, utmLink: u } = (0, eT.f)({ pageId: L.b.PODCAST, blockId: ef.U.PODCAST, contextId: r.id, contextType: ex.K.Album }),
                    m = (0, s.useMemo)(
                        () =>
                            r.lastEpisodes.map((e, t) => {
                                let a = ((e, t) => (t && e.data ? e.data : null))(e, r.isResolved);
                                return a
                                    ? (0, i.jsx)(
                                          ev.B,
                                          {
                                              objectType: n.DomainObjectType.PodcastEpisode,
                                              objectId: String(a.id),
                                              objectPosX: 1,
                                              objectPosY: t + 1,
                                              children: (0, i.jsx)(ap.K, {
                                                  track: a,
                                                  playContextParams: {
                                                      contextData: { type: ex.K.Album, meta: r.contextMeta, from: c, utmLink: u },
                                                      queueParams: { index: e.positionInContext, entityId: a.id },
                                                      loadContextMeta: !0,
                                                      entitiesData: d.unloadedEntitiesDataFromModels,
                                                  },
                                              }),
                                          },
                                          a.id,
                                      )
                                    : (0, i.jsx)(tx.D, { isActive: !0, className: ax().shimmerItem, variant: tv.X.ALBUM }, t);
                            }),
                        [r.lastEpisodes, r.isResolved, r.contextMeta, c, u, d.unloadedEntitiesDataFromModels],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, eb.$)(t, ax().root),
                    children: [
                        (0, i.jsx)(av.T, { headingVariant: a, className: ax().blockHeader, title: l }),
                        (0, i.jsx)('div', { role: 'list', 'aria-label': o, tabIndex: 0, children: m }),
                    ],
                });
            });
            var aA = a(10079),
                aj = a(47934),
                ay = a(85178),
                ag = a.n(ay);
            let aC = {
                    'authors-books': c.e8.album.AUTHORS_BOOKS,
                    'category-albums': c.e8.album.CATEGORY_ALBUMS,
                    'labels-albums': c.e8.album.LABELS_ALBUMS,
                    'similar-albums': c.e8.album.SIMILAR_ALBUMS,
                },
                ak = (0, l.PA)((e) => {
                    var t, a;
                    let { isShimmerVisible: l, isShimmerActive: s, className: o, headingVariant: r = 'h2' } = e,
                        { album: d } = (0, j.g)();
                    return (
                        (0, eg.W)(),
                        (0, i.jsx)('div', {
                            className: (0, eb.$)(o, ag().root),
                            children:
                                null == (a = d.relatedContent) || null == (t = a.items)
                                    ? void 0
                                    : t.map((e, t) => {
                                          let a = aC[e.type] || '';
                                          return (0, i.jsx)(
                                              aj.O,
                                              {
                                                  headingVariant: r,
                                                  title: e.title,
                                                  isShimmerVisible: l,
                                                  isShimmerActive: s,
                                                  className: (0, eb.$)(ag().root, o),
                                                  containerClassName: ag().carousel,
                                                  headerClassName: ag().header,
                                                  'data-test-id': a,
                                                  children: e.albums.map((e, t) =>
                                                      (0, i.jsx)(
                                                          ev.B,
                                                          {
                                                              objectType: n.DomainObjectType.Podcast,
                                                              objectId: String(e.id),
                                                              objectPosX: t + 1,
                                                              objectPosY: 1,
                                                              children: (0, i.jsx)(aA.a, { album: e, contentLinesCount: 3, withLikesCount: !0, withAddition: !1 }),
                                                          },
                                                          e.id,
                                                      ),
                                                  ),
                                              },
                                              ''.concat(e.type).concat(t),
                                          );
                                      }),
                        })
                    );
                }),
                af = (0, l.PA)((e) => {
                    var t, a, l;
                    let { content: s } = e,
                        { album: o } = (0, j.g)(),
                        r = s.isAbout && o.relatedContent && o.relatedContent.items && o.relatedContent.items.length > 0;
                    return (0, i.jsxs)('div', {
                        className: em().footerContainer,
                        children: [
                            s.withLastEpisodes &&
                                (0, i.jsx)(ep.F, {
                                    blockType: n.EntityTypes.LatestEpisodes,
                                    blockId: n.EntityTypes.LatestEpisodes,
                                    blockPosX: 1,
                                    blockPosY: 2,
                                    objectsCount: o.lastEpisodes.length,
                                    children: (0, i.jsx)(a_, { className: ac().lastEpisodes, title: s.lastEpisodesTitle, ariaLabel: s.lastEpisodesListLabel }),
                                }),
                            r &&
                                (0, i.jsx)(ep.F, {
                                    blockType: n.EntityTypes.Podcasts,
                                    blockId: n.EntityTypes.Podcasts,
                                    blockPosX: 1,
                                    blockPosY: 3,
                                    objectsCount: null != (l = null == (a = o.relatedContent) || null == (t = a.items) ? void 0 : t.length) ? l : 0,
                                    children: (0, i.jsx)(ak, { isShimmerVisible: o.isRelatedContentLoading, isShimmerActive: !0 }),
                                }),
                            (0, i.jsx)(tu.A, { children: (0, i.jsx)(tc.w, { className: em().footer }) }),
                        ],
                    });
                });
            var aT = a(31532),
                aP = a(108),
                aN = a(52589),
                aL = a.n(aN);
            let aI = (0, l.PA)((e) => {
                    let { album: t, contextMenuChildren: a, className: l, 'aria-labelledby': o, forwardRef: n, onVersionClick: r } = e,
                        { formatMessage: d } = (0, ea.A)(),
                        { shouldShowBuySubscriptionModal: m, showBuySubscriptionModal: v } = (0, eP.q)();
                    (0, eg.W)();
                    let { from: x, utmLink: _ } = (0, eT.f)({ pageId: L.b.ALBUM, blockId: ef.U.ALBUM, contextType: ex.K.Album, contextId: t.id }),
                        {
                            user: A,
                            settings: { isMobile: y },
                            sonataState: g,
                            modals: { imageSliderModal: C },
                            paywall: { modal: k },
                        } = (0, j.g)(),
                        f = (0, ek.P)(),
                        { iconSize: T, controlSize: P } = (0, ew.q)(y),
                        N = y && !A.isAuthorized && t.isAvailable,
                        I = y && !A.hasPlus && A.isAuthorized && t.isAvailable,
                        S = N || I,
                        E = (0, eN.N)(),
                        O = (0, aP.$)(t.isLiked, t.type),
                        B = (0, eC.r)(t.type),
                        w = (0, eL.j)(),
                        M = t.isAvailable || t.isAudiobook,
                        R = !!t.coverUri,
                        D = (0, s.useMemo)(() => {
                            if (t.shouldShowBooksBadge) return (0, i.jsx)(h.I, { variant: 'yandexBooks'.concat(w), className: aL().booksLogo });
                        }, [t.shouldShowBooksBadge, w]),
                        U = !A.hasPlus && t.isAvailableOnlyForPlus,
                        H = (0, aT.c)(t.isPodcast ? t : null),
                        { isPlaying: z, togglePlay: X } = (0, eI.D)({
                            playContextParams: {
                                contextData: { type: ex.K.Album, meta: { id: t.id }, from: x, utmLink: _ },
                                loadContextMeta: !0,
                                entitiesData: g.unloadedEntitiesDataFromModels,
                            },
                        }),
                        V = (0, p.c)(() => {
                            t.coverUri && C.openImages({ images: [t.coverUri] });
                        }),
                        F = (0, p.c)(() => {
                            if (!f()) {
                                if (m) return void v();
                                if (E) return void k.open();
                                X();
                            }
                        }),
                        K = (0, s.useMemo)(
                            () =>
                                U
                                    ? (0, i.jsx)(eB, { className: aL().plusPaywallButton, albumType: t.type })
                                    : y
                                      ? (0, i.jsx)(eS.D, {
                                            className: (0, eb.$)(e6().playControl, { [e6().playControl_withLogin]: S }),
                                            buttonVariant: 'default',
                                            iconSize: S ? T : 'xxl',
                                            size: S ? P : void 0,
                                            isPlaying: z,
                                            onClick: F,
                                            variant: S ? 'default' : 'filled',
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                        })
                                      : (0, i.jsx)(eS.D, {
                                            className: e6().playControl,
                                            withRipple: !0,
                                            buttonVariant: 'default',
                                            radius: 'xxxl',
                                            size: 's',
                                            color: 'primary',
                                            iconSize: 'xxs',
                                            isPlaying: z,
                                            onClick: F,
                                            disabled: !t.isAvailable,
                                            shouldSendAnalyticsOnPlayClick: !0,
                                            children: (0, i.jsx)(b.A, { id: 'player-actions.listen' }),
                                        }),
                            [U, y, z, F, t.isAvailable, t.type, S, T, P],
                        ),
                        { actionButton: Y } = t,
                        G = (0, u.L)(() =>
                            (0, i.jsx)('div', {
                                className: (0, eb.$)(aL().controlsBlock, { [aL().controlsBlock_withPaywallButton]: U }),
                                children: (0, i.jsxs)('div', {
                                    className: (0, eb.$)(e6().controls, {
                                        [e6().controls_withActionButton]: null == Y ? void 0 : Y.url,
                                        [e6().controls_withPaywallButton]: U,
                                        [aL().controls_withPaywallButton]: U,
                                    }),
                                    'data-test-id': c.e8.pageHeader.NON_MUSIC_PAGE_HEADER_CONTROLS,
                                    children: [
                                        (0, i.jsx)(ev.B, { objectType: t.mainObjectType, objectId: String(t.id), objectPosX: 1, objectPosY: 1, children: K }),
                                        (null == Y ? void 0 : Y.url) && (0, i.jsx)(eU, { button: Y }),
                                        (0, i.jsx)(eQ, { album: t, likeButtonAriaLabel: O, withLikeButton: !U, contextMenuChildren: a }),
                                    ],
                                }),
                            }),
                        ),
                        $ = (0, s.useMemo)(() => (0, i.jsx)('div', { className: aL().meta, children: (0, i.jsx)(e9, { album: t }) }), [t]);
                    return (0, i.jsx)(e2.k, {
                        ref: n,
                        headingVariant: 'h1',
                        className: l,
                        controls: G,
                        meta: $,
                        entityName: B,
                        entityNameIcon: D,
                        title: t.title,
                        cover: (0, i.jsx)(e7.I, {
                            coverVariant: 'square',
                            coverUri: t.coverUri,
                            isAvailable: M,
                            withPlusBadge: t.isAvailableOnlyForPlus,
                            onClick: R ? V : void 0,
                            'aria-label': R ? d({ id: 'slider.view-cover' }) : void 0,
                        }),
                        'aria-labelledby': o,
                        version: t.version,
                        onVersionClick: r,
                        disclaimerLabel: H,
                        showMobileLoginButton: N,
                        showMobileSubscriptionButton: I,
                    });
                }),
                aS = (0, s.forwardRef)((e, t) => (0, i.jsx)(aI, { forwardRef: t, ...e }));
            var aE = a(87366),
                aO = a(76099);
            let aB = (0, l.PA)((e) => {
                let { tabsState: t, tabsTexts: a, onTabChange: l, children: o } = e,
                    { album: n } = (0, j.g)(),
                    r = (0, s.useRef)(null);
                return n.isLoading || !n.meta || n.isRejected
                    ? (0, i.jsx)(ey.c, { className: em().header, isActive: !0 })
                    : (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(aS, {
                                  album: n.meta,
                                  className: em().header,
                                  contextMenuChildren: (0, i.jsx)(t7, { albumId: n.meta.id, albumTitle: n.meta.title, albumCoverUri: n.meta.coverUri }),
                              }),
                              (0, i.jsx)(aO.wI, {
                                  className: ac().tabCarousel,
                                  ...t,
                                  onTabChange: l,
                                  ref: r,
                                  children: aa.nd.map((e, t) => (0, i.jsx)(aE.o, { className: ac().tab, title: a[e], value: t }, e)),
                              }),
                              o,
                          ],
                      });
            });
            var aw = a(65912);
            let aM = (0, l.PA)((e) => {
                    var t;
                    let { content: a, from: l, utmLink: s, getStorePlayContextParams: o } = e,
                        { album: r, sonataState: d } = (0, j.g)(),
                        { formatMessage: c } = (0, ea.A)(),
                        u = tp({ album: r }),
                        m = tT({
                            element: (e, t) => {
                                if (e.data && e.type !== tn.r.TEXT)
                                    return (0, i.jsx)(ev.B, {
                                        objectType: n.DomainObjectType.Track,
                                        objectId: String(e.data.id),
                                        objectPosX: 1,
                                        objectPosY: t + 1,
                                        children: (0, i.jsx)(ap.K, {
                                            track: e.data,
                                            viewType: aw.D.ALBUM,
                                            position: e.position,
                                            playContextParams: o(t, {
                                                contextData: { type: ex.K.Album, meta: r.contextMeta, from: l, utmLink: s },
                                                queueParams: { index: e.positionInContext, entityId: e.data.id },
                                                loadContextMeta: !0,
                                                entitiesData: d.unloadedEntitiesDataFromModels,
                                            }),
                                        }),
                                    });
                            },
                            isNonMusic: !0,
                            album: r,
                        }),
                        b = a.isAbout ? 0 : r.items.length || 10,
                        p = ((e) => {
                            let { content: t, title: a, formatMessage: i } = e;
                            if (t.withTrackList)
                                return i('audiobook' === t.listType ? { id: 'non-music.audiobook-list' } : { id: 'podcast.episodes-list' }, { albumName: a || '' });
                        })({ content: a, title: null == (t = r.meta) ? void 0 : t.title, formatMessage: c });
                    return a.withTrackList
                        ? (0, i.jsx)(ep.F, {
                              blockType: n.EntityTypes.Episodes,
                              blockId: n.EntityTypes.Episodes,
                              blockPosX: 1,
                              blockPosY: 2,
                              objectsCount: b,
                              children: (0, i.jsx)(tq, { count: b, getDataByRange: u, itemContentCallback: m, role: 'tabpanel', ariaLabel: p }),
                          })
                        : null;
                }),
                aR = (0, l.PA)(() => {
                    var e, t, a, l, r, d;
                    let c = (0, tr.w)(),
                        { album: u } = (0, j.g)(),
                        m = (null == (e = u.meta) ? void 0 : e.isAudiobook) ? L.b.AUDIOBOOK : L.b.PODCAST,
                        b = (null == (t = u.meta) ? void 0 : t.isAudiobook) ? ef.U.AUDIOBOOK : ef.U.PODCAST,
                        { from: p, utmLink: v } = (0, eT.f)({ pageId: m, blockId: b, contextType: ex.K.Album, contextId: u.id }),
                        h = (0, s.useId)(),
                        { formatMessage: x } = (0, ea.A)(),
                        _ = (0, o.useSearchParams)(),
                        A = (0, ar.X)(),
                        y = (0, s.useMemo)(() => {
                            let { index: e } = ao(_.get(k.K.ACTIVE_TAB));
                            return e;
                        }, [_]),
                        g = (0, at.zb)(y),
                        [C, f] = (0, s.useState)(aa.nd[g.value]),
                        T = (0, s.useMemo)(() => {
                            var e, t;
                            return ((e) => {
                                let { isFairyTale: t, isAudiobook: a, tracksCount: i, formatMessage: l } = e;
                                return t
                                    ? { about: l({ id: 'non-music.fairytale-tab-about' }), 'track-list': l({ id: 'non-music.audiobook-tab-tracks' }) }
                                    : a
                                      ? { about: l({ id: 'non-music.audiobook-tab-about' }), 'track-list': l({ id: 'non-music.audiobook-tab-tracks' }) }
                                      : { about: l({ id: 'podcast.tab-about' }), 'track-list': l({ id: 'podcast.tab-tracks' }, { value: i }) };
                            })({
                                isFairyTale: null == (e = u.meta) ? void 0 : e.isFairyTale,
                                isAudiobook: null == (t = u.meta) ? void 0 : t.isAudiobook,
                                tracksCount: u.tracks.length,
                                formatMessage: x,
                            });
                        }, [null == (a = u.meta) ? void 0 : a.isAudiobook, null == (l = u.meta) ? void 0 : l.isFairyTale, u.tracks.length, x]),
                        P = (0, s.useMemo)(
                            () => (e) => {
                                var t;
                                if (!g.onTabChange || e === g.value) return;
                                g.onTabChange(e);
                                let a = null != (t = aa.nd[e]) ? t : as.O.ABOUT;
                                f(a);
                                let i = (0, an.b)(k.K.ACTIVE_TAB, a);
                                i && A(i);
                            },
                            [g, A],
                        ),
                        N = ((e) => {
                            let { formatMessage: t } = (0, ea.A)();
                            return ((e, t) => {
                                let { minutes: a, hours: i } = Q(e),
                                    l = '';
                                return (
                                    i > 0 && (l += t({ id: 'time.hours' }, { hours: i })),
                                    a > 0 && ((l += l.length > 0 ? ' ' : ''), (l += t({ id: 'time.minutes-left' }, { minutes: a }))),
                                    l
                                );
                            })(e, t);
                        })((null == (r = u.meta) ? void 0 : r.durationSec) || 0),
                        I = (0, s.useMemo)(() => {
                            let e = ((e, t) => {
                                var a, i, l;
                                let { album: s, description: o, labels: n, contentWarning: r, durationText: d } = e,
                                    c = (0, tQ.p)({ labels: n, type: null == s ? void 0 : s.type }),
                                    u = (0, al.A)(r),
                                    m = !!(null == s ? void 0 : s.durationSec),
                                    b = ''.concat(t(Number(c.count) > 1 ? { id: 'podcast.publishers-title' } : { id: 'podcast.publisher-title' }), ':');
                                return {
                                    description: o ? (0, en.ky)(o) : null,
                                    hasInfo: !!((null == s || null == (a = s.artists) ? void 0 : a.length) || m || (null == n ? void 0 : n.length) || u),
                                    readers: null == s || null == (i = s.artists) ? void 0 : i.map((e) => e.name).join(', '),
                                    withDuration: m,
                                    isExplicit: u,
                                    readersTitle: ''.concat(
                                        t(
                                            Number(null == s || null == (l = s.artists) ? void 0 : l.length) > 1
                                                ? { id: 'non-music.audiobook-artists' }
                                                : { id: 'non-music.audiobook-artist' },
                                        ),
                                        ':',
                                    ),
                                    durationTitle: ''.concat(t({ id: 'time.duration' }), ':'),
                                    ageLimitTitle: ''.concat(t({ id: 'podcast.age-limit' }), ':'),
                                    ageLimit: ai.JU.AGE_18,
                                    durationText: d,
                                    publisher: ((e, t) => {
                                        let { labels: a, title: i } = e;
                                        return a.hasLabels ? { kind: 'labels', labels: tZ(a, t) } : a.names ? { kind: 'text', title: i, names: a.names } : null;
                                    })({ labels: c, title: b }, t),
                                };
                            })({ album: u.meta, description: u.description, labels: u.labels, contentWarning: u.contentWarning, durationText: N }, x);
                            return (0, i.jsx)(ab, { album: u, about: e, tabValue: g.value, tabElementId: h });
                        }, [u, x, N, g.value, h]);
                    (0, s.useEffect)(() => {
                        u.isResolved && (u.loadLastEpisodes(), u.getRelatedContent());
                    }, [u, u.isResolved, u.loadLastEpisodes, u.getRelatedContent]);
                    let S = ((e, t) => {
                        let { type: a, activeTab: i, lastEpisodesCount: l } = e,
                            s = i === as.O.ABOUT,
                            o = i === as.O.TRACKS,
                            n = a === W._.AUDIOBOOK ? 'audiobook' : 'podcast';
                        return {
                            isAbout: s,
                            withTrackList: o,
                            withLastEpisodes: s && a === W._.PODCAST && l > 0,
                            listType: o ? n : null,
                            lastEpisodesTitle: t({ id: 'entity-names.podcast-last-episodes' }),
                            lastEpisodesListLabel: t({ id: 'podcast.last-episodes-list' }),
                        };
                    })({ type: null == (d = u.meta) ? void 0 : d.type, activeTab: C, lastEpisodesCount: u.lastEpisodes.length }, x);
                    return (0, i.jsxs)(eh.h, {
                        tabId: null != C ? C : as.O.ABOUT,
                        tabPos: g.value + 1,
                        isTabSelectedByDefault: !1,
                        children: [
                            (0, i.jsx)(ep.F, {
                                blockType: n.EntityTypes.Header,
                                blockId: n.EntityTypes.Header,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, i.jsx)(aB, { tabsState: g, tabsTexts: T, onTabChange: P, children: I }),
                            }),
                            (0, i.jsx)(aM, { content: S, from: p, utmLink: v, getStorePlayContextParams: c }),
                            (0, i.jsx)(af, { content: S }),
                        ],
                    });
                }),
                aD = (0, l.PA)((e) => {
                    var t, a, l, n, d, b, p, v, h, x;
                    let { albumId: _, trackId: A, preloadedAlbum: y, preloadedCpa: g, isTrackLegalRejected: L } = e,
                        { contentScrollRef: S, setContentScrollRef: H } = (0, B.g)(),
                        z = (0, o.useSearchParams)(),
                        X = ((e) => {
                            let { searchParams: t = {} } = e;
                            return 'bandlink' === t[k.K.UTM_SOURCE] || !!t[k.K.CLID] || !!t[k.K.REF_ID];
                        })({ searchParams: Object.fromEntries(z.entries()) }),
                        { user: V, album: F, track: K, sonataState: Y, albumCPA: G } = (0, j.g)(),
                        { checkIsValidClid: $, setClidToQuery: W, deleteClidFromQuery: q } = (0, O.I)(),
                        Z = (0, I.y)(null == (t = F.meta) ? void 0 : t.averageColor),
                        { headerStyle: Q } = (0, f.Q)(Z);
                    (0, r.u)();
                    let { deprecationUrl: J, shouldRedirect: ee } = ((e) => {
                            let { albumId: t, deprecationTargetAlbumId: a, trackId: i, realId: l, searchParams: s } = e,
                                o = Number(t),
                                n = new URLSearchParams(s);
                            (n.delete('albumId'), n.delete('trackId'));
                            let r = Object.fromEntries(n);
                            if ('number' == typeof a && a !== o) {
                                if (i) {
                                    let { href: e } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: a, trackId: i }, query: r });
                                    return { deprecationUrl: e, shouldRedirect: !0 };
                                }
                                let { href: e } = (0, P.u)('/album/:albumId', { params: { albumId: a }, query: r });
                                return { deprecationUrl: e, shouldRedirect: !0 };
                            }
                            if (i && l && l !== i) {
                                let { href: e } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: t, trackId: l }, query: r });
                                return { deprecationUrl: e, shouldRedirect: !0 };
                            }
                            return { deprecationUrl: '', shouldRedirect: !1 };
                        })({
                            albumId: _,
                            deprecationTargetAlbumId: F.deprecationTargetAlbumId,
                            trackId: A,
                            realId: (null == (a = K.meta) ? void 0 : a.id) === A ? (null == (l = K.meta) ? void 0 : l.realId) : void 0,
                            searchParams: z,
                        }),
                        en = (0, N.c)({ album: F.meta, shouldHistoryBack: !0 }),
                        er = !!(null == (n = F.meta) ? void 0 : n.isNonMusic),
                        ed = !!(A && (L || ((null == (d = K.meta) ? void 0 : d.id) === A && K.meta.isLegalRejected)));
                    (((e) => {
                        var t;
                        let { albumId: a, trackId: i, isNonMusic: l } = e,
                            { setDeeplink: o } = null != (t = (0, eo.P)()) ? t : {};
                        (0, s.useEffect)(() => {
                            if (i) {
                                let e = l ? void 0 : { playTrack: i, openPlayer: !0, lyricsMode: !0 },
                                    { href: t } = (0, P.u)('/album/:albumId/track/:trackId', { params: { albumId: a, trackId: i }, query: e });
                                null == o || o(t);
                            } else {
                                let { href: e } = (0, P.u)('/album/:albumId', { params: { albumId: a } });
                                null == o || o(e);
                            }
                            return () => {
                                null == o || o(null);
                            };
                        }, [a, l, o, i]);
                    })({ albumId: _, trackId: A, isNonMusic: er }),
                        (0, s.useEffect)(() => {
                            var e;
                            (null == (e = F.meta) ? void 0 : e.isUnsafeLegal) && en();
                        }, [null == (b = F.meta) ? void 0 : b.isUnsafeLegal, en]),
                        (0, s.useLayoutEffect)(
                            () => (
                                A && _ && !L && K.open({ trackId: A, albumId: Number(_) }),
                                () => {
                                    K.reset();
                                }
                            ),
                            [_, L, A, K],
                        ),
                        (0, s.useLayoutEffect)(() => {
                            ed && String(K.trackId) === A && K.close();
                        }, [ed, A, K, K.trackId]),
                        (0, s.useEffect)(() => {
                            var e, t;
                            ed && (null == (e = K.meta) ? void 0 : e.id) === A && (null == (t = K.meta) ? void 0 : t.resolveAllDisclaimers) && K.meta.resolveAllDisclaimers();
                        }, [ed, A, K.meta]),
                        (0, s.useEffect)(() => {
                            $(G.cpa, Number(_)) || q();
                        }, [$, _, G.cpa, q]),
                        (0, s.useEffect)(
                            () => (
                                F.id && F.id !== Number(_) && (F.reset(Y), q()),
                                () => {
                                    (F.reset(Y), q());
                                }
                            ),
                            [F, _, Y, q, G],
                        ),
                        (0, w.J)(F.isResolved),
                        ((e, t, a, i, l) => {
                            var o, n;
                            let { fullscreenVideoPlayer: r } = (0, j.g)(),
                                d = null == e ? void 0 : e.meta,
                                c = null == e ? void 0 : e.isLoading,
                                u = null == e ? void 0 : e.isRejected,
                                m = null == d ? void 0 : d.isLegalRejected,
                                b = null == i ? void 0 : i.isLegalRejected,
                                p = null == i || null == (o = i.resolvedModalData) ? void 0 : o.title,
                                v = null == d || null == (n = d.resolvedModalData) ? void 0 : n.title,
                                h = (0, s.useCallback)(
                                    (e) => {
                                        if (a && (l || b)) {
                                            if (!p) return;
                                            return { title: p };
                                        }
                                        if (m) {
                                            if (!v) return;
                                            return { title: v };
                                        }
                                        return t ? void 0 : u ? {} : d && !c ? et((0, D.f)(d), e) : void 0;
                                    },
                                    [d, c, u, m, v, l, a, b, p, t],
                                );
                            (0, U.C)(r.modal.isOpened ? null : h);
                        })(F, K.isOpened, A, K.meta, ed));
                    let eu = (0, u.L)(() => (er ? (0, i.jsx)(aR, {}) : (0, i.jsx)(ae, {}))),
                        eb = [];
                    (_ &&
                        F.isNeededToLoad &&
                        (eb.push(F.getData({ albumId: Number(_), resumeStream: !1, preloadedAlbum: y, sonataState: Y }), F.getDonations({ albumId: Number(_) })),
                        (X || g) && eb.push(G.getCpa({ albumId: Number(_), preloadedCpa: g }))),
                        eb.length && (0, s.use)(Promise.allSettled(eb)),
                        (0, s.useEffect)(() => {
                            G.cpa && F.id && W(G.cpa, F.id);
                        }, [G.cpa, F.id, W]),
                        F.isNotFound && (0, o.notFound)(),
                        ee && (0, o.redirect)(J),
                        ((e) => {
                            let { album: t } = e,
                                a = (0, s.useRef)(0),
                                { notify: l } = (0, el.l)(),
                                { formatMessage: o } = (0, ea.A)();
                            (0, s.useMemo)(
                                () => () => {
                                    if (!t.isNotFound && (t.isRejected || (!t.meta && !t.isLoading))) {
                                        var e;
                                        if (!a || a.current > 0) return;
                                        let s = (null == (e = t.meta) ? void 0 : e.isPodcast)
                                            ? o({ id: 'podcast-errors.error-during-loading-podcast' })
                                            : o({ id: 'album-errors.error-during-loading-album' });
                                        (l((0, i.jsx)(es.h, { error: s }), { containerId: ei.u.ERROR }), a.current++);
                                    }
                                },
                                [t.isLoading, t.isNotFound, t.isRejected, t.meta, o, l],
                            )();
                        })({ album: F }));
                    let ep = (null == (p = K.meta) ? void 0 : p.id) === A ? (null == (v = K.meta) ? void 0 : v.resolvedModalData) : null,
                        ev = ed ? ep : null == (h = F.meta) ? void 0 : h.resolvedModalData;
                    if (F.isCacheNotFound) return (0, i.jsx)(C, {});
                    if ((null == (x = F.meta) ? void 0 : x.isLegalRejected) || ed) return (0, i.jsx)(M.M, { data: ev });
                    let eh = er ? c.Xk.album.NON_MUSIC_ALBUM_PAGE : c.Xk.album.ALBUM_PAGE;
                    return (0, i.jsx)(E, {
                        pageAlbumId: Number(_),
                        children: (0, i.jsxs)(T.h, {
                            scrollElement: S,
                            children: [
                                (0, i.jsx)(R.Y, {}),
                                (0, i.jsxs)(m.C, {
                                    scrollableContainerRef: H,
                                    className: em().root,
                                    containerClassName: em().content,
                                    scrollContentClassName: em().scrollContent,
                                    'data-test-id': eh,
                                    children: [(0, i.jsx)('div', { className: em().averageColorBackground, style: Q }), eu, (0, i.jsx)(ec, { user: V, album: F })],
                                }),
                            ],
                        }),
                    });
                }),
                aU = (0, l.PA)((e) => {
                    var t;
                    let { album: a } = (0, j.g)();
                    return (0, i.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: n.AppScreen.AlbumScreen,
                        pageIdForFrom: L.b.ALBUM,
                        mainObjectId: e.albumId,
                        mainObjectType: (null == (t = a.meta) ? void 0 : t.id) === Number(e.albumId) && a.isResolved ? a.meta.mainObjectType : void 0,
                        children: (0, i.jsx)(aD, { ...e }),
                    });
                });
        },
        69750: (e) => {
            e.exports = {
                carouselBlocks: 'AlbumContent_carouselBlocks__bOsTV',
                carouselBlock: 'AlbumContent_carouselBlock__QhSlm',
                carouselBlockHeader: 'AlbumContent_carouselBlockHeader__Liibv',
                carouselContainer: 'AlbumContent_carouselContainer__Y1M_e',
                label: 'AlbumContent_label__2jz4j',
            };
        },
        70025: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => i });
            let i = { ABOUT: 'about', TRACKS: 'track-list' };
        },
        70278: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(59918);
            let l = (e) => {
                var t;
                if (!e)
                    return {
                        id: 0,
                        title: '',
                        availableForOptions: [],
                        availableForPremiumUsers: !0,
                        artists: [],
                        volumes: [],
                        ogImage: '',
                        availablePartially: !1,
                        trackCount: 0,
                        recent: !1,
                        veryImportant: !1,
                        labels: [],
                        metaType: '',
                        availableForMobile: !0,
                    };
                let a = (null == (t = e.artists) ? void 0 : t.map(i.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: a,
                    volumes: [],
                    ogImage: e.coverUri || '',
                    availablePartially: !1,
                    trackCount: e.trackCount || 0,
                    recent: !1,
                    veryImportant: !1,
                    labels: [],
                    metaType: '',
                    availableForMobile: !0,
                };
            };
        },
        72074: (e) => {
            e.exports = { root: 'AlbumDonationMenuItem_root__Ajw_w', cover: 'AlbumDonationMenuItem_cover__Gg8_a', image: 'AlbumDonationMenuItem_image__AI5zU' };
        },
        72086: (e) => {
            e.exports = { root: 'LastEpisodes_root__4JPKj', blockHeader: 'LastEpisodes_blockHeader__se7bd', shimmerItem: 'LastEpisodes_shimmerItem__Iirx5' };
        },
        72503: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => _ });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                o = a(50987),
                n = a(74648),
                r = a(35412),
                d = a(96817),
                c = a(52300),
                u = a(7555),
                m = a(29504),
                b = a(81877),
                p = a(91292),
                v = a(90285),
                h = a.n(v);
            let x = (e) => {
                    let { artist: t, goal: a, onNavigateToArtist: s, onNavigateToDonation: v, forwardRef: x, ..._ } = e,
                        { formatMessage: A } = (0, o.A)();
                    return (0, i.jsxs)('div', {
                        ref: x,
                        className: (0, l.$)(h().root, h().donation),
                        ...(0, r.OZ)(_),
                        children: [
                            (0, i.jsx)(u.t, {
                                radius: 'round',
                                className: h().cover,
                                children: (0, i.jsx)(p.N, {
                                    href: t.url,
                                    onClick: s,
                                    'aria-label': A({ id: 'entity-names.artist-name' }, { artistName: t.name }),
                                    children: (0, i.jsx)(b.B, {
                                        className: h().image,
                                        src: t.coverUri,
                                        isAvailable: t.isAvailable,
                                        size: 200,
                                        fit: 'cover',
                                        withAvatarReplace: !0,
                                        'aria-hidden': !0,
                                    }),
                                }),
                            }),
                            (0, i.jsxs)('div', {
                                className: h().container,
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: h().text,
                                        children: [
                                            (0, i.jsx)(m.DZ, { variant: 'span', size: 'xs', weight: 'bold', lineClamp: 2, className: h().artist, children: t.name }),
                                            (0, i.jsx)(m.HL, {
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'medium',
                                                lineClamp: 2,
                                                className: h().goal,
                                                children: a,
                                            }),
                                        ],
                                    }),
                                    (0, i.jsxs)(d.$, {
                                        role: 'link',
                                        size: 's',
                                        color: 'secondary',
                                        onClick: v,
                                        className: h().label,
                                        withRipple: !1,
                                        children: [
                                            (0, i.jsx)(c.I, { variant: 'ruble', size: 'xxxs' }),
                                            (0, i.jsx)(m.HL, {
                                                type: 'text',
                                                size: 'm',
                                                weight: 'medium',
                                                variant: 'span',
                                                children: (0, i.jsx)(n.A, { id: 'donation.support-button' }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (0, s.forwardRef)((e, t) => (0, i.jsx)(x, { forwardRef: t, ...e }));
        },
        72858: (e) => {
            e.exports = { root: 'PlusPaywallButton_root__ftsxl', title: 'PlusPaywallButton_title__8PpX0', subtitle: 'PlusPaywallButton_subtitle__brC59' };
        },
        74929: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => u });
            var i = a(88800),
                l = a(53548),
                s = a(7356),
                o = a(19548),
                n = a(23248),
                r = a(47934),
                d = a(10079);
            let c = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: a,
                        isShimmerActive: l,
                        title: c,
                        description: u,
                        albums: m,
                        className: b,
                        containerClassName: p,
                        headerClassName: v,
                        viewAllActionLink: h,
                        headingRef: x,
                        headingVariant: _,
                        shouldSendAnalyticsOnLoaded: A,
                        ...j
                    } = e;
                    return (
                        (0, o.W)({ enabled: !!A && !a }),
                        (0, i.jsx)(r.O, {
                            isShimmerVisible: a,
                            isShimmerActive: l,
                            className: b,
                            headerClassName: v,
                            containerClassName: p,
                            ref: t,
                            title: c,
                            description: u,
                            viewAllActionLink: h,
                            headingRef: x,
                            headingVariant: _,
                            ...j,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, i.jsx)(
                                              n.B,
                                              {
                                                  objectType: s.DomainObjectType.Album,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, i.jsx)(d.a, {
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
                u = (0, l.forwardRef)((e, t) => (0, i.jsx)(c, { forwardRef: t, ...e }));
        },
        77560: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => s });
            var i = a(61691),
                l = a(31946);
            let s = (e) => {
                let { labels: t, type: a } = e;
                return {
                    items: null == t ? void 0 : t.map((e) => ({ ...e, link: (0, l.r)(e.id) })),
                    count: null == t ? void 0 : t.length,
                    hasLabels: !!(null == t ? void 0 : t.length),
                    isPublisher: a === i._.PODCAST,
                    names: null == t ? void 0 : t.map((e) => e.name).join(', '),
                };
            };
        },
        77783: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => b });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                o = a(35412),
                n = a(53323),
                r = a(18486),
                d = a(31764),
                c = a(23717),
                u = a.n(c);
            let m = (e) => {
                    let {
                            className: t,
                            forwardRef: a,
                            headerClassName: c,
                            containerClassName: m,
                            headingVariant: b,
                            title: p,
                            viewAllActionLink: v,
                            description: h,
                            children: x,
                            ..._
                        } = e,
                        A = (0, s.useId)(),
                        j = (0, s.useRef)(null);
                    return (0, i.jsxs)('section', {
                        ref: a,
                        className: (0, l.$)(u().root, t),
                        ...(0, o.OZ)(_),
                        children: [
                            (0, i.jsx)(r.T, {
                                className: c,
                                labeledForId: A,
                                title: p,
                                description: h,
                                viewAllActionLink: v,
                                controls: (0, i.jsx)(d.X, { className: u().controls, carouselRef: j }),
                                headingVariant: b,
                                withDescription: !!h,
                            }),
                            (0, i.jsx)(n.F, { ref: j, itemClassName: (0, l.$)(u().item, u().important), className: m, 'aria-labelledby': A, children: x }),
                        ],
                    });
                },
                b = (0, s.forwardRef)((e, t) => (0, i.jsx)(m, { forwardRef: t, ...e }));
        },
        81828: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => l });
            var i = a(61499);
            let l = (e) => e === i.K.EXPLICIT;
        },
        83357: (e) => {
            e.exports = { root: 'TextVolume_root__wxSaK' };
        },
        85178: (e) => {
            e.exports = { root: 'RelatedContent_root__Dl1Nr', carousel: 'RelatedContent_carousel__pmv5c', header: 'RelatedContent_header__527S3' };
        },
        86854: (e) => {
            e.exports = {
                meta: 'PageHeaderAlbumMeta_meta__zsMI8',
                artistCover: 'PageHeaderAlbumMeta_artistCover__L3jJ0',
                artistLabel: 'PageHeaderAlbumMeta_artistLabel__2WZSM',
                year: 'PageHeaderAlbumMeta_year__2X3NO',
                artists: 'PageHeaderAlbumMeta_artists__Nfdob',
                artistsSpoiler: 'PageHeaderAlbumMeta_artistsSpoiler__VOkfE',
                artistLink: 'PageHeaderAlbumMeta_artistLink__eTSrZ',
                year_dot: 'PageHeaderAlbumMeta_year_dot__TrSFr',
            };
        },
        90285: (e) => {
            e.exports = {
                root: 'DonationCard_root__81nc5',
                donation: 'DonationCard_donation__SlArJ',
                cover: 'DonationCard_cover__Mqb3g',
                image: 'DonationCard_image__xABTn',
                container: 'DonationCard_container__1xkqs',
                text: 'DonationCard_text__mdeXx',
                artist: 'DonationCard_artist__xq4Jw',
                goal: 'DonationCard_goal__6BdcG',
                label: 'DonationCard_label__T_hDw',
                shimmer: 'DonationCard_shimmer__cMO7r',
                shimmerContainer: 'DonationCard_shimmerContainer__9ZH20',
                shimmerText: 'DonationCard_shimmerText__TrtjR',
                shimmerCover: 'DonationCard_shimmerCover__U6Rwp',
                shimmerArtist: 'DonationCard_shimmerArtist__jRQCV',
                shimmerGoal: 'DonationCard_shimmerGoal__UGSTd',
                shimmerButton: 'DonationCard_shimmerButton__LYfOm',
            };
        },
        91147: (e) => {
            e.exports = { plusPaywallButton: 'PageHeaderAlbum_plusPaywallButton__yJWCh', booksLogo: 'PageHeaderAlbum_booksLogo__f4gjV' };
        },
        97826: (e, t, a) => {
            'use strict';
            function i(e, t) {
                return e.map((e) => 'https://'.concat(t, '/artist/').concat(e.id));
            }
            a.d(t, { x: () => i });
        },
        98158: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => b });
            var i = a(88800),
                l = a(29993),
                s = a(7123),
                o = a(79546),
                n = a(87528),
                r = a(29595),
                d = a(74965),
                c = a(9630),
                u = a(72288);
            let m = (e) => {
                var t;
                return null == (t = e.data) ? void 0 : t.entityId;
            };
            function b(e, t, a, b) {
                let p = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : m,
                    { notify: v } = (0, d.l)(),
                    { fullscreenPlayer: h } = (0, u.g)(),
                    x = (0, c.e)();
                return (0, l.c)(() => {
                    let l = e.reduce((e, t) => {
                        let a = p(t);
                        return (a && e.push({ type: s.z4.Unloaded, meta: { id: a } }), e);
                    }, []);
                    if (!l.length) return;
                    switch (t) {
                        case o.N.LAST:
                            null == x || x.injectLast({ entitiesData: l, sourceContextData: null != a ? a : void 0 });
                            break;
                        case o.N.NEXT:
                            null == x || x.injectNext({ entitiesData: l, sourceContextData: null != a ? a : void 0 });
                    }
                    let d = h.isOpened ? r.u.FULLSCREEN_INFO : r.u.INFO;
                    v((0, i.jsx)(n.l, { entityVariant: b.entityVariant, variant: t, entityTitle: b.entityTitle, coverUri: b.coverUri }), { containerId: d });
                });
            }
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9802],
    {
        3150: (e, t, r) => {
            'use strict';
            r.d(t, { j: () => l });
            var l = (function (e) {
                return (
                    (e.YANDEX = 'YANDEX'),
                    (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                    (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                    (e.AGREEMENT = 'AGREEMENT'),
                    (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                    (e.HELP = 'HELP'),
                    (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                    (e.PAYWALL_SUBSCRIPTION_TERMS = 'PAYWALL_SUBSCRIPTION_TERMS'),
                    (e.PAYWALL_PRIVILEGE_TERMS = 'PAYWALL_PRIVILEGE_TERMS'),
                    (e.PAYWALL_CASHBACK_TERMS = 'PAYWALL_CASHBACK_TERMS'),
                    (e.PAYWALL_PROMOTION_TERMS = 'PAYWALL_PROMOTION_TERMS'),
                    (e.PAYWALL_SUPPORT = 'PAYWALL_SUPPORT'),
                    (e.PAYWALL_YANDEX_PROJECTS = 'PAYWALL_YANDEX_PROJECTS'),
                    e
                );
            })({});
        },
        11006: (e) => {
            e.exports = {
                root: 'Footer_root__ugyur',
                root_withOffsetForDeeplink: 'Footer_root_withOffsetForDeeplink__qcs6U',
                important: 'Footer_important__mCXZp',
                links: 'Footer_links__3kOY7',
                list: 'Footer_list__0sCXQ',
                copyrights: 'Footer_copyrights__IsnbJ',
                link: 'Footer_link__av50q',
                copyrightLink: 'Footer_copyrightLink__6NOkg',
                yandexMusicLink: 'Footer_yandexMusicLink__k7ILf',
                explicitText: 'Footer_explicitText__Px3wr',
                text: 'Footer_text__lMPwl',
                empty: 'Footer_empty__RR_zf',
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
        32353: (e, t, r) => {
            'use strict';
            r.d(t, { P: () => l, u: () => o });
            var l = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                o = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        49161: (e, t, r) => {
            'use strict';
            r.d(t, { g: () => M });
            var l = r(88800),
                o = r(65724),
                s = r(84961),
                n = r(53548),
                a = r(50987),
                i = r(58390),
                c = r(80822),
                u = r(94394),
                d = r(37848),
                _ = r(31266),
                m = r(17392),
                p = r(97674),
                A = r(10079),
                E = r(69630),
                h = r(64284),
                x = r(98427),
                R = r(46422),
                L = r(32353),
                g = r(44230),
                N = r(37670),
                P = r(72288),
                S = r(98904),
                O = r(60266),
                C = r(93317),
                y = r(37770),
                I = r(79418),
                T = r(77741),
                f = r(79023),
                j = r.n(f);
            let M = (0, s.PA)((e) => {
                var t, r, s, f;
                let { id: M, variant: v } = e,
                    {
                        nonMusic: { albums: k },
                        settings: D,
                    } = (0, P.g)(),
                    { formatMessage: b } = (0, a.A)(),
                    { contentScrollRef: Y, setContentScrollRef: F } = (0, g.g)(),
                    w = (0, R.W)(),
                    H = D.layout === L.u.Mobile;
                ((k.isNotFound || !M) && (0, i.notFound)(),
                    (0, N.J)(k.isResolved),
                    (0, n.useEffect)(
                        () => () => {
                            k.reset();
                        },
                        [k],
                    ));
                let U = (0, n.useCallback)(
                        (e) => {
                            k.getAlbumsByRange(e.startIndex, e.endIndex);
                        },
                        [k],
                    ),
                    G = (0, n.useMemo)(() => ({ Footer: () => (0, l.jsx)(O.A, { children: (0, l.jsx)(S.w, { className: j().footer }) }) }), []),
                    W = k.isLoading ? 20 : null != (s = null == (t = k.albums) ? void 0 : t.length) ? s : 0;
                return (
                    M && k.isNeededToLoad && (v === T.x.EDITORIAL ? (0, n.use)(k.getEditorialAlbums({ id: M })) : (0, n.use)(k.getCategoryAlbums({ id: M }))),
                    (0, l.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: c.AppScreen.NonMusicAlbums,
                        pageIdForFrom: x.b.NON_MUSIC_ALBUMS,
                        children: (0, l.jsx)(E.h, {
                            scrollElement: Y,
                            outerTitle: k.title,
                            children: (0, l.jsxs)('div', {
                                className: j().root,
                                'data-test-id': m.Xk.nonMusic.NON_MUSIC_ALBUMS_PAGE,
                                children: [
                                    (0, l.jsx)(C.Y, {
                                        variant: C.V.TEXT,
                                        withForwardControl: !1,
                                        withBackwardControl: w.canBack,
                                        children: (0, l.jsx)(p.t, {
                                            id: 'collection-artists-header',
                                            variant: 'h2',
                                            weight: 'bold',
                                            size: 'xl',
                                            lineClamp: 1,
                                            children: k.title,
                                        }),
                                    }),
                                    (0, l.jsx)(_.F, {
                                        blockId: h.U.ALBUMS,
                                        blockType: h.U.ALBUMS,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: null != (f = null == (r = k.albums) ? void 0 : r.length) ? f : 0,
                                        children: (0, l.jsx)(I.$, {
                                            className: (0, o.$)(j().scrollContainer, j().important),
                                            customComponents: G,
                                            itemContentCallback: (e) => {
                                                var t, r;
                                                let o = null == (r = k.albums) || null == (t = r[e]) ? void 0 : t.data,
                                                    s = b({ id: 'loading-messages.entity-is-loading' }, { entityName: b({ id: 'entity-names.album' }) });
                                                return o
                                                    ? (0, l.jsx)(
                                                          u.B,
                                                          {
                                                              objectType: o.mainObjectType,
                                                              objectId: String(o.id),
                                                              objectPosX: 1,
                                                              objectPosY: e + 1,
                                                              children: (0, l.jsx)(
                                                                  A.a,
                                                                  { playbackBlockId: '', withLikesCount: !0, album: o, contentLinesCount: 3 },
                                                                  o.id,
                                                              ),
                                                          },
                                                          o.id,
                                                      )
                                                    : (0, l.jsx)(y.V, { 'aria-label': s }, e);
                                            },
                                            totalCount: W,
                                            onGetDataByRange: U,
                                            totalRequests: k.requestsCount,
                                            listClassName: j().content,
                                            itemClassName: j().item,
                                            handleRef: F,
                                            context: { listAriaLabel: b({ id: 'mixes.albums-list' }, { genreName: k.title || '' }) },
                                            isMobileLayout: H,
                                            useWindowScroll: H,
                                        }),
                                    }),
                                ],
                            }),
                        }),
                    })
                );
            });
        },
        51072: (e, t, r) => {
            'use strict';
            r.d(t, { D: () => s });
            var l = r(4182),
                o = r(3150);
            let s = (e, t, r) => {
                switch (e) {
                    case o.j.YANDEX:
                        if (t === l.r.RU || t === l.r.KZ || t === l.r.KG) return 'https://ya.ru';
                        return;
                    case o.j.YANDEX_PROJECTS:
                        if (t === l.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case o.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(r);
                    case o.j.COPYRIGHT_HOLDER:
                        if (t === l.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(r);
                    case o.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(r);
                    case o.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case o.j.HELP:
                        if (t === l.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(r);
                    case o.j.PRIVACY_POLICY:
                        if (t === l.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(r);
                    case o.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === l.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case o.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === l.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case o.j.PAYWALL_CASHBACK_TERMS:
                        if (t === l.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case o.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case o.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        60266: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => n });
            var l = r(88800);
            r(30282);
            var o = r(11006),
                s = r.n(o);
            let n = (e) => {
                let { children: t } = e;
                return (0, l.jsx)('footer', { className: s().empty });
            };
        },
        62293: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => o });
            var l = r(97956);
            let o = (e) => {
                let { checkExperiment: t, getDisclaimerContent: r, getExplicitContent: o, userRegion: s } = e;
                return 'ru' === s && t(l.z.WebNextFooterDisclaimer, 'on') ? r() : o();
            };
        },
        64485: (e, t, r) => {
            'use strict';
            var l;
            (r.d(t, { _: () => l }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(l || (l = {})));
        },
        67317: (e, t, r) => {
            'use strict';
            var l;
            (r.d(t, { T: () => l }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(l || (l = {})));
        },
        77422: (e, t, r) => {
            Promise.resolve().then(r.bind(r, 82458));
        },
        77741: (e, t, r) => {
            'use strict';
            r.d(t, { x: () => l });
            var l = (function (e) {
                return ((e.CATEGORY = 'category'), (e.EDITORIAL = 'editorial'), e);
            })({});
        },
        79023: (e) => {
            e.exports = {
                root: 'NonMusicAlbumsPage_root__jlDXa',
                scrollContainer: 'NonMusicAlbumsPage_scrollContainer__XNRsu',
                important: 'NonMusicAlbumsPage_important__Rk8LT',
                footer: 'NonMusicAlbumsPage_footer__LJCIL',
                item: 'NonMusicAlbumsPage_item__YArCS',
                content: 'NonMusicAlbumsPage_content__phVa7',
            };
        },
        79418: (e, t, r) => {
            'use strict';
            r.d(t, { $: () => E });
            var l = r(88800),
                o = r(65724),
                s = r(61013),
                n = r(53548);
            let a = (e) => {
                    let { style: t, forwardRef: r, context: o, ...s } = e,
                        n = (null == o ? void 0 : o.listAriaLabel) || void 0,
                        a = (null == o ? void 0 : o.listRole) || 'region';
                    return (0, l.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: a, 'aria-label': n, style: { ...t }, ref: r, ...s });
                },
                i = (0, n.forwardRef)((e, t) => (0, l.jsx)(a, { forwardRef: t, ...e }));
            var c = r(16434),
                u = r.n(c);
            let d = (e) => {
                    let { style: t, forwardRef: r, withFooter: s, withHeader: n, withForceScroll: a, ...i } = e;
                    return (0, l.jsx)('div', {
                        className: (0, o.$)(u().scroller, { [u().scroller_withFooter]: s, [u().scroller_withHeader]: n, [u().scroller_withForceScroll]: a }),
                        style: { ...t },
                        ref: r,
                        ...i,
                        tabIndex: -1,
                    });
                },
                _ = (0, n.forwardRef)((e, t) => (0, l.jsx)(d, { forwardRef: t, ...e }));
            var m = r(11689),
                p = r(75151);
            let A = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: r,
                            onRangeHandler: o,
                            debounceDurationInMs: s = 100,
                            totalCount: a = 0,
                            shouldTriggerRangeChangedOn: i = [],
                            endReached: c,
                            virtuosoRef: u,
                            ...d
                        } = e,
                        [_, A] = (0, n.useState)(null),
                        E = (0, n.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == o || o(e), i.length > 0 && A(e), t && r)) {
                                        let l = Math.floor(e.endIndex / t) + 1,
                                            o = Math.floor(e.startIndex / t);
                                        for (let e = o; e < l; e++) r(e);
                                    }
                                }, s),
                            [s, o, t, r, i],
                        );
                    (0, n.useEffect)(() => {
                        i.length > 0 && _ && E(_);
                    }, i);
                    let h = (0, n.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, s);
                    }, [c, s]);
                    return (0, l.jsx)(p.sN, { ref: u, rangeChanged: E, totalCount: a, endReached: h, ...d });
                },
                E = (e) => {
                    let {
                            className: t,
                            customComponents: r,
                            onGetDataByPage: a,
                            onGetDataByRange: c,
                            itemClassName: d,
                            itemContentCallback: m,
                            listClassName: p,
                            overscan: E = 700,
                            pageSize: h = 20,
                            totalCount: x,
                            totalRequests: R,
                            debounceDurationInMs: L,
                            initialItemCount: g,
                            minInitialItemCount: N = 20,
                            handleRef: P,
                            alwaysShowScrollbar: S = !1,
                            testId: O,
                            isMobileLayout: C = !1,
                            shouldTriggerRangeChangedOn: y,
                            ...I
                        } = e,
                        [T, f] = (0, n.useState)(!1),
                        j = (0, n.useMemo)(
                            () =>
                                (0, s.A)((e) => {
                                    f(e);
                                }, 100),
                            [],
                        ),
                        M = (0, n.useMemo)(() => {
                            var e, t;
                            return C
                                ? {
                                      Scroller: _,
                                      List: null != (e = null == r ? void 0 : r.List) ? e : i,
                                      Item: null == r ? void 0 : r.Item,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: _,
                                      List: null != (t = null == r ? void 0 : r.List) ? t : i,
                                      Item: null == r ? void 0 : r.Item,
                                      Header: null == r ? void 0 : r.Header,
                                      Footer: null == r ? void 0 : r.Footer,
                                      ScrollSeekPlaceholder: null == r ? void 0 : r.ScrollSeekPlaceholder,
                                  };
                        }, [r, R, C]),
                        v = g ? Math.min(g, N) : void 0;
                    return (0, l.jsxs)('div', {
                        className: (0, o.$)(u().root, { [u().root_scrolling]: T || S, [u().root_notScrolling]: !T && !S }, t),
                        'data-test-id': O,
                        children: [
                            C && (null == r ? void 0 : r.Header) && r.Header(),
                            (0, l.jsx)(A, {
                                overscan: E,
                                components: M,
                                listClassName: p,
                                itemClassName: d,
                                isScrolling: j,
                                itemContent: m,
                                scrollerRef: P,
                                totalCount: x,
                                pageSize: h,
                                onPageHandler: a,
                                onRangeHandler: c,
                                debounceDurationInMs: L,
                                initialItemCount: v,
                                shouldTriggerRangeChangedOn: y,
                                ...I,
                            }),
                            C && (null == r ? void 0 : r.Footer) && r.Footer(),
                        ],
                    });
                };
        },
        82458: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { default: () => a }));
            var l = r(88800),
                o = r(58390),
                s = r(77741),
                n = r(49161);
            let a = () => {
                let e = (0, o.useSearchParams)().get('id');
                return (e || (0, o.notFound)(), (0, l.jsx)(n.g, { id: e, variant: s.x.EDITORIAL }));
            };
        },
        88333: (e, t, r) => {
            'use strict';
            var l;
            (r.d(t, { _: () => l }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(l || (l = {})));
        },
        94144: (e, t, r) => {
            'use strict';
            r.d(t, { H: () => o, P: () => s });
            var l = r(53548);
            let o = (0, l.createContext)(null),
                s = () => (0, l.useContext)(o);
        },
        98904: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => O });
            var l = r(88800),
                o = r(65724),
                s = r(84961),
                n = r(50987),
                a = r(30282),
                i = r(94144),
                c = r(51072),
                u = r(3150);
            let d = (e) => {
                let { formatMessage: t, language: r, tld: l, year: o } = e;
                return {
                    year: o,
                    yandexMusic: { id: u.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(u.j.YANDEX, l, r) },
                    yandexProjects: { id: u.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(u.j.YANDEX_PROJECTS, l, r) },
                };
            };
            var _ = r(62293),
                m = r(99839);
            let p = (e) => e(new Date(), (0, m.m)());
            var A = r(51611),
                E = r(72288),
                h = r(11006),
                x = r.n(h),
                R = r(17392),
                L = r(24767),
                g = r(91292);
            let N = (e) => {
                    let { className: t, data: r } = e;
                    return (0, l.jsxs)('div', {
                        className: (0, o.$)(x().copyrights, t),
                        'data-test-id': R.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, l.jsxs)(L.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: x().text,
                                children: [
                                    '\xa9 ',
                                    r.year,
                                    ' \xa0',
                                    (0, l.jsx)(g.N, {
                                        target: '_blank',
                                        href: r.yandexMusic.url,
                                        className: (0, o.$)(x().copyrightLink, x().yandexMusicLink),
                                        'data-test-id': R.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: r.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, l.jsx)(L.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, l.jsx)(g.N, {
                                target: '_blank',
                                href: r.yandexProjects.url,
                                className: x().copyrightLink,
                                'data-test-id': R.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: r.yandexProjects.title,
                            }),
                        ],
                    });
                },
                P = (e) => {
                    let { disclaimer: t, links: r } = e;
                    return (0, l.jsxs)('div', {
                        className: x().links,
                        children: [
                            (0, l.jsx)('ol', {
                                className: x().list,
                                'data-test-id': R.S7.FOOTER_LINKS_LIST,
                                children: r.map((e) => {
                                    let { id: t, title: r, url: o } = e;
                                    return (0, l.jsx)(
                                        'li',
                                        {
                                            className: x().item,
                                            children: (0, l.jsx)(g.N, { target: '_blank', href: o, className: x().link, 'data-test-id': R.S7.FOOTER_LINK, children: r }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, l.jsx)(L.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: x().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': R.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                S = (e) => {
                    let { className: t, data: r } = e;
                    return (0, l.jsxs)('footer', {
                        className: (0, o.$)(x().root, x().important, t),
                        'data-test-id': R.S7.FOOTER,
                        children: [(0, l.jsx)(P, { links: r.links, disclaimer: r.disclaimer }), (0, l.jsx)(N, { data: r.copyrights })],
                    });
                };
            (0, s.PA)((e) => {
                let { className: t } = e,
                    { location: r } = (0, E.g)(),
                    { formatDate: o, formatMessage: s } = (0, n.A)(),
                    { language: a } = (0, A.h)(),
                    i = d({ formatMessage: s, language: a, tld: r.tld, year: p(o) });
                return (0, l.jsx)(N, { className: t, data: i });
            });
            let O = (0, s.PA)((e) => {
                var t;
                let { className: r } = e,
                    { experiments: s, location: m, user: h } = (0, E.g)(),
                    { formatDate: R, formatMessage: L } = (0, n.A)(),
                    { isEnabled: g } = null != (t = (0, i.P)()) ? t : {},
                    { language: N } = (0, A.h)(),
                    P = ((e) => {
                        let { checkExperiment: t, formatMessage: r, isWebApplication: l, language: o, tld: s, userRegion: n, year: a } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: r, tld: l, language: o, userRegion: s } = e,
                                    n = { id: u.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(u.j.COPYRIGHT_HOLDER, l, o) },
                                    a = { id: u.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(u.j.PRIVACY_POLICY, l, o) },
                                    i = { id: u.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(u.j.AGREEMENT, l, o) },
                                    d = {
                                        id: u.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(u.j.RECOMMENDATION_RULES, l, o),
                                    },
                                    _ = { id: u.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(u.j.HELP, l, o) },
                                    m = [n, i, d];
                                return (r && 'ru' === s && m.push(a), m.push(_), m);
                            })({ formatMessage: r, isWebApplication: l, language: o, tld: s, userRegion: n }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => r({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => r({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: d({ formatMessage: r, language: o, tld: s, year: a }),
                        };
                    })({
                        checkExperiment: (e, t) => s.checkExperiment(e, t),
                        formatMessage: L,
                        isWebApplication: a.$3,
                        tld: m.tld,
                        language: N,
                        userRegion: h.account.data.userSessionRegionIso,
                        year: p(R),
                    });
                return (0, l.jsx)(S, { className: (0, o.$)({ [x().root_withOffsetForDeeplink]: g }, r), data: P });
            });
        },
        99839: (e, t, r) => {
            'use strict';
            r.d(t, { m: () => l });
            let l = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                3089, 4262, 3418, 692, 1191, 3776, 5550, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 2837, 5200, 1424, 3317, 5847,
                2591, 3291, 79, 763, 2670, 7358,
            ],
            () => e((e.s = 77422)),
        ),
            (_N_E = e.O()));
    },
]);

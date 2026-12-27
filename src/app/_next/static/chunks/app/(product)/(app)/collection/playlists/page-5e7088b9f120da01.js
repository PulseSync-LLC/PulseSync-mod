(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1091],
    {
        2215: (e, t, l) => {
            'use strict';
            l.d(t, { a: () => a });
            var a = (function (e) {
                return ((e[(e.CREATED = 0)] = 'CREATED'), (e[(e.LIKED = 1)] = 'LIKED'), e);
            })({});
        },
        8273: (e, t, l) => {
            'use strict';
            l.d(t, { E: () => s });
            var a = l(88800),
                r = l(65724),
                n = l(1952),
                i = l(34411),
                o = l.n(i);
            let s = (e) => {
                let { isActive: t, count: l = 2, className: i, width: s } = e;
                return (0, a.jsx)('div', {
                    className: (0, r.$)(o().root, i),
                    children: Array.from({ length: l }, (e, l) => (0, a.jsx)(n.W, { isActive: t, width: s, className: o().cover, radius: 'round' }, l)),
                });
            };
        },
        8975: (e) => {
            e.exports = {
                root: 'CollectionPlaylistsPageHeader_root__GfGIl',
                container: 'CollectionPlaylistsPageHeader_container__oh7C2',
                title: 'CollectionPlaylistsPageHeader_title__2D23I',
                staticTabs: 'CollectionPlaylistsPageHeader_staticTabs__9c9yq',
                stickyTabs: 'CollectionPlaylistsPageHeader_stickyTabs__Iot6U',
                tab: 'CollectionPlaylistsPageHeader_tab__aNTOB',
                tabsShimmer: 'CollectionPlaylistsPageHeader_tabsShimmer__u9JIN',
                tabShimmer: 'CollectionPlaylistsPageHeader_tabShimmer__ekXeT',
                staticHeader: 'CollectionPlaylistsPageHeader_staticHeader__lzc4l',
                important: 'CollectionPlaylistsPageHeader_important__uR36G',
                stickyHeader: 'CollectionPlaylistsPageHeader_stickyHeader__ojvbQ',
            };
        },
        13619: (e, t, l) => {
            'use strict';
            l.d(t, { O: () => s });
            var a = l(88800),
                r = l(65724),
                n = l(19696),
                i = l(30907),
                o = l.n(i);
            let s = (e) => {
                let { isDragging: t, className: l } = e;
                return (0, a.jsx)(n.t, { variant: 'dragDots', size: 'xxs', className: (0, r.$)(o().root, { [o().root_active]: t }, l), 'aria-hidden': !0 });
            };
        },
        14912: (e, t, l) => {
            'use strict';
            l.d(t, { X: () => r });
            var a = l(53548);
            let r = () =>
                (0, a.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        16740: (e) => {
            e.exports = {
                root: 'TabShimmer_root__NGwwm',
                root_withCovers: 'TabShimmer_root_withCovers__ZPmX0',
                covers: 'TabShimmer_covers__eLlh6',
                cover: 'TabShimmer_cover__uiC2w',
                lines: 'TabShimmer_lines__fbU4_',
                title: 'TabShimmer_title__qhG5i',
                tab: 'TabShimmer_tab__3vmPr',
                subtitle: 'TabShimmer_subtitle__JuLWD',
            };
        },
        17071: (e, t, l) => {
            'use strict';
            l.d(t, { M: () => a });
            var a = (function (e) {
                return (
                    (e.MAIN = 'MAIN'),
                    (e.TRAILER = 'TRAILER'),
                    (e.VIDEO_PLAYER = 'VIDEO_PLAYER'),
                    (e.IMAGE_SLIDER = 'IMAGE_SLIDER'),
                    (e.PROMO_LANDING = 'PROMO_LANDING'),
                    e
                );
            })({});
        },
        17796: (e, t, l) => {
            (Promise.resolve().then(l.bind(l, 57328)), Promise.resolve().then(l.bind(l, 90314)));
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        34303: (e, t, l) => {
            'use strict';
            l.d(t, { K: () => a });
            var a = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        51318: (e, t, l) => {
            'use strict';
            l.d(t, { l: () => a });
            var a = (function (e) {
                return (
                    (e.TOGGLE_PLAY = 'TOGGLE_PLAY'),
                    (e.TOGGLE_MUTE = 'TOGGLE_MUTE'),
                    (e.INCREASE_VOLUME = 'INCREASE_VOLUME'),
                    (e.DECREASE_VOLUME = 'DECREASE_VOLUME'),
                    (e.LIKE = 'LIKE'),
                    (e.DISLIKE = 'DISLIKE'),
                    (e.MOVE_FORWARD = 'MOVE_FORWARD'),
                    (e.MOVE_BACKWARD = 'MOVE_BACKWARD'),
                    (e.SLIDE_FORWARD = 'SLIDE_FORWARD'),
                    (e.SLIDE_BACKWARD = 'SLIDE_BACKWARD'),
                    (e.TOGGLE_REPEAT = 'TOGGLE_REPEAT'),
                    (e.TOGGLE_SHUFFLE = 'TOGGLE_SHUFFLE'),
                    (e.TOGGLE_FULLSCREEN_PLAYER = 'TOGGLE_FULLSCREEN_PLAYER'),
                    (e.CLOSE = 'CLOSE'),
                    e
                );
            })({});
        },
        55329: (e) => {
            e.exports = {
                root: 'CollectionPlaylistsPage_root__1QnBw',
                content: 'CollectionPlaylistsPage_content__P3Br2',
                content_withGridLayout: 'CollectionPlaylistsPage_content_withGridLayout__ytZKv',
                footer: 'CollectionPlaylistsPage_footer__8nXuA',
                item: 'CollectionPlaylistsPage_item__SvtpO',
                scrollContainer: 'CollectionPlaylistsPage_scrollContainer__ECphU',
                important: 'CollectionPlaylistsPage_important__YtxxZ',
                scrollContainer_dragging: 'CollectionPlaylistsPage_scrollContainer_dragging__GR0tY',
            };
        },
        57591: (e) => {
            e.exports = {
                sortableCard: 'CollectionPlaylistsDnD_sortableCard__I6c0o',
                sortableCard_dragging: 'CollectionPlaylistsDnD_sortableCard_dragging__x52C_',
                dragHandle: 'CollectionPlaylistsDnD_dragHandle__qwpD3',
                dragHandle_keyboardDragging: 'CollectionPlaylistsDnD_dragHandle_keyboardDragging__Hc00y',
                dragHandleIcon: 'CollectionPlaylistsDnD_dragHandleIcon__5RspL',
                dragOverlay: 'CollectionPlaylistsDnD_dragOverlay__JS2aW',
                dragOverlayBoundary: 'CollectionPlaylistsDnD_dragOverlayBoundary__xFuFN',
                dragOverlayHandle: 'CollectionPlaylistsDnD_dragOverlayHandle__eESPE',
                dragOverlayCover: 'CollectionPlaylistsDnD_dragOverlayCover__mKGGn',
                dragOverlayImage: 'CollectionPlaylistsDnD_dragOverlayImage__dDDeR',
            };
        },
        58014: (e) => {
            e.exports = {
                root: 'Tab_root__LUukY',
                image: 'Tab_image__Hen3_',
                tab_size_s: 'Tab_tab_size_s__zXitP',
                tab_size_m: 'Tab_tab_size_m__c7tVg',
                tab_size_l: 'Tab_tab_size_l__goM4A',
                tab_withCovers: 'Tab_tab_withCovers__dJzMH',
                tab_withMissingCovers: 'Tab_tab_withMissingCovers__RzwR0',
                covers: 'Tab_covers__cvYeI',
                description: 'Tab_description__p1fTO',
                title: 'Tab_title__hAYZk',
                subtitle: 'Tab_subtitle__fLp9S',
                shimmerTitle: 'Tab_shimmerTitle__eQFFI',
                shimmerSubtitle: 'Tab_shimmerSubtitle__0Yf3E',
            };
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        76099: (e, t, l) => {
            'use strict';
            l.d(t, { wI: () => h, zr: () => y, nR: () => b });
            var a = l(88800),
                r = l(65724),
                n = l(53548),
                i = l(17392),
                o = l(85491),
                s = l(1952),
                d = l(8273),
                c = l(16740),
                u = l.n(c);
            let m = (e) => {
                    let { isActive: t } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(u().root, u().root_withCovers),
                        children: [
                            (0, a.jsx)(d.E, { width: 36 }),
                            (0, a.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, a.jsx)(s.W, { isActive: t, width: 98, className: u().title }),
                                    (0, a.jsx)(s.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                v = (e) => {
                    let { isActive: t, className: l } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(u().root, l), children: (0, a.jsx)(s.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var _ = l(72130),
                g = l.n(_);
            let p = (e) => {
                    let { isShimmerVisible: t, value: l, shimmer: n, children: i, onTabChange: s, className: d, elementId: c, forwardRef: u, ...m } = e;
                    return t && n ? n : (0, a.jsx)(o.tU, { className: (0, r.$)(g().root, d), value: l, elementId: c, onTabChange: s, ref: u, ...m, children: i });
                },
                y = (e) => {
                    let { isActive: t, className: l, shimmerClassName: n, count: i = 2 } = e;
                    return (0, a.jsx)('div', {
                        className: (0, r.$)(g().root, l),
                        children: Array.from({ length: i }, (e, l) => (0, a.jsx)(v, { isActive: t, className: n }, l)),
                    });
                },
                b = (e) => {
                    let { className: t, isActive: l, count: n = 2 } = e;
                    return (0, a.jsx)('div', { className: (0, r.$)(g().root, t), children: Array.from({ length: n }, (e, t) => (0, a.jsx)(m, { isActive: l }, t)) });
                },
                h = (0, n.forwardRef)((e, t) => {
                    let { ...l } = e;
                    return (0, a.jsx)(p, { forwardRef: t, ...l, 'data-test-id': i.S7.TAB_CAROUSEL });
                });
        },
        78435: (e) => {
            e.exports = {
                root: 'CollectionPlaylistsPageEmpty_root__mKZt2',
                icon: 'CollectionPlaylistsPageEmpty_icon__x9v_P',
                title: 'CollectionPlaylistsPageEmpty_title__8RfSi',
            };
        },
        81423: (e, t, l) => {
            'use strict';
            l.d(t, { B: () => r, d: () => a });
            let a = 20,
                r = 1;
        },
        85491: (e, t, l) => {
            'use strict';
            l.d(t, { Kp: () => g, oz: () => v, tU: () => m, zb: () => c });
            var a = l(12540),
                r = l(31006),
                n = l(53548),
                i = l(88800),
                o = { root: '_root_v06d5_1', button: '_button_v06d5_5', button_active: '_button_active_v06d5_9' },
                s = { root: '_root_r0bjp_1' },
                d = { root: '_root_p7d48_1' },
                c = (e) => {
                    let [t, l] = (0, n.useState)(e);
                    (0, n.useLayoutEffect)(() => {
                        l(e);
                    }, [e]);
                    let a = (0, n.useCallback)((e) => {
                        l(e);
                    }, []);
                    return (0, n.useMemo)(() => ({ value: t, onTabChange: a }), [t, a]);
                },
                u = (e) => {
                    let { className: t, variant: l = 'default', value: r, disabled: o, onTabChange: s, children: c, forwardRef: u, elementId: m = '', ...v } = e;
                    return (0, i.jsx)('ol', {
                        className: (0, a.t)(d.root, d['root_variant_'.concat(l)], t),
                        ref: u,
                        role: 'tablist',
                        ...v,
                        children: c && n.Children.map(c, (e) => (0, n.cloneElement)(e, { onTabChange: s, active: e.props.value === r, disabled: o, elementId: m })),
                    });
                },
                m = (0, n.forwardRef)((e, t) => (0, i.jsx)(u, { forwardRef: t, ...e })),
                v = (e) => {
                    let { className: t, onTabChange: l, active: s, value: d, loadingComponent: c, isLoadingInProgress: u, children: m, elementId: v = '', ..._ } = e,
                        g = (0, n.useCallback)(() => {
                            null == l || l(d);
                        }, [l, d]);
                    return u
                        ? c
                        : (0, i.jsx)('li', {
                              className: o.root,
                              children: (0, i.jsx)(r.t, {
                                  className: (0, a.t)(o.button, { [o.button_active]: s }, t),
                                  onClick: g,
                                  role: 'tab',
                                  id: ''.concat(v, '-').concat(d, '-tab'),
                                  'aria-controls': ''.concat(v, '-').concat(d, '-tabpanel'),
                                  'aria-selected': s,
                                  ..._,
                                  children: m,
                              }),
                          });
                },
                _ = (e) => {
                    let { className: t, name: l, value: r, children: n, elementId: o = '', forwardRef: d, ...c } = e;
                    return (0, i.jsx)('div', {
                        className: (0, a.t)(s.root, t),
                        role: 'tabpanel',
                        hidden: r !== l,
                        id: ''.concat(o, '-').concat(r, '-tabpanel'),
                        'aria-labelledby': ''.concat(o, '-').concat(r, '-tab'),
                        ref: d,
                        ...c,
                        children: r === l && n,
                    });
                },
                g = (0, n.forwardRef)((e, t) => (0, i.jsx)(_, { forwardRef: t, ...e }));
        },
        87366: (e, t, l) => {
            'use strict';
            l.d(t, { o: () => g });
            var a = l(88800),
                r = l(65724),
                n = l(53548),
                i = l(17392),
                o = l(1952),
                s = l(85491),
                d = l(97674),
                c = l(24767),
                u = l(81877),
                m = l(8273),
                v = l(58014),
                _ = l.n(v);
            let g = (e) => {
                let {
                        className: t,
                        value: l,
                        title: v,
                        subtitle: g,
                        covers: p,
                        titleClassName: y,
                        withCovers: b,
                        withHeading: h,
                        withSubtitle: E,
                        isShimmerVisible: x,
                        ...C
                    } = e,
                    f = (0, n.useMemo)(
                        () =>
                            h
                                ? (0, a.jsx)(d.t, { className: (0, r.$)(_().title, y), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: v })
                                : (0, a.jsx)(c.t, {
                                      className: (0, r.$)(_().title, y),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: v,
                                  }),
                        [v, y, h],
                    ),
                    I = (0, n.useMemo)(
                        () =>
                            b && !p && x
                                ? (0, a.jsx)(m.E, { width: 36, count: 1 })
                                : p
                                  ? (0, a.jsx)('span', {
                                        className: _().covers,
                                        children: p.map((e, t) => (0, a.jsx)(u.B, { className: _().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [p, x, b],
                    ),
                    T = (0, n.useMemo)(
                        () =>
                            E && !g && x
                                ? (0, a.jsx)(o.W, { isActive: !0, width: 84, className: _().shimmerSubtitle })
                                : g
                                  ? (0, a.jsx)(c.t, { className: _().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: g })
                                  : null,
                        [x, g, E],
                    );
                return (0, a.jsxs)(s.oz, {
                    value: l,
                    className: (0, r.$)(
                        _().root,
                        { [_().tab_size_s]: !E && b, [_().tab_size_m]: !E && !b, [_().tab_withCovers]: b, [_().tab_withMissingCovers]: b && !p },
                        t,
                    ),
                    'data-test-id': i.S7.TAB,
                    ...C,
                    children: [I, (0, a.jsxs)('span', { className: _().description, children: [f, T] })],
                });
            };
        },
        89643: (e, t, l) => {
            'use strict';
            l.d(t, { B: () => C });
            var a = l(88800),
                r = l(65724),
                n = l(84961),
                i = l(53548),
                o = l(50987),
                s = l(74648),
                d = l(58390),
                c = l(17392),
                u = l(91927),
                m = l(31006),
                v = l(19696),
                _ = l(24767),
                g = l(29595),
                p = l(74965),
                y = l(72288),
                b = l(67174),
                h = l(66943),
                E = l(96825),
                x = l.n(E);
            let C = (0, n.PA)((e) => {
                let { className: t } = e,
                    { formatMessage: l } = (0, o.A)(),
                    { createPlaylist: n } = (0, y.g)(),
                    { notify: E } = (0, p.l)(),
                    C = (0, d.useRouter)(),
                    f = (0, i.useRef)(!1),
                    I = (0, i.useCallback)(async () => {
                        if (f.current) return;
                        f.current = !0;
                        let e = await n.create({ title: l({ id: 'entity-names.new-playlist' }), visibility: u.L.PUBLIC });
                        if (e) {
                            let { href: t } = (0, b.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
                            C.push(t);
                        } else (E((0, a.jsx)(h.h, { error: l({ id: 'playlist-errors.failed-to-create-playlist' }) }), { containerId: g.u.ERROR }), (f.current = !1));
                    }, [n, l, C, E]);
                return (
                    (0, i.useEffect)(
                        () => () => {
                            n.reset();
                        },
                        [n],
                    ),
                    (0, a.jsxs)('div', {
                        className: (0, r.$)(x().root, t),
                        'data-test-id': c.OA.playlist.CREATE_PLAYLIST_CARD,
                        children: [
                            (0, a.jsx)(m.t, {
                                className: x().button,
                                icon: (0, a.jsx)(v.t, { className: x().icon, variant: 'add', size: 'l' }),
                                radius: 's',
                                'aria-label': l({ id: 'playlist-actions.create-playlist' }),
                                onClick: I,
                                flexIcon: !0,
                                isBlock: !0,
                                'data-test-id': c.OA.playlist.CREATE_PLAYLIST_BUTTON,
                            }),
                            (0, a.jsx)(_.t, {
                                weight: 'medium',
                                size: 's',
                                variant: 'div',
                                className: x().text,
                                'data-test-id': c.OA.playlist.CREATE_PLAYLIST_TITLE,
                                children: (0, a.jsx)(s.A, { id: 'collection.new-playlist' }),
                            }),
                        ],
                    })
                );
            });
        },
        90314: (e, t, l) => {
            'use strict';
            l.d(t, { CollectionPlaylistsPage: () => ez });
            var a = l(88800),
                r = l(65724),
                n = l(84961),
                i = l(53548),
                o = l(50987),
                s = l(58390),
                d = l(80822),
                c = l(94394),
                u = l(37848),
                m = l(31266),
                v = l(17392),
                _ = l(93230),
                g = l(78614),
                p = l(18755),
                y = l(65840),
                b = l(69630),
                h = l(43861),
                E = l(89643),
                x = l(64284),
                C = l(98427),
                f = l(44230),
                I = l(37670),
                T = l(72288),
                A = (function (e) {
                    return ((e.CREATED = 'created'), (e.LIKED = 'liked'), e);
                })({}),
                w = l(34303),
                P = l(98904),
                L = l(60266),
                R = l(37770),
                D = l(79418),
                S = l(81423),
                k = l(2215),
                N = l(45144),
                j = l(47618),
                M = l(53405),
                O = l(12737),
                B = l(29595),
                H = l(74965),
                G = l(51318),
                z = l(17071),
                F = l(38860),
                U = l(27506),
                K = l(66943);
            let Y = (e) => {
                    let [t] = (0, N.sl)(e, 1);
                    if (!t) return !0;
                    let l =
                        t === document.scrollingElement
                            ? { bottom: window.innerHeight, height: window.innerHeight, left: 0, right: window.innerWidth, top: 0, width: window.innerWidth }
                            : t.getBoundingClientRect();
                    return ((e, t) => {
                        let l = Math.min(e.right, t.right) > Math.max(e.left, t.left),
                            a = Math.min(e.bottom, t.bottom) > Math.max(e.top, t.top);
                        return l && a;
                    })(e.getBoundingClientRect(), l);
                },
                V = (e, t, l) => {
                    let a = Math.min(t, l),
                        r = Math.max(t, l);
                    if (a < 0 || e.length <= r + 1) return !1;
                    let n = e[a],
                        i = e[r + 1];
                    return 'number' == typeof n && 'number' == typeof i && i - n > 0;
                };
            var W = l(9519);
            class X extends N.uN {}
            (0, W._)(X, 'activators', [
                ...N.uN.activators,
                {
                    eventName: 'onClick',
                    handler: (e, t) => {
                        let { nativeEvent: l } = e,
                            { onActivation: a } = t,
                            r = l.pointerType;
                        return 0 === l.button && 0 !== l.detail && (!r || 'mouse' === r) && (null == a || a({ event: l }), !0);
                    },
                },
            ]);
            let $ = 'collection-playlist-drag-handle',
                q = (e) => ''.concat($, '-').concat(String(e));
            var Z = l(31006),
                Q = l(15757),
                J = l(24767),
                ee = l(13619),
                et = l(81877),
                el = l(57591),
                ea = l.n(el);
            let er = (e) => {
                    let { playlist: t } = e,
                        { activatorEvent: l, over: n } = (0, N.fF)(),
                        i = (null == l ? void 0 : l.type) === 'click' || (null == l ? void 0 : l.type) === 'keydown';
                    return i && !n
                        ? null
                        : (0, a.jsxs)('div', {
                              className: ea().dragOverlay,
                              'aria-hidden': !0,
                              children: [
                                  (0, a.jsx)(Q.t, {
                                      className: ea().dragOverlayCover,
                                      radius: 's',
                                      withShadow: !0,
                                      children: (0, a.jsx)(et.B, {
                                          className: ea().dragOverlayImage,
                                          src: t.coverUri,
                                          size: 200,
                                          fit: 'cover',
                                          alt: '',
                                          withAvatarReplace: !0,
                                      }),
                                  }),
                                  (0, a.jsx)(Z.t, {
                                      className: (0, r.$)(ea().dragHandle, ea().dragOverlayHandle, { [ea().dragHandle_keyboardDragging]: i }),
                                      variant: 'text',
                                      color: 'secondary',
                                      radius: 'round',
                                      size: 'xxs',
                                      withRipple: !1,
                                      withHover: !1,
                                      tabIndex: -1,
                                      icon: (0, a.jsx)(ee.O, { className: ea().dragHandleIcon, isDragging: !0 }),
                                  }),
                                  (0, a.jsx)(J.t, { variant: 'div', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: t.title }),
                              ],
                          });
                },
                en = (e) => {
                    let { boundaryElement: t, children: l } = e,
                        r = (0, i.useRef)(null);
                    return (
                        (0, i.useLayoutEffect)(() => {
                            var e, l;
                            let a = r.current;
                            if ((a && (a.style.visibility = 'hidden'), !a || !t)) return;
                            let n = null,
                                i = () => {
                                    n = null;
                                    let e = t.getBoundingClientRect(),
                                        l = window.innerWidth,
                                        r = window.innerHeight,
                                        i = Math.min(r, Math.max(0, e.top)),
                                        o = Math.min(l, Math.max(0, l - e.right)),
                                        s = Math.min(r, Math.max(0, r - e.bottom)),
                                        d = Math.min(l, Math.max(0, e.left)),
                                        c = window.getComputedStyle(t).borderRadius;
                                    ((a.style.clipPath = 'inset('.concat(i, 'px ').concat(o, 'px ').concat(s, 'px ').concat(d, 'px round ').concat(c, ')')),
                                        (a.style.visibility = 'visible'));
                                },
                                o = () => {
                                    null === n && (n = window.requestAnimationFrame(i));
                                },
                                s = new ResizeObserver(o);
                            return (
                                i(),
                                s.observe(t),
                                window.addEventListener('resize', o),
                                window.addEventListener('scroll', o, !0),
                                null == (e = window.visualViewport) || e.addEventListener('resize', o),
                                null == (l = window.visualViewport) || l.addEventListener('scroll', o),
                                () => {
                                    var e, t;
                                    (s.disconnect(),
                                        window.removeEventListener('resize', o),
                                        window.removeEventListener('scroll', o, !0),
                                        null == (e = window.visualViewport) || e.removeEventListener('resize', o),
                                        null == (t = window.visualViewport) || t.removeEventListener('scroll', o),
                                        null !== n && window.cancelAnimationFrame(n));
                                }
                            );
                        }, [t]),
                        (0, a.jsx)('div', { className: ea().dragOverlayBoundary, ref: r, children: l })
                    );
                },
                ei = '[data-collection-playlist-sortable-card]',
                eo = [
                    (e) => {
                        let { activeNodeRect: t, over: l, overlayNodeRect: a, transform: r } = e,
                            n = null != a ? a : t;
                        return n && l ? { ...r, x: l.rect.left - n.left, y: l.rect.top - n.top } : r;
                    },
                ],
                es = [G.l.INCREASE_VOLUME, G.l.DECREASE_VOLUME, G.l.SLIDE_FORWARD, G.l.SLIDE_BACKWARD, G.l.CLOSE],
                ed = (e) => {
                    if (!e.isConnected || e.closest('[aria-hidden="true"], [inert]')) return !1;
                    let t = e;
                    for (; t;) {
                        let e = window.getComputedStyle(t);
                        if ('none' === e.display || 'hidden' === e.visibility) return !1;
                        t = t.parentElement;
                    }
                    return !0;
                },
                ec = (0, n.PA)((e) => {
                    let { children: t, onDragStateChange: l, onKeyboardTargetReveal: r, overlayBoundaryElement: n, playlists: s } = e,
                        [d, c] = (0, i.useState)(null),
                        [u, m] = (0, i.useState)(''),
                        v = (0, i.useRef)(!0),
                        _ = (0, i.useRef)({
                            activePlaylistIndex: -1,
                            input: null,
                            isOutsidePointerCancel: !1,
                            keyboardPendingDirection: null,
                            keyboardResolvedTargetIndex: -1,
                            keyboardTargetIndex: -1,
                        }),
                        g = (0, i.useRef)({ isFinishing: !1, observer: null, targetId: null, timeoutId: null }),
                        { formatMessage: y } = (0, o.A)(),
                        { notify: b } = (0, H.l)(),
                        h = (0, F.z)(),
                        E = s.items.map((e, t) => {
                            var l;
                            return null != (l = null == e ? void 0 : e.key) ? l : ''.concat('collection-playlist-placeholder', '-').concat(t);
                        }),
                        x = ((e) => {
                            let t = [0];
                            for (let a of e) {
                                var l;
                                let e = !!(a && (a.isFavouritePlaylist || a.generatedPlaylistType));
                                t.push((null != (l = t.at(-1)) ? l : 0) + Number(e));
                            }
                            return t;
                        })(s.items),
                        C = () => {
                            var e, t;
                            let l = _.current.keyboardTargetIndex;
                            return l >= 0 && null != (t = null == (e = s.items[l]) ? void 0 : e.key) ? t : null;
                        },
                        f = (0, p.c)((e, t) => {
                            var l, a;
                            let n = C(),
                                i = null === n ? void 0 : t.context.droppableContainers.get(n);
                            if (
                                !(null !== n && (null == i ? void 0 : i.node.current) && t.context.droppableRects.has(n)) &&
                                _.current.keyboardPendingDirection === e.code
                            ) {
                                (e.preventDefault(), r(_.current.keyboardTargetIndex));
                                return;
                            }
                            return ((e, t, l) => {
                                var a, r, n, i, o, s;
                                let { context: d } = t;
                                if (
                                    !((e) => 'ArrowDown' === e || 'ArrowLeft' === e || 'ArrowRight' === e || 'ArrowUp' === e)(e.code) ||
                                    (e.preventDefault(), l.activeIndex < 0 || l.currentTargetIndex < 0 || !d.collisionRect)
                                )
                                    return;
                                let c = null === l.currentTargetId ? void 0 : d.droppableContainers.get(l.currentTargetId),
                                    u = null === l.currentTargetId ? void 0 : d.droppableRects.get(l.currentTargetId),
                                    m = null == c ? void 0 : c.node.current,
                                    v = c;
                                if (!(null == v ? void 0 : v.node.current)) {
                                    for (let e of d.droppableContainers.getEnabled())
                                        if (e.node.current) {
                                            v = e;
                                            break;
                                        }
                                }
                                let _ = null == v ? void 0 : v.node.current,
                                    g = (0, j.XA)(v) ? v.data.current.sortable : void 0,
                                    p = ((e) => {
                                        let t = null == e ? void 0 : e.parentElement;
                                        for (; t;) {
                                            let e = window.getComputedStyle(t).display;
                                            if ('grid' === e || 'inline-grid' === e) return t;
                                            t = t.parentElement;
                                        }
                                    })(null != _ ? _ : null);
                                if (!v || !_ || !g || !p) {
                                    null == (r = l.onCurrentTargetMissing) || r.call(l);
                                    return;
                                }
                                if (v.disabled) return;
                                let y = window.getComputedStyle(p),
                                    b = ((e) => {
                                        let t = e.trim();
                                        if (!t || 'none' === t) return 0;
                                        let l = /^repeat\(\s*(\d+)\s*,/.exec(t);
                                        return (null == l ? void 0 : l[1]) ? Number(l[1]) : t.split(/\s+/).length;
                                    })(y.gridTemplateColumns);
                                if (0 === b) return;
                                m && !Y(m) && (null == (n = m.scrollIntoView) || n.call(m, { behavior: 'auto', block: 'nearest', inline: 'nearest' }));
                                let h = ((e) => {
                                    let t,
                                        { activeIndex: l, columnsCount: a, currentIndex: r, direction: n, isRtl: i, itemsCount: o, movementBarrierPrefix: s } = e;
                                    switch (n) {
                                        case 'ArrowLeft':
                                            t = r + (i ? 1 : -1);
                                            break;
                                        case 'ArrowRight':
                                            t = r + (i ? -1 : 1);
                                            break;
                                        case 'ArrowUp':
                                            t = r - a;
                                            break;
                                        case 'ArrowDown':
                                            t = r + a;
                                    }
                                    if (!(t < 0 || t >= o || V(s, l, t))) return t;
                                })({
                                    activeIndex: l.activeIndex,
                                    columnsCount: b,
                                    currentIndex: l.currentTargetIndex,
                                    direction: e.code,
                                    isRtl: 'rtl' === y.direction,
                                    itemsCount: g.items.length,
                                    movementBarrierPrefix: l.movementBarrierPrefix,
                                });
                                if (void 0 === h) return;
                                let E = g.items[h];
                                if (void 0 === E) return;
                                let x = d.droppableContainers.get(E),
                                    C = d.droppableRects.get(E);
                                if (null == x ? void 0 : x.disabled) return;
                                if ((null == (a = l.onTargetIndexChange) || a.call(l, h, e.code), !(null == x ? void 0 : x.node.current) || !C))
                                    return void (l.onTargetMissing
                                        ? l.onTargetMissing(h)
                                        : null == (i = m.scrollIntoView) ||
                                          i.call(m, { behavior: 'auto', block: h < l.currentTargetIndex ? 'end' : 'start', inline: 'nearest' }));
                                let f = 'ArrowLeft' === e.code || 'ArrowRight' === e.code;
                                if (f || !u || ((e, t) => Math.min(e.right, t.right) > Math.max(e.left, t.left))(u, C))
                                    return (
                                        (!Y(x.node.current) || (f && u && !((e, t) => Math.min(e.bottom, t.bottom) > Math.max(e.top, t.top))(u, C))) &&
                                            (null == (o = (s = x.node.current).scrollIntoView) || o.call(s, { behavior: 'auto', block: 'nearest', inline: 'nearest' })),
                                        { x: C.left, y: C.top }
                                    );
                            })(e, t, {
                                activeIndex: _.current.activePlaylistIndex,
                                currentTargetId: null != (a = null != n ? n : null == (l = t.context.over) ? void 0 : l.id) ? a : null,
                                currentTargetIndex: _.current.keyboardTargetIndex,
                                movementBarrierPrefix: x,
                                onCurrentTargetMissing: () => {
                                    let e = _.current.keyboardTargetIndex;
                                    e < 0 || r(e);
                                },
                                onTargetIndexChange: (e, t) => {
                                    ((_.current.keyboardTargetIndex = e), (_.current.keyboardPendingDirection = t));
                                },
                                onTargetMissing: (e) => {
                                    r(e);
                                },
                            });
                        }),
                        I = (0, p.c)((e) => {
                            if ('keyboard' === _.current.input) {
                                var t;
                                let l = C(),
                                    a = ((e, t) => {
                                        if (null === t) return [];
                                        let l = e.droppableContainers.find((e) => e.id === t),
                                            a = e.droppableRects.get(t);
                                        return l && !l.disabled && l.node.current && a ? [{ id: t, data: { droppableContainer: l, value: 1 } }] : [];
                                    })(e, l);
                                return (
                                    (null == (t = a[0]) ? void 0 : t.id) === l &&
                                        ((_.current.keyboardResolvedTargetIndex = _.current.keyboardTargetIndex), (_.current.keyboardPendingDirection = null)),
                                    a
                                );
                            }
                            return ((e) => {
                                let t = (0, N.Qo)(e);
                                if (0 === t.length) return [];
                                let l = new Set(),
                                    a = [];
                                for (let { id: e } of t) l.add(e);
                                for (let t of e.droppableContainers) l.has(t.id) && a.push(t);
                                return (0, N.fp)({ ...e, droppableContainers: a });
                            })(e);
                        }),
                        T = (0, N.FR)(
                            (0, N.MS)(N.cA, {
                                activationConstraint: { distance: 4 },
                                onActivation: () => {
                                    _.current.input = 'pointer';
                                },
                            }),
                            (0, N.MS)(N.IG, {
                                activationConstraint: { delay: 250, tolerance: 5 },
                                onActivation: () => {
                                    _.current.input = 'pointer';
                                },
                            }),
                            (0, N.MS)(X, {
                                coordinateGetter: f,
                                onActivation: () => {
                                    _.current.input = 'keyboard';
                                },
                                scrollBehavior: 'auto',
                            }),
                        ),
                        A = (0, i.useCallback)(
                            (e) => {
                                var t;
                                return (null == (t = s.items.find((t) => (null == t ? void 0 : t.key) === e)) ? void 0 : t.title) || y({ id: 'entity-names.playlist' });
                            },
                            [y, s.items],
                        ),
                        w = (0, i.useCallback)(
                            (e) => {
                                let t = s.items.findIndex((t) => (null == t ? void 0 : t.key) === e);
                                if (!(t < 0)) return { position: t + 1, total: s.kinds.length };
                            },
                            [s.items, s.kinds.length],
                        ),
                        P = { draggable: y({ id: 'drag-and-drop.collection-playlist-move-instructions' }) },
                        L = (0, p.c)(() => {
                            ((_.current.activePlaylistIndex = -1),
                                (_.current.input = null),
                                (_.current.isOutsidePointerCancel = !1),
                                (_.current.keyboardPendingDirection = null),
                                (_.current.keyboardResolvedTargetIndex = -1),
                                (_.current.keyboardTargetIndex = -1));
                        }),
                        R = (0, p.c)(() => {
                            var e;
                            (null == (e = g.current.observer) || e.disconnect(),
                                (g.current.observer = null),
                                null !== g.current.timeoutId && (window.clearTimeout(g.current.timeoutId), (g.current.timeoutId = null)),
                                (g.current.targetId = null),
                                (g.current.isFinishing = !1));
                        }),
                        D = (0, p.c)(function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                            if (!v.current) return 'resolved';
                            let l = document.activeElement;
                            if (l !== document.body) {
                                if (!(l instanceof HTMLElement) || ed(l)) return 'resolved';
                                l.blur();
                            }
                            let a = document.getElementById(q(e));
                            for (let e of [
                                a,
                                t ? Array.from(document.querySelectorAll('[role="tab"][aria-selected="true"]')).find((e) => e.tabIndex >= 0 && ed(e)) : void 0,
                            ])
                                if (e && ed(e) && (e.focus({ preventScroll: !0 }), document.activeElement === e)) return 'resolved';
                            return 'missing';
                        }),
                        S = (0, p.c)((e) => {
                            var t;
                            if (((g.current.targetId = e), (g.current.isFinishing = !0), 'resolved' === D(e))) return void R();
                            (null == (t = g.current.observer) || t.disconnect(),
                                null !== g.current.timeoutId && window.clearTimeout(g.current.timeoutId),
                                (g.current.observer = new MutationObserver(() => {
                                    g.current.targetId === e && g.current.isFinishing && 'resolved' === D(e) && R();
                                })),
                                g.current.observer.observe(document.body, {
                                    attributeFilter: ['aria-hidden', 'class', 'hidden', 'inert', 'style'],
                                    attributes: !0,
                                    childList: !0,
                                    subtree: !0,
                                }),
                                (g.current.timeoutId = window.setTimeout(() => {
                                    (g.current.targetId === e && g.current.isFinishing && D(e, !0), R());
                                }, 1e4)));
                        }),
                        k = (0, p.c)((e) => {
                            requestAnimationFrame(() => {
                                S(e);
                            });
                        }),
                        G = (0, p.c)((e) => {
                            let { active: t } = e,
                                a = 'keyboard' === _.current.input,
                                n = s.items.findIndex((e) => (null == e ? void 0 : e.key) === String(t.id));
                            if (
                                ((_.current.activePlaylistIndex = n),
                                R(),
                                (_.current.input = a ? 'keyboard' : 'pointer'),
                                (_.current.isOutsidePointerCancel = !1),
                                (_.current.keyboardPendingDirection = null),
                                (_.current.keyboardResolvedTargetIndex = a ? n : -1),
                                (_.current.keyboardTargetIndex = a ? n : -1),
                                a && n >= 0)
                            ) {
                                let e = document.getElementById(q(t.id)),
                                    l = null == e ? void 0 : e.closest(ei);
                                l && !Y(l) && r(n);
                            }
                            (c(t.id), l(!0));
                        }),
                        W = (0, p.c)(() => {
                            let e = 'keyboard' === _.current.input ? d : null,
                                t = null !== e && !_.current.isOutsidePointerCancel;
                            (L(), c(null), l(!1), t && S(e));
                        }),
                        Z = (0, p.c)(async (e) => {
                            var t;
                            let { active: r, over: n } = e,
                                i = 'keyboard' === _.current.input,
                                o = _.current.keyboardResolvedTargetIndex === _.current.keyboardTargetIndex,
                                d = i ? (o ? C() : null) : null != (t = null == n ? void 0 : n.id) ? t : null;
                            if ((c(null), l(!1), null === d || d === r.id)) {
                                (i && S(null != d ? d : r.id), L());
                                return;
                            }
                            let u = String(r.id);
                            i && ((g.current.targetId = r.id), (g.current.isFinishing = !1), D(r.id));
                            let p = s.movePlaylist(u, String(d)),
                                h = s.isPlaylistMovePending;
                            (queueMicrotask(L), h && m(y({ id: 'drag-and-drop.collection-playlist-move-saving' }, { playlistName: A(u) })));
                            let E = await p;
                            if (v.current) {
                                if (void 0 === E && h) {
                                    (m(''), i && k(r.id));
                                    return;
                                }
                                if (E === U.F.OK) {
                                    let e = w(u);
                                    e && m(y({ id: 'drag-and-drop.collection-playlist-move-success' }, { playlistName: A(u), position: e.position, total: e.total }));
                                }
                                if (E === U.F.ERROR) {
                                    let e = y({ id: 'drag-and-drop.collection-playlist-move-error' });
                                    (m(e), b((0, a.jsx)(K.h, { error: e }), { containerId: B.u.ERROR }));
                                }
                                i && k(r.id);
                            }
                        });
                    ((0, i.useEffect)(() => {
                        let e = g.current.targetId;
                        if (null !== e) {
                            let t = D(e);
                            g.current.isFinishing && 'resolved' === t && R();
                        }
                    }),
                        (0, i.useEffect)(() => {
                            if (null !== d && 'keyboard' === _.current.input) {
                                for (let e of es) null == h || h.disable(z.M.MAIN, e);
                                return () => {
                                    for (let e of es) null == h || h.enable(z.M.MAIN, e);
                                };
                            }
                        }, [d, h]),
                        (0, i.useEffect)(() => {
                            if (null === d || 'keyboard' !== _.current.input) return;
                            let e = null,
                                t = () => {
                                    ((_.current.isOutsidePointerCancel = !0),
                                        (0, M.flushSync)(() => {
                                            document.dispatchEvent(new KeyboardEvent('keydown', { bubbles: !1, cancelable: !0, code: 'Escape', key: 'Escape' }));
                                        }));
                                },
                                l = (l) => {
                                    let a = l.target,
                                        r = document.getElementById(q(d)),
                                        n = null == r ? void 0 : r.closest(ei),
                                        i = a instanceof Node && (null == n ? void 0 : n.contains(a)),
                                        o = ((e) => e instanceof Element && null !== e.closest('[id^="'.concat($, '-"]')))(a);
                                    if (!i || 'mouse' === l.pointerType || o) {
                                        if ('mouse' === l.pointerType || o) return void t();
                                        e = { clientX: l.clientX, clientY: l.clientY, pointerId: l.pointerId };
                                    }
                                },
                                a = (t) => {
                                    e && e.pointerId === t.pointerId && (Math.abs(t.clientX - e.clientX) > 5 || Math.abs(t.clientY - e.clientY) > 5) && (e = null);
                                },
                                r = (l) => {
                                    e && e.pointerId === l.pointerId && ((e = null), t());
                                },
                                n = (t) => {
                                    (null == e ? void 0 : e.pointerId) === t.pointerId && (e = null);
                                };
                            return (
                                document.addEventListener('pointerdown', l, !0),
                                document.addEventListener('pointermove', a, !0),
                                document.addEventListener('pointerup', r, !0),
                                document.addEventListener('pointercancel', n, !0),
                                () => {
                                    (document.removeEventListener('pointerdown', l, !0),
                                        document.removeEventListener('pointermove', a, !0),
                                        document.removeEventListener('pointerup', r, !0),
                                        document.removeEventListener('pointercancel', n, !0));
                                }
                            );
                        }, [d]),
                        (0, i.useEffect)(
                            () => (
                                (v.current = !0),
                                () => {
                                    ((v.current = !1), R(), L(), l(!1));
                                }
                            ),
                            [R, l, L],
                        ));
                    let Q = s.items.find((e) => (null == e ? void 0 : e.key) === String(d)),
                        J = null !== d && 'keyboard' === _.current.input,
                        ee = (e) => {
                            let { activeIndex: t, index: l, overIndex: a, rects: r } = e;
                            if (t < 0 || a < 0 || t === a || l === t) return null;
                            let n = t < a;
                            if (!(n ? l > t && l <= a : l >= a && l < t) || V(x, t, a)) return null;
                            let i = r[l],
                                o = r[n ? l - 1 : l + 1];
                            return i && o ? { x: o.left - i.left, y: o.top - i.top, scaleX: 1, scaleY: 1 } : null;
                        };
                    return (0, a.jsxs)(N.Mp, {
                        accessibility: {
                            announcements: {
                                onDragStart(e) {
                                    var t, l;
                                    let { active: a } = e,
                                        r = String(a.id),
                                        n = w(r);
                                    return y(
                                        { id: 'drag-and-drop.collection-playlist-move-start' },
                                        {
                                            playlistName: A(r),
                                            position: null != (t = null == n ? void 0 : n.position) ? t : 0,
                                            total: null != (l = null == n ? void 0 : n.total) ? l : 0,
                                        },
                                    );
                                },
                                onDragOver(e) {
                                    var t, l;
                                    let { active: a, over: r } = e;
                                    if (!r) return '';
                                    let n = w(String(r.id));
                                    return y(
                                        { id: 'drag-and-drop.collection-playlist-move-over' },
                                        {
                                            playlistName: A(String(a.id)),
                                            position: null != (t = null == n ? void 0 : n.position) ? t : 0,
                                            total: null != (l = null == n ? void 0 : n.total) ? l : 0,
                                        },
                                    );
                                },
                                onDragEnd(e) {
                                    let { over: t } = e,
                                        l = 'keyboard' === _.current.input && _.current.keyboardResolvedTargetIndex === _.current.keyboardTargetIndex && null !== C();
                                    return t || l ? '' : y({ id: 'drag-and-drop.collection-playlist-move-cancel' });
                                },
                                onDragCancel: () => y({ id: 'drag-and-drop.collection-playlist-move-cancel' }),
                            },
                            screenReaderInstructions: P,
                        },
                        autoScroll: { layoutShiftCompensation: !1 },
                        sensors: T,
                        collisionDetection: I,
                        onDragStart: G,
                        onDragCancel: W,
                        onDragEnd: Z,
                        children: [
                            (0, a.jsx)(j.gB, { items: E, strategy: ee, children: t }),
                            (0, a.jsx)(O.t, { role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true', children: u }),
                            null !== d &&
                                (0, M.createPortal)(
                                    (0, a.jsx)(en, {
                                        boundaryElement: n,
                                        children: (0, a.jsx)(N.Hd, {
                                            adjustScale: !J,
                                            dropAnimation: { duration: 0 },
                                            modifiers: J ? eo : void 0,
                                            transition: J ? 'none' : void 0,
                                            children: Q ? (0, a.jsx)(er, { playlist: Q }) : null,
                                        }),
                                    }),
                                    window.document.body,
                                ),
                        ],
                    });
                }),
                eu = (0, n.PA)((e) => {
                    let { playlist: t, playlists: l } = e,
                        { formatMessage: n } = (0, o.A)(),
                        s = l.isPlaylistMovePending,
                        d = (0, i.useRef)(null),
                        {
                            attributes: c,
                            isDragging: u,
                            listeners: m,
                            setActivatorNodeRef: _,
                            setNodeRef: g,
                            transform: y,
                            transition: b,
                        } = (0, j.gl)({ id: t.key, disabled: s }),
                        E = {
                            '--collection-playlist-transition': b,
                            '--collection-playlist-translate-x': y ? ''.concat(Math.round(y.x), 'px') : void 0,
                            '--collection-playlist-translate-y': y ? ''.concat(Math.round(y.y), 'px') : void 0,
                            '--collection-playlist-scale-x': null == y ? void 0 : y.scaleX,
                            '--collection-playlist-scale-y': null == y ? void 0 : y.scaleY,
                        },
                        x = (0, p.c)((e) => {
                            let t = !s && !u && 'mouse' === d.current && 0 === e.button && e.detail > 0;
                            if (((d.current = null), t)) {
                                var l;
                                null == m || null == (l = m.onClick) || l.call(m, e);
                            }
                            (e.preventDefault(), e.stopPropagation());
                        }),
                        C = (0, p.c)((e) => {
                            d.current = e.pointerType;
                        }),
                        f = (0, p.c)((e) => {
                            var t;
                            let l = e.target;
                            s ||
                                !(l instanceof Node) ||
                                !e.currentTarget.contains(l) ||
                                (l instanceof Element &&
                                    null !==
                                        l.closest(
                                            'a[href], button, input, select, textarea, [role="button"], [role="link"], [contenteditable]:not([contenteditable="false"])',
                                        )) ||
                                null == m ||
                                null == (t = m.onMouseDown) ||
                                t.call(m, e);
                        }),
                        I = t.title || n({ id: 'entity-names.playlist' }),
                        T = n({ id: 'drag-and-drop.collection-playlist-drag-handle' }, { playlistName: I });
                    return (0, a.jsxs)('div', {
                        ref: g,
                        className: (0, r.$)(ea().sortableCard, { [ea().sortableCard_dragging]: u }),
                        style: E,
                        'data-collection-playlist-sortable-card': !0,
                        children: [
                            (0, a.jsx)(Z.t, {
                                ...c,
                                ...(s ? {} : m),
                                ref: _,
                                id: q(t.key),
                                className: ea().dragHandle,
                                variant: 'text',
                                color: 'secondary',
                                radius: 'round',
                                size: 'xxs',
                                withRipple: !1,
                                withHover: !1,
                                'aria-disabled': s,
                                'aria-label': T,
                                onClick: x,
                                onPointerDown: C,
                                icon: (0, a.jsx)(ee.O, { className: ea().dragHandleIcon, isDragging: u }),
                                'data-test-id': v.Kq.playlist.PLAYLIST_DRAG_HANDLE,
                            }),
                            (0, a.jsx)(h.B, { playlist: t, contentLinesCount: 3, onCoverMouseDown: f, playbackBlockId: '' }),
                        ],
                    });
                });
            var em = l(85491);
            let ev = (0, n.PA)((e) => {
                    let { style: t, forwardRef: l, context: r, ...n } = e,
                        {
                            collection: {
                                playlists: { activeTabIndex: i, tabIndexElement: o },
                            },
                        } = (0, T.g)(),
                        s = (0, em.zb)(i),
                        d = null == r ? void 0 : r.listAriaLabel;
                    return (0, a.jsx)(em.Kp, { value: s.value, name: s.value, elementId: o, 'aria-label': d, style: t, ref: l, ...n });
                }),
                e_ = (0, i.forwardRef)((e, t) => (0, a.jsx)(ev, { forwardRef: t, ...e }));
            var eg = l(55329),
                ep = l.n(eg),
                ey = l(74648),
                eb = l(19696),
                eh = l(97674),
                eE = l(78435),
                ex = l.n(eE);
            let eC = (0, n.PA)((e) => {
                let { activeTabIndex: t, tabElementId: l } = e;
                return (0, a.jsxs)(em.Kp, {
                    value: t,
                    name: t,
                    elementId: l,
                    className: ex().root,
                    children: [
                        (0, a.jsx)(eb.t, { className: ex().icon, size: 'l', variant: 'album' }),
                        (0, a.jsx)(eh.t, {
                            className: ex().title,
                            variant: 'h3',
                            size: 'xs',
                            children: (0, a.jsx)(ey.A, { id: 'error-messages.empty-collection-liked-playlists' }),
                        }),
                    ],
                });
            });
            var ef = l(46422),
                eI = l(63807),
                eT = l(16689),
                eA = l(87366),
                ew = l(76099),
                eP = l(4370),
                eL = l(67174),
                eR = l(14912);
            let eD = () => {
                let e = (0, eR.X)(),
                    {
                        collection: { playlists: t },
                    } = (0, T.g)();
                return (0, i.useCallback)(
                    (l) => {
                        switch ((t.setActiveTabIndex(l), l)) {
                            case k.a.CREATED: {
                                let { href: t } = (0, eL.u)(eP.Z.collectionPlaylists.href, { query: { tab: A.CREATED } });
                                e(t);
                                break;
                            }
                            case k.a.LIKED: {
                                let { href: t } = (0, eL.u)(eP.Z.collectionPlaylists.href, { query: { tab: A.LIKED } });
                                e(t);
                            }
                        }
                    },
                    [e, t],
                );
            };
            var eS = l(8975),
                ek = l.n(eS),
                eN = l(1952);
            let ej = () =>
                    (0, a.jsxs)('div', {
                        className: ek().tabsShimmer,
                        children: [(0, a.jsx)(eN.W, { className: ek().tabShimmer }), (0, a.jsx)(eN.W, { className: ek().tabShimmer })],
                    }),
                eM = (0, n.PA)(() => {
                    let {
                            collection: {
                                playlists: { playlistsCreated: e, playlistsLiked: t, tabIndexElement: l, activeTabIndex: r },
                            },
                        } = (0, T.g)(),
                        { formatMessage: n } = (0, o.A)(),
                        s = (0, ef.W)(),
                        { isScrolling: d } = (0, i.useContext)(eI.B),
                        c = eD(),
                        u = (0, i.useMemo)(
                            () =>
                                e.items.length
                                    ? ''.concat(n({ id: 'collection.your-created-playlists' }), ' • ').concat(e.items.length)
                                    : n({ id: 'collection.your-created-playlists' }),
                            [n, e.items.length],
                        ),
                        m = (0, i.useMemo)(
                            () =>
                                t.items.length
                                    ? ''.concat(n({ id: 'collection.your-liked-playlists' }), ' • ').concat(t.items.length)
                                    : n({ id: 'collection.your-liked-playlists' }),
                            [n, t.items.length],
                        );
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)('header', {
                                className: ek().root,
                                'aria-hidden': d,
                                'data-test-id': v.Xk.collection.COLLECTION_PLAYLISTS_PAGE_STATIC_HEADER,
                                children: (0, a.jsxs)('div', {
                                    className: ek().container,
                                    children: [
                                        s.canBack && (0, a.jsx)(eT.L, { withForwardControl: !1, withBackwardControl: s.canBack, shouldFocusOnMount: !d }),
                                        (0, a.jsx)(eh.t, {
                                            variant: 'h2',
                                            weight: 'bold',
                                            size: 'xl',
                                            lineClamp: 1,
                                            className: ek().title,
                                            'data-test-id': v.Xk.collection.COLLECTION_PLAYLISTS_PAGE_STATIC_HEADER_TITLE,
                                            children: (0, a.jsx)(ey.A, { id: 'entity-names.artist-playlist' }),
                                        }),
                                    ],
                                }),
                            }),
                            (0, a.jsxs)(ew.wI, {
                                isShimmerVisible: e.isShimmerVisible,
                                shimmer: (0, a.jsx)(ej, {}),
                                className: ek().staticTabs,
                                elementId: l,
                                value: r,
                                onTabChange: c,
                                children: [
                                    (0, a.jsx)(eA.o, {
                                        className: ek().tab,
                                        value: k.a.CREATED,
                                        title: u,
                                        'aria-label': n({ id: 'entity-names.created-playlists-count' }, { value: e.items.length }),
                                        'aria-hidden': d,
                                        tabIndex: d ? -1 : 0,
                                    }),
                                    (0, a.jsx)(eA.o, {
                                        className: ek().tab,
                                        value: k.a.LIKED,
                                        title: m,
                                        'aria-label': n({ id: 'entity-names.liked-playlists-count' }, { value: t.items.length }),
                                        'aria-hidden': d,
                                        tabIndex: d ? -1 : 0,
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var eO = l(93317);
            let eB = (0, n.PA)((e) => {
                    let { tabElementId: t } = e,
                        {
                            collection: {
                                playlists: { playlistsCreated: l, playlistsLiked: n, activeTabIndex: s },
                            },
                        } = (0, T.g)(),
                        { formatMessage: d } = (0, o.A)(),
                        { isScrolling: c } = (0, i.useContext)(eI.B),
                        u = (0, ef.W)(),
                        m = eD(),
                        _ = (0, i.useMemo)(
                            () =>
                                l.items.length
                                    ? ''.concat(d({ id: 'collection.your-created-playlists' }), ' • ').concat(l.items.length)
                                    : d({ id: 'collection.your-created-playlists' }),
                            [d, l.items.length],
                        ),
                        g = (0, i.useMemo)(
                            () =>
                                n.items.length
                                    ? ''.concat(d({ id: 'collection.your-liked-playlists' }), ' • ').concat(n.items.length)
                                    : d({ id: 'collection.your-liked-playlists' }),
                            [d, n.items.length],
                        );
                    return (0, a.jsx)(eO.Y, {
                        variant: eO.V.COMPOSITE,
                        staticClassName: (0, r.$)(ek().staticHeader, ek().important),
                        'aria-hidden': !c,
                        stickyClassName: (0, r.$)(ek().stickyHeader, ek().important),
                        stickyChild: (0, a.jsxs)('div', {
                            className: ek().container,
                            'data-test-id': v.Xk.collection.COLLECTION_PLAYLISTS_PAGE_STICKY_HEADER,
                            children: [
                                u.canBack && (0, a.jsx)(eT.L, { withForwardControl: !1, withBackwardControl: u.canBack, shouldFocusOnMount: !1, buttonSize: 'xs' }),
                                (0, a.jsxs)(ew.wI, {
                                    isShimmerVisible: l.isShimmerVisible,
                                    shimmer: (0, a.jsx)(ej, {}),
                                    className: ek().stickyTabs,
                                    elementId: t,
                                    value: s,
                                    onTabChange: m,
                                    children: [
                                        (0, a.jsx)(eA.o, {
                                            className: ek().tab,
                                            value: k.a.CREATED,
                                            title: _,
                                            'aria-label': d({ id: 'entity-names.created-playlists-count' }, { value: l.items.length }),
                                            'aria-hidden': !c,
                                            tabIndex: c ? 0 : -1,
                                        }),
                                        (0, a.jsx)(eA.o, {
                                            className: ek().tab,
                                            value: k.a.LIKED,
                                            title: g,
                                            'aria-label': d({ id: 'entity-names.liked-playlists-count' }, { value: n.items.length }),
                                            'aria-hidden': !c,
                                            tabIndex: c ? 0 : -1,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    });
                }),
                eH = { main: 700, reverse: 700 },
                eG = (e, t) => ('string' == typeof t || 'number' == typeof t ? t : e),
                ez = (0, n.PA)(() => {
                    let e = (0, s.useSearchParams)(),
                        {
                            user: t,
                            collection: {
                                playlists: {
                                    playlistsCreated: l,
                                    playlistsLiked: n,
                                    setTabIndexElement: N,
                                    reset: j,
                                    setActiveTabIndex: M,
                                    isCreatedTabActive: O,
                                    isLikedTabActive: B,
                                    activeTabIndex: H,
                                    activePlaylistsModel: G,
                                    isEmptyLikedTab: z,
                                },
                            },
                            library: F,
                            settings: { isMobile: U },
                        } = (0, T.g)(),
                        { contentRef: K, contentScrollRef: Y, setContentScrollRef: V } = (0, f.g)(),
                        [W, X] = (0, i.useState)(!1),
                        $ = (0, i.useRef)(null),
                        q = (0, i.useId)(),
                        Z = O && l.isDragAndDropEnabled;
                    (0, i.useEffect)(() => {
                        N(q);
                    }, [q, N]);
                    let { formatMessage: Q } = (0, o.A)();
                    if (
                        ((0, i.useLayoutEffect)(() => {
                            switch (e.get(w.K.TAB)) {
                                case A.CREATED:
                                    M(k.a.CREATED);
                                    break;
                                case A.LIKED:
                                    M(k.a.LIKED);
                                    break;
                                default:
                                    M(k.a.CREATED);
                            }
                        }, [e, M]),
                        (0, I.J)(l.isResolved),
                        (0, i.useEffect)(
                            () => () => {
                                j();
                            },
                            [j],
                        ),
                        t.account.data.uid && l.isNeededToLoad)
                    ) {
                        let e = [
                            l.getData({ userId: t.account.data.uid, page: 0, pageSize: S.d }),
                            n.getData({ userId: t.account.data.uid, sortOrder: _.x.DESC, playlistMetaType: g.S.MUSIC, page: 0, pageSize: S.d }),
                            F.getData(),
                        ];
                        (0, i.use)(Promise.allSettled(e));
                    }
                    let J = (0, i.useMemo)(
                            () => ({
                                Header: () => (0, a.jsx)(eM, {}),
                                Footer: () => (0, a.jsx)(L.A, { children: (0, a.jsx)(P.w, { className: ep().footer }) }),
                                List: e_,
                            }),
                            [],
                        ),
                        ee = (0, p.c)((e) => {
                            t.account.data.uid && n.getData({ userId: t.account.data.uid, page: e, pageSize: S.d, sortOrder: _.x.DESC, playlistMetaType: g.S.MUSIC });
                        }),
                        et = (0, p.c)((e) => {
                            if (t.account.data.uid)
                                for (let a of ((e) => {
                                    let { includeAdjacentPages: t, playlistsCount: l, range: a } = e;
                                    if (l <= 0) return [];
                                    let r = Math.max(0, a.startIndex - S.B),
                                        n = Math.min(l - 1, Math.max(0, a.endIndex - S.B)),
                                        i = Math.floor(r / S.d),
                                        o = Math.floor(n / S.d),
                                        s = Math.floor((l - 1) / S.d);
                                    t && ((i = Math.max(0, i - 1)), (o = Math.min(s, o + 1)));
                                    let d = [];
                                    for (let e = i; e <= o; e++) d.push(e);
                                    return d;
                                })({ includeAdjacentPages: Z && W, playlistsCount: l.items.length, range: e }))
                                    l.getData({ userId: t.account.data.uid, page: a, pageSize: S.d });
                        }),
                        el = (0, p.c)((e) => {
                            var t;
                            null == (t = $.current) || t.scrollToIndex({ align: 'center', behavior: 'auto', index: e + S.B });
                        }),
                        ea = (0, y.L)(() => {
                            switch (H) {
                                case k.a.CREATED:
                                    return l.items.length + S.B;
                                case k.a.LIKED:
                                    var e;
                                    return z ? 1 : null != (e = n.items.length) ? e : 1;
                                default:
                                    return 1;
                            }
                        }),
                        er = [];
                    for (let e = 0; e < G.items.length; e++) {
                        var en, ei;
                        er.push(null != (ei = null == (en = G.items[e]) ? void 0 : en.key) ? ei : 'playlist-shimmer-'.concat(e));
                    }
                    O ? er.unshift('create-playlist') : z && er.push('empty-liked-playlists');
                    let eo = (0, a.jsx)(D.$, {
                            className: (0, r.$)(ep().scrollContainer, ep().important, { [ep().scrollContainer_dragging]: W }),
                            customComponents: J,
                            itemContentCallback: (e) => {
                                var t;
                                if (O && 0 === e) return (0, a.jsx)(E.B, {});
                                if (B && z) return (0, a.jsx)(eC, { activeTabIndex: H, tabElementId: q });
                                let r = O ? e - S.B : e,
                                    n = null == G || null == (t = G.items) ? void 0 : t[r],
                                    i = Q({ id: 'loading-messages.entity-is-loading' }, { entityName: Q({ id: 'entity-names.playlist' }) });
                                return n
                                    ? (0, a.jsx)(
                                          c.B,
                                          {
                                              objectType: d.DomainObjectType.Playlist,
                                              objectId: n.id,
                                              objectPosX: 1,
                                              objectPosY: r + 1,
                                              children:
                                                  !Z || n.isFavouritePlaylist || n.generatedPlaylistType
                                                      ? (0, a.jsx)(h.B, { playlist: n, contentLinesCount: 3, playbackBlockId: '' })
                                                      : (0, a.jsx)(eu, { playlist: n, playlists: l }),
                                          },
                                          n.key,
                                      )
                                    : (0, a.jsx)(R.V, { 'aria-label': i });
                            },
                            data: er,
                            computeItemKey: eG,
                            totalCount: ea,
                            onGetDataByPage: O ? void 0 : ee,
                            onGetDataByRange: O ? et : void 0,
                            shouldTriggerRangeChangedOn: [W],
                            overscan: Z && W ? eH : void 0,
                            pageSize: S.d,
                            totalRequests: G.pagesLoader.requestsCount,
                            listClassName: (0, r.$)(ep().content, { [ep().content_withGridLayout]: O || !z }, ep().important),
                            itemClassName: ep().item,
                            handleRef: V,
                            virtuosoRef: $,
                            context: { listAriaLabel: Q({ id: O ? 'collection.created-playlists-list' : 'collection.liked-playlists-list' }) },
                            isMobileLayout: U,
                            useWindowScroll: U,
                        }),
                        es = (0, y.L)(() =>
                            Z ? (0, a.jsx)(ec, { onDragStateChange: X, onKeyboardTargetReveal: el, overlayBoundaryElement: K, playlists: l, children: eo }) : eo,
                        );
                    return (0, a.jsx)(u.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: d.AppScreen.CollectionPlaylistsScreen,
                        pageIdForFrom: C.b.OWN_PLAYLISTS,
                        children: (0, a.jsx)(b.h, {
                            scrollElement: Y,
                            headerThreshold: 148,
                            children: (0, a.jsxs)('div', {
                                className: ep().root,
                                'data-test-id': v.Xk.collection.COLLECTION_PLAYLISTS_PAGE,
                                children: [
                                    (0, a.jsx)(eB, { tabElementId: q }),
                                    (0, a.jsx)(m.F, {
                                        blockId: x.U.PLAYLISTS,
                                        blockType: x.U.PLAYLISTS,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: G.items.length,
                                        children: es,
                                    }),
                                ],
                            }),
                        }),
                    });
                });
        },
        91927: (e, t, l) => {
            'use strict';
            var a;
            (l.d(t, { L: () => a }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(a || (a = {})));
        },
        96825: (e) => {
            e.exports = {
                root: 'CreatePlaylistCard_root__pMDua',
                button: 'CreatePlaylistCard_button__ZaAtb',
                icon: 'CreatePlaylistCard_icon__09K9N',
                text: 'CreatePlaylistCard_text__dd9Q6',
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 3089, 3418, 692, 1191, 3776, 5395, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 1924, 7618, 5200, 1424, 3317, 5847,
                3291, 244, 763, 2670, 7358,
            ],
            () => e((e.s = 17796)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6949, 9330, 9689],
    {
        324: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => s });
            var n = i(28166);
            function s(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(n.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        1220: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { $: () => n }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(n || (n = {})));
        },
        2218: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            var n = i(28166),
                s = i(77863);
            let r = '@yandexmusic';
            function a(e) {
                return e.cardType === s.W.SUMMARY_LARGE_IMAGE
                    ? { card: s.W.SUMMARY_LARGE_IMAGE, site: r, title: e.title, description: e.description }
                    : {
                          card: s.W.APP,
                          site: r,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(n.Lz, '/').concat(e.url) } },
                      };
            }
        },
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var n = i(72288),
                s = i(97956);
            let r = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: r },
                    experiments: a,
                } = (0, n.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = a.getExperiment(s.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        6668: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => r });
            var n = i(53548),
                s = i(29993);
            let r = () => {
                let e = (0, n.useRef)(new Map());
                return (
                    (0, n.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, s.c)((t, i) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, i), i)))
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
        9642: (e, t, i) => {
            Promise.resolve().then(i.bind(i, 86179));
        },
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => v });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(17392),
                o = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                h = i(13619),
                m = i(73805),
                g = i(15232),
                p = i(56712),
                f = i(26243),
                _ = i.n(f);
            let v = (0, r.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: r,
                        className: f,
                        withDNDBlock: v,
                        isDragging: x,
                        draggingClassName: y,
                        ignoreDislikedStyles: b,
                        withSecondaryColor: k,
                        handleRemove: C,
                        withDislike: T,
                        withTrailer: S = !0,
                        beforeTitle: E,
                        removeButtonAriaLabel: w,
                        hideControls: A,
                    } = e,
                    I = (0, c.D)({ playContextParams: r, entityId: i.entityId }),
                    {
                        settings: { isMobile: O },
                    } = (0, d.g)(),
                    N = (0, o.X)(i.trackSource, { isMobile: O }),
                    L = (0, a.useCallback)(
                        (e) =>
                            (0, n.jsx)(u.q, {
                                isAvailable: i.isAvailable,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: _().playButtonCell,
                                ignoreDislikedStyles: b,
                                radius: 'xs',
                                ...e,
                            }),
                        [b, i.coverUri, i.isAvailable, i.isDisliked, i.title],
                    );
                return (0, n.jsx)(p.C, {
                    className: (0, s.$)(f, { [_().trackWithDots]: v, [_().important]: v }),
                    track: i,
                    beforeBlock: v ? (0, n.jsx)(h.O, { className: (0, s.$)(_().dots, y), isDragging: x }) : void 0,
                    meta: (0, n.jsx)(g.j, { withArtistLink: N, beforeTitle: E, track: i, ignoreDislikedStyles: b, withSecondaryColor: k }),
                    playButtonCellRender: L,
                    controls: (0, n.jsx)(m.Q, {
                        track: i,
                        className: _().controlsBarCell,
                        ignoreDislikedStyles: b,
                        utmLink: null == (t = r.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: k,
                        handleRemove: C,
                        withDislike: T,
                        withTrailer: S,
                        removeButtonAriaLabel: w,
                        hideControls: A,
                    }),
                    ...I,
                    'data-test-id': l.Kq.track.TRACK_PLAYLIST,
                });
            });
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
        12526: (e, t, i) => {
            var n = { './en.json': [46983, 6983], './kk.json': [64042, 4042], './ru.json': [20937, 937], './uz.json': [76707, 6707] };
            function s(e) {
                if (!i.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    s = t[0];
                return i.e(t[1]).then(() => i.t(s, 19));
            }
            ((s.keys = () => Object.keys(n)), (s.id = 12526), (e.exports = s));
        },
        13619: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => o });
            var n = i(88800),
                s = i(65724),
                r = i(52300),
                a = i(30907),
                l = i.n(a);
            let o = (e) => {
                let { isDragging: t, className: i } = e;
                return (0, n.jsx)(r.I, { variant: 'dragDots', size: 'xxs', className: (0, s.$)(l().root, { [l().root_active]: t }, i), 'aria-hidden': !0 });
            };
        },
        13797: (e) => {
            e.exports = {
                root: 'AlbumTrackShimmer_root__fBjbK',
                infoContainer: 'AlbumTrackShimmer_infoContainer__4fdAk',
                coverContainer: 'AlbumTrackShimmer_coverContainer__frW12',
                textContainer: 'AlbumTrackShimmer_textContainer__5wNPM',
                title: 'AlbumTrackShimmer_title__HC_Pa',
                cover: 'AlbumTrackShimmer_cover__36UkV',
                action: 'AlbumTrackShimmer_action__oI5t5',
            };
        },
        14567: (e, t) => {
            (e.exports = function (e, t, n, s) {
                return JSON.stringify(e, i(t, s), n);
            }).getSerialize = i;
            function i(e, t) {
                var i = [],
                    n = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return i[0] === t ? '[Circular ~]' : '[Circular ~.' + n.slice(0, i.indexOf(t)).join('.') + ']';
                        }),
                    function (s, r) {
                        if (i.length > 0) {
                            var a = i.indexOf(this);
                            (~a ? i.splice(a + 1) : i.push(this), ~a ? n.splice(a, 1 / 0, s) : n.push(s), ~i.indexOf(r) && (r = t.call(this, s, r)));
                        } else i.push(r);
                        return null == e ? r : e.call(this, s, r);
                    }
                );
            }
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => S });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(58390),
                c = i(17392),
                d = i(79070),
                u = i(17610),
                h = i(29504),
                m = i(13946),
                g = i(55693),
                p = i(72288),
                f = i(24548),
                _ = i(85587),
                v = i(90224),
                x = i(91292),
                y = i(7608),
                b = i(6667),
                k = i(85463),
                C = i(65462),
                T = i.n(C);
            let S = (0, r.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: r,
                        albumArtists: C,
                        withExplicitMark: S,
                        withSecondaryColor: E,
                        captionSize: w = 'm',
                        explicitSize: A = 'xxxs',
                        withAllArtistsTitle: I,
                        textClassName: O,
                        artistsClassName: N,
                        ignoreDislikedStyles: L,
                        withCustomTooltip: j = !0,
                        hasLineClamp: R = !0,
                        withSavingQueryParams: M,
                        beforeTitle: D,
                        withArtistLink: P,
                        variant: z,
                        withTrackLink: U,
                        afterTitle: F,
                        withContextMenuArtists: W,
                    } = e,
                    { formatMessage: B } = (0, l.A)(),
                    { sendNavigateSearchFeedback: H } = (0, g.z)(),
                    {
                        settings: { isMobile: $ },
                        slam: Y,
                    } = (0, p.g)(),
                    G = (0, b.$)({ withCustomTooltip: j }),
                    K = (0, o.useSearchParams)(),
                    V = (0, y.B)(r, {
                        isMobile: $,
                        isOfflineModeEnabled: Y.isOfflineModeEnabled,
                        albumArtists: C,
                        withTrackLink: U,
                        withArtistLink: P,
                        variant: z,
                        withExplicitMark: S,
                        query: M ? Object.fromEntries(K) : void 0,
                    }),
                    {
                        displayTitle: q,
                        ariaLabel: X,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, n) => {
                        var s, r;
                        let { canEnableCustomTooltip: a, isMobile: l } = i,
                            o = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, n),
                            c = t.shouldShowRemovedTitle ? o : ''.concat(o, ' ').concat(null != (s = t.version) ? s : ''),
                            d = n({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: o,
                            ariaLabel: ''.concat(d, ' ').concat(null != (r = e.version) ? r : ''),
                            tooltipText: c,
                            isTooltipEnabled: a && !l,
                            titleAttribute: !a && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: a ? void 0 : t.version,
                        };
                    })(r, V, { canEnableCustomTooltip: G, isMobile: $ }, B),
                    et = (0, k.O)({ track: r, onNavigate: H, withSavingQueryParams: M, entityType: _.n.TRACK }),
                    ei = (0, a.useCallback)(
                        (e) =>
                            (0, n.jsx)(u.m_, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: f.V,
                                children: (0, n.jsx)(h.HL, {
                                    className: (0, s.$)(T().text, T().title),
                                    type: 'entity',
                                    size: w,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: q,
                                }),
                            }),
                        [w, q, Z, ee],
                    ),
                    en = (0, d.L)(() =>
                        V.shouldShowRemovedTitle
                            ? (0, n.jsx)(u.m_, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: f.V,
                                  children: (0, n.jsx)(h.HL, {
                                      className: (0, s.$)(T().text, T().title),
                                      type: 'entity',
                                      size: w,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: q,
                                  }),
                              })
                            : V.link
                              ? (0, n.jsx)(x.N, {
                                    onClick: et,
                                    className: T().albumLink,
                                    href: V.link.href,
                                    'aria-label': X,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    es = (0, a.useMemo)(() => +!!R, [R]);
                return (0, n.jsx)('div', {
                    className: (0, s.$)(T().root, { [T().root_disabled]: !r.isAvailable, [T().root_disliked]: r.isDisliked && !L, [T().root_withSecondaryColor]: E }, t),
                    children: (0, n.jsxs)('div', {
                        className: T().metaContainer,
                        children: [
                            (0, n.jsxs)('div', {
                                className: (0, s.$)(T().titleContainer, { [T().titleContainer_withVersion]: r.version }, i),
                                children: [
                                    (0, n.jsxs)(h.HL, {
                                        className: (0, s.$)(T().text, O),
                                        type: 'entity',
                                        size: w,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            D,
                                            en,
                                            V.version &&
                                                (0, n.jsxs)(h.HL, {
                                                    className: (0, s.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: w,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', V.version],
                                                }),
                                        ],
                                    }),
                                    V.explicitMark &&
                                        (0, n.jsx)(v.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: r.getDescriptionTexts,
                                            size: A,
                                            variant: V.explicitMark,
                                            className: T().explicitMark,
                                            trackId: r.id,
                                        }),
                                    F,
                                ],
                            }),
                            V.artists.length > 0 &&
                                (0, n.jsx)(m.i, {
                                    className: (0, s.$)(T().text, { [T().artists]: R }, N, O),
                                    withAllArtistsTitle: I,
                                    linkClassName: (0, s.$)(T().text, T().link),
                                    captionClassName: (0, s.$)(T().text, T().artistCaption),
                                    artists: V.artists,
                                    withLink: V.withArtistLink,
                                    lineClamp: es,
                                    captionSize: w,
                                    withContextMenu: W,
                                }),
                        ],
                    }),
                });
            });
        },
        15816: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => h });
            var n = i(53548),
                s = i(32384),
                r = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(62939),
                c = i(19025),
                d = i(58096),
                u = i(84429);
            let h = (0, r.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(a.I),
                    { hash: t } = (0, c.g)(),
                    { screen: i, tab: r } = (0, d.j)(),
                    h = (0, n.useContext)(o.k)?.session,
                    { current: m } = (0, n.useRef)(Symbol()),
                    g = !!i,
                    p = (n) => {
                        if (!e || !h || !i?.pageId || void 0 === t || !g) return !1;
                        let a = {
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            skeletonId: i.skeletonId,
                            viewUuid: i.screenViewUuid,
                            ...(r ?? l.Ve),
                        };
                        return (n ? h.open(m, () => (0, s.Fn)(e, a)) : h.close(m, () => (0, s.PO)(e, a)), !0);
                    },
                    [f, _] = (0, n.useState)(() => ({ session: h, send: p, opened: !1 })),
                    v = f;
                (f.session !== h && _((v = { session: h, send: p, opened: !1 })),
                    (0, n.useInsertionEffect)(() => {
                        g && void 0 !== t && (v.send = p);
                    }, [v, t, g, p]));
                let x = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, n.useEffect)(
                    () => (
                        x(v, !0),
                        () => {
                            (v.opened && x(v, !1), v.session?.release(m));
                        }
                    ),
                    [m, v, x],
                ),
                    (0, n.useEffect)(() => {
                        x(v, !0);
                    }, [v, t, g, x]));
            });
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
        19998: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => C });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(74648),
                o = i(17392),
                c = i(29993),
                d = i(96817),
                u = i(29504),
                h = i(4086),
                m = i(41928),
                g = i(46422),
                p = i(4370),
                f = i(78940),
                _ = i(85587),
                v = i(15253),
                x = i(91292),
                y = i(28806),
                b = i.n(y);
            let k = {
                    [_.n.ALBUM]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [_.n.PODCAST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [_.n.ARTIST]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [_.n.TRACK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [_.n.AUDIOBOOK]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [_.n.CLIP]: (0, n.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                C = (0, r.PA)((e) => {
                    var t;
                    let { modalState: i, data: r, onClose: y, className: C } = e,
                        T = null != r ? r : null == i ? void 0 : i.modalData,
                        S = (0, g.W)(),
                        E = (0, f.Z)(p.Z.main.href),
                        w = (0, m.N)().get(h.U2),
                        A = (0, c.c)(() => {
                            if (y) return y();
                            (S.canBack && S.back(), E());
                        }),
                        I = (null == T || null == (t = T.details) ? void 0 : t.url) && T.details.text,
                        O = (0, c.c)(() => {
                            var e;
                            null == i || i.setConfirmUnsafeDisclaimer(!0);
                            let t = w.get(v.c.ExEx),
                                n = new Date(),
                                s = n.setMinutes(n.getMinutes() + 15),
                                r =
                                    null != (e = null == i ? void 0 : i.entityKey)
                                        ? e
                                        : ''.concat(null == i ? void 0 : i.entityType, '_').concat(null == i ? void 0 : i.entityId);
                            (t ? w.set(v.c.ExEx, [...t, r], { expires: new Date(s) }) : w.set(v.c.ExEx, [r], { expires: new Date(s) }),
                                null == y || y(),
                                (null == i ? void 0 : i.onDisclaimerConfirmHandler) && i.onDisclaimerConfirmHandler());
                        }),
                        N = (0, c.c)(() => {
                            ((null == i ? void 0 : i.shouldHistoryBack) ? (null == y || y(), S.canBack && S.back(), E()) : null == y || y(),
                                (null == i ? void 0 : i.onDisclaimerRejectHandler) && i.onDisclaimerRejectHandler());
                        });
                    (0, a.useEffect)(
                        () => () => {
                            null == i || i.reset();
                        },
                        [i],
                    );
                    let L = (0, a.useMemo)(() => {
                            if (T) {
                                var e, t;
                                return (0, n.jsxs)(n.Fragment, {
                                    children: [
                                        (0, n.jsx)(u.DZ, {
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, s.$)(b().title, b().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: T.title,
                                        }),
                                        (0, n.jsx)(u.HL, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: b().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: T.description,
                                        }),
                                        I &&
                                            (0, n.jsx)(x.N, {
                                                href: null == (e = T.details) ? void 0 : e.url,
                                                className: b().link,
                                                children: (0, n.jsx)(u.HL, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == (t = T.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [T, I]),
                        j = (0, a.useMemo)(
                            () =>
                                (null == i ? void 0 : i.type) === _.Z.UNSAFE
                                    ? (0, n.jsxs)('div', {
                                          className: b().buttons,
                                          children: [
                                              (0, n.jsx)(d.$, {
                                                  color: 'primary',
                                                  onClick: N,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: b().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                                  children: (0, n.jsx)(l.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                              }),
                                              (0, n.jsx)(d.$, {
                                                  color: 'secondary',
                                                  onClick: O,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: b().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                                  children: i.entityType && k[i.entityType],
                                              }),
                                          ],
                                      })
                                    : (0, n.jsx)('div', {
                                          className: b().buttons,
                                          children: (0, n.jsx)(d.$, {
                                              color: 'primary',
                                              onClick: A,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: b().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, n.jsx)(l.A, { id: 'interface-actions.confirm' }),
                                          }),
                                      }),
                            [O, null == i ? void 0 : i.entityType, null == i ? void 0 : i.type, A, N],
                        );
                    return (0, n.jsx)('div', {
                        className: (0, s.$)(b().root, C),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, n.jsxs)('div', { className: b().container, children: [L, j] }),
                    });
                });
        },
        20775: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => s });
            var n = i(62837);
            let s = (e, t) => !e && !!(t && (0, n.Ve)(t, n.Yw.MODAL));
        },
        21424: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => n });
            let n = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => s });
            let n = /^(0|[1-9]\d*)$/;
            function s(e) {
                return void 0 !== e && !(e.length > 40) && n.test(e);
            }
        },
        23877: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { Q: () => s, c: () => n }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(n || (n = {})));
            let s = { [n.ERROR]: 'error', [n.WARNING]: 'warn', [n.INFO]: 'info', [n.DEBUG]: 'debug', [n.TRACE]: 'trace' };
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
        26835: (e) => {
            e.exports = {
                root: 'PlaylistTrackShimmer_root__nZ9KR',
                infoContainer: 'PlaylistTrackShimmer_infoContainer__xLd7a',
                textContainer: 'PlaylistTrackShimmer_textContainer__QI5cC',
                title: 'PlaylistTrackShimmer_title__MojYd',
                cover: 'PlaylistTrackShimmer_cover__xyDhR',
                action: 'PlaylistTrackShimmer_action__tT5xx',
            };
        },
        27157: (e) => {
            e.exports = {
                root: 'CommonTrack_root__i6shE',
                root_disabled: 'CommonTrack_root_disabled__vDyCm',
                root_current: 'CommonTrack_root_current__MNrpS',
                ripple: 'CommonTrack_ripple__wnpUs',
            };
        },
        27342: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => s });
            var n = i(53548);
            let s = (e, t) => {
                (0, n.useEffect)(
                    () => () => {
                        window.location.pathname.includes(e.selfLink) || e.reset();
                    },
                    [e, t],
                );
            };
        },
        28806: (e) => {
            e.exports = {
                root: 'Disclaimer_root__ciLA2',
                container: 'Disclaimer_container__cB_wK',
                title: 'Disclaimer_title__I5hOj',
                text: 'Disclaimer_text__2Yo3R',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s });
            var n = i(35396);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, n.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => g });
            var n = i(53548),
                s = i(58390),
                r = i(51611),
                a = i(65523);
            let l = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = i(46511);
            async function c() {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { fullUrl: null, locale: null, url: null, tld: 'net', host: 'music.yandex.ru' },
                    t = await (0, o.W)(e.locale);
                return {
                    ...l,
                    title: t({ id: 'metadata.yandex-music-default-title' }),
                    description: t({ id: 'metadata.yandex-music-default-description' }),
                    alternates: { canonical: e.canonical },
                };
            }
            var d = i(88349),
                u = i(91241);
            let h = (e, t) => {
                    let i = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (i) return i;
                    let n = window.document.createElement('meta');
                    return (n.setAttribute(e, t), n);
                },
                m = (e) => {
                    let { title: t, description: i, openGraph: n } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof i)) {
                        let e = h('name', 'description');
                        (e.setAttribute('content', i), window.document.head.appendChild(e));
                    }
                    let s = '';
                    if (n) {
                        let e = 'string' == typeof n.title ? n.title : '',
                            t = 'string' == typeof n.description ? n.description : '',
                            i = Array.isArray(n.images) ? n.images[0] : null;
                        s = i && 'object' == typeof i && 'url' in i ? String(i.url) : '';
                        let r = h('property', 'og:title'),
                            a = h('property', 'og:description'),
                            l = h('property', 'og:image');
                        (r.setAttribute('content', e),
                            a.setAttribute('content', t),
                            l.setAttribute('content', s),
                            window.document.head.appendChild(r),
                            window.document.head.appendChild(a),
                            window.document.head.appendChild(l));
                    }
                },
                g = (e) => {
                    let { language: t } = (0, r.h)(),
                        i = (0, a.U)(),
                        l = (0, s.usePathname)(),
                        o = (0, s.useSearchParams)().toString();
                    (0, n.useEffect)(() => {
                        if (!e) return;
                        let n = !0,
                            s = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            r = window.location.pathname + window.location.search,
                            a = () => n && r === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(s);
                                    if (!a() || !t) return;
                                    let i = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(s)).title;
                                    a() && m({ ...t, title: i });
                                } catch (e) {
                                    if (!a()) return;
                                    i.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(s);
                                        a() && m(e);
                                    } catch (e) {
                                        a() && i.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                n = !1;
                            }
                        );
                    }, [e, t, i, l, o]);
                };
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        35396: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { C: () => r }),
                (function (e) {
                    // for PulseSync: BEGIN substituted-track enum extension
                    ((e.MODAL = 'modal'),
                        (e.FOREIGN_AGENT = 'foreignAgent'),
                        (e.INFORMATIONAL = 'informational'),
                        (e.AGE_18 = 'age18'),
                        (e.EXPLICIT = 'explicit'),
                        (e.DESCRIPTION_TEXT = 'descriptionText'),
                        (e.AGE_18_ICON = 'age18Icon'),
                        (e.EXPLICIT_ICON = 'explicitIcon'),
                        ((e.EXCLAMATION_ICON = 'exclamationIcon'), (e.SUBSTITUTED_ICON = 'substitutedIcon')));
                    // for PulseSync: END substituted-track enum extension
                })(n || (n = {})));
            let s = new Set(Object.values(n)),
                r = (e) => 'string' == typeof e && s.has(e);
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var n = i(53548);
            i(30282);
            var s = i(58390);
            let r = (e) => {
                let t = (0, s.usePathname)(),
                    [i, r] = (0, n.useState)(!1);
                ((0, n.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, n.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), r(!0));
                    }, [e, i, t]));
            };
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        44084: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => r });
            var n = i(23877),
                s = i(74021);
            class r extends s.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= n.c.INFO && this.logToConsole(n.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= n.c.DEBUG && this.logToConsole(n.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= n.c.TRACE && this.logToConsole(n.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= n.c.WARNING && this.logToConsole(n.c.WARNING, e, t), this.sendToErrorBooster(n.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= n.c.ERROR && this.logToConsole(n.c.ERROR, e, t), this.sendToErrorBooster(n.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(n.c.INFO, e, t);
                }
                logToConsole(e, t, i) {
                    if (this.disableLogToConsole) return;
                    let s = n.Q[e];
                    console[s](...this.formatMessage(e, t, i));
                }
                sendToErrorBooster(e, t, i) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: i ? this.obfuscateData({ ...this.additionalData, ...i }) : {} } });
                }
            }
        },
        45383: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => r });
            var n = i(67174);
            let s = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                r = function (e, t) {
                    for (var i = arguments.length, r = Array(i > 2 ? i - 2 : 0), a = 2; a < i; a++) r[a - 2] = arguments[a];
                    let [l] = r,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != l ? l : {}), options: e }),
                        d = {},
                        { href: u } = (0, n.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(s)) {
                        let { href: i } = (0, n.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = i;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46511: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => d });
            var n = i(27794),
                s = i(53548),
                r = i(72542),
                a = i(83602),
                l = i(21424),
                o = i(95330);
            let c = (0, s.cache)(async (e) => (0, o.M)(e, o.X)),
                d = async (e) => {
                    let t = (e || a.E.getDefaultLocale()).language,
                        i = (0, l.k)(r.pE[r.cy], t),
                        s = await c(i);
                    return (e, t) => {
                        let r = null == s ? void 0 : s[e.id],
                            a = '';
                        return ((Array.isArray(r) || 'string' == typeof r) && (a = new n.S(r, i).format(t)), Array.isArray(a) ? a.join('') : a);
                    };
                };
        },
        46646: (e, t, i) => {
            var n = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function s(e) {
                if (!i.o(n, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = n[e],
                    s = t[0];
                return i.e(t[1]).then(() => i.t(s, 19));
            }
            ((s.keys = () => Object.keys(n)), (s.id = 46646), (e.exports = s));
        },
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => n });
            let n = (e) => e.map((e) => e.name).join(', ');
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            let n = (e) => {
                var t, i, n, s, r, a;
                let l = null == (t = e.available) || t,
                    o = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((l = null == (r = null == (n = e.contentRestrictions) ? void 0 : n.available) || r),
                        (o = null != (a = null == (s = e.contentRestrictions) ? void 0 : s.disclaimers) ? a : [])),
                    { available: l, disclaimers: o }
                );
            };
        },
        53073: (e, t, i) => {
            'use strict';
            function n() {
                return { appId: '117328825040925' };
            }
            i.d(t, { k: () => n });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var n = i(88800),
                s = i(53548),
                r = i(50987),
                a = i(17392),
                l = i(96817),
                o = i(52300),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: s,
                            radius: d,
                            iconSize: u,
                            disabled: h,
                            onClick: m,
                            iconClassName: g,
                            className: p,
                            forwardRef: f,
                            style: _,
                            children: v,
                        } = e,
                        { formatMessage: x } = (0, r.A)(),
                        y = x({ id: 'trailer.button-aria-label' });
                    return (0, n.jsx)(l.$, {
                        className: p,
                        color: 'secondary',
                        radius: d,
                        size: s,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': y,
                        onClick: m,
                        ref: f,
                        icon: (0, n.jsx)(o.I, { variant: 'trailer', size: u, className: g }),
                        disabled: h,
                        'data-intersection-property-id': c.N,
                        style: _,
                        'data-test-id': a.S7.TRAILER_BUTTON,
                        children: v,
                    });
                },
                u = (0, s.forwardRef)((e, t) => (0, n.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => C });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(45149),
                o = i(4638),
                c = i(29993),
                d = i(52073),
                u = i(5407),
                h = i(9618),
                m = i(4795),
                g = i(55693),
                p = i(7123),
                f = i(72288),
                _ = i(8990),
                v = i(50987),
                x = i(47580),
                y = i(95993),
                b = i(27157),
                k = i.n(b);
            let C = (0, r.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: r,
                        meta: b,
                        beforeBlock: C,
                        controls: T,
                        playButtonCellRender: S,
                        withLightning: E,
                        isPlaying: w,
                        isCurrent: A,
                        togglePlay: I,
                        restartPlay: O,
                        onPlayClick: N,
                        playButtonIconSize: L,
                        skipFreemiumCloseListeningPaywall: j = !1,
                        ...R
                    } = e,
                    { shouldShowBuySubscriptionModal: M, showBuySubscriptionModal: D } = (0, h.q)(),
                    {
                        track: P,
                        fullscreenPlayer: z,
                        settings: { isMobile: U },
                        album: F,
                        albumCPA: { isPlusCPAPlayerBarEnabled: W },
                        paywall: { modal: B },
                    } = (0, f.g)(),
                    H = (0, l.D)(),
                    $ = (0, o.g)(),
                    Y = (0, u.P)(),
                    G = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: n } = (0, v.A)();
                        return ((e, t, i) => {
                            var n;
                            let { withLightning: s } = t,
                                r = (0, x.j)(null != (n = e.artists) ? n : []);
                            return e.isAvailable
                                ? [r, e.title, e.version, s && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(r, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i }, n);
                    })({ withLightning: E, track: r }),
                    K = ((e) => {
                        let { sonataState: t } = (0, f.g)(),
                            i = t.status === p.MT.LOADING_MEDIA_SOURCE || t.status === p.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let n = t.entityMeta.entityId;
                            return i && n === e;
                        }
                        return i;
                    })(r.entityId),
                    V = W(F.id, null == (t = F.meta) ? void 0 : t.isNonMusic),
                    q = r.isAvailable && M && !V,
                    X = (0, m.N)(),
                    Z = r.isAvailable && X && !V && !j,
                    J = (0, y.w)({ track: r, callback: I }),
                    Q = (0, c.c)(() => {
                        P.open({ trackId: r.id, albumId: r.albumId });
                    }),
                    ee = (0, y.w)({ track: r, callback: Q }),
                    { sendPlaySearchFeedback: et } = (0, g.z)(),
                    [ei, en] = (0, a.useState)(!1),
                    es = (0, c.c)(() => {
                        if (!Y()) {
                            if (q) return void D();
                            if (Z) return void B.open();
                            (ei || w || (en(!0), null == et || et()), J(), w || $(), null == N || N(!w));
                        }
                    }),
                    er = (0, c.c)(() => {
                        if (w) return void O();
                        es();
                    }),
                    ea = (0, c.c)((e) => {
                        if (!r.isAvailable && !r.hasModalAccess) {
                            (M && r.isAvailableOnlyForPlus && D(), X && r.isAvailableOnlyForPlus && B.open());
                            return;
                        }
                        if (q) return void D();
                        let t = !U && (2 === e.detail || (1 === e.detail && r.hasTrackLink && !z.isOpened));
                        return Z && !t
                            ? void B.open()
                            : ((0, d.P)(e, k().ripple), U)
                              ? void es()
                              : 2 === e.detail
                                ? void er()
                                : void (1 === e.detail && r.hasTrackLink && !z.isOpened && (ee(), Z && B.open()));
                    }),
                    el = null == S ? void 0 : S({ onPlayButtonClick: es, isPlaying: w, isCurrent: A, isLoading: K, playButtonIconSize: L });
                return (0, n.jsxs)(_.C, {
                    ref: H,
                    'aria-label': G,
                    // for PulseSync WebHost: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': r.id,
                    // for PulseSync WebHost: END publish the track ID on the native track DOM element for addons
                    onClick: ea,
                    className: (0, s.$)(k().root, { [k().root_disabled]: !r.isAvailable, [k().root_current]: A && U }, i),
                    ...R,
                    children: [C, el, b, T],
                });
            });
        },
        56949: (e, t, i) => {
            'use strict';
            i.d(t, { Te: () => C, XW: () => T });
            var n = i(53548),
                s = i(53405);
            function r(e, t, i) {
                let n,
                    s = i.initialDeps ?? [];
                function r() {
                    var r, a, l, o;
                    let c, d;
                    i.key && (null == (r = i.debug) ? void 0 : r.call(i)) && (c = Date.now());
                    let u = e();
                    if (!(u.length !== s.length || u.some((e, t) => s[t] !== e))) return n;
                    if (
                        ((s = u),
                        i.key && (null == (a = i.debug) ? void 0 : a.call(i)) && (d = Date.now()),
                        (n = t(...u)),
                        i.key && (null == (l = i.debug) ? void 0 : l.call(i)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - d) * 100) / 100,
                            n = t / 16,
                            s = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${s(t, 5)} /${s(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * n, 120))}deg 100% 31%);`,
                            null == i ? void 0 : i.key,
                        );
                    }
                    return (null == (o = null == i ? void 0 : i.onChange) || o.call(i, n), n);
                }
                return (
                    (r.updateDeps = (e) => {
                        s = e;
                    }),
                    r
                );
            }
            function a(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, i) => {
                    let n;
                    return function (...s) {
                        (e.clearTimeout(n), (n = e.setTimeout(() => t.apply(this, s), i)));
                    };
                },
                o = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        i = Math.min(e.endIndex + e.overscan, e.count - 1),
                        n = [];
                    for (let e = t; e <= i; e++) n.push(e);
                    return n;
                },
                d = (e, t) => {
                    let i = e.scrollElement;
                    if (!i) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let s = (e) => {
                        let { width: i, height: n } = e;
                        t({ width: Math.round(i), height: Math.round(n) });
                    };
                    if ((s(i.getBoundingClientRect()), !n.ResizeObserver)) return () => {};
                    let r = new n.ResizeObserver((t) => {
                        let n = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void s({ width: t.inlineSize, height: t.blockSize });
                            }
                            s(i.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(n) : n();
                    });
                    return (
                        r.observe(i, { box: 'border-box' }),
                        () => {
                            r.unobserve(i);
                        }
                    );
                },
                u = { passive: !0 },
                h = (e, t) => {
                    let i = e.scrollElement;
                    if (!i) return;
                    let n = () => {
                        t({ width: i.innerWidth, height: i.innerHeight });
                    };
                    return (
                        n(),
                        i.addEventListener('resize', n, u),
                        () => {
                            i.removeEventListener('resize', n);
                        }
                    );
                },
                m = 'undefined' == typeof window || 'onscrollend' in window,
                g = (e, t) => {
                    let i = e.scrollElement;
                    if (!i) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let s = 0,
                        r =
                            e.options.useScrollendEvent && m
                                ? () => void 0
                                : l(
                                      n,
                                      () => {
                                          t(s, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        a = (n) => () => {
                            let { horizontal: a, isRtl: l } = e.options;
                            ((s = a ? i.scrollLeft * ((l && -1) || 1) : i.scrollTop), r(), t(s, n));
                        },
                        o = a(!0),
                        c = a(!1);
                    (c(), i.addEventListener('scroll', o, u));
                    let d = e.options.useScrollendEvent && m;
                    return (
                        d && i.addEventListener('scrollend', c, u),
                        () => {
                            (i.removeEventListener('scroll', o), d && i.removeEventListener('scrollend', c));
                        }
                    );
                },
                p = (e, t) => {
                    let i = e.scrollElement;
                    if (!i) return;
                    let n = e.targetWindow;
                    if (!n) return;
                    let s = 0,
                        r =
                            e.options.useScrollendEvent && m
                                ? () => void 0
                                : l(
                                      n,
                                      () => {
                                          t(s, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        a = (n) => () => {
                            ((s = i[e.options.horizontal ? 'scrollX' : 'scrollY']), r(), t(s, n));
                        },
                        o = a(!0),
                        c = a(!1);
                    (c(), i.addEventListener('scroll', o, u));
                    let d = e.options.useScrollendEvent && m;
                    return (
                        d && i.addEventListener('scrollend', c, u),
                        () => {
                            (i.removeEventListener('scroll', o), d && i.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t, i) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[i.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[i.options.horizontal ? 'width' : 'height']);
                },
                _ = (e, { adjustments: t = 0, behavior: i }, n) => {
                    var s, r;
                    null == (r = null == (s = n.scrollElement) ? void 0 : s.scrollTo) || r.call(s, { [n.options.horizontal ? 'left' : 'top']: e + t, behavior: i });
                },
                v = (e, { adjustments: t = 0, behavior: i }, n) => {
                    var s, r;
                    null == (r = null == (s = n.scrollElement) ? void 0 : s.scrollTo) || r.call(s, { [n.options.horizontal ? 'left' : 'top']: e + t, behavior: i });
                };
            class x {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var i;
                                    (null == (i = t()) || i.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var i;
                                    return null == (i = t()) ? void 0 : i.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var i;
                                    return null == (i = t()) ? void 0 : i.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, i]) => {
                                void 0 === i && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: o,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: f,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, i;
                            null == (i = (t = this.options).onChange) || i.call(t, this, e);
                        }),
                        (this.maybeNotify = r(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let i = new Map(),
                                n = new Map();
                            for (let s = t - 1; s >= 0; s--) {
                                let t = e[s];
                                if (i.has(t.lane)) continue;
                                let r = n.get(t.lane);
                                if ((null == r || t.end > r.end ? n.set(t.lane, t) : t.end < r.end && i.set(t.lane, !0), i.size === this.options.lanes)) break;
                            }
                            return n.size === this.options.lanes
                                ? Array.from(n.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = r(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, i, n, s) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: i, getItemKey: n, enabled: s }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = r(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: i, getItemKey: n, enabled: s }, r) => {
                                if (!s) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let a = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, a);
                                for (let s = a; s < e; s++) {
                                    let e = n(s),
                                        a = 1 === this.options.lanes ? l[s - 1] : this.getFurthestMeasurement(l, s),
                                        o = a ? a.end + this.options.gap : t + i,
                                        c = r.get(e),
                                        d = 'number' == typeof c ? c : this.options.estimateSize(s),
                                        u = o + d,
                                        h = a ? a.lane : s % this.options.lanes;
                                    l[s] = { index: s, start: o, size: d, end: u, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = r(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, i, n) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: i, lanes: n }) {
                                              let s = e.length - 1,
                                                  r = y(0, s, (t) => e[t].start, i),
                                                  a = r;
                                              if (1 === n) for (; a < s && e[a].end < i + t;) a++;
                                              else if (n > 1) {
                                                  let l = Array(n).fill(0);
                                                  for (; a < s && l.some((e) => e < i + t);) {
                                                      let t = e[a];
                                                      ((l[t.lane] = t.end), a++);
                                                  }
                                                  let o = Array(n).fill(i + t);
                                                  for (; r > 0 && o.some((e) => e >= i);) {
                                                      let t = e[r];
                                                      ((o[t.lane] = t.start), r--);
                                                  }
                                                  ((r = Math.max(0, r - (r % n))), (a = Math.min(s, a + (n - 1 - (a % n)))));
                                              }
                                              return { startIndex: r, endIndex: a };
                                          })({ measurements: e, outerSize: t, scrollOffset: i, lanes: n })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = r(
                            () => {
                                let e = null,
                                    t = null,
                                    i = this.calculateRange();
                                return (
                                    i && ((e = i.startIndex), (t = i.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, i, n, s) => (null === n || null === s ? [] : e({ startIndex: n, endIndex: s, overscan: t, count: i })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                i = e.getAttribute(t);
                            return i ? parseInt(i, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let i = this.indexFromElement(e),
                                n = this.measurementsCache[i];
                            if (!n) return;
                            let s = n.key,
                                r = this.elementsCache.get(s);
                            (r !== e && (r && this.observer.unobserve(r), this.observer.observe(e), this.elementsCache.set(s, e)),
                                e.isConnected && this.resizeItem(i, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let i = this.measurementsCache[e];
                            if (!i) return;
                            let n = t - (this.itemSizeCache.get(i.key) ?? i.size);
                            0 !== n &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(i, n, this)
                                    : i.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += n), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(i.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(i.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = r(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let i = [];
                                for (let n = 0, s = e.length; n < s; n++) {
                                    let s = t[e[n]];
                                    i.push(s);
                                }
                                return i;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return a(t[y(0, t.length - 1, (e) => a(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, i = 0) => {
                            let n = this.getSize(),
                                s = this.getScrollOffset();
                            ('auto' === t && (t = e >= s + n ? 'end' : 'start'), 'center' === t ? (e += (i - n) / 2) : 'end' === t && (e -= n));
                            let r = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[r]
                                            : this.scrollElement[r]
                                        : 0) - n,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let i = this.measurementsCache[e];
                            if (!i) return;
                            let n = this.getSize(),
                                s = this.getScrollOffset();
                            if ('auto' === t)
                                if (i.end >= s + n - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(i.start <= s + this.options.scrollPaddingStart)) return [s, t];
                                    t = 'start';
                                }
                            let r = 'end' === t ? i.end + this.options.scrollPaddingEnd : i.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(r, t, i.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: i } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === i && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: i }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: i } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === i && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let n = this.getOffsetForIndex(e, t);
                            if (!n) return;
                            let [s, r] = n;
                            (this._scrollToOffset(s, { adjustments: void 0, behavior: i }),
                                'smooth' !== i &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = a(this.getOffsetForIndex(e, r));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: r, behavior: i });
                                        } else this.scrollToIndex(e, { align: r, behavior: i });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                i = this.getMeasurements();
                            if (0 === i.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = i[i.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    n = i.length - 1;
                                for (; n > 0 && e.some((e) => null === e);) {
                                    let t = i[n];
                                    (null === e[t.lane] && (e[t.lane] = t.end), n--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: i }) => {
                            this.options.scrollToFn(e, { behavior: i, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let y = (e, t, i, n) => {
                    for (; e <= t;) {
                        let s = ((e + t) / 2) | 0,
                            r = i(s);
                        if (r < n) e = s + 1;
                        else {
                            if (!(r > n)) return s;
                            t = s - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                b = 'undefined' != typeof document ? n.useLayoutEffect : n.useEffect;
            function k(e) {
                let t = n.useReducer(() => ({}), {})[1],
                    i = {
                        ...e,
                        onChange: (i, n) => {
                            var r;
                            (n ? (0, s.flushSync)(t) : t(), null == (r = e.onChange) || r.call(e, i, n));
                        },
                    },
                    [r] = n.useState(() => new x(i));
                return (r.setOptions(i), b(() => r._didMount(), []), b(() => r._willUpdate()), r);
            }
            function C(e) {
                return k({ observeElementRect: d, observeElementOffset: g, scrollToFn: v, ...e });
            }
            function T(e) {
                return k({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: p,
                    scrollToFn: _,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        57297: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => r });
            var n = i(35412),
                s = i(83602);
            function r(e) {
                let { ogTitle: t, ogDescription: i, fullUrl: r, locale: a, ogImage: l, siteName: o, ogType: c, customImage: d } = e,
                    u = l ? { url: (0, n.lU)(l, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: i,
                    url: r,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (a || s.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var n = i(88800);
            i(30282);
            var s = i(11006),
                r = i.n(s);
            let a = (e) => {
                let { children: t } = e;
                return (0, n.jsx)('footer', { className: r().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => s });
            var n = i(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: s, userRegion: r } = e;
                return 'ru' === r && t(n.z.WebNextFooterDisclaimer, 'on') ? i() : s();
            };
        },
        63512: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => a });
            var n = i(53548),
                s = i(94144),
                r = i(67174);
            let a = (e) => {
                var t;
                let { setDeeplink: i } = null != (t = (0, s.P)()) ? t : {};
                (0, n.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, r.u)('/artist/:artistId', { params: { artistId: e } });
                        null == i || i(t);
                    }
                    return () => {
                        null == i || i(null);
                    };
                }, [e, i]);
            };
        },
        65338: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => m });
            var n = i(88800),
                s = i(53548),
                r = i(62939),
                a = i(92009),
                l = i(67890),
                o = i(7356),
                c = i(32384),
                d = i(19025);
            let u = new WeakMap();
            class h {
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
                    let i =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                i = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                n = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                i();
                                            } finally {
                                                ((t = !1), e.length > 0 && n());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (i(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), n());
                                },
                            };
                        })();
                    (u.set(t, i), (this.queue = i));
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
            let m = (0, a.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...i }) => {
                    let a = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === o.DomainObjectType.NonApplicable))))(
                            i,
                        ),
                        [m, g] = (0, s.useState)(() => {
                            let e = new h(a.createScreenSession().screenViewUuid, a);
                            return { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: i, to: n }) => {
                            let { hash: r } = (0, d.g)(),
                                a = (0, s.useRef)(void 0);
                            (0, s.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === a.current) {
                                    let { href: e, search: t } = window.location;
                                    a.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let s = a.current;
                                s &&
                                    i &&
                                    r &&
                                    ((a.current = null),
                                    (0, c.ID)(e, {
                                        pageId: o.AppScreen.Link,
                                        from: o.AppScreen.Link,
                                        to: n,
                                        hash: r,
                                        deepLink: s,
                                        entityType: o.EntityTypes.Deeplink,
                                        entityId: o.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, r, i, n]);
                        })({ client: a, enabled: t, isScreenReady: u, to: i.pageId }),
                        m.client !== a || m.input.pageId !== i.pageId || m.input.skeletonId !== i.skeletonId)
                    ) {
                        let t = new h(a.createScreenSession().screenViewUuid, a),
                            s = { client: a, input: i, isReady: u, scope: u ? a.createScreenScope(i, t) : null, session: t };
                        return (g(s), (0, n.jsx)(r.k, { value: s, children: e }));
                    }
                    if (
                        m.isReady !== u ||
                        m.input.mainObjectType !== i.mainObjectType ||
                        m.input.mainObjectId !== i.mainObjectId ||
                        m.input.displayReasonId !== i.displayReasonId ||
                        m.input.pageIdForFrom !== i.pageIdForFrom ||
                        m.input.pagePlacement !== i.pagePlacement ||
                        m.input.pageStyle !== i.pageStyle
                    ) {
                        let t = { ...m, input: i, isReady: u, scope: u ? a.createScreenScope(i, m.session) : null };
                        return (g(t), (0, n.jsx)(r.k, { value: t, children: e }));
                    }
                    return (0, n.jsx)(r.k, { value: m, children: e });
                },
            );
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => l });
            var n = i(4086),
                s = i(41928),
                r = i(44084);
            let a = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof r.r) return e;
                        let t = a.get(e);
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
                        return (a.set(e, i), i);
                    })((0, s.N)().get(n.Zf));
        },
        72542: (e, t, i) => {
            'use strict';
            i.d(t, { Xn: () => r, cy: () => s, pE: () => n });
            let n = {
                    yandex: {
                        regions: ['RU', 'BY', 'KZ', 'UZ', 'KG'],
                        regionLangs: {
                            RU: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            BY: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                            KZ: { langs: ['kk', 'en', 'ru', 'uz'], defaultLang: 'kk' },
                            UZ: { langs: ['uz', 'en', 'ru', 'kk'], defaultLang: 'uz' },
                            KG: { langs: ['ru', 'en', 'uz', 'kk'], defaultLang: 'ru' },
                        },
                        langs: ['ru', 'en', 'uz', 'kk'],
                        defaultLang: 'ru',
                    },
                    yango: {
                        regions: ['AE', 'BH', 'EG', 'IQ', 'JO', 'KW', 'OM', 'QA', 'SA'],
                        regionLangs: {
                            AE: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            BH: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            EG: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            IQ: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            JO: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            KW: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            OM: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            QA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                            SA: { langs: ['ar', 'en'], defaultLang: 'ar' },
                        },
                        langs: ['en', 'ar'],
                        defaultLang: 'en',
                    },
                },
                s = 'yandex',
                r = 'ru-RU';
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => R });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(50987),
                o = i(7356),
                c = i(17392),
                d = i(29993),
                u = i(52300),
                h = i(17610),
                m = i(29504),
                g = i(42174),
                p = i(96817);
            let f = (e) => {
                let { className: t, variant: i = 'text', onClick: s, iconClassName: r, iconSize: o, size: d = 's', ariaLabel: h } = e,
                    { formatMessage: m } = (0, l.A)(),
                    g = null != h ? h : m({ id: 'play-queue.delete-from-queue' }),
                    f = (0, a.useCallback)(
                        (e) => {
                            (null == s || s(), e.stopPropagation());
                        },
                        [s],
                    );
                return (0, n.jsx)(p.$, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: d,
                    radius: 'round',
                    'aria-label': g,
                    onClick: f,
                    icon: (0, n.jsx)(u.I, { size: o, className: r, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var _ = i(5407),
                v = i(57934),
                x = i(55693),
                y = i(72288),
                b = i(49738),
                k = i(56446),
                C = i(64546),
                T = i(29831),
                S = i(30123),
                E = i(54965),
                w = i(1829),
                A = i(82092),
                I = i.n(A),
                O = i(79262),
                N = i(41867),
                L = i.n(N);
            let j = (0, r.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, l.A)();
                    return t.isDownloaded
                        ? (0, n.jsx)(u.I, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, n.jsx)(O.A, { value: t.downloadingProgress, size: 16, className: L().downloadingProgress, progressBarClassName: L().progress })
                          : null;
                }),
                R = (0, r.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: r,
                            withLightning: p,
                            ignoreDislikedStyles: A,
                            onLikeClick: O,
                            utmLink: N,
                            withSecondaryColor: L,
                            handleRemove: R,
                            withTrailer: M = !0,
                            likeIconSize: D = 'xxs',
                            removeButtonAriaLabel: P,
                            hideControls: z,
                        } = e,
                        { user: U, trailer: F } = (0, y.g)(),
                        { formatMessage: W } = (0, l.A)(),
                        { sendLikeSearchFeedback: B } = (0, x.z)(),
                        [H, $] = (0, a.useState)(!1),
                        [Y, G] = (0, a.useState)(!1),
                        K = (0, _.P)(),
                        V = (0, g.K)(r),
                        {
                            duration: q,
                            lightning: X,
                            ugc: Z,
                        } = ((e, t, i) => {
                            var n;
                            let { withLightning: s, isUGC: r } = t,
                                a = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / S.k7);
                                              return (0, E.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== a ? { text: a, ariaLabel: (0, T.j)(Math.round((null != (n = e.durationMs) ? n : 0) / 1e3), i) } : null,
                                lightning: s ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: r ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(r, { withLightning: p, isUGC: r.isUGC }, W),
                        J = (0, v.F)(),
                        Q = U.hasPlus,
                        ee = !r.isRemoved && r.isAvailable && !z,
                        et = (0, d.c)(async () => {
                            (H || r.isLiked || ($(!0), null == B || B()), await V(), null == O || O(r.isLiked));
                        }),
                        ei = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        en = (0, d.c)((e) => {
                            if ((e.stopPropagation(), K())) return void e.preventDefault();
                            (F.openTrackTrailer(r.id), J(o.DomainObjectType.Track, r.id));
                        }),
                        es = (0, a.useMemo)(() => {
                            if (ee)
                                return (0, n.jsx)('div', {
                                    onClick: ei,
                                    children: (0, n.jsx)(w._, {
                                        track: r,
                                        open: Y,
                                        onOpenChange: G,
                                        placement: 'bottom',
                                        icon: (0, n.jsx)(u.I, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: N,
                                        className: (0, s.$)(I().contextMenu, { [I().contextMenu_visible]: Y }),
                                        handleRemove: R,
                                        withTrailer: M,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [ei, R, Y, ee, M, r, N]);
                    return (0, n.jsxs)('div', {
                        className: (0, s.$)(I().root, I().controls, i, {
                            [I().controls_dislikedControls]: r.isDisliked,
                            [I().controls_dislikedColors]: r.isDisliked && !A,
                            [I().controls_disabled]: !r.isAvailable,
                            [I().root_withSecondaryColor]: L,
                        }),
                        children: [
                            X && (0, n.jsx)(u.I, { 'aria-label': X.label, size: 'xxs', className: I().lightning, variant: 'lightning' }),
                            Z &&
                                (0, n.jsxs)(h.m_, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, n.jsx)(u.I, {
                                            'aria-label': Z.label,
                                            size: 'xxs',
                                            className: I().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, n.jsx)(h.ZI, { children: Z.label }),
                                    ],
                                }),
                            Q && (0, n.jsx)('div', { className: (0, s.$)(I().item, I().downloadIcon), children: (0, n.jsx)(j, { track: r }) }),
                            R && !z && (0, n.jsx)(f, { size: 'xs', iconSize: 'xxs', className: (0, s.$)(I().item, I().removeButton), onClick: R, ariaLabel: P }),
                            ee &&
                                (0, n.jsx)(C.WithOffline, {
                                    fallback: (0, n.jsx)(b.c, {
                                        size: 'xs',
                                        iconSize: D,
                                        className: (0, s.$)(I().item, I().likeIcon),
                                        isLiked: r.isLiked,
                                        onClick: et,
                                        disabled: !U.isAuthorized,
                                    }),
                                }),
                            (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                r.isAvailable &&
                                (0, n.jsx)(C.WithOffline, {
                                    fallback: (0, n.jsx)(k.k, {
                                        className: (0, s.$)(I().item, I().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: en,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, n.jsxs)('div', {
                                className: (0, s.$)(I().item, I().contextMenuWrapper),
                                children: [
                                    null !== q &&
                                        (0, n.jsx)(m.HL, {
                                            variant: 'span',
                                            className: (0, s.$)(I().duration, { [I().duration_hidden]: Y && ee }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': q.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, n.jsx)('span', { 'aria-hidden': 'true', children: q.text }),
                                        }),
                                    es,
                                ],
                            }),
                        ],
                    });
                });
        },
        74021: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => o });
            var n = i(14567),
                s = i(243),
                r = i(62151),
                a = i(33396);
            let l = () => 'SECRET';
            class o {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: i }) {
                    ((this.maxLogLevel = t), (this.secureFields = i), (this.additionalData = e));
                }
                formatMessage(e, t, i = {}, s) {
                    let r,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        o = (0, a.A)({ ...this.additionalData, ...i });
                    return (Object.keys(o).length && (r = this.obfuscateData(o)), s) ? `${l} ${n(r)}` : [l, r];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, s.A)(e, t) && (0, r.A)(e, t, l());
                    return e;
                }
            }
        },
        77863: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => n });
            var n = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        79418: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => f });
            var n = i(88800),
                s = i(65724),
                r = i(61013),
                a = i(53548);
            let l = (e) => {
                    let { style: t, forwardRef: i, context: s, ...r } = e,
                        a = (null == s ? void 0 : s.listAriaLabel) || void 0,
                        l = (null == s ? void 0 : s.listRole) || 'region';
                    return (0, n.jsx)('div', { 'aria-labelledby': 'virtual-grid-header', role: l, 'aria-label': a, style: { ...t }, ref: i, ...r });
                },
                o = (0, a.forwardRef)((e, t) => (0, n.jsx)(l, { forwardRef: t, ...e }));
            var c = i(16434),
                d = i.n(c);
            let u = (e) => {
                    let { style: t, forwardRef: i, withFooter: r, withHeader: a, withForceScroll: l, ...o } = e;
                    return (0, n.jsx)('div', {
                        className: (0, s.$)(d().scroller, { [d().scroller_withFooter]: r, [d().scroller_withHeader]: a, [d().scroller_withForceScroll]: l }),
                        style: { ...t },
                        ref: i,
                        ...o,
                        tabIndex: -1,
                    });
                },
                h = (0, a.forwardRef)((e, t) => (0, n.jsx)(u, { forwardRef: t, ...e }));
            var m = i(55482),
                g = i(75151);
            let p = (e) => {
                    let {
                            pageSize: t,
                            onPageHandler: i,
                            onRangeHandler: s,
                            debounceDurationInMs: r = 100,
                            totalCount: l = 0,
                            shouldTriggerRangeChangedOn: o = [],
                            endReached: c,
                            virtuosoRef: d,
                            ...u
                        } = e,
                        [h, p] = (0, a.useState)(null),
                        f = (0, a.useMemo)(
                            () =>
                                (0, m.A)((e) => {
                                    if ((null == s || s(e), o.length > 0 && p(e), t && i)) {
                                        let n = Math.floor(e.endIndex / t) + 1,
                                            s = Math.floor(e.startIndex / t);
                                        for (let e = s; e < n; e++) i(e);
                                    }
                                }, r),
                            [r, s, t, i, o],
                        );
                    (0, a.useEffect)(() => {
                        o.length > 0 && h && f(h);
                    }, o);
                    let _ = (0, a.useMemo)(() => {
                        if (c)
                            return (0, m.A)((e) => {
                                c(e);
                            }, r);
                    }, [c, r]);
                    return (0, n.jsx)(g.sN, { ref: d, rangeChanged: f, totalCount: l, endReached: _, ...u });
                },
                f = (e) => {
                    let {
                            className: t,
                            customComponents: i,
                            onGetDataByPage: l,
                            onGetDataByRange: c,
                            itemClassName: u,
                            itemContentCallback: m,
                            listClassName: g,
                            overscan: f = 700,
                            pageSize: _ = 20,
                            totalCount: v,
                            totalRequests: x,
                            debounceDurationInMs: y,
                            initialItemCount: b,
                            minInitialItemCount: k = 20,
                            handleRef: C,
                            alwaysShowScrollbar: T = !1,
                            testId: S,
                            isMobileLayout: E = !1,
                            shouldTriggerRangeChangedOn: w,
                            ...A
                        } = e,
                        [I, O] = (0, a.useState)(!1),
                        N = (0, a.useMemo)(
                            () =>
                                (0, r.A)((e) => {
                                    O(e);
                                }, 100),
                            [],
                        ),
                        L = (0, a.useMemo)(() => {
                            var e, t;
                            return E
                                ? {
                                      Scroller: h,
                                      List: null != (e = null == i ? void 0 : i.List) ? e : o,
                                      Item: null == i ? void 0 : i.Item,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  }
                                : {
                                      Scroller: h,
                                      List: null != (t = null == i ? void 0 : i.List) ? t : o,
                                      Item: null == i ? void 0 : i.Item,
                                      Header: null == i ? void 0 : i.Header,
                                      Footer: null == i ? void 0 : i.Footer,
                                      ScrollSeekPlaceholder: null == i ? void 0 : i.ScrollSeekPlaceholder,
                                  };
                        }, [i, x, E]),
                        j = b ? Math.min(b, k) : void 0;
                    return (0, n.jsxs)('div', {
                        className: (0, s.$)(d().root, { [d().root_scrolling]: I || T, [d().root_notScrolling]: !I && !T }, t),
                        'data-test-id': S,
                        children: [
                            E && (null == i ? void 0 : i.Header) && i.Header(),
                            (0, n.jsx)(p, {
                                overscan: f,
                                components: L,
                                listClassName: g,
                                itemClassName: u,
                                isScrolling: N,
                                itemContent: m,
                                scrollerRef: C,
                                totalCount: v,
                                pageSize: _,
                                onPageHandler: l,
                                onRangeHandler: c,
                                debounceDurationInMs: y,
                                initialItemCount: j,
                                shouldTriggerRangeChangedOn: w,
                                ...A,
                            }),
                            E && (null == i ? void 0 : i.Footer) && i.Footer(),
                        ],
                    });
                };
        },
        81685: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => s });
            var n = i(29201);
            let s = (e) => {
                var t, i;
                return e
                    ? {
                          id: Number(e.id),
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
                                            disclaimers: (0, n.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (i = e.isAvailable) || i, disclaimers: (0, n.H)(e.disclaimers) },
                      }
                    : { id: 0, name: '', various: !1, decomposed: [], contentRestrictions: { available: !1, disclaimers: [] } };
            };
        },
        82092: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'CommonControlsBar_root__N8b0F',
                root_withSecondaryColor: 'CommonControlsBar_root_withSecondaryColor__4Y1P_',
                item: 'CommonControlsBar_item__qGErG',
                contextMenu: 'CommonControlsBar_contextMenu__EAq_c',
                contextMenu_visible: 'CommonControlsBar_contextMenu_visible__M0ry0',
                contextMenuWrapper: 'CommonControlsBar_contextMenuWrapper__XjkaL',
                lightning: 'CommonControlsBar_lightning__o7wrY',
                ugcIcon: 'CommonControlsBar_ugcIcon__OV0Cl',
                lightning_withOffset: 'CommonControlsBar_lightning_withOffset__LGvUS',
                duration: 'CommonControlsBar_duration__un38A',
                duration_hidden: 'CommonControlsBar_duration_hidden__noQ4S',
                alwaysVisibleDuration: 'CommonControlsBar_alwaysVisibleDuration__3V6gl',
                controls: 'CommonControlsBar_controls__QrogT',
                trailerIcon: 'CommonControlsBar_trailerIcon__ZHSBo',
                removeButton: 'CommonControlsBar_removeButton__35xHY',
                controls_disabled: 'CommonControlsBar_controls_disabled__0RmLo',
                explicitMark: 'CommonControlsBar_explicitMark__3I_Op',
                controls_dislikedControls: 'CommonControlsBar_controls_dislikedControls__mMjKC',
                likeIcon: 'CommonControlsBar_likeIcon__YqgZY',
                controls_dislikedColors: 'CommonControlsBar_controls_dislikedColors__h5lev',
                downloadIcon: 'CommonControlsBar_downloadIcon__2mM6m',
                popover: 'CommonControlsBar_popover__6bmNd',
            };
        },
        83418: (e, t, i) => {
            'use strict';
            function n(e) {
                let { host: t, url: i } = e;
                return i || (t ? 'https://'.concat(t, '/meta/home.png') : '');
            }
            i.d(t, { v: () => n });
        },
        83602: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var n = i(9519),
                s = i(72542),
                r = i(21424),
                a = i(4653);
            let l = (e) => a.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = i(1220);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var d = i(95330);
            class u {
                static getDefaultLocale() {
                    return new Intl.Locale(s.Xn);
                }
                getLocale() {
                    let e;
                    try {
                        e = new Intl.Locale(this.serverDetectedLocale).region;
                    } catch (t) {
                        e = u.getDefaultLocale().region;
                    }
                    return new Intl.Locale(this.language, { region: e });
                }
                getDefaultLanguage() {
                    return c((0, r.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, r.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, i, n;
                    let s = (0, r.k)(this.config, e);
                    s !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (i = this.storage) || i.set(s), null == (n = this.changeLanguageHandler) || n.onChangeLanguage(s));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, r.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, r.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: i, changeLanguageHandler: o, logger: c }) {
                    let d;
                    if (
                        ((0, n._)(this, 'language', void 0),
                        (0, n._)(this, 'storage', void 0),
                        (0, n._)(this, 'dictionary', void 0),
                        (0, n._)(this, 'config', void 0),
                        (0, n._)(this, 'logger', void 0),
                        (0, n._)(this, 'changeLanguageHandler', void 0),
                        (0, n._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = i),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = s.pE[s.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new a.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: l(navigator.languages.join()),
                            });
                        }
                    } else [d] = l(e) || [];
                    this.language = (0, r.k)(this.config, d);
                }
            }
        },
        85967: (e) => {
            e.exports = {
                root: 'ArtistTracksPage_root__ad3rI',
                footer: 'ArtistTracksPage_footer__KN2i_',
                scrollContainer: 'ArtistTracksPage_scrollContainer__9iO2g',
                important: 'ArtistTracksPage_important__iulth',
                content: 'ArtistTracksPage_content__6LJJd',
                shimmerItem: 'ArtistTracksPage_shimmerItem__136_r',
            };
        },
        86179: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { default: () => J }));
            var n = i(88800),
                s = i(58390),
                r = i(65724),
                a = i(84961),
                l = i(53548),
                o = i(50987),
                c = i(74648),
                d = i(7356),
                u = i(65338),
                h = i(17392),
                m = i(18593),
                g = i(29993),
                p = i(29504),
                f = i(99279),
                _ = i(69630),
                v = i(10829),
                x = i(91959),
                y = i(98427),
                b = i(84384),
                k = i(46422),
                C = i(44230),
                T = i(37670),
                S = i(6668),
                E = i(72288),
                w = i(98644),
                A = i(19998),
                I = i(86790),
                O = i(60266),
                N = i(93317),
                L = i(93015),
                j = i(79418),
                R = i(81685),
                M = i(30144),
                D = i(324),
                P = i(53073),
                z = i(83418),
                U = i(46511),
                F = i(57297),
                W = i(2218),
                B = i(77863),
                H = i(45383),
                $ = i(98774);
            async function Y(e, t) {
                var i, n, s;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let r = await (0, U.W)(t.locale),
                    a = r({ id: 'metadata.artist-tracks-title' }, { artistName: e.artist.name }),
                    l = r({ id: 'metadata.artist-tracks-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, $.G)(e.artist),
                    title: a,
                    description: l,
                    openGraph: (0, F.i)({
                        ogTitle: a,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (i = t.fullUrl) ? i : '',
                        locale: t.locale,
                        customImage: (0, z.v)({ host: t.host }),
                        siteName: r({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, W.H)({ cardType: B.W.SUMMARY_LARGE_IMAGE, title: a, description: l }),
                    facebook: (0, P.k)(),
                    appLinks: (0, D.X)({
                        additional: { ...t, url: null != (n = t.url) ? n : '', fullUrl: null != (s = t.fullUrl) ? s : '', host: t.host },
                        appName: r({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, H.S)('/artist/:artistId/tracks', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var G = i(27342),
                K = i(63512),
                V = i(85967),
                q = i.n(V);
            let X = (0, a.PA)((e) => {
                var t, i, a, D, P, z;
                let { artistId: U, preloadedArtist: F } = e,
                    {
                        artist: W,
                        sonataState: B,
                        settings: { isMobile: H },
                    } = (0, E.g)(),
                    { formatMessage: $ } = (0, o.A)(),
                    { from: V, utmLink: X } = (0, b.f)({ pageId: y.b.ARTIST_TRACKS, pageEntityId: U, contextType: m.K.Artist, contextId: U }),
                    { contentScrollRef: Z, setContentScrollRef: J } = (0, C.g)(),
                    Q = (0, k.W)(),
                    ee = (0, S.w)(),
                    et = (0, x.S)({ artist: null == (t = W.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                ((0, K.G)(U),
                    (0, l.useEffect)(() => {
                        var e;
                        (null == (e = W.meta) ? void 0 : e.artist.isUnsafeLegal) && et();
                    }, [null == (i = W.meta) ? void 0 : i.artist.isUnsafeLegal, et]),
                    (0, G._)(W, U),
                    (0, l.useEffect)(
                        () => () => {
                            W.fullTracksListSubpage.reset();
                        },
                        [W],
                    ),
                    W.fullTracksListSubpage.isNotFound && (0, s.notFound)(),
                    (0, T.J)(W.fullTracksListSubpage.isResolved));
                let ei = (0, l.useMemo)(() => ({ Footer: () => (0, n.jsx)(O.A, { children: (0, n.jsx)(I.w, { className: q().footer }) }) }), []),
                    en = (0, g.c)((e) => {
                        let t = [];
                        for (let n = e.startIndex; n <= e.endIndex; n++) {
                            var i;
                            let e = null == (i = W.fullTracksListSubpage.ids) ? void 0 : i[n];
                            !W.fullTracksListSubpage.getTrackByIndex(n) && e && t.push(e);
                        }
                        t.length && W.fullTracksListSubpage.getTracks({ trackIds: t });
                    }),
                    es = [];
                return (W.fullTracksListSubpage.isNeededToLoad && es.push(W.fullTracksListSubpage.getTracksIds({ artistId: U })),
                W.infoLoadingState.isNeededToLoad && es.push(W.getInfo({ artistId: U, preloadedArtist: F })),
                ((e) => {
                    var t;
                    let { fullscreenVideoPlayer: i } = (0, E.g)(),
                        n = null == e || null == (t = e.meta) ? void 0 : t.artist,
                        s = null == e ? void 0 : e.infoLoadingState.isLoading,
                        r = null == e ? void 0 : e.infoLoadingState.isRejected,
                        a = (0, l.useCallback)((e) => (r ? {} : n && !s ? Y({ artist: (0, R.E)(n) }, e) : void 0), [n, s, r]);
                    (0, M.C)(i.modal.isOpened ? null : a);
                })(W),
                es.length && (0, l.use)(Promise.allSettled(es)),
                W.fullTracksListSubpage.isRejected && !W.fullTracksListSubpage.isNotFound)
                    ? (0, n.jsx)(f.SomethingWentWrong, {})
                    : (null == (a = W.meta) ? void 0 : a.artist.isLegalRejected)
                      ? (0, n.jsx)(A.M, { data: W.meta.artist.resolvedModalData })
                      : (0, n.jsx)(u.a, {
                            shouldTrackIncomingDeeplink: !0,
                            pageId: d.AppScreen.ArtistScreen,
                            pageIdForFrom: y.b.ARTIST_TRACKS,
                            mainObjectId: U,
                            mainObjectType: d.DomainObjectType.Artist,
                            children: (0, n.jsx)(_.h, {
                                scrollElement: Z,
                                outerTitle: $({ id: 'page.artist-tracks-header' }, { artistName: W.commonSubPage.artistName }),
                                children: (0, n.jsxs)('div', {
                                    className: q().root,
                                    'data-test-id': h.Xk.artist.ARTIST_TRACKS_PAGE,
                                    children: [
                                        (0, n.jsx)(N.Y, {
                                            variant: N.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: Q.canBack,
                                            children: (0, n.jsx)(p.DZ, {
                                                variant: 'h1',
                                                weight: 'bold',
                                                size: 'xl',
                                                lineClamp: 1,
                                                children: (0, n.jsx)(c.A, {
                                                    id: 'page.artist-tracks-header',
                                                    values: { artistName: null == (D = W.meta) ? void 0 : D.artist.name },
                                                }),
                                            }),
                                        }),
                                        (0, n.jsx)(j.$, {
                                            className: (0, r.$)(q().scrollContainer, q().important),
                                            customComponents: ei,
                                            itemContentCallback: (e) => {
                                                let t = W.fullTracksListSubpage.getTrackByIndex(e),
                                                    i = $({ id: 'loading-messages.entity-is-loading' }, { entityName: $({ id: 'search-filters.track' }) });
                                                return t
                                                    ? (0, n.jsx)(v.K, {
                                                          track: t,
                                                          playContextParams: ee(e, {
                                                              contextData: { type: m.K.Artist, meta: { id: Number(U) }, from: V, utmLink: X },
                                                              queueParams: { index: e, entityId: t.id },
                                                              loadContextMeta: !0,
                                                              entitiesData: B.unloadedEntitiesDataFromModels,
                                                          }),
                                                      })
                                                    : (0, n.jsx)(L.D, { isActive: !0, 'aria-label': i, variant: w.X.PLAYLIST, className: q().shimmerItem });
                                            },
                                            totalCount: null != (z = null == (P = W.fullTracksListSubpage.ids) ? void 0 : P.length) ? z : 0,
                                            onGetDataByRange: en,
                                            pageSize: 20,
                                            listClassName: q().content,
                                            itemClassName: q().item,
                                            totalRequests: W.fullTracksListSubpage.tracks.size,
                                            handleRef: J,
                                            context: { listAriaLabel: $({ id: 'entity-names.artist-tracks-list' }) },
                                            isMobileLayout: H,
                                            useWindowScroll: H,
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
            var Z = i(21438);
            let J = () => {
                let e = (0, s.useSearchParams)().get('artistId');
                return ((e && (0, Z.L)(e)) || (0, s.notFound)(), (0, n.jsx)(X, { artistId: e }));
            };
        },
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => S });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(50987),
                l = i(30282),
                o = i(94144),
                c = (function (e) {
                    return (
                        (e.YANDEX = 'YANDEX'),
                        (e.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                        (e.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                        (e.AGREEMENT = 'AGREEMENT'),
                        (e.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                        (e.HELP = 'HELP'),
                        (e.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                        e
                    );
                })({});
            let d = (e, t, i) => {
                    switch (e) {
                        case c.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case c.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                        case c.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                        case c.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                        case c.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case c.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                        case c.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: i, tld: n, year: s } = e;
                    return {
                        year: s,
                        yandexMusic: { id: c.YANDEX, title: t({ id: 'footer.yandex-music' }), url: d(c.YANDEX, n, i) },
                        yandexProjects: { id: c.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: d(c.YANDEX_PROJECTS, n, i) },
                    };
                };
            var h = i(62293),
                m = i(99839);
            let g = (e) => e(new Date(), (0, m.m)());
            var p = i(51611),
                f = i(72288),
                _ = i(11006),
                v = i.n(_),
                x = i(17392),
                y = i(29504),
                b = i(91292);
            let k = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('div', {
                        className: (0, s.$)(v().copyrights, t),
                        'data-test-id': x.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, n.jsxs)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: v().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, n.jsx)(b.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, s.$)(v().copyrightLink, v().yandexMusicLink),
                                        'data-test-id': x.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, n.jsx)(y.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, n.jsx)(b.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: v().copyrightLink,
                                'data-test-id': x.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                C = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, n.jsxs)('div', {
                        className: v().links,
                        children: [
                            (0, n.jsx)('ol', {
                                className: v().list,
                                'data-test-id': x.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: s } = e;
                                    return (0, n.jsx)(
                                        'li',
                                        {
                                            className: v().item,
                                            children: (0, n.jsx)(b.N, { target: '_blank', href: s, className: v().link, 'data-test-id': x.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, n.jsx)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: v().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': x.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: i } = e;
                    return (0, n.jsxs)('footer', {
                        className: (0, s.$)(v().root, v().important, t),
                        'data-test-id': x.S7.FOOTER,
                        children: [(0, n.jsx)(C, { links: i.links, disclaimer: i.disclaimer }), (0, n.jsx)(k, { data: i.copyrights })],
                    });
                };
            (0, r.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, f.g)(),
                    { formatDate: s, formatMessage: r } = (0, a.A)(),
                    { language: l } = (0, p.h)(),
                    o = u({ formatMessage: r, language: l, tld: i.tld, year: g(s) });
                return (0, n.jsx)(k, { className: t, data: o });
            });
            let S = (0, r.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: r, location: m, user: _ } = (0, f.g)(),
                    { formatDate: x, formatMessage: y } = (0, a.A)(),
                    { isEnabled: b } = null != (t = (0, o.P)()) ? t : {},
                    { language: k } = (0, p.h)(),
                    C = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: n, language: s, tld: r, userRegion: a, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: n, language: s, userRegion: r } = e,
                                    a = { id: c.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: d(c.COPYRIGHT_HOLDER, n, s) },
                                    l = { id: c.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: d(c.PRIVACY_POLICY, n, s) },
                                    o = { id: c.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: d(c.AGREEMENT, n, s) },
                                    u = { id: c.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: d(c.RECOMMENDATION_RULES, n, s) },
                                    h = { id: c.HELP, title: t({ id: 'footer.links-help' }), url: d(c.HELP, n, s) },
                                    m = [a, o, u];
                                return (i && 'ru' === r && m.push(l), m.push(h), m);
                            })({ formatMessage: i, isWebApplication: n, language: s, tld: r, userRegion: a }),
                            disclaimer: (0, h.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: a,
                            }),
                            copyrights: u({ formatMessage: i, language: s, tld: r, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => r.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: l.$3,
                        tld: m.tld,
                        language: k,
                        userRegion: _.account.data.userSessionRegionIso,
                        year: g(x),
                    });
                return (0, n.jsx)(T, { className: (0, s.$)({ [v().root_withOffsetForDeeplink]: b }, i), data: C });
            });
        },
        91241: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => n });
            let n = 'ru';
        },
        91959: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => s });
            var n = i(58217);
            let s = (e) => {
                let { artist: t, callback: i, shouldHistoryBack: s } = e;
                return (0, n.l)({ entity: t, callback: i, modalBehavior: void 0 === s ? void 0 : { shouldHistoryBack: s }, preventDefaultWhenSafe: !0 });
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => p });
            var n = i(88800),
                s = i(98644),
                r = i(65724),
                a = i(53548),
                l = i(50987),
                o = i(19994),
                c = i(13797),
                d = i.n(c);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: s } = (0, l.A)(),
                    c = (0, a.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                return (0, n.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, r.$)(d().root, i),
                    children: [
                        (0, n.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, n.jsx)('div', { className: d().coverContainer, children: (0, n.jsx)(o.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, n.jsx)('div', { className: d().textContainer, children: (0, n.jsx)(o.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, n.jsx)(o.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var h = i(26835),
                m = i.n(h);
            let g = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: s } = (0, l.A)(),
                        c = (0, a.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                    return (0, n.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, r.$)(m().root, i),
                        children: [
                            (0, n.jsxs)('div', {
                                className: m().infoContainer,
                                children: [
                                    (0, n.jsx)(o.W, { isActive: t, className: m().cover, radius: 's' }),
                                    (0, n.jsx)('div', { className: m().textContainer, children: (0, n.jsx)(o.W, { isActive: t, className: m().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, n.jsx)(o.W, { isActive: t, className: m().action, radius: 'l' }),
                        ],
                    });
                },
                p = (e) => {
                    let { isActive: t, variant: i, className: r } = e;
                    switch (i) {
                        case s.X.PLAYLIST:
                            return (0, n.jsx)(g, { isActive: t, className: r });
                        case s.X.ALBUM:
                            return (0, n.jsx)(u, { isActive: t, className: r });
                    }
                };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s, P: () => r });
            var n = i(53548);
            let s = (0, n.createContext)(null),
                r = () => (0, n.useContext)(s);
        },
        94159: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var n = i(53548),
                s = i(32384),
                r = i(92009),
                a = i(90796),
                l = i(6890),
                o = i(19025),
                c = i(58096),
                d = i(84429);
            let u = (0, r.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(a.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i, tab: r } = (0, c.j)();
                return (0, d.c)((n) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(r ?? l.Ve),
                        });
                });
            });
        },
        95330: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => c, X: () => o });
            var n = i(39499),
                s = i(72542);
            let r = async (e) => e.then((e) => e.default),
                a = s.pE[s.cy],
                l = a.langs.reduce((e, t) => (e.set(t, async () => r(i(12526)('./'.concat(t, '.json')))), e), new Map()),
                o = a.langs.reduce((e, t) => (e.set(t, async () => r(i(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l,
                        i = t.get(e),
                        s = t.get('ru');
                    if (i) return i();
                    if (s) return s();
                    throw new n.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => o });
            var n = i(53548),
                s = i(29993),
                r = i(58217),
                a = i(72288),
                l = i(85587);
            let o = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: o, trackModal: c } = e,
                    {
                        disclaimerModalState: d,
                        modals: { disclaimerModal: u },
                    } = (0, a.g)(),
                    h = (0, r.l)({ entity: c && !c.isOpened ? null : t, entityType: l.n.TRACK, callback: i, onReject: o, preventDefaultWhenSafe: !1 }),
                    m = (0, s.c)(() => (null == c ? void 0 : c.onClose())),
                    g = u.isOpened && d.type === l.Z.REJECT && d.entityType === l.n.TRACK && d.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, n.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && g && m();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, g, m]),
                    (0, n.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && h();
                    }, [h, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    h
                );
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
        98774: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => r });
            var n = i(51724),
                s = i(20775);
            let r = (e) => {
                let { available: t, disclaimers: i } = (0, n.f)(e);
                return (0, s.x)(t, i) ? { index: !1, follow: !0 } : void 0;
            };
        },
        99279: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => I });
            var n = i(88800),
                s = i(65724),
                r = i(84961),
                a = i(53548),
                l = i(74648);
            i(30282);
            var o = i(7356),
                c = i(15816),
                d = i(94159),
                u = i(65338),
                h = i(96817),
                m = i(52300),
                g = i(29504),
                p = i(44230),
                f = i(4370),
                _ = i(72288),
                v = i(97956),
                x = i(56248),
                y = i(90688),
                b = i(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var C = i(96856),
                T = i.n(C);
            let S = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: r } = e,
                    { slam: a } = (0, _.g)(),
                    { contentRef: o } = (0, p.g)(),
                    c = (0, b.Z)(f.Z.mymusicDownloadsTracks.href);
                return (0, n.jsxs)('div', {
                    className: (0, s.$)(T().root, t),
                    children: [
                        i &&
                            (0, n.jsx)(x.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(T().navigation, { [T().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: r,
                            }),
                        (0, n.jsxs)('div', {
                            className: (0, s.$)(T().content, { [T().content_shrink]: !i }),
                            children: [
                                (0, n.jsx)(y._V, { className: T().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, n.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, n.jsx)(g.DZ, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, n.jsx)(g.HL, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, n.jsx)(h.$, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, n.jsx)(g.HL, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, n.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = i(9184),
                w = i.n(E);
            let A = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: r } = e,
                        u = (0, a.useContext)(_.P),
                        { contentRef: y } = (0, p.g)(),
                        b = null == u ? void 0 : u.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, d.I)(),
                        C = (0, a.useCallback)(() => {
                            (k({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = f.Z.main.href));
                        }, [k]);
                    return b
                        ? (0, n.jsx)(S, { className: t, withBackwardControl: i, onBack: r })
                        : (0, n.jsxs)('div', {
                              className: (0, s.$)(w().root, t),
                              children: [
                                  i &&
                                      (0, n.jsx)(x.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(w().navigation, { [w().navigation_desktop]: !y }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, n.jsxs)('div', {
                                      className: (0, s.$)(w().content, { [w().content_shrink]: !i }),
                                      children: [
                                          (0, n.jsx)(m.I, { className: w().icon, variant: 'attention', size: 'xxl' }),
                                          (0, n.jsx)(g.DZ, {
                                              className: (0, s.$)(w().title, w().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, n.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, n.jsxs)(g.HL, {
                                              className: (0, s.$)(w().text, w().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, n.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, n.jsx)(h.$, {
                                              onClick: C,
                                              className: w().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, n.jsxs)(g.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, n.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                I = (e) =>
                    (0, n.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, n.jsx)(A, { ...e }),
                    });
            I.displayName = 'SomethingWentWrong';
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            let n = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 5047, 4988, 8809, 1191, 4829, 8546, 9326, 6706, 4771, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 9202, 4732, 9087,
                1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 8979, 818, 763, 2670, 7358,
            ],
            () => e((e.s = 9642)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7722, 9304],
    {
        228: (e, t, a) => {
            Promise.resolve().then(a.bind(a, 59687));
        },
        324: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => r });
            var i = a(28166);
            function r(e) {
                return {
                    ios: { app_name: e.appName, app_store_id: '520797969', url: ''.concat(i.Lz, '/').concat(e.additional.url) },
                    web: { url: e.additional.fullUrl },
                };
            }
        },
        1917: (e) => {
            e.exports = {
                root: 'ArtistFamiliarPageHeader_root__0Wxyx',
                container: 'ArtistFamiliarPageHeader_container__HFQzt',
                title: 'ArtistFamiliarPageHeader_title__YpVQg',
                tabs: 'ArtistFamiliarPageHeader_tabs__CrnJC',
                tab: 'ArtistFamiliarPageHeader_tab__RK4OK',
                tabsShimmer: 'ArtistFamiliarPageHeader_tabsShimmer__cbLvV',
                tabShimmer: 'ArtistFamiliarPageHeader_tabShimmer__iLiqI',
                staticHeader: 'ArtistFamiliarPageHeader_staticHeader__LrzR8',
                important: 'ArtistFamiliarPageHeader_important__buc81',
                stickyHeader: 'ArtistFamiliarPageHeader_stickyHeader__u7JdF',
            };
        },
        2218: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => n });
            var i = a(28166),
                r = a(77863);
            let s = '@yandexmusic';
            function n(e) {
                return e.cardType === r.W.SUMMARY_LARGE_IMAGE
                    ? { card: r.W.SUMMARY_LARGE_IMAGE, site: s, title: e.title, description: e.description }
                    : {
                          card: r.W.APP,
                          site: s,
                          title: e.title,
                          app: { id: { iphone: '520797969' }, name: e.appName, url: { iphone: ''.concat(i.Lz, '/').concat(e.url) } },
                      };
            }
        },
        2350: (e) => {
            e.exports = {
                root: 'CarouselBlock_root__aeOla',
                controls: 'CarouselBlock_controls__vsHCR',
                shimmerTitle: 'CarouselBlock_shimmerTitle__ZXIRx',
                item: 'CarouselBlock_item__DatZ2',
                important: 'CarouselBlock_important__AARmP',
            };
        },
        3017: (e, t, a) => {
            var i = { './en.json': [28606, 8606], './kk.json': [29687, 9687], './ru.json': [66400, 6400], './uz.json': [39002, 9002] };
            function r(e) {
                if (!a.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    r = t[0];
                return a.e(t[1]).then(() => a.t(r, 19));
            }
            ((r.keys = () => Object.keys(i)), (r.id = 3017), (e.exports = r));
        },
        3150: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            var i = (function (e) {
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
        8273: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => o });
            var i = a(88800),
                r = a(65724),
                s = a(1952),
                n = a(34411),
                l = a.n(n);
            let o = (e) => {
                let { isActive: t, count: a = 2, className: n, width: o } = e;
                return (0, i.jsx)('div', {
                    className: (0, r.$)(l().root, n),
                    children: Array.from({ length: a }, (e, a) => (0, i.jsx)(s.W, { isActive: t, width: o, className: l().cover, radius: 'round' }, a)),
                });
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
        10679: (e) => {
            e.exports = {
                root: 'ArtistFamiliarPageContent_root__0Mc9t',
                scrollContainer: 'ArtistFamiliarPageContent_scrollContainer__TD6Kj',
                important: 'ArtistFamiliarPageContent_important__o2KTP',
                content: 'ArtistFamiliarPageContent_content__QquDA',
                block: 'ArtistFamiliarPageContent_block__Cr2H_',
                blockHeader: 'ArtistFamiliarPageContent_blockHeader__Z_uvq',
                tracksBlock: 'ArtistFamiliarPageContent_tracksBlock__SCCLT',
                footer: 'ArtistFamiliarPageContent_footer__nveR8',
                item: 'ArtistFamiliarPageContent_item__fyC2q',
                shimmerTitle: 'ArtistFamiliarPageContent_shimmerTitle__WU3vH',
            };
        },
        10829: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => v });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(17392),
                o = a(34126),
                c = a(39079),
                d = a(72288),
                u = a(39267),
                m = a(13619),
                _ = a(73805),
                h = a(15232),
                p = a(56712),
                g = a(26243),
                x = a.n(g);
            let v = (0, s.PA)((e) => {
                var t;
                let {
                        track: a,
                        playContextParams: s,
                        className: g,
                        withDNDBlock: v,
                        isDragging: C,
                        draggingClassName: A,
                        ignoreDislikedStyles: b,
                        withSecondaryColor: S,
                        handleRemove: f,
                        withDislike: k,
                        withTrailer: T = !0,
                        beforeTitle: L,
                        removeButtonAriaLabel: j,
                        hideControls: y,
                    } = e,
                    E = (0, c.D)({ playContextParams: s, entityId: a.entityId }),
                    {
                        settings: { isMobile: N },
                    } = (0, d.g)(),
                    I = (0, o.X)(a.trackSource, { isMobile: N }),
                    R = (0, n.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.q, {
                                hasContentRestrictionModalAccess: a.isAvailable && a.isRestrictedByContentSettings,
                                isAvailable: a.isAvailableForInteraction,
                                isDisliked: a.isDisliked,
                                coverUri: a.coverUri,
                                title: a.title,
                                className: x().playButtonCell,
                                ignoreDislikedStyles: b,
                                radius: 'xs',
                                ...e,
                            }),
                        [b, a.coverUri, a.isAvailable, a.isRestrictedByContentSettings, a.isAvailableForInteraction, a.isDisliked, a.title],
                    );
                return (0, i.jsx)(p.C, {
                    className: (0, r.$)(g, { [x().trackWithDots]: v, [x().important]: v }),
                    track: a,
                    beforeBlock: v ? (0, i.jsx)(m.O, { className: (0, r.$)(x().dots, A), isDragging: C }) : void 0,
                    meta: (0, i.jsx)(h.j, { withArtistLink: I, beforeTitle: L, track: a, ignoreDislikedStyles: b, withSecondaryColor: S }),
                    playButtonCellRender: R,
                    controls: (0, i.jsx)(_.Q, {
                        track: a,
                        className: x().controlsBarCell,
                        ignoreDislikedStyles: b,
                        utmLink: null == (t = s.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: S,
                        handleRemove: f,
                        withDislike: k,
                        withTrailer: T,
                        removeButtonAriaLabel: j,
                        hideControls: y,
                    }),
                    ...E,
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
        12533: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            let i = (e, t) => {
                let [a, i] = e.split('?'),
                    r = new URLSearchParams(i || '');
                for (let [e, a] of new URLSearchParams(t).entries()) r.set(e, a);
                let s = r.toString();
                return ''.concat(a).concat(s ? '?'.concat(s) : '');
            };
        },
        13619: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => o });
            var i = a(88800),
                r = a(65724),
                s = a(19696),
                n = a(30907),
                l = a.n(n);
            let o = (e) => {
                let { isDragging: t, className: a } = e;
                return (0, i.jsx)(s.t, { variant: 'dragDots', size: 'xxs', className: (0, r.$)(l().root, { [l().root_active]: t }, a), 'aria-hidden': !0 });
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
        14847: (e, t, a) => {
            'use strict';
            a.d(t, { SomethingWentWrong: () => N });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(74648);
            a(30282);
            var o = a(80822),
                c = a(78126),
                d = a(17533),
                u = a(37848),
                m = a(31006),
                _ = a(19696),
                h = a(97674),
                p = a(24767),
                g = a(44230),
                x = a(4370),
                v = a(72288),
                C = a(97956),
                A = a(16689),
                b = a(74402),
                S = a(78940);
            let f = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var k = a(96856),
                T = a.n(k);
            let L = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: a = !0, onBack: s } = e,
                    { slam: n } = (0, v.g)(),
                    { contentRef: o } = (0, g.g)(),
                    c = (0, S.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, r.$)(T().root, t),
                    children: [
                        a &&
                            (0, i.jsx)(A.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(T().navigation, { [T().navigation_desktop]: !o }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, r.$)(T().content, { [T().content_shrink]: !a }),
                            children: [
                                (0, i.jsx)(b._, { className: T().image, src: f.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(p.t, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, i.jsx)(m.t, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(p.t, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(l.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = a(9184),
                y = a.n(j);
            let E = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: a = !0, onBack: s } = e,
                        u = (0, n.useContext)(v.P),
                        { contentRef: b } = (0, g.g)(),
                        S = null == u ? void 0 : u.experiments.checkExperiment(C.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let f = (0, d.I)(),
                        k = (0, n.useCallback)(() => {
                            (f({
                                actionType: o.ActionType.Refresh,
                                userInteractionType: o.UserInteractionType.Tap,
                                entityType: o.EntityTypes.Error,
                                entityId: o.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [f]);
                    return S
                        ? (0, i.jsx)(L, { className: t, withBackwardControl: a, onBack: s })
                        : (0, i.jsxs)('div', {
                              className: (0, r.$)(y().root, t),
                              children: [
                                  a &&
                                      (0, i.jsx)(A.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(y().navigation, { [y().navigation_desktop]: !b }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, r.$)(y().content, { [y().content_shrink]: !a }),
                                      children: [
                                          (0, i.jsx)(_.t, { className: y().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.t, {
                                              className: (0, r.$)(y().title, y().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(l.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(p.t, {
                                              className: (0, r.$)(y().text, y().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(l.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(m.t, {
                                              onClick: k,
                                              className: y().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(l.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                N = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: o.AppScreen.ErrorScreen,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(E, { ...e }),
                    });
            N.displayName = 'SomethingWentWrong';
        },
        14912: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => r });
            var i = a(53548);
            let r = () =>
                (0, i.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.replaceState(t, '', e);
                    }
                }, []);
        },
        15232: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => T });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(50987),
                o = a(58390),
                c = a(17392),
                d = a(65840),
                u = a(24792),
                m = a(24767),
                _ = a(13946),
                h = a(55693),
                p = a(72288),
                g = a(24548),
                x = a(85587),
                v = a(90224),
                C = a(91292),
                A = a(7608),
                b = a(6667),
                S = a(85463),
                f = a(65462),
                k = a.n(f);
            let T = (0, s.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: a,
                        track: s,
                        albumArtists: f,
                        withExplicitMark: T,
                        withSecondaryColor: L,
                        captionSize: j = 'm',
                        explicitSize: y = 'xxxs',
                        withAllArtistsTitle: E,
                        textClassName: N,
                        artistsClassName: I,
                        ignoreDislikedStyles: R,
                        withCustomTooltip: O = !0,
                        hasLineClamp: w = !0,
                        withSavingQueryParams: P,
                        beforeTitle: M,
                        withArtistLink: D,
                        variant: U,
                        withTrackLink: B,
                        afterTitle: Y,
                        withContextMenuArtists: H,
                    } = e,
                    { formatMessage: F } = (0, l.A)(),
                    { sendNavigateSearchFeedback: W } = (0, h.z)(),
                    {
                        settings: { isMobile: z },
                        slam: K,
                    } = (0, p.g)(),
                    $ = (0, b.$)({ withCustomTooltip: O }),
                    G = (0, o.useSearchParams)(),
                    X = (0, A.B)(s, {
                        isMobile: z,
                        isOfflineModeEnabled: K.isOfflineModeEnabled,
                        albumArtists: f,
                        withTrackLink: B,
                        withArtistLink: D,
                        variant: U,
                        withExplicitMark: T,
                        query: P ? Object.fromEntries(G) : void 0,
                    }),
                    {
                        displayTitle: V,
                        ariaLabel: Z,
                        tooltipText: q,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, a, i) => {
                        var r, s;
                        let { canEnableCustomTooltip: n, isMobile: l } = a,
                            o = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, i),
                            c = t.shouldShowRemovedTitle ? o : ''.concat(o, ' ').concat(null != (r = t.version) ? r : ''),
                            d = i({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: o,
                            ariaLabel: ''.concat(d, ' ').concat(null != (s = e.version) ? s : ''),
                            tooltipText: c,
                            isTooltipEnabled: n && !l,
                            titleAttribute: !n && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: n ? void 0 : t.version,
                        };
                    })(s, X, { canEnableCustomTooltip: $, isMobile: z }, F),
                    et = (0, S.O)({ track: s, onNavigate: W, withSavingQueryParams: P, entityType: x.n.TRACK }),
                    ea = (0, n.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: q,
                                hoverSettings: g.V,
                                children: (0, i.jsx)(m.t, {
                                    className: (0, r.$)(k().text, k().title),
                                    type: 'entity',
                                    size: j,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: V,
                                }),
                            }),
                        [j, V, q, ee],
                    ),
                    ei = (0, d.L)(() =>
                        X.shouldShowRemovedTitle
                            ? (0, i.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: q,
                                  hoverSettings: g.V,
                                  children: (0, i.jsx)(m.t, {
                                      className: (0, r.$)(k().text, k().title),
                                      type: 'entity',
                                      size: j,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: V,
                                  }),
                              })
                            : X.link
                              ? (0, i.jsx)(C.N, {
                                    onClick: et,
                                    className: k().albumLink,
                                    href: X.link.href,
                                    'aria-label': Z,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ea(),
                                })
                              : ea({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    er = (0, n.useMemo)(() => +!!w, [w]);
                return (0, i.jsx)('div', {
                    className: (0, r.$)(
                        k().root,
                        { [k().root_disabled]: !s.isAvailableForInteraction, [k().root_disliked]: s.isDisliked && !R, [k().root_withSecondaryColor]: L },
                        t,
                    ),
                    children: (0, i.jsxs)('div', {
                        className: k().metaContainer,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, r.$)(k().titleContainer, { [k().titleContainer_withVersion]: s.version }, a),
                                children: [
                                    (0, i.jsxs)(m.t, {
                                        className: (0, r.$)(k().text, N),
                                        type: 'entity',
                                        size: j,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            M,
                                            ei,
                                            X.version &&
                                                (0, i.jsxs)(m.t, {
                                                    className: (0, r.$)(k().text, k().version),
                                                    type: 'entity',
                                                    size: j,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', X.version],
                                                }),
                                        ],
                                    }),
                                    X.explicitMark &&
                                        (0, i.jsx)(v.N, {
                                            containerClassName: k().explicitMarkContainer,
                                            getDescriptionTexts: s.getDescriptionTexts,
                                            size: y,
                                            variant: X.explicitMark,
                                            className: k().explicitMark,
                                            trackId: s.id,
                                        }),
                                    Y,
                                ],
                            }),
                            X.artists.length > 0 &&
                                (0, i.jsx)(_.i, {
                                    className: (0, r.$)(k().text, { [k().artists]: w }, I, N),
                                    withAllArtistsTitle: E,
                                    linkClassName: (0, r.$)(k().text, k().link),
                                    captionClassName: (0, r.$)(k().text, k().artistCaption),
                                    artists: X.artists,
                                    withLink: X.withArtistLink,
                                    lineClamp: er,
                                    captionSize: j,
                                    withContextMenu: H,
                                }),
                        ],
                    }),
                });
            });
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
        16782: (e) => {
            e.exports = {
                root: 'BlockHeader_root__j3mbg',
                titleIcon: 'BlockHeader_titleIcon__GQFEK',
                start: 'BlockHeader_start__ZrGP5',
                coverContainer: 'BlockHeader_coverContainer__lATZT',
                cover: 'BlockHeader_cover__koOXq',
                textContainer: 'BlockHeader_textContainer___2wn9',
                title: 'BlockHeader_title__5xlx6',
                description: 'BlockHeader_description__hAk9D',
                description_widthLimit: 'BlockHeader_description_widthLimit__CXxK1',
                linkContainer: 'BlockHeader_linkContainer__EuW_L',
                linkText: 'BlockHeader_linkText__Or6VB',
                heading: 'BlockHeader_heading__4iqvS',
                heading_notAvailable: 'BlockHeader_heading_notAvailable__r_dm1',
                shimmerCover: 'BlockHeader_shimmerCover__m2PJl',
                textShimmerContainer: 'BlockHeader_textShimmerContainer__hT_Zo',
                shimmerTitle: 'BlockHeader_shimmerTitle__kAkgm',
                shimmerDescription: 'BlockHeader_shimmerDescription__Bya4z',
            };
        },
        18452: (e) => {
            e.exports = { shimmer: 'TracksList_shimmer__jD4N4' };
        },
        18486: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => A });
            var i = a(88800),
                r = a(65724),
                s = a(53548),
                n = a(80822),
                l = a(48686),
                o = a(7600),
                c = a(17392),
                d = a(19696),
                u = a(74402),
                m = a(15757),
                _ = a(1952),
                h = a(97674),
                p = a(24767),
                g = a(91292),
                x = a(16782),
                v = a.n(x);
            let C = (e) => {
                    let {
                        className: t,
                        coverUrl: a,
                        labeledForId: x,
                        subTitle: C,
                        title: A,
                        description: b,
                        viewAllActionLink: S,
                        controls: f,
                        titleSize: k = 'm',
                        coverBackgroundColor: T,
                        coverRadius: L = 's',
                        titleClassName: j,
                        titleLineClamp: y,
                        fallbackIconVariant: E,
                        available: N = !0,
                        onViewAllAction: I,
                        titleChildren: R,
                        children: O,
                        headingRef: w,
                        coverContainerClassName: P,
                        headingVariant: M = 'h3',
                        withDescriptionWidthLimit: D = !0,
                        isShimmerVisible: U,
                        isShimmerActive: B,
                        withCover: Y,
                        withDescription: H,
                        forwardRef: F,
                        shimmerCoverClassName: W,
                        shouldSendAnalyticsOnLoaded: z,
                        ...K
                    } = e;
                    (0, l.W)({ enabled: !!z });
                    let $ = (0, s.useRef)(null),
                        G = a || Y,
                        X = b || H,
                        V = (0, s.useCallback)(() => {
                            $.current && 'focus' in $.current && $.current.focus();
                        }, []),
                        Z = (0, o.S)(),
                        q = (0, s.useCallback)(() => {
                            I ? I() : Z({ to: n.AppScreen.Link });
                        }, [Z, I]),
                        J = (0, s.useMemo)(
                            () =>
                                A && S && N
                                    ? (0, i.jsxs)(g.N, {
                                          className: v().title,
                                          containerClassName: v().linkContainer,
                                          textClassName: v().linkText,
                                          icon: (0, i.jsx)(d.t, { className: v().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: S,
                                          onClick: q,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, i.jsx)(h.t, {
                                                  id: x,
                                                  className: (0, r.$)(v().heading, j),
                                                  variant: M,
                                                  size: k,
                                                  weight: 'bold',
                                                  lineClamp: y,
                                                  ref: w,
                                                  children: A,
                                              }),
                                              R,
                                          ],
                                      })
                                    : (0, i.jsxs)('div', {
                                          className: v().title,
                                          children: [
                                              (0, i.jsx)(h.t, {
                                                  id: x,
                                                  className: (0, r.$)(v().heading, j, { [v().heading_notAvailable]: !N }),
                                                  variant: M,
                                                  size: k,
                                                  weight: 'bold',
                                                  lineClamp: y,
                                                  ref: w,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: A,
                                              }),
                                              R,
                                          ],
                                      }),
                            [N, q, w, M, x, A, j, y, k, S, R],
                        ),
                        Q = (0, s.useMemo)(() => (H && U ? (0, i.jsx)(_.W, { isActive: B, className: v().shimmerDescription }) : b), [H, U, b, B]),
                        ee = (0, s.useMemo)(
                            () =>
                                Y && U
                                    ? (0, i.jsx)(_.W, { isActive: B, className: (0, r.$)(v().shimmerCover, W), radius: 's' })
                                    : (0, i.jsx)(u._, {
                                          src: a,
                                          fallbackIconVariant: E,
                                          style: { backgroundColor: T },
                                          className: v().cover,
                                          ref: $,
                                          onClick: V,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [T, a, E, V, B, U, W, Y],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(v().root, t),
                        ref: F,
                        ...K,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: v().start,
                                children: [
                                    G && (0, i.jsx)(m.t, { radius: L, className: (0, r.$)(v().coverContainer, P), children: ee }),
                                    (0, i.jsxs)('div', {
                                        className: v().textContainer,
                                        children: [
                                            C,
                                            J,
                                            X &&
                                                (0, i.jsx)(p.t, {
                                                    id: ''.concat(x, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: D ? 2 : void 0,
                                                    className: (0, r.$)(v().description, { [v().description_widthLimit]: D }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Q,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            f || O,
                        ],
                    });
                },
                A = (0, s.forwardRef)((e, t) => (0, i.jsx)(C, { forwardRef: t, ...e }));
        },
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => j });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(74648),
                o = a(17392),
                c = a(18755),
                d = a(31006),
                u = a(97674),
                m = a(24767),
                _ = a(4086),
                h = a(41928),
                p = a(97434),
                g = a(46422),
                x = a(4370),
                v = a(78940),
                C = a(72288),
                A = a(85587),
                b = a(15253),
                S = a(90224),
                f = a(91292),
                k = a(28806),
                T = a.n(k);
            let L = {
                    [A.n.ALBUM]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [A.n.PODCAST]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [A.n.ARTIST]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [A.n.TRACK]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [A.n.AUDIOBOOK]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [A.n.CLIP]: (0, i.jsx)(l.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                j = (0, s.PA)((e) => {
                    var t;
                    let { titleId: a, modalState: s, data: k, onClose: j, className: y } = e,
                        E = null != k ? k : null == s ? void 0 : s.modalData,
                        N = (null == s ? void 0 : s.type) === A.Z.CONTENT_RESTRICTION ? s.contentRestrictionMark : null,
                        I = (0, g.W)(),
                        R = (0, v.Z)(x.Z.main.href),
                        O = (0, v.Z)(x.Z.settings.href),
                        { track: w, fullscreenPlayer: P, fullscreenVideoPlayer: M } = (0, C.g)(),
                        D = (0, h.N)().get(_.U2),
                        U = (0, c.c)(() => {
                            if (j) return j();
                            (I.canBack && I.back(), R());
                        }),
                        B = !N && (null == E || null == (t = E.details) ? void 0 : t.url) && E.details.text,
                        Y = (0, c.c)(() => {
                            (null == j || j(), w.close(), P.close(), M.modal.isOpened && M.closeAndReset(), O());
                        }),
                        H = (0, c.c)(() => {
                            var e;
                            null == s || s.setConfirmUnsafeDisclaimer(!0);
                            let t = D.get(b.c.ExEx),
                                a = new Date(),
                                i = a.setMinutes(a.getMinutes() + 15),
                                r =
                                    null != (e = null == s ? void 0 : s.entityKey)
                                        ? e
                                        : ''.concat(null == s ? void 0 : s.entityType, '_').concat(null == s ? void 0 : s.entityId);
                            (t ? D.set(b.c.ExEx, [...t, r], { expires: new Date(i) }) : D.set(b.c.ExEx, [r], { expires: new Date(i) }),
                                null == j || j(),
                                (null == s ? void 0 : s.onDisclaimerConfirmHandler) && s.onDisclaimerConfirmHandler());
                        }),
                        F = (0, p.W)(s, j);
                    (0, n.useEffect)(
                        () => () => {
                            null == s || s.reset();
                        },
                        [s],
                    );
                    let W = (0, n.useMemo)(() => {
                            if (!N) return null;
                            let e = (0, i.jsx)(S.N, { variant: N, containerClassName: T().mark, className: T().markIcon });
                            return {
                                title: (0, i.jsx)(l.A, { id: 'extra-explicit.child-restriction-title' }),
                                description: (0, i.jsx)(l.A, { id: 'extra-explicit.child-restriction-description', values: { mark: e } }),
                                buttonLabel: (0, i.jsx)(l.A, { id: 'extra-explicit.child-restriction-open-settings' }),
                                onButtonClick: Y,
                            };
                        }, [N, Y]),
                        z = (0, n.useMemo)(() => {
                            if (E || W) {
                                var e, t, s, n;
                                return (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(u.t, {
                                            id: a,
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, r.$)(T().title, T().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: null != (s = null == W ? void 0 : W.title) ? s : null == E ? void 0 : E.title,
                                        }),
                                        (0, i.jsx)(m.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: T().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: null != (n = null == W ? void 0 : W.description) ? n : null == E ? void 0 : E.description,
                                        }),
                                        B &&
                                            (0, i.jsx)(f.N, {
                                                href: null == E || null == (e = E.details) ? void 0 : e.url,
                                                className: T().link,
                                                children: (0, i.jsx)(m.t, {
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'normal',
                                                    children: null == E || null == (t = E.details) ? void 0 : t.text,
                                                }),
                                            }),
                                    ],
                                });
                            }
                            return null;
                        }, [W, E, B, a]),
                        K = (0, n.useMemo)(() => {
                            var e, t;
                            return (null == s ? void 0 : s.type) === A.Z.UNSAFE
                                ? (0, i.jsxs)('div', {
                                      className: T().buttons,
                                      children: [
                                          (0, i.jsx)(d.t, {
                                              color: 'primary',
                                              onClick: F,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: T().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, i.jsx)(l.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                          }),
                                          (0, i.jsx)(d.t, {
                                              color: 'secondary',
                                              onClick: H,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: T().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                              children: s.entityType && L[s.entityType],
                                          }),
                                      ],
                                  })
                                : (0, i.jsx)('div', {
                                      className: T().buttons,
                                      children: (0, i.jsx)(d.t, {
                                          color: 'primary',
                                          onClick: null != (e = null == W ? void 0 : W.onButtonClick) ? e : U,
                                          size: 'l',
                                          radius: 'xxxl',
                                          className: T().button,
                                          'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                          children: null != (t = null == W ? void 0 : W.buttonLabel) ? t : (0, i.jsx)(l.A, { id: 'interface-actions.confirm' }),
                                      }),
                                  });
                        }, [W, H, null == s ? void 0 : s.entityType, null == s ? void 0 : s.type, U, F]);
                    return (0, i.jsx)('div', {
                        className: (0, r.$)(T().root, y),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, i.jsxs)('div', { className: T().container, children: [z, K] }),
                    });
                });
        },
        20775: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => r });
            var i = a(62837);
            let r = (e, t) => !e && !!(t && (0, i.Ve)(t, i.Yw.MODAL));
        },
        21424: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => i });
            let i = (e, t) => (e.langs.includes(t) ? t : e.defaultLang);
        },
        21438: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => r });
            let i = /^(0|[1-9]\d*)$/;
            function r(e) {
                return void 0 !== e && !(e.length > 40) && i.test(e);
            }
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
        27342: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => r });
            var i = a(53548);
            let r = (e, t) => {
                (0, i.useEffect)(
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
                mark: 'Disclaimer_mark__G648V',
                markIcon: 'Disclaimer_markIcon__QhhH6',
                link: 'Disclaimer_link__4UMOz',
                buttons: 'Disclaimer_buttons__mpL9o',
                button: 'Disclaimer_button__qIuMB',
                shimmer: 'Disclaimer_shimmer__Bg0HE',
            };
        },
        29201: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => r });
            var i = a(56018);
            let r = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, i.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
        },
        30144: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => h });
            var i = a(53548),
                r = a(58390),
                s = a(51611),
                n = a(65523);
            let l = {
                other: {
                    'apple-mobile-web-app-capable': 'yes',
                    'apple-mobile-web-app-status-bar-style': 'black',
                    'apple-mobile-web-app-title': 'Яндекс Музыка',
                    robots: 'noyaca',
                },
            };
            var o = a(46511);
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
            var d = a(88349),
                u = a(91241);
            let m = (e, t) => {
                    let a = window.document.querySelector('meta['.concat(e, '="').concat(t, '"]'));
                    if (a) return a;
                    let i = window.document.createElement('meta');
                    return (i.setAttribute(e, t), i);
                },
                _ = (e) => {
                    let { title: t, description: a, openGraph: i } = e;
                    if (('string' == typeof t && (window.document.title = t), 'string' == typeof a)) {
                        let e = m('name', 'description');
                        (e.setAttribute('content', a), window.document.head.appendChild(e));
                    }
                    let r = '';
                    if (i) {
                        let e = 'string' == typeof i.title ? i.title : '',
                            t = 'string' == typeof i.description ? i.description : '',
                            a = Array.isArray(i.images) ? i.images[0] : null;
                        r = a && 'object' == typeof a && 'url' in a ? String(a.url) : '';
                        let s = m('property', 'og:title'),
                            n = m('property', 'og:description'),
                            l = m('property', 'og:image');
                        (s.setAttribute('content', e),
                            n.setAttribute('content', t),
                            l.setAttribute('content', r),
                            window.document.head.appendChild(s),
                            window.document.head.appendChild(n),
                            window.document.head.appendChild(l));
                    }
                },
                h = (e) => {
                    let { language: t } = (0, s.h)(),
                        a = (0, n.U)(),
                        l = (0, r.usePathname)(),
                        o = (0, r.useSearchParams)().toString();
                    (0, i.useEffect)(() => {
                        if (!e) return;
                        let i = !0,
                            r = ((e, t) => ({ fullUrl: e.href, locale: new Intl.Locale(t), url: e.pathname, tld: (0, d.f)(e.host) || u.l, host: e.host }))(
                                window.location,
                                t,
                            ),
                            s = window.location.pathname + window.location.search,
                            n = () => i && s === window.location.pathname + window.location.search;
                        return (
                            (async () => {
                                try {
                                    let t = await e(r);
                                    if (!n() || !t) return;
                                    let a = 'string' == typeof t.title && t.title.trim() ? t.title : (await c(r)).title;
                                    n() && _({ ...t, title: a });
                                } catch (e) {
                                    if (!n()) return;
                                    a.error('[ClientMetadata] Failed to update metadata', { error: e });
                                    try {
                                        let e = await c(r);
                                        n() && _(e);
                                    } catch (e) {
                                        n() && a.error('[ClientMetadata] Failed to load fallback metadata', { error: e });
                                    }
                                }
                            })(),
                            () => {
                                i = !1;
                            }
                        );
                    }, [e, t, a, l, o]);
                };
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        31764: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => m });
            var i = a(88800),
                r = a(65724),
                s = a(53548),
                n = a(17392),
                l = a(34431),
                o = a(31006),
                c = a(19696),
                d = a(89544),
                u = a.n(d);
            let m = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: a,
                        forwardControlClassName: d,
                        className: m,
                        withSecondaryColor: _,
                        buttonSize: h = 'xxxs',
                        buttonVariant: p = 'outline',
                    } = e,
                    { swipeBackward: g, swipeForward: x, shouldBackwardButtonBeDisabled: v, shouldForwardButtonBeDisabled: C, shouldHideControls: A } = (0, l.Y)(t),
                    b = (0, s.useCallback)(
                        (e) => {
                            (g(), e.stopPropagation());
                        },
                        [g],
                    ),
                    S = (0, s.useCallback)(
                        (e) => {
                            (x(), e.stopPropagation());
                        },
                        [x],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, r.$)(u().root, m),
                    'data-test-id': n.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, a, { [u().control_hidden]: A, [u().control_withSecondaryColor]: _ }),
                            onClick: b,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: v,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, d, { [u().control_hidden]: A, [u().control_withSecondaryColor]: _ }),
                            onClick: S,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: C,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        33586: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => n });
            var i = a(88800),
                r = a(53548),
                s = a(12241);
            let n = (e) => {
                let { sourceContextData: t, children: a } = e,
                    n = (0, r.useMemo)(() => ({ sourceContextData: t }), [t]);
                return (0, i.jsx)(s.l.Provider, { value: n, children: a });
            };
        },
        34411: (e) => {
            e.exports = { root: 'TabCoversShimmers_root__0Uskz', cover: 'TabCoversShimmers_cover__HZu32' };
        },
        35962: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => s });
            var i = a(88800),
                r = a(37770);
            let s = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Array.from({ length: 9 }, (t, a) => (0, i.jsx)(r.V, { ...e }, a));
            };
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        45383: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => s });
            var i = a(67174);
            let r = {
                    'ru-ru': 'https://music.yandex.ru',
                    'ru-kz': 'https://music.yandex.kz',
                    'ru-uz': 'https://music.yandex.uz',
                    'ru-by': 'https://music.yandex.by',
                    en: 'https://music.yandex.com',
                    'x-default': 'https://music.yandex.ru',
                },
                s = function (e, t) {
                    for (var a = arguments.length, s = Array(a > 2 ? a - 2 : 0), n = 2; n < a; n++) s[n - 2] = arguments[n];
                    let [l] = s,
                        o = '/' === e ? '' : e,
                        c = (e) => ({ ...(null != l ? l : {}), options: e }),
                        d = {},
                        { href: u } = (0, i.u)(o, c({ linkType: 'canonical', host: 'https://music.yandex.'.concat(t) }));
                    for (let [e, t] of Object.entries(r)) {
                        let { href: a } = (0, i.u)(o, c({ linkType: 'alternate', host: t, lang: e }));
                        d[e] = a;
                    }
                    return { canonical: u, languages: d };
                };
        },
        46511: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => d });
            var i = a(27794),
                r = a(53548),
                s = a(72542),
                n = a(83602),
                l = a(21424),
                o = a(95330);
            let c = (0, r.cache)(async (e) => (0, o.M)(e, o.X)),
                d = async (e) => {
                    let t = (e || n.E.getDefaultLocale()).language,
                        a = (0, l.k)(s.pE[s.cy], t),
                        r = await c(a);
                    return (e, t) => {
                        let s = null == r ? void 0 : r[e.id],
                            n = '';
                        return ((Array.isArray(s) || 'string' == typeof s) && (n = new i.S(s, a).format(t)), Array.isArray(n) ? n.join('') : n);
                    };
                };
        },
        46646: (e, t, a) => {
            var i = { './en.json': [61263, 1263], './kk.json': [85218, 5218], './ru.json': [74721, 4721], './uz.json': [20075, 75] };
            function r(e) {
                if (!a.o(i, e))
                    return Promise.resolve().then(() => {
                        var t = Error("Cannot find module '" + e + "'");
                        throw ((t.code = 'MODULE_NOT_FOUND'), t);
                    });
                var t = i[e],
                    r = t[0];
                return a.e(t[1]).then(() => a.t(r, 19));
            }
            ((r.keys = () => Object.keys(i)), (r.id = 46646), (e.exports = r));
        },
        47580: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        47934: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => v });
            var i = a(88800),
                r = a(65724),
                s = a(53548),
                n = a(33580),
                l = a(80822),
                o = a(94394),
                c = a(65840),
                d = a(58205),
                u = a(1952),
                m = a(18486),
                _ = a(31764),
                h = a(35962),
                p = a(2350),
                g = a.n(p);
            let x = (e) => {
                    let {
                            forwardRef: t,
                            shimmerClassName: a,
                            isShimmerVisible: p,
                            isShimmerActive: x,
                            isShimmerWithSubcover: v,
                            isShimmerCentered: C,
                            isShimmerRounded: A,
                            title: b,
                            description: S,
                            coverUrl: f,
                            viewAllActionLink: k,
                            titleChildren: T,
                            headerChildren: L,
                            children: j,
                            className: y,
                            containerClassName: E,
                            headerClassName: N,
                            itemClassName: I,
                            showHeaderShimmer: R = !1,
                            showShimmerInfo: O = !0,
                            showControls: w = !0,
                            headingRef: P,
                            headingVariant: M,
                            customShimmer: D,
                            ...U
                        } = e,
                        B = (0, s.useId)(),
                        Y = (0, s.useRef)(null),
                        H = (0, s.useMemo)(
                            () =>
                                R && p
                                    ? (0, i.jsx)('div', { className: N, children: (0, i.jsx)(u.W, { isActive: x, className: g().shimmerTitle, radius: 'l' }) })
                                    : b || S || T || L
                                      ? (0, i.jsx)(o.B, {
                                            objectType: l.DomainObjectType.Shortcut,
                                            objectId: String(k),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, i.jsx)(m.T, {
                                                className: N,
                                                labeledForId: B,
                                                title: b,
                                                description: S,
                                                coverUrl: f,
                                                viewAllActionLink: k,
                                                controls: w && (0, i.jsx)(_.X, { className: g().controls, carouselRef: Y }),
                                                headingRef: P,
                                                headingVariant: M,
                                                withDescription: !!S,
                                                titleChildren: T,
                                                children: L,
                                            }),
                                        })
                                      : void 0,
                            [f, S, N, P, M, B, x, p, w, R, b, T, L, k],
                        ),
                        F = (0, c.L)(() => D || (0, h.k)({ className: a, isActive: x, withInfo: O, withSubcover: v, centered: C, round: A }));
                    return (0, i.jsxs)('section', {
                        ref: t,
                        className: (0, r.$)(g().root, y),
                        ...(0, n.OZ)(U),
                        children: [
                            H,
                            (0, i.jsx)(d.F, {
                                className: E,
                                ref: Y,
                                itemClassName: (0, r.$)(g().item, g().important, I),
                                'aria-labelledby': ''.concat(B, ' ').concat(B, '-description'),
                                children: p ? F : j,
                            }),
                        ],
                    });
                },
                v = (0, s.forwardRef)((e, t) => (0, i.jsx)(x, { forwardRef: t, ...e }));
        },
        51072: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => s });
            var i = a(4182),
                r = a(3150);
            let s = (e, t, a) => {
                switch (e) {
                    case r.j.YANDEX:
                        if (t === i.r.RU || t === i.r.KZ || t === i.r.KG) return 'https://ya.ru';
                        return;
                    case r.j.YANDEX_PROJECTS:
                        if (t === i.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(a);
                    case r.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(a);
                    case r.j.COPYRIGHT_HOLDER:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(a);
                    case r.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(a);
                    case r.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case r.j.HELP:
                        if (t === i.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(a);
                    case r.j.PRIVACY_POLICY:
                        if (t === i.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(a);
                    case r.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case r.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case r.j.PAYWALL_CASHBACK_TERMS:
                        if (t === i.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case r.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case r.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        51724: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => i });
            let i = (e) => {
                var t, a, i, r, s, n;
                let l = null == (t = e.available) || t,
                    o = null != (a = e.disclaimers) ? a : [];
                return (
                    e.contentRestrictions &&
                        ((l = null == (s = null == (i = e.contentRestrictions) ? void 0 : i.available) || s),
                        (o = null != (n = null == (r = e.contentRestrictions) ? void 0 : r.disclaimers) ? n : [])),
                    { available: l, disclaimers: o }
                );
            };
        },
        52559: (e) => {
            e.exports = { root: 'ArtistFamiliarPageEmpty_root__s5xX9', icon: 'ArtistFamiliarPageEmpty_icon__b7kR5', title: 'ArtistFamiliarPageEmpty_title__wvBGS' };
        },
        53073: (e, t, a) => {
            'use strict';
            function i() {
                return { appId: '117328825040925' };
            }
            a.d(t, { k: () => i });
        },
        56018: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => r });
            let i = new Set(Object.values(a(6801).M)),
                r = (e) => 'string' == typeof e && i.has(e);
        },
        56712: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => f });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(84807),
                o = a(52104),
                c = a(18755),
                d = a(70471),
                u = a(5407),
                m = a(9618),
                _ = a(4795),
                h = a(55693),
                p = a(27277),
                g = a(72288),
                x = a(8990),
                v = a(50987),
                C = a(47580),
                A = a(95993),
                b = a(27157),
                S = a.n(b);
            let f = (0, s.PA)((e) => {
                var t;
                let {
                        className: a,
                        track: s,
                        meta: b,
                        beforeBlock: f,
                        controls: k,
                        playButtonCellRender: T,
                        withLightning: L,
                        isPlaying: j,
                        isCurrent: y,
                        togglePlay: E,
                        restartPlay: N,
                        onPlayClick: I,
                        playButtonIconSize: R,
                        skipFreemiumCloseListeningPaywall: O = !1,
                        ...w
                    } = e,
                    { shouldShowBuySubscriptionModal: P, showBuySubscriptionModal: M } = (0, m.q)(),
                    {
                        track: D,
                        fullscreenPlayer: U,
                        settings: { isMobile: B },
                        album: Y,
                        albumCPA: { isPlusCPAPlayerBarEnabled: H },
                        paywall: { modal: F },
                    } = (0, g.g)(),
                    W = (0, l.D)(),
                    z = (0, o.g)(),
                    K = (0, u.P)(),
                    $ = ((e) => {
                        let { track: t, withLightning: a } = e,
                            { formatMessage: i } = (0, v.A)();
                        return ((e, t, a) => {
                            var i;
                            let { withLightning: r, isAvailable: s = e.isAvailable } = t,
                                n = (0, C.j)(null != (i = e.artists) ? i : []);
                            return s
                                ? [n, e.title, e.version, r && a({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(a({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(n, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: a, isAvailable: t.isAvailableForInteraction }, i);
                    })({ withLightning: L, track: s }),
                    G = ((e) => {
                        let { sonataState: t } = (0, g.g)(),
                            a = t.status === p.MT.LOADING_MEDIA_SOURCE || t.status === p.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let i = t.entityMeta.entityId;
                            return a && i === e;
                        }
                        return a;
                    })(s.entityId),
                    X = H(Y.id, null == (t = Y.meta) ? void 0 : t.isNonMusic),
                    V = s.isAvailable && P && !X,
                    Z = (0, _.N)(),
                    q = s.isAvailable && Z && !X && !O,
                    J = (0, A.w)({ track: s, callback: E, isCurrent: y }),
                    Q = (0, c.c)(() => {
                        D.open({ trackId: s.id, albumId: s.albumId });
                    }),
                    ee = (0, A.w)({ track: s, callback: Q }),
                    { sendPlaySearchFeedback: et } = (0, h.z)(),
                    [ea, ei] = (0, n.useState)(!1),
                    er = (0, c.c)(() => {
                        if (!K()) {
                            if (V) return void M();
                            if (q) return void F.open();
                            (ea || j || (ei(!0), null == et || et()), J(), j || z(), null == I || I(!j));
                        }
                    }),
                    es = (0, c.c)(() => {
                        if (j) return void N();
                        er();
                    }),
                    en = (0, c.c)((e) => {
                        if (!s.isAvailable && !s.hasModalAccess) {
                            (P && s.isAvailableOnlyForPlus && M(), Z && s.isAvailableOnlyForPlus && F.open());
                            return;
                        }
                        if (V) return void M();
                        let t = !B && (2 === e.detail || (1 === e.detail && s.hasTrackLink && !U.isOpened));
                        return q && !t
                            ? void F.open()
                            : ((0, d.P)(e, S().ripple), B)
                              ? void er()
                              : 2 === e.detail
                                ? void es()
                                : void (1 === e.detail && s.hasTrackLink && !U.isOpened && (ee(), q && F.open()));
                    }),
                    el = null == T ? void 0 : T({ onPlayButtonClick: er, isPlaying: j, isCurrent: y, isLoading: G, playButtonIconSize: R });
                return (0, i.jsxs)(x.C, {
                    ref: W,
                    'aria-label': $,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': s.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: en,
                    className: (0, r.$)(S().root, { [S().root_disabled]: !s.isAvailableForInteraction, [S().root_current]: y && B }, a),
                    ...w,
                    children: [f, el, b, k],
                });
            });
        },
        57297: (e, t, a) => {
            'use strict';
            a.d(t, { i: () => s });
            var i = a(33580),
                r = a(83602);
            function s(e) {
                let { ogTitle: t, ogDescription: a, fullUrl: s, locale: n, ogImage: l, siteName: o, ogType: c, customImage: d } = e,
                    u = l ? { url: (0, i.lU)(l, 1e3, !0), width: 1e3, height: 1e3 } : void 0;
                return {
                    title: t,
                    description: a,
                    url: s,
                    ...(c && { type: c }),
                    siteName: o,
                    locale: (n || r.E.getDefaultLocale()).toString().replace('-', '_'),
                    images: u || d,
                };
            }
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
        59687: (e, t, a) => {
            'use strict';
            (a.r(t), a.d(t, { default: () => eB }));
            var i = a(88800),
                r = a(58390),
                s = a(84961),
                n = a(53548),
                l = a(80822),
                o = a(37848),
                c = a(31266),
                d = a(17392),
                u = a(85491),
                m = a(14847),
                _ = a(69630),
                h = a(91959),
                p = a(64284),
                g = a(98427),
                x = a(44230),
                v = a(37670),
                C = a(72288),
                A = a(78180),
                b = a(34303),
                S = a(19998),
                f = a(81685),
                k = a(30144),
                T = a(324),
                L = a(53073),
                j = a(83418),
                y = a(46511),
                E = a(57297),
                N = a(2218),
                I = a(77863),
                R = a(45383),
                O = a(98774);
            async function w(e, t) {
                var a, i, r;
                if (!e) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let s = await (0, y.W)(t.locale),
                    n = s({ id: 'metadata.artist-familiar-you-title' }, { artistName: e.artist.name }),
                    l = s({ id: 'metadata.artist-familiar-you-description' }, { artistName: e.artist.name });
                return {
                    robots: (0, O.G)(e.artist),
                    title: n,
                    description: l,
                    openGraph: (0, E.i)({
                        ogTitle: n,
                        ogDescription: l,
                        ogType: 'website',
                        fullUrl: null != (a = t.fullUrl) ? a : '',
                        locale: t.locale,
                        customImage: (0, j.v)({ host: t.host }),
                        siteName: s({ id: 'metadata.yandex-music' }),
                    }),
                    twitter: (0, N.H)({ cardType: I.W.SUMMARY_LARGE_IMAGE, title: n, description: l }),
                    facebook: (0, L.k)(),
                    appLinks: (0, T.X)({
                        additional: { ...t, url: null != (i = t.url) ? i : '', fullUrl: null != (r = t.fullUrl) ? r : '', host: t.host },
                        appName: s({ id: 'metadata.yandex-music' }),
                    }),
                    alternates: (0, R.S)('/artist/:artistId/familiar', t.tld, { params: { artistId: e.artist.id } }),
                };
            }
            var P = (function (e) {
                    return ((e[(e.COLLECTION = 0)] = 'COLLECTION'), (e[(e.VIBE = 1)] = 'VIBE'), e);
                })({}),
                M = a(27342),
                D = a(63512),
                U = a(99625),
                B = a.n(U),
                Y = a(65724),
                H = a(50987),
                F = a(94394),
                W = a(20584),
                z = a(18593),
                K = a(59758),
                $ = a(72113),
                G = a(1952),
                X = a(10079),
                V = a(10829),
                Z = a(86535),
                q = a(84384),
                J = a(33586),
                Q = a(98644),
                ee = a(18486),
                et = a(47934),
                ea = a(98904),
                ei = a(60266),
                er = a(33580),
                es = a(93015),
                en = a(18452),
                el = a.n(en);
            let eo = function (e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5;
                    return Array.from({ length: a }, (a, r) => (0, i.jsx)(es.D, { variant: t, className: el().shimmer, isActive: e }, r));
                },
                ec = (e) => {
                    let { isShimmerVisible: t, isShimmerActive: a, variant: r, shimmersCount: s, className: n, children: l, ...o } = e;
                    return (0, i.jsx)('div', { className: (0, Y.$)(el().root, n), ...(0, er.OZ)(o), children: t ? eo(a, r, s) : l });
                };
            var ed = a(93039);
            let eu = (e) => {
                let { artistId: t, entityContextType: a } = e;
                return (0, n.useMemo)(() => (t ? (0, ed.t)({ contextType: z.K.Artist, contextId: t, entityContextType: a }) : null), [t, a]);
            };
            var em = a(74648),
                e_ = a(97674),
                eh = a(46422),
                ep = a(63807),
                eg = a(16689),
                ex = a(87366),
                ev = a(76099),
                eC = a(18755),
                eA = a(12533),
                eb = a(14912);
            let eS = (e) => {
                let t = (0, eb.X)(),
                    a = (0, r.useSearchParams)();
                return (0, eC.c)((i) => {
                    var r;
                    let s = new URLSearchParams(a);
                    switch ((null == (r = e.onTabChange) || r.call(e, i), i)) {
                        case P.COLLECTION:
                            (s.set(b.K.TAB, A.J.COLLECTION), t((0, eA.C)(window.location.pathname, s)));
                            break;
                        case P.VIBE:
                            (s.set(b.K.TAB, A.J.VIBE), t((0, eA.C)(window.location.pathname, s)));
                    }
                });
            };
            var ef = a(1917),
                ek = a.n(ef);
            let eT = () =>
                    (0, i.jsxs)('div', {
                        className: ek().tabsShimmer,
                        children: [(0, i.jsx)(G.W, { className: ek().tabShimmer }), (0, i.jsx)(G.W, { className: ek().tabShimmer })],
                    }),
                eL = (0, s.PA)((e) => {
                    let { tabsState: t, tabElementId: a } = e,
                        { artist: r } = (0, C.g)(),
                        { formatMessage: s } = (0, H.A)(),
                        l = (0, eh.W)(),
                        { isScrolling: o } = (0, n.useContext)(ep.B),
                        c = eS(t);
                    return (0, i.jsxs)('header', {
                        className: ek().root,
                        'aria-hidden': o,
                        'data-test-id': d.Xk.artist.ARTIST_FAMILIAR_PAGE_STATIC_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: ek().container,
                                children: [
                                    l.canBack && (0, i.jsx)(eg.L, { withForwardControl: !1, withBackwardControl: l.canBack, shouldFocusOnMount: !o }),
                                    (0, i.jsx)(e_.t, {
                                        variant: 'h1',
                                        weight: 'bold',
                                        size: 'xl',
                                        lineClamp: 1,
                                        className: ek().title,
                                        'data-test-id': d.Xk.artist.ARTIST_FAMILIAR_PAGE_STATIC_HEADER_TITLE,
                                        children: (0, i.jsx)(em.A, { id: 'page.familiar-you' }),
                                    }),
                                ],
                            }),
                            (0, i.jsxs)(ev.wI, {
                                isShimmerVisible: r.familiarSubpage.isLoading,
                                shimmer: (0, i.jsx)(eT, {}),
                                className: ek().tabs,
                                elementId: a,
                                ...t,
                                onTabChange: c,
                                children: [
                                    (0, i.jsx)(ex.o, {
                                        className: ek().tab,
                                        value: P.COLLECTION,
                                        title: s({ id: 'page.familiar-collection' }),
                                        'aria-hidden': o,
                                        tabIndex: o ? -1 : 0,
                                    }),
                                    (0, i.jsx)(ex.o, {
                                        className: ek().tab,
                                        value: P.VIBE,
                                        title: s({ id: 'page.familiar-vibe' }),
                                        'aria-hidden': o,
                                        tabIndex: o ? -1 : 0,
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var ej = a(10679),
                ey = a.n(ej);
            let eE = (0, s.PA)((e) => {
                    var t, a, r, s, o;
                    let { forwardRef: m, tabsState: _, tabElementId: h, artistId: g } = e,
                        { artist: x } = (0, C.g)(),
                        { formatMessage: v } = (0, H.A)(),
                        { from: A } = (0, q.f)(),
                        b = eu({ artistId: g, entityContextType: W.h.ARTIST_MY_COLLECTION }),
                        S = (0, n.useCallback)(
                            (e, t) => ({
                                contextData: {
                                    type: z.K.Various,
                                    meta: { id: String(g) },
                                    from: A,
                                    overrideAutoflowSeeds: ['artist:'.concat(g)],
                                    overrideContextType: K.b.Artist,
                                },
                                queueParams: { index: t },
                                loadContextMeta: !1,
                                entitiesData: x.familiarSubpage.collectionEntitiesData,
                            }),
                            [x.familiarSubpage.collectionEntitiesData, g, A],
                        ),
                        f = null != (s = null == (t = x.familiarSubpage.collectionTracks) ? void 0 : t.length) ? s : 0,
                        k = (0, n.useMemo)(() => {
                            var e;
                            return (0, i.jsx)(c.F, {
                                blockId: p.U.TRACK_LIST,
                                blockType: p.U.TRACK_LIST,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: f,
                                children: (0, i.jsx)(ec, {
                                    isShimmerVisible: x.familiarSubpage.isLoading,
                                    isShimmerActive: !0,
                                    variant: Q.X.PLAYLIST,
                                    shimmersCount: 10,
                                    className: (0, Y.$)(ey().block, ey().tracksBlock),
                                    children:
                                        null == (e = x.familiarSubpage.collectionTracks)
                                            ? void 0
                                            : e.map((e, t) =>
                                                  (0, i.jsx)(
                                                      F.B,
                                                      {
                                                          objectType: l.DomainObjectType.Track,
                                                          objectId: e.id,
                                                          objectPosX: 1,
                                                          objectPosY: t + 1,
                                                          children: (0, i.jsx)(V.K, { track: e, playContextParams: S(e, t) }),
                                                      },
                                                      e.id,
                                                  ),
                                              ),
                                }),
                            });
                        }, [x.familiarSubpage.collectionTracks, f, x.familiarSubpage.isLoading, S]),
                        T = (0, n.useMemo)(() => {
                            if (x.familiarSubpage.shouldShowTitleBlocks)
                                return x.familiarSubpage.isLoading
                                    ? (0, i.jsx)('div', {
                                          className: (0, Y.$)(ey().block, ey().blockHeader),
                                          children: (0, i.jsx)(G.W, { isActive: x.familiarSubpage.isLoading, className: ey().shimmerTitle, radius: 'l' }),
                                      })
                                    : (0, i.jsx)(ee.T, { className: (0, Y.$)(ey().block, ey().blockHeader), title: v({ id: 'entity-names.tracks' }) });
                        }, [x.familiarSubpage.isLoading, x.familiarSubpage.shouldShowTitleBlocks, v]),
                        L = (0, n.useMemo)(() => {
                            if (x.familiarSubpage.shouldShowTitleBlocks) return v({ id: 'entity-names.albums' });
                        }, [x.familiarSubpage.shouldShowTitleBlocks, v]);
                    return (0, i.jsx)(J._, {
                        sourceContextData: b,
                        children: (0, i.jsxs)($.N, {
                            className: ey().root,
                            containerClassName: (0, Y.$)(ey().scrollContainer, ey().important),
                            ref: m,
                            'data-test-id': d.Xk.familiarYou.FAMILIAR_YOU_SCROLLABLE_CONTENT_COLLECTION,
                            children: [
                                (0, i.jsx)(eL, { tabsState: _, tabElementId: h }),
                                (0, i.jsxs)(u.Kp, {
                                    value: _.value,
                                    name: P.COLLECTION,
                                    elementId: h,
                                    className: ey().content,
                                    children: [
                                        (0, i.jsxs)('section', { 'data-test-id': d.Xk.familiarYou.FAMILIAR_YOU_SECTION_TRACK, children: [T, k] }),
                                        (0, i.jsx)(c.F, {
                                            blockId: Z.h.ALBUMS_CAROUSEL,
                                            blockType: Z.h.ALBUMS_CAROUSEL,
                                            blockPosX: 1,
                                            blockPosY: 2,
                                            objectsCount: null != (o = null == (a = x.familiarSubpage.collectionAlbums) ? void 0 : a.length) ? o : 0,
                                            children: (0, i.jsx)(et.O, {
                                                isShimmerVisible: x.familiarSubpage.isLoading,
                                                isShimmerActive: !0,
                                                headerClassName: ey().blockHeader,
                                                containerClassName: ey().block,
                                                title: L,
                                                showHeaderShimmer: x.familiarSubpage.shouldShowTitleBlocks,
                                                'data-test-id': d.Xk.familiarYou.FAMILIAR_YOU_SECTION_ALBUM,
                                                children:
                                                    null == (r = x.familiarSubpage.collectionAlbums)
                                                        ? void 0
                                                        : r.map((e, t) =>
                                                              (0, i.jsx)(
                                                                  F.B,
                                                                  {
                                                                      objectType: l.DomainObjectType.Album,
                                                                      objectId: String(e.id),
                                                                      objectPosX: t + 1,
                                                                      objectPosY: 1,
                                                                      children: (0, i.jsx)(X.a, { album: e, contentLinesCount: 3 }),
                                                                  },
                                                                  e.id,
                                                              ),
                                                          ),
                                            }),
                                        }),
                                    ],
                                }),
                                (0, i.jsx)(ei.A, { children: (0, i.jsx)(ea.w, { className: ey().footer }) }),
                            ],
                        }),
                    });
                }),
                eN = (0, s.PA)((e) => {
                    var t, a;
                    let { forwardRef: r, tabsState: s, tabElementId: o, artistId: m } = e,
                        { artist: _ } = (0, C.g)(),
                        { from: h } = (0, q.f)(),
                        g = eu({ artistId: m, entityContextType: W.h.ARTIST_FAMILIAR_FROM_WAVE }),
                        x = (0, n.useCallback)(
                            (e, t) => ({
                                contextData: {
                                    type: z.K.Various,
                                    meta: { id: String(m) },
                                    from: h,
                                    overrideAutoflowSeeds: ['artist:'.concat(m)],
                                    overrideContextType: K.b.Artist,
                                },
                                queueParams: { index: t },
                                loadContextMeta: !1,
                                entitiesData: _.familiarSubpage.vibeEntitiesData,
                            }),
                            [_.familiarSubpage.vibeEntitiesData, m, h],
                        ),
                        v = null != (a = null == (t = _.familiarSubpage.vibeTracks) ? void 0 : t.length) ? a : 0,
                        A = (0, n.useMemo)(() => {
                            var e;
                            return (0, i.jsx)(c.F, {
                                blockId: p.U.TRACK_LIST,
                                blockType: p.U.TRACK_LIST,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: v,
                                children: (0, i.jsx)(ec, {
                                    isShimmerVisible: _.familiarSubpage.isLoading,
                                    isShimmerActive: !0,
                                    variant: Q.X.PLAYLIST,
                                    shimmersCount: 10,
                                    className: (0, Y.$)(ey().block, ey().tracksBlock),
                                    children:
                                        null == (e = _.familiarSubpage.vibeTracks)
                                            ? void 0
                                            : e.map((e, t) =>
                                                  (0, i.jsx)(
                                                      F.B,
                                                      {
                                                          objectType: l.DomainObjectType.Track,
                                                          objectId: e.id,
                                                          objectPosX: 1,
                                                          objectPosY: t + 1,
                                                          children: (0, i.jsx)(V.K, { track: e, playContextParams: x(e, t) }),
                                                      },
                                                      e.id,
                                                  ),
                                              ),
                                }),
                            });
                        }, [_.familiarSubpage.isLoading, _.familiarSubpage.vibeTracks, v, x]);
                    return (0, i.jsx)(J._, {
                        sourceContextData: g,
                        children: (0, i.jsxs)($.N, {
                            className: ey().root,
                            containerClassName: (0, Y.$)(ey().scrollContainer, ey().important),
                            ref: r,
                            'data-test-id': d.Xk.familiarYou.FAMILIAR_YOU_SCROLLABLE_CONTENT_VIBE,
                            children: [
                                (0, i.jsx)(eL, { tabsState: s, tabElementId: o }),
                                (0, i.jsx)(u.Kp, { value: s.value, name: P.VIBE, elementId: o, className: ey().content, children: A }),
                                (0, i.jsx)(ei.A, { children: (0, i.jsx)(ea.w, { className: ey().footer }) }),
                            ],
                        }),
                    });
                });
            var eI = a(19696),
                eR = a(52559),
                eO = a.n(eR);
            let ew = (e) => {
                let { tabsState: t, tabElementId: a } = e,
                    r = (0, n.useMemo)(() => {
                        switch (t.value) {
                            case P.COLLECTION:
                                return (0, i.jsx)(em.A, { id: 'error-messages.empty-artist-familiar-collection-title' });
                            case P.VIBE:
                                return (0, i.jsx)(em.A, { id: 'error-messages.empty-artist-familiar-vibe-title' });
                        }
                    }, [t.value]);
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsx)(eL, { tabsState: t, tabElementId: a }),
                        (0, i.jsxs)('div', {
                            className: eO().root,
                            children: [
                                (0, i.jsx)(eI.t, { className: eO().icon, variant: 'attention', size: 'xxxl' }),
                                (0, i.jsx)(e_.t, { className: eO().title, variant: 'h3', size: 'xs', children: r }),
                            ],
                        }),
                    ],
                });
            };
            var eP = a(93317);
            let eM = (0, s.PA)((e) => {
                    let { tabsState: t, tabElementId: a } = e,
                        { artist: r } = (0, C.g)(),
                        { formatMessage: s } = (0, H.A)(),
                        { isScrolling: l } = (0, n.useContext)(ep.B),
                        o = (0, eh.W)(),
                        c = eS(t);
                    return (0, i.jsx)(eP.Y, {
                        variant: eP.V.COMPOSITE,
                        staticClassName: (0, Y.$)(ek().staticHeader, ek().important),
                        'aria-hidden': !l,
                        stickyClassName: (0, Y.$)(ek().stickyHeader, ek().important),
                        stickyChild: (0, i.jsxs)('div', {
                            className: ek().container,
                            'data-test-id': d.Xk.artist.ARTIST_FAMILIAR_PAGE_STICKY_HEADER,
                            children: [
                                o.canBack && (0, i.jsx)(eg.L, { withForwardControl: !1, withBackwardControl: o.canBack, shouldFocusOnMount: !1, buttonSize: 'xs' }),
                                (0, i.jsxs)(ev.wI, {
                                    isShimmerVisible: r.familiarSubpage.isLoading,
                                    shimmer: (0, i.jsx)(eT, {}),
                                    className: ek().tabs,
                                    elementId: a,
                                    onTabChange: c,
                                    ...t,
                                    children: [
                                        (0, i.jsx)(ex.o, {
                                            className: ek().tab,
                                            value: P.COLLECTION,
                                            title: s({ id: 'page.familiar-collection' }),
                                            'aria-hidden': !l,
                                            tabIndex: l ? 0 : -1,
                                        }),
                                        (0, i.jsx)(ex.o, {
                                            className: ek().tab,
                                            value: P.VIBE,
                                            title: s({ id: 'page.familiar-vibe' }),
                                            'aria-hidden': !l,
                                            tabIndex: l ? 0 : -1,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    });
                }),
                eD = (0, s.PA)((e) => {
                    var t, a, s;
                    let { artistId: T, preloadedArtist: L, preloadedFamiliar: j } = e,
                        y = (0, r.useSearchParams)(),
                        { artist: E } = (0, C.g)(),
                        { contentScrollRef: N, setContentScrollRef: I } = (0, x.g)(),
                        R = (0, n.useId)(),
                        O = (0, n.useMemo)(() => {
                            switch (y.get(b.K.TAB)) {
                                case A.J.COLLECTION:
                                    break;
                                case A.J.VIBE:
                                    return P.VIBE;
                            }
                            return P.COLLECTION;
                        }, [y]),
                        U = (0, u.zb)(O),
                        Y = (0, h.S)({ artist: null == (t = E.meta) ? void 0 : t.artist, shouldHistoryBack: !0 });
                    ((0, D.G)(T),
                        (0, n.useEffect)(() => {
                            var e;
                            (null == (e = E.meta) ? void 0 : e.artist.isUnsafeLegal) && Y();
                        }, [null == (a = E.meta) ? void 0 : a.artist.isUnsafeLegal, Y]),
                        (0, M._)(E, T),
                        (0, n.useEffect)(
                            () => () => {
                                E.familiarSubpage.reset();
                            },
                            [E],
                        ),
                        (0, v.J)(E.familiarSubpage.isResolved),
                        E.familiarSubpage.isNotFound && (0, r.notFound)());
                    let H = (0, n.useMemo)(() => {
                            switch (U.value) {
                                case P.COLLECTION:
                                    if (E.familiarSubpage.isResolved && !E.familiarSubpage.hasCollectionEntities)
                                        return (0, i.jsx)(ew, { tabsState: U, tabElementId: R });
                                    return (0, i.jsx)(eE, { tabsState: U, forwardRef: I, tabElementId: R, artistId: T });
                                case P.VIBE:
                                    if (E.familiarSubpage.isResolved && !E.familiarSubpage.hasVibeTracks) return (0, i.jsx)(ew, { tabsState: U, tabElementId: R });
                                    return (0, i.jsx)(eN, { tabsState: U, forwardRef: I, tabElementId: R, artistId: T });
                            }
                        }, [E.familiarSubpage.hasCollectionEntities, E.familiarSubpage.hasVibeTracks, E.familiarSubpage.isResolved, T, I, R, U]),
                        F = [];
                    return (E.familiarSubpage.isNeededToLoad && F.push(E.familiarSubpage.getData({ preloadedFamiliar: j, artistId: T })),
                    E.infoLoadingState.isNeededToLoad && F.push(E.getInfo({ artistId: T, preloadedArtist: L })),
                    ((e) => {
                        var t;
                        let { fullscreenVideoPlayer: a } = (0, C.g)(),
                            i = null == e || null == (t = e.meta) ? void 0 : t.artist,
                            r = null == e ? void 0 : e.infoLoadingState.isLoading,
                            s = null == e ? void 0 : e.infoLoadingState.isRejected,
                            l = (0, n.useCallback)((e) => (s ? {} : i && !r ? w({ artist: (0, f.E)(i) }, e) : void 0), [i, r, s]);
                        (0, k.C)(a.modal.isOpened ? null : l);
                    })(E),
                    F.length && (0, n.use)(Promise.allSettled(F)),
                    E.familiarSubpage.isRejected && !E.familiarSubpage.isNotFound)
                        ? (0, i.jsx)(m.SomethingWentWrong, {})
                        : (null == (s = E.meta) ? void 0 : s.artist.isLegalRejected)
                          ? (0, i.jsx)(S.M, { data: E.meta.artist.resolvedModalData })
                          : (0, i.jsx)(o.a, {
                                shouldTrackIncomingDeeplink: !0,
                                pageId: l.AppScreen.TrackListScreen,
                                pageIdForFrom: g.b.FAMILIAR_YOU,
                                mainObjectId: T,
                                mainObjectType: l.DomainObjectType.Artist,
                                children: (0, i.jsx)(_.h, {
                                    scrollElement: N,
                                    headerThreshold: 148,
                                    children: (0, i.jsxs)('div', {
                                        className: B().root,
                                        'data-test-id': d.Xk.artist.ARTIST_FAMILIAR_PAGE,
                                        children: [
                                            (0, i.jsx)(eM, { tabElementId: R, tabsState: U }),
                                            (0, i.jsx)(c.F, {
                                                blockId: '',
                                                blockType: '',
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: 1,
                                                blockIdForFrom: p.U.DEFAULT,
                                                children: H,
                                            }),
                                        ],
                                    }),
                                }),
                            });
                });
            var eU = a(21438);
            let eB = () => {
                let e = (0, r.useSearchParams)().get('artistId');
                return ((e && (0, eU.L)(e)) || (0, r.notFound)(), (0, i.jsx)(eD, { artistId: e }));
            };
        },
        59758: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { b: () => i }),
                (function (e) {
                    ((e.Album = 'album'), (e.Artist = 'artist'), (e.Playlist = 'playlist'), (e.Radio = 'fm_radio'), (e.Other = 'other'), (e.Search = 'search'));
                })(i || (i = {})));
        },
        60266: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => n });
            var i = a(88800);
            a(30282);
            var r = a(11006),
                s = a.n(r);
            let n = (e) => {
                let { children: t } = e;
                return (0, i.jsx)('footer', { className: s().empty });
            };
        },
        62293: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => r });
            var i = a(97956);
            let r = (e) => {
                let { checkExperiment: t, getDisclaimerContent: a, getExplicitContent: r, userRegion: s } = e;
                return 'ru' === s && t(i.z.WebNextFooterDisclaimer, 'on') ? a() : r();
            };
        },
        63512: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => n });
            var i = a(53548),
                r = a(94144),
                s = a(67174);
            let n = (e) => {
                var t;
                let { setDeeplink: a } = null != (t = (0, r.P)()) ? t : {};
                (0, i.useEffect)(() => {
                    if (e) {
                        let { href: t } = (0, s.u)('/artist/:artistId', { params: { artistId: e } });
                        null == a || a(t);
                    }
                    return () => {
                        null == a || a(null);
                    };
                }, [e, a]);
            };
        },
        65523: (e, t, a) => {
            'use strict';
            a.d(t, { U: () => l });
            var i = a(4086),
                r = a(41928),
                s = a(44084);
            let n = new WeakMap(),
                l = () =>
                    ((e) => {
                        if (e instanceof s.r) return e;
                        let t = n.get(e);
                        if (t) return t;
                        let a = {
                            log: (t, a) => e.info(t, a),
                            trace: (t, a) => e.trace(t, a),
                            debug: (t, a) => e.debug(t, a),
                            info: (t, a) => e.info(t, a),
                            warn: (t, a) => e.warn(t, a),
                            error: (t, a) => e.error(t, a),
                            fatal: (t, a) => e.fatal(t, a),
                            child: (t) => e.child(t),
                        };
                        return (n.set(e, a), a);
                    })((0, r.N)().get(i.Zf));
        },
        72130: (e) => {
            e.exports = { root: 'TabCarousel_root__8DoRy' };
        },
        72542: (e, t, a) => {
            'use strict';
            a.d(t, { Xn: () => s, cy: () => r, pE: () => i });
            let i = {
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
                r = 'yandex',
                s = 'ru-RU';
        },
        73805: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => w });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(53548),
                l = a(50987),
                o = a(80822),
                c = a(17392),
                d = a(18755),
                u = a(19696),
                m = a(24792),
                _ = a(24767),
                h = a(42174),
                p = a(31006);
            let g = (e) => {
                let { className: t, variant: a = 'text', onClick: r, iconClassName: s, iconSize: o, size: d = 's', ariaLabel: m } = e,
                    { formatMessage: _ } = (0, l.A)(),
                    h = null != m ? m : _({ id: 'play-queue.delete-from-queue' }),
                    g = (0, n.useCallback)(
                        (e) => {
                            (null == r || r(), e.stopPropagation());
                        },
                        [r],
                    );
                return (0, i.jsx)(p.t, {
                    className: t,
                    withRipple: !1,
                    variant: a,
                    size: d,
                    radius: 'round',
                    'aria-label': h,
                    onClick: g,
                    icon: (0, i.jsx)(u.t, { size: o, className: s, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var x = a(5407),
                v = a(57934),
                C = a(55693),
                A = a(72288),
                b = a(49738),
                S = a(56446),
                f = a(64546),
                k = a(29831),
                T = a(30123),
                L = a(54965),
                j = a(11534),
                y = a(82092),
                E = a.n(y),
                N = a(79262),
                I = a(41867),
                R = a.n(I);
            let O = (0, s.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: a } = (0, l.A)();
                    return t.isDownloaded
                        ? (0, i.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': a({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, i.jsx)(N.A, { value: t.downloadingProgress, size: 16, className: R().downloadingProgress, progressBarClassName: R().progress })
                          : null;
                }),
                w = (0, s.PA)((e) => {
                    var t;
                    let {
                            className: a,
                            track: s,
                            withLightning: p,
                            ignoreDislikedStyles: y,
                            onLikeClick: N,
                            onContextMenuLike: I,
                            onContextMenuDislike: R,
                            utmLink: w,
                            withSecondaryColor: P,
                            handleRemove: M,
                            withTrailer: D = !0,
                            likeIconSize: U = 'xxs',
                            removeButtonAriaLabel: B,
                            hideControls: Y,
                        } = e,
                        { user: H, trailer: F } = (0, A.g)(),
                        { formatMessage: W } = (0, l.A)(),
                        { sendLikeSearchFeedback: z } = (0, C.z)(),
                        [K, $] = (0, n.useState)(!1),
                        [G, X] = (0, n.useState)(!1),
                        V = (0, x.P)(),
                        Z = (0, h.K)(s),
                        {
                            duration: q,
                            lightning: J,
                            ugc: Q,
                        } = ((e, t, a) => {
                            var i;
                            let { withLightning: r, isUGC: s } = t,
                                n = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / T.k7);
                                              return (0, L.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== n ? { text: n, ariaLabel: (0, k.j)(Math.round((null != (i = e.durationMs) ? i : 0) / 1e3), a) } : null,
                                lightning: r ? { label: a({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: s ? { label: a({ id: 'ugc.track-description' }) } : null,
                            };
                        })(s, { withLightning: p, isUGC: s.isUGC }, W),
                        ee = (0, v.F)(),
                        et = H.hasPlus,
                        ea = !s.isRemoved && s.isAvailableForInteraction && !Y,
                        ei = (0, d.c)(async () => {
                            (K || s.isLiked || ($(!0), null == z || z()), await Z(), null == N || N(s.isLiked));
                        }),
                        er = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        es = (0, d.c)((e) => {
                            if ((e.stopPropagation(), V())) return void e.preventDefault();
                            (F.openTrackTrailer(s.id), ee(o.DomainObjectType.Track, s.id));
                        }),
                        en = (0, n.useMemo)(() => {
                            if (ea)
                                return (0, i.jsx)('div', {
                                    onClick: er,
                                    children: (0, i.jsx)(j._, {
                                        track: s,
                                        open: G,
                                        onOpenChange: X,
                                        placement: 'bottom',
                                        icon: (0, i.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: w,
                                        className: (0, r.$)(E().contextMenu, { [E().contextMenu_visible]: G }),
                                        handleRemove: M,
                                        withTrailer: D,
                                        onLikeAccepted: I,
                                        onDislikeAccepted: R,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [er, M, G, ea, D, s, w, I, R]);
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(E().root, E().controls, a, {
                            [E().controls_dislikedControls]: s.isDisliked,
                            [E().controls_dislikedColors]: s.isDisliked && !y,
                            [E().controls_disabled]: !s.isAvailableForInteraction,
                            [E().root_withSecondaryColor]: P,
                        }),
                        children: [
                            J && (0, i.jsx)(u.t, { 'aria-label': J.label, size: 'xxs', className: E().lightning, variant: 'lightning' }),
                            Q &&
                                (0, i.jsxs)(m.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, i.jsx)(u.t, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: E().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, i.jsx)(m.Z, { children: Q.label }),
                                    ],
                                }),
                            et && (0, i.jsx)('div', { className: (0, r.$)(E().item, E().downloadIcon), children: (0, i.jsx)(O, { track: s }) }),
                            M && !Y && (0, i.jsx)(g, { size: 'xs', iconSize: 'xxs', className: (0, r.$)(E().item, E().removeButton), onClick: M, ariaLabel: B }),
                            ea &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(b.c, {
                                        size: 'xs',
                                        iconSize: U,
                                        className: (0, r.$)(E().item, E().likeIcon),
                                        isLiked: s.isLiked,
                                        onClick: ei,
                                        disabled: !H.isAuthorized,
                                    }),
                                }),
                            (null == (t = s.trailer) ? void 0 : t.isAvailable) &&
                                s.isAvailableForInteraction &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(S.k, {
                                        className: (0, r.$)(E().item, E().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: es,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, r.$)(E().item, E().contextMenuWrapper),
                                children: [
                                    null !== q &&
                                        (0, i.jsx)(_.t, {
                                            variant: 'span',
                                            className: (0, r.$)(E().duration, { [E().duration_hidden]: G && ea }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': q.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: q.text }),
                                        }),
                                    en,
                                ],
                            }),
                        ],
                    });
                });
        },
        76099: (e, t, a) => {
            'use strict';
            a.d(t, { wI: () => C, zr: () => x, nR: () => v });
            var i = a(88800),
                r = a(65724),
                s = a(53548),
                n = a(17392),
                l = a(85491),
                o = a(1952),
                c = a(8273),
                d = a(16740),
                u = a.n(d);
            let m = (e) => {
                    let { isActive: t } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(u().root, u().root_withCovers),
                        children: [
                            (0, i.jsx)(c.E, { width: 36 }),
                            (0, i.jsxs)('div', {
                                className: u().lines,
                                children: [
                                    (0, i.jsx)(o.W, { isActive: t, width: 98, className: u().title }),
                                    (0, i.jsx)(o.W, { isActive: t, width: 85, className: u().subtitle }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (e) => {
                    let { isActive: t, className: a } = e;
                    return (0, i.jsx)('div', { className: (0, r.$)(u().root, a), children: (0, i.jsx)(o.W, { isActive: t, width: 78, className: u().tab }) });
                };
            var h = a(72130),
                p = a.n(h);
            let g = (e) => {
                    let { isShimmerVisible: t, value: a, shimmer: s, children: n, onTabChange: o, className: c, elementId: d, forwardRef: u, ...m } = e;
                    return t && s ? s : (0, i.jsx)(l.tU, { className: (0, r.$)(p().root, c), value: a, elementId: d, onTabChange: o, ref: u, ...m, children: n });
                },
                x = (e) => {
                    let { isActive: t, className: a, shimmerClassName: s, count: n = 2 } = e;
                    return (0, i.jsx)('div', {
                        className: (0, r.$)(p().root, a),
                        children: Array.from({ length: n }, (e, a) => (0, i.jsx)(_, { isActive: t, className: s }, a)),
                    });
                },
                v = (e) => {
                    let { className: t, isActive: a, count: s = 2 } = e;
                    return (0, i.jsx)('div', { className: (0, r.$)(p().root, t), children: Array.from({ length: s }, (e, t) => (0, i.jsx)(m, { isActive: a }, t)) });
                },
                C = (0, s.forwardRef)((e, t) => {
                    let { ...a } = e;
                    return (0, i.jsx)(g, { forwardRef: t, ...a, 'data-test-id': n.S7.TAB_CAROUSEL });
                });
        },
        77863: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => i });
            var i = (function (e) {
                return ((e.APP = 'app'), (e.SUMMARY_LARGE_IMAGE = 'summary_large_image'), e);
            })({});
        },
        78180: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => i });
            var i = (function (e) {
                return ((e.COLLECTION = 'collection'), (e.VIBE = 'vibe'), e);
            })({});
        },
        81685: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => r });
            var i = a(29201);
            let r = (e) => {
                var t, a;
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
                                            disclaimers: (0, i.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '' },
                          various: e.various || !1,
                          contentRestrictions: { available: null == (a = e.isAvailable) || a, disclaimers: (0, i.H)(e.disclaimers) },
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
        83418: (e, t, a) => {
            'use strict';
            function i(e) {
                let { host: t, url: a } = e;
                return a || (t ? 'https://'.concat(t, '/meta/home.jpg') : '');
            }
            a.d(t, { v: () => i });
        },
        83602: (e, t, a) => {
            'use strict';
            a.d(t, { E: () => u });
            var i = a(9519),
                r = a(72542),
                s = a(21424),
                n = a(4653);
            let l = (e) => n.U.parseAcceptLanguage(null != e ? e : void 0);
            var o = a(53470);
            let c = (e) => {
                var t;
                return null != (t = { ru: o.$.RU, en: o.$.EN, uz: o.$.UZ, kk: o.$.KK }[e]) ? t : o.$.RU;
            };
            var d = a(95330);
            class u {
                static getDefaultLocale() {
                    return new Intl.Locale(r.Xn);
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
                    return c((0, s.k)(this.config, this.config.defaultLang));
                }
                getLanguage() {
                    return c((0, s.k)(this.config, this.language));
                }
                setLanguage(e) {
                    var t, a, i;
                    let r = (0, s.k)(this.config, e);
                    r !== (null == (t = this.storage) ? void 0 : t.get()) &&
                        (null == (a = this.storage) || a.set(r), null == (i = this.changeLanguageHandler) || i.onChangeLanguage(r));
                }
                getDictionary() {
                    if (!this.dictionary)
                        throw Error(
                            '\n                There is no downloaded CompiledTranslations!\n                I18NStorage.loadDictionary() must be called.\n            ',
                        );
                    return this.dictionary;
                }
                getAvailableLanguages() {
                    return this.config.langs.map((e) => c((0, s.k)(this.config, e)));
                }
                async loadDictionary() {
                    let e = (0, s.k)(this.config, this.language);
                    try {
                        this.dictionary = await (0, d.M)(e);
                    } catch (t) {
                        (t instanceof Error && this.logger.error(t, { language: e }), (this.dictionary = {}));
                    }
                    return this.dictionary;
                }
                constructor({ serverDetectedLocale: e, isBuildTypeDesktop: t, storage: a, changeLanguageHandler: o, logger: c }) {
                    let d;
                    if (
                        ((0, i._)(this, 'language', void 0),
                        (0, i._)(this, 'storage', void 0),
                        (0, i._)(this, 'dictionary', void 0),
                        (0, i._)(this, 'config', void 0),
                        (0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'changeLanguageHandler', void 0),
                        (0, i._)(this, 'serverDetectedLocale', void 0),
                        (this.storage = a),
                        (this.logger = c),
                        (this.changeLanguageHandler = o),
                        (this.serverDetectedLocale = e),
                        (this.config = r.pE[r.cy]),
                        t)
                    ) {
                        if ('undefined' != typeof navigator) {
                            var u;
                            let e;
                            d = ((e = this.config), new n.U({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: !0 })).getLang({
                                cookieLang: (null == (u = this.storage) ? void 0 : u.get()) || void 0,
                                acceptLangs: l(navigator.languages.join()),
                            });
                        }
                    } else [d] = l(e) || [];
                    this.language = (0, s.k)(this.config, d);
                }
            }
        },
        86535: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => r });
            var i = a(64284),
                r = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(i.U.RUP, '_').concat(i.U.MAIN, '-').concat(i.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(i.U.DISCOGRAPHY, '_').concat(i.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(i.U.ALBUMS, '_').concat(i.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(i.U.COMPILATIONS, '_').concat(i.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(i.U.ARTISTS, '_').concat(i.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(i.U.CLIPS, '_').concat(i.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(i.U.DISCOVERY, '_').concat(i.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(i.U.SEARCH, '_').concat(i.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(i.U.PLAYLISTS, '_').concat(i.U.SIMILAR, '_').concat(i.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(i.U.SEARCH, '_').concat(i.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        87366: (e, t, a) => {
            'use strict';
            a.d(t, { o: () => p });
            var i = a(88800),
                r = a(65724),
                s = a(53548),
                n = a(17392),
                l = a(1952),
                o = a(85491),
                c = a(97674),
                d = a(24767),
                u = a(81877),
                m = a(8273),
                _ = a(58014),
                h = a.n(_);
            let p = (e) => {
                let {
                        className: t,
                        value: a,
                        title: _,
                        subtitle: p,
                        covers: g,
                        titleClassName: x,
                        withCovers: v,
                        withHeading: C,
                        withSubtitle: A,
                        isShimmerVisible: b,
                        ...S
                    } = e,
                    f = (0, s.useMemo)(
                        () =>
                            C
                                ? (0, i.jsx)(c.t, { className: (0, r.$)(h().title, x), variant: 'div', size: 'xs', weight: 'bold', lineClamp: 1, children: _ })
                                : (0, i.jsx)(d.t, {
                                      className: (0, r.$)(h().title, x),
                                      variant: 'div',
                                      type: 'controls',
                                      size: 'm',
                                      weight: 'bold',
                                      lineClamp: 1,
                                      children: _,
                                  }),
                        [_, x, C],
                    ),
                    k = (0, s.useMemo)(
                        () =>
                            v && !g && b
                                ? (0, i.jsx)(m.E, { width: 36, count: 1 })
                                : g
                                  ? (0, i.jsx)('span', {
                                        className: h().covers,
                                        children: g.map((e, t) => (0, i.jsx)(u.B, { className: h().image, src: e, fit: 'cover', size: 50, withAvatarReplace: !0 }, t)),
                                    })
                                  : null,
                        [g, b, v],
                    ),
                    T = (0, s.useMemo)(
                        () =>
                            A && !p && b
                                ? (0, i.jsx)(l.W, { isActive: !0, width: 84, className: h().shimmerSubtitle })
                                : p
                                  ? (0, i.jsx)(d.t, { className: h().subtitle, variant: 'div', type: 'controls', size: 's', weight: 'medium', lineClamp: 1, children: p })
                                  : null,
                        [b, p, A],
                    );
                return (0, i.jsxs)(o.oz, {
                    value: a,
                    className: (0, r.$)(
                        h().root,
                        { [h().tab_size_s]: !A && v, [h().tab_size_m]: !A && !v, [h().tab_withCovers]: v, [h().tab_withMissingCovers]: v && !g },
                        t,
                    ),
                    'data-test-id': n.S7.TAB,
                    ...S,
                    children: [k, (0, i.jsxs)('span', { className: h().description, children: [f, T] })],
                });
            };
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        91241: (e, t, a) => {
            'use strict';
            a.d(t, { l: () => i });
            let i = 'ru';
        },
        91959: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => r });
            var i = a(58217);
            let r = (e) => {
                let { artist: t, callback: a, shouldHistoryBack: r } = e;
                return (0, i.l)({ entity: t, callback: a, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
            };
        },
        93015: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => p });
            var i = a(88800),
                r = a(98644),
                s = a(65724),
                n = a(53548),
                l = a(50987),
                o = a(1952),
                c = a(13797),
                d = a.n(c);
            let u = (e) => {
                let { isActive: t, className: a } = e,
                    { formatMessage: r } = (0, l.A)(),
                    c = (0, n.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                return (0, i.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, s.$)(d().root, a),
                    children: [
                        (0, i.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, i.jsx)('div', { className: d().coverContainer, children: (0, i.jsx)(o.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, i.jsx)('div', { className: d().textContainer, children: (0, i.jsx)(o.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, i.jsx)(o.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var m = a(26835),
                _ = a.n(m);
            let h = (e) => {
                    let { isActive: t, className: a } = e,
                        { formatMessage: r } = (0, l.A)(),
                        c = (0, n.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                    return (0, i.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, s.$)(_().root, a),
                        children: [
                            (0, i.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, i.jsx)(o.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, i.jsx)('div', { className: _().textContainer, children: (0, i.jsx)(o.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, i.jsx)(o.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                p = (e) => {
                    let { isActive: t, variant: a, className: s } = e;
                    switch (a) {
                        case r.X.PLAYLIST:
                            return (0, i.jsx)(h, { isActive: t, className: s });
                        case r.X.ALBUM:
                            return (0, i.jsx)(u, { isActive: t, className: s });
                    }
                };
        },
        94144: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => r, P: () => s });
            var i = a(53548);
            let r = (0, i.createContext)(null),
                s = () => (0, i.useContext)(r);
        },
        95330: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => c, X: () => o });
            var i = a(39499),
                r = a(72542);
            let s = async (e) => e.then((e) => e.default),
                n = r.pE[r.cy],
                l = n.langs.reduce((e, t) => (e.set(t, async () => s(a(3017)('./'.concat(t, '.json')))), e), new Map()),
                o = n.langs.reduce((e, t) => (e.set(t, async () => s(a(46646)('./'.concat(t, '.json')))), e), new Map()),
                c = async function (e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l,
                        a = t.get(e),
                        r = t.get('ru');
                    if (a) return a();
                    if (r) return r();
                    throw new i.t('No translations for '.concat(e, ' or ru languages'));
                };
        },
        95993: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => o });
            var i = a(53548),
                r = a(18755),
                s = a(58217),
                n = a(72288),
                l = a(85587);
            let o = (e) => {
                let { track: t, callback: a, disclaimerRejectHandler: o, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: m },
                    } = (0, n.g)(),
                    _ = (0, s.l)({ entity: c && !c.isOpened ? null : t, entityType: l.n.TRACK, callback: a, onReject: o, preventDefaultWhenSafe: !1 }),
                    h = (0, r.c)(() => (null == c ? void 0 : c.onClose())),
                    p = m.isOpened && u.type === l.Z.REJECT && u.entityType === l.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && p && h();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, p, h]),
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && _();
                    }, [_, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, r.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), m.open());
                            return;
                        }
                        _(e);
                    })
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
        97434: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => l });
            var i = a(18755),
                r = a(46422),
                s = a(4370),
                n = a(85587);
            let l = (e, t) => {
                let a = (0, r.W)();
                return (0, i.c)(() => {
                    var i;
                    (null == t || t(),
                        (null == e ? void 0 : e.type) === n.Z.UNSAFE && e.shouldHistoryBack && (a.canBack ? a.back() : a.replaceState({ href: s.Z.main.href })),
                        null == e || null == (i = e.onDisclaimerRejectHandler) || i.call(e));
                });
            };
        },
        98774: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => s });
            var i = a(51724),
                r = a(20775);
            let s = (e) => {
                let { available: t, disclaimers: a } = (0, i.f)(e);
                return (0, r.x)(t, a) ? { index: !1, follow: !0 } : void 0;
            };
        },
        98904: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => T });
            var i = a(88800),
                r = a(65724),
                s = a(84961),
                n = a(50987),
                l = a(30282),
                o = a(94144),
                c = a(51072),
                d = a(3150);
            let u = (e) => {
                let { formatMessage: t, language: a, tld: i, year: r } = e;
                return {
                    year: r,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, i, a) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, i, a) },
                };
            };
            var m = a(62293),
                _ = a(99839);
            let h = (e) => e(new Date(), (0, _.m)());
            var p = a(51611),
                g = a(72288),
                x = a(11006),
                v = a.n(x),
                C = a(17392),
                A = a(24767),
                b = a(91292);
            let S = (e) => {
                    let { className: t, data: a } = e;
                    return (0, i.jsxs)('div', {
                        className: (0, r.$)(v().copyrights, t),
                        'data-test-id': C.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, i.jsxs)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: v().text,
                                children: [
                                    '\xa9 ',
                                    a.year,
                                    ' \xa0',
                                    (0, i.jsx)(b.N, {
                                        target: '_blank',
                                        href: a.yandexMusic.url,
                                        className: (0, r.$)(v().copyrightLink, v().yandexMusicLink),
                                        'data-test-id': C.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: a.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, i.jsx)(A.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, i.jsx)(b.N, {
                                target: '_blank',
                                href: a.yandexProjects.url,
                                className: v().copyrightLink,
                                'data-test-id': C.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: a.yandexProjects.title,
                            }),
                        ],
                    });
                },
                f = (e) => {
                    let { disclaimer: t, links: a } = e;
                    return (0, i.jsxs)('div', {
                        className: v().links,
                        children: [
                            (0, i.jsx)('ol', {
                                className: v().list,
                                'data-test-id': C.S7.FOOTER_LINKS_LIST,
                                children: a.map((e) => {
                                    let { id: t, title: a, url: r } = e;
                                    return (0, i.jsx)(
                                        'li',
                                        {
                                            className: v().item,
                                            children: (0, i.jsx)(b.N, { target: '_blank', href: r, className: v().link, 'data-test-id': C.S7.FOOTER_LINK, children: a }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, i.jsx)(A.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: v().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': C.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                k = (e) => {
                    let { className: t, data: a } = e;
                    return (0, i.jsxs)('footer', {
                        className: (0, r.$)(v().root, v().important, t),
                        'data-test-id': C.S7.FOOTER,
                        children: [(0, i.jsx)(f, { links: a.links, disclaimer: a.disclaimer }), (0, i.jsx)(S, { data: a.copyrights })],
                    });
                };
            (0, s.PA)((e) => {
                let { className: t } = e,
                    { location: a } = (0, g.g)(),
                    { formatDate: r, formatMessage: s } = (0, n.A)(),
                    { language: l } = (0, p.h)(),
                    o = u({ formatMessage: s, language: l, tld: a.tld, year: h(r) });
                return (0, i.jsx)(S, { className: t, data: o });
            });
            let T = (0, s.PA)((e) => {
                var t;
                let { className: a } = e,
                    { experiments: s, location: _, user: x } = (0, g.g)(),
                    { formatDate: C, formatMessage: A } = (0, n.A)(),
                    { isEnabled: b } = null != (t = (0, o.P)()) ? t : {},
                    { language: S } = (0, p.h)(),
                    f = ((e) => {
                        let { checkExperiment: t, formatMessage: a, isWebApplication: i, language: r, tld: s, userRegion: n, year: l } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: a, tld: i, language: r, userRegion: s } = e,
                                    n = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, i, r) },
                                    l = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, i, r) },
                                    o = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, i, r) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, i, r),
                                    },
                                    m = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, i, r) },
                                    _ = [n, o, u];
                                return (a && 'ru' === s && _.push(l), _.push(m), _);
                            })({ formatMessage: a, isWebApplication: i, language: r, tld: s, userRegion: n }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => a({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => a({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: u({ formatMessage: a, language: r, tld: s, year: l }),
                        };
                    })({
                        checkExperiment: (e, t) => s.checkExperiment(e, t),
                        formatMessage: A,
                        isWebApplication: l.$3,
                        tld: _.tld,
                        language: S,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: h(C),
                    });
                return (0, i.jsx)(k, { className: (0, r.$)({ [v().root_withOffsetForDeeplink]: b }, a), data: f });
            });
        },
        99625: (e) => {
            e.exports = { root: 'ArtistFamiliarPage_root__9Zjo0' };
        },
        99839: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 692, 3776, 3089, 3418, 1191, 5926, 4119, 4981, 5395, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 9306, 2779, 5200,
                1424, 3317, 5847, 2591, 3291, 79, 467, 763, 2670, 7358,
            ],
            () => e((e.s = 228)),
        ),
            (_N_E = e.O()));
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6413],
    {
        2350: (e) => {
            e.exports = {
                root: 'CarouselBlock_root__aeOla',
                controls: 'CarouselBlock_controls__vsHCR',
                shimmerTitle: 'CarouselBlock_shimmerTitle__ZXIRx',
                item: 'CarouselBlock_item__DatZ2',
                important: 'CarouselBlock_important__AARmP',
            };
        },
        4182: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { r: () => r }),
                (function (e) {
                    ((e.RU = 'ru'), (e.COM = 'com'), (e.KZ = 'kz'), (e.BY = 'by'), (e.UZ = 'uz'), (e.KG = 'kg'));
                })(r || (r = {})));
        },
        6322: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => o });
            var r = i(88800),
                s = i(15077),
                n = i(33719);
            let o = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(n.k, {
                    closeToast: i,
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    coverUri: t.coverUri,
                    entityTitle: t.title,
                    isPinned: t.isPinned,
                    radius: 's',
                });
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => _ });
            var r = i(88800),
                s = i(74648),
                n = i(58390),
                o = i(17392),
                a = i(18755),
                l = i(31006),
                c = i(24767),
                d = i(99890),
                u = i(4086),
                m = i(41928);
            let _ = (e) => {
                let { size: t = 'm', variant: i = 'default', color: _ = 'primary', withRipple: h = !0, buttonText: p, isBlock: k, key: C, className: x } = e,
                    v = (0, n.useRouter)(),
                    g = (0, m.N)().get(u.QG),
                    S = (0, a.c)(() => {
                        g.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), v.push(g.authorizationUrl));
                    });
                return (0, r.jsx)(
                    l.t,
                    {
                        onClick: S,
                        className: x,
                        isBlock: k,
                        color: _,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': o.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(s.A, { id: 'authorization.enter-button' }) }),
                    },
                    C,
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
        10829: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                a = i(17392),
                l = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                m = i(13619),
                _ = i(73805),
                h = i(15232),
                p = i(56712),
                k = i(26243),
                C = i.n(k);
            let x = (0, n.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: n,
                        className: k,
                        withDNDBlock: x,
                        isDragging: v,
                        draggingClassName: g,
                        ignoreDislikedStyles: S,
                        withSecondaryColor: y,
                        handleRemove: f,
                        withDislike: b,
                        withTrailer: L = !0,
                        beforeTitle: j,
                        removeButtonAriaLabel: A,
                        hideControls: T,
                    } = e,
                    N = (0, c.D)({ playContextParams: n, entityId: i.entityId }),
                    {
                        settings: { isMobile: I },
                    } = (0, d.g)(),
                    R = (0, l.X)(i.trackSource, { isMobile: I }),
                    P = (0, o.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: C().playButtonCell,
                                ignoreDislikedStyles: S,
                                radius: 'xs',
                                ...e,
                            }),
                        [S, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, r.jsx)(p.C, {
                    className: (0, s.$)(k, { [C().trackWithDots]: x, [C().important]: x }),
                    track: i,
                    beforeBlock: x ? (0, r.jsx)(m.O, { className: (0, s.$)(C().dots, g), isDragging: v }) : void 0,
                    meta: (0, r.jsx)(h.j, { withArtistLink: R, beforeTitle: j, track: i, ignoreDislikedStyles: S, withSecondaryColor: y }),
                    playButtonCellRender: P,
                    controls: (0, r.jsx)(_.Q, {
                        track: i,
                        className: C().controlsBarCell,
                        ignoreDislikedStyles: S,
                        utmLink: null == (t = n.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: y,
                        handleRemove: f,
                        withDislike: b,
                        withTrailer: L,
                        removeButtonAriaLabel: A,
                        hideControls: T,
                    }),
                    ...N,
                    'data-test-id': a.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        11558: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => d });
            var r = i(27403),
                s = i(21891),
                n = i(9330),
                o = 1 / 0;
            let a = function (e) {
                var t,
                    i = (t = e) ? ((t = (0, n.A)(t)) === o || t === -o ? (t < 0 ? -1 : 1) * 17976931348623157e292 : t == t ? t : 0) : 0 === t ? t : 0,
                    r = i % 1;
                return i == i ? (r ? i - r : i) : 0;
            };
            var l = Math.ceil,
                c = Math.max;
            let d = function (e, t, i) {
                t = (i ? (0, s.A)(e, t, i) : void 0 === t) ? 1 : c(a(t), 0);
                var n = null == e ? 0 : e.length;
                if (!n || t < 1) return [];
                for (var o = 0, d = 0, u = Array(l(n / t)); o < n;) u[d++] = (0, r.A)(e, o, (o += t));
                return u;
            };
        },
        12148: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 63828)));
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => I });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                a = i(74648);
            i(30282);
            var l = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                m = i(31006),
                _ = i(19696),
                h = i(97674),
                p = i(24767),
                k = i(44230),
                C = i(4370),
                x = i(72288),
                v = i(97956),
                g = i(16689),
                S = i(74402),
                y = i(78940);
            let f = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var b = i(96856),
                L = i.n(b);
            let j = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                    { slam: o } = (0, x.g)(),
                    { contentRef: l } = (0, k.g)(),
                    c = (0, y.Z)(C.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, s.$)(L().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(g.L, {
                                withBackwardFallback: '/',
                                className: (0, s.$)(L().navigation, { [L().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, s.$)(L().content, { [L().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(S._, { className: L().image, src: f.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: L().message,
                                    children: [
                                        (0, r.jsx)(h.t, {
                                            className: L().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(p.t, {
                                            className: L().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                o.hasDownloadedTracks &&
                                    (0, r.jsx)(m.t, {
                                        className: L().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(p.t, {
                                            className: L().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(a.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var A = i(9184),
                T = i.n(A);
            let N = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: n } = e,
                        u = (0, o.useContext)(x.P),
                        { contentRef: S } = (0, k.g)(),
                        y = null == u ? void 0 : u.experiments.checkExperiment(v.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let f = (0, d.I)(),
                        b = (0, o.useCallback)(() => {
                            (f({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = C.Z.main.href));
                        }, [f]);
                    return y
                        ? (0, r.jsx)(j, { className: t, withBackwardControl: i, onBack: n })
                        : (0, r.jsxs)('div', {
                              className: (0, s.$)(T().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(g.L, {
                                          withBackwardFallback: '/',
                                          className: (0, s.$)(T().navigation, { [T().navigation_desktop]: !S }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, s.$)(T().content, { [T().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(_.t, { className: T().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(h.t, {
                                              className: (0, s.$)(T().title, T().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(a.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(p.t, {
                                              className: (0, s.$)(T().text, T().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(a.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(m.t, {
                                              onClick: b,
                                              className: T().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(p.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(a.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                I = (e) =>
                    (0, r.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(N, { ...e }),
                    });
            I.displayName = 'SomethingWentWrong';
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => L });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                a = i(50987),
                l = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                h = i(55693),
                p = i(72288),
                k = i(24548),
                C = i(85587),
                x = i(90224),
                v = i(91292),
                g = i(7608),
                S = i(6667),
                y = i(85463),
                f = i(65462),
                b = i.n(f);
            let L = (0, n.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: n,
                        albumArtists: f,
                        withExplicitMark: L,
                        withSecondaryColor: j,
                        captionSize: A = 'm',
                        explicitSize: T = 'xxxs',
                        withAllArtistsTitle: N,
                        textClassName: I,
                        artistsClassName: R,
                        ignoreDislikedStyles: P,
                        withCustomTooltip: w = !0,
                        hasLineClamp: E = !0,
                        withSavingQueryParams: B,
                        beforeTitle: O,
                        withArtistLink: U,
                        variant: D,
                        withTrackLink: M,
                        afterTitle: z,
                        withContextMenuArtists: K,
                    } = e,
                    { formatMessage: W } = (0, a.A)(),
                    { sendNavigateSearchFeedback: H } = (0, h.z)(),
                    {
                        settings: { isMobile: Y },
                        slam: $,
                    } = (0, p.g)(),
                    q = (0, S.$)({ withCustomTooltip: w }),
                    V = (0, l.useSearchParams)(),
                    F = (0, g.B)(n, {
                        isMobile: Y,
                        isOfflineModeEnabled: $.isOfflineModeEnabled,
                        albumArtists: f,
                        withTrackLink: M,
                        withArtistLink: U,
                        variant: D,
                        withExplicitMark: L,
                        query: B ? Object.fromEntries(V) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: Z,
                        tooltipText: G,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, r) => {
                        var s, n;
                        let { canEnableCustomTooltip: o, isMobile: a } = i,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, r),
                            c = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (s = t.version) ? s : ''),
                            d = r({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (n = e.version) ? n : ''),
                            tooltipText: c,
                            isTooltipEnabled: o && !a,
                            titleAttribute: !o && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: o ? void 0 : t.version,
                        };
                    })(n, F, { canEnableCustomTooltip: q, isMobile: Y }, W),
                    et = (0, y.O)({ track: n, onNavigate: H, withSavingQueryParams: B, entityType: C.n.TRACK }),
                    ei = (0, o.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: G,
                                hoverSettings: k.V,
                                children: (0, r.jsx)(m.t, {
                                    className: (0, s.$)(b().text, b().title),
                                    type: 'entity',
                                    size: A,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: X,
                                }),
                            }),
                        [A, X, G, ee],
                    ),
                    er = (0, d.L)(() =>
                        F.shouldShowRemovedTitle
                            ? (0, r.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: G,
                                  hoverSettings: k.V,
                                  children: (0, r.jsx)(m.t, {
                                      className: (0, s.$)(b().text, b().title),
                                      type: 'entity',
                                      size: A,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: X,
                                  }),
                              })
                            : F.link
                              ? (0, r.jsx)(v.N, {
                                    onClick: et,
                                    className: b().albumLink,
                                    href: F.link.href,
                                    'aria-label': Z,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    es = (0, o.useMemo)(() => +!!E, [E]);
                return (0, r.jsx)('div', {
                    className: (0, s.$)(
                        b().root,
                        { [b().root_disabled]: !n.isAvailableForInteraction, [b().root_disliked]: n.isDisliked && !P, [b().root_withSecondaryColor]: j },
                        t,
                    ),
                    children: (0, r.jsxs)('div', {
                        className: b().metaContainer,
                        children: [
                            (0, r.jsxs)('div', {
                                className: (0, s.$)(b().titleContainer, { [b().titleContainer_withVersion]: n.version }, i),
                                children: [
                                    (0, r.jsxs)(m.t, {
                                        className: (0, s.$)(b().text, I),
                                        type: 'entity',
                                        size: A,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            O,
                                            er,
                                            F.version &&
                                                (0, r.jsxs)(m.t, {
                                                    className: (0, s.$)(b().text, b().version),
                                                    type: 'entity',
                                                    size: A,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', F.version],
                                                }),
                                        ],
                                    }),
                                    F.explicitMark &&
                                        (0, r.jsx)(x.N, {
                                            containerClassName: b().explicitMarkContainer,
                                            getDescriptionTexts: n.getDescriptionTexts,
                                            size: T,
                                            variant: F.explicitMark,
                                            className: b().explicitMark,
                                            trackId: n.id,
                                        }),
                                    z,
                                ],
                            }),
                            F.artists.length > 0 &&
                                (0, r.jsx)(_.i, {
                                    className: (0, s.$)(b().text, { [b().artists]: E }, R, I),
                                    withAllArtistsTitle: N,
                                    linkClassName: (0, s.$)(b().text, b().link),
                                    captionClassName: (0, s.$)(b().text, b().artistCaption),
                                    artists: F.artists,
                                    withLink: F.withArtistLink,
                                    lineClamp: es,
                                    captionSize: A,
                                    withContextMenu: K,
                                }),
                        ],
                    }),
                });
            });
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
        16992: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => l });
            var r = i(95958),
                s = i(3176),
                n = i(50273),
                o = i(57276);
            let a = function (e) {
                if (!(0, n.A)(e)) return !1;
                var t = (0, s.A)(e);
                return '[object Error]' == t || '[object DOMException]' == t || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function l(e, t) {
                let i = ((e) => {
                        try {
                            return a(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(t),
                    s = { [r.R8]: i.message };
                return ('code' in i && ('string' == typeof i.code || 'number' == typeof i.code) && (s[r.Vj] = i.code), [{ name: i.name, message: e, stack: i.stack }, s]);
            }
        },
        17533: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => u });
            var r = i(53548),
                s = i(97342),
                n = i(58779),
                o = i(21450),
                a = i(98504),
                l = i(64179),
                c = i(21646),
                d = i(61647);
            let u = (0, n.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, r.useContext)(o.I),
                    { hash: t } = (0, l.g)(),
                    { screen: i, tab: n } = (0, c.j)();
                return (0, d.c)((r) => {
                    e &&
                        i &&
                        void 0 !== t &&
                        (0, s.rw)(e, {
                            ...r,
                            hash: t,
                            pageId: i.pageId,
                            pageStyle: i.pageStyle,
                            pagePlacement: i.pagePlacement,
                            skeletonId: i.skeletonId,
                            mainObjectType: i.mainObjectType,
                            mainObjectId: i.mainObjectId,
                            ...(n ?? a.Ve),
                        });
                });
            });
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
        18486: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => g });
            var r = i(88800),
                s = i(65724),
                n = i(53548),
                o = i(80822),
                a = i(48686),
                l = i(7600),
                c = i(17392),
                d = i(19696),
                u = i(74402),
                m = i(15757),
                _ = i(1952),
                h = i(97674),
                p = i(24767),
                k = i(91292),
                C = i(16782),
                x = i.n(C);
            let v = (e) => {
                    let {
                        className: t,
                        coverUrl: i,
                        labeledForId: C,
                        subTitle: v,
                        title: g,
                        description: S,
                        viewAllActionLink: y,
                        controls: f,
                        titleSize: b = 'm',
                        coverBackgroundColor: L,
                        coverRadius: j = 's',
                        titleClassName: A,
                        titleLineClamp: T,
                        fallbackIconVariant: N,
                        available: I = !0,
                        onViewAllAction: R,
                        titleChildren: P,
                        children: w,
                        headingRef: E,
                        coverContainerClassName: B,
                        headingVariant: O = 'h3',
                        withDescriptionWidthLimit: U = !0,
                        isShimmerVisible: D,
                        isShimmerActive: M,
                        withCover: z,
                        withDescription: K,
                        forwardRef: W,
                        shimmerCoverClassName: H,
                        shouldSendAnalyticsOnLoaded: Y,
                        ...$
                    } = e;
                    (0, a.W)({ enabled: !!Y });
                    let q = (0, n.useRef)(null),
                        V = i || z,
                        F = S || K,
                        X = (0, n.useCallback)(() => {
                            q.current && 'focus' in q.current && q.current.focus();
                        }, []),
                        Z = (0, l.S)(),
                        G = (0, n.useCallback)(() => {
                            R ? R() : Z({ to: o.AppScreen.Link });
                        }, [Z, R]),
                        J = (0, n.useMemo)(
                            () =>
                                g && y && I
                                    ? (0, r.jsxs)(k.N, {
                                          className: x().title,
                                          containerClassName: x().linkContainer,
                                          textClassName: x().linkText,
                                          icon: (0, r.jsx)(d.t, { className: x().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: y,
                                          onClick: G,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, r.jsx)(h.t, {
                                                  id: C,
                                                  className: (0, s.$)(x().heading, A),
                                                  variant: O,
                                                  size: b,
                                                  weight: 'bold',
                                                  lineClamp: T,
                                                  ref: E,
                                                  children: g,
                                              }),
                                              P,
                                          ],
                                      })
                                    : (0, r.jsxs)('div', {
                                          className: x().title,
                                          children: [
                                              (0, r.jsx)(h.t, {
                                                  id: C,
                                                  className: (0, s.$)(x().heading, A, { [x().heading_notAvailable]: !I }),
                                                  variant: O,
                                                  size: b,
                                                  weight: 'bold',
                                                  lineClamp: T,
                                                  ref: E,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: g,
                                              }),
                                              P,
                                          ],
                                      }),
                            [I, G, E, O, C, g, A, T, b, y, P],
                        ),
                        Q = (0, n.useMemo)(() => (K && D ? (0, r.jsx)(_.W, { isActive: M, className: x().shimmerDescription }) : S), [K, D, S, M]),
                        ee = (0, n.useMemo)(
                            () =>
                                z && D
                                    ? (0, r.jsx)(_.W, { isActive: M, className: (0, s.$)(x().shimmerCover, H), radius: 's' })
                                    : (0, r.jsx)(u._, {
                                          src: i,
                                          fallbackIconVariant: N,
                                          style: { backgroundColor: L },
                                          className: x().cover,
                                          ref: q,
                                          onClick: X,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [L, i, N, X, M, D, H, z],
                        );
                    return (0, r.jsxs)('div', {
                        className: (0, s.$)(x().root, t),
                        ref: W,
                        ...$,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, r.jsxs)('div', {
                                className: x().start,
                                children: [
                                    V && (0, r.jsx)(m.t, { radius: j, className: (0, s.$)(x().coverContainer, B), children: ee }),
                                    (0, r.jsxs)('div', {
                                        className: x().textContainer,
                                        children: [
                                            v,
                                            J,
                                            F &&
                                                (0, r.jsx)(p.t, {
                                                    id: ''.concat(C, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: U ? 2 : void 0,
                                                    className: (0, s.$)(x().description, { [x().description_widthLimit]: U }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: Q,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            f || w,
                        ],
                    });
                },
                g = (0, n.forwardRef)((e, t) => (0, r.jsx)(v, { forwardRef: t, ...e }));
        },
        21891: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var r = i(44815),
                s = i(83169),
                n = i(19642),
                o = i(30918);
            let a = function (e, t, i) {
                if (!(0, o.A)(i)) return !1;
                var a = typeof t;
                return ('number' == a ? !!((0, s.A)(i) && (0, n.A)(t, i.length)) : 'string' == a && t in i) && (0, r.A)(i[t], e);
            };
        },
        24460: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var r = i(88800),
                s = i(96706),
                n = i(53548),
                o = i(50987),
                a = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(6322);
            let m = (e) => {
                let { user: t } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, o.A)(),
                    [_, h] = (0, n.useState)(!1);
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: a.u.ERROR });
                    if (_) return;
                    let n = { ...(0, s.HO)(e), url: e.url, isPinned: !e.isPinned };
                    h(!0);
                    let o = await e.togglePin();
                    (h(!1),
                        o
                            ? i((0, r.jsx)(u.l, { playlist: n }), { containerId: a.u.INFO })
                            : i((0, r.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: a.u.ERROR }));
                }, [t.isAuthorized, _, e, i, m]);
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
        27403: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => r });
            let r = function (e, t, i) {
                var r = -1,
                    s = e.length;
                (t < 0 && (t = -t > s ? 0 : s + t), (i = i > s ? s : i) < 0 && (i += s), (s = t > i ? 0 : (i - t) >>> 0), (t >>>= 0));
                for (var n = Array(s); ++r < s;) n[r] = e[r + t];
                return n;
            };
        },
        30832: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var r = i(88800),
                s = i(15077),
                n = i(42729);
            let o = (e) => {
                let { playlist: t, closeToast: i } = e;
                return (0, r.jsx)(n.O, {
                    entityVariant: s.c.PLAYLIST,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    closeToast: i,
                    coverUri: t.coverUri,
                });
            };
        },
        31764: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => m });
            var r = i(88800),
                s = i(65724),
                n = i(53548),
                o = i(17392),
                a = i(34431),
                l = i(31006),
                c = i(19696),
                d = i(89544),
                u = i.n(d);
            let m = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: i,
                        forwardControlClassName: d,
                        className: m,
                        withSecondaryColor: _,
                        buttonSize: h = 'xxxs',
                        buttonVariant: p = 'outline',
                    } = e,
                    { swipeBackward: k, swipeForward: C, shouldBackwardButtonBeDisabled: x, shouldForwardButtonBeDisabled: v, shouldHideControls: g } = (0, a.Y)(t),
                    S = (0, n.useCallback)(
                        (e) => {
                            (k(), e.stopPropagation());
                        },
                        [k],
                    ),
                    y = (0, n.useCallback)(
                        (e) => {
                            (C(), e.stopPropagation());
                        },
                        [C],
                    );
                return (0, r.jsxs)('div', {
                    className: (0, s.$)(u().root, m),
                    'data-test-id': o.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, r.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, s.$)(u().control, i, { [u().control_hidden]: g, [u().control_withSecondaryColor]: _ }),
                            onClick: S,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: x,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, r.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, s.$)(u().control, d, { [u().control_hidden]: g, [u().control_withSecondaryColor]: _ }),
                            onClick: y,
                            size: h,
                            radius: 'round',
                            variant: p,
                            withRipple: !1,
                            icon: (0, r.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: v,
                            'data-test-id': o.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        34431: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => n });
            var r = i(53548),
                s = i(61013),
                n = (e) => {
                    let [t, i] = (0, r.useState)(!0),
                        [n, o] = (0, r.useState)(!0),
                        a = () => {
                            let t = e?.current;
                            t && (i(0 === t.scrollLeft), o(t.scrollWidth - t.scrollLeft <= t.offsetWidth + 10));
                        };
                    ((0, r.useEffect)(() => {
                        a();
                    }, [e, a]),
                        (0, r.useEffect)(() => {
                            let t = e?.current;
                            return (
                                t?.addEventListener('scroll', a),
                                window.addEventListener('resize', a),
                                () => {
                                    (t?.removeEventListener('scroll', a), window.removeEventListener('resize', a));
                                }
                            );
                        }, [e, a]));
                    let l = (0, r.useMemo)(
                        () =>
                            (0, s.A)(
                                () => {
                                    e && e.current && (e.current.scrollLeft += e.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [e],
                    );
                    return {
                        swipeBackward: (0, r.useMemo)(
                            () =>
                                (0, s.A)(
                                    () => {
                                        e && e.current && (e.current.scrollLeft -= e.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [e],
                        ),
                        swipeForward: l,
                        shouldBackwardButtonBeDisabled: t,
                        shouldForwardButtonBeDisabled: n,
                        shouldHideControls: t && n,
                    };
                };
        },
        35962: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => n });
            var r = i(88800),
                s = i(37770);
            let n = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Array.from({ length: 9 }, (t, i) => (0, r.jsx)(s.V, { ...e }, i));
            };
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
        43861: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => ei });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                a = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                _ = i(18593),
                h = i(18755),
                p = i(65840),
                k = i(71142),
                C = i(19696),
                x = i(15757),
                v = i(24767),
                g = i(13946),
                S = i(85902),
                y = i(24460),
                f = i(5407),
                b = i(57934),
                L = i(84384),
                j = i(4795),
                A = i(78940),
                T = i(55693),
                N = i(39079),
                I = i(72288),
                R = i(86298),
                P = i(81877),
                w = i(49738),
                E = i(91292),
                B = i(56862),
                O = i(16704),
                U = i(56446),
                D = i(36207),
                M = i(47513),
                z = i(31266),
                K = i(94394),
                W = i(42551),
                H = i(48749),
                Y = i(22505),
                $ = i(95210),
                q = i(46936),
                V = i(97956),
                F = i(93091),
                X = i(27817),
                Z = i(9618),
                G = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = C;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = r,
                pulseSyncMenuItems = W,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, n.PA)(({ inject, items }) => {
                const [, refresh] = (0, o.useReducer)((revision) => revision + 1, 0);
                (0, o.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'playlistContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    refresh();
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                return inject(items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncPlaylistMenuItems, { inject, items });
            // for PulseSync: END refresh the playlist menu when native addon slots change
            let J = (0, n.PA)((e) => {
                    let { playlist: t } = e,
                        { trailer: i } = (0, I.g)(),
                        { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: n } = (0, Z.q)(),
                        o = (0, f.P)(),
                        a = (0, d.S)(),
                        c = (0, h.c)(() => {
                            if (s) return void n();
                            o() || (i.openPlaylistTrailer(t.id), a({ to: l.AppScreen.TrailerScreen }));
                        });
                    return (0, r.jsx)(G.N, { onClick: c, disabled: !t.isAvailable });
                }),
                Q = (0, n.PA)((e) => {
                    var t;
                    let { playlist: i, onOpenChange: s, open: n, ...o } = e,
                        {
                            experiments: c,
                            settings: { isMobile: d },
                            user: u,
                        } = (0, I.g)(),
                        _ = (0, S.K)(i),
                        h = (0, y.A)(i),
                        { formatMessage: p } = (0, a.A)(),
                        k = c.checkExperiment(V.z.WebEditorsFeatures, 'on'),
                        C = (0, H.A)({ entityVariant: q.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
                    // for PulseSync: BEGIN playlist context and native addon menu item rendering
                    const pulseSyncInjectPlaylistMenuItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('playlistContextMenu', items, {
                            eventDetail: {
                                id: String(i.kind ?? i.id),
                                uuid: String(i.uuid ?? ''),
                                url: String(i.url ?? ''),
                                ...(i.title ? { title: String(i.title) } : {}),
                            },
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncMenuJsx.jsx)(
                                    pulseSyncMenuItems.Dr,
                                    {
                                        icon: (0, pulseSyncMenuJsx.jsx)(pulseSyncMenuIcons.t, { variant: icon, size: 'xxs' }),
                                        onClick: () => {
                                            activate();
                                            s?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END playlist context and native addon menu item rendering
                    return (
                        (0, $.N)(n),
                        (0, r.jsxs)(W.W1, {
                            title: i.title,
                            onOpenChange: s,
                            open: n,
                            offsetOptions: 10,
                            isMobile: d,
                            ariaLabel: p({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...o,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                k && (0, r.jsx)(Y.d, { entityVariant: q.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : C }),
                                !d && (0, r.jsx)(X.L, { onClick: h, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, r.jsx)(F.T, { onClick: _, isLiked: i.isLiked, disabled: !u.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, r.jsx)(W.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, r.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (t = i.trailer) ? void 0 : t.isAvailable) &&
                                    (0, r.jsx)(z.F, {
                                        blockType: l.EntityTypes.Menu,
                                        blockId: l.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, r.jsx)(K.B, {
                                            objectType: l.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(J, { playlist: i }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var ee = i(17657),
                et = i.n(ee);
            let ei = (0, n.PA)((e) => {
                let { className: t, playlist: i, children: n, contentLinesCount: z, playbackBlockId: K, customDescription: W, onCoverMouseDown: H } = e,
                    Y = (0, c.D)(),
                    {
                        trailer: $,
                        user: q,
                        paywall: { modal: V },
                    } = (0, I.g)(),
                    { from: F, utmLink: X } = (0, L.f)({ blockId: K, contextId: i.uuid, contextType: _.K.Playlist }),
                    { formatMessage: Z } = (0, a.A)(),
                    { sendLikeSearchFeedback: G, sendNavigateSearchFeedback: J, sendPlaySearchFeedback: ee } = (0, T.z)(),
                    [ei, er] = (0, o.useState)(!1),
                    [es, en] = (0, o.useState)(!1),
                    [eo, ea] = (0, o.useState)(!1),
                    el = (0, M.r)(i),
                    ec = (0, S.K)(i),
                    ed = (0, y.A)(i),
                    eu = (0, d.S)(),
                    em = (0, u.g)(),
                    e_ = (0, A.Z)(i.url),
                    eh = (0, b.F)(),
                    ep = (0, f.P)(),
                    ek = (0, h.c)((e) => {
                        if ((e.stopPropagation(), ep())) return void e.preventDefault();
                        ($.setUtmLink(X), $.openPlaylistTrailer(i.id), eh(l.DomainObjectType.Playlist, i.id));
                    }),
                    [eC, ex] = (0, o.useState)(!1),
                    { isPlaying: ev, togglePlay: eg } = (0, N.D)({
                        playContextParams: { contextData: { type: _.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: F, utmLink: X }, loadContextMeta: !0 },
                    }),
                    eS = (0, h.c)(() => {
                        (eu({ to: l.AppScreen.PlaylistScreen }), null == J || J());
                    }),
                    ey = (0, h.c)((e) => {
                        (eS(), e_(e));
                    }),
                    ef = (0, j.N)(),
                    eb = (0, h.c)(() => {
                        if (!ep()) {
                            if (ef) return void V.open();
                            (ei || ev || (er(!0), null == ee || ee()), eg(), ev || em());
                        }
                    }),
                    eL = (0, h.c)(() => {
                        (es || i.isLiked || (en(!0), null == G || G()), ec());
                    }),
                    ej = (0, h.c)((e) => {
                        (e.preventDefault(), e.stopPropagation());
                    }),
                    eA = (0, h.c)((e) => {
                        (ea(e), ex(e));
                    }),
                    eT = (0, o.useMemo)(() => {
                        var e;
                        return W
                            ? (0, r.jsx)(v.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: W }, i.getKey('description'))
                            : (null == (e = i.artists) ? void 0 : e.length)
                              ? (0, r.jsx)(
                                    g.i,
                                    { className: et().artists, artists: i.artists, lineClamp: 1, linkClassName: et().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [W, i]),
                    eN = (0, p.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, r.jsx)(
                                w.c,
                                {
                                    className: (0, s.$)(et().likeButton, et().control),
                                    isLiked: i.isLiked,
                                    onClick: eL,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !q.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    eI = (0, o.useMemo)(() => {
                        var e;
                        if (null == i || null == (e = i.trailer) ? void 0 : e.isAvailable)
                            return (0, r.jsx)(
                                D.n,
                                {
                                    children: (0, r.jsx)(
                                        U.k,
                                        { className: (0, s.$)(et().trailerButton, et().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: ek },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [ek, i]),
                    eR = (0, o.useMemo)(
                        () =>
                            (0, r.jsx)(
                                B.O,
                                { onClick: ed, isPinned: i.isPinned, className: (0, s.$)(et().pinButton, et().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [ed, i],
                    ),
                    eP = (0, o.useMemo)(
                        () =>
                            (0, r.jsx)(x.t, {
                                className: et().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, r.jsxs)('div', {
                                    className: et().coverBlock,
                                    onClick: ey,
                                    onMouseDown: H,
                                    children: [
                                        (0, r.jsx)(P.B, {
                                            className: et().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: el,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, r.jsx)(k.h, {
                                            isVisible: eo || eC,
                                            className: et().controls,
                                            playControl: (0, r.jsx)(
                                                O.D,
                                                {
                                                    className: (0, s.$)(et().playButton, et().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: eb,
                                                    isPlaying: ev,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: eN,
                                            menuControl: (0, r.jsx)(
                                                Q,
                                                {
                                                    playlist: i,
                                                    onOpenChange: eA,
                                                    open: eo,
                                                    onClick: ej,
                                                    className: (0, s.$)(et().menuButton, et().control),
                                                    icon: (0, r.jsx)(C.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: eR,
                                            trailerControl: eI,
                                        }),
                                    ],
                                }),
                            }),
                        [ey, H, i, el, eo, eC, eb, ev, eN, eA, ej, eR, eI],
                    ),
                    ew = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, r.jsxs)(k.M, {
                    ref: Y,
                    'aria-label': el,
                    className: (0, s.$)(et().root, t),
                    title: (0, r.jsx)(v.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, r.jsx)(E.N, { className: et().titleLink, href: i.url, tabIndex: -1, onClick: eS, children: i.title }),
                    }),
                    srTitle: (0, r.jsx)(E.N, { className: et().srTitleLink, href: i.url, onClick: eS, children: i.title }),
                    contentLinesCount: z,
                    view: eP,
                    description: eT,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        ew &&
                            (0, r.jsx)(R.x, {
                                ariaLabel: Z({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: ec,
                            }),
                        n,
                    ],
                });
            });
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
        47513: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => n });
            var r = i(53548),
                s = i(50987);
            let n = (e) => {
                let { formatMessage: t } = (0, s.A)();
                return (0, r.useMemo)(() => {
                    let i = '';
                    e.isLiked && !e.actualLikesCount
                        ? (i = t({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof e.actualLikesCount &&
                          (i =
                              e.actualLikesCount > 0
                                  ? t({ id: 'entity-names.likes-counter' }, { counter: e.actualLikesCount })
                                  : t({ id: 'entity-names.likes-counter-empty' }));
                    let r = t({ id: 'entity-names.playlist-name' }, { playlistName: e.title });
                    return ''.concat(r, ' ').concat(i);
                }, [t, e]);
            };
        },
        47934: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => x });
            var r = i(88800),
                s = i(65724),
                n = i(53548),
                o = i(33580),
                a = i(80822),
                l = i(94394),
                c = i(65840),
                d = i(58205),
                u = i(1952),
                m = i(18486),
                _ = i(31764),
                h = i(35962),
                p = i(2350),
                k = i.n(p);
            let C = (e) => {
                    let {
                            forwardRef: t,
                            shimmerClassName: i,
                            isShimmerVisible: p,
                            isShimmerActive: C,
                            isShimmerWithSubcover: x,
                            isShimmerCentered: v,
                            isShimmerRounded: g,
                            title: S,
                            description: y,
                            coverUrl: f,
                            viewAllActionLink: b,
                            titleChildren: L,
                            headerChildren: j,
                            children: A,
                            className: T,
                            containerClassName: N,
                            headerClassName: I,
                            itemClassName: R,
                            showHeaderShimmer: P = !1,
                            showShimmerInfo: w = !0,
                            showControls: E = !0,
                            headingRef: B,
                            headingVariant: O,
                            customShimmer: U,
                            ...D
                        } = e,
                        M = (0, n.useId)(),
                        z = (0, n.useRef)(null),
                        K = (0, n.useMemo)(
                            () =>
                                P && p
                                    ? (0, r.jsx)('div', { className: I, children: (0, r.jsx)(u.W, { isActive: C, className: k().shimmerTitle, radius: 'l' }) })
                                    : S || y || L || j
                                      ? (0, r.jsx)(l.B, {
                                            objectType: a.DomainObjectType.Shortcut,
                                            objectId: String(b),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, r.jsx)(m.T, {
                                                className: I,
                                                labeledForId: M,
                                                title: S,
                                                description: y,
                                                coverUrl: f,
                                                viewAllActionLink: b,
                                                controls: E && (0, r.jsx)(_.X, { className: k().controls, carouselRef: z }),
                                                headingRef: B,
                                                headingVariant: O,
                                                withDescription: !!y,
                                                titleChildren: L,
                                                children: j,
                                            }),
                                        })
                                      : void 0,
                            [f, y, I, B, O, M, C, p, E, P, S, L, j, b],
                        ),
                        W = (0, c.L)(() => U || (0, h.k)({ className: i, isActive: C, withInfo: w, withSubcover: x, centered: v, round: g }));
                    return (0, r.jsxs)('section', {
                        ref: t,
                        className: (0, s.$)(k().root, T),
                        ...(0, o.OZ)(D),
                        children: [
                            K,
                            (0, r.jsx)(d.F, {
                                className: N,
                                ref: z,
                                itemClassName: (0, s.$)(k().item, k().important, R),
                                'aria-labelledby': ''.concat(M, ' ').concat(M, '-description'),
                                children: p ? W : A,
                            }),
                        ],
                    });
                },
                x = (0, n.forwardRef)((e, t) => (0, r.jsx)(C, { forwardRef: t, ...e }));
        },
        48686: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => l });
            var r = i(53548),
                s = i(58779),
                n = i(64179),
                o = i(51360),
                a = i(74304);
            let l = (0, s.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, r.useRef)(!1),
                    i = (0, o.N)(),
                    { hash: s } = (0, n.g)(),
                    l = (0, a.w)(),
                    c = (0, r.useMemo)(() => (l ? i.createBlockReporter(l.snapshot) : null), [i, l]);
                (0, r.useEffect)(() => {
                    e && l && c && !t.current && c.loaded({ objectsCount: l.snapshot.block.objectsCount, viewUuid: l.block.loadedSession.start() }) && (t.current = !0);
                }, [e, s, c, l]);
            });
        },
        57328: (e, t, i) => {
            'use strict';
            i.d(t, { WithAuth: () => C });
            var r = i(88800),
                s = i(84961),
                n = i(58390),
                o = i(65724),
                a = i(74648),
                l = i(17392),
                c = i(97674),
                d = i(24767),
                u = i(7628),
                m = i(42674),
                _ = i.n(m);
            let h = (0, s.PA)(() =>
                (0, r.jsxs)('div', {
                    className: _().root,
                    'data-test-id': l.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, r.jsx)(c.t, {
                            className: (0, o.$)(_().title, _().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': l.e8.login.LOGIN_TITLE,
                            children: (0, r.jsx)(a.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, r.jsx)(d.t, {
                            className: (0, o.$)(_().text, _().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': l.e8.login.LOGIN_TEXT,
                            children: (0, r.jsx)(a.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, r.jsx)(u.H, { size: 'l', className: _().button }),
                    ],
                }),
            );
            var p = i(4370),
                k = i(72288);
            let C = (0, s.PA)((e) => {
                let { children: t, withRedirectToMainPage: i } = e,
                    { user: s } = (0, k.g)();
                return s.isAuthorized ? t : (i && (0, n.redirect)(p.Z.main.href), (0, r.jsx)(h, {}));
            });
        },
        58205: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => _ });
            var r = i(18755),
                s = i(662),
                n = i(87819),
                o = i(25005),
                a = i(12540),
                l = i(53548),
                c = i(88800),
                d = { root: '_root_1d8u0_1', item: '_item_1d8u0_54' },
                u = (e) => {
                    let { className: t, itemClassName: i, children: r, ref: s, role: n, ...o } = e;
                    return (0, c.jsx)('ol', {
                        ref: s,
                        className: (0, a.t)(d.root, t),
                        ...o,
                        role: null != n ? n : 'list',
                        children: l.Children.map(r, (e) => (0, c.jsx)('li', { className: (0, a.t)(d.item, i), children: e })),
                    });
                },
                m = (e) => {
                    let {
                            ref: t,
                            children: i,
                            autoplay: { enabled: a, delay: d, stopOnMouseEnter: m, stopOnFocusIn: _, stopOnInteraction: h },
                            onPointerEnter: p,
                            onPointerLeave: k,
                            onPointerDown: C,
                            onPointerUp: x,
                            onPointerCancel: v,
                            onFocus: g,
                            onBlur: S,
                            onScroll: y,
                            onScrollEnd: f,
                            ...b
                        } = e,
                        { state: L, toggleTrue: j, toggleFalse: A } = (0, o.e)(!1),
                        { state: T, toggleTrue: N, toggleFalse: I } = (0, o.e)(!1),
                        { state: R, setState: P, toggleFalse: w } = (0, o.e)(!1),
                        { state: E, setState: B } = (0, o.e)(!1),
                        { state: O, setState: U } = (0, o.e)(!1),
                        { state: D, toggleTrue: M, toggleFalse: z } = (0, o.e)(!1),
                        { state: K, toggleTrue: W } = (0, o.e)(!1),
                        { state: H, setState: Y } = (0, o.e)(!1),
                        $ = (0, l.useRef)(null),
                        q = (0, n.SV)([$, t]),
                        V = ((e) => {
                            let t = (0, l.useRef)(void 0),
                                i = (0, r.c)(e);
                            return (
                                (0, l.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, r.c)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(i, 200)));
                                })
                            );
                        })(z),
                        F = l.Children.count(i),
                        X = a && F > 1 && E && O && !H && !((m && R) || (_ && L) || (h && K) || T || D),
                        Z = (0, r.c)((e) => {
                            (P('mouse' === e.pointerType), null == p || p(e));
                        }),
                        G = (0, r.c)((e) => {
                            (w(), I(), null == k || k(e));
                        }),
                        J = (0, r.c)((e) => {
                            (N(), W(), null == C || C(e));
                        }),
                        Q = (0, r.c)((e) => {
                            (I(), null == x || x(e));
                        }),
                        ee = (0, r.c)((e) => {
                            (I(), null == v || v(e));
                        }),
                        et = (0, r.c)((e) => {
                            (T || j(), null == g || g(e));
                        }),
                        ei = (0, r.c)((e) => {
                            (e.currentTarget.contains(e.relatedTarget) || A(), null == S || S(e));
                        }),
                        er = (0, r.c)((e) => {
                            (M(), V(e.currentTarget), null == y || y(e));
                        }),
                        es = (0, r.c)((e) => {
                            (z(), null == f || f(e));
                        });
                    return (
                        (0, l.useEffect)(() => {
                            let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                t = () => Y(e.matches);
                            return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                        }, [Y]),
                        (0, l.useEffect)(() => {
                            let e = $.current;
                            if (!e) return;
                            let t = (0, s.Gv)((e) => {
                                B(e.isIntersecting && e.intersectionRatio > 0);
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, [$, B]),
                        (0, l.useEffect)(() => {
                            let e = () => U('visible' === document.visibilityState);
                            return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                        }, [U]),
                        (0, l.useEffect)(() => {
                            let e = $.current;
                            if (!e || !X) return;
                            let t = setInterval(() => {
                                let i = ((e) => {
                                    let t = e.scrollWidth - e.clientWidth;
                                    if (t <= 1) return;
                                    let i = getComputedStyle(e),
                                        r = parseFloat(i.scrollPaddingLeft) || 0,
                                        s = parseFloat(i.scrollPaddingRight) || 0,
                                        n = e.getBoundingClientRect().left + e.clientLeft,
                                        o = 0;
                                    for (let i of e.children) {
                                        let a = i.getBoundingClientRect(),
                                            l = getComputedStyle(i).scrollSnapAlign,
                                            c = a.left - n + e.scrollLeft,
                                            d = Math.max(0, Math.min(t, 'center' === l ? c + a.width / 2 - (e.clientWidth + r - s) / 2 : c - r));
                                        if (d > e.scrollLeft + 1) {
                                            o = d;
                                            break;
                                        }
                                    }
                                    if (!(1 >= Math.abs(o - e.scrollLeft))) return o;
                                })(e);
                                void 0 !== i && (clearInterval(t), M(), e.scrollTo({ left: i, behavior: 'smooth' }));
                            }, d);
                            return () => clearInterval(t);
                        }, [$, d, X, F, M]),
                        (0, c.jsx)(u, {
                            ref: q,
                            ...b,
                            onPointerEnter: Z,
                            onPointerLeave: G,
                            onPointerDown: J,
                            onPointerUp: Q,
                            onPointerCancel: ee,
                            onFocus: et,
                            onBlur: ei,
                            onScroll: er,
                            onScrollEnd: es,
                            children: i,
                        })
                    );
                },
                _ = (e) => {
                    let { autoplay: t, ...i } = e;
                    return t ? (0, c.jsx)(m, { ...i, autoplay: t }) : (0, c.jsx)(u, { ...i });
                };
        },
        63828: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionKidsPage: () => H });
            var r = i(88800),
                s = i(65724),
                n = i(84961),
                o = i(53548),
                a = i(50987),
                l = i(74648),
                c = i(80822),
                d = i(94394),
                u = i(37848),
                m = i(31266),
                _ = i(17392),
                h = i(18593),
                p = i(80629),
                k = i(65840),
                C = i(19696),
                x = i(72113),
                v = i(97674),
                g = i(14847),
                S = i(74929),
                y = i(69630),
                f = i(80715),
                b = i(76843),
                L = i(10829),
                j = i(64284),
                A = i(86535),
                T = i(98427),
                N = i(84384),
                I = i(46422),
                R = i(44230),
                P = i(37670),
                w = i(4370),
                E = i(72288),
                B = i(98644),
                O = i(67984),
                U = i(98904),
                D = i(60266),
                M = i(93317),
                z = i(93015),
                K = i(95332),
                W = i.n(K);
            let H = (0, n.PA)(() => {
                let {
                        collection: { kids: e },
                    } = (0, E.g)(),
                    { contentScrollRef: t, setContentScrollRef: i } = (0, R.g)(),
                    n = (0, I.W)(),
                    { from: K } = (0, N.f)({ pageId: T.b.COLLECTION_KIDS }),
                    { formatMessage: H } = (0, a.A)(),
                    Y = Number(e.tracks.shouldShowContent) + 1,
                    $ = Number(e.tracks.shouldShowContent) + Number(e.albums.shouldShowContent) + 1;
                ((0, o.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                    (0, P.J)(e.isResolved));
                let q = (0, o.useCallback)(
                        (e, t, i) =>
                            i
                                ? (0, r.jsx)(L.K, { track: e, playContextParams: t })
                                : (0, r.jsx)(b.K, { track: e, playContextParams: t, withPodcastName: e.isTrackPodcast }),
                        [],
                    ),
                    V = (0, k.L)(() =>
                        e.tracks.loadedItems.slice(0, 5).map((t, i) => {
                            let s = {
                                contextData: { type: h.K.Various, meta: { id: t.entityId }, from: K },
                                queueParams: { index: i },
                                loadContextMeta: !1,
                                entitiesData: e.tracks.sonataEntitiesData,
                            };
                            return (0, r.jsx)(
                                d.B,
                                { objectType: t.objectType, objectId: t.id, objectPosX: 1, objectPosY: i + 1, children: q(t, s, t.type === p.S.MUSIC) },
                                i,
                            );
                        }),
                    );
                if (e.isNeededToLoad) {
                    let t = [e.albums.getData({ pageSize: 8 }), e.playlists.getData({ pageSize: 8 }), e.tracks.getData({ pageSize: 5 })];
                    (0, o.use)(Promise.allSettled(t));
                }
                return e.isRejected
                    ? (0, r.jsx)(g.SomethingWentWrong, {})
                    : (0, r.jsx)(u.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: c.AppScreen.CollectionKids,
                          pageIdForFrom: T.b.COLLECTION_KIDS,
                          children: (0, r.jsxs)(y.h, {
                              scrollElement: t,
                              outerTitle: H({ id: 'kids.for-kids' }),
                              children: [
                                  (0, r.jsx)(M.Y, {
                                      variant: M.V.TEXT,
                                      withForwardControl: !1,
                                      withBackwardControl: n.canBack,
                                      children: (0, r.jsx)(v.t, { variant: 'h2', weight: 'bold', size: 'xl', children: (0, r.jsx)(l.A, { id: 'kids.for-kids' }) }),
                                  }),
                                  (0, r.jsxs)(x.N, {
                                      className: W().root,
                                      containerClassName: W().content,
                                      ref: i,
                                      'data-test-id': _.Xk.collection.COLLECTION_KIDS_PAGE,
                                      children: [
                                          !e.shouldShowContent &&
                                              (0, r.jsxs)('div', {
                                                  className: W().emptyBlock,
                                                  children: [
                                                      (0, r.jsx)(C.t, { className: W().emptyBlockIcon, variant: 'album' }),
                                                      (0, r.jsx)(v.t, {
                                                          className: W().emptyBlockTitle,
                                                          variant: 'h3',
                                                          size: 'xs',
                                                          children: (0, r.jsx)(l.A, { id: 'kids.empty-collection-text' }),
                                                      }),
                                                  ],
                                              }),
                                          e.tracks.shouldShowContent &&
                                              (0, r.jsx)(m.F, {
                                                  blockId: j.U.TRACK_LIST,
                                                  blockType: j.U.TRACK_LIST,
                                                  blockPosX: 1,
                                                  blockPosY: 1,
                                                  objectsCount: Math.min(e.tracks.loadedItems.length, 5),
                                                  children: (0, r.jsx)(O.$, {
                                                      blockHeaderClassName: (0, s.$)(W().carouselBlockHeader, W().carouselBlock),
                                                      carouselItemClassName: (0, s.$)(W().tracksCarouselItem, W().important),
                                                      blockHeaderTitle: H({ id: 'kids.favourite-tracks-and-episodes' }),
                                                      shimmer: (0, r.jsx)(z.D, { variant: B.X.PLAYLIST, isActive: !0 }),
                                                      maxColumnsCount: O.D.ONE,
                                                      isShimmerVisible: e.tracks.isShimmerVisible,
                                                      isShimmerActive: !0,
                                                      itemsCountPerColumn: 5,
                                                      viewAllActionLink: w.Z.collectionKidsTracks.href,
                                                      children: V,
                                                  }),
                                              }),
                                          e.albums.shouldShowContent &&
                                              (0, r.jsx)(m.F, {
                                                  blockId: A.h.ALBUMS_CAROUSEL,
                                                  blockType: A.h.ALBUMS_CAROUSEL,
                                                  blockPosX: 1,
                                                  blockPosY: Y,
                                                  objectsCount: e.albums.loadedItems.length,
                                                  children: (0, r.jsx)(S.p, {
                                                      headerClassName: (0, s.$)(W().carouselBlock, W().carouselBlockHeader),
                                                      containerClassName: W().carouselBlock,
                                                      title: H({ id: 'kids.albums-and-podcasts' }),
                                                      albums: e.albums.loadedItems,
                                                      playbackBlockId: '',
                                                      headingVariant: 'h2',
                                                      isShimmerVisible: e.albums.isShimmerVisible,
                                                      isShimmerActive: !0,
                                                      viewAllActionLink: w.Z.collectionKidsAlbums.href,
                                                  }),
                                              }),
                                          e.playlists.shouldShowContent &&
                                              (0, r.jsx)(m.F, {
                                                  blockId: A.h.PLAYLISTS_CAROUSEL,
                                                  blockType: A.h.PLAYLISTS_CAROUSEL,
                                                  blockPosX: 1,
                                                  blockPosY: $,
                                                  objectsCount: e.playlists.loadedItems.length,
                                                  children: (0, r.jsx)(f.E, {
                                                      headerClassName: (0, s.$)(W().carouselBlock, W().carouselBlockHeader),
                                                      containerClassName: W().carouselBlock,
                                                      title: H({ id: 'entity-names.artist-playlist' }),
                                                      playlists: e.playlists.loadedItems,
                                                      playbackBlockId: '',
                                                      headingVariant: 'h2',
                                                      isShimmerVisible: e.playlists.isShimmerVisible,
                                                      isShimmerActive: !0,
                                                      viewAllActionLink: w.Z.collectionKidsPlaylists.href,
                                                  }),
                                              }),
                                          (0, r.jsx)(D.A, { children: (0, r.jsx)(U.w, { className: W().footer }) }),
                                      ],
                                  }),
                              ],
                          }),
                      });
            });
        },
        67984: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => x, D: () => k });
            var r = i(88800),
                s = i(65724),
                n = i(11558),
                o = i(53548),
                a = i(33580),
                l = i(80822),
                c = i(94394),
                d = i(17392),
                u = i(58205),
                m = i(18486),
                _ = i(31764),
                h = i(44616),
                p = i.n(h),
                k = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let C = (e) => {
                    let {
                            className: t,
                            forwardRef: i,
                            isShimmerVisible: h,
                            isColumnsShimmerVisible: k,
                            isHeaderWithoutControls: C,
                            maxColumnsCount: x,
                            carouselItemClassName: v,
                            carouselClassName: g,
                            children: S,
                            itemsCountPerColumn: y,
                            shimmer: f,
                            viewAllActionLink: b,
                            blockHeaderClassName: L,
                            additionalControl: j,
                            blockHeaderDescription: A,
                            blockHeaderTitle: T,
                            blockHeaderCoverUrl: N,
                            withBlockHeaderDescription: I,
                            withBlockHeaderCover: R,
                            blockHeaderHeadingVariant: P,
                            isShimmerActive: w,
                            shouldResetCarouselScroll: E,
                            beforeCarousel: B,
                            ...O
                        } = e,
                        [U, D] = (0, o.useState)(),
                        M = (0, o.useId)(),
                        z = (0, o.useRef)(null),
                        K = 'two' === x,
                        W = 'string' == typeof b ? String(b) : '',
                        H = null != k ? k : h,
                        Y = (0, o.useCallback)(
                            (e) => {
                                let t = (0, n.A)(e, y).slice(0, K ? 2 : 1);
                                return (
                                    1 === t.length ? D('one') : D('two'),
                                    t.map((e, t) => (0, r.jsx)('div', { className: p().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [y, K],
                        ),
                        $ = (0, o.useMemo)(() => {
                            if (H) return Y(Array.from({ length: 2 * y }, (e, t) => (0, o.cloneElement)(f, { key: t })));
                            return Y(S);
                        }, [S, Y, H, y, f]),
                        q = (0, o.useMemo)(
                            () =>
                                C
                                    ? null
                                    : (0, r.jsxs)('div', {
                                          className: p().controlsContainer,
                                          children: [j, (0, r.jsx)(_.X, { carouselRef: z, className: p().controls, backwardControlClassName: p().backwardControl })],
                                      }),
                            [j, C],
                        );
                    return (
                        (0, o.useEffect)(() => {
                            z.current && E && z.current.scrollTo(0, 0);
                        }, [E]),
                        (0, r.jsxs)('section', {
                            ref: i,
                            className: (0, s.$)(p().root, t),
                            ...(0, a.OZ)(O),
                            children: [
                                (0, r.jsx)(c.B, {
                                    objectType: l.DomainObjectType.Shortcut,
                                    objectId: W,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, r.jsx)(m.T, {
                                        coverUrl: N,
                                        title: T,
                                        description: A,
                                        className: L,
                                        labeledForId: M,
                                        viewAllActionLink: b,
                                        controls: q,
                                        isShimmerVisible: h,
                                        isShimmerActive: w,
                                        withDescription: I,
                                        withCover: R,
                                        headingVariant: P,
                                    }),
                                }),
                                B,
                                (0, r.jsx)(u.F, {
                                    itemClassName: (0, s.$)(p().item, p()['item_columns_'.concat(H && K ? 'two' : U)], v),
                                    className: g,
                                    ref: z,
                                    'aria-labelledby': M,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: $,
                                }),
                            ],
                        })
                    );
                },
                x = (0, o.forwardRef)((e, t) => (0, r.jsx)(C, { forwardRef: t, ...e }));
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function i(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function r(e) {
                var r = [];
                return (function e(s) {
                    if (null === s || 'object' != typeof s) return s;
                    if (-1 !== r.indexOf(s)) return '[Circular]';
                    if ((r.push(s), 'function' == typeof s.toJSON))
                        try {
                            var n = e(s.toJSON());
                            return (r.pop(), n);
                        } catch (e) {
                            return i(e);
                        }
                    if (Array.isArray(s)) {
                        var o = s.map(e);
                        return (r.pop(), o);
                    }
                    var a = Object.keys(s).reduce(function (r, n) {
                        return (
                            (r[n] = e(
                                (function (e, r) {
                                    if (t.call(e, r))
                                        try {
                                            return e[r];
                                        } catch (e) {
                                            return i(e);
                                        }
                                    return e[r];
                                })(s, n),
                            )),
                            r
                        );
                    }, {});
                    return (r.pop(), a);
                })(e);
            }
            ((e.exports = function (e, t, i) {
                return JSON.stringify(r(e), t, i);
            }),
                (e.exports.ensureProperties = r));
        },
        72113: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => d });
            var r = i(12540),
                s = i(70767),
                n = i(5332),
                o = i(53548),
                a = i(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: i, containerClassName: o, children: c, ...d } = e,
                        u = (0, s.y)(t, null),
                        m = (0, n.L)({ listenIsScrolling: !0, elementRef: u });
                    return (0, a.jsx)('div', {
                        className: (0, r.t)(l.root, { [l.root_scrolling]: m, [l.root_notScrolling]: !m }, i),
                        ref: u,
                        ...d,
                        children: (0, a.jsx)('div', { className: (0, r.t)(l.container, o), children: c }),
                    });
                },
                d = (0, o.forwardRef)((e, t) => (0, a.jsx)(c, { forwardRef: t, ...e }));
        },
        74929: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => d });
            var r = i(88800),
                s = i(53548),
                n = i(48686),
                o = i(94394),
                a = i(47934),
                l = i(10079);
            let c = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: s,
                        title: c,
                        description: d,
                        albums: u,
                        className: m,
                        containerClassName: _,
                        headerClassName: h,
                        viewAllActionLink: p,
                        headingRef: k,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: x,
                        playbackBlockId: v,
                        ...g
                    } = e;
                    return (
                        (0, n.W)({ enabled: !!x && !i }),
                        (0, r.jsx)(a.O, {
                            isShimmerVisible: i,
                            isShimmerActive: s,
                            className: m,
                            headerClassName: h,
                            containerClassName: _,
                            ref: t,
                            title: c,
                            description: d,
                            viewAllActionLink: p,
                            headingRef: k,
                            headingVariant: C,
                            ...g,
                            children:
                                null == u
                                    ? void 0
                                    : u.map((e, t) =>
                                          (0, r.jsx)(
                                              o.B,
                                              {
                                                  objectType: e.mainObjectType,
                                                  objectId: String(e.id),
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(l.a, {
                                                      playbackBlockId: v,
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
                d = (0, s.forwardRef)((e, t) => (0, r.jsx)(c, { forwardRef: t, ...e }));
        },
        80715: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => u });
            var r = i(88800),
                s = i(53548),
                n = i(80822),
                o = i(48686),
                a = i(94394),
                l = i(47934),
                c = i(43861);
            let d = (e) => {
                    let {
                        forwardRef: t,
                        isShimmerVisible: i,
                        isShimmerActive: s,
                        title: d,
                        description: u,
                        playlists: m,
                        containerClassName: _,
                        className: h,
                        headerClassName: p,
                        viewAllActionLink: k,
                        headingVariant: C,
                        shouldSendAnalyticsOnLoaded: x,
                        playbackBlockId: v,
                        ...g
                    } = e;
                    return (
                        (0, o.W)({ enabled: !!x && !i }),
                        (0, r.jsx)(l.O, {
                            isShimmerVisible: i,
                            isShimmerActive: s,
                            className: h,
                            headerClassName: p,
                            containerClassName: _,
                            ref: t,
                            title: d,
                            description: u,
                            viewAllActionLink: k,
                            headingVariant: C,
                            ...g,
                            children:
                                null == m
                                    ? void 0
                                    : m.map((e, t) =>
                                          (0, r.jsx)(
                                              a.B,
                                              {
                                                  objectType: n.DomainObjectType.Playlist,
                                                  objectId: e.id,
                                                  objectPosX: t + 1,
                                                  objectPosY: 1,
                                                  children: (0, r.jsx)(c.B, { playlist: e, contentLinesCount: 3, playbackBlockId: v }),
                                              },
                                              e.key,
                                          ),
                                      ),
                        })
                    );
                },
                u = (0, s.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
        },
        85902: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var r = i(88800),
                s = i(96706),
                n = i(53548),
                o = i(50987),
                a = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(30832);
            let _ = (e) => {
                let { user: t } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, h] = (0, n.useState)(!1),
                    { formatMessage: p } = (0, o.A)();
                return (0, n.useCallback)(async () => {
                    if (!t.isAuthorized) return void i((0, r.jsx)(u.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let n = { ...(0, s.HO)(e), url: e.url, isLiked: !e.isLiked };
                    h(!0);
                    let o = await e.toggleLike();
                    (h(!1),
                        o === a.f.OK
                            ? i((0, r.jsx)(m.T, { playlist: n }), { containerId: l.u.INFO })
                            : i((0, r.jsx)(u.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t.isAuthorized, _, e, p, i]);
            };
        },
        86535: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => s });
            var r = i(64284),
                s = (function (e) {
                    return (
                        (e[(e.RUP_MAIN_RADIO = ''.concat(r.U.RUP, '_').concat(r.U.MAIN, '-').concat(r.U.RADIO))] = 'RUP_MAIN_RADIO'),
                        (e[(e.DISCOGRAPHY_CAROUSEL = ''.concat(r.U.DISCOGRAPHY, '_').concat(r.U.CAROUSEL))] = 'DISCOGRAPHY_CAROUSEL'),
                        (e[(e.ALBUMS_CAROUSEL = ''.concat(r.U.ALBUMS, '_').concat(r.U.CAROUSEL))] = 'ALBUMS_CAROUSEL'),
                        (e[(e.COMPILATIONS_CAROUSEL = ''.concat(r.U.COMPILATIONS, '_').concat(r.U.CAROUSEL))] = 'COMPILATIONS_CAROUSEL'),
                        (e[(e.PLAYLISTS_CAROUSEL = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.CAROUSEL))] = 'PLAYLISTS_CAROUSEL'),
                        (e[(e.ARTISTS_CAROUSEL = ''.concat(r.U.ARTISTS, '_').concat(r.U.CAROUSEL))] = 'ARTISTS_CAROUSEL'),
                        (e[(e.CLIPS_CAROUSEL = ''.concat(r.U.CLIPS, '_').concat(r.U.CAROUSEL))] = 'CLIPS_CAROUSEL'),
                        (e[(e.DISCOVERY_BLOCK = ''.concat(r.U.DISCOVERY, '_').concat(r.U.BLOCK))] = 'DISCOVERY_BLOCK'),
                        (e[(e.PLAYLISTS_SIMILAR = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.SIMILAR))] = 'PLAYLISTS_SIMILAR'),
                        (e[(e.SEARCH_HISTORY = ''.concat(r.U.SEARCH, '_').concat(r.U.HISTORY))] = 'SEARCH_HISTORY'),
                        (e[(e.PLAYLISTS_SIMILAR_PLAYLIST = ''.concat(r.U.PLAYLISTS, '_').concat(r.U.SIMILAR, '_').concat(r.U.PLAYLIST))] = 'PLAYLISTS_SIMILAR_PLAYLIST'),
                        (e[(e.SEARCH_BEST_RESULTS = ''.concat(r.U.SEARCH, '_').concat(r.U.BEST_RESULTS))] = 'SEARCH_BEST_RESULTS'),
                        (e[(e.SEARCH_OPEN_BEST_RESULTS = ''.concat(r.U.SEARCH, '_').concat(r.U.OPEN_BEST_RESULTS))] = 'SEARCH_OPEN_BEST_RESULTS'),
                        e
                    );
                })({});
        },
        88333: (e, t, i) => {
            'use strict';
            var r;
            (i.d(t, { _: () => r }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(r || (r = {})));
        },
        89544: (e) => {
            e.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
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
        95958: (e, t, i) => {
            'use strict';
            i.d(t, { J9: () => a, NU: () => n, R8: () => d, U_: () => s, VT: () => o, Vj: () => u, n4: () => c, uU: () => r, z9: () => l });
            var r = 'http.method',
                s = 'http.url',
                n = 'http.url.query',
                o = 'http.request.headers',
                a = 'http.response.headers',
                l = 'http.status_code',
                c = 'http.response.duration',
                d = 'exception.message',
                u = 'exception.code';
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
        98331: (e, t, i) => {
            'use strict';
            function r({ component: e, status: t, method: i, path: r, host: s }) {
                let n = s ? `${s} ` : '';
                return `[${e}] Request ${t} ${i} ${n}${r}`;
            }
            i.d(t, { n: () => r });
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => p, Nh: () => k, xW: () => d });
            var r = i(9519),
                s = i(98331),
                n = i(95958),
                o = i(33580),
                a = i(16992),
                l = i(69629);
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
                                                return [null === e ? 'null' : l(e)];
                                            default:
                                                return [];
                                        }
                                    });
                                return l(e);
                            default:
                                return;
                        }
                    } catch (e) {
                        return;
                    }
                })(i);
                void 0 !== r && (e[t] = r);
            }
            let d = [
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
            function u(e, t) {
                let i = {},
                    r = e instanceof Headers ? e.entries() : Object.entries((0, o.u4)(e) ? e : {}),
                    s = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        n = d.includes('request.headers.'.concat(r)) || d.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(s, '.').concat(r), n);
                }
                return i;
            }
            function m(e) {
                return (0, o.u4)(e) ? e : {};
            }
            function _(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class p {
                logError(e, t, i, r) {
                    var s, n, o;
                    let a = m(i.cause),
                        l = m(a.request),
                        c = m(a.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (s = l.method) ? s : c.method,
                            url: _(l.url) || _(l.requestUrl) || _(c.url),
                            headers: null != (n = l.headers) ? n : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (o = l.json) ? o : c.json,
                        },
                        response: void 0 === a.response ? void 0 : m(a.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: o, request: l, error: d } = e,
                        p = _(l.url),
                        k = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(p),
                        C = (function (e, t, i) {
                            let { request: r, response: s, retryCount: o } = e,
                                a = {};
                            if (
                                (c(a, n.uU, r.method),
                                c(a, n.U_, t),
                                c(a, n.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(a, 'http.request.body', r.body),
                                c(a, 'http.request.retries', o),
                                Object.assign(a, u(r.headers, 'request')),
                                s)
                            ) {
                                let e = m(s.timings);
                                (c(a, n.z9, h(s)), c(a, n.n4, m(e.phases).total), Object.assign(a, u(s.headers, 'response')));
                            }
                            return a;
                        })(e, p, k),
                        x = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        v = (0, s.n)({
                            component: 'Resource',
                            status: o,
                            method: x,
                            host: null != (t = null == k ? void 0 : k.origin) ? t : 'unknown',
                            path: null != (i = null == k ? void 0 : k.pathname) ? i : 'unknown',
                        });
                    if (!d) return void this.logger[r](v, C);
                    let [g, S] = (0, a.$)(v, d),
                        y = { ...C, ...S };
                    (c(y, 'exception.data', d.data), this.logger[r](g, y));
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
                            let t = m(e),
                                i = h(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = m(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let k = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => n, UC: () => o, dM: () => a, uV: () => l });
            var r = i(89916),
                s = i(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                o = (e) => (e.uid ? 'authorized' : 'no-uid'),
                a = (e) => {
                    if (!(e instanceof r.m5) || !(0, s.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, s.Nh)(e.cause)) return;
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
                4262, 692, 3089, 3418, 1191, 3776, 5926, 4119, 1061, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 3098, 2837, 9638, 5200, 1424,
                3317, 5847, 2591, 3291, 79, 467, 3563, 763, 2670, 7358,
            ],
            () => e((e.s = 12148)),
        ),
            (_N_E = e.O()));
    },
]);

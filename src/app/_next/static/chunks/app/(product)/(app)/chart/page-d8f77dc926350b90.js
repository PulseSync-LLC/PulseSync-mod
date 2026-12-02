(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3737],
    {
        4683: (e) => {
            e.exports = {
                playButtonCell: 'TrackChart_playButtonCell__cvY7u',
                controlsBarCell: 'TrackChart_controlsBarCell__Xd5pn',
                chartCell: 'TrackChart_chartCell__33_al',
            };
        },
        4795: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => r });
            var i = a(72288),
                s = a(97956);
            let r = () => {
                var e, t;
                let {
                    user: a,
                    settings: { browserInfo: r },
                    experiments: l,
                } = (0, i.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    a.isAuthorized &&
                    !a.hasPlus &&
                    (null == (t = l.getExperiment(s.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        6668: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => r });
            var i = a(53548),
                s = a(29993);
            let r = () => {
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
                    (0, s.c)((t, a) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, a), a)))
                );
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
        15232: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => A });
            var i = a(88800),
                s = a(65724),
                r = a(84961),
                l = a(53548),
                o = a(50987),
                n = a(58390),
                c = a(17392),
                d = a(79070),
                m = a(17610),
                u = a(29504),
                _ = a(13946),
                C = a(55693),
                h = a(72288),
                v = a(24548),
                x = a(85587),
                p = a(90224),
                k = a(91292),
                g = a(7608),
                b = a(6667),
                T = a(85463),
                j = a(65462),
                N = a.n(j);
            let A = (0, r.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: a,
                        track: r,
                        albumArtists: j,
                        withExplicitMark: A,
                        withSecondaryColor: f,
                        captionSize: y = 'm',
                        explicitSize: w = 'xxxs',
                        withAllArtistsTitle: S,
                        textClassName: I,
                        artistsClassName: P,
                        ignoreDislikedStyles: M,
                        withCustomTooltip: R = !0,
                        hasLineClamp: L = !0,
                        withSavingQueryParams: B,
                        beforeTitle: O,
                        withArtistLink: D,
                        variant: E,
                        withTrackLink: z,
                        afterTitle: $,
                        withContextMenuArtists: K,
                    } = e,
                    { formatMessage: W } = (0, o.A)(),
                    { sendNavigateSearchFeedback: Y } = (0, C.z)(),
                    {
                        settings: { isMobile: q },
                        slam: H,
                    } = (0, h.g)(),
                    U = (0, b.$)({ withCustomTooltip: R }),
                    F = (0, n.useSearchParams)(),
                    V = (0, g.B)(r, {
                        isMobile: q,
                        isOfflineModeEnabled: H.isOfflineModeEnabled,
                        albumArtists: j,
                        withTrackLink: z,
                        withArtistLink: D,
                        variant: E,
                        withExplicitMark: A,
                        query: B ? Object.fromEntries(F) : void 0,
                    }),
                    {
                        displayTitle: G,
                        ariaLabel: X,
                        tooltipText: Q,
                        titleAttribute: Z,
                        versionTitleAttribute: J,
                        isTooltipEnabled: ee,
                    } = ((e, t, a, i) => {
                        var s, r;
                        let { canEnableCustomTooltip: l, isMobile: o } = a,
                            n = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, i),
                            c = t.shouldShowRemovedTitle ? n : ''.concat(n, ' ').concat(null != (s = t.version) ? s : ''),
                            d = i({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: n,
                            ariaLabel: ''.concat(d, ' ').concat(null != (r = e.version) ? r : ''),
                            tooltipText: c,
                            isTooltipEnabled: l && !o,
                            titleAttribute: !l && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: l ? void 0 : t.version,
                        };
                    })(r, V, { canEnableCustomTooltip: U, isMobile: q }, W),
                    et = (0, T.O)({ track: r, onNavigate: Y, withSavingQueryParams: B, entityType: x.n.TRACK }),
                    ea = (0, l.useCallback)(
                        (e) =>
                            (0, i.jsx)(m.m_, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Q,
                                hoverSettings: v.V,
                                children: (0, i.jsx)(u.HL, {
                                    className: (0, s.$)(N().text, N().title),
                                    type: 'entity',
                                    size: y,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: G,
                                }),
                            }),
                        [y, G, Q, ee],
                    ),
                    ei = (0, d.L)(() =>
                        V.shouldShowRemovedTitle
                            ? (0, i.jsx)(m.m_, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Q,
                                  hoverSettings: v.V,
                                  children: (0, i.jsx)(u.HL, {
                                      className: (0, s.$)(N().text, N().title),
                                      type: 'entity',
                                      size: y,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: Z,
                                      children: G,
                                  }),
                              })
                            : V.link
                              ? (0, i.jsx)(k.N, {
                                    onClick: et,
                                    className: N().albumLink,
                                    href: V.link.href,
                                    'aria-label': X,
                                    title: Z,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ea(),
                                })
                              : ea({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    es = (0, l.useMemo)(() => +!!L, [L]);
                return (0, i.jsx)('div', {
                    className: (0, s.$)(N().root, { [N().root_disabled]: !r.isAvailable, [N().root_disliked]: r.isDisliked && !M, [N().root_withSecondaryColor]: f }, t),
                    children: (0, i.jsxs)('div', {
                        className: N().metaContainer,
                        children: [
                            (0, i.jsxs)('div', {
                                className: (0, s.$)(N().titleContainer, { [N().titleContainer_withVersion]: r.version }, a),
                                children: [
                                    (0, i.jsxs)(u.HL, {
                                        className: (0, s.$)(N().text, I),
                                        type: 'entity',
                                        size: y,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            O,
                                            ei,
                                            V.version &&
                                                (0, i.jsxs)(u.HL, {
                                                    className: (0, s.$)(N().text, N().version),
                                                    type: 'entity',
                                                    size: y,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: J,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', V.version],
                                                }),
                                        ],
                                    }),
                                    V.explicitMark &&
                                        (0, i.jsx)(p.N, {
                                            containerClassName: N().explicitMarkContainer,
                                            getDescriptionTexts: r.getDescriptionTexts,
                                            size: w,
                                            variant: V.explicitMark,
                                            className: N().explicitMark,
                                            trackId: r.id,
                                        }),
                                    $,
                                ],
                            }),
                            V.artists.length > 0 &&
                                (0, i.jsx)(_.i, {
                                    className: (0, s.$)(N().text, { [N().artists]: L }, P, I),
                                    withAllArtistsTitle: S,
                                    linkClassName: (0, s.$)(N().text, N().link),
                                    captionClassName: (0, s.$)(N().text, N().artistCaption),
                                    artists: V.artists,
                                    withLink: V.withArtistLink,
                                    lineClamp: es,
                                    captionSize: y,
                                    withContextMenu: K,
                                }),
                        ],
                    }),
                });
            });
        },
        21064: (e, t, a) => {
            'use strict';
            a.d(t, { ChartTracksPage: () => L });
            var i = a(88800),
                s = a(65724),
                r = a(84961),
                l = a(53548),
                o = a(50987),
                n = a(7356),
                c = a(65338),
                d = a(17392),
                m = a(18593),
                u = a(19994),
                _ = a(29504),
                C = a(99279),
                h = a(69630),
                v = a(52309),
                x = a(98427),
                p = a(84384),
                k = a(46422),
                g = a(44230),
                b = a(37670),
                T = a(6668),
                j = a(34961),
                N = a(53892),
                A = a(72288),
                f = a(86790),
                y = a(60266),
                w = a(93317),
                S = a(79418),
                I = a(76541),
                P = a(21341),
                M = a(26658),
                R = a.n(M);
            let L = (0, r.PA)(() => {
                let { formatMessage: e } = (0, o.A)(),
                    { tracksSubPage: t } = (0, j.s)(N.n.CHART),
                    {
                        settings: { isMobile: a },
                    } = (0, A.g)(),
                    r = (0, k.W)(),
                    { contentScrollRef: M, setContentScrollRef: L } = (0, g.g)(),
                    B = (0, T.w)(),
                    { from: O } = (0, p.f)({ pageId: x.b.CHART });
                (0, b.J)(t.isResolved);
                let D = t.isLoading || !t.playlistMeta,
                    E = D ? I.H : t.items.length,
                    z = (0, l.useCallback)(
                        (e) => {
                            let a = t.items[e],
                                s = t.playlistMeta;
                            return a && s && !D
                                ? (0, i.jsx)(v.Q, {
                                      track: a,
                                      playContextParams: B(e, {
                                          contextData: { type: m.K.Playlist, meta: { id: ''.concat(s.uid, ':').concat(s.kind) }, from: O },
                                          queueParams: { index: e, entityId: a.id },
                                          loadContextMeta: !0,
                                      }),
                                  })
                                : (0, i.jsx)(P.r, { isActive: !0, className: R().shimmerItem });
                        },
                        [O, B, D, t.items, t.playlistMeta],
                    ),
                    $ = (0, l.useMemo)(() => ({ Footer: () => (0, i.jsx)(y.A, { children: (0, i.jsx)(f.w, { className: R().footer }) }) }), []),
                    K = (0, l.useMemo)(
                        () =>
                            t.title
                                ? (0, i.jsx)(_.DZ, { id: 'collection-artists-header', variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: t.title })
                                : (0, i.jsx)(u.W, { className: R().shimmerTitle, radius: 'l' }),
                        [t.title],
                    );
                return (t.isNeededToLoad && (0, l.use)(t.getTracks()), t.isRejected)
                    ? (0, i.jsx)(C.SomethingWentWrong, {})
                    : (0, i.jsx)(c.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: n.AppScreen.PlaylistListScreen,
                          pageIdForFrom: x.b.CHART,
                          children: (0, i.jsx)(h.h, {
                              scrollElement: M,
                              ...(t.title && { outerTitle: t.title }),
                              children: (0, i.jsxs)('div', {
                                  className: R().root,
                                  'data-test-id': d.Xk.chart.CHART_PAGE,
                                  children: [
                                      (0, i.jsx)(w.Y, { variant: w.V.TEXT, withForwardControl: !1, withBackwardControl: r.canBack, children: K }),
                                      (0, i.jsx)(S.$, {
                                          className: (0, s.$)(R().scrollContainer, R().important),
                                          listClassName: R().content,
                                          customComponents: $,
                                          totalCount: E,
                                          initialItemCount: E,
                                          itemContentCallback: z,
                                          debounceDurationInMs: 300,
                                          handleRef: L,
                                          context: { listAriaLabel: e({ id: 'entity-names.chart-tracks-list' }) },
                                          isMobileLayout: a,
                                          useWindowScroll: a,
                                      }),
                                  ],
                              }),
                          }),
                      });
            });
        },
        21341: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => C });
            var i = a(88800),
                s = a(65724),
                r = a(52300),
                l = a(19994),
                o = a(3099),
                n = a.n(o);
            let c = (e) => {
                let { isActive: t, className: a } = e;
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(n().root, a),
                    children: [
                        (0, i.jsx)(l.W, { isActive: t, className: (0, s.$)(n().position, n().positionShimmer), radius: 'l' }),
                        (0, i.jsx)(r.I, { 'aria-hidden': !0, variant: 'chartSame', size: 'xxs', className: (0, s.$)(n().progress, n().progress_same) }),
                    ],
                });
            };
            var d = a(98644),
                m = a(93015),
                u = a(26658),
                _ = a.n(u);
            let C = (e) => {
                let { isActive: t, className: a } = e;
                return (0, i.jsxs)('div', {
                    className: (0, s.$)(_().chartTrackShimmer, a),
                    children: [
                        (0, i.jsx)(c, { isActive: t, className: _().chartCell }),
                        (0, i.jsx)(m.D, { isActive: t, className: _().trackShimmer, variant: d.X.PLAYLIST }),
                    ],
                });
            };
        },
        26658: (e) => {
            e.exports = {
                root: 'ChartTracksPage_root__QMbqY',
                scrollContainer: 'ChartTracksPage_scrollContainer__Pxe8S',
                important: 'ChartTracksPage_important__Lddyf',
                content: 'ChartTracksPage_content__yyIAN',
                footer: 'ChartTracksPage_footer__6sNBk',
                shimmerItem: 'ChartTracksPage_shimmerItem__YwM0h',
                chartTrackShimmer: 'ChartTracksPage_chartTrackShimmer__9ldEs',
                chartCell: 'ChartTracksPage_chartCell__Ko_uE',
                trackShimmer: 'ChartTracksPage_trackShimmer__9uNZ2',
                shimmerTitle: 'ChartTracksPage_shimmerTitle__TkGmf',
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
        30049: (e, t, a) => {
            'use strict';
            a.d(t, { ChartTracksPageSuspenseLoader: () => g });
            var i = a(88800),
                s = a(65724),
                r = a(53548),
                l = a(50987),
                o = a(19994),
                n = a(69630),
                c = a(46422),
                d = a(44230),
                m = a(72288),
                u = a(86790),
                _ = a(60266),
                C = a(93317),
                h = a(79418),
                v = a(76541),
                x = a(21341),
                p = a(26658),
                k = a.n(p);
            let g = () => {
                let { formatMessage: e } = (0, l.A)(),
                    {
                        settings: { isMobile: t },
                    } = (0, m.g)(),
                    a = (0, c.W)(),
                    { contentScrollRef: p, setContentScrollRef: g } = (0, d.g)(),
                    b = (0, r.useCallback)(() => (0, i.jsx)(x.r, { isActive: !0, className: k().shimmerItem }), []),
                    T = (0, r.useMemo)(() => ({ Footer: () => (0, i.jsx)(_.A, { children: (0, i.jsx)(u.w, { className: k().footer }) }) }), []);
                return (0, i.jsx)(n.h, {
                    scrollElement: p,
                    children: (0, i.jsxs)('div', {
                        className: k().root,
                        children: [
                            (0, i.jsx)(C.Y, {
                                variant: C.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: a.canBack,
                                children: (0, i.jsx)(o.W, { className: k().shimmerTitle, radius: 'l' }),
                            }),
                            (0, i.jsx)(h.$, {
                                className: (0, s.$)(k().scrollContainer, k().important),
                                listClassName: k().content,
                                customComponents: T,
                                totalCount: v.H,
                                initialItemCount: v.H,
                                itemContentCallback: b,
                                debounceDurationInMs: 300,
                                handleRef: g,
                                context: { listAriaLabel: e({ id: 'entity-names.chart-tracks-list' }) },
                                isMobileLayout: t,
                                useWindowScroll: t,
                            }),
                        ],
                    }),
                });
            };
        },
        37670: (e, t, a) => {
            'use strict';
            a.d(t, { J: () => r });
            var i = a(53548);
            a(30282);
            var s = a(58390);
            let r = (e) => {
                let t = (0, s.usePathname)(),
                    [a, r] = (0, i.useState)(!1);
                ((0, i.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, i.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !a && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), r(!0));
                    }, [e, a, t]));
            };
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        47580: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        52309: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => v });
            var i = a(88800),
                s = a(84961),
                r = a(53548),
                l = a(17392),
                o = a(43443),
                n = a(39079),
                c = a(72288),
                d = a(39267),
                m = a(73805),
                u = a(15232),
                _ = a(56712),
                C = a(4683),
                h = a.n(C);
            let v = (0, s.PA)((e) => {
                var t, a;
                let { track: s, playContextParams: C } = e,
                    v = (0, n.D)({ playContextParams: C, entityId: s.entityId }),
                    {
                        settings: { isMobile: x },
                    } = (0, c.g)(),
                    p = (0, r.useCallback)(
                        (e) =>
                            (0, i.jsx)(d.q, {
                                isAvailable: s.isAvailable,
                                isDisliked: s.isDisliked,
                                coverUri: s.coverUri,
                                title: s.title,
                                className: h().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [s],
                    );
                return (0, i.jsx)(_.C, {
                    track: s,
                    meta: (0, i.jsx)(u.j, { withArtistLink: !x, track: s }),
                    beforeBlock: (0, i.jsx)(o.t, {
                        withIcon: !0,
                        className: h().chartCell,
                        progress: null == (t = s.chart) ? void 0 : t.progress,
                        position: null == (a = s.chart) ? void 0 : a.position,
                        isDisliked: s.isDisliked,
                        isDisabled: !s.isAvailable,
                    }),
                    playButtonCellRender: p,
                    controls: (0, i.jsx)(m.Q, { track: s, className: h().controlsBarCell }),
                    ...v,
                    'data-test-id': l.Kq.track.TRACK_CHART,
                });
            });
        },
        56446: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => m });
            var i = a(88800),
                s = a(53548),
                r = a(50987),
                l = a(17392),
                o = a(96817),
                n = a(52300),
                c = a(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: a,
                            size: s,
                            radius: d,
                            iconSize: m,
                            disabled: u,
                            onClick: _,
                            iconClassName: C,
                            className: h,
                            forwardRef: v,
                            style: x,
                            children: p,
                        } = e,
                        { formatMessage: k } = (0, r.A)(),
                        g = k({ id: 'trailer.button-aria-label' });
                    return (0, i.jsx)(o.$, {
                        className: h,
                        color: 'secondary',
                        radius: d,
                        size: s,
                        variant: t,
                        withRipple: a,
                        flexIcon: !0,
                        'aria-label': g,
                        onClick: _,
                        ref: v,
                        icon: (0, i.jsx)(n.I, { variant: 'trailer', size: m, className: C }),
                        disabled: u,
                        'data-intersection-property-id': c.N,
                        style: x,
                        'data-test-id': l.S7.TRAILER_BUTTON,
                        children: p,
                    });
                },
                m = (0, s.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => j });
            var i = a(88800),
                s = a(65724),
                r = a(84961),
                l = a(53548),
                o = a(45149),
                n = a(4638),
                c = a(29993),
                d = a(52073),
                m = a(5407),
                u = a(9618),
                _ = a(4795),
                C = a(55693),
                h = a(7123),
                v = a(72288),
                x = a(8990),
                p = a(50987),
                k = a(47580),
                g = a(95993),
                b = a(27157),
                T = a.n(b);
            let j = (0, r.PA)((e) => {
                var t;
                let {
                        className: a,
                        track: r,
                        meta: b,
                        beforeBlock: j,
                        controls: N,
                        playButtonCellRender: A,
                        withLightning: f,
                        isPlaying: y,
                        isCurrent: w,
                        togglePlay: S,
                        restartPlay: I,
                        onPlayClick: P,
                        playButtonIconSize: M,
                        skipFreemiumCloseListeningPaywall: R = !1,
                        ...L
                    } = e,
                    { shouldShowBuySubscriptionModal: B, showBuySubscriptionModal: O } = (0, u.q)(),
                    {
                        track: D,
                        fullscreenPlayer: E,
                        settings: { isMobile: z },
                        album: $,
                        albumCPA: { isPlusCPAPlayerBarEnabled: K },
                        paywall: { modal: W },
                    } = (0, v.g)(),
                    Y = (0, o.D)(),
                    q = (0, n.g)(),
                    H = (0, m.P)(),
                    U = ((e) => {
                        let { track: t, withLightning: a } = e,
                            { formatMessage: i } = (0, p.A)();
                        return ((e, t, a) => {
                            var i;
                            let { withLightning: s } = t,
                                r = (0, k.j)(null != (i = e.artists) ? i : []);
                            return e.isAvailable
                                ? [r, e.title, e.version, s && a({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(a({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(r, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: a }, i);
                    })({ withLightning: f, track: r }),
                    F = ((e) => {
                        let { sonataState: t } = (0, v.g)(),
                            a = t.status === h.MT.LOADING_MEDIA_SOURCE || t.status === h.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let i = t.entityMeta.entityId;
                            return a && i === e;
                        }
                        return a;
                    })(r.entityId),
                    V = K($.id, null == (t = $.meta) ? void 0 : t.isNonMusic),
                    G = r.isAvailable && B && !V,
                    X = (0, _.N)(),
                    Q = r.isAvailable && X && !V && !R,
                    Z = (0, g.w)({ track: r, callback: S }),
                    J = (0, c.c)(() => {
                        D.open({ trackId: r.id, albumId: r.albumId });
                    }),
                    ee = (0, g.w)({ track: r, callback: J }),
                    { sendPlaySearchFeedback: et } = (0, C.z)(),
                    [ea, ei] = (0, l.useState)(!1),
                    es = (0, c.c)(() => {
                        if (!H()) {
                            if (G) return void O();
                            if (Q) return void W.open();
                            (ea || y || (ei(!0), null == et || et()), Z(), y || q(), null == P || P(!y));
                        }
                    }),
                    er = (0, c.c)(() => {
                        if (y) return void I();
                        es();
                    }),
                    el = (0, c.c)((e) => {
                        if (!r.isAvailable && !r.hasModalAccess) {
                            (B && r.isAvailableOnlyForPlus && O(), X && r.isAvailableOnlyForPlus && W.open());
                            return;
                        }
                        if (G) return void O();
                        let t = !z && (2 === e.detail || (1 === e.detail && r.hasTrackLink && !E.isOpened));
                        return Q && !t
                            ? void W.open()
                            : ((0, d.P)(e, T().ripple), z)
                              ? void es()
                              : 2 === e.detail
                                ? void er()
                                : void (1 === e.detail && r.hasTrackLink && !E.isOpened && (ee(), Q && W.open()));
                    }),
                    eo = null == A ? void 0 : A({ onPlayButtonClick: es, isPlaying: y, isCurrent: w, isLoading: F, playButtonIconSize: M });
                return (0, i.jsxs)(x.C, {
                    ref: Y,
                    'aria-label': U,
                    // for PulseSync WebHost: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': r.id,
                    // for PulseSync WebHost: END publish the track ID on the native track DOM element for addons
                    onClick: el,
                    className: (0, s.$)(T().root, { [T().root_disabled]: !r.isAvailable, [T().root_current]: w && z }, a),
                    ...L,
                    children: [j, eo, b, N],
                });
            });
        },
        73805: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => L });
            var i = a(88800),
                s = a(65724),
                r = a(84961),
                l = a(53548),
                o = a(50987),
                n = a(7356),
                c = a(17392),
                d = a(29993),
                m = a(52300),
                u = a(17610),
                _ = a(29504),
                C = a(42174),
                h = a(96817);
            let v = (e) => {
                let { className: t, variant: a = 'text', onClick: s, iconClassName: r, iconSize: n, size: d = 's', ariaLabel: u } = e,
                    { formatMessage: _ } = (0, o.A)(),
                    C = null != u ? u : _({ id: 'play-queue.delete-from-queue' }),
                    v = (0, l.useCallback)(
                        (e) => {
                            (null == s || s(), e.stopPropagation());
                        },
                        [s],
                    );
                return (0, i.jsx)(h.$, {
                    className: t,
                    withRipple: !1,
                    variant: a,
                    size: d,
                    radius: 'round',
                    'aria-label': C,
                    onClick: v,
                    icon: (0, i.jsx)(m.I, { size: n, className: r, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var x = a(5407),
                p = a(57934),
                k = a(55693),
                g = a(72288),
                b = a(49738),
                T = a(56446),
                j = a(64546),
                N = a(29831),
                A = a(30123),
                f = a(54965),
                y = a(1829),
                w = a(82092),
                S = a.n(w),
                I = a(79262),
                P = a(41867),
                M = a.n(P);
            let R = (0, r.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: a } = (0, o.A)();
                    return t.isDownloaded
                        ? (0, i.jsx)(m.I, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': a({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, i.jsx)(I.A, { value: t.downloadingProgress, size: 16, className: M().downloadingProgress, progressBarClassName: M().progress })
                          : null;
                }),
                L = (0, r.PA)((e) => {
                    var t;
                    let {
                            className: a,
                            track: r,
                            withLightning: h,
                            ignoreDislikedStyles: w,
                            onLikeClick: I,
                            utmLink: P,
                            withSecondaryColor: M,
                            handleRemove: L,
                            withTrailer: B = !0,
                            likeIconSize: O = 'xxs',
                            removeButtonAriaLabel: D,
                            hideControls: E,
                        } = e,
                        { user: z, trailer: $ } = (0, g.g)(),
                        { formatMessage: K } = (0, o.A)(),
                        { sendLikeSearchFeedback: W } = (0, k.z)(),
                        [Y, q] = (0, l.useState)(!1),
                        [H, U] = (0, l.useState)(!1),
                        F = (0, x.P)(),
                        V = (0, C.K)(r),
                        {
                            duration: G,
                            lightning: X,
                            ugc: Q,
                        } = ((e, t, a) => {
                            var i;
                            let { withLightning: s, isUGC: r } = t,
                                l = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / A.k7);
                                              return (0, f.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== l ? { text: l, ariaLabel: (0, N.j)(Math.round((null != (i = e.durationMs) ? i : 0) / 1e3), a) } : null,
                                lightning: s ? { label: a({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: r ? { label: a({ id: 'ugc.track-description' }) } : null,
                            };
                        })(r, { withLightning: h, isUGC: r.isUGC }, K),
                        Z = (0, p.F)(),
                        J = z.hasPlus,
                        ee = !r.isRemoved && r.isAvailable && !E,
                        et = (0, d.c)(async () => {
                            (Y || r.isLiked || (q(!0), null == W || W()), await V(), null == I || I(r.isLiked));
                        }),
                        ea = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        ei = (0, d.c)((e) => {
                            if ((e.stopPropagation(), F())) return void e.preventDefault();
                            ($.openTrackTrailer(r.id), Z(n.DomainObjectType.Track, r.id));
                        }),
                        es = (0, l.useMemo)(() => {
                            if (ee)
                                return (0, i.jsx)('div', {
                                    onClick: ea,
                                    children: (0, i.jsx)(y._, {
                                        track: r,
                                        open: H,
                                        onOpenChange: U,
                                        placement: 'bottom',
                                        icon: (0, i.jsx)(m.I, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: P,
                                        className: (0, s.$)(S().contextMenu, { [S().contextMenu_visible]: H }),
                                        handleRemove: L,
                                        withTrailer: B,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [ea, L, H, ee, B, r, P]);
                    return (0, i.jsxs)('div', {
                        className: (0, s.$)(S().root, S().controls, a, {
                            [S().controls_dislikedControls]: r.isDisliked,
                            [S().controls_dislikedColors]: r.isDisliked && !w,
                            [S().controls_disabled]: !r.isAvailable,
                            [S().root_withSecondaryColor]: M,
                        }),
                        children: [
                            X && (0, i.jsx)(m.I, { 'aria-label': X.label, size: 'xxs', className: S().lightning, variant: 'lightning' }),
                            Q &&
                                (0, i.jsxs)(u.m_, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, i.jsx)(m.I, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: S().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, i.jsx)(u.ZI, { children: Q.label }),
                                    ],
                                }),
                            J && (0, i.jsx)('div', { className: (0, s.$)(S().item, S().downloadIcon), children: (0, i.jsx)(R, { track: r }) }),
                            L && !E && (0, i.jsx)(v, { size: 'xs', iconSize: 'xxs', className: (0, s.$)(S().item, S().removeButton), onClick: L, ariaLabel: D }),
                            ee &&
                                (0, i.jsx)(j.WithOffline, {
                                    fallback: (0, i.jsx)(b.c, {
                                        size: 'xs',
                                        iconSize: O,
                                        className: (0, s.$)(S().item, S().likeIcon),
                                        isLiked: r.isLiked,
                                        onClick: et,
                                        disabled: !z.isAuthorized,
                                    }),
                                }),
                            (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                r.isAvailable &&
                                (0, i.jsx)(j.WithOffline, {
                                    fallback: (0, i.jsx)(T.k, {
                                        className: (0, s.$)(S().item, S().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: ei,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, s.$)(S().item, S().contextMenuWrapper),
                                children: [
                                    null !== G &&
                                        (0, i.jsx)(_.HL, {
                                            variant: 'span',
                                            className: (0, s.$)(S().duration, { [S().duration_hidden]: H && ee }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': G.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: G.text }),
                                        }),
                                    es,
                                ],
                            }),
                        ],
                    });
                });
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
        93015: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => h });
            var i = a(88800),
                s = a(98644),
                r = a(65724),
                l = a(53548),
                o = a(50987),
                n = a(19994),
                c = a(13797),
                d = a.n(c);
            let m = (e) => {
                let { isActive: t, className: a } = e,
                    { formatMessage: s } = (0, o.A)(),
                    c = (0, l.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                return (0, i.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, r.$)(d().root, a),
                    children: [
                        (0, i.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, i.jsx)('div', { className: d().coverContainer, children: (0, i.jsx)(n.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, i.jsx)('div', { className: d().textContainer, children: (0, i.jsx)(n.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, i.jsx)(n.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var u = a(26835),
                _ = a.n(u);
            let C = (e) => {
                    let { isActive: t, className: a } = e,
                        { formatMessage: s } = (0, o.A)(),
                        c = (0, l.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                    return (0, i.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, r.$)(_().root, a),
                        children: [
                            (0, i.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, i.jsx)(n.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, i.jsx)('div', { className: _().textContainer, children: (0, i.jsx)(n.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, i.jsx)(n.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                h = (e) => {
                    let { isActive: t, variant: a, className: r } = e;
                    switch (a) {
                        case s.X.PLAYLIST:
                            return (0, i.jsx)(C, { isActive: t, className: r });
                        case s.X.ALBUM:
                            return (0, i.jsx)(m, { isActive: t, className: r });
                    }
                };
        },
        95610: (e, t, a) => {
            (Promise.resolve().then(a.bind(a, 21064)), Promise.resolve().then(a.bind(a, 30049)));
        },
        95993: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => n });
            var i = a(53548),
                s = a(29993),
                r = a(58217),
                l = a(72288),
                o = a(85587);
            let n = (e) => {
                let { track: t, callback: a, disclaimerRejectHandler: n, trackModal: c } = e,
                    {
                        disclaimerModalState: d,
                        modals: { disclaimerModal: m },
                    } = (0, l.g)(),
                    u = (0, r.l)({ entity: c && !c.isOpened ? null : t, entityType: o.n.TRACK, callback: a, onReject: n, preventDefaultWhenSafe: !1 }),
                    _ = (0, s.c)(() => (null == c ? void 0 : c.onClose())),
                    C = m.isOpened && d.type === o.Z.REJECT && d.entityType === o.n.TRACK && d.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && C && _();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, C, _]),
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && u();
                    }, [u, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    u
                );
            };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 4988, 5047, 8809, 1191, 4829, 8546, 7611, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 8283, 4620, 5151, 2837, 5630, 4732,
                9087, 1598, 1928, 943, 9124, 900, 9934, 2470, 7670, 4441, 6374, 8979, 818, 7347, 763, 2670, 7358,
            ],
            () => e((e.s = 95610)),
        ),
            (_N_E = e.O()));
    },
]);

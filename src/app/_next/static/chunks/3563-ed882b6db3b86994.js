(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3563],
    {
        3150: (t, e, i) => {
            'use strict';
            i.d(e, { j: () => a });
            var a = (function (t) {
                return (
                    (t.YANDEX = 'YANDEX'),
                    (t.YANDEX_PROJECTS = 'YANDEX_PROJECTS'),
                    (t.COPYRIGHT_HOLDER = 'COPYRIGHT_HOLDER'),
                    (t.AGREEMENT = 'AGREEMENT'),
                    (t.RECOMMENDATION_RULES = 'RECOMMENDATION_RULES'),
                    (t.HELP = 'HELP'),
                    (t.PRIVACY_POLICY = 'PRIVACY_POLICY'),
                    (t.PAYWALL_SUBSCRIPTION_TERMS = 'PAYWALL_SUBSCRIPTION_TERMS'),
                    (t.PAYWALL_PRIVILEGE_TERMS = 'PAYWALL_PRIVILEGE_TERMS'),
                    (t.PAYWALL_CASHBACK_TERMS = 'PAYWALL_CASHBACK_TERMS'),
                    (t.PAYWALL_PROMOTION_TERMS = 'PAYWALL_PROMOTION_TERMS'),
                    (t.PAYWALL_SUPPORT = 'PAYWALL_SUPPORT'),
                    (t.PAYWALL_YANDEX_PROJECTS = 'PAYWALL_YANDEX_PROJECTS'),
                    t
                );
            })({});
        },
        11006: (t) => {
            t.exports = {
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
        13619: (t, e, i) => {
            'use strict';
            i.d(e, { O: () => o });
            var a = i(88800),
                s = i(65724),
                r = i(19696),
                n = i(30907),
                l = i.n(n);
            let o = (t) => {
                let { isDragging: e, className: i } = t;
                return (0, a.jsx)(r.t, { variant: 'dragDots', size: 'xxs', className: (0, s.$)(l().root, { [l().root_active]: e }, i), 'aria-hidden': !0 });
            };
        },
        13797: (t) => {
            t.exports = {
                root: 'AlbumTrackShimmer_root__fBjbK',
                infoContainer: 'AlbumTrackShimmer_infoContainer__4fdAk',
                coverContainer: 'AlbumTrackShimmer_coverContainer__frW12',
                textContainer: 'AlbumTrackShimmer_textContainer__5wNPM',
                title: 'AlbumTrackShimmer_title__HC_Pa',
                cover: 'AlbumTrackShimmer_cover__36UkV',
                action: 'AlbumTrackShimmer_action__oI5t5',
            };
        },
        16208: (t, e, i) => {
            'use strict';
            i.d(e, { Z: () => N });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                d = i(24792),
                c = i(24767),
                u = i(13946),
                _ = i(66264),
                m = i(72288),
                p = i(24548),
                h = i(85587),
                v = i(90224),
                x = i(91292),
                A = i(7608),
                C = i(6667),
                y = i(85463),
                k = i(32138),
                g = i(65462),
                T = i.n(g),
                b = i(81132),
                P = i.n(b);
            let N = (0, r.PA)((t) => {
                var e, i, r, g, b;
                let {
                        track: N,
                        className: E,
                        withAuthor: S,
                        withSecondaryColor: f = !1,
                        withListeningProgress: L = !1,
                        captionSize: j = 'm',
                        explicitSize: M = 'xs',
                        withExplicitMark: I,
                        titleContainerClassName: O,
                        textClassName: R,
                        playContextParams: D,
                        withTimeLeftText: w = !0,
                        ignoreDislikedStyles: B,
                        albumArtists: Y,
                        withCustomTooltip: F = !0,
                        hasLineClamp: K = !0,
                        withSavingQueryParams: W,
                        beforeTitle: G,
                        afterTitle: z,
                        withContextMenuArtists: $,
                        withArtistLink: U,
                    } = t,
                    {
                        sonataState: H,
                        slam: q,
                        settings: { isMobile: X },
                    } = (0, m.g)(),
                    { formatMessage: V } = (0, l.A)(),
                    J = (0, C.$)({ withCustomTooltip: F }),
                    Q = (0, y.O)({ track: N, withSavingQueryParams: W, entityType: h.n.AUDIOBOOK }),
                    Z = !!(L && D && N.shouldRememberPosition && N.streamProgress && N.durationMs),
                    tt =
                        N.id === (null == (e = H.entityMeta) ? void 0 : e.id) &&
                        (null == (r = H.entityMeta) || null == (i = r.streamProgress) ? void 0 : i.endPositionSec),
                    te = (0, k.d)(Z, N.streamProgress, tt),
                    ti = ((t, e) => {
                        let {
                                isMobile: i,
                                isOfflineModeEnabled: a,
                                shouldHideAudiobookInfo: s,
                                albumArtists: r,
                                withAuthor: n,
                                withArtistLink: l,
                                withExplicitMark: o,
                            } = e,
                            d = (0, A.B)(t, { isMobile: i, isOfflineModeEnabled: a, albumArtists: r, withArtistLink: l, withExplicitMark: o }),
                            c = !!(n && d.artists.length > 0 && !s);
                        return { ...d, hasAuthor: c };
                    })(N, {
                        isMobile: X,
                        isOfflineModeEnabled: q.isOfflineModeEnabled,
                        shouldHideAudiobookInfo: te,
                        albumArtists: Y,
                        withAuthor: S,
                        withArtistLink: U,
                        withExplicitMark: I,
                    }),
                    ta = ((t, e, i, a) => {
                        let { canEnableCustomTooltip: s, isMobile: r } = i,
                            n = t.shouldShowRemovedTitle ? e({ id: 'track-title.audiobook-not-found' }) : t.title;
                        return {
                            displayTitle: n,
                            ariaLabel: e({ id: 'entity-names.audiobook-name' }, { bookName: a }),
                            titleAttribute: s || t.shouldShowRemovedTitle ? void 0 : n,
                            versionTitleAttribute: s ? void 0 : t.version,
                            isTooltipEnabled: s && !r,
                        };
                    })(ti, V, { canEnableCustomTooltip: J, isMobile: X }, null == (g = N.mainAlbum) ? void 0 : g.title),
                    ts = (0, n.useCallback)(
                        (t) =>
                            (0, a.jsx)(d.m, {
                                enabled: ta.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ta.displayTitle,
                                hoverSettings: p.V,
                                children: (0, a.jsx)(c.t, {
                                    className: T().title,
                                    type: 'entity',
                                    size: j,
                                    variant: 'span',
                                    title: ta.titleAttribute,
                                    ...t,
                                    children: ta.displayTitle,
                                }),
                            }),
                        [ta.isTooltipEnabled, ta.titleAttribute, j, ta.displayTitle],
                    ),
                    tr = null == (b = ti.link) ? void 0 : b.href,
                    tn = (0, n.useMemo)(
                        () =>
                            ti.shouldShowRemovedTitle
                                ? ta.displayTitle
                                : void 0 !== tr
                                  ? (0, a.jsx)(x.N, {
                                        'aria-label': ta.ariaLabel,
                                        className: T().albumLink,
                                        href: tr,
                                        title: ta.titleAttribute,
                                        onClick: Q,
                                        'data-test-id': o.Kq.track.TRACK_TITLE,
                                        children: ts(),
                                    })
                                  : ts({ 'data-test-id': o.Kq.track.TRACK_TITLE }),
                        [ti.shouldShowRemovedTitle, tr, ta.ariaLabel, ta.displayTitle, ts, ta.titleAttribute, Q],
                    ),
                    tl = (0, n.useMemo)(() => +!!K, [K]);
                return (0, a.jsx)('div', {
                    className: (0, s.$)(
                        T().root,
                        { [T().root_disabled]: !N.isAvailableForInteraction, [T().root_disliked]: N.isDisliked && !B, [T().root_withSecondaryColor]: f },
                        E,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: (0, s.$)(T().metaContainer, P().metaContainer, { [P().metaContainer_oneLine]: !S }),
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(T().titleContainer, O, P().titleContainer),
                                children: [
                                    (0, a.jsxs)(c.t, {
                                        className: (0, s.$)(T().text, R),
                                        type: 'entity',
                                        size: j,
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            G,
                                            tn,
                                            ti.version &&
                                                (0, a.jsxs)(c.t, {
                                                    className: (0, s.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: j,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ta.versionTitleAttribute,
                                                    children: ['\xa0', ti.version],
                                                }),
                                        ],
                                    }),
                                    ti.explicitMark &&
                                        (0, a.jsx)(v.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: N.getDescriptionTexts,
                                            variant: ti.explicitMark,
                                            className: T().explicitMark,
                                            size: M,
                                            trackId: N.id,
                                        }),
                                    z,
                                ],
                            }),
                            ti.hasAuthor &&
                                (0, a.jsx)(c.t, {
                                    type: 'entity',
                                    size: j,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, s.$)(T().text, P().artists, R),
                                    children: (0, a.jsx)(u.i, {
                                        className: (0, s.$)(T().text, { [T().artists]: K }, R),
                                        linkClassName: (0, s.$)(T().text, T().link),
                                        captionClassName: (0, s.$)(T().text, T().artistCaption),
                                        artists: ti.artists,
                                        withLink: ti.withArtistLink,
                                        lineClamp: tl,
                                        captionSize: j,
                                        withContextMenu: $,
                                    }),
                                }),
                            Z &&
                                N.streamProgress &&
                                D &&
                                (0, a.jsx)(_.B, {
                                    className: (0, s.$)(P().progress, {
                                        [P().progress_withPreviousInfo]: ti.hasAuthor,
                                        [P().progress_disabled]: !N.isAvailableForInteraction || N.isDisliked,
                                    }),
                                    id: N.id,
                                    albumId: N.albumId,
                                    streamProgress: N.streamProgress,
                                    durationMs: N.durationMs || 0,
                                    playContextParams: D,
                                    withTimeLeftText: w,
                                }),
                        ],
                    }),
                });
            });
        },
        26835: (t) => {
            t.exports = {
                root: 'PlaylistTrackShimmer_root__nZ9KR',
                infoContainer: 'PlaylistTrackShimmer_infoContainer__xLd7a',
                textContainer: 'PlaylistTrackShimmer_textContainer__QI5cC',
                title: 'PlaylistTrackShimmer_title__MojYd',
                cover: 'PlaylistTrackShimmer_cover__xyDhR',
                action: 'PlaylistTrackShimmer_action__tT5xx',
            };
        },
        27157: (t) => {
            t.exports = {
                root: 'CommonTrack_root__i6shE',
                root_disabled: 'CommonTrack_root_disabled__vDyCm',
                root_current: 'CommonTrack_root_current__MNrpS',
                ripple: 'CommonTrack_ripple__wnpUs',
            };
        },
        30907: (t) => {
            t.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        32138: (t, e, i) => {
            'use strict';
            i.d(e, { d: () => s });
            var a = i(72288);
            let s = (t, e, i) => {
                let {
                    settings: { isMobile: s },
                } = (0, a.g)();
                return !!(s && t && (((null == e ? void 0 : e.endPositionSec) && e.endPositionSec > 0) || (null == e ? void 0 : e.hasEverFinished) || (i && i > 0)));
            };
        },
        32947: (t, e, i) => {
            'use strict';
            i.d(e, { r: () => s, L: () => r });
            let a = (t, e) => t.getDate() === e.getDate() && t.getMonth() === e.getMonth() && t.getFullYear() === e.getFullYear();
            var s = (function (t) {
                return ((t.TODAY = 'today'), (t.YESTERDAY = 'yesterday'), (t.DATE = 'date'), (t.DATE_WITH_YEAR = 'date-with-year'), t);
            })({});
            let r = (t) => {
                let e = new Date();
                if (a(e, t)) return 'today';
                let i = new Date();
                return (i.setDate(i.getDate() - 1), a(i, t)) ? 'yesterday' : e.getFullYear() !== t.getFullYear() ? 'date-with-year' : 'date';
            };
        },
        36303: (t, e, i) => {
            'use strict';
            i.d(e, { m: () => r });
            var a = i(50987),
                s = i(48987);
            let r = (t, e) => {
                let { formatMessage: i } = (0, a.A)(),
                    { hours: r, minutes: n, seconds: l } = (0, s.e)(t),
                    { hours: o, minutes: d, seconds: c } = (0, s.e)(e);
                return i(
                    { id: 'non-music.non-music-progress' },
                    { progress: Math.round((t / e) * 100), beginHours: r, beginMinutes: n, beginSeconds: l, endHours: o, endMinutes: d, endSeconds: c },
                );
            };
        },
        38514: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => s });
            var a = i(67174);
            let s = (t) => (0, a.u)('/album/:albumId', { params: { albumId: t } });
        },
        41867: (t) => {
            t.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        45873: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'PlayButtonWithPosition_root__H5FYg',
                playButton: 'PlayButtonWithPosition_playButton__7cfDQ',
                playButtonIcon: 'PlayButtonWithPosition_playButtonIcon___cLAL',
                playingAnimation: 'PlayButtonWithPosition_playingAnimation__Hy5rC',
                position: 'PlayButtonWithPosition_position__wk3OT',
                root_current: 'PlayButtonWithPosition_root_current__FCDLJ',
                root_playing: 'PlayButtonWithPosition_root_playing__RpnYU',
                root_disabled: 'PlayButtonWithPosition_root_disabled__PMV24',
                root_disliked: 'PlayButtonWithPosition_root_disliked__NIZzA',
                spinner: 'PlayButtonWithPosition_spinner__jNaNf',
            };
        },
        47580: (t, e, i) => {
            'use strict';
            i.d(e, { j: () => a });
            let a = (t) => t.map((t) => t.name).join(', ');
        },
        48215: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => I });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(58390),
                d = i(17392),
                c = i(18755),
                u = i(65840),
                _ = i(24792),
                m = i(24767),
                p = i(66264),
                h = i(58217),
                v = i(78940),
                x = i(72288),
                A = i(24548),
                C = i(85587),
                y = i(90224),
                k = i(91292),
                g = i(32947),
                T = i(62837),
                b = i(38514),
                P = i(69553),
                N = i(6667),
                E = i(85463),
                S = i(32138),
                f = i(65462),
                L = i.n(f),
                j = i(87724),
                M = i.n(j);
            let I = (0, r.PA)((t) => {
                var e, i, r, f, j, I, O;
                let {
                        track: R,
                        className: D,
                        withPodcastName: w,
                        withDate: B,
                        withSecondaryColor: Y = !1,
                        withListeningProgress: F = !1,
                        captionSize: K = 'm',
                        explicitSize: W = 'xs',
                        withExplicitMark: G,
                        titleContainerClassName: z,
                        textClassName: $,
                        playContextParams: U,
                        withTimeLeftText: H = !0,
                        ignoreDislikedStyles: q,
                        withCustomTooltip: X = !0,
                        withSavingQueryParams: V,
                        beforeTitle: J,
                        afterTitle: Q,
                        titleLineClamp: Z = 1,
                        podcastMetaClassName: tt,
                        progressClassName: te,
                        withAlbumTitleLink: ti,
                    } = t,
                    {
                        fullscreenPlayer: ta,
                        sonataState: ts,
                        slam: tr,
                        settings: { isMobile: tn },
                    } = (0, x.g)(),
                    { formatMessage: tl, formatDate: to } = (0, l.A)(),
                    td = (0, N.$)({ withCustomTooltip: X }),
                    tc = (0, o.useSearchParams)(),
                    tu = (0, v.Z)(null != (I = null == (e = R.mainAlbum) ? void 0 : e.url) ? I : ''),
                    t_ = !!(F && U && R.shouldRememberPosition && R.streamProgress && R.durationMs),
                    tm =
                        R.id === (null == (i = ts.entityMeta) ? void 0 : i.id) &&
                        (null == (f = ts.entityMeta) || null == (r = f.streamProgress) ? void 0 : r.endPositionSec),
                    tp = (0, S.d)(t_, R.streamProgress, tm),
                    th = ((t, e) => {
                        let {
                                isMobile: i,
                                isOfflineModeEnabled: a,
                                mainAlbum: s,
                                shouldHidePodcastInfo: r,
                                withPodcastName: n,
                                withDate: l,
                                withExplicitMark: o,
                                withAlbumTitleLink: d,
                                query: c,
                            } = e,
                            u = (0, P.q)(t, { isMobile: i, isOfflineModeEnabled: a, query: c }),
                            _ = (null == o || o) && t.disclaimers ? (0, T.DQ)(t.disclaimers) : null,
                            m = null != n && n && !r ? s : null,
                            p = m && (null == d || d) ? (0, b.L)(m.id) : null,
                            h = (null == l || l) && !r ? t.pubDate : void 0,
                            v = t.pubDate ? new Date(t.pubDate) : new Date(),
                            x = (0, g.L)(v),
                            A = !!(h && [g.r.TODAY, g.r.YESTERDAY].includes(x));
                        return { ...u, explicitMark: _, album: m, albumLink: p, pubDate: h, dateType: x, isSoonDate: A };
                    })(R, {
                        isMobile: tn,
                        isOfflineModeEnabled: tr.isOfflineModeEnabled,
                        mainAlbum: R.mainAlbum,
                        shouldHidePodcastInfo: tp,
                        withPodcastName: w,
                        withDate: B,
                        withExplicitMark: G,
                        withAlbumTitleLink: ti,
                        query: V ? Object.fromEntries(tc) : void 0,
                    }),
                    tv = ((t, e, i, a, s) => {
                        var r, n;
                        let { canEnableCustomTooltip: l, isMobile: o } = s,
                            d = e.shouldShowRemovedTitle ? i({ id: 'track-title.podcast-not-found' }) : e.title,
                            c = i({ id: 'entity-names.podcast-name' }, { podcastName: t.title }),
                            u = ''.concat(c, ' ').concat(null != (n = t.version) ? n : ''),
                            _ = e.album ? i({ id: 'entity-names.podcast-name' }, { podcastName: e.album.title }) : void 0,
                            m = null;
                        if (e.pubDate)
                            switch (e.dateType) {
                                case g.r.TODAY:
                                    m = i({ id: 'interface-actions.date-today' });
                                    break;
                                case g.r.YESTERDAY:
                                    m = i({ id: 'interface-actions.date-yesterday' });
                                    break;
                                case g.r.DATE_WITH_YEAR:
                                    m = a(e.pubDate, { month: 'long', day: 'numeric', year: 'numeric' });
                                    break;
                                default:
                                    m = a(e.pubDate, { month: 'long', day: 'numeric' });
                            }
                        return {
                            displayTitle: d,
                            ariaLabel: u,
                            titleAttribute: l || e.shouldShowRemovedTitle ? void 0 : d,
                            versionTitleAttribute: l ? void 0 : e.version,
                            isTooltipEnabled: l && !o,
                            albumAriaLabel: _,
                            albumTitleAttribute: l || null == (r = e.album) ? void 0 : r.title,
                            dateText: m,
                            withSecondaryInfo: !!(e.album || e.pubDate),
                        };
                    })(R, th, tl, to, { canEnableCustomTooltip: td, isMobile: tn }),
                    tx = (0, h.l)({ entity: null != (O = R.mainAlbum) ? O : null, entityType: C.n.PODCAST, callback: tu }),
                    tA = (0, c.c)((t) => {
                        (ta.isOpened && ta.close(), tx(t));
                    }),
                    tC = (0, E.O)({ track: R, withSavingQueryParams: V, entityType: C.n.PODCAST }),
                    ty = (0, n.useCallback)(
                        (t) =>
                            (0, a.jsx)(_.m, {
                                enabled: tv.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: tv.displayTitle,
                                hoverSettings: A.V,
                                children: (0, a.jsx)(m.t, {
                                    className: L().title,
                                    type: 'entity',
                                    size: K,
                                    variant: 'span',
                                    title: tv.titleAttribute,
                                    ...t,
                                    children: tv.displayTitle,
                                }),
                            }),
                        [tv.isTooltipEnabled, tv.titleAttribute, K, tv.displayTitle],
                    ),
                    tk = null == (j = th.link) ? void 0 : j.href,
                    tg = (0, n.useMemo)(
                        () =>
                            th.shouldShowRemovedTitle
                                ? (0, a.jsx)(_.m, {
                                      enabled: tv.isTooltipEnabled,
                                      offsetOptions: 4,
                                      placement: 'top',
                                      text: tv.displayTitle,
                                      hoverSettings: A.V,
                                      children: (0, a.jsx)('span', { children: tv.displayTitle }),
                                  })
                                : void 0 !== tk
                                  ? (0, a.jsx)(k.N, {
                                        onClick: tC,
                                        className: L().albumLink,
                                        href: tk,
                                        'aria-label': tv.ariaLabel,
                                        title: tv.titleAttribute,
                                        'data-test-id': d.Kq.track.TRACK_TITLE,
                                        children: ty(),
                                    })
                                  : ty({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                        [tv.isTooltipEnabled, th.shouldShowRemovedTitle, tk, tv.displayTitle, ty, tv.titleAttribute, tC, tv.ariaLabel],
                    ),
                    tT = (0, u.L)(() => {
                        let t = th.album;
                        if (!t) return;
                        let e = (0, a.jsx)(_.m, {
                            enabled: tv.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: t.title,
                            hoverSettings: A.V,
                            children: (0, a.jsx)(m.t, { variant: 'span', type: 'entity', size: K, className: L().albumTitle, children: t.title }),
                        });
                        return th.albumLink
                            ? (0, a.jsx)(k.N, {
                                  'aria-label': tv.albumAriaLabel,
                                  className: L().link,
                                  href: th.albumLink.href,
                                  title: tv.albumTitleAttribute,
                                  onClick: tA,
                                  'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE,
                                  children: e,
                              })
                            : (0, a.jsx)('span', { 'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE, children: e });
                    });
                return (0, a.jsx)('div', {
                    className: (0, s.$)(
                        L().root,
                        { [L().root_disabled]: !R.isAvailableForInteraction, [L().root_disliked]: R.isDisliked && !q, [L().root_withSecondaryColor]: Y },
                        D,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: (0, s.$)(L().metaContainer, M().podcastMetaContainer, tt),
                        children: [
                            t_ &&
                                U &&
                                R.streamProgress &&
                                (0, a.jsx)(p.B, {
                                    className: (0, s.$)(M().progress, te, {
                                        [M().progress_withPreviousInfo]: th.album || th.pubDate,
                                        [M().progress_disabled]: !R.isAvailableForInteraction || R.isDisliked,
                                    }),
                                    id: R.id,
                                    albumId: R.albumId,
                                    streamProgress: R.streamProgress,
                                    durationMs: R.durationMs || 0,
                                    playContextParams: U,
                                    withTimeLeftText: H,
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(L().titleContainer, z, M().podcastTitleContainer),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, s.$)(L().text, $),
                                        type: 'entity',
                                        size: K,
                                        variant: 'div',
                                        lineClamp: Z,
                                        children: [
                                            J,
                                            tg,
                                            th.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, s.$)(L().text, L().version),
                                                    type: 'entity',
                                                    size: K,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: tv.versionTitleAttribute,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', th.version],
                                                }),
                                        ],
                                    }),
                                    th.explicitMark &&
                                        (0, a.jsx)(y.N, {
                                            containerClassName: L().explicitMarkContainer,
                                            getDescriptionTexts: R.getDescriptionTexts,
                                            variant: th.explicitMark,
                                            className: L().explicitMark,
                                            size: W,
                                            trackId: R.id,
                                        }),
                                    Q,
                                ],
                            }),
                            tv.withSecondaryInfo &&
                                (0, a.jsxs)(m.t, {
                                    type: 'entity',
                                    size: K,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, s.$)(L().text, M().podcastName, $),
                                    children: [
                                        tT,
                                        null !== tv.dateText &&
                                            (0, a.jsx)(m.t, {
                                                variant: 'span',
                                                type: 'entity',
                                                size: K,
                                                className: (0, s.$)({
                                                    [M().dateWithName]: !!th.album,
                                                    [M().soonDate]: th.isSoonDate,
                                                    [M().dateDisabled]: !R.isAvailableForInteraction,
                                                    [M().dateDisliked]: R.isDisliked && !q,
                                                }),
                                                children: tv.dateText,
                                            }),
                                    ],
                                }),
                        ],
                    }),
                });
            });
        },
        51072: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => r });
            var a = i(4182),
                s = i(3150);
            let r = (t, e, i) => {
                switch (t) {
                    case s.j.YANDEX:
                        if (e === a.r.RU || e === a.r.KZ || e === a.r.KG) return 'https://ya.ru';
                        return;
                    case s.j.YANDEX_PROJECTS:
                        if (e === a.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(e, '/all?lang=').concat(i);
                    case s.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(e, '/all?lang=').concat(i);
                    case s.j.COPYRIGHT_HOLDER:
                        if (e === a.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(e, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case s.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case s.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case s.j.HELP:
                        if (e === a.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(e, '/support/music/index.html?lang=').concat(i);
                    case s.j.PRIVACY_POLICY:
                        if (e === a.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(e, '/legal/confidential/').concat(i);
                    case s.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (e === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(e, '/legal/yandex_plus_conditions/');
                    case s.j.PAYWALL_PRIVILEGE_TERMS:
                        if (e === a.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(e, '/legal/yandex_plus_privilege_list');
                    case s.j.PAYWALL_CASHBACK_TERMS:
                        if (e === a.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(e, '/legal/plus_loyalty/');
                    case s.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(e, '/legal/plus_generalrules/');
                    case s.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(e, '/support/plus');
                }
            };
        },
        52203: (t) => {
            t.exports = {
                playButtonCell: 'TrackNonMusic_playButtonCell__HaJrc',
                controlsBarCell: 'TrackNonMusic_controlsBarCell__zWt44',
                dots: 'TrackNonMusic_dots__Wom40',
                trackWithDots: 'TrackNonMusic_trackWithDots__v2VbZ',
                important: 'TrackNonMusic_important__u29Uj',
            };
        },
        56712: (t, e, i) => {
            'use strict';
            i.d(e, { C: () => T });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(84807),
                o = i(52104),
                d = i(18755),
                c = i(70471),
                u = i(5407),
                _ = i(9618),
                m = i(4795),
                p = i(55693),
                h = i(27277),
                v = i(72288),
                x = i(8990),
                A = i(50987),
                C = i(47580),
                y = i(95993),
                k = i(27157),
                g = i.n(k);
            let T = (0, r.PA)((t) => {
                var e;
                let {
                        className: i,
                        track: r,
                        meta: k,
                        beforeBlock: T,
                        controls: b,
                        playButtonCellRender: P,
                        withLightning: N,
                        isPlaying: E,
                        isCurrent: S,
                        togglePlay: f,
                        restartPlay: L,
                        onPlayClick: j,
                        playButtonIconSize: M,
                        skipFreemiumCloseListeningPaywall: I = !1,
                        ...O
                    } = t,
                    { shouldShowBuySubscriptionModal: R, showBuySubscriptionModal: D } = (0, _.q)(),
                    {
                        track: w,
                        fullscreenPlayer: B,
                        settings: { isMobile: Y },
                        album: F,
                        albumCPA: { isPlusCPAPlayerBarEnabled: K },
                        paywall: { modal: W },
                    } = (0, v.g)(),
                    G = (0, l.D)(),
                    z = (0, o.g)(),
                    $ = (0, u.P)(),
                    U = ((t) => {
                        let { track: e, withLightning: i } = t,
                            { formatMessage: a } = (0, A.A)();
                        return ((t, e, i) => {
                            var a;
                            let { withLightning: s, isAvailable: r = t.isAvailable } = e,
                                n = (0, C.j)(null != (a = t.artists) ? a : []);
                            return r
                                ? [n, t.title, t.version, s && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(n, ' ')
                                      .concat(t.title);
                        })(e, { withLightning: i, isAvailable: e.isAvailableForInteraction }, a);
                    })({ withLightning: N, track: r }),
                    H = ((t) => {
                        let { sonataState: e } = (0, v.g)(),
                            i = e.status === h.MT.LOADING_MEDIA_SOURCE || e.status === h.MT.BUFFERING;
                        if (t && e.entityMeta) {
                            let a = e.entityMeta.entityId;
                            return i && a === t;
                        }
                        return i;
                    })(r.entityId),
                    q = K(F.id, null == (e = F.meta) ? void 0 : e.isNonMusic),
                    X = r.isAvailable && R && !q,
                    V = (0, m.N)(),
                    J = r.isAvailable && V && !q && !I,
                    Q = (0, y.w)({ track: r, callback: f, isCurrent: S }),
                    Z = (0, d.c)(() => {
                        w.open({ trackId: r.id, albumId: r.albumId });
                    }),
                    tt = (0, y.w)({ track: r, callback: Z }),
                    { sendPlaySearchFeedback: te } = (0, p.z)(),
                    [ti, ta] = (0, n.useState)(!1),
                    ts = (0, d.c)(() => {
                        if (!$()) {
                            if (X) return void D();
                            if (J) return void W.open();
                            (ti || E || (ta(!0), null == te || te()), Q(), E || z(), null == j || j(!E));
                        }
                    }),
                    tr = (0, d.c)(() => {
                        if (E) return void L();
                        ts();
                    }),
                    tn = (0, d.c)((t) => {
                        if (!r.isAvailable && !r.hasModalAccess) {
                            (R && r.isAvailableOnlyForPlus && D(), V && r.isAvailableOnlyForPlus && W.open());
                            return;
                        }
                        if (X) return void D();
                        let e = !Y && (2 === t.detail || (1 === t.detail && r.hasTrackLink && !B.isOpened));
                        return J && !e
                            ? void W.open()
                            : ((0, c.P)(t, g().ripple), Y)
                              ? void ts()
                              : 2 === t.detail
                                ? void tr()
                                : void (1 === t.detail && r.hasTrackLink && !B.isOpened && (tt(), J && W.open()));
                    }),
                    tl = null == P ? void 0 : P({ onPlayButtonClick: ts, isPlaying: E, isCurrent: S, isLoading: H, playButtonIconSize: M });
                return (0, a.jsxs)(x.C, {
                    ref: G,
                    'aria-label': U,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': r.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: tn,
                    className: (0, s.$)(g().root, { [g().root_disabled]: !r.isAvailableForInteraction, [g().root_current]: S && Y }, i),
                    ...O,
                    children: [T, tl, k, b],
                });
            });
        },
        60266: (t, e, i) => {
            'use strict';
            i.d(e, { A: () => n });
            var a = i(88800);
            i(30282);
            var s = i(11006),
                r = i.n(s);
            let n = (t) => {
                let { children: e } = t;
                return (0, a.jsx)('footer', { className: r().empty });
            };
        },
        62293: (t, e, i) => {
            'use strict';
            i.d(e, { v: () => s });
            var a = i(97956);
            let s = (t) => {
                let { checkExperiment: e, getDisclaimerContent: i, getExplicitContent: s, userRegion: r } = t;
                return 'ru' === r && e(a.z.WebNextFooterDisclaimer, 'on') ? i() : s();
            };
        },
        65912: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => a });
            var a = (function (t) {
                return ((t.ALBUM = 'album'), (t.PLAYLIST = 'playlist'), t);
            })({});
        },
        66264: (t, e, i) => {
            'use strict';
            i.d(e, { B: () => A });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(74648),
                o = i(17392),
                d = i(50524),
                c = i(19696),
                u = i(24767),
                _ = i(39079),
                m = i(72288),
                p = i(36303),
                h = i(91106),
                v = i(92152),
                x = i.n(v);
            let A = (0, r.PA)((t) => {
                var e, i, r, v, A, C, y, k, g, T, b;
                let { className: P, id: N, albumId: E, streamProgress: S, durationMs: f, playContextParams: L, withTimeLeftText: j = !0, isFinishedLabelHidden: M } = t,
                    { sonataState: I, album: O } = (0, m.g)(),
                    R = Math.floor(f / 1e3),
                    D = (0, h.$)(),
                    { isPlaying: w, isCurrent: B } = (0, _.D)({ playContextParams: L, entityId: E ? ''.concat(N, ':').concat(E) : N });
                ((0, n.useEffect)(() => {
                    var t;
                    (null == O || null == (t = O.meta) ? void 0 : t.listeningFinished)
                        ? (S.updateEndPositionSec(0), S.updateEverFinished(!0))
                        : (null == O ? void 0 : O.allTracksUnfinished) && S.updateEverFinished(!1);
                }, [S, null == O ? void 0 : O.allTracksUnfinished, null == O || null == (e = O.meta) ? void 0 : e.listeningFinished]),
                    (0, n.useEffect)(() => {
                        var t, e;
                        if (B && (null == I || null == (t = I.entityMeta) ? void 0 : t.streamProgress) && S) {
                            let t = I.entityMeta.streamProgress;
                            (t.hasEverFinished !== S.hasEverFinished && S.updateEverFinished(!!t.hasEverFinished),
                                I.hasSyncedCurrentEntityProgress &&
                                    'number' == typeof t.endPositionSec &&
                                    t.endPositionSec !== S.endPositionSec &&
                                    S.updateEndPositionSec(t.endPositionSec));
                        }
                        R - ((null == S ? void 0 : S.endPositionSec) || 0) < 1 &&
                            ((null == I || null == (e = I.entityMeta) ? void 0 : e.streamProgress) &&
                                B &&
                                (I.entityMeta.streamProgress.updateEverFinished(!0), I.entityMeta.streamProgress.updateEndPositionSec(0)),
                            null == S || S.updateEverFinished(!0));
                    }, [
                        B,
                        null == I ? void 0 : I.hasSyncedCurrentEntityProgress,
                        null == I || null == (i = I.entityMeta) ? void 0 : i.streamProgress,
                        null == I || null == (v = I.entityMeta) || null == (r = v.streamProgress) ? void 0 : r.hasEverFinished,
                        null == I || null == (C = I.entityMeta) || null == (A = C.streamProgress) ? void 0 : A.endPositionSec,
                        S,
                        S.hasEverFinished,
                        S.endPositionSec,
                        R,
                    ]));
                let Y = (B && (null == I || null == (k = I.entityMeta) || null == (y = k.streamProgress) ? void 0 : y.endPositionSec)) || S.endPositionSec,
                    F = (0, p.m)(null != Y ? Y : 0, R),
                    K = (0, n.useMemo)(() => {
                        var t, e, i;
                        if (
                            ((B && (null == I || null == (e = I.entityMeta) || null == (t = e.streamProgress) ? void 0 : t.hasEverFinished)) ||
                                (null == S ? void 0 : S.hasEverFinished) ||
                                (null == O || null == (i = O.meta) ? void 0 : i.listeningFinished)) &&
                            !M
                        )
                            return (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(u.t, {
                                        lineClamp: 1,
                                        variant: 'div',
                                        className: (0, s.$)(x().text, { [x().text_withoutTimeLeft]: !j }),
                                        'data-test-id': o.OA.track.LISTENING_PROGRESS_FINISHED_TEXT,
                                        children: (0, a.jsx)(l.A, { id: 'time.finished' }),
                                    }),
                                    (0, a.jsx)(c.t, {
                                        size: 'xxs',
                                        variant: 'check',
                                        className: x().checkIcon,
                                        'data-test-id': o.OA.track.LISTENING_PROGRESS_FINISHED_ICON,
                                    }),
                                ],
                            });
                        if (!Y || 0 === Y) return;
                        let r = R - Y,
                            n = D(r);
                        return (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(u.t, {
                                    lineClamp: 1,
                                    variant: 'div',
                                    className: (0, s.$)(x().text, { [x().text_withoutTimeLeft]: !j }),
                                    'data-test-id': o.OA.track.LISTENING_PROGRESS_TIMINGS_TEXT,
                                    children: n,
                                }),
                                r > 1 || M
                                    ? (0, a.jsx)(d.q, {
                                          'aria-valuetext': F,
                                          'aria-busy': B && w,
                                          value: Y,
                                          max: R,
                                          'data-test-id': o.OA.track.LISTENING_PROGRESS_TIMINGS_PROGRESS,
                                      })
                                    : (0, a.jsx)(c.t, {
                                          size: 'xxs',
                                          variant: 'check',
                                          className: x().checkIcon,
                                          'data-test-id': o.OA.track.LISTENING_PROGRESS_TIMINGS_ICON,
                                      }),
                            ],
                        });
                    }, [
                        R,
                        null == S ? void 0 : S.hasEverFinished,
                        j,
                        D,
                        B,
                        w,
                        null == I || null == (T = I.entityMeta) || null == (g = T.streamProgress) ? void 0 : g.hasEverFinished,
                        null == O || null == (b = O.meta) ? void 0 : b.listeningFinished,
                        M,
                        Y,
                        F,
                    ]);
                return (0, a.jsx)('div', { className: (0, s.$)(x().root, P), 'data-test-id': o.OA.track.LISTENING_PROGRESS, children: K });
            });
        },
        73805: (t, e, i) => {
            'use strict';
            i.d(e, { Q: () => O });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(80822),
                d = i(17392),
                c = i(18755),
                u = i(19696),
                _ = i(24792),
                m = i(24767),
                p = i(42174),
                h = i(31006);
            let v = (t) => {
                let { className: e, variant: i = 'text', onClick: s, iconClassName: r, iconSize: o, size: c = 's', ariaLabel: _ } = t,
                    { formatMessage: m } = (0, l.A)(),
                    p = null != _ ? _ : m({ id: 'play-queue.delete-from-queue' }),
                    v = (0, n.useCallback)(
                        (t) => {
                            (null == s || s(), t.stopPropagation());
                        },
                        [s],
                    );
                return (0, a.jsx)(h.t, {
                    className: e,
                    withRipple: !1,
                    variant: i,
                    size: c,
                    radius: 'round',
                    'aria-label': p,
                    onClick: v,
                    icon: (0, a.jsx)(u.t, { size: o, className: r, variant: 'bucket' }),
                    'data-test-id': d.OA.track.REMOVE_BUTTON,
                });
            };
            var x = i(5407),
                A = i(57934),
                C = i(55693),
                y = i(72288),
                k = i(49738),
                g = i(56446),
                T = i(64546),
                b = i(29831),
                P = i(30123),
                N = i(54965),
                E = i(11534),
                S = i(82092),
                f = i.n(S),
                L = i(79262),
                j = i(41867),
                M = i.n(j);
            let I = (0, r.PA)((t) => {
                    let { track: e } = t,
                        { formatMessage: i } = (0, l.A)();
                    return e.isDownloaded
                        ? (0, a.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': d.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : e.isDownloading
                          ? (0, a.jsx)(L.A, { value: e.downloadingProgress, size: 16, className: M().downloadingProgress, progressBarClassName: M().progress })
                          : null;
                }),
                O = (0, r.PA)((t) => {
                    var e;
                    let {
                            className: i,
                            track: r,
                            withLightning: h,
                            ignoreDislikedStyles: S,
                            onLikeClick: L,
                            onContextMenuLike: j,
                            onContextMenuDislike: M,
                            utmLink: O,
                            withSecondaryColor: R,
                            handleRemove: D,
                            withTrailer: w = !0,
                            likeIconSize: B = 'xxs',
                            removeButtonAriaLabel: Y,
                            hideControls: F,
                        } = t,
                        { user: K, trailer: W } = (0, y.g)(),
                        { formatMessage: G } = (0, l.A)(),
                        { sendLikeSearchFeedback: z } = (0, C.z)(),
                        [$, U] = (0, n.useState)(!1),
                        [H, q] = (0, n.useState)(!1),
                        X = (0, x.P)(),
                        V = (0, p.K)(r),
                        {
                            duration: J,
                            lightning: Q,
                            ugc: Z,
                        } = ((t, e, i) => {
                            var a;
                            let { withLightning: s, isUGC: r } = e,
                                n = ((t) =>
                                    'number' != typeof t
                                        ? null
                                        : ((t) => {
                                              let e = Math.round((t || 0) / P.k7);
                                              return (0, N.E)(e);
                                          })(t))(t.durationMs);
                            return {
                                duration: null !== n ? { text: n, ariaLabel: (0, b.j)(Math.round((null != (a = t.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: s ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: r ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(r, { withLightning: h, isUGC: r.isUGC }, G),
                        tt = (0, A.F)(),
                        te = K.hasPlus,
                        ti = !r.isRemoved && r.isAvailableForInteraction && !F,
                        ta = (0, c.c)(async () => {
                            ($ || r.isLiked || (U(!0), null == z || z()), await V(), null == L || L(r.isLiked));
                        }),
                        ts = (0, c.c)((t) => {
                            t.stopPropagation();
                        }),
                        tr = (0, c.c)((t) => {
                            if ((t.stopPropagation(), X())) return void t.preventDefault();
                            (W.openTrackTrailer(r.id), tt(o.DomainObjectType.Track, r.id));
                        }),
                        tn = (0, n.useMemo)(() => {
                            if (ti)
                                return (0, a.jsx)('div', {
                                    onClick: ts,
                                    children: (0, a.jsx)(E._, {
                                        track: r,
                                        open: H,
                                        onOpenChange: q,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: O,
                                        className: (0, s.$)(f().contextMenu, { [f().contextMenu_visible]: H }),
                                        handleRemove: D,
                                        withTrailer: w,
                                        onLikeAccepted: j,
                                        onDislikeAccepted: M,
                                        'data-test-id': d.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [ts, D, H, ti, w, r, O, j, M]);
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(f().root, f().controls, i, {
                            [f().controls_dislikedControls]: r.isDisliked,
                            [f().controls_dislikedColors]: r.isDisliked && !S,
                            [f().controls_disabled]: !r.isAvailableForInteraction,
                            [f().root_withSecondaryColor]: R,
                        }),
                        children: [
                            Q && (0, a.jsx)(u.t, { 'aria-label': Q.label, size: 'xxs', className: f().lightning, variant: 'lightning' }),
                            Z &&
                                (0, a.jsxs)(_.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            'aria-label': Z.label,
                                            size: 'xxs',
                                            className: f().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': d.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(_.Z, { children: Z.label }),
                                    ],
                                }),
                            te && (0, a.jsx)('div', { className: (0, s.$)(f().item, f().downloadIcon), children: (0, a.jsx)(I, { track: r }) }),
                            D && !F && (0, a.jsx)(v, { size: 'xs', iconSize: 'xxs', className: (0, s.$)(f().item, f().removeButton), onClick: D, ariaLabel: Y }),
                            ti &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(k.c, {
                                        size: 'xs',
                                        iconSize: B,
                                        className: (0, s.$)(f().item, f().likeIcon),
                                        isLiked: r.isLiked,
                                        onClick: ta,
                                        disabled: !K.isAuthorized,
                                    }),
                                }),
                            (null == (e = r.trailer) ? void 0 : e.isAvailable) &&
                                r.isAvailableForInteraction &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(g.k, {
                                        className: (0, s.$)(f().item, f().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: tr,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(f().item, f().contextMenuWrapper),
                                children: [
                                    null !== J &&
                                        (0, a.jsx)(m.t, {
                                            variant: 'span',
                                            className: (0, s.$)(f().duration, { [f().duration_hidden]: H && ti }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': J.ariaLabel,
                                            role: 'text',
                                            'data-test-id': d.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: J.text }),
                                        }),
                                    tn,
                                ],
                            }),
                        ],
                    });
                });
        },
        76843: (t, e, i) => {
            'use strict';
            i.d(e, { K: () => b });
            var a = i(88800),
                s = i(84961),
                r = i(80629);
            let n = (t, e) => {
                let { isAlbum: i, isMobile: a } = e,
                    s = t.type === r.S.AUDIOBOOK || t.type === r.S.FAIRY_TALE,
                    n = s && i,
                    l = void 0 === a ? void 0 : !a;
                return { isAudiobook: s, withPosition: n, withAuthor: s && !i, isCoverAvailable: !n && t.isAvailable, withArtistLink: l, withAlbumTitleLink: l };
            };
            var l = i(65724),
                o = i(53548),
                d = i(17392),
                c = i(39079),
                u = i(72288),
                _ = i(39267),
                m = i(13619),
                p = i(73805),
                h = i(16208),
                v = i(99479),
                x = i(56712),
                A = i(52203),
                C = i.n(A),
                y = i(65912);
            let k = (0, s.PA)((t) => {
                let {
                        track: e,
                        playContextParams: i,
                        className: s,
                        withDNDBlock: r,
                        isDragging: A,
                        draggingClassName: k,
                        withTimeLeftText: g,
                        ignoreDislikedStyles: T,
                        viewType: b = y.D.PLAYLIST,
                        position: P,
                        beforeTitle: N,
                        handleRemove: E,
                        removeButtonAriaLabel: S,
                    } = t,
                    f = (0, c.D)({ playContextParams: i, entityId: e.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, u.g)(),
                    j = n(e, { isAlbum: b === y.D.ALBUM, isMobile: L }),
                    M = (0, o.useCallback)(
                        (t) =>
                            j.withPosition
                                ? (0, a.jsx)(v.G, { track: e, position: P, className: C().playButtonCell, ...t })
                                : (0, a.jsx)(_.q, {
                                      hasContentRestrictionModalAccess: e.isAvailable && e.isRestrictedByContentSettings,
                                      isAvailable: j.isCoverAvailable && !e.isRestrictedByContentSettings,
                                      isDisliked: e.isDisliked,
                                      coverUri: e.coverUri,
                                      title: e.title,
                                      className: C().playButtonCell,
                                      ignoreDislikedStyles: T,
                                      radius: 'xs',
                                      ...t,
                                  }),
                        [T, P, j.withPosition, j.isCoverAvailable, e],
                    );
                return (0, a.jsx)(x.C, {
                    className: (0, l.$)(s, { [C().trackWithDots]: r, [C().important]: r }),
                    track: e,
                    meta: (0, a.jsx)(h.Z, {
                        beforeTitle: N,
                        withAuthor: j.withAuthor,
                        explicitSize: 'xxxs',
                        track: e,
                        playContextParams: i,
                        withListeningProgress: !0,
                        withTimeLeftText: g,
                        ignoreDislikedStyles: T,
                        withSavingQueryParams: !0,
                        withArtistLink: j.withArtistLink,
                    }),
                    playButtonCellRender: M,
                    controls: (0, a.jsx)(p.Q, {
                        track: e,
                        className: C().controlsBarCell,
                        ignoreDislikedStyles: T,
                        utmLink: i.contextData.utmLink,
                        handleRemove: E,
                        removeButtonAriaLabel: S,
                    }),
                    beforeBlock: r ? (0, a.jsx)(m.O, { className: (0, l.$)(C().dots, k), isDragging: A }) : void 0,
                    ...f,
                    'data-test-id': d.Kq.track.TRACK_AUDIOBOOK,
                });
            });
            var g = i(48215);
            let T = (0, s.PA)((t) => {
                    let {
                            track: e,
                            playContextParams: i,
                            withPodcastName: s,
                            className: r,
                            withDNDBlock: h,
                            isDragging: v,
                            draggingClassName: A,
                            handleRemove: y,
                            withTimeLeftText: k,
                            ignoreDislikedStyles: T,
                            beforeTitle: b,
                            removeButtonAriaLabel: P,
                        } = t,
                        N = (0, c.D)({ playContextParams: i, entityId: e.entityId }),
                        {
                            settings: { isMobile: E },
                        } = (0, u.g)(),
                        S = n(e, { isAlbum: !1, isMobile: E }),
                        f = (0, o.useCallback)(
                            (t) =>
                                (0, a.jsx)(_.q, {
                                    hasContentRestrictionModalAccess: e.isAvailable && e.isRestrictedByContentSettings,
                                    isAvailable: S.isCoverAvailable && !e.isRestrictedByContentSettings,
                                    isDisliked: e.isDisliked,
                                    coverUri: e.coverUri,
                                    title: e.title,
                                    className: C().playButtonCell,
                                    ignoreDislikedStyles: T,
                                    radius: 'xs',
                                    ...t,
                                }),
                            [T, S.isCoverAvailable, e.coverUri, e.isAvailable, e.isRestrictedByContentSettings, e.isDisliked, e.title],
                        );
                    return (0, a.jsx)(x.C, {
                        className: (0, l.$)(r, { [C().trackWithDots]: h, [C().important]: h }),
                        track: e,
                        meta: (0, a.jsx)(g.w, {
                            beforeTitle: b,
                            track: e,
                            playContextParams: i,
                            withPodcastName: s,
                            withListeningProgress: !0,
                            withTimeLeftText: k,
                            ignoreDislikedStyles: T,
                            explicitSize: 'xxxs',
                            withAlbumTitleLink: S.withAlbumTitleLink,
                        }),
                        playButtonCellRender: f,
                        controls: (0, a.jsx)(p.Q, {
                            handleRemove: y,
                            track: e,
                            className: C().controlsBarCell,
                            ignoreDislikedStyles: T,
                            utmLink: i.contextData.utmLink,
                            removeButtonAriaLabel: P,
                        }),
                        beforeBlock: h ? (0, a.jsx)(m.O, { className: (0, l.$)(C().dots, A), isDragging: v }) : void 0,
                        ...N,
                        'data-test-id': d.Kq.track.TRACK_PODCAST,
                    });
                }),
                b = (0, s.PA)((t) => (n(t.track, { isAlbum: t.viewType === y.D.ALBUM }).isAudiobook ? (0, a.jsx)(k, { ...t }) : (0, a.jsx)(T, { ...t })));
        },
        81132: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                explicitMark: 'AudiobookMeta_explicitMark__1rN7x',
                metaContainer: 'AudiobookMeta_metaContainer__F7d9X',
                metaContainer_oneLine: 'AudiobookMeta_metaContainer_oneLine__D9CQh',
                titleContainer: 'AudiobookMeta_titleContainer__GIY6Q',
                artists: 'AudiobookMeta_artists__ScMoq',
                progress: 'AudiobookMeta_progress__i3_kS',
                progress_disabled: 'AudiobookMeta_progress_disabled__D_7E9',
                progress_withPreviousInfo: 'AudiobookMeta_progress_withPreviousInfo__97Hxr',
            };
        },
        82092: (t) => {
            t.exports = {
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
        87724: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                dateWithName: 'PodcastMeta_dateWithName__cKy0o',
                podcastMetaContainer: 'PodcastMeta_podcastMetaContainer__pFASj',
                podcastTitleContainer: 'PodcastMeta_podcastTitleContainer__p9Zja',
                podcastName: 'PodcastMeta_podcastName__iQeNK',
                progress: 'PodcastMeta_progress__5DqlO',
                progress_disabled: 'PodcastMeta_progress_disabled__KX04q',
                progress_withPreviousInfo: 'PodcastMeta_progress_withPreviousInfo__eOrCi',
                soonDate: 'PodcastMeta_soonDate__zGuG9',
                dateDisabled: 'PodcastMeta_dateDisabled__DxjtJ',
                dateDisliked: 'PodcastMeta_dateDisliked__95MlL',
            };
        },
        91106: (t, e, i) => {
            'use strict';
            i.d(e, { $: () => r });
            var a = i(53548),
                s = i(50987);
            let r = () => {
                let { formatMessage: t } = (0, s.A)();
                return (0, a.useCallback)(
                    function (e) {
                        let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            a = Math.floor(e / 60),
                            s = function (e) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = t({ id: 'time.minutes-left' }, { minutes: e });
                                return i ? ''.concat(t({ id: 'time.left' }, { time: e }), ' ').concat(a) : a;
                            };
                        if (e < 1) return t({ id: 'time.finished' });
                        if (e < 60)
                            return (function (e) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = t({ id: 'time.seconds-left' }, { seconds: e });
                                return i ? ''.concat(t({ id: 'time.left' }, { time: e }), ' ').concat(a) : a;
                            })(Math.floor(e), i);
                        if (a < 60) return s(a, i);
                        let r = Math.floor(a / 60),
                            n = a % 60,
                            l = (function (e) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return i ? t({ id: 'time.hours-left' }, { hours: e }) : t({ id: 'time.hours' }, { hours: e });
                            })(r, i);
                        return n > 0 ? ''.concat(l, ' ').concat(s(n)) : l;
                    },
                    [t],
                );
            };
        },
        92152: (t) => {
            t.exports = {
                root: 'ListeningProgress_root__Rvlcn',
                text_withoutTimeLeft: 'ListeningProgress_text_withoutTimeLeft__eAmOF',
                checkIcon: 'ListeningProgress_checkIcon___yh49',
            };
        },
        93015: (t, e, i) => {
            'use strict';
            i.d(e, { D: () => h });
            var a = i(88800),
                s = i(98644),
                r = i(65724),
                n = i(53548),
                l = i(50987),
                o = i(1952),
                d = i(13797),
                c = i.n(d);
            let u = (t) => {
                let { isActive: e, className: i } = t,
                    { formatMessage: s } = (0, l.A)(),
                    d = (0, n.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                return (0, a.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': e ? 'polite' : 'off',
                    'aria-busy': e,
                    className: (0, r.$)(c().root, i),
                    children: [
                        (0, a.jsxs)('div', {
                            className: c().infoContainer,
                            children: [
                                (0, a.jsx)('div', { className: c().coverContainer, children: (0, a.jsx)(o.W, { isActive: e, className: c().cover, radius: 'round' }) }),
                                (0, a.jsx)('div', { className: c().textContainer, children: (0, a.jsx)(o.W, { isActive: e, className: c().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, a.jsx)(o.W, { isActive: e, className: c().action, radius: 'l' }),
                    ],
                });
            };
            var _ = i(26835),
                m = i.n(_);
            let p = (t) => {
                    let { isActive: e, className: i } = t,
                        { formatMessage: s } = (0, l.A)(),
                        d = (0, n.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                    return (0, a.jsxs)('div', {
                        'aria-label': d,
                        'aria-live': e ? 'polite' : 'off',
                        'aria-busy': e,
                        className: (0, r.$)(m().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: m().infoContainer,
                                children: [
                                    (0, a.jsx)(o.W, { isActive: e, className: m().cover, radius: 's' }),
                                    (0, a.jsx)('div', { className: m().textContainer, children: (0, a.jsx)(o.W, { isActive: e, className: m().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, a.jsx)(o.W, { isActive: e, className: m().action, radius: 'l' }),
                        ],
                    });
                },
                h = (t) => {
                    let { isActive: e, variant: i, className: r } = t;
                    switch (i) {
                        case s.X.PLAYLIST:
                            return (0, a.jsx)(p, { isActive: e, className: r });
                        case s.X.ALBUM:
                            return (0, a.jsx)(u, { isActive: e, className: r });
                    }
                };
        },
        94144: (t, e, i) => {
            'use strict';
            i.d(e, { H: () => s, P: () => r });
            var a = i(53548);
            let s = (0, a.createContext)(null),
                r = () => (0, a.useContext)(s);
        },
        95993: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => o });
            var a = i(53548),
                s = i(18755),
                r = i(58217),
                n = i(72288),
                l = i(85587);
            let o = (t) => {
                let { track: e, callback: i, disclaimerRejectHandler: o, trackModal: d, isCurrent: c = !1 } = t,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: _ },
                    } = (0, n.g)(),
                    m = (0, r.l)({ entity: d && !d.isOpened ? null : e, entityType: l.n.TRACK, callback: i, onReject: o, preventDefaultWhenSafe: !1 }),
                    p = (0, s.c)(() => (null == d ? void 0 : d.onClose())),
                    h = _.isOpened && u.type === l.Z.REJECT && u.entityType === l.n.TRACK && u.entityId === (null == e ? void 0 : e.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && (null == e ? void 0 : e.isLegalRejected) && h && p();
                    }, [null == d ? void 0 : d.isOpened, null == e ? void 0 : e.isLegalRejected, h, p]),
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && m();
                    }, [m, null == d ? void 0 : d.isOpened, e, null == e ? void 0 : e.id, null == e ? void 0 : e.isLegalRejected, null == e ? void 0 : e.isUnsafeLegal]),
                    (0, s.c)((t) => {
                        if (e && !e.isLegalRejected && e.isRestrictedByContentSettings && !c) {
                            (null == t || t.preventDefault(), u.setContentRestriction(e.restrictedContentMark), _.open());
                            return;
                        }
                        m(t);
                    })
                );
            };
        },
        98904: (t, e, i) => {
            'use strict';
            i.d(e, { w: () => P });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(50987),
                l = i(30282),
                o = i(94144),
                d = i(51072),
                c = i(3150);
            let u = (t) => {
                let { formatMessage: e, language: i, tld: a, year: s } = t;
                return {
                    year: s,
                    yandexMusic: { id: c.j.YANDEX, title: e({ id: 'footer.yandex-music' }), url: (0, d.D)(c.j.YANDEX, a, i) },
                    yandexProjects: { id: c.j.YANDEX_PROJECTS, title: e({ id: 'footer.yandex-project' }), url: (0, d.D)(c.j.YANDEX_PROJECTS, a, i) },
                };
            };
            var _ = i(62293),
                m = i(99839);
            let p = (t) => t(new Date(), (0, m.m)());
            var h = i(51611),
                v = i(72288),
                x = i(11006),
                A = i.n(x),
                C = i(17392),
                y = i(24767),
                k = i(91292);
            let g = (t) => {
                    let { className: e, data: i } = t;
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(A().copyrights, e),
                        'data-test-id': C.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: A().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, a.jsx)(k.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, s.$)(A().copyrightLink, A().yandexMusicLink),
                                        'data-test-id': C.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(y.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(k.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: A().copyrightLink,
                                'data-test-id': C.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                T = (t) => {
                    let { disclaimer: e, links: i } = t;
                    return (0, a.jsxs)('div', {
                        className: A().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: A().list,
                                'data-test-id': C.S7.FOOTER_LINKS_LIST,
                                children: i.map((t) => {
                                    let { id: e, title: i, url: s } = t;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: A().item,
                                            children: (0, a.jsx)(k.N, { target: '_blank', href: s, className: A().link, 'data-test-id': C.S7.FOOTER_LINK, children: i }),
                                        },
                                        e,
                                    );
                                }),
                            }),
                            (0, a.jsx)(y.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: A().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: e },
                                'data-test-id': C.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                b = (t) => {
                    let { className: e, data: i } = t;
                    return (0, a.jsxs)('footer', {
                        className: (0, s.$)(A().root, A().important, e),
                        'data-test-id': C.S7.FOOTER,
                        children: [(0, a.jsx)(T, { links: i.links, disclaimer: i.disclaimer }), (0, a.jsx)(g, { data: i.copyrights })],
                    });
                };
            (0, r.PA)((t) => {
                let { className: e } = t,
                    { location: i } = (0, v.g)(),
                    { formatDate: s, formatMessage: r } = (0, n.A)(),
                    { language: l } = (0, h.h)(),
                    o = u({ formatMessage: r, language: l, tld: i.tld, year: p(s) });
                return (0, a.jsx)(g, { className: e, data: o });
            });
            let P = (0, r.PA)((t) => {
                var e;
                let { className: i } = t,
                    { experiments: r, location: m, user: x } = (0, v.g)(),
                    { formatDate: C, formatMessage: y } = (0, n.A)(),
                    { isEnabled: k } = null != (e = (0, o.P)()) ? e : {},
                    { language: g } = (0, h.h)(),
                    T = ((t) => {
                        let { checkExperiment: e, formatMessage: i, isWebApplication: a, language: s, tld: r, userRegion: n, year: l } = t;
                        return {
                            links: ((t) => {
                                let { formatMessage: e, isWebApplication: i, tld: a, language: s, userRegion: r } = t,
                                    n = { id: c.j.COPYRIGHT_HOLDER, title: e({ id: 'footer.links-copyright-holders' }), url: (0, d.D)(c.j.COPYRIGHT_HOLDER, a, s) },
                                    l = { id: c.j.PRIVACY_POLICY, title: e({ id: 'footer.links-privacy-policy' }), url: (0, d.D)(c.j.PRIVACY_POLICY, a, s) },
                                    o = { id: c.j.AGREEMENT, title: e({ id: 'footer.links-terms' }), url: (0, d.D)(c.j.AGREEMENT, a, s) },
                                    u = {
                                        id: c.j.RECOMMENDATION_RULES,
                                        title: e({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, d.D)(c.j.RECOMMENDATION_RULES, a, s),
                                    },
                                    _ = { id: c.j.HELP, title: e({ id: 'footer.links-help' }), url: (0, d.D)(c.j.HELP, a, s) },
                                    m = [n, o, u];
                                return (i && 'ru' === r && m.push(l), m.push(_), m);
                            })({ formatMessage: i, isWebApplication: a, language: s, tld: r, userRegion: n }),
                            disclaimer: (0, _.v)({
                                checkExperiment: e,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: n,
                            }),
                            copyrights: u({ formatMessage: i, language: s, tld: r, year: l }),
                        };
                    })({
                        checkExperiment: (t, e) => r.checkExperiment(t, e),
                        formatMessage: y,
                        isWebApplication: l.$3,
                        tld: m.tld,
                        language: g,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: p(C),
                    });
                return (0, a.jsx)(b, { className: (0, s.$)({ [A().root_withOffsetForDeeplink]: k }, i), data: T });
            });
        },
        99479: (t, e, i) => {
            'use strict';
            i.d(e, { G: () => p });
            var a = i(88800),
                s = i(65724),
                r = i(84961),
                n = i(17392),
                l = i(81038),
                o = i(24767),
                d = i(72288),
                c = i(16704),
                u = i(34945),
                _ = i(45873),
                m = i.n(_);
            let p = (0, r.PA)((t) => {
                let { className: e, track: i, position: r, onPlayButtonClick: _, isPlaying: p, isCurrent: h, withDislikeStyles: v = !0, isLoading: x } = t,
                    {
                        settings: { isMobile: A },
                    } = (0, d.g)();
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(e, m().root, {
                        [m().root_disabled]: !i.isAvailable && !i.hasModalAccess,
                        [m().root_playing]: p,
                        [m().root_disliked]: i.isDisliked && v,
                        [m().root_current]: h,
                    }),
                    children: [
                        (i.isAvailable || i.hasModalAccess) &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    !x && (0, a.jsx)(u.P, { stopAnimation: !p, className: m().playingAnimation }),
                                    x && A && (0, a.jsx)(l.y, { size: 'xs', className: m().spinner }),
                                    !A &&
                                        (0, a.jsx)(c.D, {
                                            variant: 'filled',
                                            className: m().playButton,
                                            iconClassName: m().playButtonIcon,
                                            isPlaying: p,
                                            onClick: _,
                                            iconSize: 'xs',
                                        }),
                                ],
                            }),
                        r &&
                            (0, a.jsx)(o.t, {
                                variant: 'div',
                                className: m().position,
                                weight: 'normal',
                                type: 'entity',
                                size: 'm',
                                'data-test-id': n.Kq.track.TRACK_POSITION,
                                children: r,
                            }),
                    ],
                });
            });
        },
        99839: (t, e, i) => {
            'use strict';
            i.d(e, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
]);

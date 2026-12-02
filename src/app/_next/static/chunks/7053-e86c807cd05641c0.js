(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7053],
    {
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
        13619: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => n });
            var a = i(88800),
                s = i(65724),
                l = i(52300),
                o = i(30907),
                r = i.n(o);
            let n = (e) => {
                let { isDragging: t, className: i } = e;
                return (0, a.jsx)(l.I, { variant: 'dragDots', size: 'xxs', className: (0, s.$)(r().root, { [r().root_active]: t }, i), 'aria-hidden': !0 });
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
        16208: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => P });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                r = i(50987),
                n = i(17392),
                d = i(17610),
                c = i(29504),
                u = i(13946),
                m = i(66264),
                _ = i(72288),
                p = i(24548),
                h = i(85587),
                v = i(90224),
                x = i(91292),
                C = i(7608),
                k = i(6667),
                y = i(85463),
                A = i(32138),
                b = i(65462),
                g = i.n(b),
                T = i(81132),
                N = i.n(T);
            let P = (0, l.PA)((e) => {
                var t, i, l, b, T;
                let {
                        track: P,
                        className: f,
                        withAuthor: E,
                        withSecondaryColor: I = !1,
                        withListeningProgress: L = !1,
                        captionSize: M = 'm',
                        explicitSize: D = 'xs',
                        withExplicitMark: S,
                        titleContainerClassName: O,
                        textClassName: j,
                        playContextParams: R,
                        withTimeLeftText: w = !0,
                        ignoreDislikedStyles: B,
                        albumArtists: F,
                        withCustomTooltip: Y = !0,
                        hasLineClamp: z = !0,
                        withSavingQueryParams: H,
                        beforeTitle: $,
                        afterTitle: K,
                        withContextMenuArtists: G,
                        withArtistLink: U,
                    } = e,
                    {
                        sonataState: W,
                        slam: q,
                        settings: { isMobile: X },
                    } = (0, _.g)(),
                    { formatMessage: V } = (0, r.A)(),
                    Q = (0, k.$)({ withCustomTooltip: Y }),
                    Z = (0, y.O)({ track: P, withSavingQueryParams: H, entityType: h.n.AUDIOBOOK }),
                    J = !!(L && R && P.shouldRememberPosition && P.streamProgress && P.durationMs),
                    ee =
                        P.id === (null == (t = W.entityMeta) ? void 0 : t.id) &&
                        (null == (l = W.entityMeta) || null == (i = l.streamProgress) ? void 0 : i.endPositionSec),
                    et = (0, A.d)(J, P.streamProgress, ee),
                    ei = ((e, t) => {
                        let {
                                isMobile: i,
                                isOfflineModeEnabled: a,
                                shouldHideAudiobookInfo: s,
                                albumArtists: l,
                                withAuthor: o,
                                withArtistLink: r,
                                withExplicitMark: n,
                            } = t,
                            d = (0, C.B)(e, { isMobile: i, isOfflineModeEnabled: a, albumArtists: l, withArtistLink: r, withExplicitMark: n }),
                            c = !!(o && d.artists.length > 0 && !s);
                        return { ...d, hasAuthor: c };
                    })(P, {
                        isMobile: X,
                        isOfflineModeEnabled: q.isOfflineModeEnabled,
                        shouldHideAudiobookInfo: et,
                        albumArtists: F,
                        withAuthor: E,
                        withArtistLink: U,
                        withExplicitMark: S,
                    }),
                    ea = ((e, t, i, a) => {
                        let { canEnableCustomTooltip: s, isMobile: l } = i,
                            o = e.shouldShowRemovedTitle ? t({ id: 'track-title.audiobook-not-found' }) : e.title;
                        return {
                            displayTitle: o,
                            ariaLabel: t({ id: 'entity-names.audiobook-name' }, { bookName: a }),
                            titleAttribute: s || e.shouldShowRemovedTitle ? void 0 : o,
                            versionTitleAttribute: s ? void 0 : e.version,
                            isTooltipEnabled: s && !l,
                        };
                    })(ei, V, { canEnableCustomTooltip: Q, isMobile: X }, null == (b = P.mainAlbum) ? void 0 : b.title),
                    es = (0, o.useCallback)(
                        (e) =>
                            (0, a.jsx)(d.m_, {
                                enabled: ea.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ea.displayTitle,
                                hoverSettings: p.V,
                                children: (0, a.jsx)(c.HL, {
                                    className: g().title,
                                    type: 'entity',
                                    size: M,
                                    variant: 'span',
                                    title: ea.titleAttribute,
                                    ...e,
                                    children: ea.displayTitle,
                                }),
                            }),
                        [ea.isTooltipEnabled, ea.titleAttribute, M, ea.displayTitle],
                    ),
                    el = null == (T = ei.link) ? void 0 : T.href,
                    eo = (0, o.useMemo)(
                        () =>
                            ei.shouldShowRemovedTitle
                                ? ea.displayTitle
                                : void 0 !== el
                                  ? (0, a.jsx)(x.N, {
                                        'aria-label': ea.ariaLabel,
                                        className: g().albumLink,
                                        href: el,
                                        title: ea.titleAttribute,
                                        onClick: Z,
                                        'data-test-id': n.Kq.track.TRACK_TITLE,
                                        children: es(),
                                    })
                                  : es({ 'data-test-id': n.Kq.track.TRACK_TITLE }),
                        [ei.shouldShowRemovedTitle, el, ea.ariaLabel, ea.displayTitle, es, ea.titleAttribute, Z],
                    ),
                    er = (0, o.useMemo)(() => +!!z, [z]);
                return (0, a.jsx)('div', {
                    className: (0, s.$)(g().root, { [g().root_disabled]: !P.isAvailable, [g().root_disliked]: P.isDisliked && !B, [g().root_withSecondaryColor]: I }, f),
                    children: (0, a.jsxs)('div', {
                        className: (0, s.$)(g().metaContainer, N().metaContainer, { [N().metaContainer_oneLine]: !E }),
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(g().titleContainer, O, N().titleContainer),
                                children: [
                                    (0, a.jsxs)(c.HL, {
                                        className: (0, s.$)(g().text, j),
                                        type: 'entity',
                                        size: M,
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            $,
                                            eo,
                                            ei.version &&
                                                (0, a.jsxs)(c.HL, {
                                                    className: (0, s.$)(g().text, g().version),
                                                    type: 'entity',
                                                    size: M,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ea.versionTitleAttribute,
                                                    children: ['\xa0', ei.version],
                                                }),
                                        ],
                                    }),
                                    ei.explicitMark &&
                                        (0, a.jsx)(v.N, {
                                            containerClassName: g().explicitMarkContainer,
                                            getDescriptionTexts: P.getDescriptionTexts,
                                            variant: ei.explicitMark,
                                            className: g().explicitMark,
                                            size: D,
                                            trackId: P.id,
                                        }),
                                    K,
                                ],
                            }),
                            ei.hasAuthor &&
                                (0, a.jsx)(c.HL, {
                                    type: 'entity',
                                    size: M,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, s.$)(g().text, N().artists, j),
                                    children: (0, a.jsx)(u.i, {
                                        className: (0, s.$)(g().text, { [g().artists]: z }, j),
                                        linkClassName: (0, s.$)(g().text, g().link),
                                        captionClassName: (0, s.$)(g().text, g().artistCaption),
                                        artists: ei.artists,
                                        withLink: ei.withArtistLink,
                                        lineClamp: er,
                                        captionSize: M,
                                        withContextMenu: G,
                                    }),
                                }),
                            J &&
                                P.streamProgress &&
                                R &&
                                (0, a.jsx)(m.B, {
                                    className: (0, s.$)(N().progress, {
                                        [N().progress_withPreviousInfo]: ei.hasAuthor,
                                        [N().progress_disabled]: !P.isAvailable || P.isDisliked,
                                    }),
                                    id: P.id,
                                    albumId: P.albumId,
                                    streamProgress: P.streamProgress,
                                    durationMs: P.durationMs || 0,
                                    playContextParams: R,
                                    withTimeLeftText: w,
                                }),
                        ],
                    }),
                });
            });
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
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        32138: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => s });
            var a = i(72288);
            let s = (e, t, i) => {
                let {
                    settings: { isMobile: s },
                } = (0, a.g)();
                return !!(s && e && (((null == t ? void 0 : t.endPositionSec) && t.endPositionSec > 0) || (null == t ? void 0 : t.hasEverFinished) || (i && i > 0)));
            };
        },
        32947: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => s, L: () => l });
            let a = (e, t) => e.getDate() === t.getDate() && e.getMonth() === t.getMonth() && e.getFullYear() === t.getFullYear();
            var s = (function (e) {
                return ((e.TODAY = 'today'), (e.YESTERDAY = 'yesterday'), (e.DATE = 'date'), (e.DATE_WITH_YEAR = 'date-with-year'), e);
            })({});
            let l = (e) => {
                let t = new Date();
                if (a(t, e)) return 'today';
                let i = new Date();
                return (i.setDate(i.getDate() - 1), a(i, e)) ? 'yesterday' : t.getFullYear() !== e.getFullYear() ? 'date-with-year' : 'date';
            };
        },
        36303: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => l });
            var a = i(50987),
                s = i(48987);
            let l = (e, t) => {
                let { formatMessage: i } = (0, a.A)(),
                    { hours: l, minutes: o, seconds: r } = (0, s.e)(e),
                    { hours: n, minutes: d, seconds: c } = (0, s.e)(t);
                return i(
                    { id: 'non-music.non-music-progress' },
                    { progress: Math.round((e / t) * 100), beginHours: l, beginMinutes: o, beginSeconds: r, endHours: n, endMinutes: d, endSeconds: c },
                );
            };
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => s });
            var a = i(67174);
            let s = (e) => (0, a.u)('/album/:albumId', { params: { albumId: e } });
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        45873: (e) => {
            e.exports = {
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
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = (e) => e.map((e) => e.name).join(', ');
        },
        48215: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => S });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                r = i(50987),
                n = i(58390),
                d = i(17392),
                c = i(29993),
                u = i(79070),
                m = i(17610),
                _ = i(29504),
                p = i(66264),
                h = i(58217),
                v = i(78940),
                x = i(72288),
                C = i(24548),
                k = i(85587),
                y = i(90224),
                A = i(91292),
                b = i(32947),
                g = i(62837),
                T = i(38514),
                N = i(69553),
                P = i(6667),
                f = i(85463),
                E = i(32138),
                I = i(65462),
                L = i.n(I),
                M = i(87724),
                D = i.n(M);
            let S = (0, l.PA)((e) => {
                var t, i, l, I, M, S, O;
                let {
                        track: j,
                        className: R,
                        withPodcastName: w,
                        withDate: B,
                        withSecondaryColor: F = !1,
                        withListeningProgress: Y = !1,
                        captionSize: z = 'm',
                        explicitSize: H = 'xs',
                        withExplicitMark: $,
                        titleContainerClassName: K,
                        textClassName: G,
                        playContextParams: U,
                        withTimeLeftText: W = !0,
                        ignoreDislikedStyles: q,
                        withCustomTooltip: X = !0,
                        withSavingQueryParams: V,
                        beforeTitle: Q,
                        afterTitle: Z,
                        titleLineClamp: J = 1,
                        podcastMetaClassName: ee,
                        progressClassName: et,
                        withAlbumTitleLink: ei,
                    } = e,
                    {
                        fullscreenPlayer: ea,
                        sonataState: es,
                        slam: el,
                        settings: { isMobile: eo },
                    } = (0, x.g)(),
                    { formatMessage: er, formatDate: en } = (0, r.A)(),
                    ed = (0, P.$)({ withCustomTooltip: X }),
                    ec = (0, n.useSearchParams)(),
                    eu = (0, v.Z)(null != (S = null == (t = j.mainAlbum) ? void 0 : t.url) ? S : ''),
                    em = !!(Y && U && j.shouldRememberPosition && j.streamProgress && j.durationMs),
                    e_ =
                        j.id === (null == (i = es.entityMeta) ? void 0 : i.id) &&
                        (null == (I = es.entityMeta) || null == (l = I.streamProgress) ? void 0 : l.endPositionSec),
                    ep = (0, E.d)(em, j.streamProgress, e_),
                    eh = ((e, t) => {
                        let {
                                isMobile: i,
                                isOfflineModeEnabled: a,
                                mainAlbum: s,
                                shouldHidePodcastInfo: l,
                                withPodcastName: o,
                                withDate: r,
                                withExplicitMark: n,
                                withAlbumTitleLink: d,
                                query: c,
                            } = t,
                            u = (0, N.q)(e, { isMobile: i, isOfflineModeEnabled: a, query: c }),
                            m = (null == n || n) && e.disclaimers ? (0, g.DQ)(e.disclaimers) : null,
                            _ = null != o && o && !l ? s : null,
                            p = _ && (null == d || d) ? (0, T.L)(_.id) : null,
                            h = (null == r || r) && !l ? e.pubDate : void 0,
                            v = e.pubDate ? new Date(e.pubDate) : new Date(),
                            x = (0, b.L)(v),
                            C = !!(h && [b.r.TODAY, b.r.YESTERDAY].includes(x));
                        return { ...u, explicitMark: m, album: _, albumLink: p, pubDate: h, dateType: x, isSoonDate: C };
                    })(j, {
                        isMobile: eo,
                        isOfflineModeEnabled: el.isOfflineModeEnabled,
                        mainAlbum: j.mainAlbum,
                        shouldHidePodcastInfo: ep,
                        withPodcastName: w,
                        withDate: B,
                        withExplicitMark: $,
                        withAlbumTitleLink: ei,
                        query: V ? Object.fromEntries(ec) : void 0,
                    }),
                    ev = ((e, t, i, a, s) => {
                        var l, o;
                        let { canEnableCustomTooltip: r, isMobile: n } = s,
                            d = t.shouldShowRemovedTitle ? i({ id: 'track-title.podcast-not-found' }) : t.title,
                            c = i({ id: 'entity-names.podcast-name' }, { podcastName: e.title }),
                            u = ''.concat(c, ' ').concat(null != (o = e.version) ? o : ''),
                            m = t.album ? i({ id: 'entity-names.podcast-name' }, { podcastName: t.album.title }) : void 0,
                            _ = null;
                        if (t.pubDate)
                            switch (t.dateType) {
                                case b.r.TODAY:
                                    _ = i({ id: 'interface-actions.date-today' });
                                    break;
                                case b.r.YESTERDAY:
                                    _ = i({ id: 'interface-actions.date-yesterday' });
                                    break;
                                case b.r.DATE_WITH_YEAR:
                                    _ = a(t.pubDate, { month: 'long', day: 'numeric', year: 'numeric' });
                                    break;
                                default:
                                    _ = a(t.pubDate, { month: 'long', day: 'numeric' });
                            }
                        return {
                            displayTitle: d,
                            ariaLabel: u,
                            titleAttribute: r || t.shouldShowRemovedTitle ? void 0 : d,
                            versionTitleAttribute: r ? void 0 : t.version,
                            isTooltipEnabled: r && !n,
                            albumAriaLabel: m,
                            albumTitleAttribute: r || null == (l = t.album) ? void 0 : l.title,
                            dateText: _,
                            withSecondaryInfo: !!(t.album || t.pubDate),
                        };
                    })(j, eh, er, en, { canEnableCustomTooltip: ed, isMobile: eo }),
                    ex = (0, h.l)({ entity: null != (O = j.mainAlbum) ? O : null, entityType: k.n.PODCAST, callback: eu }),
                    eC = (0, c.c)((e) => {
                        (ea.isOpened && ea.close(), ex(e));
                    }),
                    ek = (0, f.O)({ track: j, withSavingQueryParams: V, entityType: k.n.PODCAST }),
                    ey = (0, o.useCallback)(
                        (e) =>
                            (0, a.jsx)(m.m_, {
                                enabled: ev.isTooltipEnabled,
                                offsetOptions: 4,
                                placement: 'top',
                                text: ev.displayTitle,
                                hoverSettings: C.V,
                                children: (0, a.jsx)(_.HL, {
                                    className: L().title,
                                    type: 'entity',
                                    size: z,
                                    variant: 'span',
                                    title: ev.titleAttribute,
                                    ...e,
                                    children: ev.displayTitle,
                                }),
                            }),
                        [ev.isTooltipEnabled, ev.titleAttribute, z, ev.displayTitle],
                    ),
                    eA = null == (M = eh.link) ? void 0 : M.href,
                    eb = (0, o.useMemo)(
                        () =>
                            eh.shouldShowRemovedTitle
                                ? (0, a.jsx)(m.m_, {
                                      enabled: ev.isTooltipEnabled,
                                      offsetOptions: 4,
                                      placement: 'top',
                                      text: ev.displayTitle,
                                      hoverSettings: C.V,
                                      children: (0, a.jsx)('span', { children: ev.displayTitle }),
                                  })
                                : void 0 !== eA
                                  ? (0, a.jsx)(A.N, {
                                        onClick: ek,
                                        className: L().albumLink,
                                        href: eA,
                                        'aria-label': ev.ariaLabel,
                                        title: ev.titleAttribute,
                                        'data-test-id': d.Kq.track.TRACK_TITLE,
                                        children: ey(),
                                    })
                                  : ey({ 'data-test-id': d.Kq.track.TRACK_TITLE }),
                        [ev.isTooltipEnabled, eh.shouldShowRemovedTitle, eA, ev.displayTitle, ey, ev.titleAttribute, ek, ev.ariaLabel],
                    ),
                    eg = (0, u.L)(() => {
                        let e = eh.album;
                        if (!e) return;
                        let t = (0, a.jsx)(m.m_, {
                            enabled: ev.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: e.title,
                            hoverSettings: C.V,
                            children: (0, a.jsx)(_.HL, { variant: 'span', type: 'entity', size: z, className: L().albumTitle, children: e.title }),
                        });
                        return eh.albumLink
                            ? (0, a.jsx)(A.N, {
                                  'aria-label': ev.albumAriaLabel,
                                  className: L().link,
                                  href: eh.albumLink.href,
                                  title: ev.albumTitleAttribute,
                                  onClick: eC,
                                  'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE,
                                  children: t,
                              })
                            : (0, a.jsx)('span', { 'data-test-id': d.Kq.track.TRACK_PARENT_PODCAST_TITLE, children: t });
                    });
                return (0, a.jsx)('div', {
                    className: (0, s.$)(L().root, { [L().root_disabled]: !j.isAvailable, [L().root_disliked]: j.isDisliked && !q, [L().root_withSecondaryColor]: F }, R),
                    children: (0, a.jsxs)('div', {
                        className: (0, s.$)(L().metaContainer, D().podcastMetaContainer, ee),
                        children: [
                            em &&
                                U &&
                                j.streamProgress &&
                                (0, a.jsx)(p.B, {
                                    className: (0, s.$)(D().progress, et, {
                                        [D().progress_withPreviousInfo]: eh.album || eh.pubDate,
                                        [D().progress_disabled]: !j.isAvailable || j.isDisliked,
                                    }),
                                    id: j.id,
                                    albumId: j.albumId,
                                    streamProgress: j.streamProgress,
                                    durationMs: j.durationMs || 0,
                                    playContextParams: U,
                                    withTimeLeftText: W,
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(L().titleContainer, K, D().podcastTitleContainer),
                                children: [
                                    (0, a.jsxs)(_.HL, {
                                        className: (0, s.$)(L().text, G),
                                        type: 'entity',
                                        size: z,
                                        variant: 'div',
                                        lineClamp: J,
                                        children: [
                                            Q,
                                            eb,
                                            eh.version &&
                                                (0, a.jsxs)(_.HL, {
                                                    className: (0, s.$)(L().text, L().version),
                                                    type: 'entity',
                                                    size: z,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: ev.versionTitleAttribute,
                                                    'data-test-id': d.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', eh.version],
                                                }),
                                        ],
                                    }),
                                    eh.explicitMark &&
                                        (0, a.jsx)(y.N, {
                                            containerClassName: L().explicitMarkContainer,
                                            getDescriptionTexts: j.getDescriptionTexts,
                                            variant: eh.explicitMark,
                                            className: L().explicitMark,
                                            size: H,
                                            trackId: j.id,
                                        }),
                                    Z,
                                ],
                            }),
                            ev.withSecondaryInfo &&
                                (0, a.jsxs)(_.HL, {
                                    type: 'entity',
                                    size: z,
                                    variant: 'div',
                                    lineClamp: 1,
                                    className: (0, s.$)(L().text, D().podcastName, G),
                                    children: [
                                        eg,
                                        null !== ev.dateText &&
                                            (0, a.jsx)(_.HL, {
                                                variant: 'span',
                                                type: 'entity',
                                                size: z,
                                                className: (0, s.$)({
                                                    [D().dateWithName]: !!eh.album,
                                                    [D().soonDate]: eh.isSoonDate,
                                                    [D().dateDisabled]: !j.isAvailable,
                                                    [D().dateDisliked]: j.isDisliked && !q,
                                                }),
                                                children: ev.dateText,
                                            }),
                                    ],
                                }),
                        ],
                    }),
                });
            });
        },
        52203: (e) => {
            e.exports = {
                playButtonCell: 'TrackNonMusic_playButtonCell__HaJrc',
                controlsBarCell: 'TrackNonMusic_controlsBarCell__zWt44',
                dots: 'TrackNonMusic_dots__Wom40',
                trackWithDots: 'TrackNonMusic_trackWithDots__v2VbZ',
                important: 'TrackNonMusic_important__u29Uj',
            };
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => g });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                r = i(45149),
                n = i(4638),
                d = i(29993),
                c = i(52073),
                u = i(5407),
                m = i(9618),
                _ = i(4795),
                p = i(55693),
                h = i(7123),
                v = i(72288),
                x = i(8990),
                C = i(50987),
                k = i(47580),
                y = i(95993),
                A = i(27157),
                b = i.n(A);
            let g = (0, l.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: l,
                        meta: A,
                        beforeBlock: g,
                        controls: T,
                        playButtonCellRender: N,
                        withLightning: P,
                        isPlaying: f,
                        isCurrent: E,
                        togglePlay: I,
                        restartPlay: L,
                        onPlayClick: M,
                        playButtonIconSize: D,
                        skipFreemiumCloseListeningPaywall: S = !1,
                        ...O
                    } = e,
                    { shouldShowBuySubscriptionModal: j, showBuySubscriptionModal: R } = (0, m.q)(),
                    {
                        track: w,
                        fullscreenPlayer: B,
                        settings: { isMobile: F },
                        album: Y,
                        albumCPA: { isPlusCPAPlayerBarEnabled: z },
                        paywall: { modal: H },
                    } = (0, v.g)(),
                    $ = (0, r.D)(),
                    K = (0, n.g)(),
                    G = (0, u.P)(),
                    U = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: a } = (0, C.A)();
                        return ((e, t, i) => {
                            var a;
                            let { withLightning: s } = t,
                                l = (0, k.j)(null != (a = e.artists) ? a : []);
                            return e.isAvailable
                                ? [l, e.title, e.version, s && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(l, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i }, a);
                    })({ withLightning: P, track: l }),
                    W = ((e) => {
                        let { sonataState: t } = (0, v.g)(),
                            i = t.status === h.MT.LOADING_MEDIA_SOURCE || t.status === h.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let a = t.entityMeta.entityId;
                            return i && a === e;
                        }
                        return i;
                    })(l.entityId),
                    q = z(Y.id, null == (t = Y.meta) ? void 0 : t.isNonMusic),
                    X = l.isAvailable && j && !q,
                    V = (0, _.N)(),
                    Q = l.isAvailable && V && !q && !S,
                    Z = (0, y.w)({ track: l, callback: I }),
                    J = (0, d.c)(() => {
                        w.open({ trackId: l.id, albumId: l.albumId });
                    }),
                    ee = (0, y.w)({ track: l, callback: J }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ei, ea] = (0, o.useState)(!1),
                    es = (0, d.c)(() => {
                        if (!G()) {
                            if (X) return void R();
                            if (Q) return void H.open();
                            (ei || f || (ea(!0), null == et || et()), Z(), f || K(), null == M || M(!f));
                        }
                    }),
                    el = (0, d.c)(() => {
                        if (f) return void L();
                        es();
                    }),
                    eo = (0, d.c)((e) => {
                        if (!l.isAvailable && !l.hasModalAccess) {
                            (j && l.isAvailableOnlyForPlus && R(), V && l.isAvailableOnlyForPlus && H.open());
                            return;
                        }
                        if (X) return void R();
                        let t = !F && (2 === e.detail || (1 === e.detail && l.hasTrackLink && !B.isOpened));
                        return Q && !t
                            ? void H.open()
                            : ((0, c.P)(e, b().ripple), F)
                              ? void es()
                              : 2 === e.detail
                                ? void el()
                                : void (1 === e.detail && l.hasTrackLink && !B.isOpened && (ee(), Q && H.open()));
                    }),
                    er = null == N ? void 0 : N({ onPlayButtonClick: es, isPlaying: f, isCurrent: E, isLoading: W, playButtonIconSize: D });
                return (0, a.jsxs)(x.C, {
                    ref: $,
                    'aria-label': U,
                    // for PulseSync WebHost: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': l.id,
                    // for PulseSync WebHost: END publish the track ID on the native track DOM element for addons
                    onClick: eo,
                    className: (0, s.$)(b().root, { [b().root_disabled]: !l.isAvailable, [b().root_current]: E && F }, i),
                    ...O,
                    children: [g, er, A, T],
                });
            });
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => o });
            var a = i(88800);
            i(30282);
            var s = i(11006),
                l = i.n(s);
            let o = (e) => {
                let { children: t } = e;
                return (0, a.jsx)('footer', { className: l().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => s });
            var a = i(97956);
            let s = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: s, userRegion: l } = e;
                return 'ru' === l && t(a.z.WebNextFooterDisclaimer, 'on') ? i() : s();
            };
        },
        65912: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => a });
            var a = (function (e) {
                return ((e.ALBUM = 'album'), (e.PLAYLIST = 'playlist'), e);
            })({});
        },
        66264: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => y });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                r = i(74648),
                n = i(17392),
                d = i(68254),
                c = i(52300),
                u = i(29504),
                m = i(7123),
                _ = i(39079),
                p = i(9630),
                h = i(72288),
                v = i(36303),
                x = i(91106),
                C = i(92152),
                k = i.n(C);
            let y = (0, l.PA)((e) => {
                var t, i, l, C, y, A, b, g, T;
                let { className: N, id: P, albumId: f, streamProgress: E, durationMs: I, playContextParams: L, withTimeLeftText: M = !0, isFinishedLabelHidden: D } = e,
                    S = (0, p.e)(),
                    { sonataState: O, album: j } = (0, h.g)(),
                    R = Math.floor(I / 1e3),
                    [w, B] = (0, o.useState)(!1),
                    F = (0, x.$)(),
                    { isPlaying: Y, isCurrent: z } = (0, _.D)({ playContextParams: L, entityId: f ? ''.concat(P, ':').concat(f) : P });
                ((0, o.useEffect)(() => {
                    if (!z) return void B(!1);
                    let e =
                        null == S
                            ? void 0
                            : S.state.playerState.status.onChange(() => {
                                  (null == S ? void 0 : S.state.playerState.status.value) === m.MT.BUFFERING && B(!0);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [S, E, z, Y]),
                    (0, o.useEffect)(() => {
                        var e;
                        (null == j || null == (e = j.meta) ? void 0 : e.listeningFinished)
                            ? (E.updateEndPositionSec(0), E.updateEverFinished(!0))
                            : (null == j ? void 0 : j.allTracksUnfinished) && E.updateEverFinished(!1);
                    }, [E, null == j ? void 0 : j.allTracksUnfinished, null == j || null == (t = j.meta) ? void 0 : t.listeningFinished]),
                    (0, o.useEffect)(() => {
                        var e, t;
                        (z &&
                            (null == O || null == (e = O.entityMeta) ? void 0 : e.streamProgress) &&
                            E &&
                            O.entityMeta.streamProgress.hasEverFinished !== E.hasEverFinished &&
                            E.updateEverFinished(!!O.entityMeta.streamProgress.hasEverFinished),
                            R - ((null == E ? void 0 : E.endPositionSec) || 0) < 1 &&
                                ((null == O || null == (t = O.entityMeta) ? void 0 : t.streamProgress) &&
                                    z &&
                                    (O.entityMeta.streamProgress.updateEverFinished(!0), O.entityMeta.streamProgress.updateEndPositionSec(0)),
                                null == E || E.updateEverFinished(!0)));
                    }, [
                        z,
                        null == O || null == (i = O.entityMeta) ? void 0 : i.streamProgress,
                        null == O || null == (C = O.entityMeta) || null == (l = C.streamProgress) ? void 0 : l.hasEverFinished,
                        E,
                        E.hasEverFinished,
                        E.endPositionSec,
                        R,
                    ]),
                    (0, o.useEffect)(() => {
                        if (!z) return;
                        let e =
                            null == S
                                ? void 0
                                : S.state.playerState.progress.onChange(() => {
                                      var e;
                                      let t = S.state.playerState.progress.value,
                                          i = null == O || null == (e = O.entityMeta) ? void 0 : e.streamProgress;
                                      (0 !== t.position && w && E.updateEndPositionSec(t.position),
                                          z &&
                                              parseInt(''.concat(null == i ? void 0 : i.endPositionSec), 10) !== parseInt(''.concat(t.position), 10) &&
                                              (null == i || i.updateEndPositionSec(t.position)));
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [S, E, z, Y, w, P, null == O ? void 0 : O.entityMeta]));
                let H = (z && (null == O || null == (A = O.entityMeta) || null == (y = A.streamProgress) ? void 0 : y.endPositionSec)) || E.endPositionSec,
                    $ = (0, v.m)(null != H ? H : 0, R),
                    K = (0, o.useMemo)(() => {
                        var e, t, i;
                        if (
                            ((z && (null == O || null == (t = O.entityMeta) || null == (e = t.streamProgress) ? void 0 : e.hasEverFinished)) ||
                                (null == E ? void 0 : E.hasEverFinished) ||
                                (null == j || null == (i = j.meta) ? void 0 : i.listeningFinished)) &&
                            !D
                        )
                            return (0, a.jsxs)(a.Fragment, {
                                children: [
                                    (0, a.jsx)(u.HL, {
                                        lineClamp: 1,
                                        variant: 'div',
                                        className: (0, s.$)(k().text, { [k().text_withoutTimeLeft]: !M }),
                                        'data-test-id': n.OA.track.LISTENING_PROGRESS_FINISHED_TEXT,
                                        children: (0, a.jsx)(r.A, { id: 'time.finished' }),
                                    }),
                                    (0, a.jsx)(c.I, {
                                        size: 'xxs',
                                        variant: 'check',
                                        className: k().checkIcon,
                                        'data-test-id': n.OA.track.LISTENING_PROGRESS_FINISHED_ICON,
                                    }),
                                ],
                            });
                        if (!H || 0 === H) return;
                        let l = R - H,
                            o = F(l);
                        return (0, a.jsxs)(a.Fragment, {
                            children: [
                                (0, a.jsx)(u.HL, {
                                    lineClamp: 1,
                                    variant: 'div',
                                    className: (0, s.$)(k().text, { [k().text_withoutTimeLeft]: !M }),
                                    'data-test-id': n.OA.track.LISTENING_PROGRESS_TIMINGS_TEXT,
                                    children: o,
                                }),
                                l > 1 || D
                                    ? (0, a.jsx)(d.q, {
                                          'aria-valuetext': $,
                                          'aria-busy': z && Y,
                                          value: H,
                                          max: R,
                                          'data-test-id': n.OA.track.LISTENING_PROGRESS_TIMINGS_PROGRESS,
                                      })
                                    : (0, a.jsx)(c.I, {
                                          size: 'xxs',
                                          variant: 'check',
                                          className: k().checkIcon,
                                          'data-test-id': n.OA.track.LISTENING_PROGRESS_TIMINGS_ICON,
                                      }),
                            ],
                        });
                    }, [
                        R,
                        null == E ? void 0 : E.hasEverFinished,
                        M,
                        F,
                        z,
                        Y,
                        null == O || null == (g = O.entityMeta) || null == (b = g.streamProgress) ? void 0 : b.hasEverFinished,
                        null == j || null == (T = j.meta) ? void 0 : T.listeningFinished,
                        D,
                        H,
                        $,
                    ]);
                return (0, a.jsx)('div', { className: (0, s.$)(k().root, N), 'data-test-id': n.OA.track.LISTENING_PROGRESS, children: K });
            });
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => O });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(53548),
                r = i(50987),
                n = i(7356),
                d = i(17392),
                c = i(29993),
                u = i(52300),
                m = i(17610),
                _ = i(29504),
                p = i(42174),
                h = i(96817);
            let v = (e) => {
                let { className: t, variant: i = 'text', onClick: s, iconClassName: l, iconSize: n, size: c = 's', ariaLabel: m } = e,
                    { formatMessage: _ } = (0, r.A)(),
                    p = null != m ? m : _({ id: 'play-queue.delete-from-queue' }),
                    v = (0, o.useCallback)(
                        (e) => {
                            (null == s || s(), e.stopPropagation());
                        },
                        [s],
                    );
                return (0, a.jsx)(h.$, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: c,
                    radius: 'round',
                    'aria-label': p,
                    onClick: v,
                    icon: (0, a.jsx)(u.I, { size: n, className: l, variant: 'bucket' }),
                    'data-test-id': d.OA.track.REMOVE_BUTTON,
                });
            };
            var x = i(5407),
                C = i(57934),
                k = i(55693),
                y = i(72288),
                A = i(49738),
                b = i(56446),
                g = i(64546),
                T = i(29831),
                N = i(30123),
                P = i(54965),
                f = i(1829),
                E = i(82092),
                I = i.n(E),
                L = i(79262),
                M = i(41867),
                D = i.n(M);
            let S = (0, l.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, r.A)();
                    return t.isDownloaded
                        ? (0, a.jsx)(u.I, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': d.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, a.jsx)(L.A, { value: t.downloadingProgress, size: 16, className: D().downloadingProgress, progressBarClassName: D().progress })
                          : null;
                }),
                O = (0, l.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: l,
                            withLightning: h,
                            ignoreDislikedStyles: E,
                            onLikeClick: L,
                            utmLink: M,
                            withSecondaryColor: D,
                            handleRemove: O,
                            withTrailer: j = !0,
                            likeIconSize: R = 'xxs',
                            removeButtonAriaLabel: w,
                            hideControls: B,
                        } = e,
                        { user: F, trailer: Y } = (0, y.g)(),
                        { formatMessage: z } = (0, r.A)(),
                        { sendLikeSearchFeedback: H } = (0, k.z)(),
                        [$, K] = (0, o.useState)(!1),
                        [G, U] = (0, o.useState)(!1),
                        W = (0, x.P)(),
                        q = (0, p.K)(l),
                        {
                            duration: X,
                            lightning: V,
                            ugc: Q,
                        } = ((e, t, i) => {
                            var a;
                            let { withLightning: s, isUGC: l } = t,
                                o = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / N.k7);
                                              return (0, P.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== o ? { text: o, ariaLabel: (0, T.j)(Math.round((null != (a = e.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: s ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: l ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(l, { withLightning: h, isUGC: l.isUGC }, z),
                        Z = (0, C.F)(),
                        J = F.hasPlus,
                        ee = !l.isRemoved && l.isAvailable && !B,
                        et = (0, c.c)(async () => {
                            ($ || l.isLiked || (K(!0), null == H || H()), await q(), null == L || L(l.isLiked));
                        }),
                        ei = (0, c.c)((e) => {
                            e.stopPropagation();
                        }),
                        ea = (0, c.c)((e) => {
                            if ((e.stopPropagation(), W())) return void e.preventDefault();
                            (Y.openTrackTrailer(l.id), Z(n.DomainObjectType.Track, l.id));
                        }),
                        es = (0, o.useMemo)(() => {
                            if (ee)
                                return (0, a.jsx)('div', {
                                    onClick: ei,
                                    children: (0, a.jsx)(f._, {
                                        track: l,
                                        open: G,
                                        onOpenChange: U,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.I, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: M,
                                        className: (0, s.$)(I().contextMenu, { [I().contextMenu_visible]: G }),
                                        handleRemove: O,
                                        withTrailer: j,
                                        'data-test-id': d.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [ei, O, G, ee, j, l, M]);
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(I().root, I().controls, i, {
                            [I().controls_dislikedControls]: l.isDisliked,
                            [I().controls_dislikedColors]: l.isDisliked && !E,
                            [I().controls_disabled]: !l.isAvailable,
                            [I().root_withSecondaryColor]: D,
                        }),
                        children: [
                            V && (0, a.jsx)(u.I, { 'aria-label': V.label, size: 'xxs', className: I().lightning, variant: 'lightning' }),
                            Q &&
                                (0, a.jsxs)(m.m_, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.I, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: I().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': d.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(m.ZI, { children: Q.label }),
                                    ],
                                }),
                            J && (0, a.jsx)('div', { className: (0, s.$)(I().item, I().downloadIcon), children: (0, a.jsx)(S, { track: l }) }),
                            O && !B && (0, a.jsx)(v, { size: 'xs', iconSize: 'xxs', className: (0, s.$)(I().item, I().removeButton), onClick: O, ariaLabel: w }),
                            ee &&
                                (0, a.jsx)(g.WithOffline, {
                                    fallback: (0, a.jsx)(A.c, {
                                        size: 'xs',
                                        iconSize: R,
                                        className: (0, s.$)(I().item, I().likeIcon),
                                        isLiked: l.isLiked,
                                        onClick: et,
                                        disabled: !F.isAuthorized,
                                    }),
                                }),
                            (null == (t = l.trailer) ? void 0 : t.isAvailable) &&
                                l.isAvailable &&
                                (0, a.jsx)(g.WithOffline, {
                                    fallback: (0, a.jsx)(b.k, {
                                        className: (0, s.$)(I().item, I().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: ea,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, s.$)(I().item, I().contextMenuWrapper),
                                children: [
                                    null !== X &&
                                        (0, a.jsx)(_.HL, {
                                            variant: 'span',
                                            className: (0, s.$)(I().duration, { [I().duration_hidden]: G && ee }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': X.ariaLabel,
                                            role: 'text',
                                            'data-test-id': d.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: X.text }),
                                        }),
                                    es,
                                ],
                            }),
                        ],
                    });
                });
        },
        76843: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => T });
            var a = i(88800),
                s = i(84961),
                l = i(54667);
            let o = (e, t) => {
                let { isAlbum: i, isMobile: a } = t,
                    s = e.type === l.S.AUDIOBOOK || e.type === l.S.FAIRY_TALE,
                    o = s && i,
                    r = void 0 === a ? void 0 : !a;
                return { isAudiobook: s, withPosition: o, withAuthor: s && !i, isCoverAvailable: !o && e.isAvailable, withArtistLink: r, withAlbumTitleLink: r };
            };
            var r = i(65724),
                n = i(53548),
                d = i(17392),
                c = i(39079),
                u = i(72288),
                m = i(39267),
                _ = i(13619),
                p = i(73805),
                h = i(16208),
                v = i(99479),
                x = i(56712),
                C = i(52203),
                k = i.n(C),
                y = i(65912);
            let A = (0, s.PA)((e) => {
                let {
                        track: t,
                        playContextParams: i,
                        className: s,
                        withDNDBlock: l,
                        isDragging: C,
                        draggingClassName: A,
                        withTimeLeftText: b,
                        ignoreDislikedStyles: g,
                        viewType: T = y.D.PLAYLIST,
                        position: N,
                        beforeTitle: P,
                        handleRemove: f,
                        removeButtonAriaLabel: E,
                    } = e,
                    I = (0, c.D)({ playContextParams: i, entityId: t.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, u.g)(),
                    M = o(t, { isAlbum: T === y.D.ALBUM, isMobile: L }),
                    D = (0, n.useCallback)(
                        (e) =>
                            M.withPosition
                                ? (0, a.jsx)(v.G, { track: t, position: N, className: k().playButtonCell, ...e })
                                : (0, a.jsx)(m.q, {
                                      isAvailable: M.isCoverAvailable,
                                      isDisliked: t.isDisliked,
                                      coverUri: t.coverUri,
                                      title: t.title,
                                      className: k().playButtonCell,
                                      ignoreDislikedStyles: g,
                                      radius: 'xs',
                                      ...e,
                                  }),
                        [g, N, M.withPosition, M.isCoverAvailable, t],
                    );
                return (0, a.jsx)(x.C, {
                    className: (0, r.$)(s, { [k().trackWithDots]: l, [k().important]: l }),
                    track: t,
                    meta: (0, a.jsx)(h.Z, {
                        beforeTitle: P,
                        withAuthor: M.withAuthor,
                        explicitSize: 'xxxs',
                        track: t,
                        playContextParams: i,
                        withListeningProgress: !0,
                        withTimeLeftText: b,
                        ignoreDislikedStyles: g,
                        withSavingQueryParams: !0,
                        withArtistLink: M.withArtistLink,
                    }),
                    playButtonCellRender: D,
                    controls: (0, a.jsx)(p.Q, {
                        track: t,
                        className: k().controlsBarCell,
                        ignoreDislikedStyles: g,
                        utmLink: i.contextData.utmLink,
                        handleRemove: f,
                        removeButtonAriaLabel: E,
                    }),
                    beforeBlock: l ? (0, a.jsx)(_.O, { className: (0, r.$)(k().dots, A), isDragging: C }) : void 0,
                    ...I,
                    'data-test-id': d.Kq.track.TRACK_AUDIOBOOK,
                });
            });
            var b = i(48215);
            let g = (0, s.PA)((e) => {
                    let {
                            track: t,
                            playContextParams: i,
                            withPodcastName: s,
                            className: l,
                            withDNDBlock: h,
                            isDragging: v,
                            draggingClassName: C,
                            handleRemove: y,
                            withTimeLeftText: A,
                            ignoreDislikedStyles: g,
                            beforeTitle: T,
                            removeButtonAriaLabel: N,
                        } = e,
                        P = (0, c.D)({ playContextParams: i, entityId: t.entityId }),
                        {
                            settings: { isMobile: f },
                        } = (0, u.g)(),
                        E = o(t, { isAlbum: !1, isMobile: f }),
                        I = (0, n.useCallback)(
                            (e) =>
                                (0, a.jsx)(m.q, {
                                    isAvailable: E.isCoverAvailable,
                                    isDisliked: t.isDisliked,
                                    coverUri: t.coverUri,
                                    title: t.title,
                                    className: k().playButtonCell,
                                    ignoreDislikedStyles: g,
                                    radius: 'xs',
                                    ...e,
                                }),
                            [g, E.isCoverAvailable, t.coverUri, t.isDisliked, t.title],
                        );
                    return (0, a.jsx)(x.C, {
                        className: (0, r.$)(l, { [k().trackWithDots]: h, [k().important]: h }),
                        track: t,
                        meta: (0, a.jsx)(b.w, {
                            beforeTitle: T,
                            track: t,
                            playContextParams: i,
                            withPodcastName: s,
                            withListeningProgress: !0,
                            withTimeLeftText: A,
                            ignoreDislikedStyles: g,
                            explicitSize: 'xxxs',
                            withAlbumTitleLink: E.withAlbumTitleLink,
                        }),
                        playButtonCellRender: I,
                        controls: (0, a.jsx)(p.Q, {
                            handleRemove: y,
                            track: t,
                            className: k().controlsBarCell,
                            ignoreDislikedStyles: g,
                            utmLink: i.contextData.utmLink,
                            removeButtonAriaLabel: N,
                        }),
                        beforeBlock: h ? (0, a.jsx)(_.O, { className: (0, r.$)(k().dots, C), isDragging: v }) : void 0,
                        ...P,
                        'data-test-id': d.Kq.track.TRACK_PODCAST,
                    });
                }),
                T = (0, s.PA)((e) => (o(e.track, { isAlbum: e.viewType === y.D.ALBUM }).isAudiobook ? (0, a.jsx)(A, { ...e }) : (0, a.jsx)(g, { ...e })));
        },
        81132: (e) => {
            e.exports = {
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
        86790: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => N });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(50987),
                r = i(30282),
                n = i(94144),
                d = (function (e) {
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
            let c = (e, t, i) => {
                    switch (e) {
                        case d.YANDEX:
                            if ('ru' === t) return 'https://ya.ru';
                            return;
                        case d.YANDEX_PROJECTS:
                            return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                        case d.COPYRIGHT_HOLDER:
                            return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                        case d.AGREEMENT:
                            return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                        case d.RECOMMENDATION_RULES:
                            return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                        case d.HELP:
                            return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                        case d.PRIVACY_POLICY:
                            return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    }
                },
                u = (e) => {
                    let { formatMessage: t, language: i, tld: a, year: s } = e;
                    return {
                        year: s,
                        yandexMusic: { id: d.YANDEX, title: t({ id: 'footer.yandex-music' }), url: c(d.YANDEX, a, i) },
                        yandexProjects: { id: d.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: c(d.YANDEX_PROJECTS, a, i) },
                    };
                };
            var m = i(62293),
                _ = i(99839);
            let p = (e) => e(new Date(), (0, _.m)());
            var h = i(51611),
                v = i(72288),
                x = i(11006),
                C = i.n(x),
                k = i(17392),
                y = i(29504),
                A = i(91292);
            let b = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, s.$)(C().copyrights, t),
                        'data-test-id': k.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, a.jsxs)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: C().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, a.jsx)(A.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, s.$)(C().copyrightLink, C().yandexMusicLink),
                                        'data-test-id': k.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, a.jsx)(y.HL, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, a.jsx)(A.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: C().copyrightLink,
                                'data-test-id': k.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                g = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, a.jsxs)('div', {
                        className: C().links,
                        children: [
                            (0, a.jsx)('ol', {
                                className: C().list,
                                'data-test-id': k.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: s } = e;
                                    return (0, a.jsx)(
                                        'li',
                                        {
                                            className: C().item,
                                            children: (0, a.jsx)(A.N, { target: '_blank', href: s, className: C().link, 'data-test-id': k.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, a.jsx)(y.HL, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: C().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': k.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: i } = e;
                    return (0, a.jsxs)('footer', {
                        className: (0, s.$)(C().root, C().important, t),
                        'data-test-id': k.S7.FOOTER,
                        children: [(0, a.jsx)(g, { links: i.links, disclaimer: i.disclaimer }), (0, a.jsx)(b, { data: i.copyrights })],
                    });
                };
            (0, l.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, v.g)(),
                    { formatDate: s, formatMessage: l } = (0, o.A)(),
                    { language: r } = (0, h.h)(),
                    n = u({ formatMessage: l, language: r, tld: i.tld, year: p(s) });
                return (0, a.jsx)(b, { className: t, data: n });
            });
            let N = (0, l.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: l, location: _, user: x } = (0, v.g)(),
                    { formatDate: k, formatMessage: y } = (0, o.A)(),
                    { isEnabled: A } = null != (t = (0, n.P)()) ? t : {},
                    { language: b } = (0, h.h)(),
                    g = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: a, language: s, tld: l, userRegion: o, year: r } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: a, language: s, userRegion: l } = e,
                                    o = { id: d.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: c(d.COPYRIGHT_HOLDER, a, s) },
                                    r = { id: d.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: c(d.PRIVACY_POLICY, a, s) },
                                    n = { id: d.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: c(d.AGREEMENT, a, s) },
                                    u = { id: d.RECOMMENDATION_RULES, title: t({ id: 'footer.links-recommendation-rules' }), url: c(d.RECOMMENDATION_RULES, a, s) },
                                    m = { id: d.HELP, title: t({ id: 'footer.links-help' }), url: c(d.HELP, a, s) },
                                    _ = [o, n, u];
                                return (i && 'ru' === l && _.push(r), _.push(m), _);
                            })({ formatMessage: i, isWebApplication: a, language: s, tld: l, userRegion: o }),
                            disclaimer: (0, m.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: o,
                            }),
                            copyrights: u({ formatMessage: i, language: s, tld: l, year: r }),
                        };
                    })({
                        checkExperiment: (e, t) => l.checkExperiment(e, t),
                        formatMessage: y,
                        isWebApplication: r.$3,
                        tld: _.tld,
                        language: b,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: p(k),
                    });
                return (0, a.jsx)(T, { className: (0, s.$)({ [C().root_withOffsetForDeeplink]: A }, i), data: g });
            });
        },
        87724: (e) => {
            e.exports = {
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
        91106: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => l });
            var a = i(53548),
                s = i(50987);
            let l = () => {
                let { formatMessage: e } = (0, s.A)();
                return (0, a.useCallback)(
                    function (t) {
                        let i = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                            a = Math.floor(t / 60),
                            s = function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = e({ id: 'time.minutes-left' }, { minutes: t });
                                return i ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(a) : a;
                            };
                        if (t < 1) return e({ id: 'time.finished' });
                        if (t < 60)
                            return (function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                    a = e({ id: 'time.seconds-left' }, { seconds: t });
                                return i ? ''.concat(e({ id: 'time.left' }, { time: t }), ' ').concat(a) : a;
                            })(Math.floor(t), i);
                        if (a < 60) return s(a, i);
                        let l = Math.floor(a / 60),
                            o = a % 60,
                            r = (function (t) {
                                let i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return i ? e({ id: 'time.hours-left' }, { hours: t }) : e({ id: 'time.hours' }, { hours: t });
                            })(l, i);
                        return o > 0 ? ''.concat(r, ' ').concat(s(o)) : r;
                    },
                    [e],
                );
            };
        },
        92152: (e) => {
            e.exports = {
                root: 'ListeningProgress_root__Rvlcn',
                text_withoutTimeLeft: 'ListeningProgress_text_withoutTimeLeft__eAmOF',
                checkIcon: 'ListeningProgress_checkIcon___yh49',
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => h });
            var a = i(88800),
                s = i(98644),
                l = i(65724),
                o = i(53548),
                r = i(50987),
                n = i(19994),
                d = i(13797),
                c = i.n(d);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: s } = (0, r.A)(),
                    d = (0, o.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                return (0, a.jsxs)('div', {
                    'aria-label': d,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, l.$)(c().root, i),
                    children: [
                        (0, a.jsxs)('div', {
                            className: c().infoContainer,
                            children: [
                                (0, a.jsx)('div', { className: c().coverContainer, children: (0, a.jsx)(n.W, { isActive: t, className: c().cover, radius: 'round' }) }),
                                (0, a.jsx)('div', { className: c().textContainer, children: (0, a.jsx)(n.W, { isActive: t, className: c().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, a.jsx)(n.W, { isActive: t, className: c().action, radius: 'l' }),
                    ],
                });
            };
            var m = i(26835),
                _ = i.n(m);
            let p = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: s } = (0, r.A)(),
                        d = (0, o.useMemo)(() => s({ id: 'loading-messages.entity-is-loading' }, { entityName: s({ id: 'entity-names.track' }) }), [s]);
                    return (0, a.jsxs)('div', {
                        'aria-label': d,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, l.$)(_().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, a.jsx)(n.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, a.jsx)('div', { className: _().textContainer, children: (0, a.jsx)(n.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, a.jsx)(n.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                h = (e) => {
                    let { isActive: t, variant: i, className: l } = e;
                    switch (i) {
                        case s.X.PLAYLIST:
                            return (0, a.jsx)(p, { isActive: t, className: l });
                        case s.X.ALBUM:
                            return (0, a.jsx)(u, { isActive: t, className: l });
                    }
                };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => s, P: () => l });
            var a = i(53548);
            let s = (0, a.createContext)(null),
                l = () => (0, a.useContext)(s);
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => n });
            var a = i(53548),
                s = i(29993),
                l = i(58217),
                o = i(72288),
                r = i(85587);
            let n = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: n, trackModal: d } = e,
                    {
                        disclaimerModalState: c,
                        modals: { disclaimerModal: u },
                    } = (0, o.g)(),
                    m = (0, l.l)({ entity: d && !d.isOpened ? null : t, entityType: r.n.TRACK, callback: i, onReject: n, preventDefaultWhenSafe: !1 }),
                    _ = (0, s.c)(() => (null == d ? void 0 : d.onClose())),
                    p = u.isOpened && c.type === r.Z.REJECT && c.entityType === r.n.TRACK && c.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && (null == t ? void 0 : t.isLegalRejected) && p && _();
                    }, [null == d ? void 0 : d.isOpened, null == t ? void 0 : t.isLegalRejected, p, _]),
                    (0, a.useEffect)(() => {
                        (null == d ? void 0 : d.isOpened) && m();
                    }, [m, null == d ? void 0 : d.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    m
                );
            };
        },
        99479: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => p });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                o = i(17392),
                r = i(21416),
                n = i(29504),
                d = i(72288),
                c = i(16704),
                u = i(34945),
                m = i(45873),
                _ = i.n(m);
            let p = (0, l.PA)((e) => {
                let { className: t, track: i, position: l, onPlayButtonClick: m, isPlaying: p, isCurrent: h, withDislikeStyles: v = !0, isLoading: x } = e,
                    {
                        settings: { isMobile: C },
                    } = (0, d.g)();
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(t, _().root, {
                        [_().root_disabled]: !i.isAvailable && !i.hasModalAccess,
                        [_().root_playing]: p,
                        [_().root_disliked]: i.isDisliked && v,
                        [_().root_current]: h,
                    }),
                    children: [
                        (i.isAvailable || i.hasModalAccess) &&
                            (0, a.jsxs)(a.Fragment, {
                                children: [
                                    !x && (0, a.jsx)(u.P, { stopAnimation: !p, className: _().playingAnimation }),
                                    x && C && (0, a.jsx)(r.y, { size: 'xs', className: _().spinner }),
                                    !C &&
                                        (0, a.jsx)(c.D, {
                                            variant: 'filled',
                                            className: _().playButton,
                                            iconClassName: _().playButtonIcon,
                                            isPlaying: p,
                                            onClick: m,
                                            iconSize: 'xs',
                                        }),
                                ],
                            }),
                        l &&
                            (0, a.jsx)(n.HL, {
                                variant: 'div',
                                className: _().position,
                                weight: 'normal',
                                type: 'entity',
                                size: 'm',
                                'data-test-id': o.Kq.track.TRACK_POSITION,
                                children: l,
                            }),
                    ],
                });
            });
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => a });
            let a = () => ({ year: 'numeric' });
        },
    },
]);

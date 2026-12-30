(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6542],
    {
        953: (t) => {
            t.exports = {
                root: 'ArtistRecommendationCard_root__Wc3mw',
                cardLink: 'ArtistRecommendationCard_cardLink__21zGd',
                playButton: 'ArtistRecommendationCard_playButton__e5HmA',
                root_active: 'ArtistRecommendationCard_root_active__tQIo2',
            };
        },
        2350: (t) => {
            t.exports = {
                root: 'CarouselBlock_root__aeOla',
                controls: 'CarouselBlock_controls__vsHCR',
                shimmerTitle: 'CarouselBlock_shimmerTitle__ZXIRx',
                item: 'CarouselBlock_item__DatZ2',
                important: 'CarouselBlock_important__AARmP',
            };
        },
        4465: (t, e, i) => {
            'use strict';
            i.d(e, { i: () => Z });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                o = i(33580),
                l = i(80822),
                c = i(94394),
                d = i(17392),
                u = i(58205),
                m = i(72288),
                _ = i(97956),
                x = i(18486),
                v = i(31764),
                p = i(74804),
                h = i(18755),
                A = i(88793),
                C = i(65840),
                k = i(90109),
                f = i(98154),
                j = i(32703),
                b = i(33724),
                T = i(50987),
                y = i(84807),
                R = i(87819),
                g = i(91292),
                N = i(16704),
                P = i(4550),
                L = i(13988),
                S = i(76636),
                I = i(66084),
                O = i(81877),
                w = i(17828),
                B = i.n(w);
            let E = (0, s.PA)((t) => {
                let { promo: e } = t;
                return (0, a.jsx)('div', {
                    className: B().root,
                    children: (0, a.jsx)('div', {
                        className: B().coverContainer,
                        children: (0, a.jsx)(O.B, {
                            className: (0, r.$)(B().cover, { [B().cover_withTopPosition]: e.coverContentMode === I.y.TOP }),
                            src: e.album.coverUri,
                            isAvailable: !e.album.isCoverRestrictedByContentSettings,
                            withAvatarReplace: !0,
                            withAspectRatio: !0,
                            size: 300,
                            fit: 'cover',
                            alt: '',
                            'aria-hidden': !0,
                        }),
                    }),
                });
            });
            var M = i(12323),
                z = i(97674),
                D = i(13946),
                K = i(90224),
                U = i(83680),
                H = i.n(U);
            let $ = (0, s.PA)((t) => {
                let { promo: e } = t,
                    i = (0, n.useRef)(null),
                    { isTruncated: s } = (0, M.W)(i, 'horizontal');
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsx)('div', {
                            className: H().avatars,
                            'aria-hidden': !0,
                            children: e.avatarArtists.map((t) =>
                                (0, a.jsx)(O.B, { className: H().avatar, src: t.coverUri, size: 100, fit: 'cover', withAvatarReplace: !0, alt: '' }, t.key),
                            ),
                        }),
                        (0, a.jsx)(D.i, {
                            className: H().artistNames,
                            captionClassName: H().artistCaption,
                            artists: e.artists,
                            captionSize: 'm',
                            withLink: !1,
                            withCustomTooltip: !1,
                        }),
                        (0, a.jsxs)('div', {
                            className: H().titleContainer,
                            children: [
                                (0, a.jsx)(z.t, {
                                    ref: i,
                                    className: (0, r.$)(H().title, { [H().title_truncated]: s }),
                                    variant: 'div',
                                    size: 'xs',
                                    children: e.album.title,
                                }),
                                e.album.explicitDisclaimer &&
                                    (0, a.jsx)(K.N, {
                                        containerClassName: H().explicitMark,
                                        getDescriptionTexts: e.album.getDescriptionTexts,
                                        variant: e.album.explicitDisclaimer,
                                        size: 'xxxs',
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var F = i(47234),
                V = i.n(F);
            let W = (0, s.PA)((t) => {
                let { promo: e } = t,
                    { formatMessage: i } = (0, T.A)(),
                    r = (0, y.D)(),
                    { ref: s } = (0, S.H)({ promo: e }),
                    { isPlaying: o, handleNavigate: l, handlePlayButtonClick: c } = (0, L.Z)({ promo: e }),
                    u = (0, n.useMemo)(() => (0, P.d)(e.averageColor), [e.averageColor]),
                    m = (0, R.SV)([r, s]),
                    _ = (0, h.c)((t) => {
                        t.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                    });
                return (0, a.jsxs)('div', {
                    ref: m,
                    className: V().root,
                    style: u,
                    onFocus: _,
                    'data-test-id': d.e8.landing.ARTIST_RECOMMENDATION_CARD,
                    children: [
                        (0, a.jsxs)(g.N, {
                            className: V().cardLink,
                            href: e.albumUrl,
                            onClick: l,
                            'data-test-id': d.e8.landing.ARTIST_RECOMMENDATION_CARD_LINK,
                            children: [(0, a.jsx)(E, { promo: e }), (0, a.jsx)('div', { className: V().info, children: (0, a.jsx)($, { promo: e }) })],
                        }),
                        (0, a.jsx)(N.D, {
                            className: V().playButton,
                            buttonVariant: 'default',
                            color: 'primary',
                            radius: 'xxxl',
                            size: 'xs',
                            iconSize: 'xxs',
                            iconClassName: V().playIcon,
                            isPlaying: o,
                            onClick: c,
                            disabled: !e.album.isAvailable,
                            children: i(o ? { id: 'player-actions.pause' } : { id: 'player-actions.listen' }),
                        }),
                    ],
                });
            });
            var q = i(23324),
                Y = i.n(q);
            let X = (0, s.PA)((t) => {
                    var e;
                    let {
                            forwardRef: i,
                            data: s,
                            isLoaded: T,
                            setOutdated: y,
                            meta: R,
                            className: g,
                            containerClassName: N,
                            headerClassName: P,
                            headingVariant: L,
                            ...S
                        } = t,
                        { experiments: I } = (0, m.g)(),
                        { carouselRef: O, onScroll: w } = ((t) => {
                            let e = (0, n.useRef)(null),
                                i = (0, n.useRef)(null),
                                a = (0, f.U)(k.Q8),
                                r = (0, h.c)(() => {
                                    a &&
                                        null === i.current &&
                                        (i.current = requestAnimationFrame(() => {
                                            var t;
                                            i.current = null;
                                            let a = e.current;
                                            if (!a) return;
                                            let r = getComputedStyle(a),
                                                s = Number(r.getPropertyValue('--items-per-page')) || 1;
                                            if (s > 1) return;
                                            let n = a.scrollLeft,
                                                o = a.getBoundingClientRect().left + a.clientLeft + parseFloat(r.paddingLeft),
                                                l = Array.from(a.children),
                                                c = l.map((t) => t.getBoundingClientRect()),
                                                d = c[Math.max(0, l.length - s)],
                                                u = Math.max(0, (null != (t = null == d ? void 0 : d.left) ? t : o) - o + n);
                                            l.forEach((t, e) => {
                                                var i;
                                                let a = c[e];
                                                if (!(t instanceof HTMLElement) || !(null == a ? void 0 : a.width)) return;
                                                let r = Math.min(a.left - o + n, u) - n,
                                                    s = (0, j.A)(r, a.width);
                                                t.style.setProperty('--card-offset', null != (i = s['--cover-offset']) ? i : null);
                                            });
                                        }));
                                });
                            return (
                                (0, A.s)(r, e),
                                (0, n.useEffect)(
                                    () => (
                                        r(),
                                        () => {
                                            null !== i.current && (cancelAnimationFrame(i.current), (i.current = null));
                                        }
                                    ),
                                    [t, r, a],
                                ),
                                (0, C.L)(() => ({ carouselRef: e, onScroll: r }))
                            );
                        })(null != (e = null == s ? void 0 : s.items.length) ? e : 0),
                        { ref: B, intersectionPropertyId: E } = (0, p.J)({ data: s, isLoaded: T, setOutdated: y, forwardedRef: i }),
                        M = I.checkExperiment(_.z.WebNextArtistRecommendationsAutoScroll, 'on') ? b.i : u.F;
                    return (0, a.jsxs)('section', {
                        className: (0, r.$)(Y().root, g),
                        ref: B,
                        'data-intersection-property-id': E,
                        ...(0, o.OZ)(S),
                        children: [
                            (0, a.jsx)(x.T, {
                                className: (0, r.$)(Y().header, P),
                                title: R.title,
                                headingVariant: L,
                                controls: (0, a.jsx)(v.X, { className: Y().controls, carouselRef: O }),
                            }),
                            (0, a.jsx)(M, {
                                ref: O,
                                className: (0, r.$)(Y().carousel, N),
                                itemClassName: Y().item,
                                onScroll: w,
                                'data-test-id': d.e8.landing.ARTIST_RECOMMENDATIONS_PROMO_CAROUSEL,
                                children:
                                    null == s
                                        ? void 0
                                        : s.items.map((t, e) =>
                                              (0, a.jsx)(
                                                  c.B,
                                                  {
                                                      objectType: l.DomainObjectType.Album,
                                                      objectId: String(t.album.id),
                                                      objectPosX: e + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(W, { promo: t }),
                                                  },
                                                  t.album.getKey(e),
                                              ),
                                          ),
                            }),
                        ],
                    });
                }),
                Z = (0, n.forwardRef)((t, e) => (0, a.jsx)(X, { forwardRef: e, ...t }));
        },
        4550: (t, e, i) => {
            'use strict';
            i.d(e, { d: () => r });
            var a = i(33580);
            let r = (t) => {
                if (!t) return { '--artist-recommendation-glow-color': '#848484' };
                let { h: e, s: i, l: r } = (0, a.g8)(t);
                return {
                    '--artist-recommendation-glow-color': t,
                    '--artist-recommendation-border-color-top': 'hsl('
                        .concat(e, ' ')
                        .concat(Math.max(0, i - 30), '% ')
                        .concat(Math.min(80, r + 40), '%)'),
                    '--artist-recommendation-border-color-bottom': 'hsl('
                        .concat(e, ' ')
                        .concat(Math.max(0, i - 20), '% ')
                        .concat(Math.max(10, r - 20), '%)'),
                };
            };
        },
        6322: (t, e, i) => {
            'use strict';
            i.d(e, { l: () => n });
            var a = i(88800),
                r = i(15077),
                s = i(33719);
            let n = (t) => {
                let { playlist: e, closeToast: i } = t;
                return (0, a.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: r.c.PLAYLIST,
                    entityUrl: e.url,
                    coverUri: e.coverUri,
                    entityTitle: e.title,
                    isPinned: e.isPinned,
                    radius: 's',
                });
            };
        },
        10448: (t) => {
            t.exports = {
                controls: 'ArtistRecommendationsPromoBig_controls__QUaQD',
                root: 'ArtistRecommendationsPromoBig_root__rpYBw',
                header: 'ArtistRecommendationsPromoBig_header__5U0Kb',
                carousel: 'ArtistRecommendationsPromoBig_carousel__7gpmw',
                item: 'ArtistRecommendationsPromoBig_item__JrrOG',
                important: 'ArtistRecommendationsPromoBig_important__NefdH',
            };
        },
        13988: (t, e, i) => {
            'use strict';
            i.d(e, { Z: () => A });
            var a = i(80822),
                r = i(7600),
                s = i(52104),
                n = i(18593),
                o = i(18755),
                l = i(65840),
                c = i(60757),
                d = i(5407),
                u = i(84384),
                m = i(1344),
                _ = i(9618),
                x = i(4795),
                v = i(78940),
                p = i(39079),
                h = i(72288);
            let A = (t) => {
                let { promo: e } = t,
                    { paywall: i } = (0, h.g)(),
                    A = (0, v.Z)(e.albumUrl),
                    C = (0, c.c)({ album: e.album, callback: A }),
                    k = (0, r.S)(),
                    f = (0, s.g)(),
                    j = (0, d.P)(),
                    b = (0, x.N)(),
                    { shouldShowBuySubscriptionModal: T, showBuySubscriptionModal: y } = (0, _.q)(),
                    { from: R } = (0, u.f)({ contextId: e.album.id, contextType: n.K.Album }),
                    { isPlaying: g, togglePlay: N } = (0, p.D)({
                        playContextParams: {
                            contextData: { type: n.K.Album, meta: { id: e.album.id }, from: R, utmLink: (0, m.Z)(e.reportingProperties) },
                            loadContextMeta: !0,
                        },
                    }),
                    P = (0, o.c)((t) => {
                        (e.setClicked(), k({ to: a.AppScreen.AlbumScreen }), C(t));
                    }),
                    L = (0, o.c)(() => {
                        (e.setClicked(), N());
                    }),
                    S = (0, c.c)({ album: e.album, callback: L }),
                    I = (0, o.c)(() => {
                        if (!j()) {
                            if (T) return void y();
                            if (b) return void i.modal.open();
                            (S(), f());
                        }
                    });
                return (0, l.L)(() => ({ isPlaying: g, handleNavigate: P, handlePlayButtonClick: I }));
            };
        },
        15232: (t, e, i) => {
            'use strict';
            i.d(e, { j: () => y });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                o = i(50987),
                l = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                x = i(55693),
                v = i(72288),
                p = i(24548),
                h = i(85587),
                A = i(90224),
                C = i(91292),
                k = i(7608),
                f = i(6667),
                j = i(85463),
                b = i(65462),
                T = i.n(b);
            let y = (0, s.PA)((t) => {
                let {
                        className: e,
                        titleContainerClassName: i,
                        track: s,
                        albumArtists: b,
                        withExplicitMark: y,
                        withSecondaryColor: R,
                        captionSize: g = 'm',
                        explicitSize: N = 'xxxs',
                        withAllArtistsTitle: P,
                        textClassName: L,
                        artistsClassName: S,
                        ignoreDislikedStyles: I,
                        withCustomTooltip: O = !0,
                        hasLineClamp: w = !0,
                        withSavingQueryParams: B,
                        beforeTitle: E,
                        withArtistLink: M,
                        variant: z,
                        withTrackLink: D,
                        afterTitle: K,
                        withContextMenuArtists: U,
                    } = t,
                    { formatMessage: H } = (0, o.A)(),
                    { sendNavigateSearchFeedback: $ } = (0, x.z)(),
                    {
                        settings: { isMobile: F },
                        slam: V,
                    } = (0, v.g)(),
                    W = (0, f.$)({ withCustomTooltip: O }),
                    q = (0, l.useSearchParams)(),
                    Y = (0, k.B)(s, {
                        isMobile: F,
                        isOfflineModeEnabled: V.isOfflineModeEnabled,
                        albumArtists: b,
                        withTrackLink: D,
                        withArtistLink: M,
                        variant: z,
                        withExplicitMark: y,
                        query: B ? Object.fromEntries(q) : void 0,
                    }),
                    {
                        displayTitle: X,
                        ariaLabel: Z,
                        tooltipText: G,
                        titleAttribute: Q,
                        versionTitleAttribute: J,
                        isTooltipEnabled: tt,
                    } = ((t, e, i, a) => {
                        var r, s;
                        let { canEnableCustomTooltip: n, isMobile: o } = i,
                            l = ((t, e) => (t.shouldShowRemovedTitle ? e({ id: 'track-title.error-not-found' }) : t.title))(e, a),
                            c = e.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (r = e.version) ? r : ''),
                            d = a({ id: 'entity-names.track-name' }, { trackName: t.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (s = t.version) ? s : ''),
                            tooltipText: c,
                            isTooltipEnabled: n && !o,
                            titleAttribute: !n && (e.shouldShowRemovedTitle || e.link) ? c : void 0,
                            versionTitleAttribute: n ? void 0 : e.version,
                        };
                    })(s, Y, { canEnableCustomTooltip: W, isMobile: F }, H),
                    te = (0, j.O)({ track: s, onNavigate: $, withSavingQueryParams: B, entityType: h.n.TRACK }),
                    ti = (0, n.useCallback)(
                        (t) =>
                            (0, a.jsx)(u.m, {
                                enabled: tt,
                                offsetOptions: 4,
                                placement: 'top',
                                text: G,
                                hoverSettings: p.V,
                                children: (0, a.jsx)(m.t, {
                                    className: (0, r.$)(T().text, T().title),
                                    type: 'entity',
                                    size: g,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...t,
                                    children: X,
                                }),
                            }),
                        [g, X, G, tt],
                    ),
                    ta = (0, d.L)(() =>
                        Y.shouldShowRemovedTitle
                            ? (0, a.jsx)(u.m, {
                                  enabled: tt,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: G,
                                  hoverSettings: p.V,
                                  children: (0, a.jsx)(m.t, {
                                      className: (0, r.$)(T().text, T().title),
                                      type: 'entity',
                                      size: g,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: Q,
                                      children: X,
                                  }),
                              })
                            : Y.link
                              ? (0, a.jsx)(C.N, {
                                    onClick: te,
                                    className: T().albumLink,
                                    href: Y.link.href,
                                    'aria-label': Z,
                                    title: Q,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ti(),
                                })
                              : ti({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    tr = (0, n.useMemo)(() => +!!w, [w]);
                return (0, a.jsx)('div', {
                    className: (0, r.$)(
                        T().root,
                        { [T().root_disabled]: !s.isAvailableForInteraction, [T().root_disliked]: s.isDisliked && !I, [T().root_withSecondaryColor]: R },
                        e,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: T().metaContainer,
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(T().titleContainer, { [T().titleContainer_withVersion]: s.version }, i),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, r.$)(T().text, L),
                                        type: 'entity',
                                        size: g,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            E,
                                            ta,
                                            Y.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, r.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: g,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: J,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', Y.version],
                                                }),
                                        ],
                                    }),
                                    Y.explicitMark &&
                                        (0, a.jsx)(A.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: s.getDescriptionTexts,
                                            size: N,
                                            variant: Y.explicitMark,
                                            className: T().explicitMark,
                                            trackId: s.id,
                                        }),
                                    K,
                                ],
                            }),
                            Y.artists.length > 0 &&
                                (0, a.jsx)(_.i, {
                                    className: (0, r.$)(T().text, { [T().artists]: w }, S, L),
                                    withAllArtistsTitle: P,
                                    linkClassName: (0, r.$)(T().text, T().link),
                                    captionClassName: (0, r.$)(T().text, T().artistCaption),
                                    artists: Y.artists,
                                    withLink: Y.withArtistLink,
                                    lineClamp: tr,
                                    captionSize: g,
                                    withContextMenu: U,
                                }),
                        ],
                    }),
                });
            });
        },
        16782: (t) => {
            t.exports = {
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
        17657: (t) => {
            t.exports = {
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
        17828: (t) => {
            t.exports = {
                root: 'ArtistRecommendationArtwork_root__wCua8',
                coverContainer: 'ArtistRecommendationArtwork_coverContainer__WLw0_',
                cover: 'ArtistRecommendationArtwork_cover__TvlIy',
                cover_withTopPosition: 'ArtistRecommendationArtwork_cover_withTopPosition__9OmSw',
            };
        },
        18486: (t, e, i) => {
            'use strict';
            i.d(e, { T: () => k });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                n = i(80822),
                o = i(48686),
                l = i(7600),
                c = i(17392),
                d = i(19696),
                u = i(74402),
                m = i(15757),
                _ = i(1952),
                x = i(97674),
                v = i(24767),
                p = i(91292),
                h = i(16782),
                A = i.n(h);
            let C = (t) => {
                    let {
                        className: e,
                        coverUrl: i,
                        labeledForId: h,
                        subTitle: C,
                        title: k,
                        description: f,
                        viewAllActionLink: j,
                        controls: b,
                        titleSize: T = 'm',
                        coverBackgroundColor: y,
                        coverRadius: R = 's',
                        titleClassName: g,
                        titleLineClamp: N,
                        fallbackIconVariant: P,
                        available: L = !0,
                        onViewAllAction: S,
                        titleChildren: I,
                        children: O,
                        headingRef: w,
                        coverContainerClassName: B,
                        headingVariant: E = 'h3',
                        withDescriptionWidthLimit: M = !0,
                        isShimmerVisible: z,
                        isShimmerActive: D,
                        withCover: K,
                        withDescription: U,
                        forwardRef: H,
                        shimmerCoverClassName: $,
                        shouldSendAnalyticsOnLoaded: F,
                        ...V
                    } = t;
                    (0, o.W)({ enabled: !!F });
                    let W = (0, s.useRef)(null),
                        q = i || K,
                        Y = f || U,
                        X = (0, s.useCallback)(() => {
                            W.current && 'focus' in W.current && W.current.focus();
                        }, []),
                        Z = (0, l.S)(),
                        G = (0, s.useCallback)(() => {
                            S ? S() : Z({ to: n.AppScreen.Link });
                        }, [Z, S]),
                        Q = (0, s.useMemo)(
                            () =>
                                k && j && L
                                    ? (0, a.jsxs)(p.N, {
                                          className: A().title,
                                          containerClassName: A().linkContainer,
                                          textClassName: A().linkText,
                                          icon: (0, a.jsx)(d.t, { className: A().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: j,
                                          onClick: G,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, a.jsx)(x.t, {
                                                  id: h,
                                                  className: (0, r.$)(A().heading, g),
                                                  variant: E,
                                                  size: T,
                                                  weight: 'bold',
                                                  lineClamp: N,
                                                  ref: w,
                                                  children: k,
                                              }),
                                              I,
                                          ],
                                      })
                                    : (0, a.jsxs)('div', {
                                          className: A().title,
                                          children: [
                                              (0, a.jsx)(x.t, {
                                                  id: h,
                                                  className: (0, r.$)(A().heading, g, { [A().heading_notAvailable]: !L }),
                                                  variant: E,
                                                  size: T,
                                                  weight: 'bold',
                                                  lineClamp: N,
                                                  ref: w,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: k,
                                              }),
                                              I,
                                          ],
                                      }),
                            [L, G, w, E, h, k, g, N, T, j, I],
                        ),
                        J = (0, s.useMemo)(() => (U && z ? (0, a.jsx)(_.W, { isActive: D, className: A().shimmerDescription }) : f), [U, z, f, D]),
                        tt = (0, s.useMemo)(
                            () =>
                                K && z
                                    ? (0, a.jsx)(_.W, { isActive: D, className: (0, r.$)(A().shimmerCover, $), radius: 's' })
                                    : (0, a.jsx)(u._, {
                                          src: i,
                                          fallbackIconVariant: P,
                                          style: { backgroundColor: y },
                                          className: A().cover,
                                          ref: W,
                                          onClick: X,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [y, i, P, X, D, z, $, K],
                        );
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(A().root, e),
                        ref: H,
                        ...V,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, a.jsxs)('div', {
                                className: A().start,
                                children: [
                                    q && (0, a.jsx)(m.t, { radius: R, className: (0, r.$)(A().coverContainer, B), children: tt }),
                                    (0, a.jsxs)('div', {
                                        className: A().textContainer,
                                        children: [
                                            C,
                                            Q,
                                            Y &&
                                                (0, a.jsx)(v.t, {
                                                    id: ''.concat(h, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: M ? 2 : void 0,
                                                    className: (0, r.$)(A().description, { [A().description_widthLimit]: M }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: J,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            b || O,
                        ],
                    });
                },
                k = (0, s.forwardRef)((t, e) => (0, a.jsx)(C, { forwardRef: e, ...t }));
        },
        19038: (t, e, i) => {
            'use strict';
            i.d(e, { L: () => k });
            var a = i(88800),
                r = i(84961),
                s = i(53548),
                n = i(50987),
                o = i(74648),
                l = i(88542),
                c = i(31006),
                d = i(19696),
                u = i(24792),
                m = i(24767),
                _ = i(44230),
                x = i(77356),
                v = i(49034),
                p = i(26645),
                h = i(20150),
                A = i.n(h);
            let C = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                k = (0, r.PA)((t) => {
                    let { children: e, customMessage: i, shouldForceOpenTooltip: r } = t,
                        { formatMessage: h } = (0, n.A)(),
                        { contentRef: k } = (0, _.g)(),
                        { setIsOnboardingOpened: f } = (0, p.w)(),
                        [j, b] = (0, l.d)(),
                        T = (0, v.z)({ id: x.h.TRAILER_BUTTON, ref: j }) || !!r,
                        [y, R] = (0, s.useState)(T),
                        g = (0, s.useCallback)(
                            (t) => {
                                (null == t || t.stopPropagation(), R(!1), f(!1));
                            },
                            [f],
                        ),
                        N = (0, s.useCallback)(
                            (t) => {
                                t || g();
                            },
                            [g],
                        );
                    return (0, a.jsxs)(u.m, {
                        placement: 'bottom',
                        arrowProps: C,
                        offsetOptions: 14,
                        isHoverEnabled: !1,
                        open: y,
                        onOpenChange: N,
                        enableAriaDescribedby: !0,
                        referenceRef: b,
                        children: [
                            e,
                            (0, a.jsxs)(u.Z, {
                                className: A().root,
                                rootNode: k,
                                children: [
                                    (0, a.jsx)(c.t, {
                                        icon: (0, a.jsx)(d.t, { variant: 'close', size: 'xxs' }),
                                        onClick: g,
                                        variant: 'text',
                                        className: A().close,
                                        withRipple: !1,
                                        'aria-label': h({ id: 'interface-actions.close' }),
                                    }),
                                    (0, a.jsx)(m.t, {
                                        variant: 'span',
                                        className: A().text,
                                        children: i || (0, a.jsx)(o.A, { id: 'onboarding.trailer', values: { br: (0, a.jsx)('br', {}) } }),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
        },
        20150: (t) => {
            t.exports = { root: 'TrailerOnboarding_root__I3fd0', text: 'TrailerOnboarding_text__HU4RO', close: 'TrailerOnboarding_close__ywMIK' };
        },
        21256: (t, e, i) => {
            'use strict';
            i.d(e, { a: () => U });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                _ = i(18593),
                x = i(18755),
                v = i(65840),
                p = i(71142),
                h = i(19696),
                A = i(15757),
                C = i(24767),
                k = i(91959),
                f = i(64207),
                j = i(77455),
                b = i(5407),
                T = i(57934),
                y = i(84384),
                R = i(4795),
                g = i(78940),
                N = i(55693),
                P = i(39079),
                L = i(72288),
                S = i(81877),
                I = i(49738),
                O = i(91292),
                w = i(56862),
                B = i(16704),
                E = i(56446),
                M = i(36207),
                z = i(48427),
                D = i(93434),
                K = i.n(D);
            let U = (0, s.PA)((t) => {
                let { artist: e, className: i, children: s, contentLinesCount: D, playbackBlockId: U, topTitleElement: H, bottomTitleElement: $ } = t,
                    F = (0, c.D)(),
                    {
                        trailer: V,
                        user: W,
                        paywall: { modal: q },
                    } = (0, L.g)(),
                    { from: Y, utmLink: X } = (0, y.f)({ blockId: U, contextId: e.id, contextType: _.K.Artist }),
                    { formatMessage: Z } = (0, o.A)(),
                    [G, Q] = (0, n.useState)(!1),
                    [J, tt] = (0, n.useState)(!1),
                    [te, ti] = (0, n.useState)(!1),
                    { sendLikeSearchFeedback: ta, sendNavigateSearchFeedback: tr, sendPlaySearchFeedback: ts } = (0, N.z)(),
                    tn = (0, d.S)(),
                    to = (0, u.g)(),
                    tl = (0, f.K)(e),
                    tc = (0, j.A)(e),
                    { id: td, name: tu, coverUri: tm, isLiked: t_ } = e,
                    tx = (0, g.Z)(e.url),
                    [tv, tp] = (0, n.useState)(!1),
                    th = (0, T.F)(),
                    tA = (0, b.P)(),
                    tC = (0, x.c)((t) => {
                        if ((t.stopPropagation(), tA())) return void t.preventDefault();
                        (V.openArtistTrailer(e.id), th(l.DomainObjectType.Artist, e.id));
                    }),
                    tk = (0, n.useMemo)(() => {
                        let t = Z({ id: 'entity-names.artist-name' }, { artistName: tu }),
                            e = t_ ? Z({ id: 'entity-names.has-your-like' }) : '';
                        return ''.concat(t, ' ').concat(e);
                    }, [tu, t_, Z]),
                    { isPlaying: tf, togglePlay: tj } = (0, P.D)({
                        playContextParams: { contextData: { type: _.K.Artist, meta: { id: Number(td) }, from: Y, utmLink: X }, loadContextMeta: !0 },
                    }),
                    tb = (0, k.S)({ artist: e, callback: tx }),
                    tT = (0, k.S)({ artist: e, callback: tj }),
                    ty = (0, x.c)((t) => {
                        (null == tr || tr(), tn({ to: l.AppScreen.ArtistScreen }), tb(t));
                    }),
                    tR = (0, R.N)(),
                    tg = (0, x.c)(() => {
                        if (!tA()) {
                            if (tR) return void q.open();
                            (G || tf || (Q(!0), null == ts || ts()), tT(), tf || to());
                        }
                    }),
                    tN = (0, x.c)(() => {
                        (J || t_ || (tt(!0), null == ta || ta()), tl());
                    }),
                    tP = (0, x.c)((t) => {
                        (t.preventDefault(), t.stopPropagation());
                    }),
                    tL = (0, x.c)((t) => {
                        (ti(t), tp(t));
                    }),
                    tS = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(
                                z.g,
                                {
                                    artist: e,
                                    onOpenChange: tL,
                                    open: te,
                                    onClick: tP,
                                    className: (0, r.$)(K().menuButton, K().control),
                                    size: 's',
                                    icon: (0, a.jsx)(h.t, { size: 'xxs', variant: 'more' }),
                                    'data-test-id': m.Kq.artist.ARTIST_CONTEXT_MENU_BUTTON,
                                },
                                e.getKey('ArtistContextMenu'),
                            ),
                        [e, tP, tL, te],
                    ),
                    tI = (0, n.useMemo)(() => {
                        var t;
                        if (null == e || null == (t = e.trailer) ? void 0 : t.isAvailable)
                            return (0, a.jsx)(
                                M.n,
                                {
                                    children: (0, a.jsx)(E.k, {
                                        className: (0, r.$)(K().trailerButton, K().control),
                                        radius: 'round',
                                        size: 's',
                                        iconSize: 'xxs',
                                        onClick: tC,
                                    }),
                                },
                                e.getKey('ArtistCardTrailerTooltip'),
                            );
                    }, [e, tC]),
                    tO = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(
                                w.O,
                                { onClick: tc, isPinned: e.isPinned, className: (0, r.$)(K().pinButton, K().control), withRipple: !1 },
                                e.getKey('PinButton'),
                            ),
                        [e, tc],
                    ),
                    tw = (0, v.L)(() => {
                        if (e.isAvailable)
                            return (0, a.jsx)(
                                p.h,
                                {
                                    isVisible: te || tv,
                                    className: K().controls,
                                    radius: 'round',
                                    playControl: (0, a.jsx)(
                                        B.D,
                                        {
                                            buttonVariant: 'default',
                                            withHover: !1,
                                            className: (0, r.$)(K().playButton, K().control),
                                            iconSize: 'xl',
                                            variant: 'filled',
                                            onClick: tg,
                                            isPlaying: tf,
                                            disabled: !e.isAvailableForPlaying,
                                        },
                                        e.getKey('PlayButton'),
                                    ),
                                    likeControl: (0, a.jsx)(
                                        I.c,
                                        {
                                            className: (0, r.$)(K().likeButton, K().control),
                                            isLiked: t_,
                                            onClick: tN,
                                            variant: 'default',
                                            size: 's',
                                            iconSize: 'xxs',
                                            disabled: !W.isAuthorized,
                                        },
                                        e.getKey('LikeButton'),
                                    ),
                                    menuControl: tS,
                                    pinControl: tO,
                                    trailerControl: tI,
                                },
                                e.getKey('ArtistCardControls'),
                            );
                    }),
                    tB = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(A.t, {
                                className: K().cover,
                                radius: 'round',
                                withShadow: !0,
                                'data-test-id': m.Kq.artist.ARTIST_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: K().coverBlock,
                                    onClick: ty,
                                    children: [
                                        (0, a.jsx)(S.B, {
                                            className: K().image,
                                            src: tm,
                                            size: 200,
                                            fit: 'cover',
                                            alt: tk,
                                            withAvatarReplace: !0,
                                            isAvailable: e.isAvailable,
                                            'aria-hidden': !0,
                                        }),
                                        tw,
                                    ],
                                }),
                            }),
                        [ty, tm, tk, e.isAvailable, tw],
                    );
                return (0, a.jsx)(p.M, {
                    ref: F,
                    className: (0, r.$)(K().root, i),
                    textPosition: 'center',
                    'aria-label': tk,
                    title: (0, a.jsxs)(a.Fragment, {
                        children: [
                            H,
                            (0, a.jsx)(C.t, {
                                variant: 'div',
                                type: 'entity',
                                size: 's',
                                weight: 'medium',
                                lineClamp: 2,
                                'aria-hidden': !0,
                                children: (0, a.jsx)(O.N, {
                                    className: K().titleLink,
                                    href: e.url,
                                    tabIndex: -1,
                                    'aria-label': tk,
                                    onClick: ty,
                                    'data-test-id': m.Kq.artist.ARTIST_TITLE,
                                    children: tu,
                                }),
                            }),
                            $,
                        ],
                    }),
                    srTitle: (0, a.jsx)(O.N, { className: K().srTitleLink, href: e.url, onClick: ty, children: tk }),
                    contentLinesCount: D,
                    view: tB,
                    'data-test-id': m.Kq.artist.ARTIST_ITEM,
                    children: s,
                });
            });
        },
        23324: (t) => {
            t.exports = {
                controls: 'ArtistRecommendationsPromoSmall_controls__gzN7o',
                root: 'ArtistRecommendationsPromoSmall_root__P67oC',
                header: 'ArtistRecommendationsPromoSmall_header__eLjLR',
                carousel: 'ArtistRecommendationsPromoSmall_carousel__W39_x',
                item: 'ArtistRecommendationsPromoSmall_item__phKEX',
            };
        },
        24460: (t, e, i) => {
            'use strict';
            i.d(e, { A: () => m });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                n = i(50987),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(6322);
            let m = (t) => {
                let { user: e } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, n.A)(),
                    [_, x] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!e.isAuthorized) return void i((0, a.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (_) return;
                    let s = { ...(0, r.HO)(t), url: t.url, isPinned: !t.isPinned };
                    x(!0);
                    let n = await t.togglePin();
                    (x(!1),
                        n
                            ? i((0, a.jsx)(u.l, { playlist: s }), { containerId: o.u.INFO })
                            : i((0, a.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [e.isAuthorized, _, t, i, m]);
            };
        },
        26645: (t, e, i) => {
            'use strict';
            i.d(e, { d: () => r, w: () => s });
            var a = i(53548);
            let r = (0, a.createContext)({ config: [], isOnboardingOpened: null, setIsOnboardingOpened: () => {} }),
                s = () => (0, a.useContext)(r);
        },
        30832: (t, e, i) => {
            'use strict';
            i.d(e, { T: () => n });
            var a = i(88800),
                r = i(15077),
                s = i(42729);
            let n = (t) => {
                let { playlist: e, closeToast: i } = t;
                return (0, a.jsx)(s.O, {
                    entityVariant: r.c.PLAYLIST,
                    entityUrl: e.url,
                    collectionUrl: '/collection',
                    entityTitle: e.title,
                    isLiked: e.isLiked,
                    closeToast: i,
                    coverUri: e.coverUri,
                });
            };
        },
        31764: (t, e, i) => {
            'use strict';
            i.d(e, { X: () => m });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                n = i(17392),
                o = i(34431),
                l = i(31006),
                c = i(19696),
                d = i(89544),
                u = i.n(d);
            let m = (t) => {
                let {
                        carouselRef: e,
                        backwardControlClassName: i,
                        forwardControlClassName: d,
                        className: m,
                        withSecondaryColor: _,
                        buttonSize: x = 'xxxs',
                        buttonVariant: v = 'outline',
                    } = t,
                    { swipeBackward: p, swipeForward: h, shouldBackwardButtonBeDisabled: A, shouldForwardButtonBeDisabled: C, shouldHideControls: k } = (0, o.Y)(e),
                    f = (0, s.useCallback)(
                        (t) => {
                            (p(), t.stopPropagation());
                        },
                        [p],
                    ),
                    j = (0, s.useCallback)(
                        (t) => {
                            (h(), t.stopPropagation());
                        },
                        [h],
                    );
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(u().root, m),
                    'data-test-id': n.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, a.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, i, { [u().control_hidden]: k, [u().control_withSecondaryColor]: _ }),
                            onClick: f,
                            size: x,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: A,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, a.jsx)(l.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, r.$)(u().control, d, { [u().control_hidden]: k, [u().control_withSecondaryColor]: _ }),
                            onClick: j,
                            size: x,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, a.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: C,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32703: (t, e, i) => {
            'use strict';
            i.d(e, { A: () => a });
            let a = (t, e) => {
                let i = Math.min(1, Math.abs(t) / e),
                    a = t * (1 - i ** 2 * (3 - 2 * i)),
                    r = Math.max(0, 1 - 2 * i),
                    s = 1 - i;
                return {
                    '--cover-offset': ''.concat(a, 'px'),
                    '--details-offset': ''.concat((t + a) / 3 - t, 'px'),
                    '--glow-offset': ''.concat(-t, 'px'),
                    '--cover-opacity': String(1 - i / 2),
                    '--details-opacity': String(r ** 2 * (3 - 2 * r)),
                    '--glow-opacity': String(s ** 2 * (3 - 2 * s)),
                };
            };
        },
        33724: (t, e, i) => {
            'use strict';
            i.d(e, { i: () => o });
            var a = i(88800),
                r = i(58205),
                s = i(90109),
                n = i(98154);
            let o = (t) => {
                let e = (0, n.U)(s.Q8);
                return (0, a.jsx)(r.F, { ...t, autoplay: { enabled: e, delay: 5e3, stopOnMouseEnter: !0, stopOnFocusIn: !0, stopOnInteraction: !1 } });
            };
        },
        35962: (t, e, i) => {
            'use strict';
            i.d(e, { k: () => s });
            var a = i(88800),
                r = i(37770);
            let s = function () {
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return Array.from({ length: 9 }, (e, i) => (0, a.jsx)(r.V, { ...t }, i));
            };
        },
        43861: (t, e, i) => {
            'use strict';
            i.d(e, { B: () => ti });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(84807),
                d = i(7600),
                u = i(52104),
                m = i(17392),
                _ = i(18593),
                x = i(18755),
                v = i(65840),
                p = i(71142),
                h = i(19696),
                A = i(15757),
                C = i(24767),
                k = i(13946),
                f = i(85902),
                j = i(24460),
                b = i(5407),
                T = i(57934),
                y = i(84384),
                R = i(4795),
                g = i(78940),
                N = i(55693),
                P = i(39079),
                L = i(72288),
                S = i(86298),
                I = i(81877),
                O = i(49738),
                w = i(91292),
                B = i(56862),
                E = i(16704),
                M = i(56446),
                z = i(36207),
                D = i(47513),
                K = i(31266),
                U = i(94394),
                H = i(42551),
                $ = i(48749),
                F = i(22505),
                V = i(95210),
                W = i(46936),
                q = i(97956),
                Y = i(93091),
                X = i(27817),
                Z = i(9618),
                G = i(15425);
            // for PulseSync: BEGIN import the download icon for playlist menu actions
            var pulseSyncPlaylistDownloadIcons = h;
            // for PulseSync: END import the download icon for playlist menu actions
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = a,
                pulseSyncMenuItems = H,
                pulseSyncMenuIcons = pulseSyncPlaylistDownloadIcons;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the playlist menu when native addon slots change
            const PulseSyncPlaylistMenuItems = (0, s.PA)(({ inject, items }) => {
                const [, refresh] = (0, n.useReducer)((revision) => revision + 1, 0);
                (0, n.useEffect)(() => {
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
            let Q = (0, s.PA)((t) => {
                    let { playlist: e } = t,
                        { trailer: i } = (0, L.g)(),
                        { shouldShowBuySubscriptionModal: r, showBuySubscriptionModal: s } = (0, Z.q)(),
                        n = (0, b.P)(),
                        o = (0, d.S)(),
                        c = (0, x.c)(() => {
                            if (r) return void s();
                            n() || (i.openPlaylistTrailer(e.id), o({ to: l.AppScreen.TrailerScreen }));
                        });
                    return (0, a.jsx)(G.N, { onClick: c, disabled: !e.isAvailable });
                }),
                J = (0, s.PA)((t) => {
                    var e;
                    let { playlist: i, onOpenChange: r, open: s, ...n } = t,
                        {
                            experiments: c,
                            settings: { isMobile: d },
                            user: u,
                        } = (0, L.g)(),
                        _ = (0, f.K)(i),
                        x = (0, j.A)(i),
                        { formatMessage: v } = (0, o.A)(),
                        p = c.checkExperiment(q.z.WebEditorsFeatures, 'on'),
                        h = (0, $.A)({ entityVariant: W.D.PLAYLIST, urlParams: { id: i.uid, kind: i.kind } });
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
                                            r?.(!1);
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
                        (0, V.N)(s),
                        (0, a.jsxs)(H.W1, {
                            title: i.title,
                            onOpenChange: r,
                            open: s,
                            offsetOptions: 10,
                            isMobile: d,
                            ariaLabel: v({ id: 'interface-actions.context-menu' }),
                            containerDataTestId: m.Kq.playlist.PLAYLIST_CONTEXT_MENU,
                            ...n,
                            // for PulseSync: BEGIN inject native addon items into the playlist context menu
                            children: pulseSyncRenderMenuItems(pulseSyncInjectPlaylistMenuItems, [
                                p && (0, a.jsx)(F.d, { entityVariant: W.D.PLAYLIST, adminUrl: i.isFavouritePlaylist ? void 0 : h }),
                                !d && (0, a.jsx)(X.L, { onClick: x, isPinned: i.isPinned }),
                                !i.isFavouritePlaylist && (0, a.jsx)(Y.T, { onClick: _, isLiked: i.isLiked, disabled: !u.isAuthorized }),
                                // for PulseSync: BEGIN download-to-file action in the playlist context menu
                                (i.tracksCount ?? 1) > 0 &&
                                    (0, a.jsx)(H.Dr, {
                                        onClick: i.downloadToFile,
                                        icon: (0, a.jsx)(pulseSyncPlaylistDownloadIcons.t, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    }),
                                // for PulseSync: END download-to-file action in the playlist context menu
                                (null == (e = i.trailer) ? void 0 : e.isAvailable) &&
                                    (0, a.jsx)(K.F, {
                                        blockType: l.EntityTypes.Menu,
                                        blockId: l.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, a.jsx)(U.B, {
                                            objectType: l.DomainObjectType.Playlist,
                                            objectId: i.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(Q, { playlist: i }),
                                        }),
                                    }),
                            ]),
                            // for PulseSync: END inject native addon items into the playlist context menu
                        })
                    );
                });
            var tt = i(17657),
                te = i.n(tt);
            let ti = (0, s.PA)((t) => {
                let { className: e, playlist: i, children: s, contentLinesCount: K, playbackBlockId: U, customDescription: H, onCoverMouseDown: $ } = t,
                    F = (0, c.D)(),
                    {
                        trailer: V,
                        user: W,
                        paywall: { modal: q },
                    } = (0, L.g)(),
                    { from: Y, utmLink: X } = (0, y.f)({ blockId: U, contextId: i.uuid, contextType: _.K.Playlist }),
                    { formatMessage: Z } = (0, o.A)(),
                    { sendLikeSearchFeedback: G, sendNavigateSearchFeedback: Q, sendPlaySearchFeedback: tt } = (0, N.z)(),
                    [ti, ta] = (0, n.useState)(!1),
                    [tr, ts] = (0, n.useState)(!1),
                    [tn, to] = (0, n.useState)(!1),
                    tl = (0, D.r)(i),
                    tc = (0, f.K)(i),
                    td = (0, j.A)(i),
                    tu = (0, d.S)(),
                    tm = (0, u.g)(),
                    t_ = (0, g.Z)(i.url),
                    tx = (0, T.F)(),
                    tv = (0, b.P)(),
                    tp = (0, x.c)((t) => {
                        if ((t.stopPropagation(), tv())) return void t.preventDefault();
                        (V.setUtmLink(X), V.openPlaylistTrailer(i.id), tx(l.DomainObjectType.Playlist, i.id));
                    }),
                    [th, tA] = (0, n.useState)(!1),
                    { isPlaying: tC, togglePlay: tk } = (0, P.D)({
                        playContextParams: { contextData: { type: _.K.Playlist, meta: { id: i.id, uuid: i.uuid }, from: Y, utmLink: X }, loadContextMeta: !0 },
                    }),
                    tf = (0, x.c)(() => {
                        (tu({ to: l.AppScreen.PlaylistScreen }), null == Q || Q());
                    }),
                    tj = (0, x.c)((t) => {
                        (tf(), t_(t));
                    }),
                    tb = (0, R.N)(),
                    tT = (0, x.c)(() => {
                        if (!tv()) {
                            if (tb) return void q.open();
                            (ti || tC || (ta(!0), null == tt || tt()), tk(), tC || tm());
                        }
                    }),
                    ty = (0, x.c)(() => {
                        (tr || i.isLiked || (ts(!0), null == G || G()), tc());
                    }),
                    tR = (0, x.c)((t) => {
                        (t.preventDefault(), t.stopPropagation());
                    }),
                    tg = (0, x.c)((t) => {
                        (to(t), tA(t));
                    }),
                    tN = (0, n.useMemo)(() => {
                        var t;
                        return H
                            ? (0, a.jsx)(C.t, { variant: 'span', type: 'entity', size: 's', weight: 'medium', lineClamp: 2, children: H }, i.getKey('description'))
                            : (null == (t = i.artists) ? void 0 : t.length)
                              ? (0, a.jsx)(
                                    k.i,
                                    { className: te().artists, artists: i.artists, lineClamp: 1, linkClassName: te().artistLink, captionSize: 's' },
                                    i.getKey('description'),
                                )
                              : void 0;
                    }, [H, i]),
                    tP = (0, v.L)(() => {
                        if (!i.isFavouritePlaylist)
                            return (0, a.jsx)(
                                O.c,
                                {
                                    className: (0, r.$)(te().likeButton, te().control),
                                    isLiked: i.isLiked,
                                    onClick: ty,
                                    variant: 'default',
                                    size: 's',
                                    iconSize: 'xxs',
                                    disabled: !W.isAuthorized,
                                },
                                i.getKey('LikeButton'),
                            );
                    }),
                    tL = (0, n.useMemo)(() => {
                        var t;
                        if (null == i || null == (t = i.trailer) ? void 0 : t.isAvailable)
                            return (0, a.jsx)(
                                z.n,
                                {
                                    children: (0, a.jsx)(
                                        M.k,
                                        { className: (0, r.$)(te().trailerButton, te().control), radius: 'round', size: 's', iconSize: 'xxs', onClick: tp },
                                        i.getKey('TrailerButton'),
                                    ),
                                },
                                i.getKey('PlaylilstCardTrailerTooltip'),
                            );
                    }, [tp, i]),
                    tS = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(
                                B.O,
                                { onClick: td, isPinned: i.isPinned, className: (0, r.$)(te().pinButton, te().control), withRipple: !1 },
                                i.getKey('PinButton'),
                            ),
                        [td, i],
                    ),
                    tI = (0, n.useMemo)(
                        () =>
                            (0, a.jsx)(A.t, {
                                className: te().cover,
                                radius: 's',
                                withShadow: !0,
                                'data-test-id': m.Kq.playlist.PLAYLIST_CARD,
                                children: (0, a.jsxs)('div', {
                                    className: te().coverBlock,
                                    onClick: tj,
                                    onMouseDown: $,
                                    children: [
                                        (0, a.jsx)(I.B, {
                                            className: te().image,
                                            src: i.coverUri,
                                            size: 200,
                                            fit: 'cover',
                                            alt: tl,
                                            withAvatarReplace: !0,
                                            'aria-hidden': !0,
                                        }),
                                        (0, a.jsx)(p.h, {
                                            isVisible: tn || th,
                                            className: te().controls,
                                            playControl: (0, a.jsx)(
                                                E.D,
                                                {
                                                    className: (0, r.$)(te().playButton, te().control),
                                                    buttonVariant: 'default',
                                                    withHover: !1,
                                                    iconSize: 'xl',
                                                    variant: 'filled',
                                                    onClick: tT,
                                                    isPlaying: tC,
                                                    disabled: !i.isAvailable,
                                                },
                                                i.getKey('PlayButton'),
                                            ),
                                            likeControl: tP,
                                            menuControl: (0, a.jsx)(
                                                J,
                                                {
                                                    playlist: i,
                                                    onOpenChange: tg,
                                                    open: tn,
                                                    onClick: tR,
                                                    className: (0, r.$)(te().menuButton, te().control),
                                                    icon: (0, a.jsx)(h.t, { size: 'xxs', variant: 'more' }),
                                                    size: 's',
                                                    'data-test-id': m.Kq.playlist.PLAYLIST_CONTEXT_MENU_BUTTON,
                                                },
                                                i.getKey('PlaylistContextMenu'),
                                            ),
                                            pinControl: tS,
                                            trailerControl: tL,
                                        }),
                                    ],
                                }),
                            }),
                        [tj, $, i, tl, tn, th, tT, tC, tP, tg, tR, tS, tL],
                    ),
                    tO = !!i.actualLikesCount && !i.isLikesCountHidden;
                return (0, a.jsxs)(p.M, {
                    ref: F,
                    'aria-label': tl,
                    className: (0, r.$)(te().root, e),
                    title: (0, a.jsx)(C.t, {
                        variant: 'div',
                        type: 'entity',
                        size: 's',
                        weight: 'medium',
                        lineClamp: 2,
                        'aria-hidden': !0,
                        'data-test-id': m.Kq.playlist.PLAYLIST_TITLE,
                        children: (0, a.jsx)(w.N, { className: te().titleLink, href: i.url, tabIndex: -1, onClick: tf, children: i.title }),
                    }),
                    srTitle: (0, a.jsx)(w.N, { className: te().srTitleLink, href: i.url, onClick: tf, children: i.title }),
                    contentLinesCount: K,
                    view: tI,
                    description: tN,
                    'data-test-id': m.Kq.playlist.PLAYLIST_ITEM,
                    children: [
                        tO &&
                            (0, a.jsx)(S.x, {
                                ariaLabel: Z({ id: 'entity-names.likes-counter' }, { counter: i.actualLikesCount }),
                                likesCount: i.actualLikesCount,
                                isLiked: i.isLiked,
                                handleLikeClick: tc,
                            }),
                        s,
                    ],
                });
            });
        },
        47234: (t) => {
            t.exports = {
                root: 'ArtistRecommendationCard_root__xEvp3',
                cardLink: 'ArtistRecommendationCard_cardLink__oqxtE',
                info: 'ArtistRecommendationCard_info__CfnQI',
                playButton: 'ArtistRecommendationCard_playButton__pVx58',
                playIcon: 'ArtistRecommendationCard_playIcon__xNRJz',
            };
        },
        47513: (t, e, i) => {
            'use strict';
            i.d(e, { r: () => s });
            var a = i(53548),
                r = i(50987);
            let s = (t) => {
                let { formatMessage: e } = (0, r.A)();
                return (0, a.useMemo)(() => {
                    let i = '';
                    t.isLiked && !t.actualLikesCount
                        ? (i = e({ id: 'entity-names.has-your-like' }))
                        : 'number' == typeof t.actualLikesCount &&
                          (i =
                              t.actualLikesCount > 0
                                  ? e({ id: 'entity-names.likes-counter' }, { counter: t.actualLikesCount })
                                  : e({ id: 'entity-names.likes-counter-empty' }));
                    let a = e({ id: 'entity-names.playlist-name' }, { playlistName: t.title });
                    return ''.concat(a, ' ').concat(i);
                }, [e, t]);
            };
        },
        47934: (t, e, i) => {
            'use strict';
            i.d(e, { O: () => A });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                n = i(33580),
                o = i(80822),
                l = i(94394),
                c = i(65840),
                d = i(58205),
                u = i(1952),
                m = i(18486),
                _ = i(31764),
                x = i(35962),
                v = i(2350),
                p = i.n(v);
            let h = (t) => {
                    let {
                            forwardRef: e,
                            shimmerClassName: i,
                            isShimmerVisible: v,
                            isShimmerActive: h,
                            isShimmerWithSubcover: A,
                            isShimmerCentered: C,
                            isShimmerRounded: k,
                            title: f,
                            description: j,
                            coverUrl: b,
                            viewAllActionLink: T,
                            titleChildren: y,
                            headerChildren: R,
                            children: g,
                            className: N,
                            containerClassName: P,
                            headerClassName: L,
                            itemClassName: S,
                            showHeaderShimmer: I = !1,
                            showShimmerInfo: O = !0,
                            showControls: w = !0,
                            headingRef: B,
                            headingVariant: E,
                            customShimmer: M,
                            ...z
                        } = t,
                        D = (0, s.useId)(),
                        K = (0, s.useRef)(null),
                        U = (0, s.useMemo)(
                            () =>
                                I && v
                                    ? (0, a.jsx)('div', { className: L, children: (0, a.jsx)(u.W, { isActive: h, className: p().shimmerTitle, radius: 'l' }) })
                                    : f || j || y || R
                                      ? (0, a.jsx)(l.B, {
                                            objectType: o.DomainObjectType.Shortcut,
                                            objectId: String(T),
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(m.T, {
                                                className: L,
                                                labeledForId: D,
                                                title: f,
                                                description: j,
                                                coverUrl: b,
                                                viewAllActionLink: T,
                                                controls: w && (0, a.jsx)(_.X, { className: p().controls, carouselRef: K }),
                                                headingRef: B,
                                                headingVariant: E,
                                                withDescription: !!j,
                                                titleChildren: y,
                                                children: R,
                                            }),
                                        })
                                      : void 0,
                            [b, j, L, B, E, D, h, v, w, I, f, y, R, T],
                        ),
                        H = (0, c.L)(() => M || (0, x.k)({ className: i, isActive: h, withInfo: O, withSubcover: A, centered: C, round: k }));
                    return (0, a.jsxs)('section', {
                        ref: e,
                        className: (0, r.$)(p().root, N),
                        ...(0, n.OZ)(z),
                        children: [
                            U,
                            (0, a.jsx)(d.F, {
                                className: P,
                                ref: K,
                                itemClassName: (0, r.$)(p().item, p().important, S),
                                'aria-labelledby': ''.concat(D, ' ').concat(D, '-description'),
                                children: v ? H : g,
                            }),
                        ],
                    });
                },
                A = (0, s.forwardRef)((t, e) => (0, a.jsx)(h, { forwardRef: e, ...t }));
        },
        48427: (t, e, i) => {
            'use strict';
            i.d(e, { g: () => tt });
            var a = i(88800),
                r = i(84961),
                s = i(50987),
                n = i(80822),
                o = i(31266),
                l = i(94394),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                _ = i(96706),
                x = i(53548),
                v = i(19388),
                p = i(29595),
                h = i(74965),
                A = i(72288),
                C = i(66943),
                k = i(15757),
                f = i(12737),
                j = i(24767),
                b = i(59304),
                T = i(81877),
                y = i(85074),
                R = i.n(y);
            let g = (t) => {
                let { coverUri: e, title: i, isDisliked: r, closeToast: n } = t,
                    { formatMessage: o } = (0, s.A)(),
                    l = o(r ? { id: 'notifications-info.artist-unavailable-in-recommendations' } : { id: 'notifications-info.artist-available-in-recommendations' });
                return (0, a.jsx)(b.$, {
                    closeToast: n,
                    message: (0, a.jsxs)('div', {
                        className: R().message,
                        children: [
                            (0, a.jsx)(f.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': l }) }),
                            (0, a.jsx)(k.t, {
                                className: R().cover,
                                radius: 'round',
                                children: (0, a.jsx)(T.B, { className: R().image, src: e, alt: i, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, a.jsx)(j.t, { className: R().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: l }),
                        ],
                    }),
                });
            };
            var N = i(64207),
                P = i(77455),
                L = i(48749),
                S = i(22505),
                I = i(64284),
                O = i(98427),
                w = i(9618),
                B = i(95210),
                E = i(47964),
                M = i(46936),
                z = i(97956),
                D = i(98953),
                K = i(32721),
                U = i(18130),
                H = i(56117),
                $ = i(93091),
                F = i(27817),
                V = i(74064),
                W = i(81066),
                q = i(64546),
                Y = i(7600),
                X = i(18593),
                Z = i(5407),
                G = i(84384),
                Q = i(15425);
            let J = (0, r.PA)((t) => {
                    let { artist: e } = t,
                        { trailer: i } = (0, A.g)(),
                        { shouldShowBuySubscriptionModal: r, showBuySubscriptionModal: s } = (0, w.q)(),
                        o = (0, Z.P)(),
                        l = (0, Y.S)(),
                        { utmLink: c } = (0, G.f)({ blockId: I.U.ARTIST, contextType: X.K.Artist, contextId: null == e ? void 0 : e.id }),
                        u = (0, d.c)(() => {
                            if (!o()) {
                                if (r) return void s();
                                (null == e ? void 0 : e.id) && (i.setUtmLink(c), i.openArtistTrailer(e.id), l({ to: n.AppScreen.TrailerScreen }));
                            }
                        });
                    return (0, a.jsx)(Q.N, { onClick: u });
                }),
                tt = (0, r.PA)((t) => {
                    var e, i, r;
                    let { artist: k, onOpenChange: f, open: j, ...b } = t,
                        { shouldShowBuySubscriptionModal: T, showBuySubscriptionModal: y } = (0, w.q)(),
                        {
                            settings: { isMobile: R },
                            modals: { artistAboutModal: Y },
                            user: X,
                            experiments: Z,
                        } = (0, A.g)(),
                        G = (0, P.A)(k),
                        Q = (0, N.K)(k),
                        tt = ((t) => {
                            let { user: e } = (0, A.g)(),
                                { notify: i } = (0, h.l)(),
                                [r, n] = (0, x.useState)(!1),
                                { formatMessage: o } = (0, s.A)();
                            return (0, d.c)(async () => {
                                if (!t) return;
                                if (!e.isAuthorized)
                                    return void i((0, a.jsx)(C.h, { error: o({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: p.u.ERROR });
                                if (r) return;
                                let s = { ...(0, _.HO)(t), isDisliked: !t.isDisliked };
                                n(!0);
                                let l = await t.toggleDislike();
                                (n(!1),
                                    l === v.f.OK
                                        ? i((0, a.jsx)(g, { coverUri: s.coverUri, title: s.name, isDisliked: s.isDisliked }), { containerId: p.u.INFO })
                                        : i((0, a.jsx)(C.h, { error: o({ id: 'error-messages.error-during-action' }) }), { containerId: p.u.ERROR }));
                            });
                        })(k),
                        te = ''.concat(I.U.ARTIST, '-').concat(null == k ? void 0 : k.id),
                        { formatMessage: ti } = (0, s.A)(),
                        { shareLink: ta, pathname: tr } = (0, U.b)('/artist/:artistId', { params: { artistId: null != (i = null == k ? void 0 : k.id) ? i : '' } }),
                        ts = (0, L.A)({ entityVariant: M.D.ARTIST, urlParams: { id: null == k ? void 0 : k.id } }),
                        { isPlaying: tn, togglePlay: to } = (0, E.B)({
                            seeds: null != (r = null == k ? void 0 : k.seeds) ? r : [],
                            pageIdForFrom: O.b.RADIO,
                            blockIdForFrom: te,
                            parentContextId: null == k ? void 0 : k.id,
                        }),
                        tl = ti((null == k ? void 0 : k.isComposer) ? { id: 'artist.about-composer' } : { id: 'artist.about-artist' }),
                        tc = (0, d.c)(() => {
                            if (T && X.isAuthorized) return void y();
                            tn || to();
                        }),
                        td = (0, d.c)(() => {
                            Y.open(null == k ? void 0 : k.id);
                        });
                    (0, B.N)(j);
                    let tu = { variant: D.Y.ARTIST, id: null == k ? void 0 : k.id, title: null == k ? void 0 : k.name, path: tr },
                        tm = Z.checkExperiment(z.z.WebEditorsFeatures, 'on'),
                        t_ = null == k || null == (e = k.trailer) ? void 0 : e.isAvailable,
                        tx = Z.checkExperiment(z.z.WebNextArtistInfo, 'on'),
                        tv = !Z.checkExperiment(z.z.WebNextProductWithoutRecommendation, 'on');
                    return (0, a.jsxs)(m.W1, {
                        isMobile: R,
                        offsetOptions: 10,
                        open: j,
                        onOpenChange: f,
                        ariaLabel: ti({ id: 'interface-actions.context-menu' }),
                        containerDataTestId: c.Kq.artist.ARTIST_CONTEXT_MENU,
                        ...b,
                        children: [
                            tm && (0, a.jsx)(q.WithOffline, { fallback: (0, a.jsx)(S.d, { entityVariant: M.D.ARTIST, adminUrl: ts }) }),
                            !R && (0, a.jsx)(q.WithOffline, { fallback: (0, a.jsx)(F.L, { onClick: G, isPinned: null == k ? void 0 : k.isPinned }) }),
                            (0, a.jsx)(q.WithOffline, {
                                fallback: (0, a.jsx)($.T, {
                                    onClick: Q,
                                    isLiked: null == k ? void 0 : k.isLiked,
                                    disabled: !X.isAuthorized || !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                            t_ &&
                                (0, a.jsx)(q.WithOffline, {
                                    fallback: (0, a.jsx)(o.F, {
                                        blockType: n.EntityTypes.Menu,
                                        blockId: n.EntityTypes.Menu,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, a.jsx)(l.B, {
                                            objectType: n.DomainObjectType.Artist,
                                            objectId: null == k ? void 0 : k.id,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, a.jsx)(J, { artist: k }),
                                        }),
                                    }),
                                }),
                            tv &&
                                (0, a.jsx)(q.WithOffline, {
                                    fallback: (0, a.jsx)(W.C, { onClick: tc, disabled: !(null == k ? void 0 : k.isAvailable), variant: K.I.ARTIST, onOpenMenuChange: f }),
                                }),
                            (0, a.jsx)(V.H, { disabled: !k, shareLink: ta, entityMeta: tu }),
                            tx &&
                                (0, a.jsx)(q.WithOffline, {
                                    fallback: (0, a.jsx)(m.Dr, {
                                        onClick: td,
                                        icon: (0, a.jsx)(u.t, { variant: 'info', size: 'xxs' }),
                                        'data-test-id': c.Kq.artist.ARTIST_CONTEXT_MENU_ABOUT_ARTIST_BUTTON,
                                        children: tl,
                                    }),
                                }),
                            (0, a.jsx)(q.WithOffline, {
                                fallback: (0, a.jsx)(H.D, {
                                    onClick: tt,
                                    isDisliked: null == k ? void 0 : k.isDisliked,
                                    disabled: !(null == k ? void 0 : k.isAvailable),
                                }),
                            }),
                        ],
                    });
                });
        },
        49034: (t, e, i) => {
            'use strict';
            i.d(e, { z: () => c });
            var a = i(53548),
                r = i(662),
                s = i(4086),
                n = i(41928),
                o = i(39318),
                l = i(26645);
            let c = (t) => {
                var e;
                let { id: i, ref: c, intersectionPropertyId: d = o.N } = t,
                    { config: u, isOnboardingOpened: m, setIsOnboardingOpened: _ } = (0, l.w)(),
                    x = (0, a.useRef)(!1),
                    v = (0, r.BL)([{ current: c }], !c),
                    { isIntersecting: p } = null != (e = v[d]) ? e : {},
                    h = (0, n.N)().get(s.U2);
                for (let { id: t, storageKey: e, enabled: r } of ((0, a.useEffect)(() => {
                    if (x.current && p) {
                        let t = u.find((t) => {
                            let { id: e } = t;
                            return e === i;
                        });
                        t && h.set(t.storageKey, !0, { expires: t.expires });
                    }
                }, [u, i, p, h, v, c]),
                u)) {
                    let a = h.get(e);
                    if (r) {
                        if (null == m ? void 0 : m.current) return !1;
                        if (i === t) {
                            if (a) return !1;
                            return ((x.current = !0), _(!0), !0);
                        }
                        if (!a) break;
                    }
                }
                return !1;
            };
        },
        50493: (t, e, i) => {
            'use strict';
            i.d(e, { Q: () => h });
            var a = i(88800),
                r = i(84961),
                s = i(53548),
                n = i(80822),
                o = i(48686),
                l = i(94394),
                c = i(88572),
                d = i(10079),
                u = i(21256),
                m = i(43861),
                _ = i(84200),
                x = i(99839),
                v = i(47934);
            let p = (0, r.PA)((t) => {
                    var e;
                    let {
                        forwardRef: i,
                        isShimmerVisible: r,
                        isShimmerActive: p,
                        containerClassName: h,
                        headerClassName: A,
                        meta: C,
                        data: k,
                        headingVariant: f,
                        className: j,
                        isLoaded: b,
                        shouldSendAnalyticsOnLoaded: T,
                        ...y
                    } = t;
                    return (
                        (0, o.W)({ enabled: !!T && b }),
                        (0, a.jsx)(v.O, {
                            className: j,
                            ...y,
                            isShimmerVisible: r,
                            isShimmerActive: p,
                            containerClassName: h,
                            headerClassName: A,
                            title: C.title,
                            description: C.description,
                            viewAllActionLink: C.viewAllActionLink,
                            ref: i,
                            headingVariant: f,
                            children:
                                null == k || null == (e = k.items)
                                    ? void 0
                                    : e.map((t, e) => {
                                          switch (t.type) {
                                              case c._.LIKED_PLAYLIST_ITEM:
                                                  return (0, a.jsx)(
                                                      l.B,
                                                      {
                                                          objectType: n.DomainObjectType.Playlist,
                                                          objectId: t.data.id,
                                                          objectPosX: e + 1,
                                                          objectPosY: 1,
                                                          children: (0, a.jsx)(m.B, { playlist: t.data, contentLinesCount: 3 }),
                                                      },
                                                      t.data.key,
                                                  );
                                              case c._.ALBUM_ITEM:
                                                  return (0, a.jsx)(
                                                      l.B,
                                                      {
                                                          objectType: n.DomainObjectType.Album,
                                                          objectId: String(t.data.id),
                                                          objectPosX: e + 1,
                                                          objectPosY: 1,
                                                          children: (0, a.jsx)(d.a, { album: t.data, contentLinesCount: 3, releaseDateFormatter: x.m }),
                                                      },
                                                      t.data.id,
                                                  );
                                              case c._.ARTIST_ITEM:
                                                  return (0, a.jsx)(
                                                      l.B,
                                                      {
                                                          objectType: n.DomainObjectType.Artist,
                                                          objectId: String(t.data.id),
                                                          objectPosX: e + 1,
                                                          objectPosY: 1,
                                                          children: (0, a.jsx)(u.a, { artist: t.data, contentLinesCount: 3 }),
                                                      },
                                                      t.data.id,
                                                  );
                                              case c._.WAVE_AGENT_ITEM:
                                                  return (0, a.jsx)(
                                                      l.B,
                                                      {
                                                          objectType: n.DomainObjectType.Wave,
                                                          objectId: t.data.stationId,
                                                          objectPosX: e + 1,
                                                          objectPosY: 1,
                                                          children: (0, a.jsx)(_.y, { vibe: t.data }),
                                                      },
                                                      t.data.stationId,
                                                  );
                                              case c._.PLAYLIST_ITEM:
                                                  return (0, a.jsx)(
                                                      l.B,
                                                      {
                                                          objectType: n.DomainObjectType.Playlist,
                                                          objectId: t.data.id,
                                                          objectPosX: e + 1,
                                                          objectPosY: 1,
                                                          children: (0, a.jsx)(m.B, { playlist: t.data, contentLinesCount: 3 }),
                                                      },
                                                      t.data.key,
                                                  );
                                              case c._.QUERY_TO_VIBE_ITEM:
                                                  return (0, a.jsx)(s.Fragment, {}, t.data.stationId);
                                          }
                                      }),
                        })
                    );
                }),
                h = (0, s.forwardRef)((t, e) => (0, a.jsx)(p, { forwardRef: e, ...t }));
        },
        53451: (t) => {
            t.exports = {
                root: 'ArtistRecommendationMeta_root__dC_aM',
                artists: 'ArtistRecommendationMeta_artists__niyXH',
                titleContainer: 'ArtistRecommendationMeta_titleContainer__d6sv6',
                title: 'ArtistRecommendationMeta_title__c1754',
                explicitMark: 'ArtistRecommendationMeta_explicitMark__OS5kY',
                avatars: 'ArtistRecommendationMeta_avatars__BxEpG',
                avatar: 'ArtistRecommendationMeta_avatar__C_PmW',
                artistNames: 'ArtistRecommendationMeta_artistNames__XOYKP',
                artistCaption: 'ArtistRecommendationMeta_artistCaption__eCGdG',
                root_active: 'ArtistRecommendationMeta_root_active__gqS_L',
            };
        },
        54243: (t, e, i) => {
            'use strict';
            i.d(e, { T: () => o });
            var a = i(88800),
                r = i(4370),
                s = i(15077),
                n = i(42729);
            let o = (t) => {
                let { artist: e, closeToast: i } = t;
                return (0, a.jsx)(n.O, {
                    closeToast: i,
                    entityVariant: s.c.ARTIST,
                    entityUrl: e.url,
                    collectionUrl: r.Z.collectionArtists.href,
                    coverUri: e.coverUri,
                    entityTitle: e.name,
                    isLiked: e.isLiked,
                });
            };
        },
        62960: (t, e, i) => {
            'use strict';
            i.d(e, { h: () => n });
            var a = i(53548),
                r = i(662);
            let s = (t) => {
                    let e,
                        { callback: i, visibleTime: a, threshold: s } = t;
                    return (0, r.Gv)(
                        (t, r) => {
                            (t.isIntersecting &&
                                (e = setTimeout(() => {
                                    (i(), r.disconnect());
                                }, a)),
                                t.isIntersecting || clearTimeout(e));
                        },
                        { threshold: s },
                    );
                },
                n = (t) => {
                    let { params: e, isLoaded: i } = t,
                        r = (0, a.useRef)(null),
                        n = (0, a.useId)(),
                        o = (0, a.useMemo)(() => {
                            if (i) return e.map(s);
                        }, [i, e]);
                    return (
                        (0, a.useEffect)(
                            () => (
                                null == o ||
                                    o.forEach((t) => {
                                        r.current && t.observe(r.current);
                                    }),
                                () => {
                                    null == o ||
                                        o.forEach((t) => {
                                            t.disconnect();
                                        });
                                }
                            ),
                            [o],
                        ),
                        { intersectionPropertyId: n, ref: r }
                    );
                };
        },
        64207: (t, e, i) => {
            'use strict';
            i.d(e, { K: () => _ });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                n = i(50987),
                o = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(54243);
            let _ = (t) => {
                let { user: e } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, x] = (0, s.useState)(!1),
                    { formatMessage: v } = (0, n.A)();
                return (0, s.useCallback)(async () => {
                    if (!t) return;
                    if (!e.isAuthorized) return void i((0, a.jsx)(u.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let s = { ...(0, r.HO)(t), isLiked: !t.isLiked };
                    x(!0);
                    let n = await t.toggleLike();
                    (x(!1),
                        n === o.f.OK
                            ? i((0, a.jsx)(m.T, { artist: s }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [t, e.isAuthorized, _, v, i]);
            };
        },
        64247: (t, e, i) => {
            'use strict';
            i.d(e, { l: () => n });
            var a = i(88800),
                r = i(15077),
                s = i(33719);
            let n = (t) => {
                let { artist: e, closeToast: i } = t;
                return (0, a.jsx)(s.k, {
                    closeToast: i,
                    entityVariant: r.c.ARTIST,
                    coverUri: e.coverUri,
                    entityUrl: e.url,
                    entityTitle: e.name,
                    isPinned: e.isPinned,
                    radius: 'round',
                });
            };
        },
        72714: (t, e, i) => {
            'use strict';
            i.d(e, { v: () => Y });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                o = i(33580),
                l = i(80822),
                c = i(94394),
                d = i(17392),
                u = i(58205),
                m = i(72288),
                _ = i(97956),
                x = i(18486),
                v = i(31764),
                p = i(18755),
                h = i(88793),
                A = i(65840),
                C = i(90109),
                k = i(98154),
                f = i(32703),
                j = i(74804),
                b = i(33724),
                T = i(84807),
                y = i(87819),
                R = i(91292),
                g = i(16704),
                N = i(13988),
                P = i(76636),
                L = i(66084),
                S = i(81877),
                I = i(4550),
                O = i(92227),
                w = i.n(O);
            let B = (0, s.PA)((t) => {
                let { promo: e, isActive: i } = t,
                    s = (0, n.useMemo)(() => (0, I.d)(e.averageColor), [e.averageColor]);
                return (0, a.jsx)('div', {
                    className: (0, r.$)(w().root, { [w().root_active]: i }),
                    style: s,
                    children: (0, a.jsx)('div', {
                        className: w().coverContainer,
                        children: (0, a.jsx)(S.B, {
                            className: (0, r.$)(w().cover, { [w().cover_withTopPosition]: e.coverContentMode === L.y.TOP }),
                            src: e.album.coverUri,
                            isAvailable: !e.album.isCoverRestrictedByContentSettings,
                            withAvatarReplace: !0,
                            withAspectRatio: !0,
                            size: 600,
                            fit: 'cover',
                            'aria-hidden': !0,
                        }),
                    }),
                });
            });
            var E = i(97674),
                M = i(13946),
                z = i(90224),
                D = i(53451),
                K = i.n(D);
            let U = (0, s.PA)((t) => {
                let { promo: e, isActive: i } = t;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(K().root, { [K().root_active]: i }),
                    children: [
                        (0, a.jsxs)('div', {
                            className: K().titleContainer,
                            children: [
                                (0, a.jsx)(E.t, { variant: 'div', size: 'xs', lineClamp: 2, className: K().title, children: e.album.title }),
                                e.album.explicitDisclaimer &&
                                    (0, a.jsx)(z.N, {
                                        containerClassName: K().explicitMark,
                                        getDescriptionTexts: e.album.getDescriptionTexts,
                                        variant: e.album.explicitDisclaimer,
                                        size: 'xxxs',
                                    }),
                            ],
                        }),
                        (0, a.jsxs)('div', {
                            className: K().artists,
                            children: [
                                e.avatarArtists.length > 0 &&
                                    (0, a.jsx)('div', {
                                        className: K().avatars,
                                        'aria-hidden': !0,
                                        children: e.avatarArtists.map((t) =>
                                            (0, a.jsx)(S.B, { className: K().avatar, src: t.coverUri, size: 50, fit: 'cover', withAvatarReplace: !0, alt: '' }, t.key),
                                        ),
                                    }),
                                (0, a.jsx)(M.i, {
                                    className: K().artistNames,
                                    captionClassName: K().artistCaption,
                                    artists: e.artists,
                                    lineClamp: 1,
                                    captionSize: 'm',
                                    withLink: !1,
                                }),
                            ],
                        }),
                    ],
                });
            });
            var H = i(953),
                $ = i.n(H);
            let F = (0, s.PA)((t) => {
                let { promo: e, isActive: i, isScrollAnimationEnabled: s } = t,
                    n = (0, T.D)(),
                    { ref: o } = (0, P.H)({ promo: e }),
                    { isPlaying: l, handleNavigate: c, handlePlayButtonClick: u } = (0, N.Z)({ promo: e }),
                    m = (0, y.SV)([n, o]),
                    _ = (0, p.c)((t) => {
                        s && !i && t.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' });
                    });
                return (0, a.jsxs)('div', {
                    ref: m,
                    className: (0, r.$)($().root, { [$().root_active]: i }),
                    onFocus: _,
                    'data-test-id': d.e8.landing.ARTIST_RECOMMENDATION_CARD,
                    children: [
                        (0, a.jsxs)(R.N, {
                            className: $().cardLink,
                            href: e.albumUrl,
                            onClick: c,
                            'data-test-id': d.e8.landing.ARTIST_RECOMMENDATION_CARD_LINK,
                            children: [(0, a.jsx)(B, { promo: e, isActive: i }), (0, a.jsx)(U, { promo: e, isActive: i })],
                        }),
                        (0, a.jsx)(g.D, {
                            className: $().playButton,
                            buttonVariant: 'default',
                            color: 'primary',
                            size: 'm',
                            iconSize: 'xs',
                            isPlaying: l,
                            onClick: u,
                            disabled: !e.album.isAvailable,
                        }),
                    ],
                });
            });
            var V = i(10448),
                W = i.n(V);
            let q = (0, s.PA)((t) => {
                    var e;
                    let {
                            forwardRef: i,
                            data: s,
                            isLoaded: T,
                            setOutdated: y,
                            meta: R,
                            className: g,
                            containerClassName: N,
                            headerClassName: P,
                            headingVariant: L,
                            ...S
                        } = t,
                        { experiments: I } = (0, m.g)(),
                        {
                            carouselRef: O,
                            activeIndex: w,
                            isScrollAnimationEnabled: B,
                            onScroll: E,
                        } = ((t) => {
                            let e = (0, n.useRef)(null),
                                i = (0, n.useRef)(null),
                                [a, r] = (0, n.useState)(0),
                                s = (0, k.U)(C.Q8),
                                o = (0, p.c)(() => {
                                    s &&
                                        null === i.current &&
                                        (i.current = requestAnimationFrame(() => {
                                            i.current = null;
                                            let t = e.current;
                                            if (!t) return;
                                            let s = t.getBoundingClientRect(),
                                                n = Array.from(t.children),
                                                o = ((t, e) => {
                                                    let i = t.left + t.width / 2,
                                                        a = 0,
                                                        r = 1 / 0,
                                                        s = e.map((t, e) => {
                                                            if (!t || !t.width) return null;
                                                            let s = t.left + t.width / 2 - i,
                                                                n = Math.abs(s);
                                                            return (n < r && ((a = e), (r = n)), (0, f.A)(s, t.width));
                                                        });
                                                    return { activeIndex: a, itemStyles: s };
                                                })(
                                                    s,
                                                    n.map((t) => (t instanceof HTMLElement ? t.getBoundingClientRect() : null)),
                                                );
                                            (n.forEach((t, e) => {
                                                let i = o.itemStyles[e];
                                                if (t instanceof HTMLElement && i) for (let [e, a] of Object.entries(i)) t.style.setProperty(e, a);
                                            }),
                                                o.activeIndex !== a && r(o.activeIndex));
                                        }));
                                });
                            return (
                                (0, h.s)(o, e),
                                (0, n.useEffect)(
                                    () => (
                                        o(),
                                        () => {
                                            null !== i.current && (cancelAnimationFrame(i.current), (i.current = null));
                                        }
                                    ),
                                    [t, o, s],
                                ),
                                (0, A.L)(() => ({ carouselRef: e, activeIndex: a, isScrollAnimationEnabled: s, onScroll: o }))
                            );
                        })(null != (e = null == s ? void 0 : s.items.length) ? e : 0),
                        { ref: M, intersectionPropertyId: z } = (0, j.J)({ data: s, isLoaded: T, setOutdated: y, forwardedRef: i }),
                        D = I.checkExperiment(_.z.WebNextArtistRecommendationsAutoScroll, 'on') ? b.i : u.F;
                    return (0, a.jsxs)('section', {
                        className: (0, r.$)(W().root, g),
                        ref: M,
                        'data-intersection-property-id': z,
                        ...(0, o.OZ)(S),
                        children: [
                            (0, a.jsx)(x.T, {
                                className: (0, r.$)(W().header, P),
                                title: R.title,
                                headingVariant: L,
                                controls: (0, a.jsx)(v.X, { className: W().controls, carouselRef: O }),
                            }),
                            (0, a.jsx)(D, {
                                ref: O,
                                className: (0, r.$)(W().carousel, W().important, N),
                                itemClassName: W().item,
                                onScroll: E,
                                'data-test-id': d.e8.landing.ARTIST_RECOMMENDATIONS_PROMO_CAROUSEL,
                                children:
                                    null == s
                                        ? void 0
                                        : s.items.map((t, e) =>
                                              (0, a.jsx)(
                                                  c.B,
                                                  {
                                                      objectType: l.DomainObjectType.Album,
                                                      objectId: String(t.album.id),
                                                      objectPosX: e + 1,
                                                      objectPosY: 1,
                                                      children: (0, a.jsx)(F, { promo: t, isActive: e === w, isScrollAnimationEnabled: B }),
                                                  },
                                                  t.album.getKey(e),
                                              ),
                                          ),
                            }),
                        ],
                    });
                }),
                Y = (0, n.forwardRef)((t, e) => (0, a.jsx)(q, { forwardRef: e, ...t }));
        },
        74804: (t, e, i) => {
            'use strict';
            i.d(e, { J: () => o });
            var a = i(53548),
                r = i(18755),
                s = i(87819),
                n = i(62960);
            let o = (t) => {
                var e, i;
                let { data: o, isLoaded: l, forwardedRef: c, setOutdated: d } = t,
                    { report: u, reporting: m } = null != o ? o : {},
                    _ = null == m ? void 0 : m.blockRender.url,
                    x = null != (e = null == m ? void 0 : m.blockRender.timeMs) ? e : 0,
                    v = null == m ? void 0 : m.blockImpression.url,
                    p = null != (i = null == m ? void 0 : m.blockImpression.timeMs) ? i : 2100,
                    h = (0, r.c)(d),
                    A = (0, a.useMemo)(
                        () => [
                            {
                                threshold: 0,
                                visibleTime: x,
                                callback: () => {
                                    _ && (null == u || u(_));
                                },
                            },
                            {
                                threshold: 0.5,
                                visibleTime: p,
                                callback: () => {
                                    (v && (null == u || u(v)), h());
                                },
                            },
                        ],
                        [_, x, v, p, u, h],
                    ),
                    { ref: C, intersectionPropertyId: k } = (0, n.h)({ isLoaded: l, params: A });
                return { ref: (0, s.SV)([C, c]), intersectionPropertyId: k };
            };
        },
        76636: (t, e, i) => {
            'use strict';
            i.d(e, { H: () => s });
            var a = i(53548),
                r = i(62960);
            let s = (t) => {
                let { promo: e } = t,
                    { adImpressions: i, reportImpression: s } = e,
                    { url: n, timeMs: o } = i,
                    l = (0, a.useMemo)(
                        () => [
                            {
                                threshold: 0,
                                visibleTime: o,
                                callback: () => {
                                    n && s();
                                },
                            },
                        ],
                        [s, n, o],
                    ),
                    { ref: c } = (0, r.h)({ isLoaded: !0, params: l });
                return { ref: c };
            };
        },
        77356: (t, e, i) => {
            'use strict';
            i.d(e, { h: () => a });
            var a = (function (t) {
                return ((t.ARTIST_DONATION_BUTTON = 'artist_donation_button'), (t.TRAILER_BUTTON = 'trailer_button'), (t.CONCERTS_TAB = 'concerts_tab'), t);
            })({});
        },
        77455: (t, e, i) => {
            'use strict';
            i.d(e, { A: () => m });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                n = i(50987),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(64247);
            let m = (t) => {
                let { user: e } = (0, c.g)(),
                    { notify: i } = (0, l.l)(),
                    { formatMessage: m } = (0, n.A)(),
                    [_, x] = (0, s.useState)(!1);
                return (0, s.useCallback)(async () => {
                    if (!t) return;
                    if (!e.isAuthorized) return void i((0, a.jsx)(d.h, { error: m({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (_) return;
                    let s = { ...(0, r.HO)(t), isPinned: !t.isPinned };
                    x(!0);
                    let n = await t.togglePin();
                    (x(!1),
                        n
                            ? i((0, a.jsx)(u.l, { artist: s }), { containerId: o.u.INFO })
                            : i((0, a.jsx)(d.h, { error: m({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR }));
                }, [t, e.isAuthorized, _, m, i]);
            };
        },
        83680: (t) => {
            t.exports = {
                avatars: 'ArtistRecommendationMeta_avatars__V_d1k',
                avatar: 'ArtistRecommendationMeta_avatar__eMG0L',
                artistNames: 'ArtistRecommendationMeta_artistNames__U_jyi',
                title: 'ArtistRecommendationMeta_title__nJC7r',
                title_truncated: 'ArtistRecommendationMeta_title_truncated__JCiKf',
                artistCaption: 'ArtistRecommendationMeta_artistCaption__aSIht',
                titleContainer: 'ArtistRecommendationMeta_titleContainer__P1l5b',
                explicitMark: 'ArtistRecommendationMeta_explicitMark__xtdrP',
            };
        },
        85074: (t) => {
            t.exports = {
                message: 'NotificationDislike_message__RoxZH',
                text: 'NotificationDislike_text__fJHts',
                cover: 'NotificationDislike_cover__N5Oqu',
                image: 'NotificationDislike_image__jn4_4',
            };
        },
        85902: (t, e, i) => {
            'use strict';
            i.d(e, { K: () => _ });
            var a = i(88800),
                r = i(96706),
                s = i(53548),
                n = i(50987),
                o = i(19388),
                l = i(29595),
                c = i(74965),
                d = i(72288),
                u = i(66943),
                m = i(30832);
            let _ = (t) => {
                let { user: e } = (0, d.g)(),
                    { notify: i } = (0, c.l)(),
                    [_, x] = (0, s.useState)(!1),
                    { formatMessage: v } = (0, n.A)();
                return (0, s.useCallback)(async () => {
                    if (!e.isAuthorized) return void i((0, a.jsx)(u.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                    if (_) return;
                    let s = { ...(0, r.HO)(t), url: t.url, isLiked: !t.isLiked };
                    x(!0);
                    let n = await t.toggleLike();
                    (x(!1),
                        n === o.f.OK
                            ? i((0, a.jsx)(m.T, { playlist: s }), { containerId: l.u.INFO })
                            : i((0, a.jsx)(u.h, { error: v({ id: 'error-messages.error-during-action' }) }), { containerId: l.u.ERROR }));
                }, [e.isAuthorized, _, t, v, i]);
            };
        },
        89544: (t) => {
            t.exports = {
                root: 'CarouselControls_root__E_hwc',
                control: 'CarouselControls_control__L8t4i',
                control_hidden: 'CarouselControls_control_hidden__pLrn6',
                control_withSecondaryColor: 'CarouselControls_control_withSecondaryColor__KqSEN',
            };
        },
        90109: (t, e, i) => {
            'use strict';
            i.d(e, { Q8: () => r, Y: () => s });
            var a = i(87588);
            let r = '(max-width: '.concat(a.f.xxxs - 0.02, 'px)'),
                s = '(max-width: '.concat(a.f.xs - 0.02, 'px)');
            a.f.xs;
        },
        91959: (t, e, i) => {
            'use strict';
            i.d(e, { S: () => r });
            var a = i(58217);
            let r = (t) => {
                let { artist: e, callback: i, shouldHistoryBack: r } = t;
                return (0, a.l)({ entity: e, callback: i, modalBehavior: void 0 === r ? void 0 : { shouldHistoryBack: r }, preventDefaultWhenSafe: !0 });
            };
        },
        92227: (t) => {
            t.exports = {
                root: 'ArtistRecommendationArtwork_root__CaNIc',
                cover: 'ArtistRecommendationArtwork_cover__d_2PD',
                coverContainer: 'ArtistRecommendationArtwork_coverContainer__ercHQ',
                cover_withTopPosition: 'ArtistRecommendationArtwork_cover_withTopPosition__uo1Ez',
                root_active: 'ArtistRecommendationArtwork_root_active__fB0EI',
            };
        },
        93434: (t) => {
            t.exports = {
                controls: 'ArtistCard_controls__jsqqI',
                cover: 'ArtistCard_cover__29ShU',
                root: 'ArtistCard_root__x67BK',
                srTitleLink: 'ArtistCard_srTitleLink__jzfOW',
                coverBlock: 'ArtistCard_coverBlock__dBL4x',
                image: 'ArtistCard_image__pONJx',
                titleLink: 'ArtistCard_titleLink__G8Puz',
                playButton: 'ArtistCard_playButton__XZoTr',
                likeButton: 'ArtistCard_likeButton__LU9TL',
                menuButton: 'ArtistCard_menuButton__EynXG',
                pinButton: 'ArtistCard_pinButton__G_VOi',
                trailerButton: 'ArtistCard_trailerButton__a2NHm',
                control: 'ArtistCard_control___qv5j',
            };
        },
        98154: (t, e, i) => {
            'use strict';
            i.d(e, { U: () => s });
            var a = i(53548),
                r = i(10997);
            let s = (t) => {
                let [e, i] = (0, a.useState)(!1);
                return (
                    (0, r.o)(() => {
                        let e = window.matchMedia(t),
                            a = () => i(e.matches);
                        return (
                            a(),
                            e.addEventListener('change', a),
                            () => {
                                e.removeEventListener('change', a);
                            }
                        );
                    }, [t]),
                    e
                );
            };
        },
    },
]);

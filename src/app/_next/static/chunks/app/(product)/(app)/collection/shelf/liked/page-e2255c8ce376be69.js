(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [94],
    {
        29008: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => r, r: () => o });
            var a = i(53548),
                l = i(50987),
                s = i(64485),
                r = (function (t) {
                    return ((t.PIN = 'pin'), t);
                })({});
            let o = (t, e) => {
                let { formatMessage: i } = (0, l.A)();
                return (0, a.useMemo)(() => {
                    switch (t) {
                        case s._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case s._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case s._.AUDIOBOOK:
                            if ('pin' === e) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case s._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [t, i, e]);
            };
        },
        31240: (t, e, i) => {
            'use strict';
            i.d(e, { CollectionShelfLikedPage: () => R });
            var a = i(88800),
                l = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(50987),
                n = i(74648),
                c = i(80822),
                d = i(94394),
                _ = i(37848),
                u = i(31266),
                m = i(17392),
                C = i(65840),
                p = i(97674),
                x = i(14847),
                b = i(46811),
                k = i(69630),
                T = i(76843),
                v = i(46422),
                h = i(44230),
                E = i(37670),
                y = i(6668),
                N = i(72288),
                A = i(98644),
                j = i(54320),
                I = i(98904),
                g = i(60266),
                S = i(93317),
                L = i(93015),
                f = i(79418),
                M = i(71104),
                P = i(70441),
                w = i(40068),
                B = i(46524),
                D = i.n(B);
            let R = (0, s.PA)(() => {
                var t, e;
                let {
                        settings: { isMobile: i },
                        collection: { shelfLiked: s },
                    } = (0, N.g)(),
                    { contentScrollRef: B, setContentScrollRef: R } = (0, h.g)(),
                    Y = (0, v.W)(),
                    { formatMessage: O } = (0, o.A)(),
                    z = (0, y.w)(),
                    K = (0, r.useCallback)(
                        (t) => {
                            s.getData({ page: t, pageSize: M.c });
                        },
                        [s],
                    );
                (0, j.X)(s.pagesLoader, K);
                let $ = (0, C.L)(() => ({ Footer: () => (0, a.jsx)(g.A, { children: (0, a.jsx)(I.w, { className: D().footer }) }) })),
                    F = s.isShimmerVisible ? 20 : s.items.length;
                return ((0, r.useEffect)(
                    () => () => {
                        s.reset();
                    },
                    [s],
                ),
                (0, E.J)(s.isResolved),
                s.isNeededToLoad && (0, r.use)(s.getData({ pageSize: M.c })),
                s.isRejected)
                    ? (0, a.jsx)(x.SomethingWentWrong, {})
                    : s.isEmpty
                      ? (0, a.jsx)(w.F, { title: O({ id: 'error-messages.empty-shelf-liked-page-title' }) })
                      : (0, a.jsx)(_.a, {
                            pageId: c.AppScreen.MyShelfLikedScreen,
                            shouldTrackIncomingDeeplink: !1,
                            children: (0, a.jsx)(k.h, {
                                scrollElement: B,
                                outerTitle: O({ id: 'podcast.shelf-liked-title' }),
                                children: (0, a.jsxs)('div', {
                                    className: D().root,
                                    'data-test-id': m.Xk.collection.COLLECTION_SHELF_LIKED_PAGE,
                                    children: [
                                        (0, a.jsx)(S.Y, {
                                            variant: S.V.TEXT,
                                            withForwardControl: !1,
                                            withBackwardControl: Y.canBack,
                                            children: (0, a.jsx)(p.t, {
                                                variant: 'h2',
                                                weight: 'bold',
                                                size: 'xl',
                                                lineClamp: 1,
                                                children: (0, a.jsx)(n.A, { id: 'podcast.shelf-liked-title' }),
                                            }),
                                        }),
                                        (0, a.jsx)(u.F, {
                                            blockId: null != (t = s.typeForFrom) ? t : '',
                                            blockType: null != (e = s.typeForFrom) ? e : '',
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: s.items.length,
                                            children: (0, a.jsx)(f.$, {
                                                className: (0, l.$)(D().scrollContainer, D().important),
                                                customComponents: $,
                                                itemContentCallback: (t) => {
                                                    let e = s.items[t];
                                                    if (!e) return (0, a.jsx)(L.D, { variant: A.X.PLAYLIST, isActive: !0 }, t);
                                                    if (e.album)
                                                        return (0, a.jsx)(
                                                            d.B,
                                                            {
                                                                objectType: e.album.mainObjectType,
                                                                objectId: String(e.album.id),
                                                                objectPosX: 1,
                                                                objectPosY: t + 1,
                                                                children: (0, a.jsx)(b.M, { playbackBlockId: '', album: e.album }),
                                                            },
                                                            e.album.getKey(t),
                                                        );
                                                    let i = z(t, (0, P.q)(e.track, t, s.typeForFrom));
                                                    return (0, a.jsx)(
                                                        d.B,
                                                        {
                                                            objectType: e.track.objectType,
                                                            objectId: e.track.id,
                                                            objectPosX: 1,
                                                            objectPosY: t + 1,
                                                            children: (0, a.jsx)(T.K, { track: e.track, playContextParams: i, withPodcastName: !0 }),
                                                        },
                                                        e.track.getKey(t),
                                                    );
                                                },
                                                initialItemCount: F,
                                                totalCount: F,
                                                onGetDataByPage: K,
                                                pageSize: M.c,
                                                totalRequests: s.requestsCount,
                                                listClassName: D().content,
                                                itemClassName: D().item,
                                                handleRef: R,
                                                context: { listAriaLabel: O({ id: 'podcast.shelf-liked-title' }) },
                                                isMobileLayout: i,
                                                useWindowScroll: i,
                                            }),
                                        }),
                                    ],
                                }),
                            }),
                        });
            });
        },
        33932: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__hZQ_Z',
                item: 'ControlsBar_item__Y7iTC',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__y_Ku0',
                controls: 'ControlsBar_controls__yRO8t',
                trailerIcon: 'ControlsBar_trailerIcon__areYT',
                controls_disabled: 'ControlsBar_controls_disabled___S7Rg',
                likeIcon: 'ControlsBar_likeIcon__eJvkI',
            };
        },
        34250: (t) => {
            t.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'EntityMeta_root__Zn4Th',
                root_disabled: 'EntityMeta_root_disabled__u3DaR',
                albumLink: 'EntityMeta_albumLink__vxRG7',
                artistCaption: 'EntityMeta_artistCaption__3JqiO',
                artistLink: 'EntityMeta_artistLink__rMKgI',
                description: 'EntityMeta_description__cSa2I',
                explicitMark: 'EntityMeta_explicitMark__wOyns',
                likesCount: 'EntityMeta_likesCount__cw2GN',
                subtitle: 'EntityMeta_subtitle__yE1NK',
                title: 'EntityMeta_title__6_ChR',
                titleContainer: 'EntityMeta_titleContainer__WMe1r',
                version: 'EntityMeta_version__7Z948',
                root_disliked: 'EntityMeta_root_disliked__PhzHW',
                title_withVersion: 'EntityMeta_title_withVersion__rbXWv',
                text: 'EntityMeta_text___lB4k',
                icon: 'EntityMeta_icon__tTxs3',
            };
        },
        46524: (t) => {
            t.exports = {
                root: 'CollectionShelfLikedPage_root__KRXgN',
                footer: 'CollectionShelfLikedPage_footer__NgcOJ',
                scrollContainer: 'CollectionShelfLikedPage_scrollContainer__IBlT7',
                important: 'CollectionShelfLikedPage_important__R4MBr',
                content: 'CollectionShelfLikedPage_content__KHWpo',
                item: 'CollectionShelfLikedPage_item__x5cqv',
            };
        },
        46811: (t, e, i) => {
            'use strict';
            i.d(e, { M: () => $ });
            var a = i(88800),
                l = i(65724),
                s = i(84961),
                r = i(53548),
                o = i(80822),
                n = i(84807),
                c = i(52104),
                d = i(7600),
                _ = i(17392),
                u = i(18593),
                m = i(18755),
                C = i(65840),
                p = i(70471),
                x = i(24767),
                b = i(60757),
                k = i(29008),
                T = i(13946),
                v = i(5407),
                h = i(84384),
                E = i(4795),
                y = i(78940),
                N = i(55693),
                A = i(39079),
                j = i(72288),
                I = i(62270),
                g = i.n(I),
                S = i(76816),
                L = i(8990),
                f = i(91292),
                M = i(39267),
                P = i(19696),
                w = i(92966),
                B = i(57934),
                D = i(49738),
                R = i(56446),
                Y = i(64546),
                O = i(33932),
                z = i.n(O);
            let K = (0, s.PA)((t) => {
                    var e;
                    let { className: i, album: s, likeIconSize: n = 'xxs' } = t,
                        { user: c, trailer: d } = (0, j.g)(),
                        _ = (0, v.P)(),
                        { sendLikeSearchFeedback: u } = (0, N.z)(),
                        C = (0, w.K)(s),
                        [p, x] = (0, r.useState)(!1),
                        b = (0, m.c)(async () => {
                            (p || s.isLiked || (x(!0), null == u || u()), await C());
                        }),
                        k = (0, B.F)(),
                        T = (0, m.c)((t) => {
                            if ((t.stopPropagation(), _())) return void t.preventDefault();
                            (d.openAlbumTrailer(s.id), k(o.DomainObjectType.Album, String(s.id)));
                        });
                    return (0, a.jsxs)('div', {
                        className: (0, l.$)(z().root, z().controls, i, { [z().controls_disabled]: !s.isAvailable }),
                        children: [
                            s.isAvailable &&
                                (0, a.jsxs)(a.Fragment, {
                                    children: [
                                        (0, a.jsx)(Y.WithOffline, {
                                            fallback: (0, a.jsx)(D.c, {
                                                size: 'xs',
                                                iconSize: n,
                                                className: (0, l.$)(z().item, z().likeIcon),
                                                isLiked: s.isLiked,
                                                onClick: b,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (e = s.trailer) ? void 0 : e.isAvailable) &&
                                            (0, a.jsx)(Y.WithOffline, {
                                                fallback: (0, a.jsx)(R.k, {
                                                    className: (0, l.$)(z().item, z().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: T,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, a.jsx)('div', {
                                className: (0, l.$)(z().item, z().item_buttonArrow),
                                children: (0, a.jsx)(P.t, { className: g().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                $ = (0, s.PA)((t) => {
                    let {
                            className: e,
                            album: i,
                            playbackBlockId: s,
                            pageId: I,
                            coverClassName: P,
                            playButtonIconSize: w,
                            likeIconSize: B,
                            shouldShowReleaseYear: D,
                            description: R,
                        } = t,
                        Y = (0, k.r)(i.type),
                        O = (0, n.D)(),
                        { from: z } = (0, h.f)({ pageId: I, blockId: s }),
                        [$, F] = (0, r.useState)(!1),
                        U = (0, c.g)(),
                        W = (0, y.Z)(i.url),
                        X = (0, v.P)(),
                        { sendNavigateSearchFeedback: q, sendPlaySearchFeedback: V } = (0, N.z)(),
                        H = (0, d.S)(),
                        {
                            paywall: { modal: G },
                        } = (0, j.g)(),
                        Z = (0, E.N)(),
                        {
                            isPlaying: J,
                            isCurrent: Q,
                            togglePlay: tt,
                        } = (0, A.D)({ playContextParams: { contextData: { type: u.K.Album, meta: { id: i.id }, from: z }, loadContextMeta: !0 } }),
                        te = (0, b.c)({ album: i, callback: W }),
                        ti = (0, b.c)({ album: i, callback: tt }),
                        ta = (0, m.c)((t) => {
                            (null == q || q(), H({ to: o.AppScreen.AlbumScreen }), te(t));
                        }),
                        tl = (0, m.c)(() => {
                            if (!X()) {
                                if (Z) return void G.open();
                                ($ || J || (F(!0), null == V || V()), ti(), J || U());
                            }
                        }),
                        ts = (0, m.c)((t) => {
                            ((0, p.P)(t, g().ripple), ta(t));
                        }),
                        tr = (0, m.c)((t) => {
                            (t.stopPropagation(), ta(t));
                        }),
                        to = i.isAvailable && !i.isCoverRestrictedByContentSettings,
                        tn = (0, r.useCallback)(
                            (t) =>
                                (0, a.jsx)(M.q, {
                                    isAvailable: i.isAvailable,
                                    isCoverAvailable: to,
                                    isDisliked: !1,
                                    coverUri: i.coverUri,
                                    title: i.title,
                                    className: (0, l.$)(g().playButtonCell, P),
                                    alt: ''.concat(Y, ' ').concat(i.title),
                                    radius: 'xs',
                                    ...t,
                                }),
                            [i.coverUri, i.isAvailable, i.title, P, Y, to],
                        ),
                        tc = null == tn ? void 0 : tn({ onPlayButtonClick: tl, isPlaying: J, isCurrent: Q, playButtonIconSize: w }),
                        td = (0, r.useMemo)(
                            () =>
                                i.url && i.isAvailable
                                    ? (0, a.jsx)(f.N, { className: (0, l.$)(g().text, g().titleLink), href: i.url, onClick: tr, children: i.title })
                                    : (0, a.jsx)(x.t, { className: (0, l.$)(g().text, g().titleText), size: 'm', variant: 'div', type: 'text', children: i.title }),
                            [i.isAvailable, i.title, i.url, tr],
                        ),
                        t_ = (0, r.useCallback)(
                            (t, e) => {
                                var l;
                                return (null == (l = i.artists) ? void 0 : l.length)
                                    ? (0, a.jsx)(T.i, { linkClassName: t, captionClassName: e, artists: i.artists, lineClamp: 1, withLink: i.isAvailable })
                                    : null;
                            },
                            [i.artists, i.isAvailable],
                        ),
                        tu = (0, C.L)(() => [i.artistNames, i.title, i.version].filter(Boolean).join(' '));
                    return (0, a.jsxs)(L.C, {
                        ref: O,
                        className: (0, l.$)(g().root, { [g().root_disabled]: !i.isAvailable }, e),
                        'aria-label': tu,
                        onClick: ts,
                        'data-test-id': _.Kq.album.HORIZONTAL_ALBUM_CARD,
                        children: [
                            tc,
                            (0, a.jsx)(S.r, {
                                isDisabled: !i.isAvailable,
                                version: i.version,
                                title: td,
                                artistsComponent: t_,
                                getDescriptionTexts: i.getDescriptionTexts,
                                explicitMarkVariant: i.explicitDisclaimer,
                                likesCount: i.isNonMusic ? i.actualLikesCount : void 0,
                                isLiked: i.isNonMusic ? i.isLiked : void 0,
                                releaseYear: i.isNonMusic && D ? i.year : void 0,
                                description: R,
                            }),
                            (0, a.jsx)(K, { className: g().controlsBar, album: i, likeIconSize: B }),
                        ],
                    });
                });
        },
        47340: (t, e, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 31240)));
        },
        60757: (t, e, i) => {
            'use strict';
            i.d(e, { c: () => l });
            var a = i(58217);
            let l = (t) => {
                let { album: e, callback: i, shouldHistoryBack: l } = t;
                return (0, a.l)({ entity: e, callback: i, modalBehavior: void 0 === l ? void 0 : { shouldHistoryBack: l }, preventDefaultWhenSafe: !0 });
            };
        },
        62270: (t) => {
            t.exports = {
                buttonArrow: 'EntityCard_buttonArrow__ussa7',
                titleLink: 'EntityCard_titleLink__3ucPa',
                titleText: 'EntityCard_titleText___EU9t',
                root: 'EntityCard_root__HNsWx',
                root_disabled: 'EntityCard_root_disabled__qdBaH',
                ripple: 'EntityCard_ripple__iMHNo',
                playButtonCell: 'EntityCard_playButtonCell__AYoR5',
                controlsBarCell: 'EntityCard_controlsBarCell__GpbEX',
                text: 'EntityCard_text__hChwj',
            };
        },
        70441: (t, e, i) => {
            'use strict';
            i.d(e, { q: () => l });
            var a = i(18593);
            let l = (t, e, i) => {
                let l = { type: a.K.Various, meta: { id: t.id }, from: i || '' };
                return (
                    void 0 !== t.albumId && (l = { type: a.K.Album, meta: { id: t.albumId }, from: i || '' }),
                    { contextData: l, queueParams: { entityId: t.id, index: e }, loadContextMeta: !0 }
                );
            };
        },
        76816: (t, e, i) => {
            'use strict';
            i.d(e, { r: () => m });
            var a = i(88800),
                l = i(65724),
                s = i(50987),
                r = i(17392),
                o = i(65840),
                n = i(19696),
                c = i(24767),
                d = i(90224),
                _ = i(34250),
                u = i.n(_);
            let m = (t) => {
                let {
                        isDisliked: e,
                        isDisabled: i,
                        description: _,
                        getDescriptionTexts: m,
                        explicitMarkVariant: C,
                        className: p,
                        version: x,
                        title: b,
                        artistsComponent: k,
                        likesCount: T,
                        isLiked: v,
                        releaseYear: h,
                        titleLineClamp: E = 1,
                    } = t,
                    { formatMessage: y, formatNumber: N } = (0, s.A)(),
                    A = (0, o.L)(() => {
                        let t = null == k ? void 0 : k((0, l.$)(u().text, u().artistLink), (0, l.$)(u().text, u().artistCaption));
                        if (!t && !T) return;
                        let e = (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                        return (0, a.jsxs)('div', {
                            className: u().subtitle,
                            'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_SUBTITLE,
                            children: [
                                'number' == typeof T &&
                                    T > 0 &&
                                    (0, a.jsxs)('div', {
                                        className: u().likesCount,
                                        'aria-label': y({ id: 'entity-names.likes-counter' }, { counter: T }),
                                        'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT,
                                        children: [
                                            (0, a.jsx)(n.t, {
                                                className: u().icon,
                                                variant: v ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, a.jsx)(c.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                'aria-hidden': !0,
                                                'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_TEXT,
                                                children: N(T),
                                            }),
                                        ],
                                    }),
                                !!T && t && e,
                                t,
                                !!h && t && e,
                                (0, a.jsx)(c.t, { variant: 'span', size: 'm', weight: 'medium', children: h }),
                            ],
                        });
                    });
                return (0, a.jsxs)('div', {
                    className: (0, l.$)(u().root, { [u().root_disabled]: i, [u().root_disliked]: e }, p),
                    'data-test-id': r.S7.ENTITY_CARD_ENTITY_META,
                    children: [
                        (0, a.jsxs)('div', {
                            className: u().titleContainer,
                            children: [
                                (0, a.jsxs)(c.t, {
                                    className: (0, l.$)(u().text, u().title, { [u().title_withVersion]: x }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: E,
                                    type: 'text',
                                    'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        b,
                                        x &&
                                            (0, a.jsx)(c.t, {
                                                className: (0, l.$)(u().text, u().version),
                                                size: 'm',
                                                variant: 'div',
                                                type: 'text',
                                                'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_VERSION,
                                                children: ' '.concat(x),
                                            }),
                                    ],
                                }),
                                C && (0, a.jsx)(d.N, { className: u().explicitMark, getDescriptionTexts: m, variant: C }),
                            ],
                        }),
                        _ &&
                            (0, a.jsx)(c.t, {
                                className: (0, l.$)(u().text, u().description),
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                'data-test-id': r.S7.ENTITY_CARD_ENTITY_META_DESCRIPTION,
                                children: _,
                            }),
                        A,
                    ],
                });
            };
        },
    },
    (t) => {
        (t.O(
            0,
            [
                4262, 3089, 3418, 692, 5926, 3776, 1191, 4119, 5213, 6253, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 2837, 9638, 658,
                5200, 1424, 3317, 5847, 2591, 467, 3563, 9004, 763, 2670, 7358,
            ],
            () => t((t.s = 47340)),
        ),
            (_N_E = t.O()));
    },
]);

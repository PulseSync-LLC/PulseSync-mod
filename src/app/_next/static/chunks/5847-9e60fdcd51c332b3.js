(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5847],
    {
        1344: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => o });
            let a = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                o = (e) =>
                    a.reduce((t, i) => {
                        let { queryKey: a, resultKey: o } = i;
                        return ('string' == typeof e[a] && (t[o] = e[a]), t);
                    }, {});
        },
        5407: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => T });
            var a = i(88800),
                o = i(18755),
                l = i(74648),
                n = i(24767),
                s = i(59304),
                r = i(51028),
                c = i.n(r);
            let d = () =>
                (0, a.jsx)(s.$, {
                    message: (0, a.jsx)(n.t, { variant: 'div', size: 'm', className: c().notification, children: (0, a.jsx)(l.A, { id: 'ads.continue-ad' }) }),
                    coverRadius: 's',
                });
            var u = i(29595),
                _ = i(74965),
                f = i(72288);
            let T = () => {
                let { notify: e } = (0, _.l)(),
                    { advert: t } = (0, f.g)();
                return (0, o.c)(() => (t.isAdvertShown && e((0, a.jsx)(d, {}), { containerId: u.u.INFO }), !!t.isAdvertShown));
            };
        },
        9630: (e, t, i) => {
            'use strict';
            i.d(t, { G: () => o, e: () => l });
            var a = i(53548);
            let o = (0, a.createContext)(null);
            function l() {
                return (0, a.useContext)(o);
            }
        },
        12893: (e) => {
            e.exports = {
                collectionLink: 'BaseNotificationLike_collectionLink__HDZIi',
                collectionTitle: 'BaseNotificationLike_collectionTitle__42dz9',
                entityLink: 'BaseNotificationLike_entityLink__PW80J',
                entityTitle: 'BaseNotificationLike_entityTitle__Eyv0h',
                text: 'BaseNotificationLike_text__Jvlq8',
                image: 'BaseNotificationLike_image__8wD5H',
            };
        },
        15077: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => a });
            var a = (function (e) {
                return (
                    (e.ARTIST = 'artist'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.VIBE = 'vibe'),
                    (e.PODCAST = 'podcast'),
                    (e.PODCAST_EPISODE = 'podcast-episode'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.AUDIOBOOK_EPISODE = 'audiobook-episode'),
                    (e.FAIRY_TALE = 'fairy-tale'),
                    (e.CLIP = 'clip'),
                    e
                );
            })({});
        },
        15947: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => s });
            var a = i(33580),
                o = i(28166),
                l = i(97261);
            let n = [a.cy.HTTP, a.cy.HTTPS, a.cy.MAILTO, a.cy.TEL, o.Lz],
                s = (e, t, i) => {
                    let s;
                    try {
                        s = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let r = (0, a.Rj)(e, { allowedProtocols: new Set([...n, s.protocol]), baseUrl: s.href });
                    return r.isAllowed
                        ? r.url.protocol === o.Lz
                            ? { type: l.I.DEEPLINK, href: e }
                            : '_blank' !== i && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(r.url, s)
                              ? { type: l.I.INTERNAL, href: e }
                              : { type: l.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16704: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => f });
            var a = i(88800),
                o = i(84961),
                l = i(53548),
                n = i(50987),
                s = i(52104),
                r = i(17392),
                c = i(18755),
                d = i(31006),
                u = i(19696);
            let _ = (0, o.PA)((e) => {
                    let {
                            iconSize: t,
                            className: i,
                            size: o,
                            variant: l = 'default',
                            isPlaying: _ = !1,
                            onClick: f,
                            iconClassName: T,
                            disabled: I,
                            color: A,
                            buttonVariant: O = 'text',
                            children: E,
                            radius: m = 'round',
                            withHover: L,
                            withRipple: p = !1,
                            ariaDescribedBy: N,
                            forwardRef: S,
                            tabIndex: R,
                            ariaHidden: C,
                            shouldSendAnalyticsOnPlayClick: v,
                        } = e,
                        b = (0, s.g)(),
                        { formatMessage: y } = (0, n.A)(),
                        x = ''.concat(_ ? 'pause' : 'play').concat('filled' === l ? '_filled' : ''),
                        k = _ ? r.S7.PAUSE_BUTTON : r.S7.PLAY_BUTTON,
                        h = y(_ ? { id: 'player-actions.pause' } : { id: 'player-actions.play' }),
                        P = (0, c.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == f || f(e), v && !_ && b());
                        });
                    return (0, a.jsx)(d.t, {
                        className: i,
                        variant: O,
                        color: A,
                        radius: m,
                        size: o,
                        flexIcon: !0,
                        withRipple: p,
                        'aria-label': h,
                        onClick: P,
                        icon: (0, a.jsx)(u.t, { variant: x, size: t, className: T }),
                        disabled: I,
                        withHover: L,
                        'aria-describedby': N,
                        ref: S,
                        tabIndex: R,
                        'aria-hidden': C,
                        'data-test-id': k,
                        children: E,
                    });
                }),
                f = (0, l.forwardRef)((e, t) => (0, a.jsx)(_, { forwardRef: t, ...e }));
        },
        27506: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => a });
            var a = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), e);
            })({});
        },
        28166: (e, t, i) => {
            'use strict';
            i.d(t, { Lz: () => a, ov: () => o });
            let a = ''.concat('yandexmusic', ':'),
                o = ''.concat(a, '//');
        },
        29595: (e, t, i) => {
            'use strict';
            i.d(t, { u: () => a });
            var a = (function (e) {
                return (
                    (e.INFO = 'INFO'),
                    (e.WEB_VIEW_INFO = 'WEB_VIEW_INFO'),
                    (e.ERROR = 'ERROR'),
                    (e.IMPORTANT = 'IMPORTANT'),
                    (e.PRODUCT_WITHOUT_RECOMMENDATION = 'PRODUCT_WITHOUT_RECOMMENDATION'),
                    (e.FULLSCREEN_INFO = 'FULLSCREEN_INFO'),
                    (e.FULLSCREEN_ERROR = 'FULLSCREEN_ERROR'),
                    (e.AD_INFO = 'AD_INFO'),
                    e
                );
            })({});
        },
        38860: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => l });
            var a = i(53548),
                o = i(41168);
            let l = () => (0, a.useContext)(o.P);
        },
        41168: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => a });
            let a = (0, i(53548).createContext)(null);
        },
        42729: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => L });
            var a = i(88800),
                o = i(65724),
                l = i(84961),
                n = i(53548),
                s = i(17392),
                r = i(18755),
                c = i(12737),
                d = i(24767),
                u = i(50987),
                _ = i(74648),
                f = i(15077),
                T = i(72288),
                I = i(81877),
                A = i(91292),
                O = i(59304),
                E = i(12893),
                m = i.n(E);
            let L = (0, l.PA)((e) => {
                let {
                        closeToast: t,
                        entityVariant: i,
                        entityUrl: l,
                        collectionUrl: E,
                        entityTitle: L,
                        coverUri: p,
                        customCover: N,
                        isLiked: S,
                        className: R,
                        withLink: C = !0,
                    } = e,
                    { fullscreenPlayer: v, fullscreenVideoPlayer: b } = (0, T.g)(),
                    y = i === f.c.ARTIST,
                    x = (() => {
                        let { formatMessage: e } = (0, u.A)();
                        return (0, n.useCallback)(
                            (t) => {
                                let { entityVariant: i, values: o, entityTitle: l } = t;
                                switch (i) {
                                    case f.c.VIBE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.my-vibe-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-added-to-collection-aria-label' }),
                                        };
                                    case f.c.TRACK:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.track-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.track-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PLAYLIST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.playlist-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.playlist-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.ALBUM:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.album-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.album-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.FAIRY_TALE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.fairytale-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.fairytale-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.ARTIST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.artist-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.artist-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PODCAST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.podcast-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.podcast-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PODCAST_EPISODE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.podcast-episode-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.podcast-episode-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.AUDIOBOOK:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.audiobook-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.audiobook-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.AUDIOBOOK_EPISODE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.audiobook-episode-added-to-shelf', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.audiobook-episode-added-to-shelf-aria-label' }, { entity: l }),
                                        };
                                    case f.c.CLIP:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.clip-added-to-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.clip-added-to-collection-aria-label' }, { entity: l }),
                                        };
                                }
                            },
                            [e],
                        );
                    })(),
                    k = (() => {
                        let { formatMessage: e } = (0, u.A)();
                        return (0, n.useCallback)(
                            (t) => {
                                let { entityVariant: i, values: o, entityTitle: l } = t;
                                switch (i) {
                                    case f.c.VIBE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.my-vibe-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.my-vibe-removed-from-collection-aria-label' }),
                                        };
                                    case f.c.TRACK:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.track-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.track-removed-to-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PLAYLIST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.playlist-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.playlist-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.ALBUM:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.album-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.album-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.FAIRY_TALE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.fairytale-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.fairytale-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.ARTIST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.artist-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.artist-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PODCAST:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.podcast-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.podcast-remove-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.PODCAST_EPISODE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.podcast-episode-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.podcast-episode-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.AUDIOBOOK:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.audiobook-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.audiobook-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                    case f.c.AUDIOBOOK_EPISODE:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.audiobook-episode-removed-from-shelf', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.audiobook-episode-removed-from-shelf-aria-label' }, { entity: l }),
                                        };
                                    case f.c.CLIP:
                                        return {
                                            caption: (0, a.jsx)(_.A, { id: 'notifications-info.clip-removed-from-collection', values: o }),
                                            ariaLabel: e({ id: 'notifications-info.clip-removed-from-collection-aria-label' }, { entity: l }),
                                        };
                                }
                            },
                            [e],
                        );
                    })(),
                    h = (0, r.c)(() => {
                        (v.isOpened && v.close(), b.modal.isOpened && b.modal.close());
                    }),
                    P = (0, n.useMemo)(
                        () =>
                            l && L && C
                                ? (0, a.jsx)(A.N, {
                                      className: m().entityLink,
                                      href: l,
                                      onClick: h,
                                      children: (0, a.jsxs)(d.t, {
                                          className: m().entityTitle,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', L, '\xa0'],
                                      }),
                                  })
                                : L
                                  ? (0, a.jsxs)(d.t, {
                                        className: m().entityTitle,
                                        variant: 'span',
                                        type: 'controls',
                                        size: 'm',
                                        lineClamp: 1,
                                        title: L,
                                        children: ['\xa0', L, '\xa0'],
                                    })
                                  : void 0,
                        [L, l, h, C],
                    ),
                    D = (0, n.useMemo)(() => {
                        let e = {
                            entity: P,
                            collection: (e) =>
                                C
                                    ? (0, a.jsx)(A.N, {
                                          className: m().collectionLink,
                                          href: E,
                                          onClick: h,
                                          children: (0, a.jsxs)(d.t, {
                                              className: m().collectionTitle,
                                              variant: 'span',
                                              type: 'controls',
                                              size: 'm',
                                              lineClamp: 1,
                                              children: ['\xa0', e, '\xa0'],
                                          }),
                                      })
                                    : (0, a.jsxs)(d.t, {
                                          className: m().collectionTitle,
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          lineClamp: 1,
                                          children: ['\xa0', e, '\xa0'],
                                      }),
                        };
                        return S ? x({ entityVariant: i, values: e, entityTitle: L }) : k({ entityVariant: i, values: e, entityTitle: L });
                    }, [E, i, h, S, P, L, x, k, C]);
                return (0, a.jsx)(O.$, {
                    className: (0, o.$)(m().root, R),
                    message: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(c.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': D.ariaLabel }) }),
                            (0, a.jsx)(d.t, {
                                className: m().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                'data-test-id': s.S7.BASE_NOTIFICATION_LIKE_TEXT,
                                'aria-hidden': !0,
                                children: D.caption,
                            }),
                        ],
                    }),
                    cover: null != N ? N : (0, a.jsx)(I.B, { className: m().image, src: p, size: 100, fit: 'cover', alt: L, withAvatarReplace: !0 }),
                    coverRadius: y ? 'round' : 's',
                    closeToast: t,
                });
            });
        },
        44230: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => o, g: () => l });
            var a = i(53548);
            let o = (0, a.createContext)({
                    contentRef: null,
                    defaultLayoutRef: null,
                    contentRootRef: null,
                    contentScrollRef: null,
                    sideBannerRef: null,
                    playlistStickyFiltersRef: null,
                    playlistStaticFiltersRef: null,
                    compositePlayerBarRef: null,
                    paywallRef: null,
                    setDefaultLayoutRef: () => {},
                    setContentRef: () => {},
                    setContentRootRef: () => {},
                    setSideBannerRef: () => {},
                    setContentScrollRef: () => {},
                    setPlaylistStickyFiltersRef: () => {},
                    setPlaylistStaticFiltersRef: () => {},
                    setCompositePlayerBarRef: () => {},
                    setPaywallRef: () => {},
                }),
                l = () => (0, a.useContext)(o);
        },
        46079: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = (0, i(53548).createContext)({ isPrefetchDisabled: !0, isPrefetchOnHover: !1 });
        },
        49397: (e) => {
            e.exports = { root: 'BaseNotificationError_root__FfGUZ', message: 'BaseNotificationError_message___W_xy' };
        },
        49738: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => O });
            var a = i(88800),
                o = i(65724),
                l = i(84961),
                n = i(53548),
                s = i(50987),
                r = i(80822),
                c = i(46640),
                d = i(17392),
                u = i(10889),
                _ = i(31006),
                f = i(19696),
                T = i(90958),
                I = i.n(T);
            let A = (0, l.PA)((e) => {
                    let {
                            className: t,
                            variant: i = 'text',
                            iconSize: l,
                            isLiked: n = !1,
                            onClick: T,
                            iconClassName: A,
                            withRipple: O = !1,
                            size: E = 's',
                            forwardRef: m,
                            children: L,
                            color: p,
                            disabled: N = !1,
                            'aria-label': S,
                        } = e,
                        R = (0, c.D)(),
                        { formatMessage: C } = (0, s.A)(),
                        {
                            scaleAnimation: v,
                            unscaleAnimation: b,
                            handleAnimationEnd: y,
                            handleClick: x,
                        } = (0, u.C)({
                            shouldStartFromUnscale: n,
                            onClick: (e) => {
                                (null == T || T(e), R({ actionType: n ? r.ActionType.Unlike : r.ActionType.Like, userInteractionType: r.UserInteractionType.Tap }));
                            },
                        }),
                        k = n ? 'liked' : 'like';
                    return (0, a.jsx)(_.t, {
                        className: (0, o.$)(I().root, { [I().animation_scaled]: v, [I().animation_unscaled]: b }, t),
                        color: p,
                        onAnimationEnd: y,
                        withRipple: O,
                        variant: i,
                        size: E,
                        radius: 'xxxl',
                        'aria-label': S || C({ id: 'interface-actions.like' }),
                        'aria-pressed': n,
                        onClick: x,
                        icon: (0, a.jsx)(f.t, { size: l, className: (0, o.$)(I().icon, A), variant: k }),
                        ref: m,
                        disabled: N,
                        'data-test-id': d.S7.LIKE_BUTTON,
                        children: L,
                    });
                }),
                O = (0, n.forwardRef)((e, t) => (0, a.jsx)(A, { forwardRef: t, ...e }));
        },
        51028: (e) => {
            e.exports = { notification: 'NotificationAd_notification__DNmdu' };
        },
        53580: (e) => {
            e.exports = {
                root: 'BaseNotification_root__FwcCd',
                message: 'BaseNotification_message__hjf_Z',
                message_withCover: 'BaseNotification_message_withCover__AoMQT',
                cover: 'BaseNotification_cover__vpBEb',
                controls: 'BaseNotification_controls__wl3PO',
                icon: 'BaseNotification_icon__WfvV3',
                button: 'BaseNotification_button__Ovwwo',
            };
        },
        55693: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => n });
            var a = i(53548),
                o = i(2111),
                l = i(91087);
            let n = () => {
                let { sendSearchFeedback: e, id: t, type: i, blockPosition: n, position: s } = (0, a.useContext)(l.N) || {};
                if (void 0 === t || void 0 === i || void 0 === n || void 0 === s) return {};
                let r = null == e ? void 0 : e.bind(null, { feedbackType: o.n.LIKE, id: t, type: i, blockPosition: n, position: s });
                return {
                    sendLikeSearchFeedback: r,
                    sendNavigateSearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: o.n.NAVIGATE, id: t, type: i, blockPosition: n, position: s }),
                    sendPlaySearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: o.n.PLAY, id: t, type: i, blockPosition: n, position: s }),
                };
            };
        },
        59304: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => _ });
            var a = i(88800),
                o = i(65724),
                l = i(53548),
                n = i(17392),
                s = i(31006),
                r = i(19696),
                c = i(15757),
                d = i(53580),
                u = i.n(d);
            let _ = (e) => {
                // for PulseSync: BEGIN accept custom children in native notifications
                let {
                    message: t,
                    closeToast: i,
                    cover: d,
                    coverRadius: _,
                    className: f,
                    coverClassName: T,
                    closeButton: I,
                    withDefaultCloseButton: A = !0,
                    children: pulseSyncChildren,
                } = e;
                // for PulseSync: END accept custom children in native notifications
                return (0, a.jsxs)(c.t, {
                    radius: 'xl',
                    className: (0, o.$)(u().root, f),
                    'data-test-id': n.S7.NOTIFICATION,
                    children: [
                        (0, a.jsxs)('div', {
                            className: (0, o.$)(u().message, { [u().message_withCover]: (0, l.isValidElement)(d) }),
                            'data-test-id': n.S7.NOTIFICATION_TEXT,
                            children: [
                                (0, l.isValidElement)(d) &&
                                    (0, a.jsx)(c.t, {
                                        className: (0, o.$)(u().cover, T),
                                        radius: _,
                                        'data-test-id': n.S7.NOTIFICATION_COVER,
                                        'aria-hidden': !0,
                                        children: d,
                                    }),
                                t,
                                // for PulseSync: BEGIN render custom children in native notifications
                                ...(pulseSyncChildren ? pulseSyncChildren : []),
                                // for PulseSync: END render custom children in native notifications
                            ],
                        }),
                        i &&
                            A &&
                            (0, a.jsx)('div', {
                                className: u().controls,
                                children: (0, a.jsx)(s.t, {
                                    variant: 'text',
                                    color: 'secondary',
                                    withRipple: !1,
                                    onClick: i,
                                    className: u().button,
                                    icon: (0, a.jsx)(r.t, { className: u().icon, size: 'xs', variant: 'close' }),
                                    'aria-hidden': !0,
                                    'data-test-id': n.S7.NOTIFICATION_CLOSE_BUTTON,
                                }),
                            }),
                        I,
                    ],
                });
            };
        },
        64284: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => a });
            var a = (function (e) {
                return (
                    (e.TRACK = 'track'),
                    (e.TRACK_LIST = 'track_list'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.RUP = 'rup'),
                    (e.MAIN = 'main'),
                    (e.RADIO = 'radio'),
                    (e.DISCOGRAPHY = 'discography'),
                    (e.CAROUSEL = 'carousel'),
                    (e.ALBUMS = 'albums'),
                    (e.COMPILATIONS = 'compilations'),
                    (e.PLAYLISTS = 'playlists'),
                    (e.ARTISTS = 'artists'),
                    (e.CLIPS = 'clips'),
                    (e.BLOCK = 'block'),
                    (e.DISCOVERY = 'discovery'),
                    (e.SIMILAR = 'similar'),
                    (e.SEARCH = 'search'),
                    (e.HISTORY = 'history'),
                    (e.DEFAULT = 'default'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.FILTERED = 'filtered'),
                    (e.SUGGESTED = 'suggested'),
                    (e.TRAILER = 'trailer'),
                    (e.DONATY = 'donaty'),
                    (e.BEST_RESULTS = 'best_results'),
                    (e.OPEN_BEST_RESULTS = 'open_best_results'),
                    (e.WHEEL = 'wheel'),
                    (e.Q2V = 'q2v'),
                    (e.VIBE_CONTEXT_MENU = 'context_share'),
                    (e.SHARED_VIBE = 'shared_wave'),
                    (e.WAVE_FOR_TWO = 'wave_for_two'),
                    (e.LIKED_WAVES = 'liked_waves'),
                    (e.BUY_SUBSCRIPTION_BUTTON = 'buy_subscription_button'),
                    e
                );
            })({});
        },
        66943: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => d });
            var a = i(88800),
                o = i(65724),
                l = i(12737),
                n = i(24767),
                s = i(59304),
                r = i(49397),
                c = i.n(r);
            let d = (e) => {
                let { error: t, closeToast: i, className: r } = e;
                return (0, a.jsx)(s.$, {
                    className: (0, o.$)(c().root, r),
                    message: (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)(l.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, a.jsx)(n.t, { className: c().message, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                    closeToast: i,
                });
            };
        },
        74965: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var a = i(53548),
                o = i(95232),
                l = i(29595);
            let n = {
                    [l.u.INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.WEB_VIEW_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !1 },
                    [l.u.AD_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.FULLSCREEN_INFO]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.FULLSCREEN_ERROR]: { autoClose: 2e3, closeOnClick: !1, pauseOnHover: !0, draggable: !1, single: !0 },
                    [l.u.IMPORTANT]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                    [l.u.PRODUCT_WITHOUT_RECOMMENDATION]: { closeOnClick: !1, draggable: !1, single: !1, important: !0 },
                },
                s = () => ({
                    notify: (0, a.useCallback)((e, t) => {
                        let { containerId: i, ...a } = t;
                        return (0, o.E)({ message: e, options: { ...n[i], containerId: i, ...a } });
                    }, []),
                    dismiss: o.X,
                });
        },
        78940: (e, t, i) => {
            'use strict';
            (i.d(t, { Z: () => r }), i(30282));
            var a = i(58390),
                o = i(18755),
                l = i(67174),
                n = i(15947),
                s = i(97261);
            let r = (e) => {
                let t = (0, a.useRouter)(),
                    { href: i, target: r } = (0, l.u)(e);
                return (0, o.c)((e) => {
                    let a = (0, n.U)(i, window.location.href, r);
                    if (!a) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (a.type === s.I.EXTERNAL || a.type === s.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: i } = (0, l.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, i);
                              })(a.href)
                            : t.push(a.href));
                });
            };
        },
        81877: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => r });
            var a = i(88800),
                o = i(53548),
                l = i(17392),
                n = i(74402);
            let s = (e) => {
                    let { isAvailable: t = !0, className: i, fallbackIconSize: o, forwardRef: s, ...r } = e;
                    return t
                        ? (0, a.jsx)(n._, { ref: s, className: i, fallbackIconSize: o, ...r, 'data-test-id': l.S7.ENTITY_COVER_IMAGE })
                        : (0, a.jsx)(n.A, { className: i, iconSize: o, iconVariant: 'unavailable', 'data-test-id': l.S7.ENTITY_COVER_FALLBACK_IMAGE });
                },
                r = (0, o.forwardRef)((e, t) => (0, a.jsx)(s, { forwardRef: t, ...e }));
        },
        84384: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => u });
            var a = i(53548);
            i(30282);
            var o = i(21646),
                l = i(58390),
                n = i(64284),
                s = i(18593),
                r = i(98427),
                c = i(1344);
            let d = [n.U.TRAILER],
                u = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                i = null == e ? void 0 : e.blockId,
                                l = null == e ? void 0 : e.pageEntityId,
                                { screen: n, block: s } = (0, o.j)(),
                                r = null == n ? void 0 : n.pageIdForFrom,
                                c = null == n ? void 0 : n.mainObjectId,
                                d = null == s ? void 0 : s.blockId;
                            return (0, a.useMemo)(() => ({ pageId: null != t ? t : r, blockId: null != i ? i : d, pageEntityId: null != l ? l : c }), [i, d, t, l, r, c]);
                        })(e),
                        i = ((e) => {
                            let { pageId: t, blockId: i } = e;
                            return (0, a.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), i && e.push(i.toLowerCase()), e.push('default'), e.join('-'));
                            }, [i, t]);
                        })(t),
                        n = ((e) => {
                            let { pageId: t, blockId: i, pageEntityId: o, contextType: n, contextId: u, utmForPageIds: _ } = e,
                                f = (0, l.useSearchParams)();
                            return (0, a.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: i, pageEntityId: a, utmForPageIds: o, contextId: l, contextType: n, blockId: u } = e,
                                            _ = t && Object.fromEntries(t),
                                            f = ((e) => {
                                                switch (e) {
                                                    case r.b.ALBUM:
                                                    case r.b.PROMOLANDING_ALBUM:
                                                    case r.b.AUDIOBOOK:
                                                    case r.b.PODCAST:
                                                        return s.K.Album;
                                                    case r.b.ARTIST:
                                                    case r.b.ARTIST_TRACKS:
                                                    case r.b.ARTIST_ALBUMS:
                                                    case r.b.ARTIST_DISCOGRAPHY:
                                                        return s.K.Artist;
                                                    case r.b.PLAYLIST:
                                                        return s.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(i);
                                        return !f || !_ || !a || d.includes(u)
                                            ? null
                                            : (Array.isArray(o) ? o.map((e) => String(e)).includes(String(a)) : !!l && f === n && String(l) === String(a)) && _
                                              ? (0, c.Z)(_)
                                              : null;
                                    })({ searchParams: f, pageId: t, pageEntityId: o, utmForPageIds: _, contextId: u, contextType: n, blockId: i }),
                                [f, t, o, u, n, i, _],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, a.useMemo)(() => ({ from: i, utmLink: n || void 0 }), [i, n]);
                };
        },
        90958: (e) => {
            e.exports = {
                animation_scaled: 'LikeButton_animation_scaled___NgPW',
                scale: 'LikeButton_scale__Gv0fD',
                animation_unscaled: 'LikeButton_animation_unscaled__YdYoQ',
                unscale: 'LikeButton_unscale__4Kprg',
            };
        },
        91087: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => a });
            let a = (0, i(53548).createContext)(null);
        },
        91292: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => f });
            var a = i(88800),
                o = i(53548),
                l = i(12389),
                n = i.n(l),
                s = i(18755),
                r = i(59583),
                c = i(46079),
                d = i(67174);
            let u = (e) => {
                    let [t, i] = (0, o.useState)(!1),
                        l = (0, s.c)(() => {
                            i(!0);
                        });
                    return (0, a.jsx)(n(), { prefetch: t, ...e, onMouseEnter: l });
                },
                _ = (e) => {
                    let { forwardedRef: t, href: i, component: l, ...s } = e,
                        { isPrefetchDisabled: _, isPrefetchOnHover: f } = (0, o.useContext)(c.j),
                        { href: T, target: I, rel: A } = (0, d.u)(null != i ? i : ''),
                        O = (0, o.isValidElement)(l)
                            ? l
                            : (function (e, t, i) {
                                  return e ? (t ? (0, a.jsx)(n(), { prefetch: !1 }) : i ? (0, a.jsx)(u, { href: e }) : (0, a.jsx)(n(), {})) : (0, a.jsx)('a', {});
                              })(i, _, f);
                    return (0, a.jsx)(r.N, { ref: t, component: O, href: i ? T : void 0, target: I, rel: A, ...s });
                },
                f = (0, o.forwardRef)((e, t) => (0, a.jsx)(_, { ...e, forwardedRef: t }));
        },
        93091: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var a = i(88800),
                o = i(74648),
                l = i(17392),
                n = i(19696),
                s = i(42551);
            let r = (e) => {
                let { isLiked: t, onClick: i, disabled: r, className: c, iconClassName: d } = e;
                return (0, a.jsx)(s.Dr, {
                    className: c,
                    onClick: i,
                    disabled: r,
                    icon: (0, a.jsx)(n.t, { className: d, variant: t ? 'liked' : 'like', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    'data-test-id': l.S7.CONTEXT_MENU_LIKE_BUTTON,
                    children: (0, a.jsx)(o.A, { id: 'interface-actions.like' }),
                });
            };
        },
        95210: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => l });
            var a = i(53548),
                o = i(38860);
            let l = (e) => {
                let t = (0, a.useRef)(!1),
                    i = (0, o.z)();
                (0, a.useEffect)(() => {
                    (e && (null == i || i.disable(), (t.current = !0)), !e && t.current && (null == i || i.enable(), (t.current = !1)));
                }, [e, i]);
            };
        },
        97261: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => a });
            var a = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        98427: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => a });
            var a = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
    },
]);

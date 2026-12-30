(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6076],
    {
        202: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => s });
            var i = a(39499),
                l = a(18755);
            let s = (e) => {
                let { format: t, onSuccess: a, onError: s } = e;
                return {
                    startClipboardWrite: (0, l.c)(() => {
                        let e = () => void 0,
                            l = () => void 0,
                            n = !1,
                            r = new Promise((t, a) => {
                                ((e = t), (l = a));
                            }),
                            o = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == a || a());
                                } catch (e) {
                                    n || null == s || s(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await r], { type: 'text/plain' }))() }));
                        return {
                            copy: (a) => (e(t(a)), o),
                            cancel: () => {
                                ((n = !0), l(new i.t('Clipboard write cancelled')));
                            },
                        };
                    }),
                };
            };
        },
        408: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => c });
            var i = a(45144),
                l = a(47618),
                s = a(53548),
                n = a(49176),
                r = a(9519);
            class o extends i.uN {}
            (0, r._)(o, 'activators', [
                {
                    eventName: 'onKeyDown',
                    handler: (e) => {
                        let { nativeEvent: t } = e;
                        return (!(t.target instanceof HTMLElement) || 'button' !== t.target.tagName.toLowerCase()) && t.code === n.v.ENTER;
                    },
                },
            ]);
            let c = () => {
                let [e, t] = (0, s.useState)(null),
                    a = (0, s.useCallback)((e) => {
                        let { active: a } = e;
                        t(a.id);
                    }, []);
                return {
                    activeId: e,
                    handleDragStart: a,
                    handleDragCancel: (0, s.useCallback)(() => {
                        t(null);
                    }, []),
                    sensors: (0, i.FR)(
                        (0, i.MS)(i.cA, { activationConstraint: { distance: { y: 1 }, tolerance: 5 } }),
                        (0, i.MS)(i.IG, { activationConstraint: { delay: 250, tolerance: 5 } }),
                        (0, i.MS)(o, { coordinateGetter: l.JR, keyboardCodes: { start: [n.v.ENTER], cancel: [n.v.ESCAPE], end: [n.v.ENTER] } }),
                    ),
                };
            };
        },
        639: (e) => {
            e.exports = { icon: 'NotificationHtmlCodeCopied_icon__qJMbi', message: 'NotificationHtmlCodeCopied_message__ivRvX' };
        },
        776: (e) => {
            e.exports = {
                root: 'TrackModalLyrics_root__JABJp',
                title: 'TrackModalLyrics_title__zjWl_',
                button: 'TrackModalLyrics_button__YqxIm',
                lyrics: 'TrackModalLyrics_lyrics__naoEF',
            };
        },
        777: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => y });
            var i = a(88800),
                l = a(84961),
                s = a(50987),
                n = a(74648),
                r = a(17392),
                o = a(18755),
                c = a(19696),
                d = a(42551),
                u = a(38769),
                _ = a(4370),
                m = a(95210),
                p = a(72288),
                v = a(98953),
                x = a(18130),
                C = a(93091),
                h = a(74064);
            let y = (0, l.PA)((e) => {
                let { onOpenChange: t, open: a, placement: l, isFullscreenMobile: y = !1, icon: g, size: b, clip: A, ...f } = e,
                    { currentClipInfo: T, settings: N, user: j } = (0, p.g)(),
                    { formatMessage: L } = (0, s.A)(),
                    { shareLink: S, pathname: k } = (0, x.b)(_.Z.video.href, { query: { ids: String(A.clipId) } }),
                    I = y || N.isMobile;
                (0, m.N)(a);
                let E = (0, u.K)(A),
                    M = (0, o.c)(() => {
                        (T.setClipId(A.clipId), T.modal.open());
                    }),
                    P = { variant: v.Y.CLIP, id: A.clipId, title: A.title, path: k };
                return (0, i.jsxs)(d.W1, {
                    isMobile: I,
                    placement: l,
                    offsetOptions: -10,
                    open: a,
                    onOpenChange: t,
                    icon: g,
                    size: b,
                    containerDataTestId: r.Kq.clip.CLIP_CONTEXT_MENU,
                    ariaLabel: L({ id: 'interface-actions.context-menu' }),
                    variant: 'text',
                    ...f,
                    children: [
                        (0, i.jsx)(C.T, { onClick: E, isLiked: A.isLiked, disabled: !j.isAuthorized }),
                        (0, i.jsx)(h.H, { shareLink: S, entityMeta: P }),
                        (0, i.jsx)(d.Dr, {
                            onClick: M,
                            icon: (0, i.jsx)(c.t, { variant: 'info', size: 'xxs' }),
                            'data-test-id': r.Kq.clip.CLIP_CONTEXT_MENU_ABOUT_TRACK_BUTTON,
                            children: (0, i.jsx)(n.A, { id: 'track-modal.clip-title' }),
                        }),
                    ],
                });
            });
        },
        1401: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => c });
            var i = a(88800),
                l = a(19696),
                s = a(15077),
                n = a(42729),
                r = a(14307),
                o = a.n(r);
            let c = (e) => {
                let { vibe: t, closeToast: a } = e;
                return (0, i.jsx)(n.O, {
                    className: o().root,
                    closeToast: a,
                    entityVariant: s.c.VIBE,
                    customCover: (0, i.jsx)(l.t, { className: o().icon, variant: 'vibe', size: 'xxs' }),
                    collectionUrl: '/collection',
                    isLiked: t.isLiked,
                });
            };
        },
        1425: (e) => {
            e.exports = { image: 'FamilyInviteStepSuccess_image__kDBnc', image_mobile: 'FamilyInviteStepSuccess_image_mobile__PyiXK' };
        },
        1500: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => _ });
            var i = a(88800),
                l = a(50987),
                s = a(80822),
                n = a(7600),
                r = a(17392),
                o = a(18755),
                c = a(31006),
                d = a(4370),
                u = a(78940);
            let _ = (e) => {
                let { isBlock: t = !0, onButtonClick: a } = e,
                    { formatMessage: _ } = (0, l.A)(),
                    m = (0, u.Z)(d.Z.collectionVibeRooms.href),
                    p = (0, n.S)(),
                    v = (0, o.c)(() => {
                        (m(), null == a || a(), p({ to: s.AppScreen.MultivibeScreen }));
                    });
                return (0, i.jsx)(c.t, {
                    color: 'secondary',
                    size: 'default',
                    onClick: v,
                    radius: 'xxxl',
                    isBlock: t,
                    'data-test-id': r.Kq.multivibe.MULTIVIBE_GO_TO_COLLECTION_BUTTON,
                    children: _({ id: 'multivibe.go-to-collection-button-text' }),
                });
            };
        },
        3005: (e) => {
            e.exports = {
                root: 'Paywall_root__XE_NC',
                section: 'Paywall_section__Y30nd',
                section_faq: 'Paywall_section_faq__43qaB',
                overlayScroll_desktop: 'Paywall_overlayScroll_desktop__P46WF',
            };
        },
        3146: (e) => {
            e.exports = {
                root: 'TopSectionRUFamilyOffer_root__ttMJK',
                main: 'TopSectionRUFamilyOffer_main___eUj8',
                logo: 'TopSectionRUFamilyOffer_logo__p5tOO',
                logoWrap: 'TopSectionRUFamilyOffer_logoWrap__6UZ9F',
                moreInfoChildren: 'TopSectionRUFamilyOffer_moreInfoChildren__R1KUC',
                title: 'TopSectionRUFamilyOffer_title__ZQb6e',
                subtitle: 'TopSectionRUFamilyOffer_subtitle__kADi2',
                video: 'TopSectionRUFamilyOffer_video__qI7Fa',
                buySubscriptionBlock: 'TopSectionRUFamilyOffer_buySubscriptionBlock___9pDB',
                textBlock: 'TopSectionRUFamilyOffer_textBlock__O_tTl',
                goHomeLink: 'TopSectionRUFamilyOffer_goHomeLink__dMPtg',
            };
        },
        4795: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => s });
            var i = a(72288),
                l = a(97956);
            let s = () => {
                var e, t;
                let {
                    user: a,
                    settings: { browserInfo: s },
                    experiments: n,
                } = (0, i.g)();
                return (
                    !(null == s ? void 0 : s.isTouch) &&
                    a.isAuthorized &&
                    !a.hasPlus &&
                    (null == (t = n.getExperiment(l.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        4826: (e) => {
            e.exports = { root: 'DisclaimerModal_root__l96Bq', overlay: 'DisclaimerModal_overlay__5w3NO', content: 'DisclaimerModal_content__rPx5x' };
        },
        4963: (e) => {
            e.exports = {
                root: 'TrackModalAlbumShimmer_root__iGoUU',
                title: 'TrackModalAlbumShimmer_title__2jt8z',
                coverBlock: 'TrackModalAlbumShimmer_coverBlock__PQFDQ',
                cover: 'TrackModalAlbumShimmer_cover__AI0zt',
                linkBlock: 'TrackModalAlbumShimmer_linkBlock__yBLL4',
                link: 'TrackModalAlbumShimmer_link__7_gHs',
                description: 'TrackModalAlbumShimmer_description__63Pnt',
            };
        },
        5045: (e) => {
            e.exports = {
                root: 'MainSectionDesktop_root__MjgTL',
                headingContainer: 'MainSectionDesktop_headingContainer__IaoRT',
                contentContainer: 'MainSectionDesktop_contentContainer__L4OlR',
            };
        },
        5276: (e) => {
            e.exports = { root: 'SyncLyrics_root__6KZg4', content: 'SyncLyrics_content__lbkWP' };
        },
        5295: (e, t, a) => {
            'use strict';
            a.d(t, { e: () => l });
            var i = a(54683);
            let l = (e, t, a) => {
                let l = null != t ? t : i.wT,
                    s = null != a ? a : i.by,
                    n = (0, i.de)((0, i.aq)(e), l, s),
                    r = Math.round(255 * n[0]),
                    o = Math.round(255 * n[1]),
                    c = Math.round(255 * n[2]);
                return 'rgb('.concat(r, ', ').concat(o, ', ').concat(c, ')');
            };
        },
        5706: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(80629);
            let l = (e) => e === i.S.TRACK || e === i.S.MUSIC;
        },
        6133: (e) => {
            e.exports = {
                content: 'MusicSectionDesktop_content__uCWAp',
                card: 'MusicSectionDesktop_card__YurZs',
                logo_ru: 'MusicSectionDesktop_logo_ru__Tiwfx',
                logo_en: 'MusicSectionDesktop_logo_en__dbYCi',
            };
        },
        6252: (e) => {
            e.exports = {
                icon: 'SyncLyricsButton_icon__m0Gdk',
                icon_active: 'SyncLyricsButton_icon_active__6WcWG',
                animation_scaled: 'SyncLyricsButton_animation_scaled__vwsc_',
                scale: 'SyncLyricsButton_scale__FGAYV',
                animation_unscaled: 'SyncLyricsButton_animation_unscaled__eM1Wb',
                unscale: 'SyncLyricsButton_unscale__ceLQu',
            };
        },
        6489: (e) => {
            e.exports = {
                root: 'MultivibeModalTextBlock_root__6narg',
                title: 'MultivibeModalTextBlock_title___y6xs',
                title_withSubtitle: 'MultivibeModalTextBlock_title_withSubtitle__LrAqj',
                subtitle: 'MultivibeModalTextBlock_subtitle__IAqG4',
                description: 'MultivibeModalTextBlock_description__ffMAv',
            };
        },
        6554: (e) => {
            e.exports = { root: 'MainCardMobile_root__AXTwk', image: 'MainCardMobile_image__DZHrE', text: 'MainCardMobile_text__rli4d' };
        },
        6858: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => l });
            var i = a(18593);
            function l(e) {
                return (null == e ? void 0 : e.data.type) === i.K.Album;
            }
        },
        6930: (e) => {
            e.exports = { root: 'DownloadMobileAppModal_root__nD7fo', content: 'DownloadMobileAppModal_content__4ZW2F' };
        },
        8299: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => n });
            var i = a(18755),
                l = a(58217),
                s = a(72288);
            let n = (e) => {
                let { clip: t, callback: a } = e,
                    {
                        disclaimerModalState: n,
                        modals: { disclaimerModal: r },
                    } = (0, s.g)(),
                    o = (0, l.l)({ entity: t, callback: a, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
                return (0, i.c)((e) => {
                    if ((null == t ? void 0 : t.isAvailable) && t.isRestrictedByContentSettings) {
                        (null == e || e.preventDefault(), n.setContentRestriction(t.restrictedContentMark), r.open());
                        return;
                    }
                    o(e);
                });
            };
        },
        8888: (e) => {
            e.exports = {
                root: 'VideoAd_root__e7gla',
                root_hidden: 'VideoAd_root_hidden__78CPl',
                videoBlock: 'VideoAd_videoBlock__bqNRq',
                video: 'VideoAd_video__j1f_y',
                content: 'VideoAd_content__QroDp',
                close: 'VideoAd_close__sMGlV',
                notifyClose: 'VideoAd_notifyClose__w82mE',
                cover: 'VideoAd_cover__kQwxh',
                important: 'VideoAd_important__VZkA_',
                icon: 'VideoAd_icon__o_Hzn',
                text: 'VideoAd_text__rjKqZ',
            };
        },
        9219: (e) => {
            e.exports = {
                root: 'MainSectionMobile_root__l2R5l',
                headingContainer: 'MainSectionMobile_headingContainer__6mJvx',
                contentContainer: 'MainSectionMobile_contentContainer__vmaD5',
            };
        },
        9512: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => n });
            var i = a(11689),
                l = a(53548),
                s = a(18755);
            let n = () => {
                let e = (0, l.useRef)(null),
                    t = (0, s.c)(() => {
                        e.current && ((e.current.currentTime = 0), e.current.play());
                    }),
                    a = (0, l.useMemo)(() => (0, i.A)(t, 500), [t]),
                    n = (0, s.c)(() => {
                        var t;
                        (a.cancel(), null == (t = e.current) || t.pause());
                    });
                return {
                    videoRef: (0, s.c)((t) => {
                        (t || n(), (e.current = t));
                    }),
                    handleMouseEnter: a,
                    handleMouseLeave: n,
                };
            };
        },
        10782: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                artistCaption: 'ClipMeta_artistCaption__8RrCD',
                link: 'ClipMeta_link__6QadT',
                root: 'ClipMeta_root__pqZ6s',
                root_withSecondaryColor: 'ClipMeta_root_withSecondaryColor__va_JM',
                explicitMark: 'ClipMeta_explicitMark__TmCzw',
                metaContainer: 'ClipMeta_metaContainer__023Bj',
                titleContainer: 'ClipMeta_titleContainer__dtIm1',
                title: 'ClipMeta_title__L6Nwk',
            };
        },
        10829: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => h });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(17392),
                o = a(34126),
                c = a(39079),
                d = a(72288),
                u = a(39267),
                _ = a(13619),
                m = a(73805),
                p = a(15232),
                v = a(56712),
                x = a(26243),
                C = a.n(x);
            let h = (0, s.PA)((e) => {
                var t;
                let {
                        track: a,
                        playContextParams: s,
                        className: x,
                        withDNDBlock: h,
                        isDragging: y,
                        draggingClassName: g,
                        ignoreDislikedStyles: b,
                        withSecondaryColor: A,
                        handleRemove: f,
                        withDislike: T,
                        withTrailer: N = !0,
                        beforeTitle: j,
                        removeButtonAriaLabel: L,
                        hideControls: S,
                    } = e,
                    k = (0, c.D)({ playContextParams: s, entityId: a.entityId }),
                    {
                        settings: { isMobile: I },
                    } = (0, d.g)(),
                    E = (0, o.X)(a.trackSource, { isMobile: I }),
                    M = (0, n.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.q, {
                                hasContentRestrictionModalAccess: a.isAvailable && a.isRestrictedByContentSettings,
                                isAvailable: a.isAvailableForInteraction,
                                isDisliked: a.isDisliked,
                                coverUri: a.coverUri,
                                title: a.title,
                                className: C().playButtonCell,
                                ignoreDislikedStyles: b,
                                radius: 'xs',
                                ...e,
                            }),
                        [b, a.coverUri, a.isAvailable, a.isRestrictedByContentSettings, a.isAvailableForInteraction, a.isDisliked, a.title],
                    );
                return (0, i.jsx)(v.C, {
                    className: (0, l.$)(x, { [C().trackWithDots]: h, [C().important]: h }),
                    track: a,
                    beforeBlock: h ? (0, i.jsx)(_.O, { className: (0, l.$)(C().dots, g), isDragging: y }) : void 0,
                    meta: (0, i.jsx)(p.j, { withArtistLink: E, beforeTitle: j, track: a, ignoreDislikedStyles: b, withSecondaryColor: A }),
                    playButtonCellRender: M,
                    controls: (0, i.jsx)(m.Q, {
                        track: a,
                        className: C().controlsBarCell,
                        ignoreDislikedStyles: b,
                        utmLink: null == (t = s.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: A,
                        handleRemove: f,
                        withDislike: T,
                        withTrailer: N,
                        removeButtonAriaLabel: L,
                        hideControls: S,
                    }),
                    ...k,
                    'data-test-id': r.Kq.track.TRACK_PLAYLIST,
                });
            });
        },
        10935: (e) => {
            e.exports = {
                content_ru: 'KinopoiskSectionMobile_content_ru__CCtkX',
                content_by: 'KinopoiskSectionMobile_content_by__XjQaB',
                card1: 'KinopoiskSectionMobile_card1__JCIyK',
                card2: 'KinopoiskSectionMobile_card2__jTtnr',
                card3: 'KinopoiskSectionMobile_card3__wTJCh',
                card4: 'KinopoiskSectionMobile_card4__wi_RO',
                card4_by: 'KinopoiskSectionMobile_card4_by__8ehWE',
                logo_ru: 'KinopoiskSectionMobile_logo_ru__8alc5',
                logo_en: 'KinopoiskSectionMobile_logo_en__A673z',
            };
        },
        11028: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => i });
            var i = (function (e) {
                return (
                    (e.SUBSCRIPTION_IS_NOT_AVAILABLE = 'SUBSCRIPTION_IS_NOT_AVAILABLE'), (e.INVITATION_IS_INVALID = 'INVITATION_IS_INVALID'), (e.UNKNOWN = 'UNKNOWN'), e
                );
            })({});
        },
        11114: (e) => {
            e.exports = {
                root: 'PlayingNow_root__0lQa8',
                textBlock: 'PlayingNow_textBlock___CfRh',
                title: 'PlayingNow_title__82csz',
                subTitle: 'PlayingNow_subTitle__JNJfh',
                link: 'PlayingNow_link__4gLK9',
            };
        },
        11146: (e) => {
            e.exports = { root: 'TrailerTrack_root__0UIP4', root_active: 'TrailerTrack_root_active__F_8Iw' };
        },
        11451: (e) => {
            e.exports = {
                root: 'VideoPlayerBarContainerDesktop_root__Aw4GO',
                root_visible: 'VideoPlayerBarContainerDesktop_root_visible__F_7vs',
                root_withHoveredCarousel: 'VideoPlayerBarContainerDesktop_root_withHoveredCarousel__2gzlW',
                carouselWrapper: 'VideoPlayerBarContainerDesktop_carouselWrapper__HN1rc',
                carousel: 'VideoPlayerBarContainerDesktop_carousel__15RwT',
                carouselBlock: 'VideoPlayerBarContainerDesktop_carouselBlock__8prtL',
                carouselControls: 'VideoPlayerBarContainerDesktop_carouselControls__OwWar',
                clipCardTitle: 'VideoPlayerBarContainerDesktop_clipCardTitle__4wJ1A',
                important: 'VideoPlayerBarContainerDesktop_important__PBP47',
                clipCardArtist: 'VideoPlayerBarContainerDesktop_clipCardArtist__XegP0',
            };
        },
        11888: (e) => {
            e.exports = {
                root: 'PlayQueueDnDDraggableTrack_root__ysTVY',
                dots: 'PlayQueueDnDDraggableTrack_dots__enjOX',
                noHoverItem: 'PlayQueueDnDDraggableTrack_noHoverItem__uHRh1',
            };
        },
        11899: (e, t, a) => {
            'use strict';
            a.d(t, { DQ: () => s, em: () => i, l8: () => l });
            let i = 'WCvtCKnr84oYEPnRuvUo',
                l = 'PAYMENT_COMPLETED',
                s = 500;
        },
        11940: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => r });
            var i = a(88800),
                l = a(33580);
            let s = /\[([^([\])]+)\]\(((?:https?:\/)?\/[^(()\s)]+)\)/g,
                n = /\[[^([\])]+\]\((?:https?:\/)?\/[^(()\s)]+\)/,
                r = function (e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    if (!e || !t) return [];
                    let r = (0, l.ky)(e).toString(),
                        o = [...r.matchAll(s)];
                    return r.split(n).reduce((e, l, s) => {
                        e.push(l);
                        let { 1: n, 2: r } = o[s] || [];
                        return (n && r && e.push((0, i.jsx)(t, { href: r, ...a, children: n })), e);
                    }, []);
                };
        },
        12479: (e) => {
            e.exports = { root: 'InfoBlock_root__2D2Mj', infoTitle: 'InfoBlock_infoTitle___At72', link: 'InfoBlock_link__iA21Q' };
        },
        12708: (e) => {
            e.exports = {
                root: 'Trailer_root__c8eG3',
                header: 'Trailer_header__FBFMi',
                trackShimmer: 'Trailer_trackShimmer__qmCN3',
                albumShimmer: 'Trailer_albumShimmer__8RxuC',
                footer: 'Trailer_footer__POMTS',
            };
        },
        12863: (e) => {
            e.exports = { root: 'VibeRoomCreateSuccess_root__bCDqM' };
        },
        13012: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => l });
            var i = a(19049);
            function l(e, t) {
                var a;
                return (0, i.Y)(e, null != (a = null == t ? void 0 : t.maxLength) ? a : 48, !!(null == t ? void 0 : t.truncateByLastSpace));
            }
        },
        13068: (e) => {
            e.exports = {
                root: 'TrailerHeader_root__n8XkZ',
                coverContainer: 'TrailerHeader_coverContainer__4R_jG',
                cover: 'TrailerHeader_cover__G6BRb',
                iconContainer: 'TrailerHeader_iconContainer__QXR64',
                icon: 'TrailerHeader_icon__5T0JT',
                textContainer: 'TrailerHeader_textContainer__LR03v',
                text: 'TrailerHeader_text__BWMLw',
                link: 'TrailerHeader_link__kObd5',
                title: 'TrailerHeader_title__GuIe0',
                playButton: 'TrailerHeader_playButton__MGmhZ',
                playButtonIcon: 'TrailerHeader_playButtonIcon__JFbl_',
                shimmerContainer: 'TrailerHeader_shimmerContainer__cOsas',
                titleShimmer: 'TrailerHeader_titleShimmer__KKn7b',
                descriptionShimmer: 'TrailerHeader_descriptionShimmer__WOlY5',
                share: 'TrailerHeader_share__5lxh7',
            };
        },
        13619: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => o });
            var i = a(88800),
                l = a(65724),
                s = a(19696),
                n = a(30907),
                r = a.n(n);
            let o = (e) => {
                let { isDragging: t, className: a } = e;
                return (0, i.jsx)(s.t, { variant: 'dragDots', size: 'xxs', className: (0, l.$)(r().root, { [r().root_active]: t }, a), 'aria-hidden': !0 });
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
        14307: (e) => {
            e.exports = { root: 'NotificationLike_root__DM13k', icon: 'NotificationLike_icon__MLzAr' };
        },
        15230: (e) => {
            e.exports = {
                root: 'TopSectionRU_root__DP9u2',
                main: 'TopSectionRU_main__PbltM',
                logo: 'TopSectionRU_logo__LgT8M',
                moreInfoChildren: 'TopSectionRU_moreInfoChildren__d82Ha',
                title: 'TopSectionRU_title__csPE2',
                services: 'TopSectionRU_services__cmjFp',
                service: 'TopSectionRU_service__Q0dCS',
                serviceLogo: 'TopSectionRU_serviceLogo___Xpo_',
                serviceLabel: 'TopSectionRU_serviceLabel__Q3O8n',
                buySubscriptionBlock: 'TopSectionRU_buySubscriptionBlock__VBGT5',
                goHomeLink: 'TopSectionRU_goHomeLink__zWv2w',
            };
        },
        15426: (e) => {
            e.exports = { root: 'TrackModalAlbum_root__ux7J4', title: 'TrackModalAlbum_title__CtM2_' };
        },
        16501: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = (e) => {
                var t, a;
                return (null == e || null == (t = e[0]) ? void 0 : t.various) ? null : null != (a = null == e ? void 0 : e[0]) ? a : null;
            };
        },
        16521: (e) => {
            e.exports = { topSection: 'PaywallOtherMobile_topSection__Pscnw' };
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
        18340: (e) => {
            e.exports = {
                root: 'FullscreenPlayerDesktopContent_root__tKNGK',
                fullscreenContent: 'FullscreenPlayerDesktopContent_fullscreenContent__Nvety',
                fullscreenContent_enter: 'FullscreenPlayerDesktopContent_fullscreenContent_enter__xMN2Y',
                'enter-fade-fullscreen-content': 'FullscreenPlayerDesktopContent_enter-fade-fullscreen-content__eOCyM',
                fullscreenContent_leave: 'FullscreenPlayerDesktopContent_fullscreenContent_leave__6HeZ_',
                'leave-fade-fullscreen-content': 'FullscreenPlayerDesktopContent_leave-fade-fullscreen-content__kswW5',
                fullscreenContent_withDisabledInsetTransition: 'FullscreenPlayerDesktopContent_fullscreenContent_withDisabledInsetTransition___gd__',
                additionalContent: 'FullscreenPlayerDesktopContent_additionalContent__tuuy7',
                additionalContent_enter: 'FullscreenPlayerDesktopContent_additionalContent_enter__WQmXC',
                additionalContent_enter_active: 'FullscreenPlayerDesktopContent_additionalContent_enter_active__a3nOf',
                'enter-fade-additional-content': 'FullscreenPlayerDesktopContent_enter-fade-additional-content__awk7_',
                additionalContent_exit: 'FullscreenPlayerDesktopContent_additionalContent_exit__aM4Or',
                additionalContent_exit_active: 'FullscreenPlayerDesktopContent_additionalContent_exit_active__vokVE',
                'leave-fade-additional-content': 'FullscreenPlayerDesktopContent_leave-fade-additional-content__dlFhp',
                additionalContent_withDisabledInsetTransition: 'FullscreenPlayerDesktopContent_additionalContent_withDisabledInsetTransition__kvSmh',
                info: 'FullscreenPlayerDesktopContent_info__Dq69p',
                artists: 'FullscreenPlayerDesktopContent_artists__a_2G3',
                nonMusicAuthors: 'FullscreenPlayerDesktopContent_nonMusicAuthors__JhhPY',
                meta: 'FullscreenPlayerDesktopContent_meta__3jDTy',
                title: 'FullscreenPlayerDesktopContent_title__I2JrP',
                meta_isSplitMode: 'FullscreenPlayerDesktopContent_meta_isSplitMode__zPC2S',
                ellipsis: 'FullscreenPlayerDesktopContent_ellipsis__2Qk2b',
                sliderContainer: 'FullscreenPlayerDesktopContent_sliderContainer__FtBZ7',
                slider: 'FullscreenPlayerDesktopContent_slider__FJscl',
                syncLyrics: 'FullscreenPlayerDesktopContent_syncLyrics__6dTfH',
                syncLyricsContent: 'FullscreenPlayerDesktopContent_syncLyricsContent__H_enX',
                syncLyricsLoader: 'FullscreenPlayerDesktopContent_syncLyricsLoader__EQ8o9',
                syncLyricsScroller: 'FullscreenPlayerDesktopContent_syncLyricsScroller__JslVK',
                syncLyricsFooter: 'FullscreenPlayerDesktopContent_syncLyricsFooter__HS8JZ',
                syncLyricsCounter: 'FullscreenPlayerDesktopContent_syncLyricsCounter__CnB_k',
            };
        },
        18486: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => g });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                n = a(80822),
                r = a(48686),
                o = a(7600),
                c = a(17392),
                d = a(19696),
                u = a(74402),
                _ = a(15757),
                m = a(1952),
                p = a(97674),
                v = a(24767),
                x = a(91292),
                C = a(16782),
                h = a.n(C);
            let y = (e) => {
                    let {
                        className: t,
                        coverUrl: a,
                        labeledForId: C,
                        subTitle: y,
                        title: g,
                        description: b,
                        viewAllActionLink: A,
                        controls: f,
                        titleSize: T = 'm',
                        coverBackgroundColor: N,
                        coverRadius: j = 's',
                        titleClassName: L,
                        titleLineClamp: S,
                        fallbackIconVariant: k,
                        available: I = !0,
                        onViewAllAction: E,
                        titleChildren: M,
                        children: P,
                        headingRef: w,
                        coverContainerClassName: O,
                        headingVariant: R = 'h3',
                        withDescriptionWidthLimit: B = !0,
                        isShimmerVisible: D,
                        isShimmerActive: F,
                        withCover: U,
                        withDescription: V,
                        forwardRef: H,
                        shimmerCoverClassName: z,
                        shouldSendAnalyticsOnLoaded: W,
                        ...K
                    } = e;
                    (0, r.W)({ enabled: !!W });
                    let Y = (0, s.useRef)(null),
                        q = a || U,
                        Q = b || V,
                        $ = (0, s.useCallback)(() => {
                            Y.current && 'focus' in Y.current && Y.current.focus();
                        }, []),
                        G = (0, o.S)(),
                        Z = (0, s.useCallback)(() => {
                            E ? E() : G({ to: n.AppScreen.Link });
                        }, [G, E]),
                        X = (0, s.useMemo)(
                            () =>
                                g && A && I
                                    ? (0, i.jsxs)(x.N, {
                                          className: h().title,
                                          containerClassName: h().linkContainer,
                                          textClassName: h().linkText,
                                          icon: (0, i.jsx)(d.t, { className: h().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: A,
                                          onClick: Z,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, i.jsx)(p.t, {
                                                  id: C,
                                                  className: (0, l.$)(h().heading, L),
                                                  variant: R,
                                                  size: T,
                                                  weight: 'bold',
                                                  lineClamp: S,
                                                  ref: w,
                                                  children: g,
                                              }),
                                              M,
                                          ],
                                      })
                                    : (0, i.jsxs)('div', {
                                          className: h().title,
                                          children: [
                                              (0, i.jsx)(p.t, {
                                                  id: C,
                                                  className: (0, l.$)(h().heading, L, { [h().heading_notAvailable]: !I }),
                                                  variant: R,
                                                  size: T,
                                                  weight: 'bold',
                                                  lineClamp: S,
                                                  ref: w,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: g,
                                              }),
                                              M,
                                          ],
                                      }),
                            [I, Z, w, R, C, g, L, S, T, A, M],
                        ),
                        J = (0, s.useMemo)(() => (V && D ? (0, i.jsx)(m.W, { isActive: F, className: h().shimmerDescription }) : b), [V, D, b, F]),
                        ee = (0, s.useMemo)(
                            () =>
                                U && D
                                    ? (0, i.jsx)(m.W, { isActive: F, className: (0, l.$)(h().shimmerCover, z), radius: 's' })
                                    : (0, i.jsx)(u._, {
                                          src: a,
                                          fallbackIconVariant: k,
                                          style: { backgroundColor: N },
                                          className: h().cover,
                                          ref: Y,
                                          onClick: $,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [N, a, k, $, F, D, z, U],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(h().root, t),
                        ref: H,
                        ...K,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: h().start,
                                children: [
                                    q && (0, i.jsx)(_.t, { radius: j, className: (0, l.$)(h().coverContainer, O), children: ee }),
                                    (0, i.jsxs)('div', {
                                        className: h().textContainer,
                                        children: [
                                            y,
                                            X,
                                            Q &&
                                                (0, i.jsx)(v.t, {
                                                    id: ''.concat(C, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: B ? 2 : void 0,
                                                    className: (0, l.$)(h().description, { [h().description_widthLimit]: B }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: J,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            f || P,
                        ],
                    });
                },
                g = (0, s.forwardRef)((e, t) => (0, i.jsx)(y, { forwardRef: t, ...e }));
        },
        18888: (e) => {
            e.exports = {
                bottomRightButtonsWrapper: 'FullscreenPlayerDesktopControls_bottomRightButtonsWrapper__EvGiZ',
                root: 'FullscreenPlayerDesktopControls_root__tviu4',
                root_visible: 'FullscreenPlayerDesktopControls_root_visible__1b9xD',
                sonataControls: 'FullscreenPlayerDesktopControls_sonataControls__9AIki',
                menuWrapper: 'FullscreenPlayerDesktopControls_menuWrapper__ifxNx',
                syncLyricsButton: 'FullscreenPlayerDesktopControls_syncLyricsButton__g6E6g',
                playQueueButton: 'FullscreenPlayerDesktopControls_playQueueButton__reNOW',
                speedButton: 'FullscreenPlayerDesktopControls_speedButton__uTbyy',
                likeButton: 'FullscreenPlayerDesktopControls_likeButton__vpJ7S',
                menuButton: 'FullscreenPlayerDesktopControls_menuButton__R4cXl',
                likeButton_active: 'FullscreenPlayerDesktopControls_likeButton_active__XltBK',
                menuButton_active: 'FullscreenPlayerDesktopControls_menuButton_active__YZ8M8',
                playQueueButton_active: 'FullscreenPlayerDesktopControls_playQueueButton_active___SA85',
                speedButton_active: 'FullscreenPlayerDesktopControls_speedButton_active__H_EXl',
                syncLyricsButton_active: 'FullscreenPlayerDesktopControls_syncLyricsButton_active__VMvEH',
                fullscreenPlayerButton: 'FullscreenPlayerDesktopControls_fullscreenPlayerButton__0UjpS',
                fullscreenPlayerButton_visible: 'FullscreenPlayerDesktopControls_fullscreenPlayerButton_visible__qjQ0X',
            };
        },
        19038: (e, t, a) => {
            'use strict';
            a.d(t, { L: () => g });
            var i = a(88800),
                l = a(84961),
                s = a(53548),
                n = a(50987),
                r = a(74648),
                o = a(88542),
                c = a(31006),
                d = a(19696),
                u = a(24792),
                _ = a(24767),
                m = a(44230),
                p = a(77356),
                v = a(49034),
                x = a(26645),
                C = a(20150),
                h = a.n(C);
            let y = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                g = (0, l.PA)((e) => {
                    let { children: t, customMessage: a, shouldForceOpenTooltip: l } = e,
                        { formatMessage: C } = (0, n.A)(),
                        { contentRef: g } = (0, m.g)(),
                        { setIsOnboardingOpened: b } = (0, x.w)(),
                        [A, f] = (0, o.d)(),
                        T = (0, v.z)({ id: p.h.TRAILER_BUTTON, ref: A }) || !!l,
                        [N, j] = (0, s.useState)(T),
                        L = (0, s.useCallback)(
                            (e) => {
                                (null == e || e.stopPropagation(), j(!1), b(!1));
                            },
                            [b],
                        ),
                        S = (0, s.useCallback)(
                            (e) => {
                                e || L();
                            },
                            [L],
                        );
                    return (0, i.jsxs)(u.m, {
                        placement: 'bottom',
                        arrowProps: y,
                        offsetOptions: 14,
                        isHoverEnabled: !1,
                        open: N,
                        onOpenChange: S,
                        enableAriaDescribedby: !0,
                        referenceRef: f,
                        children: [
                            t,
                            (0, i.jsxs)(u.Z, {
                                className: h().root,
                                rootNode: g,
                                children: [
                                    (0, i.jsx)(c.t, {
                                        icon: (0, i.jsx)(d.t, { variant: 'close', size: 'xxs' }),
                                        onClick: L,
                                        variant: 'text',
                                        className: h().close,
                                        withRipple: !1,
                                        'aria-label': C({ id: 'interface-actions.close' }),
                                    }),
                                    (0, i.jsx)(_.t, {
                                        variant: 'span',
                                        className: h().text,
                                        children: a || (0, i.jsx)(r.A, { id: 'onboarding.trailer', values: { br: (0, i.jsx)('br', {}) } }),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
        },
        19049: (e, t, a) => {
            'use strict';
            function i(e, t) {
                let a = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                if (e.length <= t) return e;
                let i = e.substring(0, t),
                    l = a ? i.lastIndexOf(' ') : t,
                    s = ~l ? i.substring(0, l) : i;
                return ''.concat(s, '...');
            }
            a.d(t, { Y: () => i });
        },
        19051: (e) => {
            e.exports = {
                root: 'ShareIframeEditor_root__LALvp',
                controls: 'ShareIframeEditor_controls__k8vT_',
                iframeCodeInputContainer: 'ShareIframeEditor_iframeCodeInputContainer__b4Klq',
                settings: 'ShareIframeEditor_settings__UWt51',
                copyButton: 'ShareIframeEditor_copyButton___jOz_',
                sizeInputContainer: 'ShareIframeEditor_sizeInputContainer__s6PMW',
                iframeCodeInput: 'ShareIframeEditor_iframeCodeInput__M9w6E',
                iframeContainer: 'ShareIframeEditor_iframeContainer__pgdr5',
                iframe: 'ShareIframeEditor_iframe__ky5_o',
            };
        },
        19722: (e) => {
            e.exports = {
                root: 'TrackModalSimilarTracks_root__EAOmg',
                title: 'TrackModalSimilarTracks_title__0WPaJ',
                item: 'TrackModalSimilarTracks_item__BGQWd',
                important: 'TrackModalSimilarTracks_important__mGqEv',
                tracksContainer: 'TrackModalSimilarTracks_tracksContainer__E55ep',
            };
        },
        20150: (e) => {
            e.exports = { root: 'TrailerOnboarding_root__I3fd0', text: 'TrailerOnboarding_text__HU4RO', close: 'TrailerOnboarding_close__ywMIK' };
        },
        20585: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => i });
            var i = (function (e) {
                return ((e.TRAILER = 'TRAILER'), (e.ADVERT = 'ADVERT'), (e.CLIP = 'CLIP'), (e.PROMO_LANDING = 'PROMO_LANDING'), e);
            })({});
        },
        20924: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => n });
            var i = a(8655),
                l = a(69704),
                s = a(5295);
            let n = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.6 : 0.35;
                return { '--trailer-color': (0, s.e)(e, 0.8, a) };
            };
        },
        21944: (e, t, a) => {
            'use strict';
            a.d(t, { IR: () => l, JQ: () => i, bL: () => n, ew: () => s });
            let i = 220,
                l = 88,
                s = 'px',
                n = '{lang}';
        },
        22666: (e) => {
            e.exports = {
                root: 'SyncLyricsLoader_root__I2hTe',
                element: 'SyncLyricsLoader_element___Luwv',
                pulse: 'SyncLyricsLoader_pulse__5AqRf',
                'change-opacity': 'SyncLyricsLoader_change-opacity__vscya',
                element_withIcon: 'SyncLyricsLoader_element_withIcon__iiSBo',
                element_withDefaultElement: 'SyncLyricsLoader_element_withDefaultElement__WmP80',
                element_paused: 'SyncLyricsLoader_element_paused__LFpD0',
            };
        },
        23474: (e) => {
            e.exports = { root: 'SyncLyricsFooter_root__STCKQ', major: 'SyncLyricsFooter_major__QMZmT', writers: 'SyncLyricsFooter_writers__c7zhj' };
        },
        24352: (e) => {
            e.exports = {
                root: 'ArtistAboutModalShimmer_root__RWCDi',
                entityName: 'ArtistAboutModalShimmer_entityName__eBJym',
                title: 'ArtistAboutModalShimmer_title__0uj5d',
            };
        },
        24586: (e, t, a) => {
            'use strict';
            a.d(t, { S: () => s });
            var i = a(88800),
                l = a(33580);
            let s = (e) => {
                let { value: t } = e,
                    a = { '@context': 'https://schema.org', ...t };
                return (0, i.jsx)('script', { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: (0, l.Gr)(a) } });
            };
        },
        25196: (e) => {
            e.exports = {
                root: 'TrackModalControls_root__alpd3',
                controlsContainer: 'TrackModalControls_controlsContainer__UeQb4',
                menuWrapper: 'TrackModalControls_menuWrapper__tDLID',
                menuButton: 'TrackModalControls_menuButton__V6L4c',
                disabledButtonByDisclaimer: 'TrackModalControls_disabledButtonByDisclaimer__qfCvg',
            };
        },
        25378: (e) => {
            e.exports = { root: 'TrailerModal_root__T4ZJ8', modalContent: 'TrailerModal_modalContent__ZSNFe', header: 'TrailerModal_header__0h1zj' };
        },
        25555: (e, t, a) => {
            'use strict';
            a.d(t, { I: () => u });
            var i = a(88800),
                l = a(53548),
                s = a(50987),
                n = a(18755),
                r = a(66943),
                o = a(29595),
                c = a(74965),
                d = a(72288);
            let u = (e) => {
                let { action: t, notification: a, showNotificationOnMobile: u = !1 } = e,
                    {
                        user: _,
                        settings: { isMobile: m },
                    } = (0, d.g)(),
                    { formatMessage: p } = (0, s.A)(),
                    { notify: v } = (0, c.l)(),
                    x = (0, l.useRef)(!1);
                return (0, n.c)(async () => {
                    if (!_.isAuthorized) return void v((0, i.jsx)(r.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (!x.current) {
                        x.current = !0;
                        try {
                            (await t())
                                ? (!m || u) && v(a, { containerId: o.u.INFO })
                                : v((0, i.jsx)(r.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR });
                        } finally {
                            x.current = !1;
                        }
                    }
                });
            };
        },
        25572: (e) => {
            e.exports = {
                root: 'MultivibeImage_root__X8dC_',
                root_marginBlockStart: 'MultivibeImage_root_marginBlockStart__HuA2M',
                image: 'MultivibeImage_image___49QZ',
            };
        },
        26076: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN reuse the remote-control status location in fullscreen content
            const pulseSyncControlStatus = a(9958930);
            // for PulseSync: END reuse the remote-control status location in fullscreen content
            (a.r(t), a.d(t, { ProductLayoutClientOnlyModalsContent: () => d0 }));
            var i,
                l,
                s,
                n,
                r,
                o,
                c,
                d,
                u,
                _,
                m,
                p,
                v,
                x,
                C = a(88800),
                h = a(84961),
                y = a(80822),
                g = a(37848),
                b = a(53548),
                A = a(18755),
                f = a(85873),
                T = a(44230),
                N = a(72288),
                j = a(80629),
                L = a(59918),
                S = a(70278),
                k = a(30144),
                I = a(324),
                E = a(46511),
                M = a(97826),
                P = a(13012),
                w = a(57297),
                O = a(2218),
                R = a(77863),
                B = a(45383),
                D = a(30123),
                F = a(54965),
                U = a(47580),
                V = a(19049);
            async function H(e, t, a) {
                var i, l, s, n, r, o, c;
                if (!e || !t) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let d = await (0, E.W)(a.locale),
                    u = (0, P.N)(null != (i = e.title) ? i : '');
                return a.isNotFound
                    ? { robots: { index: !1 } }
                    : {
                          title:
                              null != (l = a.disclaimerTitle)
                                  ? l
                                  : (function (e) {
                                        var t;
                                        let { trackMeta: a, messageFormatter: i } = e,
                                            l = (0, U.j)(null != (t = a.artists) ? t : []);
                                        return i({ id: 'metadata.track-title' }, { trackTitle: a.title, artistsNames: l });
                                    })({ trackMeta: e, messageFormatter: d }),
                          description: (function (e) {
                              var t, a;
                              let { trackMeta: i, albumMeta: l, messageFormatter: s } = e,
                                  n = (0, U.j)(null != (a = i.artists) ? a : []),
                                  r = Math.round((i.durationMs || 0) / D.k7);
                              return s(
                                  { id: 'metadata.track-description' },
                                  {
                                      type: (null == (t = i.type) ? void 0 : t.replace('-', '_')) || null,
                                      artistsNames: n || null,
                                      trackTitle: i.title,
                                      albumTitle: (null == l ? void 0 : l.title) || null,
                                      duration: (0, F.E)(r),
                                      year: (null == l ? void 0 : l.year) || null,
                                  },
                              );
                          })({ trackMeta: e, albumMeta: t, messageFormatter: d }),
                          openGraph: (0, w.i)({
                              ogTitle: u,
                              ogDescription: (function (e) {
                                  var t, a;
                                  let { trackMeta: i, albumMeta: l, messageFormatter: s } = e,
                                      n = (0, V.Y)((0, U.j)(null != (a = i.artists) ? a : []), 96, !1);
                                  return s(
                                      { id: 'metadata.track-og-description' },
                                      {
                                          type: (null == (t = i.type) ? void 0 : t.replace('-', '_')) || null,
                                          artistsNames: n || null,
                                          year: (null == l ? void 0 : l.year) || null,
                                      },
                                  );
                              })({ trackMeta: e, albumMeta: t, messageFormatter: d }),
                              fullUrl: null != (s = a.fullUrl) ? s : '',
                              locale: a.locale,
                              ogImage: null != (n = e.ogImage) ? n : '',
                              siteName: d({ id: 'metadata.yandex-music' }),
                          }),
                          twitter: (0, O.H)({ cardType: R.W.APP, title: u, url: a.url, appName: d({ id: 'metadata.yandex-music' }) }),
                          appLinks: (0, I.X)({
                              additional: { ...a, url: null != (r = a.url) ? r : '', fullUrl: null != (o = a.fullUrl) ? o : '', host: a.host },
                              appName: d({ id: 'metadata.yandex-music' }),
                          }),
                          other: { 'music:musician': (0, M.x)(null != (c = null == e ? void 0 : e.artists) ? c : [], a.host) },
                          alternates: (0, B.S)('/album/:albumId/track/:trackId', a.tld, { params: { albumId: t.id, trackId: e.id } }),
                      };
            }
            var z = a(29955),
                W = a.n(z),
                K = a(50987),
                Y = a(17392),
                q = a(31006),
                Q = a(19696),
                $ = a(5706),
                G = a(95993),
                Z = a(4086),
                X = a(41928),
                J = a(72131),
                ee = a(24586),
                et = a(33580),
                ea = a(16501),
                ei = a(27533);
            let el = (0, h.PA)((e) => {
                var t;
                let { user: a, track: i } = e,
                    l = (0, X.N)().get(Z.V4),
                    s = (0, J._)(l.webHost);
                return a.isAuthorized
                    ? null
                    : (0, C.jsx)(ee.S, {
                          value: ((e) => {
                              var t, a;
                              let { host: i, track: l, album: s } = e,
                                  n = (0, ea.m)(l.artists),
                                  r = { host: 'https://'.concat(i) },
                                  { href: o } = (null == s ? void 0 : s.id)
                                      ? (0, et.no)('/album/:albumId/track/:trackId', { params: { albumId: s.id, trackId: l.id }, options: r })
                                      : (0, et.no)('/track/:trackId', { params: { trackId: l.id }, options: r });
                              return {
                                  '@type': 'MusicRecording',
                                  name: l.title,
                                  url: o,
                                  thumbnailUrl: l.coverUri ? (0, et.lU)(l.coverUri, 'orig') : void 0,
                                  duration: (0, ei.F)(null != (t = l.durationMs) ? t : 0),
                                  genre: null != (a = l.genre) ? a : void 0,
                                  datePublished: l.pubDate,
                                  description: l.shortDescription,
                                  byArtist: n
                                      ? { '@type': 'MusicGroup', name: n.name, url: (0, et.no)('/artist/:artistId', { params: { artistId: n.id }, options: r }).href }
                                      : void 0,
                                  inAlbum: s
                                      ? {
                                            '@type': 'MusicAlbum',
                                            name: s.title,
                                            url: (0, et.no)('/album/:albumId', { params: { albumId: s.id }, options: r }).href,
                                            thumbnailUrl: s.coverUri ? (0, et.lU)(s.coverUri, 'orig') : void 0,
                                        }
                                      : void 0,
                                  potentialAction: {
                                      '@type': 'ListenAction',
                                      expectsAcceptanceOf: { '@type': 'Offer', category: 'free', target: { '@type': 'EntryPoint', actionPlatform: o } },
                                  },
                              };
                          })({ host: s, track: i, album: null != (t = i.mainAlbum) ? t : void 0 }),
                      });
            });
            var es = a(29595),
                en = a(74965),
                er = a(66943),
                eo = a(97674),
                ec = a(64485),
                ed = a(38514),
                eu = a(34232),
                e_ = a(18486),
                em = a(15426),
                ep = a.n(em),
                ev = a(1952),
                ex = a(4963),
                eC = a.n(ex);
            let eh = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, C.jsxs)('div', {
                        className: eC().root,
                        children: [
                            (0, C.jsx)(ev.W, { className: eC().title, isActive: t }),
                            (0, C.jsxs)('div', {
                                className: eC().coverBlock,
                                children: [
                                    (0, C.jsx)(ev.W, { className: eC().cover, isActive: t }),
                                    (0, C.jsxs)('div', {
                                        className: eC().linkBlock,
                                        children: [
                                            (0, C.jsx)(ev.W, { className: eC().link, isActive: t }),
                                            (0, C.jsx)(ev.W, { className: eC().description, isActive: t }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                ey = (0, h.PA)((e) => {
                    var t;
                    let { onModalClose: a } = e,
                        { formatMessage: i } = (0, K.A)(),
                        {
                            settings: { isMobile: l },
                            track: s,
                            fullscreenPlayer: n,
                        } = (0, N.g)(),
                        r = (0, A.c)(() => {
                            (n.isOpened && n.close(), l && a());
                        }),
                        o = null == (t = s.meta) ? void 0 : t.mainAlbum;
                    if (s.isShimmerVisible) return (0, C.jsx)(eh, { isShimmerActive: s.isLoading });
                    if (!o) return null;
                    let c = ((e, t, a) =>
                            a(
                                e === ec._.AUDIOBOOK || e === ec._.FAIRY_TALE
                                    ? { id: 'entity-names.number-of-chapters' }
                                    : e === ec._.PODCAST
                                      ? { id: 'entity-names.number-of-episodes' }
                                      : { id: 'entity-names.number-of-tracks' },
                                { counter: t },
                            ))(o.type, o.trackCount, i),
                        d = ((e) => (e.title && e.isAvailable ? (0, ed.L)(e.id) : null))(o);
                    return (0, C.jsxs)('div', {
                        className: ep().root,
                        'data-test-id': Y.Xk.track.TRACK_PAGE_ALBUM,
                        children: [
                            (0, C.jsx)(eo.t, {
                                variant: 'h2',
                                size: 'm',
                                lineClamp: 1,
                                className: ep().title,
                                'data-test-id': Y.Xk.track.TRACK_PAGE_ALBUM_TITLE,
                                children: i({ id: 'track-modal.album-heading' }, { type: (0, eu.y)(o.type) }),
                            }),
                            (0, C.jsx)(e_.T, {
                                title: null == o ? void 0 : o.title,
                                coverUrl: o.isCoverRestrictedByContentSettings ? void 0 : o.coverUri,
                                description: c,
                                viewAllActionLink: null == d ? void 0 : d.href,
                                onViewAllAction: r,
                                titleLineClamp: 1,
                                available: o.isAvailable,
                                titleSize: 'xs',
                                withCover: !0,
                                withDescription: !!c,
                            }),
                        ],
                    });
                });
            var eg = a(25005),
                eb = a(35372),
                eA = a(24767),
                ef = a(85614),
                eT = a(94770),
                eN = a.n(eT);
            // for PulseSync: BEGIN observe lyrics preferences while their controls are mounted
            const usePulseSyncLyricsPreference = (key) => {
                const [enabled, setEnabled] = (0, b.useState)(() => {
                    try {
                        return window.nativeSettings?.get?.(key) !== !1;
                    } catch {
                        return !0;
                    }
                });
                (0, b.useEffect)(
                    () =>
                        window.musicDesktop?.pulsesync?.settings?.onChange?.((changedKey, value) => {
                            if (changedKey === key) setEnabled(value !== !1);
                        }),
                    [key],
                );
                return enabled;
            };
            // for PulseSync: END observe lyrics preferences while their controls are mounted
            let ej = (e) => {
                let { lyrics: t, authors: a, source: i, isShimmerVisible: l, isShimmerActive: s } = e,
                    { formatMessage: n } = (0, K.A)();
                return l
                    ? (0, C.jsx)(ef.q, { count: 25, isActive: s })
                    : (0, C.jsxs)(C.Fragment, {
                          children: [
                              t,
                              (0, C.jsxs)('div', {
                                  className: eN().writers,
                                  children: [
                                      a.length > 0 &&
                                          (0, C.jsx)(eA.t, {
                                              variant: 'div',
                                              size: 'l',
                                              weight: 'medium',
                                              'data-test-id': Y.e8.content.TRACK_LYRICS_AUTHORS,
                                              children: n({ id: 'entity-names.authors' }, { authors: a }),
                                          }),
                                      i &&
                                          (0, C.jsx)(eA.t, {
                                              variant: 'div',
                                              size: 'l',
                                              weight: 'medium',
                                              'data-test-id': Y.e8.content.TRACK_LYRICS_SOURCE,
                                              children: n({ id: 'entity-names.source' }, { source: i }),
                                          }),
                                  ],
                              }),
                          ],
                      });
            };
            var eL = a(776),
                eS = a.n(eL),
                ek = a(65724),
                eI = a(71335),
                eE = a.n(eI);
            let eM = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, C.jsxs)('div', {
                        className: eE().root,
                        children: [
                            (0, C.jsx)(ev.W, { className: eE().title, isActive: t }),
                            (0, C.jsx)(ef.q, { className: (0, ek.$)(eE().lyrics, eE().important), count: 4, isActive: t }),
                            (0, C.jsx)(ev.W, { className: eE().button, isActive: t }),
                        ],
                    });
                },
                eP = (0, h.PA)((e) => {
                    var l;
                    let { track: s } = e,
                        { formatMessage: n } = (0, K.A)(),
                        // for PulseSync: BEGIN share plain-text lyrics error handling with the modal
                        { track: o, trackLyrics: c } = (0, N.g)(),
                        // for PulseSync: END share plain-text lyrics error handling with the modal
                        { state: d, setState: u } = (0, eg.e)(!1),
                        // for PulseSync: BEGIN track identity and availability for plain-text lyrics fallback
                        trackId = s?.id,
                        isCurrentTrack = !!trackId && String(c.currentTrackId) === String(trackId),
                        nativeAvailable = s?.isLyricsAvailable,
                        canLoad = o.isOpened && o.isResolved && !!trackId && !c.modal.isOpened && (nativeAvailable || s.isAvailable !== !1);
                    // for PulseSync: END track identity and availability for plain-text lyrics fallback
                    // for PulseSync: BEGIN load native or fallback plain-text lyrics for resolved track metadata
                    (0, b.useEffect)(() => {
                        if (!canLoad || !o.isOpened || !o.isResolved || String(o.meta?.id) !== String(trackId) || c.modal.isOpened) return;
                        if (String(c.currentTrackId) === String(trackId) && (c.isLoading || c.isResolved || c.isRejected)) return;
                        c.setTrack(s);
                        void c.getLyrics(trackId);
                    }, [canLoad, isCurrentTrack, c.isLoading, c.isResolved, c.isRejected, c, o, s, trackId]);
                    // for PulseSync: END load native or fallback plain-text lyrics for resolved track metadata
                    let p = (0, A.c)((e) => {
                        (u(e), e && s && c.sendViews({ trackId: s.id, albumId: s.albumId }));
                    });
                    // for PulseSync: BEGIN show loading state only until plain-text lyrics are available
                    if (o.isShimmerVisible || (canLoad && (!isCurrentTrack || c.isLoading)))
                        return (0, C.jsx)(eM, { isShimmerActive: c.isLoading || o.isLoading });
                    const hasLyrics = isCurrentTrack && c.isResolved && !!c.lyrics?.trim();
                    return !hasLyrics
                        ? null
                        : (0, C.jsxs)('div', {
                              className: eS().root,
                              'data-test-id': Y.Xk.track.TRACK_PAGE_LYRICS,
                              children: [
                                  (0, C.jsx)(eo.t, {
                                      variant: 'h2',
                                      size: 'm',
                                      lineClamp: 1,
                                      className: eS().title,
                                      'data-test-id': Y.e8.content.TRACK_LYRICS_TITLE,
                                      children: n({ id: 'entity-names.text' }),
                                  }),
                                  (0, C.jsx)(eb.K, {
                                      moreText: n({ id: 'track-modal.read-more' }),
                                      buttonClassName: eS().button,
                                      buttonProps: { 'data-test-id': Y.e8.content.TRACK_LYRICS_TITLE_READ_MORE_BUTTON },
                                      open: d,
                                      onOpenChange: p,
                                      lineClamp: 4,
                                      withFade: !0,
                                      children: (0, C.jsx)(
                                          eA.t,
                                          {
                                              variant: 'div',
                                              className: eS().lyrics,
                                              size: 'l',
                                              weight: 'medium',
                                              'data-test-id': Y.e8.content.TRACK_LYRICS_TEXT,
                                              children: (0, C.jsx)(ej, {
                                                  lyrics: c.lyrics,
                                                  authors: c.writersNames,
                                                  source: null == (l = c.major) ? void 0 : l.prettyName,
                                                  isShimmerVisible: c.isShimmerVisible,
                                                  isShimmerActive: c.isLoading,
                                              }),
                                          },
                                          null == s ? void 0 : s.getKey('lyrics'),
                                      ),
                                  }),
                              ],
                          });
                    // for PulseSync: END show loading state only until plain-text lyrics are available
                });
            var ew = a(18593),
                eO = a(40512),
                eR = a(10829),
                eB = a(84384),
                eD = a(98644),
                eF = a(67984),
                eU = a(93015),
                eV = a(19722),
                eH = a.n(eV);
            let ez = (0, h.PA)((e) => {
                let { tracks: t, contextId: a, isShimmerVisible: i, isShimmerActive: l, autoflowSeeds: s, shouldResetCarouselScroll: n } = e,
                    { formatMessage: r } = (0, K.A)(),
                    { from: o } = (0, eB.f)({ contextId: a, contextType: ew.K.Various }),
                    c = (0, A.c)((e, a) => ({
                        contextData: { type: ew.K.Various, meta: { id: e.entityId }, from: o, overrideAutoflowSeeds: s },
                        queueParams: { index: a },
                        loadContextMeta: !1,
                        entitiesData: t.map(eO.$),
                    }));
                return (0, C.jsx)(eF.$, {
                    className: eH().root,
                    shimmer: (0, C.jsx)(eU.D, { variant: eD.X.PLAYLIST, isActive: l }),
                    maxColumnsCount: eF.D.TWO,
                    itemsCountPerColumn: 4,
                    blockHeaderTitle: r({ id: 'track-modal.similar-tracks' }),
                    blockHeaderHeadingVariant: 'h2',
                    isShimmerVisible: i,
                    isShimmerActive: l,
                    carouselItemClassName: (0, ek.$)(eH().item, eH().important),
                    blockHeaderClassName: eH().title,
                    carouselClassName: eH().tracksContainer,
                    shouldResetCarouselScroll: n,
                    'data-test-id': Y.Xk.track.TRACK_PAGE_SIMILAR_TRACKS,
                    children: t.map((e, t) => (0, C.jsx)(eR.K, { track: e, playContextParams: c(e, t), withDislike: !1, withTrailer: !1 }, e.id)),
                });
            });
            var eW = a(93554),
                eK = a(13946),
                eY = a(90224),
                eq = a(74648),
                eQ = a(52104),
                e$ = a(31266),
                eG = a(94394),
                eZ = a(99409),
                eX = a(11534),
                eJ = a(42174),
                e0 = a(5407),
                e1 = a(64284),
                e2 = a(9618),
                e4 = a(4795),
                e3 = a(39079),
                e6 = a(49738),
                e8 = a(16704),
                e5 = a(70322),
                e7 = a(25196),
                e9 = a.n(e7);
            let te = (0, h.PA)((e) => {
                var t, a, i;
                let { track: l } = e,
                    { shouldShowBuySubscriptionModal: s, showBuySubscriptionModal: n } = (0, e2.q)(),
                    { from: r, utmLink: o } = (0, eB.f)({ contextId: l.id, contextType: ew.K.Various }),
                    {
                        user: c,
                        settings: { isMobile: d },
                        albumCPA: { isPlusCPAPlayerBarEnabled: u },
                        paywall: { modal: _ },
                    } = (0, N.g)(),
                    m = (0, eQ.g)(),
                    p = (0, e0.P)(),
                    v = !c.hasPlus && l.isTrackMusic && ((l.isAvailable && !l.hasModalAccess) || (null == (t = l.mainAlbum) ? void 0 : t.isAvailableOnlyForPlus)),
                    x = (0, e4.N)(),
                    h = u(null == (a = l.mainAlbum) ? void 0 : a.id, null == (i = l.mainAlbum) ? void 0 : i.isNonMusic),
                    g = l.isAvailable && x && !h,
                    { iconSize: f, controlSize: T } = (0, eZ.q)(d),
                    [j, L] = (0, b.useState)(!1),
                    {
                        isPlaying: S,
                        isCurrent: k,
                        togglePlay: I,
                    } = (0, e3.D)({
                        playContextParams: { contextData: { type: ew.K.Various, meta: { id: l.entityId }, from: r, utmLink: o }, loadContextMeta: !0 },
                        entityId: l.entityId,
                    }),
                    E = (0, A.c)(() => {
                        (I(), S || m());
                    }),
                    M = (0, G.w)({ track: l, callback: E, isCurrent: k }),
                    P = (0, A.c)(() => {
                        if (!p()) {
                            if (s && !h) return void n();
                            if (g) return void _.open();
                            M();
                        }
                    }),
                    w = (0, eJ.K)(l),
                    O = (0, A.c)((e) => {
                        e.stopPropagation();
                    });
                return (0, C.jsxs)('div', {
                    className: e9().root,
                    children: [
                        v &&
                            (0, C.jsx)(
                                e$.F,
                                {
                                    blockId: e1.U.BUY_SUBSCRIPTION_BUTTON,
                                    blockType: y.EntityTypes.Button,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, C.jsx)(eG.B, {
                                        objectId: e1.U.BUY_SUBSCRIPTION_BUTTON,
                                        objectType: y.DomainObjectType.Link,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, C.jsx)(e5.h, { text: (0, C.jsx)(eq.A, { id: 'payment.high-quality-offer-button-title' }) }),
                                    }),
                                },
                                l.id,
                            ),
                        (0, C.jsxs)('div', {
                            className: e9().controlsContainer,
                            children: [
                                (0, C.jsx)(e8.D, {
                                    className: (0, ek.$)({ [e9().disabledButtonByDisclaimer]: !l.isAvailable && l.hasModalAccess }),
                                    withRipple: l.isAvailable,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: T,
                                    color: v ? 'secondary' : 'primary',
                                    iconSize: f,
                                    isPlaying: S,
                                    onClick: P,
                                    disabled: !l.isAvailable && !l.hasModalAccess,
                                    children: !d && (0, C.jsx)(eq.A, { id: 'player-actions.listen' }),
                                }),
                                !(null == l ? void 0 : l.isRestrictedByContentSettings) &&
                                    (0, C.jsx)(e6.c, {
                                        isLiked: l.isLiked,
                                        onClick: w,
                                        variant: 'default',
                                        size: T,
                                        iconSize: f,
                                        withRipple: !d,
                                        disabled: !l.isAvailable || !c.isAuthorized,
                                    }),
                                l.isAvailableForInteraction &&
                                    (0, C.jsx)(eX._, {
                                        track: l,
                                        open: j,
                                        onOpenChange: L,
                                        size: T,
                                        icon: (0, C.jsx)(Q.t, { variant: 'more', size: f }),
                                        className: (0, ek.$)(e9().menuButton, { [e9().menuButton_active]: j }),
                                        wrapperClassName: e9().menuWrapper,
                                        onClick: O,
                                        withTrailer: !1,
                                        'data-test-id': Y.e8.pageHeader.TRACK_HEADER_CONTEXT_MENU_BUTTON,
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var tt = a(91086),
                ta = a.n(tt),
                ti = a(43557),
                tl = a.n(ti);
            let ts = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, C.jsxs)('div', {
                        className: tl().root,
                        children: [
                            (0, C.jsx)(ev.W, { className: tl().entityName, isActive: t }),
                            (0, C.jsx)(ev.W, { className: tl().title, isActive: t }),
                            (0, C.jsx)(ef.q, {
                                className: (0, ek.$)(tl().artists, tl().important),
                                shimmerClassName: tl().artist,
                                count: 3,
                                minWidth: 10,
                                maxWidth: 30,
                                isActive: t,
                            }),
                            (0, C.jsxs)('div', {
                                className: tl().controls,
                                children: [
                                    (0, C.jsx)(ev.W, { className: tl().playButton, isActive: t }),
                                    (0, C.jsx)(ev.W, { className: tl().button, isActive: t }),
                                    (0, C.jsx)(ev.W, { className: tl().button, isActive: t }),
                                    (0, C.jsx)(ev.W, { className: tl().button, isActive: t }),
                                ],
                            }),
                        ],
                    });
                },
                tn = (0, h.PA)((e) => {
                    let { track: t, isShimmerVisible: a, isShimmerActive: i, isTrackPage: l } = e,
                        { formatMessage: s } = (0, K.A)(),
                        {
                            settings: { isMobile: n },
                        } = (0, N.g)(),
                        r = null == t ? void 0 : t.explicitDisclaimer,
                        o = (0, b.useMemo)(() => {
                            if (r)
                                return (0, C.jsx)(eY.N, {
                                    className: (0, ek.$)(ta().explicitMark, ta().important),
                                    getDescriptionTexts: t.getDescriptionTexts,
                                    size: 'xxs',
                                    variant: r,
                                });
                        }, [r, null == t ? void 0 : t.getDescriptionTexts]);
                    return a
                        ? (0, C.jsx)(ts, { isShimmerActive: i })
                        : t
                          ? (0, C.jsx)(eW.k, {
                                entityName: s({ id: 'entity-names.track-type' }, { type: (0, eu.y)(t.type) }),
                                entityNameIcon: o,
                                controls: (0, C.jsx)(te, { track: t }),
                                meta: (0, C.jsx)(eK.i, {
                                    className: (0, ek.$)(ta().text, ta().important),
                                    linkClassName: ta().link,
                                    captionClassName: ta().artistCaption,
                                    artists: t.artists,
                                    variant: 'breakWord',
                                    separator: n ? '' : void 0,
                                }),
                                title: t.title,
                                version: t.version,
                                headingVariant: l ? 'h1' : 'div',
                                titleClassName: (0, ek.$)(ta().title, ta().important),
                                metaClassName: (0, ek.$)(ta().meta, ta().important),
                                contentClassName: (0, ek.$)(ta().content, ta().important),
                                withHeadingClamp: !1,
                                entityNameClassName: ta().entityName,
                            })
                          : null;
                }),
                tr = (0, h.PA)(() => {
                    var e, t, a, i, l, n;
                    let { formatMessage: r } = (0, K.A)(),
                        { notify: o } = (0, en.l)(),
                        {
                            user: c,
                            track: d,
                            albumCPA: { isPlusCPAPlayerBarEnabled: u },
                        } = (0, N.g)(),
                        // for PulseSync: BEGIN observe the track lyrics fallback preference
                        lrclibEnabled = usePulseSyncLyricsPreference('modSettings.lrclib.useText'),
                        // for PulseSync: END observe the track lyrics fallback preference
                        _ = u(
                            null == (t = d.meta) || null == (e = t.mainAlbum) ? void 0 : e.id,
                            null == (i = d.meta) || null == (a = i.mainAlbum) ? void 0 : a.isNonMusic,
                        ),
                        { shouldShowSimilarTracks: m } = ((e, t, a) => {
                            let i = null != e ? e : [],
                                l = i.length > 0 && (0, $.f)(t) && !a;
                            return { tracks: l ? i.slice(0, 8) : [], shouldShowSimilarTracks: l };
                        })(d.similarTracks, null == (l = d.meta) ? void 0 : l.type, _),
                        p = (0, A.c)(() => {
                            (d.close(), d.reset());
                        });
                    return (
                        (0, G.w)({ track: d.meta, disclaimerRejectHandler: p, trackModal: { isOpened: d.isOpened, onClose: () => d.close() } }),
                        d.isRejected && o((0, C.jsx)(er.h, { error: r({ id: 'error-messages.error-during-action' }) }), { containerId: es.u.ERROR }),
                        (0, C.jsxs)('div', {
                            'data-test-id': Y.Xk.track.TRACK_PAGE,
                            children: [
                                (0, C.jsxs)('header', {
                                    className: W().header,
                                    children: [
                                        (0, C.jsx)(q.t, {
                                            radius: 'round',
                                            color: 'secondary',
                                            size: 'xxs',
                                            icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                            className: W().closeButton,
                                            onClick: p,
                                            'aria-label': r({ id: 'interface-actions.close' }),
                                            'data-test-id': Y.Xk.track.TRACK_PAGE_CLOSE_BUTTON,
                                        }),
                                        (0, C.jsx)(tn, { track: d.meta, isShimmerVisible: d.isShimmerVisible, isShimmerActive: d.isLoading, isTrackPage: d.isTrackPage }),
                                    ],
                                }),
                                (0, C.jsxs)('div', {
                                    className: W().content,
                                    'data-test-id': Y.Xk.track.TRACK_PAGE_CONTENT,
                                    children: [
                                        (0, C.jsx)(ey, { onModalClose: p }),
                                        // for PulseSync: BEGIN show the track lyrics section when LRCLIB fallback is enabled
                                        d.meta &&
                                            (d.meta.isLyricsAvailable || (lrclibEnabled && d.meta.isAvailable !== !1)) &&
                                            (0, C.jsx)(eP, { track: d.meta }, d.meta.id),
                                        // for PulseSync: END show the track lyrics section when LRCLIB fallback is enabled
                                        m &&
                                            d.similarTracks &&
                                            (0, C.jsx)(ez, {
                                                tracks: d.similarTracks,
                                                contextId: null == (n = d.meta) ? void 0 : n.entityId,
                                                isShimmerVisible: d.isShimmerVisible,
                                                isShimmerActive: d.isLoading,
                                                autoflowSeeds: d.seeds,
                                                shouldResetCarouselScroll: d.shouldReloadMeta,
                                            }),
                                    ],
                                }),
                                d.meta && (0, C.jsx)(el, { user: c, track: d.meta }),
                            ],
                        })
                    );
                }),
                to = (0, h.PA)(() => {
                    var e;
                    let { contentRef: t } = (0, T.g)(),
                        {
                            album: a,
                            track: i,
                            modals: { disclaimerModal: l },
                            settings: { isMobile: s },
                        } = (0, N.g)();
                    (i.trackId && i.albumId && i.isOpened && i.getData(),
                        (0, b.useEffect)(
                            () => () => {
                                i.reset();
                            },
                            [i],
                        ),
                        ((e, t, a) => {
                            var i, l;
                            let s = null != (i = null == e ? void 0 : e.title) ? i : '',
                                n = null != (l = null == t ? void 0 : t.title) ? l : '',
                                r = null == t ? void 0 : t.isLegalRejected,
                                o = (0, b.useCallback)(
                                    (i) => {
                                        if (!a || !e || !t || r) return;
                                        let l = { ...(0, S.f)(e), title: s };
                                        return H(
                                            {
                                                ...((e) =>
                                                    e
                                                        ? { id: e.id, artists: e.artists.map(L.N), durationMs: e.durationMs, title: e.title, type: e.type }
                                                        : { id: 0, artists: [], durationMs: 0, title: '', type: j.S.TRACK })(t),
                                                title: n,
                                            },
                                            l,
                                            i,
                                        );
                                    },
                                    [e, s, t, n, r, a],
                                );
                            (0, k.C)(o);
                        })(a.meta, i.meta, i.isOpened));
                    let n = (0, A.c)((e) => {
                        var t;
                        null == (t = i.onOpenChange) || t.call(i, e);
                    });
                    return s || t
                        ? (0, C.jsx)(g.a, {
                              shouldTrackIncomingDeeplink: !1,
                              pageId: y.AppScreen.TrackScreen,
                              pagePlacement: y.PagePlacements.Right,
                              pageStyle: y.PageStyles.Sheet,
                              mainObjectType: y.DomainObjectType.Track,
                              mainObjectId: null == (e = i.meta) ? void 0 : e.id,
                              children: (0, C.jsx)(f.a, {
                                  size: 'fitContent',
                                  placement: s ? 'default' : 'right',
                                  open: i.isOpened,
                                  onOpenChange: n,
                                  className: W().root,
                                  contentClassName: W().modalContent,
                                  portalNode: s ? null : t,
                                  showHeader: !1,
                                  closeOnOutsidePress: !l.isOpened,
                                  isMobile: s,
                                  lockScroll: s,
                                  children: (0, C.jsx)(tr, {}),
                              }),
                          })
                        : null;
                });
            var tc = a(38053),
                td = a(26756),
                tu = a(81223),
                t_ = a.n(tu);
            let tm = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        { notify: t } = (0, en.l)(),
                        { contentRef: a } = (0, T.g)(),
                        {
                            currentClipInfo: i,
                            settings: { isMobile: l, isWindowsApplication: s },
                            fullscreenVideoPlayer: n,
                        } = (0, N.g)(),
                        { modal: r, clip: o } = i;
                    (!o && i.isClipIdle && i.getClip(), !i.credits && i.isCreditsIdle && i.getCreditsInfo());
                    let c = null == o ? void 0 : o.title,
                        d = null == o ? void 0 : o.explicitDisclaimer,
                        u = (0, b.useMemo)(
                            () =>
                                i.isClipLoading || i.isClipRejected
                                    ? (0, C.jsx)(ef.q, { className: t_().titleShimmer, count: 1 })
                                    : o
                                      ? (0, C.jsxs)('span', {
                                            children: [
                                                c,
                                                d &&
                                                    (0, C.jsx)(eY.N, {
                                                        getDescriptionTexts: o.getDescriptionTexts,
                                                        className: (0, ek.$)(t_().explicitMark, t_().important),
                                                        size: 'xxs',
                                                        variant: d,
                                                    }),
                                            ],
                                        })
                                      : void 0,
                            [o, c, d, i.isClipLoading, i.isClipRejected],
                        );
                    (0, b.useEffect)(
                        () => () => {
                            (r.close(), i.reset());
                        },
                        [i, r],
                    );
                    let _ = (0, b.useCallback)(() => {
                            (r.close(), i.reset());
                        }, [i, r]),
                        m = (0, b.useCallback)(
                            (e) => {
                                var t;
                                (e || i.reset(), null == (t = r.onOpenChange) || t.call(r, e));
                            },
                            [i, r],
                        );
                    i.isRejected &&
                        (_(),
                        t((0, C.jsx)(er.h, { error: e({ id: 'error-messages.error-during-action' }) }), {
                            containerId: n.modal.isOpened ? es.u.FULLSCREEN_ERROR : es.u.ERROR,
                        }));
                    let p = (0, b.useMemo)(() => {
                        var e;
                        return i.isCreditsLoading || i.isCreditsRejected
                            ? (0, C.jsx)(ef.q, {})
                            : (null == (e = i.credits) ? void 0 : e.length)
                              ? i.credits.map((e) => {
                                    let t = (0, C.jsx)(td.D, { children: e.value });
                                    return (0, C.jsx)(tc.O, { infoDescription: t, title: e.title }, e.title);
                                })
                              : null;
                    }, [i.credits, i.isCreditsLoading, i.isCreditsRejected]);
                    return (0, C.jsx)(f.a, {
                        'data-test-id': Y.Kq.clip.CLIP_ABOUT_MODAL,
                        placement: l ? 'default' : 'right',
                        open: r.isOpened,
                        onClose: _,
                        contentClassName: t_().modalContent,
                        title: u,
                        headerClassName: t_().header,
                        className: (0, ek.$)(t_().root, { [t_().root_withFullscreen]: n.modal.isOpened, [t_().root_withWindows]: s }),
                        onOpenChange: m,
                        labelClose: e({ id: 'interface-actions.close' }),
                        portalNode: l || n.modal.isOpened ? null : a,
                        children: (0, C.jsx)('div', { className: t_().content, children: p }),
                    });
                }),
                tp = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, C.jsx)(tm, {});
                });
            var tv = a(97956),
                tx = a(64310),
                tC = a(65840);
            let th = (0, h.PA)(() => {
                let { formatMessage: e } = (0, K.A)(),
                    { currentTrackInfo: t } = (0, N.g)(),
                    { fullTrack: a } = t,
                    i = (0, tC.L)(() => {
                        var t, i, l;
                        if (!(null == a || null == (t = a.mainAlbum) ? void 0 : t.title)) return;
                        let s = (0, C.jsx)(td.D, {
                            href: null == a || null == (i = a.mainAlbum) ? void 0 : i.url,
                            children: null == a || null == (l = a.mainAlbum) ? void 0 : l.title,
                        });
                        return (0, C.jsx)(tc.O, { title: e({ id: 'entity-names.audiobook' }), infoDescription: s });
                    }),
                    l = (0, tC.L)(() => {
                        if (!(null == a ? void 0 : a.shortDescription)) return;
                        let e = (0, C.jsx)(td.D, { children: null == a ? void 0 : a.shortDescription });
                        return (0, C.jsx)(tc.O, { infoDescription: e });
                    });
                return (0, C.jsxs)(C.Fragment, { children: [l, i] });
            });
            var ty = a(86696),
                tg = a.n(ty);
            let tb = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        { currentTrackInfo: t } = (0, N.g)(),
                        a = t.fullTrack,
                        i = (0, b.useMemo)(
                            () =>
                                t.fullDescription
                                    ? (0, C.jsx)('span', { className: tg().text, dangerouslySetInnerHTML: { __html: (0, et.ky)(t.fullDescription) } })
                                    : null == a
                                      ? void 0
                                      : a.shortDescription,
                            [null == a ? void 0 : a.shortDescription, t.fullDescription],
                        ),
                        l = (0, tC.L)(() => {
                            if (!i) return;
                            let e = (0, C.jsx)(td.D, { children: i });
                            return (0, C.jsx)(tc.O, { infoDescription: e });
                        }),
                        s = (0, tC.L)(() => {
                            var t, i, l;
                            if (!(null == a || null == (t = a.mainAlbum) ? void 0 : t.title)) return;
                            let s = (0, C.jsx)(td.D, {
                                href: null == a || null == (i = a.mainAlbum) ? void 0 : i.url,
                                children: null == a || null == (l = a.mainAlbum) ? void 0 : l.title,
                            });
                            return (0, C.jsx)(tc.O, { title: e({ id: 'entity-names.podcast' }), infoDescription: s });
                        });
                    return (0, C.jsxs)(C.Fragment, { children: [l, s] });
                }),
                tA = (0, h.PA)(() => {
                    var e, t, a, i, l;
                    let { formatMessage: s } = (0, K.A)(),
                        { notify: n } = (0, en.l)(),
                        { contentRef: r } = (0, T.g)(),
                        {
                            currentTrackInfo: o,
                            settings: { isMobile: c, isWindowsApplication: d, isLinuxApplication: u },
                            fullscreenPlayer: _,
                            experiments: m,
                        } = (0, N.g)(),
                        { modal: p } = o,
                        v = o.isUGC,
                        x = m.checkExperiment(tv.z.WebEditorsFeatures, 'on');
                    (v && o.isTrackIdle && o.getTrackMeta(),
                        o.fullTrack || !o.isTrackIdle || v || o.getFullTrack(),
                        !o.credits && o.isCreditsIdle && o.getCreditsInfo(),
                        ((null == (e = o.fullTrack) ? void 0 : e.isTrackPodcast) || (null == (a = o.fullTrack) || null == (t = a.mainAlbum) ? void 0 : t.isPodcast)) &&
                            o.getFullDescription(),
                        (0, b.useEffect)(
                            () => () => {
                                (p.close(), o.reset());
                            },
                            [o, p],
                        ));
                    let h = (0, b.useCallback)(() => {
                            (p.close(), o.reset());
                        }, [o, p]),
                        y = (0, b.useCallback)(
                            (e) => {
                                var t;
                                (e || o.reset(), null == (t = p.onOpenChange) || t.call(p, e));
                            },
                            [o, p],
                        );
                    o.isRejected &&
                        (h(),
                        n((0, C.jsx)(er.h, { error: s({ id: 'error-messages.error-during-action' }) }), {
                            containerId: _.isOpened ? es.u.FULLSCREEN_ERROR : es.u.ERROR,
                        }));
                    let g = o.fullTrack,
                        A = null == g ? void 0 : g.explicitDisclaimer,
                        L = (0, b.useMemo)(() => {
                            var e;
                            if (g)
                                return (0, C.jsxs)('span', {
                                    children: [
                                        g.title,
                                        g.version && (0, C.jsx)('span', { className: tg().version, children: g.version }),
                                        A &&
                                            (0, C.jsx)(eY.N, {
                                                className: (0, ek.$)(tg().explicitMark, tg().important, { [tg().explicit]: !g.isTrackNonMusic }),
                                                getDescriptionTexts: null == (e = o.fullTrack) ? void 0 : e.getDescriptionTexts,
                                                size: 'xxs',
                                                variant: A,
                                            }),
                                    ],
                                });
                        }, [g, A, null == (i = o.fullTrack) ? void 0 : i.getDescriptionTexts]),
                        S = (0, b.useMemo)(() => {
                            var e;
                            return (null == g ? void 0 : g.type) === j.S.AUDIOBOOK
                                ? (0, C.jsx)(th, {})
                                : (null == g ? void 0 : g.isTrackPodcast) || (null == g || null == (e = g.mainAlbum) ? void 0 : e.isPodcast)
                                  ? (0, C.jsx)(tb, {})
                                  : void 0;
                        }, [g]),
                        k = (0, b.useMemo)(() => {
                            var e;
                            return (null == (e = o.credits) ? void 0 : e.length)
                                ? o.credits.map((e) => {
                                      let { title: t, value: a } = e,
                                          i = (0, C.jsx)(td.D, { children: a });
                                      return (0, C.jsx)(tc.O, { title: t, infoDescription: i }, t);
                                  })
                                : null;
                        }, [o.credits]),
                        I = (0, b.useMemo)(() => {
                            var e;
                            if ((null == (e = o.fullTrack) ? void 0 : e.major) && x) {
                                let e = o.fullTrack.major.name;
                                if (e) {
                                    let t = (0, C.jsx)(td.D, { children: e });
                                    return (0, C.jsx)(tc.O, { title: 'Major', infoDescription: t }, e);
                                }
                            }
                            return null;
                        }, [null == (l = o.fullTrack) ? void 0 : l.major, x]);
                    return (0, C.jsx)(f.a, {
                        placement: c ? 'default' : 'right',
                        open: p.isOpened,
                        onClose: h,
                        contentClassName: tg().modalContent,
                        title: L,
                        headerClassName: tg().header,
                        className: (0, ek.$)(tg().root, { [tg().root_withFullscreen]: _.isOpened, [tg().root_withCustomControls]: d || u }),
                        overlayClassName: tg().overlay,
                        onOpenChange: y,
                        labelClose: s({ id: 'interface-actions.close' }),
                        portalNode: c || _.isOpened ? null : r,
                        'data-test-id': Y.Xk.track.TRACK_ABOUT_MODAL,
                        closeButtonDataTestId: Y.Xk.track.TRACK_ABOUT_MODAL_CLOSE_BUTTON,
                        children: (0, C.jsxs)('div', {
                            className: tg().content,
                            children: [
                                (o.isTrackLoading || o.isTrackRejected) && (0, C.jsx)(tx.n, { textClassName: tg().textShimmer }),
                                S,
                                (o.isCreditsLoading || o.isCreditsRejected) && (0, C.jsx)(tx.n, { textClassName: tg().textShimmer }),
                                k,
                                I,
                            ],
                        }),
                    });
                }),
                tf = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, C.jsx)(tA, {});
                });
            var tT = a(51611),
                tN = a(8655),
                tj = a(69704),
                tL = a(60906),
                tS = a.n(tL);
            let tk = (0, h.PA)(() => {
                let e = (0, b.useRef)(null),
                    t = (0, b.useRef)(null),
                    { formatMessage: a } = (0, K.A)(),
                    { language: i } = (0, tT.h)(),
                    { contentRef: l } = (0, T.g)(),
                    { theme: s } = (0, tj.W)(),
                    n = (0, X.N)().get(Z.V4),
                    r = (0, J._)(n.feedbackForm.host),
                    {
                        trackComplaint: o,
                        settings: { isMobile: c },
                        fullscreenPlayer: d,
                        slam: u,
                    } = (0, N.g)(),
                    { modal: _, trackId: m } = o,
                    p = (0, b.useCallback)(() => {
                        null !== t.current && (window.clearTimeout(t.current), (t.current = null));
                    }, []),
                    v = (0, b.useCallback)(() => {
                        (p(),
                            (t.current = window.setTimeout(() => {
                                (_.isOpened || o.reset(), (t.current = null));
                            }, 300)));
                    }, [p, _, o]),
                    x = (0, b.useCallback)(() => {
                        (_.close(), v());
                    }, [_, v]),
                    h = (0, b.useCallback)(
                        (e) => {
                            (e ? p() : v(), _.onOpenChange(e));
                        },
                        [p, _, v],
                    );
                ((0, b.useEffect)(() => {
                    u.isOfflineModeEnabled && _.isOpened && x();
                }, [x, _.isOpened, u.isOfflineModeEnabled]),
                    (0, b.useEffect)(
                        () => () => {
                            (p(), _.close(), o.reset());
                        },
                        [p, _, o],
                    ),
                    (0, b.useEffect)(() => {
                        if (!_.isOpened) return;
                        let t = new URL(r).origin,
                            a = (a) => {
                                var i, l;
                                ((e) => {
                                    let { data: t, origin: a, source: i, expectedOrigin: l, expectedSource: s } = e;
                                    if (a !== l || null === s || i !== s || 'string' != typeof t) return !1;
                                    let n = (0, et.UL)(t);
                                    return 'object' == typeof n && null !== n && 'COMPLAINT_RESULT' === n.postMessageType && 'close' === n.action;
                                })({
                                    data: a.data,
                                    origin: a.origin,
                                    source: a.source,
                                    expectedOrigin: t,
                                    expectedSource: null != (l = null == (i = e.current) ? void 0 : i.contentWindow) ? l : null,
                                }) && x();
                            };
                        return (
                            window.addEventListener('message', a),
                            () => {
                                window.removeEventListener('message', a);
                            }
                        );
                    }, [r, x, _.isOpened]));
                let y = (0, b.useMemo)(
                    () =>
                        m
                            ? ((e) => {
                                  let { contentId: t, host: a, lang: i, theme: l } = e,
                                      s = new URL('/complaint', a);
                                  return (s.searchParams.set('contentId', t), s.searchParams.set('theme', l), s.searchParams.set('lang', i), s.toString());
                              })({ contentId: m, host: r, lang: i, theme: s === tN.S.Light ? 'white' : 'black' })
                            : null,
                    [r, i, s, m],
                );
                return (0, C.jsx)(f.a, {
                    className: (0, ek.$)(tS().root, { [tS().root_mobile]: c }),
                    contentClassName: tS().content,
                    open: _.isOpened,
                    size: c ? 'fullscreen' : 'fitContent',
                    placement: 'center',
                    showHeader: !1,
                    isMobile: c,
                    onClose: x,
                    onOpenChange: h,
                    portalNode: c || d.isOpened ? null : l,
                    restoreFocus: !1,
                    transitionDuration: 300,
                    children: y && (0, C.jsx)('iframe', { ref: e, className: tS().iframe, src: y, title: a({ id: 'interface-actions.report-problem' }) }),
                });
            });
            var tI = a(71880),
                tE = a.n(tI);
            // for PulseSync: BEGIN observe plain-text lyrics requests across both views
            const pulseSyncLyricsReaction = a(96706).mJ;
            const getPulseSyncLyricsTrackId = (track, lrclibEnabled) => (track && (track.isLyricsAvailable || lrclibEnabled) ? track.id : void 0);
            // for PulseSync: END observe plain-text lyrics requests across both views
            let tM = (0, h.PA)(() => {
                var e;
                let { formatMessage: t } = (0, K.A)(),
                    { notify: a } = (0, en.l)(),
                    { contentRef: i } = (0, T.g)(),
                    {
                        trackLyrics: l,
                        // for PulseSync: BEGIN identify the active track page for shared lyrics requests
                        track: trackPage,
                        // for PulseSync: END identify the active track page for shared lyrics requests
                        settings: { isMobile: s },
                        fullscreenPlayer: n,
                    } = (0, N.g)(),
                    { modal: r, track: o } = l,
                    c = null == o ? void 0 : o.explicitDisclaimer,
                    // for PulseSync: BEGIN load modal lyrics when LRCLIB fallback is enabled
                    lrclibEnabled = usePulseSyncLyricsPreference('modSettings.lrclib.useText'),
                    d = getPulseSyncLyricsTrackId(o, lrclibEnabled),
                    // for PulseSync: END load modal lyrics when LRCLIB fallback is enabled
                    u = l.isResolved && l.currentTrackId === d;
                // for PulseSync: BEGIN consume each current plain-text lyrics failure once
                const reportLyricsError = (0, A.c)(() =>
                    a((0, C.jsx)(er.h, { error: t({ id: 'error-messages.error-during-action' }) }), { containerId: es.u.ERROR }),
                );
                (0, b.useEffect)(() => {
                    let pageRequestToken;
                    const isActivePage = (id) => trackPage.isOpened && trackPage.isResolved && String(trackPage.meta?.id) === String(id);
                    return pulseSyncLyricsReaction(
                        () => ({
                            token: l.requestToken,
                            id: l.currentTrackId,
                            requested: getPulseSyncLyricsTrackId(l.track, lrclibEnabled),
                            pending: l.isLoading,
                            failed: l.shouldShowErrorNotification,
                            opened: r.isOpened,
                        }),
                        (state, previous) => {
                            if (state.pending && state.token !== previous?.token)
                                pageRequestToken = !state.opened && isActivePage(state.id) ? state.token : null;
                            // for PulseSync: BEGIN suppress expected lyrics-unavailable errors in the modal
                            if (state.failed) {
                                // The provider closes the modal in the same action that rejects the request.
                                const current =
                                    previous?.pending &&
                                    previous.token === state.token &&
                                    state.id != null &&
                                    String(previous.id) === String(state.id) &&
                                    String(l.trackId) === String(state.id) &&
                                    String(l.track?.id) === String(state.id);
                                const fromModal = previous?.opened && previous.requested != null && String(previous.requested) === String(state.id);
                                const fromPage = pageRequestToken === state.token && isActivePage(state.id);
                                l.resetShouldShowError();
                                if (current && (fromModal || fromPage)) reportLyricsError();
                            }
                            // for PulseSync: END suppress expected lyrics-unavailable errors in the modal
                            if (state.opened && state.requested && (!previous?.opened || previous.requested !== state.requested)) void l.getLyrics(state.requested);
                        },
                        { fireImmediately: !0 },
                    );
                }, [l, r, lrclibEnabled, trackPage, reportLyricsError]);
                (0, b.useEffect)(() => {
                    r.isOpened && d && u && l.sendViews({ trackId: d, albumId: null == o ? void 0 : o.albumId });
                }, [d, null == o ? void 0 : o.albumId, u, l, r.isOpened]);
                // for PulseSync: END consume each current plain-text lyrics failure once
                let _ = (0, b.useCallback)(
                    (e) => {
                        var t;
                        null == (t = r.onOpenChange) || t.call(r, e);
                    },
                    [r],
                );
                let m = (0, b.useMemo)(() => {
                    if (o)
                        return (0, C.jsxs)('span', {
                            'data-test-id': Y.e8.content.TRACK_LYRICS_TITLE,
                            children: [
                                o.title,
                                o.version && (0, C.jsx)('span', { className: tE().version, children: o.version }),
                                c &&
                                    (0, C.jsx)(eY.N, {
                                        className: (0, ek.$)(tE().explicitMark, tE().important),
                                        getDescriptionTexts: o.getDescriptionTexts,
                                        size: 'xxs',
                                        variant: c,
                                    }),
                            ],
                        });
                }, [o, null == o ? void 0 : o.title, null == o ? void 0 : o.version, c]);
                return (0, C.jsx)(f.a, {
                    size: 'fitContent',
                    placement: s ? 'default' : 'right',
                    open: r.isOpened,
                    onOpenChange: _,
                    onClose: r.close,
                    className: tE().root,
                    contentClassName: tE().modalContent,
                    portalNode: s || n.isOpened ? null : i,
                    title: m,
                    headerClassName: tE().header,
                    overlayClassName: tE().overlay,
                    labelClose: t({ id: 'interface-actions.close' }),
                    restoreFocus: !0,
                    'data-test-id': Y.e8.content.TRACK_LYRICS_MODAL,
                    closeButtonDataTestId: Y.e8.content.TRACK_LYRICS_CLOSE_BUTTON,
                    lockScroll: s,
                    children: (0, C.jsx)('div', {
                        className: tE().content,
                        'data-test-id': Y.e8.content.TRACK_LYRICS_TEXT,
                        // for PulseSync: BEGIN only show the requested lyrics in the modal
                        children:
                            d &&
                            !(l.isRejected && l.currentTrackId === d) &&
                            (0, C.jsx)(ej, {
                                lyrics: l.lyrics,
                                authors: l.writersNames,
                                source: null == (e = l.major) ? void 0 : e.prettyName,
                                isShimmerVisible: !u,
                                isShimmerActive: l.isLoading,
                            }),
                        // for PulseSync: END only show the requested lyrics in the modal
                    }),
                });
            });
            var tP = a(88542),
                tw = a(74402),
                tO = a(12737),
                tR = a(44450),
                tB = a(26e3),
                tD = a(40210),
                tF = a(86462),
                tU = a(51190),
                tV = a.n(tU),
                tH = a(53643),
                tz = a(26404),
                tW = a.n(tz);
            let tK = () => {
                    let e = (0, tH.j)();
                    return (0, C.jsx)('div', {
                        className: tW().root,
                        'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_LOGO,
                        children: (0, C.jsx)(Q.t, { variant: 'yandexPlus'.concat(e), className: (0, ek.$)(tW().icon, tW()['icon_'.concat(e.toLocaleLowerCase())]) }),
                    });
                },
                tY = (0, h.PA)((e) => {
                    let { hasError: t, children: a, ...i } = e,
                        {
                            settings: { isMobile: l },
                        } = (0, N.g)(),
                        { formatMessage: s } = (0, K.A)();
                    return (0, C.jsxs)(f.a, {
                        size: 'fitContent',
                        placement: l ? 'default' : 'center',
                        labelClose: s({ id: 'interface-actions.close' }),
                        className: (0, ek.$)(tV().root, { [tV().root_mobile]: l, [tV().root_error]: t }),
                        headerClassName: tV().header,
                        contentClassName: tV().content,
                        ...i,
                        closeButtonDataTestId: Y.e8.crackdownModal.CRACKDOWN_MODAL_CLOSE_BUTTON,
                        children: [!l && (0, C.jsx)(tK, {}), (0, C.jsx)('div', { className: tV().contentWrapper, children: a })],
                    });
                });
            var tq = a(81038),
                tQ = a(52048),
                t$ = a.n(tQ);
            let tG = (e) => {
                    let { children: t, forwardRef: a, text: i, isMobile: l, showSpinner: s, size: n = 'm', className: r, ...o } = e;
                    return (0, C.jsx)(q.t, {
                        className: (0, ek.$)(t$().button, { [t$().button_mobile]: l }, r),
                        isBlock: !0,
                        radius: 'xxxl',
                        size: n,
                        ref: a,
                        spinner: s ? (0, C.jsx)(tq.y, {}) : null,
                        ...o,
                        children: null != t ? t : (0, C.jsx)(eA.t, { className: t$().text, variant: 'div', size: 'm', children: i }),
                    });
                },
                tZ = (0, b.forwardRef)((e, t) => (0, C.jsx)(tG, { forwardRef: t, ...e })),
                tX = (e) => {
                    let { isMobile: t, isActive: a, className: i } = e;
                    return (0, C.jsx)(ev.W, { className: (0, ek.$)(t$().shimmer, { [t$().shimmer_mobile]: t }, i), isActive: a, radius: 'xxxl' });
                };
            var tJ = a(58390),
                t0 = a(73441),
                t1 = a.n(t0);
            let t2 = (0, h.PA)(() => {
                    let {
                            modals: { crackdownModal: e },
                        } = (0, N.g)(),
                        t = (0, tJ.useRouter)(),
                        a = (0, X.N)().get(Z.QG),
                        i = (0, A.c)(() => {
                            (e.close(), a.authorizationUrl && t.push(a.authorizationUrl));
                        });
                    return (0, C.jsx)(q.t, {
                        className: (0, ek.$)(t1().button, t1().important),
                        variant: 'default',
                        color: 'secondary',
                        isBlock: !0,
                        radius: 'xxxl',
                        size: 'xs',
                        onClick: i,
                        'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_ALREADY_IN_PLUS_BUTTON,
                        children: (0, C.jsx)(eA.t, {
                            className: t1().buttonMainText,
                            variant: 'span',
                            children: (0, C.jsx)(eq.A, { id: 'buy-subscription.already-in-plus', values: { nbsp: '\xa0' } }),
                        }),
                    });
                }),
                t4 = 'crackdown-buy-subscription-button',
                t3 = (0, h.PA)((e) => {
                    let { withAlreadyInPlusButton: t } = e,
                        {
                            user: a,
                            modals: { crackdownModal: i },
                        } = (0, N.g)(),
                        [l, s] = (0, tP.d)(),
                        [n, r] = (0, b.useState)(i.isOpened),
                        {
                            mainText: o,
                            mainTextA11y: c,
                            additionText: d,
                            isShimmerVisible: u,
                            isShimmerActive: _,
                            openPaymentWidgetModal: m,
                            saveOfferAndAuthorize: p,
                        } = (0, tF.D)({ storeName: 'music', isEnabled: n, offerElement: { element: l, intersectionPropertyId: t4 } }),
                        v = (0, A.c)(() => {
                            if ((i.close(), !a.isAuthorized)) return void p();
                            m();
                        }),
                        x = (0, tC.L)(() =>
                            u
                                ? (0, C.jsx)(tX, { className: (0, ek.$)(t1().button, t1().important), isActive: _ })
                                : (0, C.jsxs)(tZ, {
                                      className: (0, ek.$)(t1().button, t1().important),
                                      color: 'plus',
                                      size: 'xs',
                                      ref: s,
                                      'data-intersection-property-id': t4,
                                      onClick: v,
                                      'aria-label': c,
                                      'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_SUBSCRIPTION_BUTTON,
                                      children: [
                                          (0, C.jsx)(eA.t, { variant: 'div', className: t1().buttonMainText, children: o }),
                                          d && (0, C.jsx)(eA.t, { variant: 'div', size: 'm', weight: 'normal', children: d }),
                                      ],
                                  }),
                        );
                    return (
                        (0, b.useEffect)(() => {
                            setTimeout(() => {
                                r(!0);
                            }, 2500);
                        }, []),
                        (0, C.jsxs)(tY, {
                            open: i.isOpened,
                            onClose: i.close,
                            'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL,
                            children: [
                                (0, C.jsx)('div', {
                                    className: tV().growContainer,
                                    'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_PICTURE,
                                    children: (0, C.jsx)(tw._, {
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.672491383c0f014022130e5b/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.6724913d3c0f014022130e5e/orig 2x',
                                    }),
                                }),
                                (0, C.jsxs)('div', {
                                    className: tV().text,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, C.jsx)(eo.t, {
                                            variant: 'h1',
                                            size: 'xl',
                                            className: tV().title,
                                            'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_TITLE_TEXT,
                                            children: (0, C.jsx)(eq.A, { id: 'crackdown.title', values: { br: (0, C.jsx)('br', {}), nbsp: '\xa0' } }),
                                        }),
                                        (0, C.jsx)(eA.t, {
                                            variant: 'span',
                                            size: 'm',
                                            className: tV().description,
                                            'data-test-id': Y.e8.crackdownModal.CRACKDOWN_MODAL_DESCRIPTION_TEXT,
                                            children: (0, C.jsx)(eq.A, { id: 'crackdown.description', values: { br: (0, C.jsx)('br', {}), nbsp: '\xa0' } }),
                                        }),
                                    ],
                                }),
                                (0, C.jsxs)(tO.t, {
                                    children: [
                                        (0, C.jsx)(eo.t, { variant: 'h1', children: (0, C.jsx)(eq.A, { id: 'crackdown.title', values: { br: ' ', nbsp: '\xa0' } }) }),
                                        (0, C.jsx)(eA.t, {
                                            variant: 'div',
                                            children: (0, C.jsx)(eq.A, { id: 'crackdown.description', values: { br: ' ', nbsp: '\xa0' } }),
                                        }),
                                    ],
                                }),
                                (0, C.jsxs)('div', { className: tV().buttons, children: [x, t && (0, C.jsx)(t2, {})] }),
                            ],
                        })
                    );
                });
            t3.displayName = 'CrackdownModalComponent';
            let t6 = (e) => (0, C.jsx)(tR.r, { page: tB.l.CRACKDOWN_SCREEN, places: [tD.R.TOP_BUTTON], children: (0, C.jsx)(t3, { ...e }) });
            var t8 = a(79272),
                t5 = a(78940),
                t7 = a(6900),
                t9 = a(49556),
                ae = a.n(t9);
            let at = (0, h.PA)(() => {
                let { downloadMobileApp: e, user: t, settings: a } = (0, N.g)(),
                    { formatMessage: i } = (0, K.A)(),
                    l = (0, t8.q)({ browserInfo: a.browserInfo, login: t.account.data.login }),
                    s = (0, t5.Z)(l());
                return (0, C.jsxs)('div', {
                    className: (0, ek.$)(ae().root, (0, t7.J)(tN.S.Dark)),
                    children: [
                        (0, C.jsx)(q.t, {
                            className: ae().closeButton,
                            radius: 'round',
                            size: 'xxs',
                            icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                            'aria-label': i({ id: 'interface-actions.close' }),
                            onClick: e.modal.close,
                        }),
                        (0, C.jsxs)('div', {
                            className: ae().text,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    variant: 'h1',
                                    size: 'xl',
                                    weight: 'bold',
                                    children: (0, C.jsx)(eq.A, { id: 'download-mobile-app.title', values: { nbsp: '\xa0' } }),
                                }),
                                (0, C.jsx)(eA.t, {
                                    className: ae().subtitle,
                                    variant: 'p',
                                    size: 'l',
                                    weight: 'bold',
                                    children: (0, C.jsx)(eq.A, { id: 'download-mobile-app.subtitle', values: { nbsp: '\xa0' } }),
                                }),
                            ],
                        }),
                        (0, C.jsxs)('div', {
                            className: ae().buttons,
                            children: [
                                (0, C.jsx)(q.t, {
                                    role: 'link',
                                    className: ae().button,
                                    color: 'primary',
                                    size: 'm',
                                    radius: 'xxxl',
                                    onClick: s,
                                    children: (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, C.jsx)(eq.A, { id: 'download-mobile-app.listen-in-app' }),
                                    }),
                                }),
                                (0, C.jsx)(q.t, {
                                    className: (0, ek.$)(ae().button, ae().stayButton),
                                    variant: 'text',
                                    size: 'm',
                                    color: 'secondary',
                                    radius: 'xxxl',
                                    onClick: e.modal.close,
                                    children: (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, C.jsx)(eq.A, { id: 'download-mobile-app.stay' }),
                                    }),
                                }),
                            ],
                        }),
                    ],
                });
            });
            var aa = a(6930),
                ai = a.n(aa);
            let al = (0, h.PA)(() => {
                let { downloadMobileApp: e } = (0, N.g)();
                return (0, C.jsx)(f.a, {
                    className: ai().root,
                    contentClassName: ai().content,
                    open: e.modal.isOpened,
                    size: 'fullscreen',
                    placement: 'center',
                    showHeader: !1,
                    closeOnOutsidePress: !1,
                    overlayColor: 'full',
                    onOpenChange: e.modal.onOpenChange,
                    onClose: e.modal.close,
                    children: (0, C.jsx)(at, {}),
                });
            });
            var as = a(64184);
            let an = () => {
                let {
                    familyInvite: { modal: e, isSuccess: t, reset: a },
                } = (0, N.g)();
                return (0, b.useCallback)(() => {
                    if ((e.close(), t)) return void window.location.reload();
                    a();
                }, [e, t, a]);
            };
            var ar = a(11028),
                ao = a(49333),
                ac = a.n(ao);
            let ad = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = an();
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsxs)('div', {
                                className: tV().text,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tV().title,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, C.jsx)(eq.A, { id: 'family.invitation-error-title' }),
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tV().description,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, C.jsx)(eq.A, { id: 'family.invitation-error-description' }),
                                    }),
                                ],
                            }),
                            (0, C.jsx)('div', {
                                className: tV().buttons,
                                children: (0, C.jsx)(tZ, {
                                    color: 'primary',
                                    isMobile: t,
                                    text: e({ id: 'interface-actions.confirm' }),
                                    onClick: a,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_INVITATION_ERROR_BUTTON_CONFIRM,
                                }),
                            }),
                        ],
                    });
                }),
                au = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            settings: { isMobile: t },
                            paywall: { modal: a },
                        } = (0, N.g)(),
                        i = an(),
                        l = (0, b.useCallback)(() => {
                            (i(), a.open());
                        }, [i, a]);
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsxs)('div', {
                                className: tV().text,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tV().title,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, C.jsx)(eq.A, { id: 'family.subscription-error-title' }),
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tV().description,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, C.jsx)(eq.A, { id: 'family.subscription-error-description' }),
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('div', {
                                className: tV().buttons,
                                children: [
                                    (0, C.jsx)(tZ, {
                                        color: 'primary',
                                        isMobile: t,
                                        text: e({ id: 'family.about1' }),
                                        onClick: l,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_SUBSCRIPTION_ERROR_BUTTON_ABOUT,
                                    }),
                                    (0, C.jsx)(tZ, {
                                        color: 'secondary',
                                        isMobile: t,
                                        text: (0, C.jsx)(eq.A, { id: 'family.later' }),
                                        onClick: i,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_SUBSCRIPTION_ERROR_BUTTON_LATER,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                a_ = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            familyInvite: { retry: t },
                        } = (0, N.g)();
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsxs)('div', {
                                className: tV().text,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tV().title,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, C.jsx)(eq.A, { id: 'family.unknown-error-title' }),
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tV().description,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, C.jsx)(eq.A, { id: 'family.unknown-error-description' }),
                                    }),
                                ],
                            }),
                            (0, C.jsx)('div', {
                                className: tV().buttons,
                                children: (0, C.jsx)(tZ, {
                                    color: 'primary',
                                    text: e({ id: 'family.retry' }),
                                    onClick: t,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_UNKNOWN_ERROR_BUTTON_RETRY,
                                }),
                            }),
                        ],
                    });
                }),
                am = { [ar.C.INVITATION_IS_INVALID]: (0, C.jsx)(ad, {}), [ar.C.SUBSCRIPTION_IS_NOT_AVAILABLE]: (0, C.jsx)(au, {}), [ar.C.UNKNOWN]: (0, C.jsx)(a_, {}) },
                ap = (0, h.PA)(() => {
                    let {
                            familyInvite: { error: e },
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = t || e === ar.C.SUBSCRIPTION_IS_NOT_AVAILABLE;
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)('div', {
                                className: (0, ek.$)(tV().growContainer, tV().growContainer_withoutPaddings),
                                children: (0, C.jsx)(tw._, {
                                    className: (0, ek.$)(ac().image, { [ac().image_small]: a }),
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.6724b88e3c0f01402213116b/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6724b88c3c0f01402213116a/orig 2x',
                                    fit: 'contain',
                                    'aria-hidden': !0,
                                }),
                            }),
                            am[null != e ? e : ar.C.UNKNOWN],
                        ],
                    });
                });
            var av = a(91292),
                ax = a(47436),
                aC = a(35765),
                ah = a.n(aC);
            let ay = (e) => {
                    let { avatarSrc: t, name: a, isMobile: i } = e;
                    return (0, C.jsxs)('div', {
                        className: (0, ek.$)(ah().root, { [ah().root_mobile]: i }),
                        children: [
                            (0, C.jsx)(ax.n, {
                                className: (0, ek.$)(ah().icon, ah().important),
                                avatarSrc: t,
                                hasPlus: !0,
                                'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_INVITER_AVATAR,
                            }),
                            (0, C.jsx)(eA.t, {
                                className: ah().name,
                                variant: 'div',
                                size: 'm',
                                'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_INVITER_NAME,
                                children: a,
                            }),
                        ],
                    });
                },
                ag = (e) => {
                    let { isActive: t, isMobile: a } = e;
                    return (0, C.jsxs)('div', {
                        className: (0, ek.$)(ah().root, { [ah().root_mobile]: a }),
                        children: [
                            (0, C.jsx)(ev.W, { className: ah().iconShimmer, isActive: t, radius: 'round' }),
                            (0, C.jsx)(ev.W, { className: ah().nameShimmer, isActive: t, radius: 'xs' }),
                        ],
                    });
                };
            var ab = a(96353),
                aA = a.n(ab);
            let af = (0, h.PA)(() => {
                let {
                        user: e,
                        location: t,
                        settings: { isMobile: a },
                        familyInvite: {
                            isInfoShimmerVisible: i,
                            isInfoShimmerActive: l,
                            isAcceptanceActive: s,
                            info: { data: n },
                            acceptInvite: r,
                        },
                    } = (0, N.g)(),
                    { name: o = '', avatarUrl: c = '' } = n || {},
                    d = (0, X.N)(),
                    u = (0, tJ.useRouter)(),
                    _ = d.get(Z.QG),
                    m = an(),
                    p = (0, b.useCallback)(() => {
                        if (!e.isAuthorized) {
                            _.authorizationUrl && u.push(_.authorizationUrl);
                            return;
                        }
                        r();
                    }, [_.authorizationUrl, u, e.isAuthorized, r]),
                    v = (0, b.useMemo)(
                        () => (i ? (0, C.jsx)(ag, { isActive: l, isMobile: a }) : (0, C.jsx)(ay, { avatarSrc: c, name: o, isMobile: a })),
                        [i, l, a, c, o],
                    ),
                    x = (0, b.useMemo)(
                        () =>
                            i
                                ? (0, C.jsx)(tX, { isActive: l, isMobile: a })
                                : (0, C.jsx)(tZ, {
                                      color: 'plus',
                                      isMobile: a,
                                      text: (0, C.jsx)(eq.A, { id: 'family.accept' }),
                                      onClick: p,
                                      showSpinner: s,
                                      'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_BUTTON_ACCEPT,
                                  }),
                        [i, l, s, a, p],
                    );
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)('div', { className: (0, ek.$)(tV().growContainer, aA().growContainer, aA().important), children: v }),
                        (0, C.jsxs)('div', {
                            className: tV().text,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    variant: 'h1',
                                    size: 'xl',
                                    className: tV().title,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_TITLE,
                                    children: (0, C.jsx)(eq.A, { id: 'family.info-title', values: { br: '\n' } }),
                                }),
                                (0, C.jsx)(eA.t, {
                                    variant: 'span',
                                    size: 'm',
                                    className: tV().description,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_DESCRIPTION,
                                    children: (0, C.jsx)(eq.A, { id: 'family.info-description', values: { br: '\n' } }),
                                }),
                                (0, C.jsx)(av.N, {
                                    target: '_blank',
                                    href: 'https://yandex.'.concat(t.tld, '/legal/yandex_plus_conditions/'),
                                    icon: (0, C.jsx)(Q.t, { variant: 'arrowRight', size: 'xxxs', className: tV().linkArrow }),
                                    iconPosition: 'right',
                                    className: tV().link,
                                    containerClassName: tV().linkContainer,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_TERMS,
                                    children: (0, C.jsx)(eA.t, { type: 'controls', variant: 'span', size: 'm', children: (0, C.jsx)(eq.A, { id: 'family.terms' }) }),
                                }),
                            ],
                        }),
                        (0, C.jsxs)('div', {
                            className: tV().buttons,
                            children: [
                                x,
                                (0, C.jsx)(tZ, {
                                    color: 'secondary',
                                    isMobile: a,
                                    text: (0, C.jsx)(eq.A, { id: 'family.reject' }),
                                    onClick: m,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_BUTTON_REJECT,
                                }),
                            ],
                        }),
                    ],
                });
            });
            var aT = a(1425),
                aN = a.n(aT);
            let aj = (0, h.PA)(() => {
                    let {
                            location: e,
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = an();
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)('div', {
                                className: tV().growContainer,
                                children: (0, C.jsx)(tw._, {
                                    className: (0, ek.$)(aN().image, { [aN().image_mobile]: t }),
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6724a5445724776f278ec59d/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6724a5445724776f278ec59d/orig 2x',
                                    fit: 'contain',
                                    'aria-hidden': !0,
                                }),
                            }),
                            (0, C.jsxs)('div', {
                                className: tV().text,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tV().title,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_TITLE,
                                        children: (0, C.jsx)(eq.A, { id: 'family.success-title' }),
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tV().description,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_DESCRIPTION,
                                        children: (0, C.jsx)(eq.A, { id: 'family.success-description', values: { br: '\n' } }),
                                    }),
                                    (0, C.jsx)(av.N, {
                                        target: '_blank',
                                        href: 'https://plus.yandex.'.concat(e.tld, '/'),
                                        icon: (0, C.jsx)(Q.t, { variant: 'arrowRight', size: 'xxxs', className: tV().linkArrow }),
                                        iconPosition: 'right',
                                        className: tV().link,
                                        containerClassName: tV().linkContainer,
                                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_ABOUT,
                                        children: (0, C.jsx)(eA.t, { type: 'controls', variant: 'span', size: 'm', children: (0, C.jsx)(eq.A, { id: 'family.about' }) }),
                                    }),
                                ],
                            }),
                            (0, C.jsx)('div', {
                                className: tV().buttons,
                                children: (0, C.jsx)(tZ, {
                                    color: 'plus',
                                    isMobile: t,
                                    text: (0, C.jsx)(eq.A, { id: 'family.go-to-music' }),
                                    onClick: a,
                                    'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_BUTTON_FINISH,
                                }),
                            }),
                        ],
                    });
                }),
                aL = { [as._.INFO]: (0, C.jsx)(af, {}), [as._.SUCCESS]: (0, C.jsx)(aj, {}) },
                aS = (0, h.PA)(() => {
                    let {
                            familyInvite: { modal: e, step: t, hasError: a },
                        } = (0, N.g)(),
                        i = an(),
                        l = (0, b.useCallback)(
                            (t) => {
                                (t || i(), e.onOpenChange(t));
                            },
                            [i, e],
                        ),
                        s = (0, b.useMemo)(() => (a ? (0, C.jsx)(ap, {}) : aL[t]), [a, t]);
                    return (0, C.jsx)(tY, {
                        open: e.isOpened,
                        hasError: a,
                        onOpenChange: l,
                        onClose: i,
                        'data-test-id': Y.e8.familyInvite.FAMILY_INVITE_MODAL,
                        children: s,
                    });
                });
            var ak = a(30282),
                aI = a(9630),
                aE = a(64862),
                aM = a(30688),
                aP = (function (e) {
                    return ((e.RU = 'ru'), (e.BY = 'by'), (e.KZ = 'kz'), (e.UZ = 'uz'), (e.KG = 'kg'), (e.AZ = 'az'), (e.AM = 'am'), (e.GE = 'ge'), (e.TR = 'tr'), e);
                })({}),
                aw = (function (e) {
                    return ((e.RU = 'ru'), (e.BY = 'by'), (e.OTHER = 'other'), e);
                })({});
            let aO = { [aP.RU]: aw.RU, [aP.BY]: aw.BY };
            var aR = a(3005),
                aB = a.n(aR),
                aD = (function (e) {
                    return ((e.RECOMMENDATIONS = 'recommendations'), (e.TRANSFER_TRACKS = 'transfer-tracks'), e);
                })({}),
                aF = a(72110),
                aU = a.n(aF),
                aV = a(50180),
                aH = a.n(aV);
            let az = (e) => {
                let { className: t, children: a, ...i } = e;
                return (0, C.jsxs)('section', {
                    className: (0, ek.$)(aH().root, t),
                    ...i,
                    children: [
                        (0, C.jsx)(eo.t, {
                            className: aH().title,
                            variant: 'h2',
                            size: 'xxl',
                            children: (0, C.jsx)(eq.A, { id: 'faq.title', values: { nbsp: '\xa0' } }),
                        }),
                        (0, C.jsx)('div', { className: aH().content, children: a }),
                    ],
                });
            };
            var aW = a(74743),
                aK = a.n(aW);
            let aY = (e) => {
                let { children: t } = e;
                return (0, C.jsx)(eA.t, { className: aK().root, variant: 'span', size: 'l', weight: 'normal', children: t });
            };
            var aq = a(16967),
                aQ = a(38709),
                a$ = a.n(aQ);
            let aG = (e) => {
                let { className: t, isCollapsed: a } = e;
                return (0, C.jsx)('div', { className: (0, ek.$)(a$().root, { [a$().root_collapsed]: a }, t) });
            };
            var aZ = a(43453),
                aX = a.n(aZ);
            let aJ = {
                    exit: aX().answerContainer_exit,
                    exitActive: aX().answerContainer_exit_active,
                    enter: aX().answerContainer_enter,
                    enterActive: aX().answerContainer_enter_active,
                },
                a0 = (e) => {
                    let { question: t, answer: a, questionDataTestId: i, answerDataTestId: l } = e,
                        { state: s, toggle: n } = (0, eg.e)(!0),
                        r = (0, b.useRef)(null);
                    return (0, C.jsxs)('div', {
                        className: aX().root,
                        children: [
                            (0, C.jsxs)(q.t, {
                                className: aX().questionContainer,
                                withRipple: !1,
                                withHover: !1,
                                variant: 'text',
                                onClick: n,
                                'aria-expanded': !s,
                                'data-test-id': i,
                                children: [t, (0, C.jsx)(aG, { className: aX().questionCollapse, isCollapsed: s })],
                            }),
                            (0, C.jsx)(aq.A, {
                                nodeRef: r,
                                in: !s,
                                timeout: 300,
                                classNames: aJ,
                                unmountOnExit: !0,
                                children: (0, C.jsx)('div', {
                                    className: aX().answerContainer,
                                    ref: r,
                                    'data-test-id': l,
                                    children: (0, C.jsx)('div', { className: aX().answer, children: a }),
                                }),
                            }),
                        ],
                    });
                };
            var a1 = a(90503),
                a2 = a.n(a1);
            let a4 = (e) => {
                    let { children: t } = e;
                    return (0, C.jsx)(eA.t, { className: a2().root, variant: 'span', size: 'm', children: t });
                },
                a3 = (e) => {
                    let { className: t, faqProps: a, variant: i } = e,
                        { location: l } = (0, N.g)(),
                        s = {
                            cancelUntilEndQuestion: (0, C.jsx)(eq.A, { id: 'paywall.faq-question-cancel-until-end-other-countries', values: { nbsp: ' ' } }),
                            cancelUntilEndStep1Link: (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end-step-1-link-other-countries' }),
                            cancelUntilEndStep2: (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end-step-2-other-countries', values: { nbsp: ' ' } }),
                            afraidForgetCancel: (0, C.jsx)(eq.A, { id: 'paywall.faq-question-afraid-forget-cancel-other-countries', values: { nbsp: ' ' } }),
                            whereElseSubscribe: (0, C.jsx)(eq.A, { id: 'paywall.faq-question-where-else-subscribe-other-countries', values: { nbsp: ' ' } }),
                        };
                    i === aw.RU &&
                        ((s.cancelUntilEndQuestion = (0, C.jsx)(eq.A, { id: 'paywall.faq-question-cancel-until-end', values: { nbsp: ' ' } })),
                        (s.cancelUntilEndStep1Link = (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end-step-1-link' })),
                        (s.cancelUntilEndStep2 = (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end-step-2', values: { nbsp: ' ' } })),
                        (s.afraidForgetCancel = (0, C.jsx)(eq.A, { id: 'paywall.faq-question-afraid-forget-cancel', values: { nbsp: ' ' } })),
                        (s.whereElseSubscribe = (0, C.jsx)(eq.A, { id: 'paywall.faq-question-where-else-subscribe', values: { nbsp: ' ' } })));
                    let n = {
                        nbsp: '\xa0',
                        steps: (0, C.jsxs)('ul', {
                            className: aK().list,
                            children: [
                                (0, C.jsx)('li', {
                                    className: aK().listITem,
                                    children: (0, C.jsx)(eq.A, {
                                        id: 'paywall.faq-answer-cancel-until-end-step-1',
                                        values: {
                                            link: (0, C.jsx)(av.N, {
                                                className: aK().link,
                                                href: 'http://plus.yandex.'.concat(l.tld, '/my'),
                                                target: '_blank',
                                                children: s.cancelUntilEndStep1Link,
                                            }),
                                        },
                                    }),
                                }),
                                (0, C.jsx)('li', { className: aK().listITem, children: s.cancelUntilEndStep2 }),
                            ],
                        }),
                    };
                    return (0, C.jsxs)(az, {
                        className: t,
                        ...a,
                        'data-test-id': Y.e8.paywall.PAYWALL_FAQ_SECTION,
                        children: [
                            (0, C.jsx)(a0, {
                                question: (0, C.jsx)(a4, { children: (0, C.jsx)(eq.A, { id: 'paywall.faq-question-without-card-binding' }) }),
                                answer: (0, C.jsx)(aY, { children: (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-without-card-binding', values: { nbsp: '\xa0' } }) }),
                                questionDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_DEMO_PERIOD_QUESTION,
                                answerDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_DEMO_PERIOD_ANSWER,
                            }),
                            (0, C.jsx)(a0, {
                                question: (0, C.jsx)(a4, { children: s.afraidForgetCancel }),
                                answer: (0, C.jsx)(aY, { children: (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-afraid-forget-cancel', values: { nbsp: '\xa0' } }) }),
                                questionDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_FORGET_CANCEL_SUB_QUESTION,
                                answerDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_FORGET_CANCEL_SUB_ANSWER,
                            }),
                            (0, C.jsx)(a0, {
                                question: (0, C.jsx)(a4, { children: s.cancelUntilEndQuestion }),
                                answer: (0, C.jsx)(aY, {
                                    children:
                                        i === aw.RU
                                            ? (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end', values: n })
                                            : (0, C.jsx)(eq.A, { id: 'paywall.faq-answer-cancel-until-end-other-countries', values: n }),
                                }),
                                questionDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_CAN_CANCEL_SUB_QUESTION,
                                answerDataTestId: Y.e8.paywall.PAYWALL_FAQ_ITEM_CAN_CANCEL_SUB_ANSWER,
                            }),
                            !1,
                        ],
                    });
                };
            var a6 = a(3150),
                a8 = a(99839),
                a5 = a(51072),
                a7 = a(65797),
                a9 = a.n(a7);
            let ie = (0, h.PA)((e) => {
                    let { links: t, ageRestriction: a } = e,
                        { location: i } = (0, N.g)(),
                        { language: l } = (0, tT.h)(),
                        { formatDate: s } = (0, K.A)(),
                        n = (0, a5.D)(a6.j.YANDEX, i.tld, l),
                        r = (0, a5.D)(a6.j.PAYWALL_YANDEX_PROJECTS, i.tld, l);
                    return (0, C.jsxs)('footer', {
                        className: a9().root,
                        'data-test-id': Y.e8.paywall.PAYWALL_FOOTER,
                        children: [
                            (0, C.jsx)('ul', {
                                className: (0, ek.$)(a9().list, a9().list_primary),
                                children: t.map((e) => {
                                    let { variant: t, text: a, testId: s } = e;
                                    return (0, C.jsx)(
                                        'li',
                                        {
                                            className: a9().item,
                                            'data-test-id': s,
                                            children: (0, C.jsx)(av.N, {
                                                className: (0, ek.$)(a9().link, a9().important),
                                                href: (0, a5.D)(t, i.tld, l),
                                                children: (0, C.jsx)(eA.t, { type: 'controls', variant: 'span', size: 'l', weight: 'medium', children: a }),
                                            }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, C.jsxs)('ul', {
                                className: (0, ek.$)(a9().list, a9().list_secondary),
                                children: [
                                    (0, C.jsx)('li', {
                                        className: a9().item,
                                        'data-test-id': Y.e8.paywall.PAYWALL_FOOTER_ITEM_YANDEX_LINK,
                                        children: (0, C.jsx)(av.N, {
                                            className: (0, ek.$)(a9().link, a9().important),
                                            target: '_blank',
                                            href: n,
                                            children: (0, C.jsxs)(eA.t, {
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'l',
                                                weight: 'medium',
                                                children: ['\xa9', ' 2018–', s(new Date(), (0, a8.m)()), '\xa0', (0, C.jsx)(eq.A, { id: 'footer.yandex-music' })],
                                            }),
                                        }),
                                    }),
                                    (0, C.jsxs)('li', {
                                        className: a9().item,
                                        'data-test-id': Y.e8.paywall.PAYWALL_FOOTER_ITEM_ALL_PROJECTS_LINK,
                                        children: [
                                            (0, C.jsx)(av.N, {
                                                className: (0, ek.$)(a9().link, a9().important),
                                                target: '_blank',
                                                href: r,
                                                children: (0, C.jsx)(eA.t, {
                                                    type: 'controls',
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    children: (0, C.jsx)(eq.A, { id: 'footer.yandex-project' }),
                                                }),
                                            }),
                                            (0, C.jsx)(eA.t, {
                                                className: (0, ek.$)(a9().item, a9().ageRestriction),
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'l',
                                                weight: 'medium',
                                                children: a,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                it = (e) => {
                    let { variant: t } = e,
                        a =
                            t === aw.RU
                                ? (0, C.jsx)(eq.A, { id: 'paywall-footer.subscription-terms-link' })
                                : (0, C.jsx)(eq.A, { id: 'paywall-footer.subscription-terms-link-other-countries' });
                    return (0, C.jsx)(ie, {
                        ageRestriction: '0+',
                        links: [
                            { variant: a6.j.PAYWALL_SUBSCRIPTION_TERMS, text: a, testId: Y.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_SUB },
                            {
                                variant: a6.j.PAYWALL_PRIVILEGE_TERMS,
                                text: (0, C.jsx)(eq.A, { id: 'paywall-footer.privileges-terms-link' }),
                                testId: Y.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_PRIVILEGE,
                            },
                            {
                                variant: a6.j.PAYWALL_CASHBACK_TERMS,
                                text: (0, C.jsx)(eq.A, { id: 'paywall-footer.cashback-terms-link' }),
                                testId: Y.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_CASHBACK,
                            },
                            {
                                variant: a6.j.PAYWALL_PROMOTION_TERMS,
                                text: (0, C.jsx)(eq.A, { id: 'paywall-footer.promotion-terms-link' }),
                                testId: Y.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_PROMO,
                            },
                            {
                                variant: a6.j.PAYWALL_SUPPORT,
                                text: (0, C.jsx)(eq.A, { id: 'paywall-footer.support-link' }),
                                testId: Y.e8.paywall.PAYWALL_FOOTER_ITEM_SUPPORT,
                            },
                        ],
                    });
                };
            var ia = a(61386),
                ii = a.n(ia);
            let il = (e) => {
                let { variant: t = 'horizontal', className: a, text: i, imageAlign: l = 'center', imageSrc: s, image2xSrc: n, ...r } = e;
                return (0, C.jsxs)('div', {
                    className: (0, ek.$)(ii().root, ii()['root_'.concat(t)], a),
                    ...(0, et.OZ)(r),
                    children: [
                        (0, C.jsx)('div', {
                            className: ii().textContainer,
                            children: (0, C.jsx)(eo.t, { variant: 'h3', size: 'xl', className: ii().text, children: i }),
                        }),
                        (0, C.jsx)('div', {
                            className: (0, ek.$)(ii().imageContainer, ii()['imageContainer_align_'.concat(l)]),
                            children: (0, C.jsx)(tw._, {
                                className: ii().image,
                                src: s,
                                srcSet: n ? ''.concat(n, ' 2x') : void 0,
                                fit: 'horizontal' === t ? 'cover' : 'none',
                                'aria-hidden': !0,
                            }),
                        }),
                    ],
                });
            };
            var is = a(5045),
                ir = a.n(is);
            let io = (e) => {
                let { id: t, className: a, contentClassName: i, heading: l, content: s, ...n } = e;
                return (0, C.jsxs)('section', {
                    className: (0, ek.$)(ir().root, a),
                    id: t,
                    ...(0, et.OZ)(n),
                    children: [
                        (0, C.jsx)('div', { className: ir().headingContainer, children: l }),
                        (0, C.jsx)('div', { className: (0, ek.$)(ir().contentContainer, i), children: s }),
                    ],
                });
            };
            var ic = a(44057),
                id = a.n(ic);
            let iu = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66743ac814d05542b9b518b4/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66b2317aaf6bde7f5d486c61/orig',
                },
                i_ = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66743aea14d05542b9b518b6/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.66b2317caf6bde7f5d486c62/orig',
                },
                im = (e) => {
                    let { className: t, variant: a = aw.RU } = e,
                        i = (0, tH.j)();
                    return (0, C.jsx)(io, {
                        className: t,
                        contentClassName: id()['content_'.concat(a)],
                        heading: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(Q.t, { variant: 'kinopoisk'.concat(i), className: id()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, C.jsx)(tO.t, { children: (0, C.jsx)(eo.t, { variant: 'h2', children: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-title' }) }) }),
                            ],
                        }),
                        content: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(il, {
                                    className: id().card1,
                                    variant: 'vertical',
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-movies', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: iu[a],
                                    image2xSrc: i_[a],
                                    'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_CHOOSE_FILM,
                                }),
                                (0, C.jsx)(il, {
                                    className: id().card2,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-exclusive', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66743b78de307e536b5852ba/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.66743b96de307e536b5852bc/orig',
                                    'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_WATCH_EXCLUSIVES,
                                }),
                                a === aw.RU &&
                                    (0, C.jsx)(il, {
                                        className: id().card3,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-sport', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66743e3514d05542b9b518ff/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.66743e5514d05542b9b51902/orig',
                                        'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_WATCH_SPORT,
                                    }),
                                (0, C.jsx)(il, {
                                    className: id().card4,
                                    variant: 'vertical',
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-channels', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageAlign: 'right',
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.66743c3c14d05542b9b518f8/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.66743c5514d05542b9b518fa/orig',
                                    'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_MANY_CHANNELS,
                                }),
                            ],
                        }),
                        'data-test-id': Y.e8.paywall.PAYWALL_KINOPOISK_SECTION,
                    });
                };
            var ip = a(59583),
                iv = a(47998),
                ix = a.n(iv);
            let iC = 'content-anchor',
                ih = (e) => {
                    let { className: t, shouldShowLabel: a = !0, anchorId: i = iC, children: l } = e;
                    return (0, C.jsxs)(ip.N, {
                        className: (0, ek.$)(ix().root, t),
                        href: '#'.concat(i),
                        role: 'button',
                        children: [
                            (0, C.jsx)('div', { className: ix().content, children: l }),
                            a && (0, C.jsx)(eA.t, { variant: 'span', children: (0, C.jsx)(eq.A, { id: 'paywall.more-info', values: { nbsp: '\xa0' } }) }),
                            (0, C.jsx)(Q.t, { variant: 'arrowDown', size: 'xs' }),
                        ],
                    });
                };
            var iy = a(6133),
                ig = a.n(iy);
            let ib = (e) => {
                let { className: t, variant: a = aw.RU } = e,
                    i = (0, tH.j)(),
                    l = (0, b.useMemo)(
                        () =>
                            a === aw.RU
                                ? (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-books', values: { br: '\n', nbsp: '\xa0' } })
                                : (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-books-alternative', values: { br: '\n', nbsp: '\xa0' } }),
                        [a],
                    );
                return (0, C.jsx)(io, {
                    id: iC,
                    className: t,
                    contentClassName: ig().content,
                    heading: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(Q.t, { variant: 'musicLogoCenter'.concat(i), className: ig()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, C.jsx)(tO.t, {
                                children: (0, C.jsx)(eo.t, { variant: 'h2', children: (0, C.jsx)(eq.A, { id: 'paywall.music-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(il, {
                                className: ig().card,
                                variant: 'vertical',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-recommendations', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.6672d19b5a94b319a48169ce/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.6672b094f164645e9c012622/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_FIND_INTERESTING,
                            }),
                            (0, C.jsx)(il, {
                                className: ig().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-many-devices', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.6672d53cef7546320ecbe015/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.6672d45cff447523654b51a4/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_SMART_RECOMENDATIONS,
                            }),
                            (0, C.jsx)(il, {
                                className: ig().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-without-internet', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.6703f9237733220b25bd3744/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6703f91a37dd1d4ade86c11a/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_LISTEN_WITHOUT_INTERNET,
                            }),
                            (0, C.jsx)(il, {
                                className: ig().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-playlists', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66740bd5ff447523654b56e3/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66740bb7ff447523654b56b7/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_MAKE_COLLECTIONS,
                            }),
                            (0, C.jsx)(il, {
                                className: ig().card,
                                variant: 'vertical',
                                text: l,
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.6674522214d05542b9b51983/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6674527a14d05542b9b51985/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_LISTEN_AUDIOBOKS,
                            }),
                        ],
                    }),
                    'data-test-id': Y.e8.paywall.PAYWALL_MUSIC_SECTION,
                });
            };
            var iA = a(78826),
                iT = a.n(iA);
            let iN = (e) => {
                let { className: t, variant: a = aw.RU } = e,
                    i = (0, tH.j)();
                return (0, C.jsx)(io, {
                    className: t,
                    contentClassName: iT()['content_'.concat(a)],
                    heading: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(Q.t, { variant: 'yandexPlus'.concat(i), className: iT()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, C.jsx)(tO.t, {
                                children: (0, C.jsx)(eo.t, { variant: 'h2', children: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(il, {
                                className: iT().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-benefit-family', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66756428fda47e2147b8b478/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.66756449fda47e2147b8b47a/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_ADD_CLOSES,
                            }),
                            (0, C.jsx)(il, {
                                className: iT().card,
                                variant: 'vertical',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-benefit-devices', values: { br: '\n' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f29c21b8a7ae33ed006e72/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/29541/img.66f292cc89f5b04b855a8040/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_ADD_CLOSES,
                            }),
                            a === aw.RU &&
                                (0, C.jsxs)(C.Fragment, {
                                    children: [
                                        (0, C.jsx)(il, {
                                            className: iT().card,
                                            variant: 'vertical',
                                            text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-spend-points', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageAlign: 'right',
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eebcc48f03fb5a1cf861dd/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eebcd66fc33b70f1711a33/orig',
                                            'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_SPEND_POINTS,
                                        }),
                                        (0, C.jsx)(il, {
                                            className: iT().card,
                                            text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-benefit-options', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eebd405566813399938420/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.68eebd498f03fb5a1cf861df/orig',
                                            'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_BENEFIT_OPTIONS,
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    'data-test-id': Y.e8.paywall.PAYWALL_PLUS_SECTION,
                });
            };
            var ij = a(53405),
                iL = a(662),
                iS = a(61304),
                ik = a.n(iS);
            let iI = {
                    exit: ik().stickyContainer_exit,
                    exitActive: ik().stickyContainer_exit_active,
                    enter: ik().stickyContainer_enter,
                    enterActive: ik().stickyContainer_enter_active,
                },
                iE = 'buy-subscription-block-button-container',
                iM = 'buy-subscription-block-first-button',
                iP = 'buy-subscription-block-second-button',
                iw = (0, h.PA)((e) => {
                    var t;
                    let { className: a, shouldShowFixed: i, place: l, hasColumnLayout: s } = e,
                        n = (0, b.useRef)(null),
                        [r, o] = (0, tP.d)(),
                        [c, d] = (0, tP.d)(),
                        { user: u } = (0, N.g)(),
                        _ = (0, tF.D)({ storeName: 'music', place: l || tD.R.BLOCK_1, offerElement: { element: r, intersectionPropertyId: iM } }),
                        m = (0, tF.D)({ storeName: 'music', place: tD.R.BLOCK_2, offerElement: { element: c, intersectionPropertyId: iP } }),
                        p = (0, b.useRef)(null),
                        [v, x] = (0, b.useState)(),
                        [h, y] = (0, b.useState)(!1),
                        { isIntersecting: g } = null != (t = (0, iL.BL)([n], { preflightCheck: !1 }, !i)[iE]) ? t : {},
                        A = (0, b.useCallback)(() => {
                            if (!u.isAuthorized) return void _.saveOfferAndAuthorize();
                            _.openPaymentWidgetModal();
                        }, [u.isAuthorized, _]),
                        f = (0, b.useCallback)(() => {
                            if (!u.isAuthorized) return void m.saveOfferAndAuthorize();
                            m.openPaymentWidgetModal();
                        }, [u.isAuthorized, m]);
                    ((0, b.useEffect)(() => {
                        if (!g) {
                            var e;
                            x(null == (e = n.current) ? void 0 : e.closest('[data-buy-subscription-block-portal]'));
                        }
                    }, [g]),
                        (0, b.useEffect)(() => {
                            if (!i) return;
                            let e = setTimeout(() => {
                                y(!0);
                            }, 300);
                            return () => clearTimeout(e);
                        }, [i, y]));
                    let T = void 0 !== m.mainText,
                        j = i && v,
                        L = !!(j && !g && h);
                    return (0, C.jsxs)('div', {
                        className: (0, ek.$)(ik().root, a, { [ik().root_withSecondButton]: T }),
                        children: [
                            (0, C.jsxs)('div', {
                                ref: n,
                                className: (0, ek.$)(ik().buttonContainer, { [ik().buttonContainer_columnLayout]: s }),
                                'data-intersection-property-id': iE,
                                children: [
                                    (0, C.jsxs)(q.t, {
                                        isBlock: !0,
                                        radius: 'xxxl',
                                        size: 'l',
                                        color: 'plus',
                                        className: ik().button,
                                        ref: o,
                                        onClick: A,
                                        'aria-label': _.mainTextA11y,
                                        'data-intersection-property-id': iM,
                                        'data-test-id': Y.e8.paywall.PAYWALL_OFFER_BUTTON,
                                        children: [
                                            (0, C.jsx)(eA.t, { className: ik().text_main, variant: 'div', size: 'l', children: _.mainText }),
                                            _.additionText && (0, C.jsx)(eA.t, { className: ik().text_addition, variant: 'div', size: 'm', children: _.additionText }),
                                        ],
                                    }),
                                    T &&
                                        (0, C.jsxs)(q.t, {
                                            isBlock: !0,
                                            radius: 'xxxl',
                                            size: 'l',
                                            color: 'secondary',
                                            className: ik().button,
                                            ref: d,
                                            onClick: f,
                                            'aria-label': m.mainTextA11y,
                                            'data-intersection-property-id': iP,
                                            'data-test-id': Y.e8.paywall.PAYWALL_SECOND_OFFER_BUTTON,
                                            children: [
                                                (0, C.jsx)(eA.t, { className: ik().text_main, variant: 'div', size: 'l', children: m.mainText }),
                                                m.additionText &&
                                                    (0, C.jsx)(eA.t, { className: ik().text_addition, variant: 'div', size: 'm', children: m.additionText }),
                                            ],
                                        }),
                                ],
                            }),
                            _.disclaimerText &&
                                (0, C.jsx)(eA.t, {
                                    className: ik().text_secondary,
                                    variant: 'div',
                                    size: 's',
                                    weight: 'normal',
                                    'aria-label': _.disclaimerTextA11y,
                                    'data-test-id': Y.e8.paywall.PAYWALL_OFFER_DISCLAIMER_TEXT,
                                    children: _.disclaimerText,
                                }),
                            j &&
                                (0, ij.createPortal)(
                                    (0, C.jsx)(aq.A, {
                                        in: L,
                                        nodeRef: p,
                                        timeout: 300,
                                        classNames: iI,
                                        unmountOnExit: !0,
                                        'data-test-id': Y.e8.paywall.PAYWALL_BUY_SUBSCRIPTION_BLOCK_FLOATING,
                                        children: (0, C.jsx)('div', {
                                            className: ik().stickyContainer,
                                            'aria-hidden': !0,
                                            ref: p,
                                            children: (0, C.jsx)(iw, { place: tD.R.BOTTOM_BUTTON }),
                                        }),
                                    }),
                                    v,
                                ),
                        ],
                    });
                });
            iw.displayName = 'BuySubscriptionBlock';
            var iO = a(28579),
                iR = a.n(iO);
            let iB = () =>
                (0, C.jsx)(eA.t, {
                    className: iR().root,
                    variant: 'div',
                    size: 's',
                    weight: 'normal',
                    'data-test-id': Y.e8.paywall.PAYWALL_TRANSFER_TRACKS_DISCLAIMER_TEXT,
                    children: (0, C.jsx)(eq.A, { id: 'paywall.transfer-tracks-to-collection-disclaimer' }),
                });
            var iD = a(60413),
                iF = a.n(iD);
            let iU = (e) => {
                let { className: t, textVariant: a } = e,
                    i = (0, tC.L)(() => {
                        switch (a) {
                            case aD.RECOMMENDATIONS:
                                return (0, C.jsx)(eq.A, { id: 'paywall.recommendations-on-devices', values: { nbsp: '\xa0' } });
                            case aD.TRANSFER_TRACKS:
                                return (0, C.jsx)(eq.A, { id: 'paywall.transfer-tracks-to-collection' });
                        }
                    });
                return (0, C.jsx)('section', {
                    className: (0, ek.$)(iF().root, t),
                    children: (0, C.jsx)('div', {
                        className: iF().wrapper,
                        children: (0, C.jsxs)('div', {
                            className: iF().content,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    variant: 'h1',
                                    size: 'xxl',
                                    className: iF().title,
                                    children: (0, C.jsx)(eq.A, { id: 'paywall.music-on-many-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, C.jsx)(eA.t, { variant: 'div', size: 'l', weight: 'normal', className: iF().label, children: i }),
                                (0, C.jsx)(iw, { className: iF().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                                a === aD.TRANSFER_TRACKS && (0, C.jsx)(iB, {}),
                            ],
                        }),
                    }),
                });
            };
            var iV = a(43002),
                iH = a.n(iV);
            let iz = (e) => {
                let { textVariant: t } = e;
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(iU, { className: iH().topSection, textVariant: t }),
                        (0, C.jsx)(ib, { className: aB().section, variant: aw.BY }),
                        (0, C.jsx)(im, { className: aB().section, variant: aw.BY }),
                        (0, C.jsx)(iN, { className: aB().section, variant: aw.BY }),
                        (0, C.jsx)(a3, { className: aB().section_faq }),
                        (0, C.jsx)(it, {}),
                    ],
                });
            };
            var iW = a(6554),
                iK = a.n(iW);
            let iY = (e) => {
                let { className: t, text: a, imageSrc: i, image2xSrc: l } = e;
                return (0, C.jsxs)('div', {
                    className: (0, ek.$)(iK().root, t),
                    children: [
                        (0, C.jsx)(tw._, { className: iK().image, src: i, srcSet: l ? ''.concat(l, ' 2x') : void 0, fit: 'cover', 'aria-hidden': !0 }),
                        (0, C.jsx)(eA.t, { className: iK().text, variant: 'span', size: 'l', weight: 'medium', children: a }),
                    ],
                });
            };
            var iq = a(9219),
                iQ = a.n(iq);
            let i$ = (e) => {
                let { id: t, className: a, contentClassName: i, heading: l, content: s } = e;
                return (0, C.jsxs)('section', {
                    className: (0, ek.$)(iQ().root, a),
                    id: t,
                    children: [
                        (0, C.jsx)('div', { className: iQ().headingContainer, children: l }),
                        (0, C.jsx)('div', { className: (0, ek.$)(iQ().contentContainer, i), children: s }),
                    ],
                });
            };
            var iG = a(10935),
                iZ = a.n(iG);
            let iX = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66743f6a14d05542b9b51906/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66b240550e8bdd7a18b0d48f/orig',
                },
                iJ = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.667440e414d05542b9b5192c/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66b240560e8bdd7a18b0d490/orig',
                },
                i0 = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.66744288699ba338f5126199/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66b240db0e8bdd7a18b0d493/orig',
                },
                i1 = {
                    [aw.RU]: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.667442a8699ba338f512619b/orig',
                    [aw.BY]: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66b240da0e8bdd7a18b0d492/orig',
                },
                i2 = (e) => {
                    let { className: t, variant: a = aw.RU } = e,
                        i = (0, tH.j)();
                    return (0, C.jsx)('div', {
                        'data-test-id': Y.e8.paywall.MOBILE_PAYWALL_KINOPOISK_SECTION,
                        children: (0, C.jsx)(i$, {
                            className: t,
                            contentClassName: iZ()['content_'.concat(a)],
                            heading: (0, C.jsxs)(C.Fragment, {
                                children: [
                                    (0, C.jsx)(Q.t, { variant: 'kinopoisk'.concat(i), className: iZ()['logo_'.concat(i.toLocaleLowerCase())] }),
                                    (0, C.jsx)(tO.t, {
                                        children: (0, C.jsx)(eo.t, { variant: 'h2', children: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-title' }) }),
                                    }),
                                ],
                            }),
                            content: (0, C.jsxs)(C.Fragment, {
                                children: [
                                    (0, C.jsx)(iY, {
                                        className: iZ().card1,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-movies', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: iX[a],
                                        image2xSrc: iJ[a],
                                    }),
                                    (0, C.jsx)(iY, {
                                        className: iZ().card2,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-exclusive', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.667441724ca5c169150d1473/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.667441934ca5c169150d1475/orig',
                                    }),
                                    a === aw.RU &&
                                        (0, C.jsx)(iY, {
                                            className: iZ().card3,
                                            text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-sport', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.667441e54ca5c169150d1477/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667441ff4ca5c169150d1479/orig',
                                        }),
                                    (0, C.jsx)(iY, {
                                        className: (0, ek.$)(iZ().card4, iZ()['card4_'.concat(a)]),
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.kinopoisk-part-benefit-channels', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: i0[a],
                                        image2xSrc: i1[a],
                                    }),
                                ],
                            }),
                        }),
                    });
                };
            var i4 = a(37003),
                i3 = a.n(i4);
            let i6 = (e) => {
                let { className: t, variant: a = aw.RU } = e,
                    i = (0, tH.j)(),
                    l = (0, b.useMemo)(
                        () =>
                            a === aw.RU
                                ? (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-books', values: { br: '\n', nbsp: '\xa0' } })
                                : (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-books-alternative', values: { br: '\n', nbsp: '\xa0' } }),
                        [a],
                    );
                return (0, C.jsx)('div', {
                    'data-test-id': Y.e8.paywall.MOBILE_PAYWALL_MUSIC_SECTION,
                    children: (0, C.jsx)(i$, {
                        id: iC,
                        className: t,
                        contentClassName: i3().content,
                        heading: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(Q.t, { variant: 'musicLogoCenter'.concat(i), className: i3()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, C.jsx)(tO.t, {
                                    children: (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.music-part-title', values: { nbsp: '\xa0' } }),
                                    }),
                                }),
                            ],
                        }),
                        content: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(iY, {
                                    className: i3().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-recommendations', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667415134ca5c169150d135d/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.667415424ca5c169150d135f/orig',
                                }),
                                (0, C.jsx)(iY, {
                                    className: i3().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-many-devices', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6674157e4ca5c169150d1361/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.667415a74ca5c169150d1364/orig',
                                }),
                                (0, C.jsx)(iY, {
                                    className: i3().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-playlists', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.667415d64ca5c169150d1366/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.667415f44ca5c169150d1368/orig',
                                }),
                                (0, C.jsx)(iY, {
                                    className: i3().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.music-part-benefit-without-internet-mobile', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667417c14ca5c169150d1382/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667417e14ca5c169150d1384/orig',
                                }),
                                (0, C.jsx)(iY, {
                                    className: i3().card,
                                    text: l,
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.667418304ca5c169150d1386/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.6674184e4ca5c169150d1388/orig',
                                }),
                            ],
                        }),
                    }),
                });
            };
            var i8 = a(83690),
                i5 = a.n(i8);
            let i7 = (e) => {
                let { className: t, variant: a = aw.RU } = e,
                    i = (0, tH.j)();
                return (0, C.jsx)('div', {
                    'data-test-id': Y.e8.paywall.MOBILE_PAYWALL_PLUS_SECTION,
                    children: (0, C.jsx)(i$, {
                        className: t,
                        contentClassName: i5()['content_'.concat(a)],
                        heading: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(Q.t, { variant: 'yandexPlus'.concat(i), className: i5()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, C.jsx)(tO.t, {
                                    children: (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-title', values: { nbsp: '\xa0' } }),
                                    }),
                                }),
                            ],
                        }),
                        content: (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(iY, {
                                    className: i5().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-benefit-family', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/29541/img.667566fbcc842022e134a7ac/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66756714cc842022e134a7ae/orig',
                                }),
                                (0, C.jsx)(iY, {
                                    className: i5().card,
                                    text: (0, C.jsx)(eq.A, { id: 'paywall.plus-part-benefit-devices', values: { br: '\n' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.67cade4deeed590a0d455116/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.67cade4beeed590a0d455115/orig',
                                }),
                            ],
                        }),
                    }),
                });
            };
            var i9 = a(83547),
                le = a.n(i9);
            let lt = (e) => {
                let { className: t, moreInfoLinkProps: a, textVariant: i } = e,
                    l = (0, tC.L)(() => {
                        switch (i) {
                            case aD.RECOMMENDATIONS:
                                return (0, C.jsx)(eq.A, { id: 'paywall.recommendations-on-devices', values: { nbsp: '\xa0' } });
                            case aD.TRANSFER_TRACKS:
                                return (0, C.jsx)(eq.A, { id: 'paywall.transfer-tracks-to-collection' });
                        }
                    });
                return (0, C.jsxs)('section', {
                    className: (0, ek.$)(le().root, t),
                    children: [
                        (0, C.jsx)('div', { className: le().image }),
                        (0, C.jsxs)('div', {
                            className: le().content,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    className: le().title,
                                    variant: 'h1',
                                    size: 'xl',
                                    weight: 'bold',
                                    children: (0, C.jsx)(eq.A, { id: 'paywall.music-on-many-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, C.jsx)(eA.t, { variant: 'div', size: 'l', children: l }),
                                (0, C.jsx)(iw, { className: le().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                                i === aD.TRANSFER_TRACKS && (0, C.jsx)(iB, {}),
                                (0, C.jsx)(ih, { ...a, className: (0, ek.$)(le().moreInfoLink, null == a ? void 0 : a.className) }),
                            ],
                        }),
                    ],
                });
            };
            var la = a(32021),
                li = a.n(la);
            let ll = (e) => {
                    let { textVariant: t } = e;
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(lt, { className: li().topSection, textVariant: t }),
                            (0, C.jsx)(i6, { className: aB().section, variant: aw.BY }),
                            (0, C.jsx)(i2, { className: aB().section, variant: aw.BY }),
                            (0, C.jsx)(i7, { className: aB().section, variant: aw.BY }),
                            (0, C.jsx)(a3, { className: aB().section_faq }),
                            (0, C.jsx)(it, {}),
                        ],
                    });
                },
                ls = (0, h.PA)(() => {
                    let {
                            experiments: e,
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = e.checkExperiment(tv.z.WebNextPaywallBYTrackTransferText, 'on') ? aD.TRANSFER_TRACKS : aD.RECOMMENDATIONS;
                    return (0, C.jsx)('div', { className: aU().root, children: (0, C.jsx)(t ? ll : iz, { textVariant: a }) });
                });
            var ln = a(96555),
                lr = a.n(ln);
            let lo = () =>
                (0, C.jsxs)('div', {
                    className: lr().root,
                    children: [
                        (0, C.jsx)(iU, { className: lr().topSection, textVariant: aD.RECOMMENDATIONS }),
                        (0, C.jsx)(a3, { className: aB().section_faq }),
                        (0, C.jsx)(it, {}),
                    ],
                });
            var lc = a(16521),
                ld = a.n(lc);
            let lu = () =>
                    (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(lt, { className: ld().topSection, moreInfoLinkProps: { shouldShowLabel: !1 }, textVariant: aD.RECOMMENDATIONS }),
                            (0, C.jsx)(a3, { faqProps: { id: iC } }),
                            (0, C.jsx)(it, {}),
                        ],
                    }),
                l_ = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? (0, C.jsx)(lu, {}) : (0, C.jsx)(lo, {});
                });
            var lm = a(67542),
                lp = a.n(lm),
                lv = a(34303);
            let lx = () => {
                let { experiments: e } = (0, N.g)(),
                    t = (0, tJ.useSearchParams)().get(lv.K.UTM_MEDIUM),
                    a = e.checkExperiment(tv.z.WebNextPaidPerformancePaywallTopSection, 'music_benefits') && 'paid_performance' === t;
                return e.checkExperiment(tv.z.WebNextPaywallTopSection, 'music_benefits') || a;
            };
            var lC = a(46200),
                lh = a.n(lC);
            let ly = (e) => {
                let { className: t, variant: a = aw.RU } = e,
                    i = (0, tH.j)();
                return (0, C.jsx)(io, {
                    className: t,
                    contentClassName: lh()['content_'.concat(a)],
                    heading: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(Q.t, { variant: 'yandexBooks'.concat(i), className: lh()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, C.jsx)(tO.t, {
                                children: (0, C.jsx)(eo.t, { variant: 'h2', children: (0, C.jsx)(eq.A, { id: 'paywall.books-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(il, {
                                className: lh().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-app-desktop', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68c02cb364560d354cb53936/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.68c02ce6cccb5e758b864480/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_READ_IN_APP,
                            }),
                            (0, C.jsx)(il, {
                                className: lh().card,
                                variant: 'vertical',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-follow-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6a89798264a4b59f3a749/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f6a890ed792c3f4a135a74/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_FIND_NEWS,
                            }),
                            (0, C.jsx)(il, {
                                className: lh().card,
                                variant: 'vertical',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-download-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f6a8c8caf72c4bc9eaea8c/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.66f6a8bf4e6e980968aa844d/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_DOWNLOAD_BOOKS,
                            }),
                            (0, C.jsx)(il, {
                                className: lh().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-speed-desktop', values: { br: '\n' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68c02cbc9daf1b03347faca5/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68c02cdccccb5e758b86447e/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_CHOOSE_PASE,
                            }),
                        ],
                    }),
                    'data-test-id': Y.e8.paywall.PAYWALL_BOOKS_SECTION,
                });
            };
            var lg = a(44924),
                lb = a.n(lg);
            let lA = (e) => {
                let { className: t, variant: a = aw.RU } = e;
                return (0, C.jsx)(io, {
                    className: t,
                    contentClassName: lb()['content_'.concat(a)],
                    heading: (0, C.jsx)(eo.t, {
                        variant: 'h2',
                        className: lb().title,
                        children: (0, C.jsx)(eq.A, { id: 'paywall.other-services-part-title', values: { nbsp: '\xa0' } }),
                    }),
                    content: (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(il, {
                                className: lb().card,
                                variant: 'vertical',
                                imageAlign: 'right',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.other-services-part-benefit-maps', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68eec5170c5fe5082085b079/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec52e94053d016bcd7bf3/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_MAPS,
                            }),
                            (0, C.jsx)(il, {
                                className: lb().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.other-services-part-benefit-your-plus', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec5408fcfeb05fbb439ec/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec547b510f9053778b2d0/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_YOUR_PLUS,
                            }),
                            (0, C.jsx)(il, {
                                className: lb().card,
                                text: (0, C.jsx)(eq.A, { id: 'paywall.pay-part-benefit-split-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec5516fc33b70f1711a3a/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68eec558b510f9053778b2d2/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_DIVIDE_PAYMENT,
                            }),
                            (0, C.jsx)(il, {
                                className: lb().card,
                                variant: 'vertical',
                                imageAlign: 'right',
                                text: (0, C.jsx)(eq.A, { id: 'paywall.other-services-part-save', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.68eec565d57d6359e4120722/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.68eec56e6fc33b70f1711a3c/orig',
                                'data-test-id': Y.e8.paywall.PAYWALL_SECTION_CARD_TAKE_SAVES,
                            }),
                        ],
                    }),
                    'data-test-id': Y.e8.paywall.PAYWALL_OTHER_SERVICES_SECTION,
                });
            };
            var lf = a(4370);
            function lT() {
                return (lT = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lN = function (e) {
                return b.createElement(
                    'svg',
                    lT({ width: 64, height: 64, viewBox: '0 0 64 64', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    b.createElement(
                        'mask',
                        { id: 'mask0_1016_316950', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: -1, y: 0, width: 65, height: 64 },
                        i || (i = b.createElement('circle', { cx: 31.6934, cy: 32, r: 32, fill: '#D9D9D9' })),
                    ),
                    l ||
                        (l = b.createElement(
                            'g',
                            { mask: 'url(#mask0_1016_316950)' },
                            b.createElement('path', { d: 'M17.9864 0V29.0933L0 16V0H17.9864Z', fill: 'url(#paint0_linear_1016_316950)' }),
                            b.createElement('path', { d: 'M58.2771 0L36.0641 16.04L17.9844 29.0933V0H58.2771Z', fill: 'url(#paint1_linear_1016_316950)' }),
                            b.createElement('path', { d: 'M63.9993 0V31.88L36.0664 39.36V16.04L58.2794 0H63.9993Z', fill: 'url(#paint2_linear_1016_316950)' }),
                            b.createElement('path', { d: 'M63.9993 31.8789V60.5189L36.0664 53.0389V39.3589L63.9993 31.8789Z', fill: 'url(#paint3_linear_1016_316950)' }),
                            b.createElement('path', { d: 'M63.9993 60.5191V63.9991H36.0664V53.0391L63.9993 60.5191Z', fill: 'url(#paint4_linear_1016_316950)' }),
                            b.createElement('path', { d: 'M36.0661 16.04V64H0V16L17.9864 29.0933L36.0661 16.04Z', fill: '#FFDAEA' }),
                            b.createElement('path', {
                                d: 'M27.0129 47.8395C24.8663 51.4394 21.5197 53.0261 18.013 53.0261C10.9998 53.0261 5.75991 48.0928 5.75991 40.6796C5.75991 40.6796 5.77324 39.6396 5.79991 39.3063L36.0661 39.3463V16.04L17.9864 29.0931L0 16V63.9992H36.0661V53.0394C32.5728 53.0261 29.3995 51.4394 27.0129 47.8528V47.8395ZM18.013 49.0128C21.5463 49.0128 23.7063 47.1862 23.9996 43.0662H11.1598C11.7198 46.7728 14.5864 49.0128 18.0264 49.0128H18.013ZM30.0262 43.0662H43.026C42.466 46.7728 39.4394 49.0128 35.9994 49.0128C32.5595 49.0128 30.3062 47.1862 30.0128 43.0662H30.0262Z',
                                fill: '#4D0000',
                            }),
                        )),
                    s ||
                        (s = b.createElement(
                            'defs',
                            null,
                            b.createElement(
                                'linearGradient',
                                { id: 'paint0_linear_1016_316950', x1: 8.99319, y1: 29.0933, x2: 8.99319, y2: -2.64766, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FFDAEA' }),
                                b.createElement('stop', { offset: 0.6, stopColor: '#FFB56F' }),
                                b.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            b.createElement(
                                'linearGradient',
                                { id: 'paint1_linear_1016_316950', x1: 38.1307, y1: 29.0933, x2: 38.1307, y2: 0, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FFDAEA' }),
                                b.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                b.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            b.createElement(
                                'linearGradient',
                                { id: 'paint2_linear_1016_316950', x1: 36.0664, y1: 19.68, x2: 63.9993, y2: 19.68, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FFDAEA' }),
                                b.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                b.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            b.createElement(
                                'linearGradient',
                                { id: 'paint3_linear_1016_316950', x1: 36.0664, y1: 46.1989, x2: 67.0254, y2: 46.1989, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FFDAEA' }),
                                b.createElement('stop', { offset: 0.6, stopColor: '#FFB56F' }),
                                b.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            b.createElement(
                                'linearGradient',
                                { id: 'paint4_linear_1016_316950', x1: 36.0664, y1: 58.5191, x2: 63.9993, y2: 58.5191, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FFDAEA' }),
                                b.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                b.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                        )),
                );
            };
            function lj() {
                return (lj = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lL = function (e) {
                return b.createElement(
                    'svg',
                    lj({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    b.createElement(
                        'g',
                        { clipPath: 'url(#clip0_4165_10094)' },
                        n || (n = b.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                        r ||
                            (r = b.createElement('path', {
                                d: 'M18.4483 14.2142C21.818 11.7173 25.8007 10.2079 29.9516 9.83281V16.7015C27.2684 17.0494 24.7059 18.0767 22.5139 19.7009C19.7692 21.7347 17.7508 24.5968 16.7563 27.8649C15.7619 31.133 15.8441 34.6342 16.9909 37.8521C18.1376 41.0699 20.2881 43.8341 23.1252 45.7368C25.9624 47.6395 29.3359 48.58 32.7482 48.4197C36.1605 48.2594 39.4309 47.0066 42.0771 44.8462C44.7233 42.6859 46.6052 39.7322 47.4451 36.421C48.031 34.1114 48.0883 31.7131 47.6293 29.4009L53.3973 24.7639L53.3935 24.7265C54.9505 29.0095 55.1883 33.669 54.0643 38.1001C52.8644 42.8304 50.1761 47.0498 46.3958 50.1361C42.6155 53.2223 37.9434 55.012 33.0687 55.241C28.194 55.4701 23.3747 54.1264 19.3216 51.4083C15.2686 48.6901 12.1964 44.7414 10.5583 40.1444C8.92008 35.5475 8.80263 30.5458 10.2232 25.877C11.6438 21.2082 14.5273 17.1196 18.4483 14.2142Z',
                                fill: '#FCCA00',
                            })),
                        o ||
                            (o = b.createElement('path', {
                                d: 'M49.048 17.4203L49.0722 17.4808L45.2177 23.6027C43.8161 21.5255 41.9377 19.7966 39.7395 18.5728V32.5043C39.7395 36.7786 36.2744 40.2436 32.0001 40.2436C27.7258 40.2436 24.2607 36.7786 24.2607 32.5043C24.2607 28.2299 27.7258 24.7649 32.0001 24.7649C33.602 24.7649 35.0903 25.2516 36.325 26.0852V10.1518C41.3497 11.1183 45.7865 13.7369 49.048 17.4203Z',
                                fill: '#FC3F1D',
                            })),
                        b.createElement(
                            'mask',
                            { id: 'mask0_4165_10094', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 64, height: 65 },
                            c || (c = b.createElement('ellipse', { cx: 32, cy: 32.5, rx: 32, ry: 32, fill: 'white' })),
                        ),
                        d || (d = b.createElement('g', { mask: 'url(#mask0_4165_10094)' })),
                        u ||
                            (u = b.createElement(
                                'g',
                                { clipPath: 'url(#clip1_4165_10094)' },
                                b.createElement('rect', { width: 63.9999, height: 63.9999, transform: 'translate(0 0.5)', fill: 'black' }),
                                b.createElement('path', {
                                    d: 'M63.9999 10.0984L30.9887 27.7682L48.1919 10.0984L38.6559 10.0984L26.9439 26.3551V10.0984H19.2L19.2 54.8984H26.9439L26.9439 38.668L38.6559 54.8984H48.1919L31.4355 37.7842L63.9999 54.8984V46.5784L34.2988 34.6629L63.9999 36.6584V28.3384L34.487 30.2571L63.9999 18.4184V10.0984Z',
                                    fill: 'url(#paint0_radial_4165_10094)',
                                }),
                            )),
                    ),
                    _ ||
                        (_ = b.createElement(
                            'defs',
                            null,
                            b.createElement(
                                'radialGradient',
                                {
                                    id: 'paint0_radial_4165_10094',
                                    cx: 0,
                                    cy: 0,
                                    r: 1,
                                    gradientUnits: 'userSpaceOnUse',
                                    gradientTransform: 'translate(19.2 10.0984) rotate(45) scale(63.3567 63.3567)',
                                },
                                b.createElement('stop', { offset: 0.5, stopColor: '#FF5500' }),
                                b.createElement('stop', { offset: 1, stopColor: '#BBFF00' }),
                            ),
                            b.createElement('clipPath', { id: 'clip0_4165_10094' }, b.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                            b.createElement(
                                'clipPath',
                                { id: 'clip1_4165_10094' },
                                b.createElement('rect', { width: 63.9999, height: 63.9999, fill: 'white', transform: 'translate(0 0.5)' }),
                            ),
                        )),
                );
            };
            function lS() {
                return (lS = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lk = function (e) {
                return b.createElement(
                    'svg',
                    lS({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    m ||
                        (m = b.createElement('path', {
                            d: 'M32 64.5C49.6731 64.5 64 50.1731 64 32.5C64 14.8269 49.6731 0.5 32 0.5C14.3269 0.5 0 14.8269 0 32.5C0 50.1731 14.3269 64.5 32 64.5Z',
                            fill: 'black',
                        })),
                    p ||
                        (p = b.createElement('path', {
                            d: 'M47.4516 28.882C47.4516 28.882 55.4213 40.0392 55.3875 40.1373C55.238 40.5644 55.0773 40.9858 54.9052 41.4016C54.8659 41.4963 44.9333 32.923 44.9333 32.923C44.9333 32.923 47.6607 51.2055 47.6067 51.2506C47.211 51.5751 46.8074 51.8884 46.3925 52.1882C46.3352 52.2298 40.4251 34.2786 40.4251 34.2786C40.4251 34.2786 32.1609 56.938 32.0912 56.9391C31.963 56.9413 31.8337 56.9425 31.7055 56.9425C31.2738 56.9425 30.8455 56.9312 30.4183 56.9098C30.3542 56.9064 35.3548 32.7697 35.3548 32.7697C35.3548 32.7697 11.8448 47.1679 11.8111 47.1239C11.4738 46.6867 11.1512 46.2382 10.8431 45.7773C10.8105 45.7289 31.3829 28.4233 31.3829 28.4233C31.384 28.4245 7.07582 26.9178 7.08594 26.8671C7.18937 26.3465 7.30854 25.8304 7.44345 25.3221C7.45581 25.2737 30.8084 23.4346 30.8084 23.4346C30.8084 23.4346 13.7594 14.1976 13.7999 14.1559C14.1495 13.7986 14.5104 13.4516 14.8814 13.1146C14.9264 13.0741 33.7022 19.3463 33.7022 19.3463C33.7022 19.3463 27.9247 6.91001 28.0293 6.89423C28.4509 6.83225 28.8747 6.78042 29.3031 6.73985C29.393 6.73196 39.121 18.1969 39.121 18.1969C39.121 18.1969 42.2306 8.93727 42.3228 8.98122C42.7635 9.18857 43.1975 9.40718 43.6236 9.63819C43.7034 9.68101 43.9709 19.7136 43.9709 19.7136C43.9709 19.7136 51.4842 16.2958 51.5022 16.3184C51.7641 16.6553 52.0182 16.999 52.2633 17.3506C52.279 17.3731 46.7737 23.829 46.7737 23.829C46.7737 23.829 56.4016 27.2728 56.4173 27.3629C56.4893 27.7697 56.5523 28.1788 56.604 28.5912C56.6141 28.6757 47.4516 28.882 47.4516 28.882Z',
                            fill: '#FED42B',
                        })),
                );
            };
            function lI() {
                return (lI = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lE = function (e) {
                return b.createElement(
                    'svg',
                    lI({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    v ||
                        (v = b.createElement(
                            'g',
                            { clipPath: 'url(#clip0_4032_54517)' },
                            b.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' }),
                            b.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M64 32.5C64 50.1731 49.6731 64.5 32 64.5C14.3269 64.5 0 50.1731 0 32.5C0 14.8269 14.3269 0.5 32 0.5C35.4533 0.5 38.7788 1.04699 41.8946 2.05907L34.6013 24.5H13.303L10.7003 32.5H32.0013L25.7613 51.7H34.5613L40.8013 32.5H64ZM62.9919 24.5H43.4013L49.508 5.71001C56.0847 10.0168 60.9791 16.68 62.9919 24.5Z',
                                fill: 'url(#paint0_linear_4032_54517)',
                            }),
                        )),
                    x ||
                        (x = b.createElement(
                            'defs',
                            null,
                            b.createElement(
                                'linearGradient',
                                { id: 'paint0_linear_4032_54517', x1: -253254e-12, y1: 28.2333, x2: 64, y2: 28.2333, gradientUnits: 'userSpaceOnUse' },
                                b.createElement('stop', { stopColor: '#FF5C4D' }),
                                b.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                b.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            b.createElement('clipPath', { id: 'clip0_4032_54517' }, b.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                        )),
                );
            };
            var lM = a(15230),
                lP = a.n(lM);
            let lw = () =>
                    (0, C.jsxs)('ul', {
                        className: lP().services,
                        children: [
                            (0, C.jsxs)('li', {
                                className: lP().service,
                                children: [
                                    (0, C.jsx)(lk, { className: lP().serviceLogo, 'aria-hidden': !0 }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lP().serviceLabel,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.plus-benefit-music', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: lP().service,
                                children: [
                                    (0, C.jsx)(lL, { className: lP().serviceLogo, 'aria-hidden': !0 }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lP().serviceLabel,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.plus-benefit-kinopoisk', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: lP().service,
                                children: [
                                    (0, C.jsx)(lN, { className: lP().serviceLogo, 'aria-hidden': !0 }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lP().serviceLabel,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.plus-benefit-books', values: { br: '\n' } }),
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: lP().service,
                                children: [
                                    (0, C.jsx)(lE, { className: lP().serviceLogo, 'aria-hidden': !0 }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lP().serviceLabel,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.plus-benefit-cashback', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                lO = (e) => {
                    let { className: t } = e,
                        {
                            settings: { browserInfo: a },
                            paywall: i,
                        } = (0, N.g)(),
                        l = (0, tH.j)(),
                        s = (0, tJ.usePathname)(),
                        n = !a.isTouch && (s === lf.Z.pay.href || i.freemiumCollectionBarrier);
                    return (0, C.jsxs)('section', {
                        className: (0, ek.$)(lP().root, t),
                        'data-test-id': Y.e8.paywall.PAYWALL_TOP_SECTION,
                        children: [
                            (0, C.jsxs)('div', {
                                className: lP().main,
                                children: [
                                    (0, C.jsx)(Q.t, { variant: 'yandexPlus'.concat(l), className: (0, ek.$)(lP().logo, lP()['logo_'.concat(l.toLowerCase())]) }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xxxl',
                                        weight: 'bold',
                                        className: lP().title,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.open-plus-benefits', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                    (0, C.jsx)(lw, {}),
                                    (0, C.jsx)(iw, { className: lP().buySubscriptionBlock, shouldShowFixed: !0 }),
                                    n &&
                                        (0, C.jsx)(ip.N, {
                                            className: lP().goHomeLink,
                                            href: '/',
                                            children: (0, C.jsx)(eA.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, C.jsx)(eq.A, { id: 'navigation.go-home' }),
                                            }),
                                        }),
                                ],
                            }),
                            (0, C.jsx)(ih, {
                                'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                children: (0, C.jsx)(tw._, {
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                    fit: 'contain',
                                    className: lP().moreInfoChildren,
                                    'aria-hidden': !0,
                                    'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                }),
                            }),
                        ],
                    });
                };
            var lR = a(3146),
                lB = a.n(lR);
            let lD = (e) => {
                let { className: t } = e,
                    {
                        settings: { browserInfo: a },
                        paywall: i,
                    } = (0, N.g)(),
                    l = (0, tH.j)(),
                    s = (0, tJ.usePathname)(),
                    n = !a.isTouch && (s === lf.Z.pay.href || i.freemiumCollectionBarrier);
                return (0, C.jsxs)('section', {
                    className: (0, ek.$)(lB().root, t),
                    'data-test-id': Y.e8.paywall.PAYWALL_TOP_SECTION,
                    children: [
                        (0, C.jsxs)('div', {
                            className: lB().main,
                            children: [
                                (0, C.jsx)('div', {
                                    className: lB().logoWrap,
                                    children: (0, C.jsx)(Q.t, {
                                        variant: 'musicLogoCenter'.concat(l),
                                        className: (0, ek.$)(lB().logo, lB()['logo_'.concat(l.toLowerCase())]),
                                    }),
                                }),
                                (0, C.jsx)('video', {
                                    preload: 'metadata',
                                    loop: !0,
                                    autoPlay: !0,
                                    muted: !0,
                                    playsInline: !0,
                                    disablePictureInPicture: !0,
                                    width: 1e3,
                                    height: 1e3,
                                    src: ''.concat('', '/media/paywall_family_offer/family_offer.mp4'),
                                    poster: ''.concat('', '/media/paywall_family_offer/family_offer.webp'),
                                    className: lB().video,
                                }),
                                (0, C.jsxs)('div', {
                                    className: lB().textBlock,
                                    children: [
                                        (0, C.jsx)(eo.t, {
                                            variant: 'h1',
                                            size: 'xxxl',
                                            weight: 'bold',
                                            className: lB().title,
                                            children: (0, C.jsx)(eq.A, { id: 'paywall.family-offer-title', values: { br: '\n', nbsp: '\xa0' } }),
                                        }),
                                        (0, C.jsx)(eA.t, {
                                            variant: 'p',
                                            size: 'm',
                                            weight: 'bold',
                                            className: lB().subtitle,
                                            children: (0, C.jsx)(eq.A, { id: 'paywall.family-offer-text', values: { br: '\n' } }),
                                        }),
                                        (0, C.jsx)(iw, { className: lB().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                                        n &&
                                            (0, C.jsx)(ip.N, {
                                                className: lB().goHomeLink,
                                                href: '/',
                                                children: (0, C.jsx)(eA.t, {
                                                    variant: 'span',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    children: (0, C.jsx)(eq.A, { id: 'navigation.go-home' }),
                                                }),
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        (0, C.jsx)(ih, {
                            'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                            children: (0, C.jsx)(tw._, {
                                src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                fit: 'contain',
                                className: lB().moreInfoChildren,
                                'aria-hidden': !0,
                                'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                            }),
                        }),
                    ],
                });
            };
            var lF = a(56386),
                lU = a.n(lF);
            let lV = (e) => {
                    let { children: t } = e,
                        {
                            settings: { isMobile: a, browserInfo: i },
                        } = (0, N.g)();
                    return a || i.isTablet
                        ? (0, C.jsx)(eA.t, { variant: 'span', size: 'm', className: lU().benefitLabelMobile, children: t })
                        : (0, C.jsx)(eo.t, { variant: 'h2', size: 'm', className: lU().benefitLabelDesktop, children: t });
                },
                lH = () => {
                    let {
                            settings: { isMobile: e, browserInfo: t },
                        } = (0, N.g)(),
                        { formatMessage: a } = (0, K.A)(),
                        i = a(e || t.isTablet ? { id: 'paywall.music-benefit-all-in-one-mobile' } : { id: 'paywall.music-benefit-all-in-one-desktop' }, {
                            br: '\n',
                            nbsp: '\xa0',
                        });
                    return (0, C.jsxs)('ul', {
                        className: lU().benefits,
                        children: [
                            (0, C.jsxs)('li', {
                                className: lU().benefit,
                                children: [
                                    (0, C.jsx)(tw._, {
                                        className: lU().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad41840fb42546cc35e13/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad43c40fb42546cc35e15/orig',
                                    }),
                                    (0, C.jsx)(lV, { children: (0, C.jsx)(eq.A, { id: 'paywall.music-benefit-audio', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: (0, ek.$)(lU().benefit, lU().benefit_recommendation),
                                children: [
                                    (0, C.jsx)(tw._, {
                                        className: lU().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.693ad52e40fb42546cc35e1a/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.693ad53793461475f95b4f50/orig',
                                    }),
                                    (0, C.jsx)(lV, { children: (0, C.jsx)(eq.A, { id: 'paywall.music-benefit-recommendation', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: lU().benefit,
                                children: [
                                    (0, C.jsx)(tw._, {
                                        className: lU().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad56040fb42546cc35e1c/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad56640fb42546cc35e1e/orig',
                                    }),
                                    (0, C.jsx)(lV, { children: (0, C.jsx)(eq.A, { id: 'paywall.music-benefit-without-network', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, C.jsxs)('li', {
                                className: lU().benefit,
                                children: [
                                    (0, C.jsx)(tw._, {
                                        className: lU().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad56e621a600def9091d8/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad57632413276cc433bf8/orig',
                                    }),
                                    (0, C.jsx)(lV, { children: i }),
                                ],
                            }),
                        ],
                    });
                },
                lz = (e) => {
                    let { className: t } = e,
                        {
                            settings: { browserInfo: a },
                            paywall: i,
                        } = (0, N.g)(),
                        l = (0, tH.j)(),
                        s = (0, tJ.usePathname)(),
                        n = !a.isTouch && (s === lf.Z.pay.href || i.freemiumCollectionBarrier);
                    return (0, C.jsxs)('section', {
                        className: (0, ek.$)(lU().root, t),
                        'data-test-id': Y.e8.paywall.PAYWALL_TOP_SECTION,
                        children: [
                            (0, C.jsxs)('div', {
                                className: lU().main,
                                children: [
                                    (0, C.jsx)(Q.t, { variant: 'musicLogoCenter'.concat(l), className: (0, ek.$)(lU().logo, lU()['logo_'.concat(l.toLowerCase())]) }),
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'xxxl',
                                        weight: 'bold',
                                        className: lU().title,
                                        children: (0, C.jsx)(eq.A, { id: 'paywall.music-benefits-title', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                    (0, C.jsx)(lH, {}),
                                    (0, C.jsx)(iw, { className: lU().buySubscriptionBlock, shouldShowFixed: !0 }),
                                    n &&
                                        (0, C.jsx)(ip.N, {
                                            className: lU().goHomeLink,
                                            href: '/',
                                            children: (0, C.jsx)(eA.t, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, C.jsx)(eq.A, { id: 'navigation.go-home' }),
                                            }),
                                        }),
                                ],
                            }),
                            (0, C.jsx)(ih, {
                                'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                children: (0, C.jsx)(tw._, {
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                    fit: 'contain',
                                    className: lU().moreInfoChildren,
                                    'aria-hidden': !0,
                                    'data-test-id': Y.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                }),
                            }),
                        ],
                    });
                },
                lW = { family_offer: (0, C.jsx)(lD, {}), default: (0, C.jsx)(lO, {}) },
                lK = () => {
                    var e;
                    let t = lx(),
                        { experiments: a } = (0, N.g)(),
                        i = (null == (e = a.getExperiment(tv.z.WebNextPaywallTopSection)) ? void 0 : e.group) || 'default';
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            t ? (0, C.jsx)(lz, {}) : lW[i] || lW.default,
                            (0, C.jsx)(ib, { className: aB().section }),
                            (0, C.jsx)(im, { className: aB().section }),
                            (0, C.jsx)(ly, { className: aB().section }),
                            (0, C.jsx)(iN, { className: aB().section }),
                            (0, C.jsx)(lA, { className: aB().section }),
                            (0, C.jsx)(a3, { className: aB().section_faq, variant: aw.RU }),
                            (0, C.jsx)(it, { variant: aw.RU }),
                        ],
                    });
                };
            var lY = a(65480),
                lq = a.n(lY);
            let lQ = (e) => {
                    let { className: t, variant: a = aw.RU } = e,
                        i = (0, tH.j)();
                    return (0, C.jsx)('div', {
                        'data-test-id': Y.e8.paywall.MOBILE_PAYWALL_BOOKS_SECTION,
                        children: (0, C.jsx)(i$, {
                            className: t,
                            contentClassName: lq()['content_'.concat(a)],
                            heading: (0, C.jsxs)(C.Fragment, {
                                children: [
                                    (0, C.jsx)(Q.t, { variant: 'yandexBooks'.concat(i), className: lq()['logo_'.concat(i.toLocaleLowerCase())] }),
                                    (0, C.jsx)(tO.t, {
                                        children: (0, C.jsx)(eo.t, {
                                            variant: 'h2',
                                            children: (0, C.jsx)(eq.A, { id: 'paywall.books-part-title', values: { nbsp: '\xa0' } }),
                                        }),
                                    }),
                                ],
                            }),
                            content: (0, C.jsxs)(C.Fragment, {
                                children: [
                                    (0, C.jsx)(iY, {
                                        className: lq().card,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-switch-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.68c0128ad8f3372f64a885b4/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.68c012b2fbed8f7a98fb1441/orig',
                                    }),
                                    (0, C.jsx)(iY, {
                                        className: lq().card,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-read-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6ac99ed792c3f4a135afd/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.66f6ac924e6e980968aa8463/orig',
                                    }),
                                    (0, C.jsx)(iY, {
                                        className: lq().card,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-download-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6aca698264a4b59f3a7be/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66f6ac9fcaf72c4bc9eaeaab/orig',
                                    }),
                                    (0, C.jsx)(iY, {
                                        className: lq().card,
                                        text: (0, C.jsx)(eq.A, { id: 'paywall.books-part-benefit-speed-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.68c01296fbed8f7a98fb143c/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68c012bbd8f3372f64a885b9/orig',
                                    }),
                                ],
                            }),
                        }),
                    });
                },
                l$ = { family_offer: (0, C.jsx)(lD, {}), default: (0, C.jsx)(lO, {}) },
                lG = () => {
                    var e;
                    let t = lx(),
                        { experiments: a } = (0, N.g)(),
                        i = (null == (e = a.getExperiment(tv.z.WebNextPaywallTopSection)) ? void 0 : e.group) || 'default';
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            t ? (0, C.jsx)(lz, {}) : l$[i] || l$.default,
                            (0, C.jsx)(i6, { className: aB().section }),
                            (0, C.jsx)(i2, { className: aB().section }),
                            (0, C.jsx)(lQ, { className: aB().section }),
                            (0, C.jsx)(i7, { className: aB().section }),
                            (0, C.jsx)(a3, { className: aB().section_faq, variant: aw.RU }),
                            (0, C.jsx)(it, { variant: aw.RU }),
                        ],
                    });
                },
                lZ = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return (0, C.jsx)('div', { className: lp().root, children: e ? (0, C.jsx)(lG, {}) : (0, C.jsx)(lK, {}) });
                }),
                lX = { [aw.RU]: (0, C.jsx)(lZ, {}), [aw.BY]: (0, C.jsx)(ls, {}), [aw.OTHER]: (0, C.jsx)(l_, {}) },
                lJ = [tD.R.BLOCK_1, tD.R.BLOCK_2, tD.R.BOTTOM_BUTTON],
                l0 = (0, h.PA)((e) => {
                    let { useOverlayScroll: t = !0 } = e,
                        { user: a } = (0, N.g)(),
                        i = (0, aM.j)(),
                        l = (0, tC.L)(() =>
                            (0, C.jsx)('div', {
                                'data-buy-subscription-block-portal': !0,
                                className: aB().root,
                                'data-test-id': Y.e8.paywall.PAYWALL,
                                children: lX[((e) => (e && aO[e]) || aw.OTHER)(a.account.data.geoRegionIso)],
                            }),
                        ),
                        s = (0, b.useMemo)(
                            () => (i.isContextDefined ? l : (0, C.jsx)(tR.r, { page: tB.l.MUSIC_PAYWALL_SCREEN, places: lJ, children: l })),
                            [i.isContextDefined, l],
                        );
                    return t ? (0, C.jsx)(aE.C, { className: (0, ek.$)(aB().overlayScroll, { [aB().overlayScroll_desktop]: ak.NN }), children: s }) : s;
                });
            var l1 = a(86889),
                l2 = a.n(l1);
            let l4 = (0, h.PA)(() => {
                let { paywall: e } = (0, N.g)(),
                    { formatMessage: t } = (0, K.A)(),
                    a = (0, aI.e)(),
                    i = e.freemiumCollectionBarrier,
                    l = (0, A.c)((t, a) => {
                        (null == a || a.preventDefault(), e.onOpenChange(t));
                    });
                return (
                    (0, b.useEffect)(() => {
                        e.modal.isOpened && ak.NN && (null == a || a.pause());
                    }, [e.modal.isOpened, a]),
                    (0, C.jsxs)(f.a, {
                        open: e.modal.isOpened,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        onClose: i ? void 0 : e.closeModal,
                        onOpenChange: l,
                        closeOnOutsidePress: !1,
                        escapeKey: !i,
                        className: l2().root,
                        contentClassName: l2().content,
                        overlayColor: 'full',
                        'data-test-id': Y.e8.paywallModal.PAYWALL_MODAL,
                        children: [
                            !i &&
                                (0, C.jsx)('header', {
                                    className: l2().header,
                                    children: (0, C.jsx)(q.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                        className: l2().closeButton,
                                        onClick: e.closeModal,
                                        'aria-label': t({ id: 'interface-actions.close' }),
                                        'data-test-id': Y.e8.paywallModal.PAYWALL_MODAL_CLOSE_BUTTON,
                                    }),
                                }),
                            (0, C.jsx)(l0, {}),
                        ],
                    })
                );
            });
            var l3 = a(32353),
                l6 = a(95232),
                l8 = a(92644),
                l5 = a(12670),
                l7 = a(59304),
                l9 = a(7628),
                se = a(71660),
                st = a.n(se);
            let sa = () =>
                (0, C.jsx)(l7.$, {
                    message: (0, C.jsx)(eA.t, {
                        className: st().text,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, C.jsx)(eq.A, { id: 'onboarding.authorize-to-listen-full', values: { br: '\n', nbsp: ' ' } }),
                    }),
                    withDefaultCloseButton: !1,
                    closeButton: (0, C.jsx)(l9.H, {
                        className: st().loginButton,
                        variant: 'text',
                        size: 'xxs',
                        withRipple: !1,
                        buttonText: (0, C.jsx)(eq.A, { id: 'authorization.enter-button' }),
                    }),
                });
            var si = a(39270),
                sl = a.n(si);
            let ss = (0, h.PA)((e) => {
                    let { closeToast: t } = e,
                        {
                            paywall: { modal: a },
                        } = (0, N.g)(),
                        i = (0, b.useCallback)(() => {
                            (a.open(), null == t || t());
                        }, [a, t]);
                    return (0, C.jsx)(l7.$, {
                        message: (0, C.jsx)(eA.t, {
                            className: sl().text,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, C.jsx)(eq.A, { id: 'onboarding.try-plus-to-listen-full', values: { br: '\n', nbsp: ' ' } }),
                        }),
                        cover: (0, C.jsx)(Q.t, { className: sl().icon, variant: 'plusColor' }),
                        coverRadius: 'round',
                        coverClassName: (0, ek.$)(sl().cover, sl().important),
                        withDefaultCloseButton: !1,
                        closeButton: (0, C.jsx)(q.t, {
                            className: sl().tryButton,
                            variant: 'text',
                            color: 'primary',
                            size: 'xxs',
                            onClick: i,
                            withRipple: !1,
                            children: (0, C.jsx)(eq.A, { id: 'payment.try-button' }),
                        }),
                    });
                }),
                sn = () => {
                    let { freePlayerAccess: e } = (0, N.g)(),
                        { notify: t } = (0, en.l)();
                    (0, b.useEffect)(() => {
                        switch (e.shownRestrictionModal) {
                            case l5.h.FullscreenSubscription:
                                t((0, C.jsx)(ss, {}), { containerId: es.u.FULLSCREEN_INFO });
                                break;
                            case l5.h.FullscreenUnauthorized:
                                t((0, C.jsx)(sa, {}), { containerId: es.u.FULLSCREEN_INFO });
                                break;
                            default:
                                return;
                        }
                        e.hideRestrictionModal();
                    }, [e, e.shownRestrictionModal, t]);
                };
            var sr = a(53281),
                so = a.n(sr),
                sc = a(43622),
                sd = a(5866),
                su = a(16208),
                s_ = a(48215),
                sm = a(15232),
                sp = a(85585);
            let sv = (0, b.createContext)({ difference: 0, isSingleTrackSwitch: !1 }),
                sx = () => (0, b.useContext)(sv);
            var sC = a(80380),
                sh = a.n(sC),
                sy = a(47618);
            let sg = (0, h.PA)((e) => {
                let { children: t } = e,
                    {
                        fullscreenPlayer: {
                            playQueue: { itemsKeys: a, isDragAndDropEnabled: i },
                        },
                    } = (0, N.g)();
                return i ? (0, C.jsx)(sy.gB, { items: a, strategy: sy._G, children: t }) : t;
            });
            var sb = a(79546),
                sA = a(26401);
            let sf = (e) => {
                let t = (0, aI.e)(),
                    {
                        fullscreenPlayer: {
                            playQueue: { trackMap: a },
                        },
                    } = (0, N.g)(),
                    i = null == t ? void 0 : t.state.queueState.entityList.value,
                    l = null == i ? void 0 : i[e];
                if (!l) return null;
                let {
                        context: { data: s },
                    } = l,
                    n = a.get(String(l.entity.data.meta.id));
                return n ? { track: n, playContextParams: { contextData: s, queueParams: { index: e } } } : null;
            };
            var sT = a(80336),
                sN = a.n(sT);
            let sj = (0, h.PA)(
                    (0, b.forwardRef)((e, t) => {
                        let { children: a, 'data-index': i, className: l, ...s } = e,
                            { isDragging: n, listeners: r, setNodeRef: o, transform: c, transition: d, attributes: u } = (0, sy.gl)({ id: String(i) }),
                            _ = (0, b.useCallback)(
                                (e) => {
                                    (o(e), 'function' == typeof t && t(e));
                                },
                                [t, o],
                            ),
                            m = { transition: d, '--translate-y': c ? ''.concat(Math.round(c.y), 'px') : void 0 };
                        return (0, C.jsx)('div', {
                            ref: _,
                            'data-index': i,
                            style: m,
                            ...s,
                            className: (0, ek.$)(sN().root, l),
                            children: (0, C.jsx)('div', { ref: t, className: (0, ek.$)(sN().inner, { [sN().dragging]: n }), ...r, ...u, role: 'listitem', children: a }),
                        });
                    }),
                ),
                sL = (e) => {
                    let { index: t, isDragAndDropEnabled: a, blockRef: i, className: l, isRemoveAvailable: s, hideControls: n } = e,
                        r = (0, aI.e)(),
                        o = a && !n,
                        c = (0, b.useMemo)(() => {
                            let e = null == r ? void 0 : r.state.queueState.order.value.indexOf(t);
                            return 'number' == typeof e ? [e] : [];
                        }, [t, null == r ? void 0 : r.state.queueState.order.value]),
                        d = sf(t),
                        u = null == d ? void 0 : d.track,
                        _ = null == d ? void 0 : d.playContextParams,
                        m = (0, sA.i)(null != u ? u : null, sb.N.HIDE, c),
                        p = (0, A.c)(() => {
                            (m(), (null == i ? void 0 : i.current) && i.current.focus());
                        }),
                        v = (0, tC.L)(() =>
                            u && _
                                ? (0, C.jsx)(eR.K, {
                                      track: u,
                                      playContextParams: _,
                                      className: l,
                                      withDNDBlock: o,
                                      handleRemove: s ? p : void 0,
                                      withSecondaryColor: !0,
                                      hideControls: n,
                                  })
                                : null,
                        );
                    return v ? (o ? (0, C.jsx)(sj, { 'data-index': t, children: v }) : v) : null;
                };
            var sS = a(71716),
                sk = a.n(sS),
                sI = a(70471),
                sE = a(55211),
                sM = a(188),
                sP = a(27294),
                sw = a(99074),
                sO = a(93512),
                sR = a(67174),
                sB = a(20584),
                sD = a(6858),
                sF = a(49602),
                sU = a(99344);
            let sV = (e) => !!(e && 'object' == typeof e && ('playlistUuid' in e || 'playlistTitle' in e));
            var sH = (function (e) {
                    return ((e.Artist = 'artist'), (e.Playlist = 'playlist'), (e.Album = 'album'), (e.Track = 'track'), e);
                })({}),
                sz = a(29359);
            let sW = () => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            experiments: t,
                            sonataState: { entityMeta: a },
                            vibe: i,
                        } = (0, N.g)(),
                        l = (0, aI.e)(),
                        s = null == l ? void 0 : l.state.currentContext.value,
                        n = null == s ? void 0 : s.data.meta,
                        r = null == l ? void 0 : l.state.queueState.currentEntity.value,
                        o = null == a ? void 0 : a.mainArtist,
                        c = (null == s ? void 0 : s.data.type) === ew.K.Artist ? s.data.meta.artist : void 0,
                        d = (null == c ? void 0 : c.name) ? c : o,
                        u = null == a ? void 0 : a.mainAlbum,
                        _ = null == a ? void 0 : a.isPodcast,
                        m = (function () {
                            let e = (0, aI.e)(),
                                t = null == e ? void 0 : e.state.queueState.currentEntity.value;
                            return (0, b.useMemo)(() => {
                                let e = null == t ? void 0 : t.sourceContext;
                                return (0, sz.T)(e);
                            }, [null == t ? void 0 : t.sourceContext]);
                        })(),
                        p = (0, tC.L)(() => {
                            if (m.type)
                                return (function (e) {
                                    let { sourceType: t, sourceContext: a } = e;
                                    if (a)
                                        switch (t) {
                                            case ew.K.Album: {
                                                if (!(0, sD.F)(a)) return;
                                                let e = a.data.meta.id;
                                                if (!e) return;
                                                let { href: t } = (0, sR.u)('/album/:albumId', { params: { albumId: String(e) } });
                                                return t;
                                            }
                                            case ew.K.Artist: {
                                                if (!(0, sF.T)(a)) return;
                                                let e = a.data.meta.id;
                                                if (!e) return;
                                                let { href: t } = (0, sR.u)('/artist/:artistId', { params: { artistId: String(e) } });
                                                return t;
                                            }
                                            case ew.K.Playlist: {
                                                if (!(0, sU.K)(a)) return;
                                                let e = a.data.meta.playlistUuid;
                                                if (!e) return;
                                                let { href: t } = (0, sR.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
                                                return t;
                                            }
                                            default:
                                                return;
                                        }
                                })({ sourceType: m.type, sourceContext: null == r ? void 0 : r.sourceContext });
                            switch (null == s ? void 0 : s.data.type) {
                                case ew.K.Vibe:
                                    var e;
                                    return ((e, t) => {
                                        var a, i;
                                        let l = (0, sM.i)(t) ? (null == t ? void 0 : t.data.parentContext) : null,
                                            s = (0, sM.i)(t) ? (null == t ? void 0 : t.data.parentContextId) : null;
                                        if (l || s)
                                            switch (e) {
                                                case sH.Artist: {
                                                    let { href: e } = (0, sR.u)('/artist/:artistId', {
                                                        params: { artistId: (null != (a = null == l ? void 0 : l.data.meta.id) ? a : s) || '' },
                                                    });
                                                    return e;
                                                }
                                                case sH.Playlist: {
                                                    let e = null == l ? void 0 : l.data.meta,
                                                        t = sV(e) ? e.playlistUuid : s;
                                                    if (!t) return;
                                                    let { href: a } = (0, sR.u)('/playlists/:playlistUuid', { params: { playlistUuid: String(t) } });
                                                    return a;
                                                }
                                                case sH.Album: {
                                                    if (!(null == l ? void 0 : l.data.meta.id) && !s) return;
                                                    let { href: e } = (0, sR.u)('/album/:albumId', {
                                                        params: { albumId: (null != (i = null == l ? void 0 : l.data.meta.id) ? i : s) || '' },
                                                    });
                                                    return e;
                                                }
                                                case sH.Track: {
                                                    if (!s) return;
                                                    if (String(s).includes(':')) {
                                                        let [e, t] = String(s).split(':'),
                                                            { href: a } = (0, sR.u)('/album/:albumId/track/:trackId', { params: { albumId: e || '', trackId: t || '' } });
                                                        return a;
                                                    }
                                                    let { href: e } = (0, sR.u)('/track/:trackId', { params: { trackId: s } });
                                                    return e;
                                                }
                                                default:
                                                    return;
                                            }
                                    })(null == i || null == (e = i.meta) ? void 0 : e.stationType, s);
                                case ew.K.Artist: {
                                    if (!(null == d ? void 0 : d.id)) return;
                                    let { href: e } = (0, sR.u)('/artist/:artistId', { params: { artistId: String(d.id) } });
                                    return e;
                                }
                                case ew.K.Playlist: {
                                    if (!sV(n)) return;
                                    let { href: e } = (0, sR.u)('/playlists/:playlistUuid', { params: { playlistUuid: null == n ? void 0 : n.playlistUuid } });
                                    return e;
                                }
                                case ew.K.Album: {
                                    if (!(null == u ? void 0 : u.id)) return;
                                    let { href: e } = (0, sR.u)('/album/:albumId', { params: { albumId: u.id } });
                                    return e;
                                }
                                default:
                                    return;
                            }
                        }),
                        v = (0, tC.L)(() => {
                            if (m.title) return m.title;
                            switch (null == s ? void 0 : s.data.type) {
                                case ew.K.Vibe:
                                    var e, t;
                                    return ((e, t) => (t && e ? t : (0, C.jsx)(eq.A, { id: 'entity-names.my-vibe' })))(
                                        null == i || null == (e = i.meta) ? void 0 : e.stationType,
                                        null == i || null == (t = i.meta) ? void 0 : t.title,
                                    );
                                case ew.K.Artist:
                                    return null == d ? void 0 : d.name;
                                case ew.K.Playlist:
                                    if (!sV(n)) return;
                                    return null == n ? void 0 : n.title;
                                case ew.K.Album:
                                    return null == u ? void 0 : u.title;
                                case ew.K.Various:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing' });
                                default:
                                    return (0, C.jsx)(eq.A, { id: 'entity-names.my-vibe' });
                            }
                        }),
                        x = (0, tC.L)(() => {
                            if (m.type) {
                                let e = (function (e) {
                                    let { sourceType: t, sourceContext: a, sourceContextType: i } = e,
                                        l = (function (e) {
                                            switch (e) {
                                                case sB.h.SEARCH:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-search' });
                                                case sB.h.DOWNLOADED_TRACKS:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-downloads' });
                                                case sB.h.MUSIC_HISTORY:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-history' });
                                                case sB.h.MUSIC_HISTORY_SEARCH:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-history-search' });
                                                case sB.h.ARTIST_MY_COLLECTION:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-artist-collection' });
                                                case sB.h.ARTIST_FAMILIAR_FROM_WAVE:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-artist-wave' });
                                                default:
                                                    return;
                                            }
                                        })(i);
                                    if (l) return l;
                                    if (i === sB.h.BASED_ON_ENTITY_BY_DEFAULT || void 0 === i)
                                        switch (t) {
                                            case ew.K.Album:
                                                if ((0, sD.F)(a) && a.data.meta.type === ec._.PODCAST)
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-podcast' });
                                                return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-album' });
                                            case ew.K.Artist:
                                                return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-artist-popular-tracks' });
                                            case ew.K.Playlist:
                                                return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-playlist' });
                                        }
                                })({ sourceType: m.type, sourceContext: null == r ? void 0 : r.sourceContext, sourceContextType: m.sourceContextType });
                                if (e) return e;
                            }
                            switch (null == s ? void 0 : s.data.type) {
                                case ew.K.Vibe:
                                    var a, l;
                                    if (!t.checkExperiment(tv.z.WebNextVibeDescription, 'on') || void 0 === (null == i || null == (a = i.meta) ? void 0 : a.description))
                                        return ((e, t) => {
                                            let a = (0, sM.i)(t) ? (null == t ? void 0 : t.data.parentContext) : null;
                                            switch (e) {
                                                case sH.Artist:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-my-wave-by-artist' });
                                                case sH.Playlist:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-my-wave-by-playlist' });
                                                case sH.Album:
                                                    if ((null == a ? void 0 : a.data.type) === ec._.PODCAST)
                                                        return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-my-wave-by-podcast' });
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-my-wave-by-album' });
                                                case sH.Track:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-my-wave-by-track' });
                                                default:
                                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing' });
                                            }
                                        })(null == i || null == (l = i.meta) ? void 0 : l.stationType, s);
                                    if (null == i ? void 0 : i.isMyVibe) return e({ id: 'play-queue.now-playing' });
                                    return e({ id: 'play-queue.now-playing-by-entity' }, { entity: null == i ? void 0 : i.meta.getDescription() });
                                case ew.K.Artist:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-artist-popular-tracks' });
                                case ew.K.Playlist:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-playlist' });
                                case ew.K.Album:
                                    if (_) return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-podcast' });
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.now-playing-from-album' });
                                default:
                                    return;
                            }
                        }),
                        h = (0, tC.L)(() => ((0, sP.p)(s) ? (0, C.jsx)(eq.A, { id: 'entity-names.my-vibe' }) : v));
                    return {
                        url: p,
                        title: v,
                        subTitle: x,
                        vibeBlockTitle: h,
                        vibeBlockSubTitle: (0, tC.L)(() => {
                            switch (null == s ? void 0 : s.data.type) {
                                case ew.K.Artist:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.my-wave-by-artist' });
                                case ew.K.Playlist:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.my-wave-by-playlist' });
                                case ew.K.Album:
                                    return (0, C.jsx)(eq.A, { id: 'play-queue.my-wave-by-album' });
                                default:
                                    return;
                            }
                        }),
                        vibeBlockAgent: (0, tC.L)(() => {
                            var e, t, a;
                            switch (null == s ? void 0 : s.data.type) {
                                case ew.K.Album:
                                    return (0, sO.K)({ animationUri: '', cover: { uri: s.data.meta.coverUri }, entity: { type: sw.h.ALBUM } });
                                case ew.K.Artist:
                                    return (0, sO.K)({
                                        animationUri: '',
                                        cover: { uri: null == (t = s.data.meta.artist) || null == (e = t.cover) ? void 0 : e.uri },
                                        entity: { type: sw.h.ARTIST },
                                    });
                                case ew.K.Playlist:
                                    return (0, sO.K)({
                                        animationUri: '',
                                        cover: { uri: null == (a = s.data.meta.cover) ? void 0 : a.uri },
                                        entity: { type: sw.h.PLAYLIST },
                                    });
                                case ew.K.Various:
                                    return (0, sO.K)({
                                        animationUri: '',
                                        cover: { uri: 'avatars.mds.yandex.net/get-music-misc/2419084/img.686688add03ee35062c02822/%%' },
                                        entity: { type: sw.h.TRACK },
                                    });
                            }
                        }),
                    };
                },
                sK = { src: '/_next/static/media/vibeCover.8445dd82.png' };
            var sY = a(82787),
                sq = a.n(sY);
            let sQ = (0, h.PA)(() => {
                    let { experiments: e } = (0, N.g)(),
                        t = (0, aI.e)(),
                        { vibeBlockTitle: a, vibeBlockSubTitle: i, vibeBlockAgent: l } = sW(),
                        s = (0, b.useCallback)(
                            (e) => {
                                ((0, sI.P)(e, sq().ripple), null == t || t.moveForward());
                            },
                            [t],
                        ),
                        n = (0, tC.L)(() =>
                            e.checkExperiment(tv.z.WebNextWaveAgentExperiment, 'on') && l
                                ? (0, C.jsx)(sE.n, { agent: l, shouldShowControl: !1 })
                                : (0, C.jsx)(tw._, {
                                      src: sK.src,
                                      className: sq().vibeCover,
                                      fit: 'cover',
                                      'aria-hidden': !0,
                                      'data-test-id': Y.e8.player.PLAY_QUEUE_VIBE_BLOCK_IMAGE,
                                  }),
                        );
                    return (0, C.jsxs)('div', {
                        className: sq().root,
                        onClick: s,
                        'data-test-id': Y.e8.player.PLAY_QUEUE_VIBE_BLOCK,
                        children: [
                            n,
                            (0, C.jsxs)('div', {
                                children: [
                                    (0, C.jsx)(eA.t, {
                                        variant: 'div',
                                        size: 'm',
                                        className: sq().title,
                                        'data-test-id': Y.e8.player.PLAY_QUEUE_VIBE_BLOCK_TITLE,
                                        children: a,
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'div',
                                        size: 'm',
                                        className: sq().vibeTitle,
                                        'data-test-id': Y.e8.player.PLAY_QUEUE_VIBE_BLOCK_VIBE_TITLE,
                                        children: i,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                s$ = (0, h.PA)(() => {
                    var e;
                    let {
                            fullscreenPlayer: {
                                playQueue: { afterTracksIds: t, isVibeBlockShowed: a, isDragAndDropEnabled: i, currentIndex: l },
                            },
                            sonataState: { isVibeContext: s },
                        } = (0, N.g)(),
                        n = (0, aI.e)(),
                        r = null == n ? void 0 : n.state.queueState.order.value,
                        o = null != (e = null == n ? void 0 : n.state.queueState.livePlayableIndex.value) ? e : 0,
                        c = null == n ? void 0 : n.state.queueState.entityList.value,
                        { isMovingForward: d, isMovingBackward: u, difference: _, isSingleTrackSwitch: m } = sx(),
                        p = l - _,
                        v = (0, b.useId)(),
                        x = (0, b.useRef)(null);
                    return a || 0 !== t.length
                        ? (0, C.jsxs)('div', {
                              className: sk().root,
                              'data-test-id': Y.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK,
                              children: [
                                  (0, C.jsx)(eA.t, {
                                      variant: 'div',
                                      size: 'm',
                                      className: (0, ek.$)(sk().title, { [sk().title_withDnD]: i }),
                                      'data-test-id': Y.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK_TITLE,
                                      children: (0, C.jsx)(eq.A, { id: 'play-queue.next-in' }),
                                  }),
                                  (0, C.jsx)(sg, {
                                      children: (0, C.jsxs)('div', {
                                          tabIndex: 0,
                                          ref: x,
                                          className: (0, ek.$)(sk().animatedContent, {
                                              [sk().animatedContent_moveToTop]: d,
                                              [sk().animatedContent_moveFromTop]: u && !m,
                                              [sk().animatedContent_moveFromTopSingleTrack]: u && m,
                                          }),
                                          children: [
                                              t.map((e) => {
                                                  let t = ((e) => {
                                                      var t, a;
                                                      let { index: i, order: l, livePlayableIndex: s, isVibeContext: n, entityList: r } = e,
                                                          o = null != (a = null == l ? void 0 : l.indexOf(i)) ? a : -1,
                                                          c = !!(null == r || null == (t = r[i]) ? void 0 : t.sourceContext);
                                                      return n && o > s && !c;
                                                  })({ index: e, order: r, livePlayableIndex: o, isVibeContext: s, entityList: c });
                                                  return (null == r ? void 0 : r[p]) === e
                                                      ? (0, C.jsx)(
                                                            'div',
                                                            {
                                                                className: sk().prevTrack,
                                                                children: (0, C.jsx)(
                                                                    sL,
                                                                    { index: e, isDragAndDropEnabled: i, isRemoveAvailable: !0, hideControls: t },
                                                                    e,
                                                                ),
                                                            },
                                                            v,
                                                        )
                                                      : (0, C.jsx)(sL, { index: e, isDragAndDropEnabled: i, blockRef: x, isRemoveAvailable: !0, hideControls: t }, e);
                                              }),
                                              a && (0, C.jsx)(sQ, {}),
                                          ],
                                      }),
                                  }),
                              ],
                          })
                        : (0, C.jsx)('div', { className: sk().root, 'data-test-id': Y.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK });
                });
            var sG = a(40258),
                sZ = a.n(sG);
            let sX = (0, h.PA)((e) => {
                    let { forwardRef: t, scrollToNowPlayingBlock: a } = e,
                        {
                            fullscreenPlayer: {
                                playQueue: { beforeTracksIds: i, isDragAndDropEnabled: l, currentIndex: s },
                            },
                        } = (0, N.g)(),
                        n = (0, aI.e)(),
                        r = null == n ? void 0 : n.state.queueState.order.value;
                    (0, b.useEffect)(() => {
                        a();
                        let e = new ResizeObserver(() => a());
                        return (
                            'function' != typeof t && (null == t ? void 0 : t.current) && e.observe(t.current),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, [t, a]);
                    let { isMovingForward: o, isMovingBackward: c, difference: d, isSingleTrackSwitch: u } = sx(),
                        _ = s - d,
                        m = (0, b.useId)();
                    return (0, C.jsx)('div', {
                        className: sZ().root,
                        ref: t,
                        children: (0, C.jsx)(sg, {
                            children: (0, C.jsx)('div', {
                                className: (0, ek.$)(sZ().animatedContent, {
                                    [sZ().animatedContent_moveToBottom]: c,
                                    [sZ().animatedContent_moveFromBottom]: o && !u,
                                    [sZ().animatedContent_moveFromBottomSingleTrack]: o && u,
                                }),
                                'data-test-id': Y.e8.player.PLAY_QUEUE_BEFORE_PLAYING_BLOCK,
                                children:
                                    null == i
                                        ? void 0
                                        : i.map((e) =>
                                              (null == r ? void 0 : r[_]) === e
                                                  ? (0, C.jsx)(
                                                        'div',
                                                        {
                                                            className: sZ().prevTrack,
                                                            children: (0, C.jsx)(sL, { index: e, isDragAndDropEnabled: l, isRemoveAvailable: !0 }, e),
                                                        },
                                                        m,
                                                    )
                                                  : (0, C.jsx)(sL, { index: e, isDragAndDropEnabled: l, isRemoveAvailable: !0 }, e),
                                          ),
                            }),
                        }),
                    });
                }),
                sJ = (0, b.forwardRef)((e, t) => (0, C.jsx)(sX, { forwardRef: t, ...e }));
            var s0 = a(45144),
                s1 = a(23577),
                s2 = a(408),
                s4 = a(11888),
                s3 = a.n(s4);
            let s6 = (e) => {
                    let { index: t } = e,
                        a = sf(t),
                        i = null == a ? void 0 : a.track,
                        l = null == a ? void 0 : a.playContextParams;
                    return i && l
                        ? (0, C.jsx)('div', {
                              className: s3().root,
                              children: (0, C.jsx)(eR.K, {
                                  track: i,
                                  playContextParams: l,
                                  draggingClassName: s3().dots,
                                  className: s3().noHoverItem,
                                  withDNDBlock: !0,
                                  isDragging: !0,
                                  withSecondaryColor: !0,
                              }),
                          })
                        : null;
                },
                s8 = (0, h.PA)((e) => {
                    let { children: t } = e,
                        {
                            fullscreenPlayer: {
                                playQueue: { isDragAndDropEnabled: a },
                            },
                        } = (0, N.g)(),
                        { activeId: i, handleDragStart: l, handleDragCancel: s, sensors: n } = (0, s2.Y)(),
                        r = (0, b.useCallback)((e) => {
                            let { active: t, over: a } = e;
                            if (!t.id || !(null == a ? void 0 : a.id)) return;
                        }, []),
                        o = (0, b.useMemo)(() => {
                            if (i)
                                return (0, ij.createPortal)(
                                    (0, C.jsx)(s0.Hd, { dropAnimation: { duration: 0 }, children: (0, C.jsx)(s6, { index: Number(i) }) }),
                                    window.document.body,
                                );
                        }, [i]);
                    return a
                        ? (0, C.jsxs)(s0.Mp, {
                              sensors: n,
                              collisionDetection: s0.fp,
                              onDragStart: l,
                              onDragEnd: r,
                              onDragCancel: s,
                              modifiers: [s1.FN],
                              children: [t, o],
                          })
                        : t;
                });
            var s5 = a(41925),
                s7 = a(62214),
                s9 = a.n(s7);
            let ne = (0, h.PA)(() => {
                let {
                        fullscreenPlayer: e,
                        sonataState: { isContextRepeatMode: t, isOneRepeatMode: a, shuffle: i },
                    } = (0, N.g)(),
                    { formatMessage: l } = (0, K.A)(),
                    { isDragAndDropEnabled: s } = e.playQueue,
                    { url: n, title: r, subTitle: o } = sW(),
                    c = (0, s5.C)({ onClick: e.close }),
                    d = (0, b.useMemo)(() => {
                        let e = (0, C.jsx)(eo.t, {
                            variant: 'h2',
                            size: 'm',
                            weight: 'bold',
                            lineClamp: 1,
                            className: (0, ek.$)(s9().heading, { [s9().heading_withOffset]: !o }),
                            'data-test-id': n ? void 0 : Y.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                            children: r,
                        });
                        return n
                            ? (0, C.jsx)(av.N, {
                                  className: s9().title,
                                  containerClassName: s9().linkContainer,
                                  textClassName: s9().linkText,
                                  icon: (0, C.jsx)(Q.t, { className: s9().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                  iconPosition: 'right',
                                  href: n,
                                  onClick: c,
                                  'data-test-id': Y.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                                  children: e,
                              })
                            : e;
                    }, [c, o, r, n]),
                    u = (0, tC.L)(() =>
                        t ? l({ id: 'play-queue.repeat-context' }) : a ? l({ id: 'play-queue.repeat-one' }) : i ? l({ id: 'play-queue.shuffle' }) : null,
                    );
                return (0, C.jsxs)('div', {
                    className: (0, ek.$)(s9().root, { [s9().root_withDnD]: s }),
                    children: [
                        (0, C.jsx)(eA.t, {
                            variant: 'div',
                            size: 'm',
                            className: s9().subTitle,
                            'data-test-id': Y.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_SUBTITLE,
                            children: o,
                        }),
                        d,
                        (0, C.jsx)(eA.t, {
                            variant: 'div',
                            size: 'm',
                            className: s9().modeTitle,
                            'data-test-id': Y.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_MODE_TITLE,
                            children: u,
                        }),
                    ],
                });
            });
            var nt = a(76252),
                na = a.n(nt);
            let ni = (0, h.PA)(() => {
                    var e, t;
                    let { from: a } = (0, eB.f)(),
                        {
                            fullscreenPlayer: {
                                playQueue: { currentIndex: i, isDragAndDropEnabled: l },
                            },
                            sonataState: { entityMeta: s },
                        } = (0, N.g)(),
                        { isMovingForward: n, isMovingBackward: r } = sx(),
                        o = (0, aI.e)(),
                        c = null == o || null == (t = o.state.currentContext) || null == (e = t.value) ? void 0 : e.data;
                    if (!c || !s) return null;
                    let d = { contextData: { ...c, from: a }, queueParams: { index: i, entityId: s.id } };
                    return (0, C.jsxs)('div', {
                        className: na().root,
                        'data-test-id': Y.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK,
                        children: [
                            (0, C.jsx)(ne, {}),
                            (0, C.jsx)(eR.K, {
                                track: s,
                                playContextParams: d,
                                className: (0, ek.$)(na().track, na().important, {
                                    [na().track_withDnD]: l,
                                    [na().track_moveFromTop]: r,
                                    [na().track_moveFromBottom]: n,
                                }),
                                withSecondaryColor: !0,
                            }),
                        ],
                    });
                }),
                nl = () => {
                    let { style: e, contextValue: t } = (() => {
                            var e;
                            let {
                                    fullscreenPlayer: {
                                        playQueue: { updateTracks: t, hiddenTrackIds: a },
                                    },
                                } = (0, N.g)(),
                                i = (0, aI.e)(),
                                [l, s] = (0, b.useState)(),
                                n = (0, b.useRef)(void 0),
                                r = (0, b.useRef)(void 0),
                                o = (0, b.useRef)(void 0),
                                { state: c, handleDebouncedToggle: d } = (0, sc.F)({ delay: 600, throttleTimeout: 600 }),
                                { state: u, handleDebouncedToggle: _ } = (0, sc.F)({ delay: 600, throttleTimeout: 600 }),
                                m = (0, A.c)(() => {
                                    var e;
                                    let a = null == i ? void 0 : i.state.queueState.entityList.value,
                                        l = null == i ? void 0 : i.state.queueState.index.value,
                                        s = null == i ? void 0 : i.state.queueState.order.value,
                                        n = null == i || null == (e = i.state.currentContext.value) ? void 0 : e.data.type;
                                    a && 'number' == typeof l && s && n && t(a, l, s, n);
                                }),
                                p = (0, A.c)(() => {
                                    var e;
                                    let t = null == i ? void 0 : i.state.queueState.index.value,
                                        l = null == i || null == (e = i.state.currentContext.value) ? void 0 : e.data.type,
                                        c = n.current;
                                    if ('number' == typeof t && 'number' == typeof c) {
                                        let e = a.reduce((e, t) => (t < c ? e + 1 : e - 1), 0),
                                            i = t - c;
                                        o.current = i;
                                        let n = l !== r.current,
                                            u = 1 === Math.abs(i) ? i : i + e;
                                        i > 0 || n ? (d(), s(n ? 1 : u)) : i < 0 && (_(), s(u));
                                    }
                                    ((n.current = t), (r.current = l));
                                });
                            ((0, b.useEffect)(() => {
                                let e =
                                    null == i
                                        ? void 0
                                        : i.state.queueState.index.onChange(() => {
                                              (m(), p());
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [p, m, null == i ? void 0 : i.state.queueState.index]),
                                (0, b.useEffect)(() => {
                                    let e = null == i ? void 0 : i.state.queueState.shuffle.onChange(m),
                                        t = null == i ? void 0 : i.state.queueState.entityList.onChange(m),
                                        a = null == i ? void 0 : i.state.queueState.order.onChange(m);
                                    return () => {
                                        (null == e || e(), null == t || t(), null == a || a());
                                    };
                                }, [
                                    m,
                                    null == i ? void 0 : i.state.queueState.entityList,
                                    null == i ? void 0 : i.state.queueState.index,
                                    null == i ? void 0 : i.state.queueState.order,
                                    null == i ? void 0 : i.state.queueState.shuffle,
                                ]));
                            let v = (0, b.useMemo)(() => {
                                    let e = 56 * (l || 1);
                                    return {
                                        '--play-queue-transition-duration-s': ''.concat(0.6, 's'),
                                        '--now-playing-title-height-px': ''.concat(90, 'px'),
                                        '--next-in-title-height-px': ''.concat(52, 'px'),
                                        '--track-height-px': ''.concat(56, 'px'),
                                        '--move-to-top-start-position': ''.concat(e, 'px'),
                                        '--move-from-top-start-position': ''.concat(e - 142, 'px'),
                                        '--move-to-bottom-start-position': ''.concat(e, 'px'),
                                        '--move-from-bottom-start-position': ''.concat(e + 52 + 90, 'px'),
                                        '--move-from-top-now-playing-block-start-position': ''.concat(e - 90, 'px'),
                                        '--move-from-bottom-now-playing-block-start-position': ''.concat(e + 52, 'px'),
                                    };
                                }, [l]),
                                x = 1 === Math.abs(null != l ? l : 0);
                            return {
                                style: v,
                                contextValue: { isMovingForward: c, isMovingBackward: u, difference: null != (e = o.current) ? e : 0, isSingleTrackSwitch: x },
                            };
                        })(),
                        a = (0, b.useRef)(null),
                        i = (0, b.useRef)(null),
                        { state: l, handleDebouncedToggle: s, reset: n } = (0, sc.F)({ delay: 1e4, throttleTimeout: 2e3 }),
                        r = (0, b.useCallback)(function () {
                            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'instant';
                            if (i.current && a.current) {
                                let t = i.current.clientHeight;
                                a.current.scrollTo({ top: t, behavior: e });
                            }
                        }, []);
                    return (
                        (0, b.useEffect)(() => {
                            l || (r('smooth'), n());
                        }, [l, n, r]),
                        (0, b.useEffect)(() => {
                            let e = a.current;
                            return (
                                null == e || e.addEventListener('scroll', s),
                                () => {
                                    null == e || e.removeEventListener('scroll', s);
                                }
                            );
                        }, [s]),
                        (0, C.jsx)(s8, {
                            children: (0, C.jsx)(sv.Provider, {
                                value: t,
                                children: (0, C.jsx)('div', {
                                    className: sh().root,
                                    style: e,
                                    'data-test-id': Y.e8.player.PLAY_QUEUE,
                                    children: (0, C.jsx)('div', {
                                        className: sh().content,
                                        ref: a,
                                        children: (0, C.jsxs)('div', {
                                            className: sh().scrollContent,
                                            children: [(0, C.jsx)(sJ, { ref: i, scrollToNowPlayingBlock: r }), (0, C.jsx)(ni, {}), (0, C.jsx)(s$, {})],
                                        }),
                                    }),
                                }),
                            }),
                        })
                    );
                },
                ns = (0, b.createContext)({});
            var nn = a(5276),
                nr = a.n(nn),
                no = a(22666),
                nc = a.n(no);
            let nd = (0, h.PA)((e) => {
                let { className: t, icon: a } = e,
                    { sonataState: i } = (0, N.g)(),
                    l = (0, b.useCallback)(
                        (e) => {
                            let t = { animationDelay: ''.concat((e + 1) * 0.275, 's'), animationDuration: ''.concat(1.1, 's, ').concat(1.1, 's') };
                            return a
                                ? (0, b.cloneElement)(a, {
                                      className: (0, ek.$)(nc().element, nc().element_withIcon, { [nc().element_paused]: i.isPaused }),
                                      key: e,
                                      style: t,
                                  })
                                : (0, C.jsx)(
                                      'div',
                                      { className: (0, ek.$)(nc().element, nc().element_withDefaultElement, { [nc().element_paused]: i.isPaused }), style: t },
                                      e,
                                  );
                        },
                        [a, i],
                    );
                return (0, C.jsx)('div', { className: (0, ek.$)(nc().root, t), children: Array.from({ length: 4 }, (e, t) => l(t)) });
            });
            var nu = a(61758),
                n_ = a(44361),
                nm = a(39947),
                np = (function (e) {
                    return ((e.INTRO = 'intro'), (e.PREPARE = 'prepare'), (e.PLAYING = 'playing'), (e.OUTRO = 'outro'), e);
                })({}),
                nv = a(27277),
                nx = a(23474),
                nC = a.n(nx);
            let nh = (0, h.PA)(() => {
                var e, t, a;
                let { formatMessage: i } = (0, K.A)(),
                    {
                        fullscreenPlayer: { syncLyrics: l },
                    } = (0, N.g)();
                return (0, C.jsxs)('footer', {
                    className: nC().root,
                    children: [
                        l.hasWriters &&
                            (0, C.jsx)(eA.t, {
                                className: nC().writers,
                                variant: 'div',
                                size: 'l',
                                weight: 'medium',
                                children: i({ id: 'entity-names.authors' }, { authors: null == (e = l.writers) ? void 0 : e.join(', ') }),
                            }),
                        (null == (t = l.major) ? void 0 : t.prettyName) &&
                            (0, C.jsx)(eA.t, {
                                className: nC().major,
                                variant: 'div',
                                size: 'l',
                                weight: 'medium',
                                children: i({ id: 'entity-names.source' }, { source: null == (a = l.major) ? void 0 : a.prettyName }),
                            }),
                    ],
                });
            });
            var ny = a(37076),
                ng = a.n(ny);
            let nb = (e) => {
                // for PulseSync: BEGIN render timed word opacity for synchronized lyrics
                let { className: t, text: a, words, progressPosition, isActive } = e;
                const className = (0, ek.$)(ng().root, t);
                if (!isActive || !Array.isArray(words) || !words.length) return (0, C.jsx)('span', { className, children: a });
                return (0, C.jsx)('span', {
                    className,
                    children: words.map((word, index) => {
                        const { fromSec, toSec, text } = word;
                        const end = typeof toSec === 'number' && toSec > fromSec ? toSec : fromSec;
                        const progress = progressPosition < fromSec ? 0 : progressPosition >= end ? 1 : (progressPosition - fromSec) / (end - fromSec);
                        return (0, C.jsx)(
                            'span',
                            {
                                className: 'PulseSyncWordLyrics_word',
                                style: { opacity: 0.35 + 0.65 * Math.max(0, Math.min(1, progress)) },
                                children: text,
                            },
                            `${fromSec}:${toSec}:${index}`,
                        );
                    }),
                });
                // for PulseSync: END render timed word opacity for synchronized lyrics
            };
            var nA = a(68164),
                nf = a.n(nA);
            let nT = (0, h.PA)((e) => {
                var t, a;
                let { state: i, progressPosition: l, shouldShowScrolledLyrics: s, setProgressPosition: n } = e,
                    r = (0, aI.e)(),
                    o = (0, n_.Mn)(),
                    {
                        fullscreenPlayer: { syncLyrics: c },
                    } = (0, N.g)(),
                    d = (0, b.useCallback)(
                        (e) => (t) => {
                            s &&
                                (t.stopPropagation(),
                                n(e + 0.01),
                                null == r ||
                                    r.setProgress(e + 0.01).catch(() => {
                                        n(l);
                                    }));
                        },
                        [l, n, s, r],
                    ),
                    u = c.getActiveLineIndex(l);
                // for PulseSync: BEGIN read and subscribe to the word-sync lyrics preference
                const pulseSyncWordSyncEnabled = usePulseSyncLyricsPreference('modSettings.lrclib.useWordSync');
                // for PulseSync: END read and subscribe to the word-sync lyrics preference
                return (
                    ((e) => {
                        let t = (0, b.useRef)(0),
                            {
                                fullscreenPlayer: { syncLyrics: a },
                                sonataState: { contextId: i, contextType: l },
                            } = (0, N.g)();
                        (0, b.useEffect)(() => {
                            !a.hasLyricsViewed &&
                                null !== e &&
                                'visible' === document.visibilityState &&
                                (t.current++, t.current >= 2 && a.sendViews({ contextId: i, contextType: l }));
                        }, [e, i, l, a]);
                    })(u),
                    (0, b.useEffect)(() => {
                        if (!s) {
                            // for PulseSync: BEGIN update the synchronized lyrics scroll state
                            o.update();
                            // for PulseSync: END update the synchronized lyrics scroll state
                            if (((i === np.INTRO || i === np.PREPARE) && o.slideTo(0), i === np.OUTRO)) {
                                var e;
                                o.slideTo(Number(null == (e = c.lines) ? void 0 : e.length));
                            }
                            null !== u && o.slideTo(u + 1);
                        }
                    }, [u, s, i, o, null == (t = c.lines) ? void 0 : t.length]),
                    null == (a = c.lines)
                        ? void 0
                        : a.map((e, t) => {
                              var a;
                              return (0, C.jsx)(
                                  n_.qr,
                                  {
                                      onClickCapture: d(e.fromSec),
                                      className: (0, ek.$)(nf().line, {
                                          [nf().line_last]: t === Number(null == (a = c.lines) ? void 0 : a.length) - 1 && !s,
                                          [nf().line_active]: t === u && !s,
                                      }),
                                      'data-test-id': Y.e8.player.SYNC_LYRICS_LINE,
                                      // for PulseSync: BEGIN pass word timing and active-line state to lyric rendering
                                      children: (0, C.jsx)(nb, {
                                          text: e.text,
                                          words: e.words,
                                          progressPosition: l,
                                          isActive: pulseSyncWordSyncEnabled && t === u && !s,
                                      }),
                                      // for PulseSync: END pass word timing and active-line state to lyric rendering
                                  },
                                  e.key,
                              );
                          })
                );
            });
            nT.displayName = 'SwiperSlide';
            // for PulseSync: BEGIN include cached fallback results in synchronized lyrics availability
            const hasPulseSyncLyrics = (track, syncLyrics) =>
                !!(
                    track?.isSyncLyricsAvailable ||
                    track?.isSyncLyricsAvailableWithOfflineFeature ||
                    track?.hasSyncLyrics ||
                    (track?.id && syncLyrics.hasLyricsForTrack(track.id))
                );
            // for PulseSync: END include cached fallback results in synchronized lyrics availability
            // for PulseSync: BEGIN synchronize lyrics while either fullscreen layout is open
            const PulseSyncFullscreenLyrics = (0, h.PA)(() => {
                // for PulseSync: BEGIN access the player runtime for next-track lyrics prefetch
                const sonataRuntimeState = (0, aI.e)();
                // for PulseSync: END access the player runtime for next-track lyrics prefetch
                // for PulseSync: BEGIN access synchronized lyrics auto-hide and restore actions
                const { sonataState, fullscreenPlayer } = (0, N.g)(),
                    { syncLyrics } = fullscreenPlayer,
                    track = sonataState.entityMeta,
                    trackId = track?.id,
                    lrclibEnabled = usePulseSyncLyricsPreference('modSettings.lrclib.useText'),
                    available = hasPulseSyncLyrics(track, syncLyrics),
                    eligible = !!trackId && !track.isNonMusic && (available || lrclibEnabled || track.trackSource === 'UGC'),
                    isActive = (0, b.useCallback)(
                        () => !!trackId && fullscreenPlayer.isOpened && String(sonataState.entityMeta?.id) === String(trackId),
                        [trackId, fullscreenPlayer, sonataState],
                    );
                // for PulseSync: END access synchronized lyrics auto-hide and restore actions
                // for PulseSync: BEGIN load, prefetch and auto-hide synchronized lyrics per track
                (0, b.useEffect)(() => {
                    if (!eligible || !isActive()) return;
                    if (String(syncLyrics.currentTrackId) === String(trackId) && (syncLyrics.isLoading || (syncLyrics.isResolved && syncLyrics.lines?.length)))
                        return;
                    void syncLyrics.getData(trackId);
                }, [trackId, eligible, available, lrclibEnabled, isActive, syncLyrics]);
                (0, b.useEffect)(() => {
                    if (lrclibEnabled && sonataRuntimeState && isActive()) void syncLyrics.prefetchNextTrack(sonataRuntimeState);
                }, [isActive, lrclibEnabled, sonataRuntimeState, syncLyrics]);
                // for PulseSync: BEGIN restore synchronized lyrics when a new track has valid lyrics
                (0, b.useEffect)(() => {
                    if (!isActive() || String(syncLyrics.currentTrackId) !== String(trackId) || syncLyrics.isLoadingForTrack(trackId)) return;
                    if (syncLyrics.isRejected || syncLyrics.hasInvalidLyrics) fullscreenPlayer.autoHideSyncLyrics(trackId);
                    else if (fullscreenPlayer.shouldRestoreSyncLyrics && syncLyrics.isResolved && syncLyrics.lines?.length)
                        fullscreenPlayer.restoreSyncLyricsForTrack(trackId);
                }, [
                    trackId,
                    isActive,
                    fullscreenPlayer,
                    syncLyrics,
                    syncLyrics.currentTrackId,
                    syncLyrics.isLoading,
                    syncLyrics.isRejected,
                    syncLyrics.hasInvalidLyrics,
                    syncLyrics.isResolved,
                    syncLyrics.lines?.length,
                ]);
                // for PulseSync: END restore synchronized lyrics when a new track has valid lyrics
                // for PulseSync: END load, prefetch and auto-hide synchronized lyrics per track
                return null;
            });
            // for PulseSync: END synchronize lyrics while either fullscreen layout is open
            let nN = { forceToAxis: !0 },
                nj = (0, h.PA)(() => {
                    let {
                            fullscreenPlayer: { syncLyrics: e },
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        { progressPosition: a, setProgressPosition: i } = (() => {
                            var e;
                            let t = (0, aI.e)(),
                                [a, i] = (0, b.useState)(null != (e = null == t ? void 0 : t.state.playerState.progress.value.position) ? e : 0),
                                l = (0, b.useCallback)((e) => {
                                    i(e);
                                }, []);
                            return (
                                (0, b.useEffect)(() => {
                                    let e =
                                        null == t
                                            ? void 0
                                            : t.state.playerState.progress.onChange(() => {
                                                  i(t.state.playerState.progress.value.position);
                                              });
                                    return () => {
                                        null == e || e();
                                    };
                                }, [t]),
                                { progressPosition: a, setProgressPosition: l }
                            );
                        })(),
                        { state: l } = ((e) => {
                            let { position: t } = e,
                                {
                                    fullscreenPlayer: { syncLyrics: a },
                                } = (0, N.g)();
                            return {
                                state: (0, b.useMemo)(() => {
                                    let { startSec: e, endSec: i } = a;
                                    return e && e >= 3 && e - t > 0 && e - t <= 3 ? np.PREPARE : e && e > t ? np.INTRO : i && t > i ? np.OUTRO : np.PLAYING;
                                }, [t, a]),
                            };
                        })({ position: a }),
                        { scrollerClassName: s, footerClassName: n, counterClassName: r } = (0, b.useContext)(ns),
                        { state: o, handleDebouncedToggle: c, reset: d } = (0, sc.F)({ delay: 3e3, throttleTimeout: 300 }),
                        { state: u, handleDebouncedToggle: _, reset: m } = (0, sc.F)({ delay: 3e3, throttleTimeout: 300 }),
                        p = (0, b.useCallback)(() => {
                            u || c();
                        }, [c, u]),
                        v = (0, b.useCallback)(() => {
                            (o && d(), _());
                        }, [_, d, o]),
                        x = (0, b.useCallback)(
                            (e) => {
                                switch (e.code) {
                                    case nm.Y.KEY_L:
                                    case nm.Y.KEY_J:
                                    case nm.Y.ARROW_LEFT:
                                    case nm.Y.ARROW_RIGHT:
                                        c();
                                }
                            },
                            [c],
                        ),
                        h = (0, b.useMemo)(() => (l === np.PREPARE ? Math.ceil(Number(e.startSec) - a) : null), [a, l, e.startSec]),
                        y = (0, b.useMemo)(
                            () => (l === np.PREPARE ? (0, C.jsx)(nb, { className: nf().counterLine, text: h }) : l === np.INTRO ? (0, C.jsx)(nd, {}) : null),
                            [h, l],
                        );
                    return (
                        ((e) => {
                            let { onSetProgressEventChange: t } = e,
                                a = (0, aI.e)();
                            (0, b.useEffect)(() => {
                                let e =
                                    null == a
                                        ? void 0
                                        : a.state.playerState.event.onChange((e) => {
                                              e === nv.Iu.SET_PROGRESS && t();
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [t, a]);
                        })({ onSetProgressEventChange: m }),
                        (0, b.useEffect)(
                            () => (
                                window.addEventListener('keydown', x),
                                () => {
                                    window.removeEventListener('keydown', x);
                                }
                            ),
                            [x],
                        ),
                        (0, b.useEffect)(
                            () => (
                                window.addEventListener('mousemove', p),
                                () => {
                                    window.removeEventListener('mousemove', p);
                                }
                            ),
                            [p],
                        ),
                        (0, C.jsxs)(n_.RC, {
                            className: (0, ek.$)(
                                nf().root,
                                { [nf()['root_'.concat(l)]]: !u, [nf().root_withVisibleUpperLyrics]: o, [nf().root_withVisibleScrolledLyrics]: u },
                                s,
                            ),
                            modules: [nu.FJ, nu.U1],
                            slidesPerView: 'auto',
                            spaceBetween: 32,
                            direction: 'vertical',
                            mousewheel: nN,
                            freeMode: !0,
                            onScroll: v,
                            onTouchMove: t ? v : void 0,
                            allowTouchMove: t,
                            children: [
                                (0, C.jsx)(n_.qr, { className: (0, ek.$)(nf().counter, r), children: y }),
                                (0, C.jsx)(nT, { setProgressPosition: i, shouldShowScrolledLyrics: u, state: l, progressPosition: a }),
                                (0, C.jsx)(n_.qr, { className: n, children: (0, C.jsx)(nh, {}) }),
                            ],
                        })
                    );
                }),
                nL = (0, h.PA)((e) => {
                    let { className: t, counterClassName: a, footerClassName: i, scrollerClassName: l, contentClassName: s, loaderClassName: n } = e,
                        r = (0, b.useRef)(null),
                        {
                            sonataState: { entityMeta: o },
                            // for PulseSync: BEGIN access the synchronized lyrics model
                            fullscreenPlayer: { syncLyrics: c },
                            // for PulseSync: END access the synchronized lyrics model
                        } = (0, N.g)(),
                        // for PulseSync: BEGIN render only synchronized lyrics resolved for the current track
                        trackId = o?.id,
                        isCurrentTrack = !!trackId && String(c.currentTrackId) === String(trackId),
                        hasDisplayedLyrics = isCurrentTrack && c.isResolved && !!c.lines?.length,
                        m = (0, b.useMemo)(
                            () => {
                                if (hasDisplayedLyrics) return (0, C.jsx)(nj, {}, String(trackId));
                                if (isCurrentTrack && !c.isLoadingForTrack(trackId) && (c.isRejected || c.hasInvalidLyrics)) return null;
                                return (0, C.jsx)(nd, { className: n });
                            },
                            [trackId, isCurrentTrack, hasDisplayedLyrics, c.isLoading, c.isRejected, c.hasInvalidLyrics, n, c],
                        ),
                        // for PulseSync: END render only synchronized lyrics resolved for the current track
                        p = (0, b.useMemo)(() => ({ counterClassName: a, scrollerClassName: l, footerClassName: i }), [a, i, l]);
                    return (0, C.jsx)(ns.Provider, {
                        value: p,
                        children: (0, C.jsx)('div', {
                            ref: r,
                            className: (0, ek.$)(nr().root, t),
                            children: (0, C.jsx)('div', { className: (0, ek.$)(nr().content, s), 'data-test-id': Y.e8.player.SYNC_LYRICS_CONTENT, children: m }),
                        }),
                    });
                });
            var nS = a(17743),
                nk = a(64014),
                nI = a(64546),
                nE = a(10889),
                nM = a(66022),
                nP = a.n(nM);
            let nw = (0, h.PA)((e) => {
                    let {
                            className: t,
                            variant: a = 'text',
                            iconSize: i,
                            iconClassName: l,
                            withRipple: s = !1,
                            size: n = 's',
                            forwardRef: r,
                            children: o,
                            color: c,
                            disabled: d = !1,
                        } = e,
                        { formatMessage: u } = (0, K.A)(),
                        {
                            fullscreenPlayer: { isPlayQueueMode: _, hidePlayQueue: m, showPlayQueue: p },
                        } = (0, N.g)(),
                        v = (0, b.useCallback)(() => (_ ? m() : p()), [m, _, p]),
                        { scaleAnimation: x, unscaleAnimation: h, handleAnimationEnd: y, handleClick: g } = (0, nE.C)({ shouldStartFromUnscale: _, onClick: v });
                    return (0, C.jsx)(q.t, {
                        className: (0, ek.$)(nP().root, { [nP().animation_scaled]: x, [nP().animation_unscaled]: h }, t),
                        color: c,
                        onAnimationEnd: y,
                        withRipple: s,
                        variant: a,
                        size: n,
                        radius: 'xxxl',
                        'aria-label': u({ id: 'play-queue.title' }),
                        'aria-pressed': _,
                        onClick: g,
                        icon: (0, C.jsx)(Q.t, { size: i, className: (0, ek.$)(nP().icon, l, { [nP().icon_active]: _ }), variant: 'playQueue' }),
                        ref: r,
                        disabled: d,
                        'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_QUEUE_BUTTON,
                        children: o,
                    });
                }),
                nO = (0, b.forwardRef)((e, t) => (0, C.jsx)(nw, { forwardRef: t, ...e }));
            var nR = a(6252),
                nB = a.n(nR);
            let nD = (0, h.PA)((e) => {
                    let {
                            className: t,
                            variant: a = 'text',
                            iconSize: i,
                            iconClassName: l,
                            withRipple: s = !1,
                            size: n = 's',
                            forwardRef: r,
                            children: o,
                            color: c,
                            disabled: d = !1,
                        } = e,
                        { formatMessage: u } = (0, K.A)(),
                        {
                            fullscreenPlayer: { isSyncLyricsMode: _, hideSyncLyrics: m, showSyncLyrics: p },
                        } = (0, N.g)(),
                        v = (0, b.useCallback)(() => (_ ? m() : p()), [m, _, p]),
                        { scaleAnimation: x, unscaleAnimation: h, handleAnimationEnd: y, handleClick: g } = (0, nE.C)({ shouldStartFromUnscale: _, onClick: v }),
                        A = ''.concat(u({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(u({ id: 'warning-messages.can-break-accessibility' }));
                    return (0, C.jsx)(q.t, {
                        className: (0, ek.$)(nB().root, { [nB().animation_scaled]: x, [nB().animation_unscaled]: h }, t),
                        color: c,
                        onAnimationEnd: y,
                        withRipple: s,
                        variant: a,
                        size: n,
                        radius: 'xxxl',
                        'aria-label': A,
                        'aria-pressed': _,
                        onClick: g,
                        icon: (0, C.jsx)(Q.t, { size: i, className: (0, ek.$)(nB().icon, l, { [nB().icon_active]: _ }), variant: 'syncLyrics' }),
                        ref: r,
                        disabled: d,
                        'data-test-id': Y.e8.player.PLAYERBAR_DESKTOP_SYNC_LYRICS_BUTTON,
                        children: o,
                    });
                }),
                nF = (0, b.forwardRef)((e, t) => (0, C.jsx)(nD, { forwardRef: t, ...e }));
            var nU = a(18888),
                nV = a.n(nU);
            let nH = (0, h.PA)(() => {
                var e;
                let [t, a] = (0, b.useState)(!1),
                    // for PulseSync: BEGIN access the synchronized lyrics model for the desktop button
                    {
                        sonataState: i,
                        user: l,
                        fullscreenPlayer: { syncLyrics },
                    } = (0, N.g)(),
                    // for PulseSync: END access the synchronized lyrics model for the desktop button
                    { entityMeta: s } = i,
                    { handleDebouncedToggle: n } = (0, sc.F)({ delay: 1500, throttleTimeout: 300 }),
                    r = i.canSpeed && ((null == s ? void 0 : s.supportsSpeedControl) || (null == s || null == (e = s.mainAlbum) ? void 0 : e.isNonMusic)),
                    o = (0, eJ.K)(s),
                    c = (0, b.useCallback)((e) => {
                        e.stopPropagation();
                    }, []),
                    d = (0, tC.L)(() => {
                        if ((null == s || !s.isRemoved) && (null == s ? void 0 : s.isAvailable))
                            return (0, C.jsx)(eX._, {
                                track: s,
                                open: t,
                                onOpenChange: a,
                                placement: 'left',
                                icon: (0, C.jsx)(Q.t, { variant: 'more', size: 'm' }),
                                className: (0, ek.$)(nV().menuButton, { [nV().menuButton_active]: t }),
                                wrapperClassName: nV().menuWrapper,
                                onClick: c,
                                size: 'l',
                                'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_CONTEXT_MENU_BUTTON,
                            });
                    }),
                    // for PulseSync: BEGIN refresh synchronized lyrics availability when model state changes
                    syncLyricsAvailable = hasPulseSyncLyrics(s, syncLyrics),
                    u = (0, b.useMemo)(() => {
                        if (syncLyricsAvailable)
                            return (0, C.jsx)(nF, {
                                className: nV().syncLyricsButton,
                                iconSize: 'm',
                                size: 'l',
                                variant: 'default',
                                color: 'secondary',
                                disabled: !l.isAuthorized,
                            });
                    }, [syncLyricsAvailable, l.isAuthorized]);
                // for PulseSync: END refresh synchronized lyrics availability when model state changes
                return (
                    (0, b.useEffect)(
                        () => (
                            window.addEventListener('mousemove', n),
                            () => {
                                window.removeEventListener('mousemove', n);
                            }
                        ),
                        [n],
                    ),
                    (0, C.jsxs)('div', {
                        className: (0, ek.$)(nV().root, { [nV().root_visible]: t }),
                        children: [
                            (0, C.jsx)(nO, {
                                className: nV().playQueueButton,
                                iconSize: 'm',
                                size: 'l',
                                variant: 'default',
                                color: 'secondary',
                                disabled: !l.isAuthorized,
                            }),
                            (0, C.jsx)(nS.$, { className: nV().sonataControls, isMobile: !1, entityMeta: s, isFullscreen: !0 }),
                            d,
                            u,
                            (0, C.jsxs)('div', {
                                className: nV().bottomRightButtonsWrapper,
                                children: [
                                    r && (0, C.jsx)(nk.i, { className: nV().speedButton, size: 'l', iconSize: 'm', isIconCentered: !0 }),
                                    (0, C.jsx)(nI.WithOffline, {
                                        fallback: (0, C.jsx)(e6.c, {
                                            className: nV().likeButton,
                                            isLiked: null == s ? void 0 : s.isLiked,
                                            onClick: o,
                                            iconSize: 'm',
                                            size: 'l',
                                            variant: 'default',
                                            color: 'secondary',
                                            disabled: !l.isAuthorized,
                                        }),
                                    }),
                                ],
                            }),
                        ],
                    })
                );
            });
            var nz = a(15757),
                nW = a(81877),
                nK = a(32468),
                nY = a.n(nK);
            let nq = (e) => {
                let { className: t, children: a, coverUri: i } = e;
                return (0, C.jsxs)(nz.t, {
                    radius: 'm',
                    className: (0, ek.$)(nY().root, t),
                    'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_POSTER_CONTENT,
                    children: [(0, C.jsx)(nW.B, { className: nY().cover, src: i, size: 400, fit: 'cover', withAvatarReplace: !0 }), a],
                });
            };
            var nQ = a(18340),
                n$ = a.n(nQ);
            let nG = {
                    enter: n$().additionalContent_enter,
                    enterActive: n$().additionalContent_enter_active,
                    exit: n$().additionalContent_exit,
                    exitActive: n$().additionalContent_exit_active,
                    appear: n$().additionalContent_enter,
                    appearActive: n$().additionalContent_enter_active,
                },
                nZ = (e) => {
                    let { isModeActive: t, shouldDisableInsetTransition: a, children: i } = e,
                        l = (0, b.useRef)(null);
                    return (0, C.jsx)(aq.A, {
                        in: t,
                        nodeRef: l,
                        timeout: 800,
                        unmountOnExit: !0,
                        appear: !0,
                        classNames: nG,
                        children: (0, C.jsx)('div', {
                            ref: l,
                            className: (0, ek.$)(n$().additionalContent, { [n$().additionalContent_withDisabledInsetTransition]: a }),
                            children: i,
                        }),
                    });
                },
                nX = (0, h.PA)(() => {
                    var e;
                    let { state: t, handleDebouncedToggle: a } = (0, sc.F)({ delay: 150, throttleTimeout: 100 }),
                        {
                            sonataState: { entityMeta: i },
                            fullscreenPlayer: l,
                        } = (0, N.g)(),
                        { state: s, toggleTrue: n } = (0, eg.e)(!1),
                        r = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (e = i.mainAlbum) ? void 0 : e.isPodcast),
                        o = null == i ? void 0 : i.isTrackAudiobook,
                        c = {
                            [sp.u.PLAY_QUEUE]: { component: (0, C.jsx)(nl, {}), isActive: l.isPlayQueueMode },
                            [sp.u.SYNC_LYRICS]: {
                                component: (0, C.jsx)(nL, {
                                    className: n$().syncLyrics,
                                    loaderClassName: n$().syncLyricsLoader,
                                    contentClassName: n$().syncLyricsContent,
                                    scrollerClassName: n$().syncLyricsScroller,
                                    counterClassName: n$().syncLyricsCounter,
                                    footerClassName: n$().syncLyricsFooter,
                                }),
                                isActive: l.isSyncLyricsMode,
                            },
                        },
                        d = (0, b.useMemo)(
                            () =>
                                i
                                    ? o
                                        ? (0, C.jsx)(su.Z, {
                                              hasLineClamp: !1,
                                              className: (0, ek.$)(n$().meta, { [n$().meta_isSplitMode]: l.isSplitMode }),
                                              titleContainerClassName: n$().title,
                                              track: i,
                                              withSecondaryColor: !0,
                                              captionSize: 'l',
                                              explicitSize: 'xs',
                                              withAuthor: !0,
                                              textClassName: (0, ek.$)(n$().nonMusicAuthors, n$().ellipsis),
                                              withContextMenuArtists: !0,
                                          })
                                        : r
                                          ? (0, C.jsx)(s_.w, {
                                                className: (0, ek.$)(n$().meta, { [n$().meta_isSplitMode]: l.isSplitMode }),
                                                titleContainerClassName: n$().title,
                                                track: i,
                                                withSecondaryColor: !0,
                                                withDate: !1,
                                                captionSize: 'l',
                                                explicitSize: 'xs',
                                                withPodcastName: !0,
                                                textClassName: n$().nonMusicAuthors,
                                            })
                                          : (0, C.jsx)(sm.j, {
                                                hasLineClamp: !1,
                                                className: (0, ek.$)(n$().meta, { [n$().meta_isSplitMode]: l.isSplitMode }),
                                                titleContainerClassName: n$().title,
                                                track: i,
                                                withSecondaryColor: !0,
                                                withAlbumLink: !1,
                                                captionSize: 'l',
                                                explicitSize: 'xs',
                                                withAllArtistsTitle: !0,
                                                artistsClassName: n$().artists,
                                                textClassName: n$().ellipsis,
                                                withContextMenuArtists: !0,
                                            })
                                    : null,
                            [i, null == i ? void 0 : i.id, r, o, l.isSplitMode],
                        );
                    return (
                        (0, b.useEffect)(
                            () => (
                                window.addEventListener('resize', a),
                                () => {
                                    window.removeEventListener('resize', a);
                                }
                            ),
                            [a],
                        ),
                        (0, b.useEffect)(() => {
                            l.isSplitMode && n();
                        }, [l.isSplitMode, l.mode, n]),
                        (0, C.jsxs)('div', {
                            className: n$().root,
                            children: [
                                (0, C.jsxs)('div', {
                                    className: (0, ek.$)(n$().fullscreenContent, {
                                        [n$().fullscreenContent_withDisabledInsetTransition]: t,
                                        [n$().fullscreenContent_enter]: l.isSplitMode,
                                        [n$().fullscreenContent_leave]: !l.isSplitMode && s,
                                    }),
                                    'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_FULLSCREEN_CONTENT,
                                    children: [
                                        // for PulseSync: BEGIN show room or remote-device text in the existing fullscreen status position
                                        (0, C.jsx)(pulseSyncControlStatus.S, { fullscreen: true }),
                                        // for PulseSync: END show room or remote-device text in the existing fullscreen status position
                                        (0, C.jsx)(nq, {
                                            className: (0, ek.$)(n$().poster, n$().important),
                                            coverUri: null == i ? void 0 : i.coverUri,
                                            children: (0, C.jsx)(nH, {}),
                                        }),
                                        (0, C.jsxs)('div', {
                                            className: n$().info,
                                            children: [
                                                d,
                                                (0, C.jsx)(sd.v, {
                                                    className: n$().sliderContainer,
                                                    sliderClassName: n$().slider,
                                                    disabled: !i,
                                                    isMobile: !1,
                                                    isFullscreen: l.isSplitMode,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                                Object.entries(c).map((e) => {
                                    let [a, { component: i, isActive: l }] = e;
                                    return (0, C.jsx)(nZ, { isModeActive: l, shouldDisableInsetTransition: t, children: i }, a);
                                }),
                            ],
                        })
                    );
                }),
                nJ = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            currentTrackInfo: { modal: t },
                            modals: { ugcTrackEditModal: a },
                            sonataState: { entityMeta: i },
                            fullscreenPlayer: l,
                            fullscreenVideoPlayer: s,
                            advert: n,
                        } = (0, N.g)(),
                        r = (0, l8.K)(i);
                    (sn(),
                        (0, b.useEffect)(() => {
                            n.isAdvertShown && l.close();
                        }, [n.isAdvertShown, l]));
                    let o = !t.isOpened && !s.modal.isOpened && !a.modal.isOpened;
                    return (0, C.jsxs)(f.a, {
                        className: (0, ek.$)(so().root, so().important),
                        open: l.isOpened,
                        onOpenChange: o ? l.onOpenChange : void 0,
                        onClose: l.close,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        style: r,
                        contentClassName: so().modalContent,
                        closeOnOutsidePress: !1,
                        'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_MODAL,
                        children: [
                            (0, C.jsx)('header', {
                                className: so().header,
                                children: (0, C.jsx)(q.t, {
                                    className: so().closeButton,
                                    radius: 'round',
                                    color: 'secondary',
                                    size: 'm',
                                    icon: (0, C.jsx)(Q.t, { variant: 'arrowDown', size: 'xs' }),
                                    onClick: l.close,
                                    'aria-label': e({ id: 'interface-actions.close' }),
                                    'data-test-id': Y.e8.player.FULLSCREEN_PLAYER_CLOSE_BUTTON,
                                }),
                            }),
                            (0, C.jsx)(nX, {}),
                            (0, C.jsx)(l6.Notification, {
                                className: so().notification,
                                enableMultiContainer: !0,
                                containerId: es.u.FULLSCREEN_INFO,
                                position: 'bottom-center',
                            }),
                            (0, C.jsx)(l6.Notification, {
                                className: so().notification,
                                enableMultiContainer: !0,
                                containerId: es.u.FULLSCREEN_ERROR,
                                position: 'bottom-center',
                            }),
                        ],
                    });
                });
            var n0 = a(63983),
                n1 = a.n(n0),
                n2 = a(78522),
                n4 = a(27397),
                n3 = a(36361),
                n6 = a(14315),
                n8 = a(68039),
                n5 = a(58292);
            let n7 = (0, h.PA)((e) => {
                var t;
                let { className: i, onSyncLyricsButtonClick: l } = e,
                    {
                        sonataState: s,
                        settings: { isLandscape: n },
                        // for PulseSync: BEGIN access the synchronized lyrics model in fullscreen player controls
                        fullscreenPlayer: { isSyncLyricsMode: r, syncLyrics },
                        // for PulseSync: END access the synchronized lyrics model in fullscreen player controls
                        user: { hasPlus: o },
                    } = (0, N.g)(),
                    { formatMessage: c } = (0, K.A)(),
                    [d, u] = (0, b.useState)(!1),
                    _ = (0, n4.A)(),
                    m = (0, n3.e)(),
                    { entityMeta: p } = s,
                    v = null === p,
                    x = null == p || null == (t = p.mainAlbum) ? void 0 : t.isNonMusic,
                    h = (null == p ? void 0 : p.isNonMusic) || x,
                    y = s.canSpeed && ((null == p ? void 0 : p.supportsSpeedControl) || x),
                    g = (0, A.c)(() => {
                        m(s);
                    }),
                    f = (0, A.c)(() => {
                        _(s);
                    }),
                    // for PulseSync: BEGIN refresh the fullscreen lyrics button when fallback results change
                    // for PulseSync: BEGIN check fallback lyrics availability for the fullscreen lyrics button
                    syncLyricsAvailable = hasPulseSyncLyrics(p, syncLyrics),
                    // for PulseSync: END check fallback lyrics availability for the fullscreen lyrics button
                    T = (0, b.useMemo)(() => {
                        if (h) return;
                        let t = ''.concat(c({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(c({ id: 'warning-messages.can-break-accessibility' }));
                        return (0, C.jsx)(q.t, {
                            className: (0, ek.$)(n1().syncLyricsButton, { [n1().syncLyricsButton_active]: r }),
                            radius: 'round',
                            size: 'xxxs',
                            variant: 'text',
                            // for PulseSync: BEGIN enable the synchronized lyrics button for fallback results
                            disabled: !syncLyricsAvailable || n,
                            // for PulseSync: END enable the synchronized lyrics button for fallback results
                            withRipple: !1,
                            withHover: !1,
                            'aria-label': t,
                            icon: (0, C.jsx)(Q.t, { variant: 'syncLyrics', size: 'xs' }),
                            onClick: l,
                        });
                    }, [c, h, r, l, n, syncLyricsAvailable]);
                // for PulseSync: END refresh the fullscreen lyrics button when fallback results change
                return (0, C.jsx)('div', {
                    className: (0, ek.$)(n1().footer, i),
                    children: (0, C.jsxs)('div', {
                        className: n1().footerContainer,
                        children: [
                            (v || s.canChangeRepeatMode) && (0, C.jsx)(n6.s, { ...(0, n2.C)(s, v), onClick: f, variant: 'text' }),
                            y && (0, C.jsx)(nk.i, { size: 'xxxs', iconSize: 'l' }),
                            (0, C.jsx)(n5.p$, { open: d, onOpenChange: u, icon: (0, C.jsx)(Q.t, { variant: 'settings', size: 'xs' }), size: 'xxxs', disabled: !o }),
                            T,
                            (v || s.canShuffle) && (0, C.jsx)(n8.u, { onClick: g, isDisabled: v, shuffle: s.shuffle, variant: 'text' }),
                        ],
                    }),
                });
            });
            var n9 = a(34816),
                re = a.n(n9);
            let rt = {
                    enter: re().coverWrapper_enter,
                    enterActive: re().coverWrapper_enter_active,
                    exit: re().coverWrapper_exit,
                    exitActive: re().coverWrapper_exit_active,
                },
                ra = (0, h.PA)((e) => {
                    var t;
                    let { className: a } = e,
                        i = (0, b.useRef)(null),
                        [l, s] = (0, b.useState)(!1),
                        { state: n, handleDebouncedToggle: r, reset: o } = (0, sc.F)({ delay: 7e3, throttleTimeout: 0 }),
                        {
                            fullscreenPlayer: { isSplitMode: c, isSyncLyricsMode: d, showSyncLyrics: u, hideSyncLyrics: _, isPlayQueueMode: m, syncLyrics: p },
                            sonataState: { entityMeta: v },
                            settings: { isLandscape: x },
                        } = (0, N.g)(),
                        h = (null == v ? void 0 : v.isTrackPodcast) || (null == v || null == (t = v.mainAlbum) ? void 0 : t.isPodcast),
                        y = null == v ? void 0 : v.isTrackAudiobook,
                        g = (n || !c || x) && !m,
                        A = (0, b.useCallback)(() => {
                            d && !x && (n ? o() : r());
                        }, [d, n, o, r, x]),
                        f = (0, b.useCallback)(() => {
                            d && !x && n && r();
                        }, [r, d, n, x]),
                        // for PulseSync: BEGIN toggle synchronized lyrics for fallback results on mobile
                        syncLyricsAvailable = hasPulseSyncLyrics(v, p),
                        T = (0, b.useCallback)(() => {
                            if (syncLyricsAvailable) return d ? _() : u();
                        }, [syncLyricsAvailable, _, d, u]),
                        // for PulseSync: END toggle synchronized lyrics for fallback results on mobile
                        j = (0, b.useMemo)(() => {
                            if (v)
                                return y
                                    ? (0, C.jsx)(su.Z, {
                                          textClassName: re().metaText,
                                          track: v,
                                          withSecondaryColor: !0,
                                          captionSize: 'l',
                                          explicitSize: 'xs',
                                          withAuthor: !0,
                                          withContextMenuArtists: !0,
                                      })
                                    : h
                                      ? (0, C.jsx)(s_.w, {
                                            textClassName: re().metaText,
                                            track: v,
                                            withSecondaryColor: !0,
                                            withDate: !1,
                                            captionSize: 'l',
                                            explicitSize: 'xs',
                                            withPodcastName: !0,
                                        })
                                      : (0, C.jsx)(sm.j, {
                                            textClassName: re().metaText,
                                            track: v,
                                            withSecondaryColor: !0,
                                            withAlbumLink: !1,
                                            captionSize: 'l',
                                            explicitSize: 'xs',
                                            withAllArtistsTitle: !0,
                                            withContextMenuArtists: !0,
                                        });
                        }, [v, y, h]);
                    return (
                        (0, b.useEffect)(() => {
                            d && x && p.setInvisible();
                        }, [x, d, p]),
                        (0, b.useLayoutEffect)(() => {
                            d && !x && r();
                        }, [r, d, x]),
                        (0, C.jsxs)('div', {
                            onTouchEnd: f,
                            className: (0, ek.$)(re().root, a),
                            children: [
                                (0, C.jsx)('div', {
                                    className: re().content,
                                    children: (0, C.jsxs)('div', {
                                        className: re().wrapper,
                                        children: [
                                            (0, C.jsxs)('div', {
                                                className: (0, ek.$)(re().infoBlock, { [re().infoBlock_withExpandedSyncLyrics]: !n && d && !x }),
                                                children: [
                                                    (0, C.jsxs)('div', {
                                                        onClick: A,
                                                        className: (0, ek.$)(re().contentContainer, { [re().contentContainer_withSplitMode]: c }),
                                                        children: [
                                                            d &&
                                                                !x &&
                                                                (0, C.jsx)(nL, {
                                                                    className: re().syncLyrics,
                                                                    scrollerClassName: re().syncLyricsScroller,
                                                                    contentClassName: re().syncLyricsContent,
                                                                    loaderClassName: re().syncLyricsLoader,
                                                                    footerClassName: re().syncLyricsFooter,
                                                                    counterClassName: re().syncLyricsCounter,
                                                                }),
                                                            m && (0, C.jsx)(nl, {}),
                                                            (0, C.jsx)(aq.A, {
                                                                in: !c || (x && d),
                                                                nodeRef: i,
                                                                timeout: 200,
                                                                unmountOnExit: !0,
                                                                classNames: rt,
                                                                children: (0, C.jsx)(nz.t, {
                                                                    ref: i,
                                                                    radius: 'm',
                                                                    className: re().coverWrapper,
                                                                    children: (0, C.jsx)(nW.B, {
                                                                        className: re().cover,
                                                                        src: null == v ? void 0 : v.coverUri,
                                                                        size: 400,
                                                                        fit: 'cover',
                                                                        withAvatarReplace: !0,
                                                                    }),
                                                                }),
                                                            }),
                                                        ],
                                                    }),
                                                    !m &&
                                                        (0, C.jsxs)('div', {
                                                            className: re().trackInfo,
                                                            children: [
                                                                !n &&
                                                                    d &&
                                                                    !x &&
                                                                    (0, C.jsx)(nz.t, {
                                                                        className: re().trackInfoCoverContainer,
                                                                        radius: 'xs',
                                                                        children: (0, C.jsx)(nW.B, {
                                                                            className: re().trackInfoCover,
                                                                            src: null == v ? void 0 : v.coverUri,
                                                                            size: 200,
                                                                            fit: 'cover',
                                                                            withAvatarReplace: !0,
                                                                        }),
                                                                    }),
                                                                (0, C.jsxs)('div', {
                                                                    className: re().metaContainer,
                                                                    children: [
                                                                        j,
                                                                        !(null == v ? void 0 : v.isRemoved) &&
                                                                            (null == v ? void 0 : v.isAvailable) &&
                                                                            (0, C.jsx)(
                                                                                eX._,
                                                                                {
                                                                                    className: (0, ek.$)(re().contextMenu, { [re().contextMenu_visible]: l }),
                                                                                    track: v,
                                                                                    open: l,
                                                                                    onOpenChange: s,
                                                                                    placement: 'bottom',
                                                                                    isFullscreenMobile: !0,
                                                                                    size: 'xs',
                                                                                    icon: (0, C.jsx)(Q.t, { variant: 'more', size: 'xxs' }),
                                                                                    'data-test-id': Y.e8.player.MOBILE_FULLSCREEN_PLAYER_CONTEXT_MENU_BUTTON,
                                                                                },
                                                                                v.idWithContext,
                                                                            ),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                ],
                                            }),
                                            g && (0, C.jsx)(sd.v, { className: re().timeline, disabled: !v, isMobile: !0, isFullscreen: !0, showThumbVariant: 'always' }),
                                            g && (0, C.jsx)(nS.$, { className: re().buttonsBlock, isMobile: !0, entityMeta: v, isFullscreen: !0 }),
                                        ],
                                    }),
                                }),
                                g && (0, C.jsx)(n7, { onSyncLyricsButtonClick: T }),
                            ],
                        })
                    );
                });
            var ri = a(94398),
                rl = a(11114),
                rs = a.n(rl);
            let rn = (0, h.PA)((e) => {
                    let { children: t, className: a } = e,
                        { url: i, title: l, subTitle: s } = sW(),
                        { fullscreenPlayer: n } = (0, N.g)(),
                        r = (0, A.c)((e) => {
                            (e.stopPropagation(), n.isOpened && n.close());
                        }),
                        o = (0, b.useMemo)(() => {
                            let e = (0, C.jsx)(eA.t, {
                                variant: 'span',
                                size: 'm',
                                className: rs().title,
                                lineClamp: 1,
                                'data-test-id': Y.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                                children: l,
                            });
                            return i ? (0, C.jsx)(av.N, { href: i, target: '_self', onClick: r, className: rs().link, children: e }) : e;
                        }, [r, l, i]);
                    return (0, C.jsxs)('div', {
                        className: (0, ek.$)(rs().root, a),
                        'data-test-id': Y.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK,
                        children: [
                            (0, C.jsxs)('div', {
                                className: rs().textBlock,
                                children: [
                                    (0, C.jsx)(eA.t, {
                                        variant: 'span',
                                        size: 's',
                                        weight: 'normal',
                                        className: rs().subTitle,
                                        'data-test-id': Y.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK_SUBTITLE,
                                        children: s,
                                    }),
                                    o,
                                ],
                            }),
                            t,
                        ],
                    });
                }),
                rr = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            fullscreenPlayer: { showPlayQueue: t, isPlayQueueMode: a, hidePlayQueue: i, close: l },
                            user: s,
                        } = (0, N.g)(),
                        n = (0, b.useCallback)(() => (a ? i() : t()), [i, a, t]);
                    return (0, C.jsxs)('header', {
                        className: n1().header,
                        children: [
                            (0, C.jsx)(q.t, {
                                radius: 'round',
                                color: 'secondary',
                                size: 's',
                                variant: 'text',
                                icon: (0, C.jsx)(Q.t, { variant: 'arrowDown', size: 'xs' }),
                                onClick: l,
                                'aria-label': e({ id: 'interface-actions.close' }),
                                'data-test-id': Y.e8.player.MOBILE_FULLSCREEN_PLAYER_CLOSE_BUTTON,
                            }),
                            (0, C.jsx)(rn, {
                                className: n1().headerCenter,
                                children: (0, C.jsx)(ri.k, {
                                    title: e({ id: 'player-actions.cast' }),
                                    description: e({ id: 'future-feature.message' }),
                                    children: (0, C.jsx)(q.t, {
                                        className: n1().castButton,
                                        radius: 'round',
                                        size: 's',
                                        variant: 'text',
                                        disabled: !0,
                                        withRipple: !1,
                                        'aria-label': e({ id: 'player-actions.cast' }),
                                        icon: (0, C.jsx)(Q.t, { variant: 'cast', size: 'xs' }),
                                    }),
                                }),
                            }),
                            (0, C.jsx)(q.t, {
                                className: (0, ek.$)(n1().playQueueButton, { [n1().playQueueButton_active]: a }),
                                radius: 'round',
                                size: 's',
                                variant: 'text',
                                withRipple: !1,
                                withHover: !1,
                                'aria-label': e({ id: 'play-queue.title' }),
                                onClick: n,
                                icon: (0, C.jsx)(Q.t, { variant: 'playQueue', size: 'xs' }),
                                disabled: !s.isAuthorized,
                                'data-test-id': Y.e8.player.MOBILE_FULLSCREEN_PLAYER_QUEUE_BUTTON,
                            }),
                        ],
                    });
                }),
                ro = (0, h.PA)(() => {
                    let {
                            sonataState: { entityMeta: e },
                            fullscreenPlayer: t,
                            advert: a,
                            settings: { isMobile: i },
                        } = (0, N.g)(),
                        l = (0, l8.K)(e);
                    return (
                        sn(),
                        (0, b.useEffect)(() => {
                            a.isAdvertShown && t.close();
                        }, [a.isAdvertShown, t]),
                        (0, C.jsxs)(f.a, {
                            className: (0, ek.$)(n1().root, n1().important),
                            open: t.isOpened,
                            onClose: t.close,
                            onOpenChange: t.onOpenChange,
                            size: 'fullscreen',
                            placement: 'center',
                            showHeader: !1,
                            style: l,
                            contentClassName: n1().modalContent,
                            lockScroll: i,
                            'data-test-id': Y.e8.player.MOBILE_FULLSCREEN_PLAYER_MODAL,
                            children: [
                                (0, C.jsx)(rr, {}),
                                (0, C.jsx)(ra, {}),
                                (0, C.jsx)(l6.Notification, {
                                    className: n1().notification,
                                    enableMultiContainer: !0,
                                    containerId: es.u.FULLSCREEN_INFO,
                                    position: 'bottom-center',
                                }),
                                (0, C.jsx)(l6.Notification, {
                                    className: n1().notification,
                                    enableMultiContainer: !0,
                                    containerId: es.u.FULLSCREEN_ERROR,
                                    position: 'bottom-center',
                                }),
                            ],
                        })
                    );
                }),
                rc = (0, h.PA)(() => {
                    let {
                            settings: { isMobileLandscapeHeight: e, layout: t },
                            // for PulseSync: BEGIN observe the fullscreen lifecycle in both layouts
                            fullscreenPlayer: { isOpened },
                            // for PulseSync: END observe the fullscreen lifecycle in both layouts
                        } = (0, N.g)(),
                        a = t === l3.u.Mobile;
                    // for PulseSync: BEGIN keep lyrics discovery active independently of panel visibility
                    return (0, C.jsxs)(C.Fragment, {
                        children: [isOpened && (0, C.jsx)(PulseSyncFullscreenLyrics, {}), (!a && e) || a ? (0, C.jsx)(ro, {}) : (0, C.jsx)(nJ, {})],
                    });
                    // for PulseSync: END keep lyrics discovery active independently of panel visibility
                });
            var rd = a(56049),
                ru = a(91467),
                r_ = a(51318),
                rm = a(17071),
                rp = a(38860),
                rv = a(26208),
                rx = a(66197),
                rC = a(8888),
                rh = a.n(rC);
            let ry = (0, h.PA)((e) => {
                let { className: t } = e,
                    {
                        advert: a,
                        user: i,
                        paywall: { modal: l },
                    } = (0, N.g)(),
                    s = a.isAdvertDisabled(rv.f.VIDEO),
                    { notify: n, dismiss: r } = (0, en.l)(),
                    { formatMessage: o } = (0, K.A)(),
                    c = (0, rp.z)(),
                    d = (0, ru.r)(),
                    [u, _] = (0, b.useState)(!1),
                    m = (0, b.useRef)(null),
                    p = (0, b.useCallback)(
                        (e) => {
                            (e.stopPropagation(), e.preventDefault(), l.open(), _(!0), null == d || d.pauseVideoAdvert(), r());
                        },
                        [d, r, l],
                    );
                (0, b.useEffect)(() => {
                    u && !l.isOpened && (_(!1), null == d || d.resumeVideoAdvert());
                }, [d, u, l.isOpened]);
                let v = (0, b.useCallback)(() => {
                    n(
                        (0, C.jsx)(l7.$, {
                            className: rh().notify,
                            message: (0, C.jsx)(eA.t, {
                                className: rh().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                children: (0, C.jsx)(eq.A, { id: 'ads.notification' }),
                            }),
                            cover: (0, C.jsx)(Q.t, { className: rh().icon, variant: 'plusColor' }),
                            coverRadius: 'round',
                            withDefaultCloseButton: !1,
                            coverClassName: (0, ek.$)(rh().cover, rh().important),
                            closeButton: (0, C.jsx)(q.t, {
                                className: rh().notifyClose,
                                variant: 'text',
                                color: 'primary',
                                size: 'xxs',
                                onClick: p,
                                withRipple: !1,
                                ref: m,
                                'data-intersection-property-id': 'video-ad-button',
                                children: (0, C.jsx)(eq.A, { id: 'ads.disable-ads' }),
                            }),
                        }),
                        { containerId: es.u.AD_INFO },
                    );
                }, [p, n]);
                if (
                    ((0, b.useEffect)(() => {
                        if (!i.hasPlus && !s)
                            return (
                                null == c ||
                                    c.addShortcutsListener(rm.M.MAIN, r_.l.CLOSE, () => {
                                        a.isAdvertShown && a.isVideoAdvert && v();
                                    }),
                                () => {
                                    null == c || c.removeShortcutsListener(rm.M.MAIN, r_.l.CLOSE);
                                }
                            );
                    }, [v, c, a.isAdvertShown, a.isVideoAdvert, i.hasPlus, s]),
                    i.hasPlus || s)
                )
                    return;
                let x = a.isAdvertShown && a.isVideoAdvert;
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(f.a, {
                            className: (0, ek.$)(rh().root, { [rh().root_hidden]: !x }, t),
                            contentClassName: rh().content,
                            placement: 'center',
                            showHeader: !1,
                            closeOnOutsidePress: !1,
                            escapeKey: !1,
                            withOverlay: x,
                            open: !0,
                            lockScroll: x,
                            overlayColor: 'full',
                            disableGuards: !x,
                            disableFocusTrap: !x,
                            'data-test-id': Y.e8.ad.VIDEO_AD,
                            children: (0, C.jsxs)(C.Fragment, {
                                children: [
                                    (0, C.jsx)(q.t, {
                                        className: rh().close,
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                        onClick: v,
                                        'aria-label': o({ id: 'interface-actions.close-ad' }),
                                        withRipple: !1,
                                    }),
                                    (0, C.jsx)(rd.b, {
                                        data: a.data,
                                        mediaContent: (0, C.jsx)('div', {
                                            className: rh().videoBlock,
                                            id: rx.s.SLOT,
                                            children: (0, C.jsx)('video', { id: rx.s.VIDEO, className: rh().video }),
                                        }),
                                    }),
                                ],
                            }),
                        }),
                        (0, C.jsx)(l6.Notification, { enableMultiContainer: !0, containerId: es.u.AD_INFO, position: 'bottom-center' }),
                    ],
                });
            });
            ry.displayName = 'VideoAd';
            var rg = a(98427),
                rb = a(20585),
                rA = a(99698),
                rf = a(54020),
                rT = a(78126),
                rN = a(48827),
                rj = a(27984);
            let rL = (e) => {
                    let { variant: t, blockId: a, meta: i } = e,
                        l = ((e) => {
                            switch (e) {
                                case rj.H.ALBUM:
                                    return rg.b.ALBUM;
                                case rj.H.ARTIST:
                                    return rg.b.ARTIST;
                                case rj.H.PLAYLIST:
                                    return rg.b.PLAYLIST;
                                case rj.H.TRACK:
                                    return rg.b.TRACK;
                            }
                        })(t),
                        s = ((e) => {
                            switch (e) {
                                case rj.H.ALBUM:
                                    return ew.K.Album;
                                case rj.H.ARTIST:
                                    return ew.K.Artist;
                                case rj.H.PLAYLIST:
                                    return ew.K.Playlist;
                                case rj.H.TRACK:
                                default:
                                    return ew.K.Various;
                            }
                        })(t),
                        n = (null == i ? void 0 : i.uuid) || (null == i ? void 0 : i.id);
                    return (0, eB.f)({ pageId: l, blockId: a, contextId: n, contextType: s, pageEntityId: n });
                },
                rS = (e) => {
                    let { variant: t, id: a, from: i, uuid: l, utmLink: s } = e;
                    switch (t) {
                        case rj.H.ALBUM:
                            return { type: ew.K.Album, trailer: !0, meta: { id: Number(a) }, from: i, utmLink: s };
                        case rj.H.ARTIST:
                            return { type: ew.K.Artist, trailer: !0, meta: { id: String(a) }, from: i, utmLink: s };
                        case rj.H.PLAYLIST:
                            return { type: ew.K.Playlist, trailer: !0, meta: { id: String(a), uuid: l }, from: i, utmLink: s };
                        case rj.H.TRACK:
                            return { type: ew.K.Various, trailer: !0, meta: { id: String(a) }, from: i, utmLink: s };
                    }
                },
                rk = {
                    [rj.H.ALBUM]: y.DomainObjectType.Album,
                    [rj.H.ARTIST]: y.DomainObjectType.Artist,
                    [rj.H.PLAYLIST]: y.DomainObjectType.Playlist,
                    [rj.H.TRACK]: y.DomainObjectType.Track,
                };
            var rI = a(33884),
                rE = a.n(rI);
            let rM = (0, h.PA)(() => {
                    let { trailer: e } = (0, N.g)(),
                        { variant: t, id: a } = e,
                        i = (0, b.useCallback)(() => {
                            if (t && a)
                                switch (t) {
                                    case rj.H.ALBUM:
                                        e.getAlbumTrailer(Number(a));
                                        break;
                                    case rj.H.ARTIST:
                                        e.getArtistTrailer(a);
                                        break;
                                    case rj.H.PLAYLIST:
                                        e.getPlaylistTrailer(a);
                                        break;
                                    case rj.H.TRACK:
                                        e.getTrackTrailer(a);
                                }
                        }, [a, e, t]);
                    return (0, C.jsxs)('div', {
                        className: rE().root,
                        children: [
                            (0, C.jsxs)('div', {
                                className: rE().textContainer,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h2',
                                        className: rE().title,
                                        size: 'xs',
                                        weight: 'bold',
                                        children: (0, C.jsx)(eq.A, { id: 'error-messages.something-went-wrong' }),
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        className: rE().description,
                                        variant: 'span',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'normal',
                                        children: (0, C.jsx)(eq.A, { id: 'trailer.something-went-wrong-description' }),
                                    }),
                                ],
                            }),
                            (0, C.jsx)(q.t, {
                                onClick: i,
                                color: 'secondary',
                                size: 'default',
                                radius: 'xxxl',
                                children: (0, C.jsx)(eA.t, { type: 'controls', variant: 'span', size: 'm', children: (0, C.jsx)(eq.A, { id: 'page-error.reload' }) }),
                            }),
                        ],
                    });
                }),
                rP = () =>
                    (0, C.jsx)('div', {
                        className: rE().root,
                        children: (0, C.jsxs)('div', {
                            className: rE().textContainer,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    variant: 'h2',
                                    className: rE().title,
                                    size: 'xs',
                                    weight: 'bold',
                                    children: (0, C.jsx)(eq.A, { id: 'trailer.not-found-title' }),
                                }),
                                (0, C.jsx)(eA.t, {
                                    className: rE().description,
                                    variant: 'span',
                                    type: 'text',
                                    size: 'l',
                                    weight: 'normal',
                                    children: (0, C.jsx)(eq.A, { id: 'trailer.not-found-description' }),
                                }),
                            ],
                        }),
                    });
            var rw = a(7600);
            let rO = { [rj.H.ALBUM]: y.AppScreen.AlbumScreen, [rj.H.ARTIST]: y.AppScreen.ArtistScreen, [rj.H.PLAYLIST]: y.AppScreen.PlaylistScreen };
            var rR = a(35232),
                rB = a.n(rR);
            let rD = (0, h.PA)((e) => {
                var t, a, i;
                let { variant: l, isShimmerVisible: s, isShimmerActive: n, className: r } = e,
                    {
                        trailer: { state: o, meta: c, modal: d, resetUtmLink: u, tracks: _ },
                        albumCPA: { isPlusCPAPlayerBarEnabled: m },
                        paywall: { modal: p },
                    } = (0, N.g)(),
                    v = (0, e4.N)(),
                    x = (0, aI.e)(),
                    { from: h } = rL({ variant: l, blockId: e1.U.TRAILER }),
                    g = (0, rw.S)(),
                    A = (0, rN.X)({
                        entityType: y.EntityTypes.Button,
                        entityId: y.EntityTypes.Button,
                        entityPosX: 1,
                        entityPosY: 3,
                        objectType: rk[l],
                        objectId: null != (a = null == c ? void 0 : c.id) ? a : '',
                        objectPosX: 1,
                        objectPosY: 1,
                        get playbackActionId() {
                            return (0, rf.A)();
                        },
                    }),
                    f = (0, t5.Z)(null != (i = null == c ? void 0 : c.url) ? i : ''),
                    T = (0, b.useCallback)(() => {
                        f();
                        let e = rO[l];
                        e && (null == c ? void 0 : c.url) && g({ from: y.AppScreen.TrailerScreen, to: e, deepLink: c.url });
                    }, [f, null == c ? void 0 : c.url, g, l]),
                    j = ((e) => {
                        let {
                            trailer: { meta: t },
                            artist: a,
                            album: i,
                            playlist: l,
                        } = (0, N.g)();
                        switch (e) {
                            case rj.H.ALBUM:
                                return i.id === Number(null == t ? void 0 : t.id);
                            case rj.H.ARTIST:
                                return a.id === (null == t ? void 0 : t.id);
                            case rj.H.PLAYLIST:
                                return l.uuid === (null == t ? void 0 : t.uuid);
                            case rj.H.TRACK:
                                return !1;
                        }
                    })(l),
                    L = !j && l !== rj.H.TRACK,
                    S = m(
                        (function (e, t, a) {
                            if (e === rj.H.ALBUM && (null == t ? void 0 : t.id)) return Number(t.id);
                            if (e === rj.H.TRACK) {
                                var i;
                                return null == a || null == (i = a[0]) ? void 0 : i.albumId;
                            }
                        })(l, c, _),
                    ),
                    k = (0, b.useCallback)(() => {
                        var e, t, a, i;
                        if (v && !S) return void p.open();
                        let s =
                            null == x || null == (a = x.playbackController.activePlayback.value) || null == (t = a.state) || null == (e = t.currentContext.value)
                                ? void 0
                                : e.utmLink;
                        (null == x || x.stop(rb.V.TRAILER), u(), d.close(), L && T());
                        let n = o.status !== nv.MT.PLAYING || l === rj.H.ALBUM ? { index: 0 } : { entityId: null == (i = o.entityMeta) ? void 0 : i.id },
                            r = ((e) => {
                                let { variant: t, id: a, from: i, uuid: l, utmLink: s } = e;
                                switch (t) {
                                    case rj.H.ALBUM:
                                        return { type: ew.K.Album, meta: { id: Number(a) }, from: i, utmLink: s };
                                    case rj.H.ARTIST:
                                        return { type: ew.K.Artist, meta: { id: String(a) }, from: i, utmLink: s };
                                    case rj.H.PLAYLIST:
                                        return { type: ew.K.Playlist, meta: { id: String(a), uuid: l }, from: i, utmLink: s };
                                    case rj.H.TRACK:
                                        return { type: ew.K.Various, meta: { id: String(a) }, from: i, utmLink: s };
                                }
                            })({ variant: l, id: null == c ? void 0 : c.id, uuid: null == c ? void 0 : c.uuid, from: h, utmLink: s });
                        (x && (null == c ? void 0 : c.id) && A(), null == x || x.playContext({ contextData: r, queueParams: n }));
                    }, [x, u, d, L, o.status, null == (t = o.entityMeta) ? void 0 : t.id, l, null == c ? void 0 : c.id, null == c ? void 0 : c.uuid, h, T, A, v, S, p]),
                    I = (0, b.useMemo)(
                        () =>
                            (0, C.jsxs)('div', {
                                className: (0, ek.$)(rB().root, r),
                                children: [
                                    (0, C.jsx)(q.t, {
                                        radius: 'xxxl',
                                        size: 'default',
                                        color: 'secondary',
                                        icon: (0, C.jsx)(Q.t, { variant: 'play', size: 'xxxs' }),
                                        className: rB().button,
                                        onClick: k,
                                        'data-test-id': Y.e8.trailer.TRAILER_LISTEN_FULL_VERSION_BUTTON,
                                        children: (0, C.jsx)(eq.A, { id: 'trailer.listen-full-version' }),
                                    }),
                                    L &&
                                        (0, C.jsx)(q.t, {
                                            radius: 'xxxl',
                                            size: 'default',
                                            color: 'secondary',
                                            onClick: T,
                                            className: rB().button,
                                            'data-test-id': Y.e8.trailer.TRAILER_NAVIGATE_TO_ENTITY_BUTTON,
                                            children: (0, C.jsx)(eq.A, { id: 'trailer.navigate' }),
                                        }),
                                ],
                            }),
                        [r, k, T, L],
                    );
                return s
                    ? ((e) => {
                          let { isActive: t, className: a, isCurrentEntityPage: i } = e;
                          return (0, C.jsxs)('div', {
                              className: (0, ek.$)(rB().root, a),
                              children: [
                                  (0, C.jsx)(ev.W, { isActive: t, radius: 'xxxl', className: rB().playButtonShimmer }),
                                  i && (0, C.jsx)(ev.W, { isActive: t, radius: 'xxxl', className: rB().linkButtonShimmer }),
                              ],
                          });
                      })({ isActive: n, isCurrentEntityPage: j, className: r })
                    : I;
            });
            var rF = a(17533),
                rU = a(37821),
                rV = a(20924),
                rH = a(18130),
                rz = a(49343),
                rW = a(19038),
                rK = a(98953),
                rY = a(13068),
                rq = a.n(rY);
            let rQ = (e) => {
                    let { variant: t, title: a, url: i } = e,
                        l = (0, rw.S)(),
                        s = (0, A.c)(() => {
                            let e = rO[t];
                            e && i && l({ from: y.AppScreen.TrailerScreen, to: e, deepLink: i });
                        });
                    return i
                        ? (0, C.jsx)(av.N, {
                              href: i,
                              className: rq().link,
                              onClick: s,
                              'data-test-id': Y.e8.trailer.TRAILER_ENTITY_TITLE,
                              children: (0, C.jsx)(eA.t, { variant: 'span', type: 'controls', lineClamp: 1, className: rq().text, children: a }),
                          })
                        : (0, C.jsx)(eA.t, {
                              variant: 'span',
                              type: 'controls',
                              lineClamp: 1,
                              className: rq().text,
                              'data-test-id': Y.e8.trailer.TRAILER_ENTITY_TITLE,
                              children: a,
                          });
                },
                r$ = (0, h.PA)((e) => {
                    var t;
                    let { variant: a, isShimmerVisible: i, isShimmerActive: l, className: s } = e,
                        {
                            trailer: { meta: n, objectId: r, utmLink: o, personalColor: c, shareable: d, title: u, state: _ },
                            playlist: { shouldShowTrailerOnboarding: m, isRewind2024Playlist: p },
                        } = (0, N.g)(),
                        { from: v } = rL({ variant: a, blockId: e1.U.TRAILER, meta: n }),
                        x = (0, eQ.g)(),
                        h = (0, rN.X)({
                            entityType: y.EntityTypes.Header,
                            entityId: y.EntityTypes.Header,
                            objectType: rk[a],
                            objectId: r,
                            objectPosX: 1,
                            objectPosY: 1,
                            get playbackActionId() {
                                return (0, rf.A)();
                            },
                        }),
                        g = (0, rF.I)(),
                        f = a === rj.H.ARTIST ? 'round' : 's',
                        { notify: T } = (0, en.l)(),
                        j = (0, e0.P)(),
                        L = (0, C.jsx)(eq.A, { id: 'onboarding.rewind-trailer', values: { br: (0, C.jsx)('br', {}) } }),
                        { togglePlay: S, isPlaying: k } = (0, e3.D)({
                            playContextParams: {
                                contextData: rS({ variant: a, id: null == n ? void 0 : n.id, uuid: null == n ? void 0 : n.uuid, from: v, utmLink: o }),
                                loadContextMeta: !0,
                            },
                            sonataState: _,
                            playbackId: rb.V.TRAILER,
                        }),
                        I = (0, A.c)(() => {
                            !j() &&
                                (k
                                    ? g({
                                          actionType: y.ActionType.Pause,
                                          userInteractionType: y.UserInteractionType.Tap,
                                          entityType: y.EntityTypes.Header,
                                          entityId: y.EntityTypes.Header,
                                      })
                                    : h(),
                                S(),
                                k || x());
                        }),
                        E = (0, rV.R)(c || 0),
                        M = (0, rU.m)(c || 0),
                        P = (0, b.useMemo)(() => {
                            let e, t;
                            return (
                                'number' == typeof c ? ((e = E), (t = M)) : (e = { '--trailer-color': null == n ? void 0 : n.averageColor }),
                                (0, C.jsxs)('div', {
                                    className: rq().coverContainer,
                                    'data-test-id': Y.e8.trailer.TRAILER_COVER,
                                    children: [
                                        (0, C.jsx)(nz.t, {
                                            radius: f,
                                            className: rq().cover,
                                            style: t,
                                            withShadow: !0,
                                            children: (0, C.jsx)(tw._, {
                                                'aria-hidden': !0,
                                                src: null == n ? void 0 : n.coverUri,
                                                size: 100,
                                                fit: 'cover',
                                                withAvatarReplace: !0,
                                            }),
                                        }),
                                        (0, C.jsx)('div', {
                                            className: rq().iconContainer,
                                            style: e,
                                            children: (0, C.jsx)(Q.t, { variant: 'trailer', size: 'xs', className: rq().icon }),
                                        }),
                                    ],
                                })
                            );
                        }, [f, null == n ? void 0 : n.coverUri, M, null == n ? void 0 : n.averageColor, c, E]),
                        w = (0, b.useMemo)(
                            () =>
                                (0, C.jsx)(e$.F, {
                                    blockType: y.EntityTypes.Header,
                                    blockId: y.EntityTypes.Header,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, C.jsx)(eG.B, {
                                        objectType: y.DomainObjectType.Trailer,
                                        objectId: r,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, C.jsx)(rQ, { variant: a, title: null == n ? void 0 : n.title, url: null == n ? void 0 : n.url }),
                                    }),
                                }),
                            [null == n ? void 0 : n.title, null == n ? void 0 : n.url, r, a],
                        ),
                        O = (0, b.useMemo)(
                            () =>
                                (0, C.jsxs)('div', {
                                    className: rq().textContainer,
                                    children: [
                                        (0, C.jsx)(eo.t, {
                                            variant: 'h1',
                                            className: (0, ek.$)(rq().text, rq().title),
                                            lineClamp: 1,
                                            'data-test-id': Y.e8.trailer.TRAILER_MODAL_TITLE,
                                            children: u,
                                        }),
                                        w,
                                    ],
                                }),
                            [w, u],
                        ),
                        { pattern: R, params: B } = null != (t = null == n ? void 0 : n.getSharingProps(a)) ? t : { pattern: lf.Z.main.href, params: {} },
                        { shareLink: D } = (0, rH.b)(R, { params: B, query: { [lv.K.OPEN_TRAILER]: 'true' } }),
                        F = (0, b.useCallback)(async () => {
                            (await window.navigator.clipboard.writeText(D),
                                T(
                                    (0, C.jsx)(rz.D, {
                                        entityTitle: null == n ? void 0 : n.title,
                                        entityVariant: ((e) => {
                                            switch (e) {
                                                case rj.H.ALBUM:
                                                    return rK.Y.ALBUM;
                                                case rj.H.ARTIST:
                                                    return rK.Y.ARTIST;
                                                case rj.H.PLAYLIST:
                                                    return rK.Y.PLAYLIST;
                                                case rj.H.TRACK:
                                                    return rK.Y.TRACK;
                                            }
                                        })(a),
                                    }),
                                    { containerId: es.u.INFO },
                                ));
                        }, [D, T, null == n ? void 0 : n.title, a]);
                    return (0, C.jsxs)('div', {
                        className: (0, ek.$)(rq().root, s),
                        'data-test-id': Y.e8.trailer.TRAILER_HEADER,
                        children: [
                            i ? (0, C.jsx)('div', { className: rq().coverContainer, children: (0, C.jsx)(ev.W, { isActive: l, radius: f, className: rq().cover }) }) : P,
                            i
                                ? ((e) =>
                                      (0, C.jsxs)('div', {
                                          className: rq().textContainer,
                                          children: [
                                              (0, C.jsx)('div', {
                                                  className: rq().shimmerContainer,
                                                  children: (0, C.jsx)(ev.W, { isActive: e, radius: 'xl', className: rq().titleShimmer }),
                                              }),
                                              (0, C.jsx)('div', {
                                                  className: rq().shimmerContainer,
                                                  children: (0, C.jsx)(ev.W, { isActive: e, radius: 'xl', className: rq().descriptionShimmer }),
                                              }),
                                          ],
                                      }))(l)
                                : O,
                            !i &&
                                d &&
                                (0, C.jsx)(q.t, {
                                    className: rq().share,
                                    icon: (0, C.jsx)(Q.t, { variant: 'share', size: 'xxs' }),
                                    onClick: F,
                                    variant: 'text',
                                    withRipple: !1,
                                    withHover: !1,
                                }),
                            !i &&
                                (0, C.jsx)(rW.L, {
                                    customMessage: p ? L : void 0,
                                    shouldForceOpenTooltip: !!m,
                                    children: (0, C.jsx)(e8.D, {
                                        className: rq().playButton,
                                        iconSize: 'm',
                                        variant: 'filled',
                                        isPlaying: k,
                                        iconClassName: rq().playButtonIcon,
                                        onClick: I,
                                    }),
                                }),
                        ],
                    });
                });
            var rG = a(46640),
                rZ = a(73805),
                rX = a(99479),
                rJ = a(56712),
                r0 = a(33133),
                r1 = a.n(r0);
            let r2 = (0, h.PA)((e) => {
                let { track: t, albumArtists: a, position: i, playContextParams: l, withLightning: s, onPlayClick: n } = e,
                    {
                        trailer: r,
                        settings: { isMobile: o },
                        album: c,
                    } = (0, N.g)(),
                    d = (0, e3.D)({ playContextParams: l, entityId: t.entityId, sonataState: r.state, playbackId: rb.V.TRAILER }),
                    u = (0, rG.D)(),
                    _ = (0, A.c)((e) => {
                        u({ actionType: e ? y.ActionType.Like : y.ActionType.Unlike, userInteractionType: y.UserInteractionType.Tap });
                    }),
                    m = (0, A.c)((e) => {
                        u({ actionType: e ? y.ActionType.Dislike : y.ActionType.Undislike, userInteractionType: y.UserInteractionType.Tap });
                    }),
                    p = (0, b.useCallback)((e) => (0, C.jsx)(rX.G, { track: t, position: i, className: r1().playButtonCell, ...e }), [t, i]);
                return (0, C.jsx)(rJ.C, {
                    track: t,
                    withLightning: s,
                    meta: (0, C.jsx)(sm.j, { withArtistLink: !o, albumArtists: a, track: t, withSavingQueryParams: c.id === t.albumId }),
                    playButtonCellRender: p,
                    onPlayClick: n,
                    controls: (0, C.jsx)(rZ.Q, { withLightning: s, track: t, className: r1().controlsBarCell, onContextMenuLike: _, onContextMenuDislike: m }),
                    skipFreemiumCloseListeningPaywall: !0,
                    ...d,
                    'data-test-id': Y.Kq.track.TRACK_ALBUM,
                });
            });
            var r4 = a(39267),
                r3 = a(26243),
                r6 = a.n(r3);
            let r8 = (0, h.PA)((e) => {
                let { track: t, playContextParams: a, onPlayClick: i } = e,
                    {
                        trailer: l,
                        settings: { isMobile: s },
                    } = (0, N.g)(),
                    n = (0, e3.D)({ playContextParams: a, entityId: t.entityId, sonataState: l.state, playbackId: rb.V.TRAILER }),
                    r = (0, rG.D)(),
                    o = (0, A.c)((e) => {
                        r({ actionType: e ? y.ActionType.Like : y.ActionType.Unlike, userInteractionType: y.UserInteractionType.Tap });
                    }),
                    c = (0, A.c)((e) => {
                        r({ actionType: e ? y.ActionType.Dislike : y.ActionType.Undislike, userInteractionType: y.UserInteractionType.Tap });
                    }),
                    d = (0, b.useCallback)(
                        (e) =>
                            (0, C.jsx)(r4.q, {
                                hasContentRestrictionModalAccess: t.isAvailable && t.isRestrictedByContentSettings,
                                isAvailable: t.isAvailableForInteraction,
                                isDisliked: t.isDisliked,
                                coverUri: t.coverUri,
                                title: t.title,
                                className: r6().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [t],
                    );
                return (0, C.jsx)(rJ.C, {
                    track: t,
                    meta: (0, C.jsx)(sm.j, { withArtistLink: !s, track: t }),
                    playButtonCellRender: d,
                    onPlayClick: i,
                    controls: (0, C.jsx)(rZ.Q, { track: t, className: r6().controlsBarCell, onContextMenuLike: o, onContextMenuDislike: c }),
                    skipFreemiumCloseListeningPaywall: !0,
                    ...n,
                    'data-test-id': Y.Kq.track.TRACK_PLAYLIST,
                });
            });
            var r5 = a(11146),
                r7 = a.n(r5);
            let r9 = (0, h.PA)((e) => {
                let { variant: t, track: a, playContextParams: i } = e,
                    {
                        trailer: { meta: l },
                    } = (0, N.g)(),
                    s = t === rj.H.ALBUM ? r2 : r8,
                    { isActive: n, progress: r } = ((e, t) => {
                        var a;
                        let i = (0, aI.e)(),
                            {
                                trailer: { state: l },
                            } = (0, N.g)(),
                            [s, n] = (0, b.useState)(0),
                            r = (null == (a = l.entityMeta) ? void 0 : a.id) === e;
                        return (
                            (0, b.useEffect)(() => {
                                let e =
                                    null == i
                                        ? void 0
                                        : i.getState(rb.V.TRAILER).playerState.progress.onChange(() => {
                                              let e,
                                                  a = i.getState(rb.V.TRAILER).playerState,
                                                  l = a.progress.value;
                                              ((e = t ? t / 1e3 : l.duration), r || n(0), a.status.value === nv.MT.PLAYING && r && n((l.position / e) * 100));
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [t, r, i]),
                            { isActive: r, progress: s }
                        );
                    })(a.id, a.durationMs),
                    o = (0, rG.D)(),
                    c = (0, A.c)((e) => {
                        e || o({ actionType: y.ActionType.Pause, userInteractionType: y.UserInteractionType.Tap });
                    }),
                    d = (0, b.useMemo)(() => ({ '--track-progress': ''.concat(r || 0, '%') }), [r]);
                return (0, C.jsx)('div', {
                    className: (0, ek.$)(r7().root, { [r7().root_active]: n }),
                    style: d,
                    children: (0, C.jsx)(s, {
                        position: a.positionInAlbum,
                        withLightning: !!(null == a ? void 0 : a.isBest),
                        track: a,
                        playContextParams: i,
                        albumArtists: null == l ? void 0 : l.albumArtists,
                        onPlayClick: c,
                    }),
                });
            });
            var oe = a(12708),
                ot = a.n(oe);
            let oa = (0, h.PA)((e) => {
                let { variant: t } = e,
                    {
                        trailer: a,
                        playlist: { setShouldShowTrailerOnboarding: i },
                    } = (0, N.g)(),
                    {
                        isLoading: l,
                        isRejected: s,
                        tracks: n,
                        meta: r,
                        state: o,
                        shouldAutoStartPlaying: c,
                        setShouldAutoStartPlaying: d,
                        isNotFound: u,
                        modal: _,
                        utmLink: m,
                    } = a,
                    p = (0, aI.e)(),
                    { from: v } = rL({ variant: t, blockId: e1.U.TRAILER, meta: r });
                (0, rT.u)();
                let x = (0, rN.X)({
                        entityType: y.EntityTypes.Trailer,
                        entityId: y.EntityTypes.Trailer,
                        objectType: rk[t],
                        objectId: a.objectId,
                        objectPosX: 1,
                        objectPosY: 1,
                        get playbackActionId() {
                            return (0, rf.A)();
                        },
                    }),
                    [h, g] = (0, b.useState)(!1),
                    A = l || s,
                    { isPlaying: f } = (0, e3.D)({
                        playContextParams: {
                            contextData: rS({ variant: t, id: null == r ? void 0 : r.id, uuid: null == r ? void 0 : r.uuid, from: v, utmLink: m }),
                            loadContextMeta: !0,
                        },
                        sonataState: a.state,
                        playbackId: rb.V.TRAILER,
                    });
                ((0, b.useEffect)(() => {
                    _.isOpened &&
                        (null == r ? void 0 : r.id) &&
                        c &&
                        (null == p ||
                            p
                                .playContext(
                                    {
                                        contextData: rS({ variant: t, id: null == r ? void 0 : r.id, uuid: null == r ? void 0 : r.uuid, from: v, utmLink: m }),
                                        queueParams: { index: 0 },
                                        loadContextMeta: !0,
                                    },
                                    rb.V.TRAILER,
                                )
                                .then(() => {
                                    g(!0);
                                }),
                        d(!1));
                }, [v, null == r ? void 0 : r.id, null == r ? void 0 : r.uuid, _.isOpened, d, c, p, o.status, a.objectId, t, m, f]),
                    (0, b.useEffect)(() => {
                        h && (f ? (x(), g(!1)) : i(!0));
                    }, [h, f, x, i]));
                let T = (0, b.useCallback)(
                        (e) => ({
                            contextData: rS({ variant: t, id: null == r ? void 0 : r.id, uuid: null == r ? void 0 : r.uuid, from: v, utmLink: m }),
                            queueParams: { index: e },
                            loadContextMeta: !0,
                        }),
                        [v, null == r ? void 0 : r.id, null == r ? void 0 : r.uuid, t, m],
                    ),
                    j = (0, b.useMemo)(
                        () =>
                            A
                                ? ((e, t) => {
                                      let a = t === rj.H.ALBUM ? eD.X.ALBUM : eD.X.PLAYLIST;
                                      return Array.from({ length: t === rj.H.TRACK ? 1 : 5 }, (t, i) =>
                                          (0, C.jsx)(
                                              'div',
                                              {
                                                  className: ot().trackContainer,
                                                  children: (0, C.jsx)(eU.D, {
                                                      isActive: e,
                                                      className: (0, ek.$)(ot().trackShimmer, { [ot().albumShimmer]: a === eD.X.ALBUM }),
                                                      variant: a,
                                                  }),
                                              },
                                              i,
                                          ),
                                      );
                                  })(l, t)
                                : null == n
                                  ? void 0
                                  : n.map((e, a) =>
                                        (0, C.jsx)(
                                            e$.F,
                                            {
                                                blockType: y.DomainObjectType.SmartPreview,
                                                blockId: e.id,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: n.length,
                                                children: (0, C.jsx)(eG.B, {
                                                    objectType: y.DomainObjectType.SmartPreview,
                                                    objectId: e.id,
                                                    objectPosX: 1,
                                                    objectPosY: a + 1,
                                                    children: (0, C.jsx)(r9, { variant: t, track: e, playContextParams: T(a) }),
                                                }),
                                            },
                                            e.id,
                                        ),
                                    ),
                        [T, l, A, n, t],
                    );
                return s
                    ? u
                        ? (0, C.jsx)(rP, {})
                        : (0, C.jsx)(rM, {})
                    : (0, C.jsxs)('div', {
                          className: ot().root,
                          children: [
                              (0, C.jsx)(r$, { isShimmerVisible: A, isShimmerActive: l, variant: t, className: ot().header }),
                              j,
                              (0, C.jsx)(e$.F, {
                                  blockType: y.EntityTypes.Button,
                                  blockId: y.EntityTypes.Button,
                                  blockPosX: 1,
                                  blockPosY: 3,
                                  objectsCount: 1,
                                  children: (0, C.jsx)(eG.B, {
                                      objectType: y.DomainObjectType.Trailer,
                                      objectId: a.objectId,
                                      objectPosX: 1,
                                      objectPosY: 1,
                                      children: (0, C.jsx)(rD, { isShimmerVisible: A, isShimmerActive: l, variant: t, className: ot().footer }),
                                  }),
                              }),
                          ],
                      });
            });
            var oi = a(25378),
                ol = a.n(oi);
            let os = (0, h.PA)(() => {
                let {
                        settings: { isMobile: e },
                        trailer: t,
                        sonataState: a,
                        fullscreenPlayer: i,
                    } = (0, N.g)(),
                    l = (0, aI.e)(),
                    { contentRef: s } = (0, T.g)(),
                    { formatMessage: n } = (0, K.A)();
                ((() => {
                    let { trailer: e } = (0, N.g)(),
                        t = (0, aI.e)(),
                        a = (0, rp.z)(),
                        i = (0, eJ.K)(e.state.entityMeta),
                        l = (0, rA.m)(e.state.entityMeta);
                    ((0, b.useEffect)(() => {
                        e.modal.isOpened
                            ? (null == a || a.disable(rm.M.MAIN),
                              null == a || a.enable(rm.M.MAIN, r_.l.TOGGLE_MUTE),
                              null == a || a.enable(rm.M.MAIN, r_.l.INCREASE_VOLUME),
                              null == a || a.enable(rm.M.MAIN, r_.l.DECREASE_VOLUME),
                              null == a || a.enable(rm.M.MAIN, r_.l.TOGGLE_FULLSCREEN_PLAYER),
                              null == a || a.enable(rm.M.TRAILER))
                            : (null == a || a.disable(rm.M.TRAILER), null == a || a.enable(rm.M.MAIN));
                    }, [a, e.modal.isOpened]),
                        (0, b.useEffect)(
                            () => (
                                null == a ||
                                    a.addShortcutsListener(rm.M.TRAILER, r_.l.TOGGLE_PLAY, () => {
                                        null == t || t.togglePause(rb.V.TRAILER);
                                    }),
                                null == a || a.addShortcutsListener(rm.M.TRAILER, r_.l.LIKE, i),
                                null == a || a.addShortcutsListener(rm.M.TRAILER, r_.l.DISLIKE, l),
                                null == a ||
                                    a.addShortcutsListener(rm.M.TRAILER, r_.l.MOVE_FORWARD, async () => {
                                        var e;
                                        (null == t || null == (e = t.getState(rb.V.TRAILER).currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                            (await (null == t ? void 0 : t.moveForward(rb.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(rm.M.TRAILER, r_.l.MOVE_BACKWARD, async () => {
                                        var e;
                                        (null == t || null == (e = t.getState(rb.V.TRAILER).currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                            (await (null == t ? void 0 : t.moveBackward(rb.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(rm.M.TRAILER, r_.l.SLIDE_FORWARD, async () => {
                                        (null == t ? void 0 : t.getState(rb.V.TRAILER).playerState.progress.value.duration) &&
                                            (await (null == t ? void 0 : t.slideForward(1, rb.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(rm.M.TRAILER, r_.l.SLIDE_BACKWARD, async () => {
                                        (null == t ? void 0 : t.getState(rb.V.TRAILER).playerState.progress.value.duration) &&
                                            (await (null == t ? void 0 : t.slideBackward(1, rb.V.TRAILER)));
                                    }),
                                () => {
                                    (null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.TOGGLE_PLAY),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.LIKE),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.DISLIKE),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.MOVE_FORWARD),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.MOVE_BACKWARD),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.SLIDE_FORWARD),
                                        null == a || a.removeShortcutsListener(rm.M.TRAILER, r_.l.SLIDE_BACKWARD));
                                }
                            ),
                            [l, i, a, t],
                        ));
                })(),
                    (0, b.useEffect)(() => {
                        let e =
                                null == l
                                    ? void 0
                                    : l.getState(rb.V.TRAILER).queueState.currentEntity.onChange((e) => {
                                          var a;
                                          let i = null == e ? void 0 : e.context.data.type,
                                              l = null == e ? void 0 : e.context.data.meta.id;
                                          (t.state.setEntityMeta(null != (a = null == e ? void 0 : e.entity) ? a : null),
                                              i && t.state.setContextType(i),
                                              l && t.state.setContextId(l));
                                      }),
                            a =
                                null == l
                                    ? void 0
                                    : l.getState(rb.V.TRAILER).playerState.status.onChange((e) => {
                                          e && t.state.setStatus(e);
                                      });
                        return () => {
                            (null == e || e(), null == a || a());
                        };
                    }, [l, t.state]));
                let r = (0, b.useCallback)(() => {
                        null == l ||
                            l.stop(rb.V.TRAILER).finally(() => {
                                (t.sonataStatusBeforeTrailerStart !== nv.MT.PLAYING || t.isManuallyPaused || null == l || l.resume(),
                                    t.setAnimationState(!0),
                                    t.resetUtmLink(),
                                    t.modal.close());
                            });
                    }, [l, t]),
                    o = (0, b.useCallback)(
                        (e) => {
                            (t.modal.onOpenChange(e), e || r());
                        },
                        [r, t.modal],
                    );
                ((0, b.useEffect)(() => {
                    t.modal.isOpened && t.isResolved && a.status === nv.MT.PLAYING && r();
                }, [r, a.status, t, t.modal.isOpened]),
                    (0, b.useEffect)(() => {
                        t.modal.isOpened && t.isResolved && t.setAnimationState(!1);
                    }, [t]),
                    (0, b.useEffect)(() => {
                        i.isOpened && t.modal.isOpened && r();
                    }, [i.isOpened, r, t.modal.isOpened]));
                let c = null !== t.variant && null !== t.id ? t.objectId : void 0;
                return (0, C.jsxs)(f.a, {
                    size: 'fitContent',
                    placement: e ? 'default' : 'right',
                    open: t.modal.isOpened,
                    onOpenChange: o,
                    onClose: r,
                    className: ol().root,
                    contentClassName: ol().modalContent,
                    portalNode: e ? null : s,
                    showHeader: !1,
                    withOverlay: e,
                    closeOnOutsidePress: e,
                    'data-test-id': Y.e8.trailer.TRAILER_MODAL,
                    withAnimation: t.withAnimation,
                    isMobile: e,
                    lockScroll: e,
                    overlayColor: 'full',
                    enableSwipe: !0,
                    children: [
                        !e &&
                            (0, C.jsx)('div', {
                                className: ol().header,
                                children: (0, C.jsx)(q.t, {
                                    radius: 'round',
                                    color: 'secondary',
                                    size: 'xxs',
                                    icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                    onClick: r,
                                    'aria-label': n({ id: 'trailer.close' }),
                                    'data-test-id': Y.e8.trailer.TRAILER_CLOSE_BUTTON,
                                }),
                            }),
                        (0, C.jsx)(g.a, {
                            shouldTrackIncomingDeeplink: !1,
                            pageId: y.AppScreen.TrailerScreen,
                            pageIdForFrom: rg.b.TRAILER,
                            mainObjectType: y.DomainObjectType.Trailer,
                            mainObjectId: c,
                            children: t.variant && (0, C.jsx)(oa, { variant: t.variant }),
                        }),
                    ],
                });
            });
            var on = a(53301),
                or = a(53073),
                oo = a(83418);
            async function oc(e) {
                var t;
                let a = await (0, E.W)(e.locale),
                    i = a({ id: 'metadata.main-description' }),
                    l = a({ id: 'metadata.main-title' });
                return {
                    title: l,
                    description: i,
                    openGraph: (0, w.i)({
                        ogTitle: l,
                        ogDescription: i,
                        ogType: 'website',
                        fullUrl: null != (t = e.fullUrl) ? t : '',
                        locale: e.locale,
                        siteName: a({ id: 'metadata.yandex-music' }),
                        customImage: (0, oo.v)({ host: e.host }),
                    }),
                    facebook: (0, or.k)(),
                    twitter: (0, O.H)({ cardType: R.W.SUMMARY_LARGE_IMAGE, title: l, description: i }),
                    alternates: (0, B.S)(lf.Z.main.href, e.tld),
                };
            }
            var od = a(10325),
                ou = a(18610),
                o_ = a(29201),
                om = a(56018);
            async function op(e) {
                var t, a, i, l, s, n, r;
                let o,
                    c,
                    { clipMeta: d, additional: u } = e,
                    _ = await (0, E.W)(u.locale);
                return (
                    d
                        ? ((o = _(
                              { id: 'metadata.clips-title' },
                              { clipTitle: d.title, clipArtists: null == (a = d.artists) || null == (t = a.map((e) => e.name)) ? void 0 : t.join(', ') },
                          )),
                          (c = _(
                              { id: 'metadata.clips-description' },
                              { clipTitle: d.title, clipArtists: null == (l = d.artists) || null == (i = l.map((e) => e.name)) ? void 0 : i.join(', ') },
                          )))
                        : ((o = _({ id: 'metadata.clips-title-default' })), (c = _({ id: 'metadata.clips-description-default' }))),
                    {
                        title: o,
                        description: c,
                        openGraph: (0, w.i)({
                            ogTitle: o,
                            ogDescription: c,
                            ogType: 'website',
                            fullUrl: null != (s = u.fullUrl) ? s : '',
                            locale: u.locale,
                            customImage: (0, oo.v)({ host: u.host }),
                            siteName: _({ id: 'metadata.yandex-music' }),
                        }),
                        twitter: (0, O.H)({ cardType: R.W.SUMMARY_LARGE_IMAGE, title: o, description: c }),
                        facebook: (0, or.k)(),
                        appLinks: (0, I.X)({
                            additional: { ...u, url: null != (n = u.url) ? n : '', fullUrl: null != (r = u.fullUrl) ? r : '', host: u.host },
                            appName: _({ id: 'metadata.yandex-music' }),
                        }),
                    }
                );
            }
            var ov = a(38769),
                ox = a(11689),
                oC = a(93671),
                oh = a(86535),
                oy = a(53132),
                og = a(86200),
                ob = a(777),
                oA = a(8641),
                of = a(99313),
                oT = a(51976);
            let oN = (0, h.PA)((e) => {
                let { className: t } = e,
                    { fullscreenVideoPlayer: a } = (0, N.g)(),
                    i = (0, aI.e)(),
                    { from: l } = (0, eB.f)({ pageId: rg.b.VIDEO_PLAYER, contextId: a.state.contextId, contextType: ew.K.Various }),
                    s = (0, A.c)(() => {
                        null == i || i.moveForward(rb.V.CLIP);
                    }),
                    n = (0, A.c)(() => {
                        null == i || i.moveBackward(rb.V.CLIP);
                    }),
                    { isPlaying: r, togglePlay: o } = (0, e3.D)({
                        playContextParams: { contextData: { type: ew.K.Various, meta: { id: of.H.VARIOUS_CLIP_CONTEXT }, from: l }, loadContextMeta: !0 },
                        sonataState: a.state,
                        playbackId: rb.V.CLIP,
                    });
                return (0, C.jsx)(oT.Z, {
                    className: t,
                    isPlaying: r,
                    canMoveBackward: a.state.canMoveBackward,
                    canMoveForward: a.state.canMoveForward,
                    canShuffle: !1,
                    onClickPlayPause: o,
                    onClickNext: s,
                    onClickPrev: n,
                    shuffle: !1,
                });
            });
            var oj = a(24792),
                oL = a(17387),
                oS = a(6667),
                ok = a(24548),
                oI = a(10782),
                oE = a.n(oI);
            let oM = (0, h.PA)((e) => {
                let {
                        className: t,
                        clip: a,
                        withExplicitMark: i = !0,
                        withSecondaryColor: l,
                        captionSize: s = 'm',
                        explicitSize: n = 'xxxs',
                        withAllArtistsTitle: r,
                        withCustomTooltip: o = !0,
                        hasLineClamp: c = !0,
                        withArtistLink: d,
                    } = e,
                    u = (0, oS.$)({ withCustomTooltip: o }),
                    _ = (0, b.useCallback)(
                        (e) => {
                            let t = String(a.title);
                            return (0, C.jsx)(oj.m, {
                                enabled: u,
                                offsetOptions: 4,
                                placement: 'top',
                                text: t,
                                hoverSettings: ok.V,
                                children: (0, C.jsx)(eA.t, {
                                    className: (0, ek.$)(oE().text, oE().title),
                                    type: 'entity',
                                    size: s,
                                    weight: 'medium',
                                    variant: 'span',
                                    'data-test-id': e,
                                    children: a.title,
                                }),
                            });
                        },
                        [u, s, a.title],
                    ),
                    m = (0, b.useMemo)(() => _(Y.Kq.clip.CLIP_META_TITLE), [_]),
                    p = (0, oL.s)(a.artists);
                return (0, C.jsx)('div', {
                    className: (0, ek.$)(oE().root, { [oE().root_withSecondaryColor]: l }, t),
                    children: (0, C.jsxs)('div', {
                        className: oE().metaContainer,
                        children: [
                            (0, C.jsxs)('div', {
                                className: oE().titleContainer,
                                children: [
                                    (0, C.jsx)(eA.t, { type: 'entity', size: s, weight: 'medium', variant: 'div', lineClamp: 1, children: m }),
                                    a.explicitDisclaimer &&
                                        i &&
                                        (0, C.jsx)(eY.N, {
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            size: n,
                                            variant: a.explicitDisclaimer,
                                            className: oE().explicitMark,
                                            trackId: String(a.clipId),
                                        }),
                                ],
                            }),
                            p.length > 0 &&
                                (0, C.jsx)(eK.i, {
                                    linkClassName: oE().link,
                                    captionClassName: oE().artistCaption,
                                    artists: p,
                                    withLink: d,
                                    lineClamp: +!!c,
                                    captionSize: s,
                                    withAllArtistsTitle: r,
                                    withCustomTooltip: u,
                                }),
                        ],
                    }),
                });
            });
            var oP = a(72806),
                ow = a.n(oP);
            let oO = (0, h.PA)((e) => {
                    let { entityMeta: t, onLikeClick: a, onContextMenuOpenChange: i, isContextMenuOpened: l } = e,
                        { user: s, sonataState: n, fullscreenVideoPlayer: r, freeAccess: o } = (0, N.g)(),
                        { clipActive: c } = r,
                        d = (0, oA.d)(),
                        u = (0, A.c)(async (e) => {
                            await d(n, e);
                        }),
                        _ = (0, b.useMemo)(
                            () =>
                                t
                                    ? (0, C.jsx)('div', { className: ow().description, children: (0, C.jsx)(oM, { captionSize: 'l', clip: t, withSecondaryColor: !0 }) })
                                    : null,
                            [t],
                        );
                    return (0, C.jsxs)('section', {
                        className: ow().root,
                        children: [
                            (0, C.jsxs)('div', {
                                className: ow().info,
                                children: [
                                    (0, C.jsx)('div', { className: ow().infoCard, children: _ }),
                                    (0, C.jsxs)('div', {
                                        className: ow().infoButtons,
                                        children: [
                                            c &&
                                                !c.isRestrictedByContentSettings &&
                                                (0, C.jsx)(ob.z, {
                                                    placement: 'top-start',
                                                    icon: (0, C.jsx)(Q.t, { variant: 'more', size: 'm' }),
                                                    size: 'l',
                                                    clip: c,
                                                    onOpenChange: i,
                                                    open: l,
                                                    'data-test-id': Y.Kq.clip.CLIP_CONTEXT_MENU_BUTTON,
                                                }),
                                            t &&
                                                !t.isRestrictedByContentSettings &&
                                                (0, C.jsx)(e6.c, {
                                                    className: ow().likeButton,
                                                    isLiked: t.isLiked,
                                                    iconSize: 'xs',
                                                    onClick: a,
                                                    disabled: !s.isAuthorized,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('div', {
                                className: ow().sonata,
                                children: [
                                    (0, C.jsx)(oN, {}),
                                    (0, C.jsx)(sd.v, {
                                        sliderClassName: (0, ek.$)(ow().slider, ow().important),
                                        disabled: !t,
                                        isMobile: !1,
                                        isFullscreen: !1,
                                        canMoveForward: r.state.canMoveForward,
                                        customDuration: (null == s ? void 0 : s.isAuthorized) && !o.isFreeDesktopUser ? void 0 : 29,
                                        sonataPlaybackId: rb.V.CLIP,
                                    }),
                                ],
                            }),
                            (0, C.jsx)('div', {
                                className: ow().meta,
                                children: (0, C.jsx)(og.r, {
                                    sonataVolume: n.volume,
                                    onVolumeClick: u,
                                    horizontalSliderClassName: (0, ek.$)(ow().slider, ow().important),
                                }),
                            }),
                        ],
                    });
                }),
                oR = (0, h.PA)((e) => {
                    let { className: t, isSettingsMenuOpened: a, onSettingsMenuOpenChange: i, isContextMenuOpened: l, onContextMenuOpenChange: s } = e,
                        { fullscreenVideoPlayer: n } = (0, N.g)(),
                        r = (0, ov.K)(n.state.entityMeta),
                        {
                            settings: { isMobile: o },
                        } = (0, N.g)();
                    return o
                        ? null
                        : (0, C.jsx)(oO, {
                              className: t,
                              onLikeClick: r,
                              entityMeta: n.state.entityMeta,
                              isSettingsMenuOpened: a,
                              onSettingsMenuOpenChange: i,
                              isContextMenuOpened: l,
                              onContextMenuOpenChange: s,
                          });
                });
            var oB = a(11451),
                oD = a.n(oB);
            let oF = (0, h.PA)(() => {
                    let { fullscreenVideoPlayer: e } = (0, N.g)(),
                        { state: t, toggleTrue: a, toggleFalse: i } = (0, eg.e)(!1),
                        { state: l, toggleTrue: s, toggleFalse: n } = (0, eg.e)(!1),
                        { state: r, toggleTrue: o, toggleFalse: c } = (0, eg.e)(!1),
                        d = (0, b.useRef)(null),
                        [u, _] = (0, b.useState)(!1),
                        [m, p] = (0, b.useState)(!1),
                        v = m || u,
                        x = (0, b.useMemo)(
                            () =>
                                (0, ox.A)(() => {
                                    (i(), n());
                                }, 1500),
                            [n, i],
                        ),
                        h = (0, b.useMemo)(
                            () =>
                                (0, ox.A)(() => {
                                    n();
                                }, 1500),
                            [n],
                        ),
                        y = (0, A.c)(() => {
                            (h.cancel(), s(), o());
                        }),
                        g = (0, A.c)(() => {
                            (h(), c());
                        }),
                        f = (0, A.c)(() => {
                            u || m || x();
                        }),
                        T = (0, A.c)((e) => {
                            (e.stopPropagation(), x.cancel(), h.cancel(), a(), s(), x());
                        }),
                        j = (0, A.c)((e) => {
                            (e.stopPropagation(), x.cancel(), h.cancel(), a(), x());
                        }),
                        L = (0, A.c)(() => {
                            (t ? x.cancel() : a(), x());
                        });
                    ((0, b.useEffect)(
                        () => (
                            window.addEventListener('mousemove', L),
                            () => {
                                window.removeEventListener('mousemove', L);
                            }
                        ),
                        [L],
                    ),
                        (0, b.useEffect)(() => {
                            t || n();
                        }, [n, t]));
                    let S = e.state.status !== nv.MT.PLAYING,
                        k = (0, b.useMemo)(
                            () =>
                                (0, C.jsx)(oC.t, {
                                    className: oD().carousel,
                                    containerClassName: oD().carouselBlock,
                                    clipCardTitleClassName: (0, ek.$)(oD().clipCardTitle, oD().important),
                                    clipCardArtistLinkClassName: (0, ek.$)(oD().clipCardArtist, oD().important),
                                    isShimmerVisible: e.isLoading,
                                    isShimmerActive: !0,
                                    clips: e.clips,
                                    shouldOpenModalOnCardClick: !1,
                                    itemCounter: 5,
                                    ref: d,
                                }),
                            [e.clips, e.isLoading, d],
                        );
                    return (
                        (0, b.useEffect)(() => {
                            (l || r) && (a(), s());
                        }, [r, l, s, a]),
                        (0, C.jsxs)('div', {
                            className: (0, ek.$)(oD().root, { [oD().root_visible]: t || S || r || v, [oD().root_withHoveredCarousel]: l }),
                            onMouseEnter: a,
                            onMouseLeave: f,
                            onFocus: j,
                            children: [
                                (0, C.jsx)(oR, { isSettingsMenuOpened: u, onSettingsMenuOpenChange: _, isContextMenuOpened: m, onContextMenuOpenChange: p }),
                                (0, C.jsx)(e$.F, {
                                    blockId: oh.h.CLIPS_CAROUSEL,
                                    blockType: oh.h.CLIPS_CAROUSEL,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: e.clips.length,
                                    children: (0, C.jsx)('div', {
                                        className: oD().carouselContainer,
                                        onMouseEnter: y,
                                        onMouseLeave: g,
                                        onFocus: T,
                                        children: (0, C.jsx)(oy.F, {
                                            className: oD().carouselWrapper,
                                            carouselElement: k,
                                            ref: d,
                                            isCarouselBetweenArrows: !0,
                                            controlsWrapperClassName: oD().carouselControls,
                                            buttonSize: 'xs',
                                            buttonVariant: 'default',
                                            withSecondaryColor: !0,
                                        }),
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                oU = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, C.jsx)(oF, {});
                });
            var oV = a(58217),
                oH = a(85587),
                oz = a(14912),
                oW = a(42205),
                oK = a(16717),
                oY = a(93346),
                oq = a.n(oY);
            let oQ = (0, h.PA)((e) => {
                let { closeModal: t, withAdaptiveAspectRatio: a } = e,
                    { fullscreenVideoPlayer: i } = (0, N.g)();
                (0, rT.u)();
                let { state: l, toggleFalse: s } = (0, eg.e)(!0),
                    { containerRef: n, togglePlay: r } = ((e) => {
                        let t = (0, b.useRef)(null),
                            a = (0, aI.e)(),
                            {
                                sonataState: { isVHCoreRegistered: i },
                                fullscreenVideoPlayer: l,
                                settings: { isContentRestrictionInitialized: s },
                                modals: { disclaimerModal: n },
                                disclaimerModalState: r,
                                advert: o,
                            } = (0, N.g)(),
                            { from: c } = (0, eB.f)({ pageId: rg.b.VIDEO_PLAYER, contextId: l.state.contextId, contextType: ew.K.Various }),
                            d = (0, oz.X)(),
                            u = l.modal.isOpened,
                            { togglePlay: _ } = (0, e3.D)({
                                playContextParams: { contextData: { type: ew.K.Various, meta: { id: of.H.VARIOUS_CLIP_CONTEXT }, from: c }, loadContextMeta: !0 },
                                sonataState: l.state,
                                playbackId: rb.V.CLIP,
                            }),
                            m = (0, oV.l)({ entity: l.clipActive, callback: _, onReject: e, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 } });
                        return (
                            (0, b.useEffect)(() => {
                                let _ = t.current;
                                if (!_ || !a || !u || !s || !i) return;
                                let p = !1;
                                (l.setSonataStatusBeforeClipStart(), a.setVideoCoreContainer({ container: _, playbackId: rb.V.CLIP }));
                                let v = a.getState(rb.V.CLIP),
                                    x = { type: ew.K.Various, meta: { id: of.H.VARIOUS_CLIP_CONTEXT }, from: c };
                                a.setContext(
                                    { contextData: x, entitiesData: l.entitiesData, queueParams: { index: l.clipActiveIndex }, loadContextMeta: !1 },
                                    rb.V.CLIP,
                                ).then(() => {
                                    var t;
                                    if (!p && l.modal.isOpened) {
                                        if ((null == (t = v.queueState.currentEntity.value) ? void 0 : t.context.data) !== x)
                                            return void (n.isOpened && r.type === oH.Z.CONTENT_RESTRICTION ? r.setDisclaimerRejectHandler(e) : o.isAdvertShown || e());
                                        (l.setPlaybackReady(!0), o.isAdvertShown || m());
                                    }
                                });
                                let C = ((e) => {
                                    let t,
                                        a,
                                        { clipsState: i, contextData: l, fullscreenVideoPlayer: s, historyReplaceState: n } = e,
                                        r = i.queueState.currentEntity.onChange((e) => {
                                            if ((null == e ? void 0 : e.context.data) !== l) return;
                                            let t = e.entity.data.meta.id;
                                            if (t) {
                                                let e = (0, oW.z)(s.ids, s.ids.indexOf(Number(t)));
                                                (s.setClipIndex(e), n((0, oK.J)(s.ids, e)));
                                            }
                                            (s.state.setEntityMeta(e.entity), s.state.setContextType(l.type), s.state.setContextId(l.meta.id));
                                        }),
                                        o = i.playerState.status.onChange((e) => {
                                            e && s.state.setStatus(e);
                                        }),
                                        c = i.currentContext.onChange((e) => {
                                            (null == t || t(),
                                                null == a || a(),
                                                (t =
                                                    null == e
                                                        ? void 0
                                                        : e.availableActions.moveBackward.onChange((e) => {
                                                              s.state.setCanMoveBackward(!!e);
                                                          })),
                                                (a =
                                                    null == e
                                                        ? void 0
                                                        : e.availableActions.moveForward.onChange((e) => {
                                                              s.state.setCanMoveForward(!!e);
                                                          })));
                                        });
                                    return () => {
                                        (r(), o(), c(), null == t || t(), null == a || a());
                                    };
                                })({ clipsState: v, contextData: x, fullscreenVideoPlayer: l, historyReplaceState: d });
                                return () => {
                                    ((p = !0), C(), l.setPlaybackReady(!1), a.destroyVideoCore(rb.V.CLIP), l.isPlayingSonataStatusBeforeClipStart && a.resume());
                                };
                            }, [a, u, s, i, l, n, r, e, c, d, m, o.isAdvertShown]),
                            { containerRef: t, togglePlay: _ }
                        );
                    })(t);
                return (
                    (0, b.useEffect)(() => {
                        i.state.status === nv.MT.PLAYING && s();
                    }, [i.state.status, s]),
                    (0, C.jsxs)('div', {
                        className: oq().root,
                        children: [
                            (0, C.jsx)('div', {
                                onClick: i.isPlaybackReady ? r : void 0,
                                ref: n,
                                className: (0, ek.$)(oq().container, { [oq().container_adaptiveAspectRatio]: a }),
                            }),
                            (0, C.jsx)('div', {
                                className: (0, ek.$)(oq().loadingIndicator, { [oq().loadingIndicator_showed]: l }),
                                children: (0, C.jsx)(tq.y, { size: 'm' }),
                            }),
                        ],
                    })
                );
            });
            var o$ = a(73240),
                oG = a.n(o$);
            let oZ = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        {
                            advertBanners: {
                                banners: { topAdvertBanner: t },
                            },
                            fullscreenVideoPlayer: a,
                            modals: { disclaimerModal: i },
                        } = (0, N.g)(),
                        { defaultLayoutRef: l } = (0, T.g)(),
                        s = (0, b.useCallback)(() => {
                            window.history.back();
                        }, []),
                        n = (0, ou.p)(),
                        { notify: r } = (0, en.l)(),
                        o = (0, aI.e)(),
                        c = (0, tH.j)(),
                        [d] = a.ids,
                        [u, _] = (0, b.useState)(!1),
                        m = a.modal.isOpened,
                        p = (0, b.useCallback)(
                            (e) => {
                                if (u && !m && e.url === lf.Z.main.href) return oc(e);
                            },
                            [u, m],
                        );
                    (0, k.C)(p);
                    let v = (0, A.c)(() => {
                            let e = (0, od.q)(lv.K.IDS),
                                t = (0, od.q)(lv.K.ACTIVE_INDEX),
                                { clipIds: i, activeClipIndex: l } = (0, on.V)(e, t);
                            if (i.length) {
                                if ((a.setAnimationState(!1), a.modal.isOpened && a.isPlaybackReady)) {
                                    null == o || o.setEntityByIndex(l, rb.V.CLIP);
                                    return;
                                }
                                (a.setIds(i), a.setClipIndex(l), a.modal.open());
                            } else a.closeAndReset();
                        }),
                        x = (0, A.c)(() => {
                            if (a.modal.isOpened && !i.isOpened) {
                                if ((a.setAnimationState(!0), a.modal.close(), a.isOpenedFromMain)) {
                                    (n(lf.Z.main.href), _(!0), a.reset());
                                    return;
                                }
                                s();
                            }
                        });
                    (((e) => {
                        let {
                                fullscreenVideoPlayer: t,
                                advert: a,
                                modals: { disclaimerModal: i },
                            } = (0, N.g)(),
                            l = (0, aI.e)(),
                            s = (0, rp.z)(),
                            { entityMeta: n } = t.state,
                            r = (0, ov.K)((null == n ? void 0 : n.isRestrictedByContentSettings) ? null : n);
                        (0, b.useEffect)(() => {
                            if (a.isAdvertShown) {
                                null == s || s.disable(rm.M.VIDEO_PLAYER);
                                return;
                            }
                            t.modal.isOpened
                                ? (null == s || s.disable(rm.M.MAIN),
                                  null == s || s.enable(rm.M.MAIN, r_.l.TOGGLE_MUTE),
                                  null == s || s.enable(rm.M.MAIN, r_.l.INCREASE_VOLUME),
                                  null == s || s.enable(rm.M.MAIN, r_.l.DECREASE_VOLUME),
                                  null == s || s.enable(rm.M.VIDEO_PLAYER))
                                : (null == s || s.disable(rm.M.VIDEO_PLAYER), null == s || s.enable(rm.M.MAIN));
                        }, [s, t.modal.isOpened, a.isAdvertShown]);
                        let o = t.modal.isOpened && t.isPlaybackReady && !i.isOpened ? (null == l ? void 0 : l.getState(rb.V.CLIP)) : void 0;
                        ((0, b.useEffect)(
                            () => (
                                null == s || s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.CLOSE, e),
                                () => {
                                    null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.CLOSE);
                                }
                            ),
                            [e, s],
                        ),
                            (0, b.useEffect)(() => {
                                if (o)
                                    return (
                                        null == s ||
                                            s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.TOGGLE_PLAY, () => {
                                                null == l || l.togglePause(rb.V.CLIP);
                                            }),
                                        null == s || s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.LIKE, r),
                                        null == s ||
                                            s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.MOVE_FORWARD, async () => {
                                                var e;
                                                (null == (e = o.currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                                    (await (null == l ? void 0 : l.moveForward(rb.V.CLIP)));
                                            }),
                                        null == s ||
                                            s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.MOVE_BACKWARD, async () => {
                                                var e;
                                                (null == (e = o.currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                                    (await (null == l ? void 0 : l.moveBackward(rb.V.CLIP)));
                                            }),
                                        null == s ||
                                            s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.SLIDE_FORWARD, async () => {
                                                o.playerState.progress.value.duration && (await (null == l ? void 0 : l.slideForward(1, rb.V.CLIP)));
                                            }),
                                        null == s ||
                                            s.addShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.SLIDE_BACKWARD, async () => {
                                                o.playerState.progress.value.duration && (await (null == l ? void 0 : l.slideBackward(1, rb.V.CLIP)));
                                            }),
                                        () => {
                                            (null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.TOGGLE_PLAY),
                                                null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.LIKE),
                                                null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.MOVE_FORWARD),
                                                null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.MOVE_BACKWARD),
                                                null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.SLIDE_FORWARD),
                                                null == s || s.removeShortcutsListener(rm.M.VIDEO_PLAYER, r_.l.SLIDE_BACKWARD));
                                        }
                                    );
                            }, [s, r, l, o]));
                    })(x),
                        0 === a.ids.length && x(),
                        (0, b.useEffect)(
                            () => () => {
                                (a.reset(), t.setIsShowBanner(!0));
                            },
                            [a, t, t.setIsShowBanner],
                        ),
                        (0, b.useEffect)(() => {
                            a.modal.isOpened ? t.setIsShowBanner(!1) : t.setIsShowBanner(!0);
                        }, [a.modal.isOpened, t, t.setIsShowBanner]));
                    let h = (0, A.c)(() => {
                        (a.setAnimationState(!0), n(lf.Z.main.href), a.closeAndReset());
                    });
                    return (
                        (0, b.useEffect)(() => {
                            if (a.isNotFound || a.isSomethingWrong) {
                                x();
                                let t = a.modal.isOpened ? es.u.FULLSCREEN_ERROR : es.u.ERROR;
                                r((0, C.jsx)(er.h, { error: e({ id: 'error-messages.something-went-wrong' }) }), { containerId: t });
                            }
                        }, [a.isNotFound, a.isSomethingWrong, a.modal.isOpened, x, e, r]),
                        (0, b.useEffect)(
                            () => (
                                window.addEventListener('popstate', v),
                                () => {
                                    window.removeEventListener('popstate', v);
                                }
                            ),
                            [v],
                        ),
                        ((e) => {
                            let t = null == e ? void 0 : e.clips[0],
                                a = null == e ? void 0 : e.modal.isOpened,
                                i = null == e ? void 0 : e.isLoading,
                                l = (0, b.useCallback)(
                                    (e) => {
                                        if (a && t && !i)
                                            return op({
                                                clipMeta: ((e) => {
                                                    var t;
                                                    if (!e)
                                                        return {
                                                            clipId: 0,
                                                            title: '',
                                                            artists: [],
                                                            thumbnail: '',
                                                            previewUrl: '',
                                                            duration: 0,
                                                            disclaimers: [],
                                                            trackIds: [],
                                                        };
                                                    let a = [];
                                                    return (
                                                        (null == (t = e.disclaimers) ? void 0 : t.every((e) => (0, om.C)(e))) && (a = (0, o_.H)(e.disclaimers)),
                                                        {
                                                            clipId: e.clipId,
                                                            title: e.title,
                                                            thumbnail: e.thumbnail,
                                                            previewUrl: e.previewUrl,
                                                            duration: e.duration,
                                                            disclaimers: a,
                                                            version: e.version,
                                                            artists: e.artists.map((e) => {
                                                                let t = (0, L.N)(e),
                                                                    a = Number(t.id);
                                                                return { ...t, id: isNaN(a) ? 0 : a };
                                                            }),
                                                            trackIds: [],
                                                        }
                                                    );
                                                })(t),
                                                additional: e,
                                            });
                                    },
                                    [t, i, a],
                                );
                            (0, k.C)(l);
                        })(a),
                        (0, b.useEffect)(() => {
                            a.isNeededToLoad && a.modal.isOpened && d && a.getClips();
                        }, [a, a.isNeededToLoad, a.modal.isOpened, d]),
                        (0, C.jsx)(f.a, {
                            className: (0, ek.$)(oG().root, oG().important),
                            open: a.modal.isOpened,
                            onOpenChange: a.modal.onOpenChange,
                            onClose: x,
                            portalNode: l,
                            size: 'fullscreen',
                            placement: 'center',
                            showHeader: !1,
                            contentClassName: oG().modalContent,
                            closeOnOutsidePress: !1,
                            escapeKey: !1,
                            transitionDuration: 300 * !!a.withAnimation,
                            'data-test-id': Y.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_MODAL,
                            children: (0, C.jsxs)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.VideoScreen,
                                pageIdForFrom: rg.b.VIDEO_PLAYER,
                                mainObjectType: y.DomainObjectType.Video,
                                mainObjectId: void 0 !== d ? String(d) : void 0,
                                children: [
                                    (0, C.jsxs)('header', {
                                        className: oG().header,
                                        children: [
                                            (0, C.jsx)(q.t, {
                                                className: oG().closeButton,
                                                radius: 'round',
                                                color: 'secondary',
                                                size: 'm',
                                                icon: (0, C.jsx)(Q.t, { variant: 'arrowDown', size: 'xs' }),
                                                onClick: x,
                                                'aria-label': e({ id: 'interface-actions.close' }),
                                                'data-test-id': Y.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_CLOSE_BUTTON,
                                            }),
                                            (0, C.jsx)(av.N, {
                                                className: oG().logoLink,
                                                href: '/',
                                                onClick: h,
                                                'aria-label': e({ id: 'navigation.page-main' }),
                                                'data-test-id': Y.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_LABEL_BUTTON,
                                                children: (0, C.jsx)(Q.t, {
                                                    variant: 'musicLogoCenter'.concat(c),
                                                    className: oG()['logo_'.concat(c.toLocaleLowerCase())],
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, C.jsx)(oQ, { closeModal: x, withAdaptiveAspectRatio: !0 }),
                                    a.isPlaybackReady && (0, C.jsx)(oU, {}),
                                    (0, C.jsx)(l6.Notification, {
                                        className: oG().notification,
                                        enableMultiContainer: !0,
                                        containerId: es.u.FULLSCREEN_INFO,
                                        position: 'bottom-center',
                                    }),
                                    (0, C.jsx)(l6.Notification, {
                                        className: oG().notification,
                                        enableMultiContainer: !0,
                                        containerId: es.u.FULLSCREEN_ERROR,
                                        position: 'bottom-center',
                                    }),
                                ],
                            }),
                        })
                    );
                }),
                oX = (0, h.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, C.jsx)(oZ, {});
                });
            var oJ = a(31142),
                o0 = a.n(oJ),
                o1 = a(12077),
                o2 = a(44502),
                o4 = a.n(o2);
            let o3 = (e) => {
                let { className: t, artistId: a, artistName: i } = e;
                return (0, C.jsxs)(av.N, {
                    href: 'https://band.link/scanner?search='.concat(a, '&type=artist_id&service=yandex_music'),
                    className: (0, ek.$)(o4().root, t),
                    'data-test-id': Y.e8.content.ARTIST_ABOUT_BANDLINK_SCANNER,
                    children: [
                        (0, C.jsx)(Q.t, { className: o4().icon, variant: 'bandlink' }),
                        (0, C.jsxs)('div', {
                            className: o4().description,
                            children: [
                                (0, C.jsxs)('div', {
                                    className: o4().descriptionTitle,
                                    children: [
                                        (0, C.jsx)(eA.t, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'medium',
                                            className: o4().descriptionTitleText,
                                            children: (0, C.jsx)(eq.A, { id: 'artist.artist-in-playlists' }),
                                        }),
                                        (0, C.jsx)(Q.t, { variant: 'link', size: 'xxs', className: o4().descriptionTitleButton }),
                                    ],
                                }),
                                (0, C.jsx)(eA.t, { variant: 'div', size: 'l', weight: 'medium', className: o4().descriptionArtist, children: null != i ? i : '' }),
                            ],
                        }),
                    ],
                });
            };
            var o6 = a(84807),
                o8 = a(70810),
                o5 = a.n(o8);
            let o7 = (e) => {
                    var t;
                    let { link: a, artistName: i, shouldSendAnalyticsOnNavigate: l } = e,
                        { formatMessage: s } = (0, K.A)(),
                        n = (0, rw.S)(),
                        r = (0, o6.D)(),
                        o = (0, A.c)(() => {
                            var e;
                            l && n({ to: y.AppScreen.Link, deepLink: null != (e = a.url) ? e : void 0 });
                        });
                    return (0, C.jsx)('div', {
                        ref: r,
                        children: (0, C.jsx)(av.N, {
                            href: a.url,
                            className: o5().link,
                            target: '_blank',
                            'aria-label': s({ id: 'artist.artist-links-label' }, { artistName: i, linkName: a.title }),
                            onClick: o,
                            'data-test-id': Y.OA.artists.ARTIST_SOCIAL_LINK,
                            children: (0, C.jsx)(tw._, {
                                fit: 'contain',
                                className: o5().icon,
                                size: 100,
                                src: null != (t = a.imgUrl) ? t : void 0,
                                fallbackIconVariant: 'site',
                                fallbackIconSize: 'xs',
                                withAvatarReplace: !0,
                            }),
                        }),
                    });
                },
                o9 = (e) => {
                    let { links: t, artistName: a, shouldSendAnalyticsOnNavigate: i } = e;
                    return (0, C.jsx)('div', {
                        className: o5().root,
                        'data-test-id': Y.e8.content.ARTIST_ABOUT_SOCIAL_LINKS,
                        children: t.map((e, t) =>
                            (0, C.jsx)(
                                eG.B,
                                {
                                    objectType: y.DomainObjectType.Link,
                                    objectId: String(e.url),
                                    objectPosX: t + 1,
                                    objectPosY: 1,
                                    children: (0, C.jsx)(o7, { link: e, artistName: a, shouldSendAnalyticsOnNavigate: i }, e.url),
                                },
                                e.url,
                            ),
                        ),
                    });
                };
            var ce = a(61898),
                ct = a.n(ce);
            let ca = (e) => {
                let { lastMonthListeners: t, lastMonthListenersDelta: a } = e,
                    i = (0, b.useMemo)(() => {
                        let e = (0, C.jsx)('br', {});
                        if (0 === a) return (0, C.jsx)(eq.A, { id: 'artist.stats-same-listeners-per-month', values: { br: e } });
                        let t = (0, C.jsx)(eA.t, {
                            variant: 'span',
                            className: (0, ek.$)({ [ct().statsNumber_positive]: a > 0, [ct().statsNumber_negative]: a < 0 }),
                            size: 'l',
                            weight: 'medium',
                            children: Math.abs(a).toLocaleString('ru'),
                        });
                        return a > 0
                            ? (0, C.jsx)(eq.A, { id: 'artist.stats-more-listeners-per-month', values: { number: t, br: e, nbsp: '\xa0' } })
                            : (0, C.jsx)(eq.A, { id: 'artist.stats-less-listeners-per-month', values: { number: t, br: e, nbsp: '\xa0' } });
                    }, [a]);
                return (0, C.jsxs)('div', {
                    'data-test-id': Y.e8.content.ARTIST_ABOUT_STATS,
                    children: [
                        (0, C.jsx)(eA.t, {
                            variant: 'div',
                            className: ct().title,
                            size: 'l',
                            weight: 'medium',
                            'data-test-id': Y.e8.content.ARTIST_ABOUT_STATS_TITLE,
                            children: (0, C.jsx)(eq.A, { id: 'artist.stats-listeners-per-month' }),
                        }),
                        (0, C.jsx)(eo.t, {
                            size: 'xxl',
                            variant: 'div',
                            className: ct().count,
                            'data-test-id': Y.e8.content.ARTIST_ABOUT_STATS_COUNT,
                            children: t.toLocaleString('ru'),
                        }),
                        (0, C.jsx)(eA.t, {
                            variant: 'div',
                            className: ct().stats,
                            size: 'l',
                            weight: 'medium',
                            'data-test-id': Y.e8.content.ARTIST_ABOUT_STATS_DYNAMIC,
                            children: i,
                        }),
                    ],
                });
            };
            var ci = a(63028),
                cl = a.n(ci);
            let cs = (0, h.PA)((e) => {
                let { covers: t } = e,
                    { formatMessage: a } = (0, K.A)(),
                    {
                        modals: { imageSliderModal: i, artistAboutModal: l },
                    } = (0, N.g)(),
                    s = t.slice(0, 1),
                    n = t.length - 2 + 1,
                    r = (0, A.c)((e) => () => {
                        (l.close(), i.openImages({ images: t, initialSlideIndex: e }));
                    });
                return (0, C.jsxs)('div', {
                    className: cl().root,
                    'data-test-id': Y.e8.content.ARTIST_ABOUT_IMAGE_SLIDER,
                    children: [
                        s.map((e, t) =>
                            (0, C.jsx)(
                                q.t,
                                {
                                    className: cl().button,
                                    onClick: r(t),
                                    'aria-label': a({ id: 'slider.view-artist-covers' }),
                                    'data-test-id': Y.e8.content.ARTIST_ABOUT_IMAGE_SLIDER_BUTTON,
                                    children: (0, C.jsx)(tw._, { fit: 'contain', className: cl().image, src: e, size: 400, withAvatarReplace: !0 }),
                                },
                                t,
                            ),
                        ),
                        t[1] &&
                            (0, C.jsxs)(q.t, {
                                className: cl().button,
                                onClick: r(1),
                                'aria-label': a({ id: 'slider.view-artist-covers' }),
                                'data-test-id': Y.e8.content.ARTIST_ABOUT_IMAGE_SLIDER_BUTTON,
                                children: [
                                    (0, C.jsx)(tw._, { fit: 'contain', className: cl().image, src: t[1], size: 400, withAvatarReplace: !0 }),
                                    (0, C.jsx)('div', {
                                        className: cl().moreCovers,
                                        children: (0, C.jsx)(eA.t, {
                                            variant: 'span',
                                            className: cl().moreCoversText,
                                            size: 'm',
                                            weight: 'medium',
                                            children: (0, C.jsx)(eq.A, { id: 'slider.images-left-count', values: { imagesLeft: n } }),
                                        }),
                                    }),
                                ],
                            }),
                    ],
                });
            });
            var cn = a(69824),
                cr = a.n(cn);
            let co = (0, h.PA)(() => {
                var e, t, a, i, l, s, n, r;
                let { formatMessage: o } = (0, K.A)(),
                    {
                        modals: { artistAboutModal: c },
                    } = (0, N.g)(),
                    { state: d, setState: u } = (0, eg.e)(!1),
                    _ = ((e) => {
                        let { formatMessage: t } = (0, K.A)();
                        return t(e === o1.o.COMPOSER ? { id: 'entity-names.composer' } : { id: 'entity-names.singer' });
                    })(c.artistType);
                return (0, C.jsxs)('div', {
                    className: cr().root,
                    children: [
                        c.isResolved &&
                            (0, C.jsxs)('header', {
                                className: cr().header,
                                'data-test-id': Y.e8.content.ARTIST_ABOUT_HEADER,
                                children: [
                                    (0, C.jsx)(eA.t, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: cr().subtitle,
                                        'data-test-id': Y.e8.content.ARTIST_ABOUT_HEADER_SUBTITLE,
                                        children: _,
                                    }),
                                    (0, C.jsx)(eo.t, {
                                        size: 'xxl',
                                        variant: 'div',
                                        className: cr().title,
                                        'data-test-id': Y.e8.content.ARTIST_ABOUT_HEADER_TITLE,
                                        children: null == (e = c.artist) ? void 0 : e.name,
                                    }),
                                ],
                            }),
                        c.description &&
                            (0, C.jsx)(eb.K, {
                                moreText: o({ id: 'track-modal.read-more' }),
                                className: cr().descriptionWrapper,
                                buttonClassName: cr().readMoreButton,
                                buttonProps: { 'data-test-id': Y.e8.content.ARTIST_ABOUT_DESCRIPTION_READ_MORE_BUTTON },
                                open: d,
                                onOpenChange: u,
                                lineClamp: 7,
                                withFade: !0,
                                'data-test-id': Y.e8.content.ARTIST_ABOUT_DESCRIPTION,
                                children: (0, C.jsx)(
                                    eA.t,
                                    {
                                        variant: 'div',
                                        className: cr().description,
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': Y.e8.content.ARTIST_ABOUT_DESCRIPTION_TEXT,
                                        children: c.description,
                                    },
                                    null == (t = c.artist) ? void 0 : t.getKey('description'),
                                ),
                            }),
                        c.isArtistStatsAvailable &&
                            (0, C.jsx)(ca, { lastMonthListeners: null != (n = c.lastMonthListeners) ? n : 0, lastMonthListenersDelta: c.lastMonthListenersDelta }),
                        c.isResolved &&
                            (0, C.jsx)(o3, {
                                className: cr().bandlinkScanner,
                                artistId: null == (a = c.artist) ? void 0 : a.id,
                                artistName: null == (i = c.artist) ? void 0 : i.name,
                            }),
                        c.links &&
                            (null == (l = c.links) ? void 0 : l.length) > 0 &&
                            (0, C.jsx)(o9, { links: c.links, artistName: null != (r = null == (s = c.artist) ? void 0 : s.name) ? r : '' }),
                        c.covers && c.covers.length > 0 && (0, C.jsx)(cs, { covers: c.covers }),
                    ],
                });
            });
            var cc = a(24352),
                cd = a.n(cc);
            let cu = () =>
                    (0, C.jsxs)('div', {
                        className: cd().root,
                        children: [(0, C.jsx)(ev.W, { className: cd().entityName }), (0, C.jsx)(ev.W, { className: cd().title }), (0, C.jsx)(ef.q, { count: 4 })],
                    }),
                c_ = (0, h.PA)(() => {
                    let { formatMessage: e } = (0, K.A)(),
                        { notify: t } = (0, en.l)(),
                        { contentRef: a } = (0, T.g)(),
                        {
                            modals: { artistAboutModal: i },
                            settings: { isMobile: l },
                        } = (0, N.g)();
                    (0, b.useEffect)(() => {
                        i.isRejected &&
                            (t((0, C.jsx)(er.h, { error: e({ id: 'artist-errors.error-during-loading-artist-info' }) }), { containerId: es.u.ERROR }), i.close());
                    }, [i, i.isRejected, e, t]);
                    let s = (0, tC.L)(() => (i.isLoading ? (0, C.jsx)(cu, {}) : (0, C.jsx)(co, {})));
                    return (0, C.jsxs)(f.a, {
                        placement: l ? 'default' : 'right',
                        size: l ? 'fullscreen' : 'fitContent',
                        open: i.modal.isOpened,
                        onClose: i.close,
                        contentClassName: o0().modalContent,
                        headerClassName: o0().header,
                        className: o0().root,
                        overlayClassName: o0().overlay,
                        onOpenChange: i.onOpenChange,
                        labelClose: e({ id: 'interface-actions.close' }),
                        portalNode: l ? null : a,
                        showHeader: !1,
                        'data-test-id': Y.Xk.artist.ARTIST_ABOUT_MODAL,
                        children: [
                            (0, C.jsx)(q.t, {
                                radius: 'round',
                                color: 'secondary',
                                size: 'xxs',
                                icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                className: o0().closeButton,
                                onClick: i.close,
                                'aria-label': e({ id: 'interface-actions.close' }),
                                'data-test-id': Y.Xk.artist.ARTIST_ABOUT_MODAL_CLOSE_BUTTON,
                            }),
                            s,
                        ],
                    });
                });
            var cm = a(23299),
                cp = a(416),
                cv = a(11940),
                cx = a(41907),
                cC = a.n(cx);
            let ch = (0, h.PA)((e) => {
                var t, a, i, l, s, n, r;
                let { modal: o } = e,
                    { formatMessage: c } = (0, K.A)(),
                    { communication: d } = (0, N.g)(),
                    u = null == (t = o.modalItem) ? void 0 : t.content.isModal,
                    _ = null == (a = o.modalItem) ? void 0 : a.content.advDisclaimer,
                    [m, p] = (0, b.useState)(!1),
                    v = (0, b.useMemo)(() => {
                        var e;
                        return null == (e = o.modalItem)
                            ? void 0
                            : e.content.buttons.map((e) => {
                                  var t;
                                  return (0, C.jsx)(
                                      cp.t,
                                      {
                                          screenId: null == (t = o.modalItem) ? void 0 : t.screenId,
                                          anchorId: o.anchorId,
                                          button: e,
                                          buttonSize: 'default',
                                          buttonClassName: cC().button,
                                          textClassName: cC().buttonText,
                                          hide: o.close,
                                          feedbackToken: o.modalItem ? o.modalItem.feedbackToken : null,
                                      },
                                      e.text,
                                  );
                              });
                    }, [o]),
                    x = (0, b.useMemo)(() => {
                        let e = { bg: {}, title: {}, text: {}, disclaimer: {} };
                        if (!o.modalItem) return e;
                        let { bgUrl: t, bgUrlLarge: a, bgColor: i, titleColor: l, textColor: s, disclaimerColor: n } = o.modalItem.content;
                        return (
                            t && (e.bg['--bg-url'] = 'url("'.concat(t, '")')),
                            a && (e.bg['--bg-url-large'] = 'url("'.concat(a, '")')),
                            i && (e.bg.backgroundColor = i),
                            l && (e.title.color = l),
                            s && (e.text.color = s),
                            n && (e.disclaimer['--disclaimer-color'] = n),
                            e
                        );
                    }, [o]),
                    h = (0, b.useCallback)(() => {
                        (o.modalItem &&
                            o.modalItem.content.closeActionId &&
                            d.action(o.modalItem.anchorId, o.modalItem.screenId, o.modalItem.content.closeActionId, o.modalItem.feedbackToken),
                            o.close());
                    }, [o, d]),
                    y = (0, b.useMemo)(() => {
                        var e;
                        if (null == (e = o.modalItem) ? void 0 : e.content.logoUrl)
                            return (0, C.jsx)(tw._, {
                                className: cC().image,
                                withAvatarReplace: !0,
                                withFallback: !1,
                                src: o.modalItem.content.logoUrl,
                                withAspectRatio: !0,
                                size: 400,
                                fit: 'cover',
                            });
                    }, [o]),
                    g = (0, b.useMemo)(() => {
                        var e;
                        return (
                            (null == (e = o.modalItem) ? void 0 : e.content.disclaimer) &&
                            (0, cv.r)(o.modalItem.content.disclaimer, av.N, { className: cC().disclaimerLink, style: x.disclaimer, target: '_blank' })
                        );
                    }, [o, x]);
                return (0, C.jsxs)(f.a, {
                    style: x.bg,
                    className: (0, ek.$)(cC().root, u ? cC().root_modal : cC().root_fullscreen),
                    headerClassName: cC().modalHeader,
                    contentClassName: cC().modalContent,
                    header:
                        y &&
                        (0, C.jsx)('div', {
                            className: (0, ek.$)(cC().imageWrapper, cC().imageWrapper_header),
                            'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_HEADER_LOGO,
                            children: y,
                        }),
                    open: o.isOpened,
                    onOpenChange: o.onOpenChange,
                    onClose: h,
                    closeOnOutsidePress: !1,
                    size: u ? 'fitContent' : 'fullscreen',
                    overlayColor: u ? 'full' : 'transparent',
                    placement: 'center',
                    labelClose: c({ id: 'interface-actions.close' }),
                    customCloseButton: (0, C.jsx)(
                        q.t,
                        {
                            radius: 'round',
                            size: 'xxs',
                            icon: (0, C.jsx)(Q.t, { className: cC().closeButtonIcon, variant: 'close', size: 'xxs' }),
                            onClick: h,
                            'aria-label': c({ id: 'interface-actions.close' }),
                            className: cC().closeButton,
                            withHover: !1,
                            'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_CLOSE_CROSS_BUTTON,
                        },
                        ''.concat(null == (i = o.modalItem) ? void 0 : i.anchorId, '-').concat(null == (l = o.modalItem) ? void 0 : l.content.closeActionId),
                    ),
                    'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL,
                    children: [
                        (0, C.jsxs)('div', {
                            className: cC().container,
                            children: [
                                (0, C.jsxs)('div', {
                                    className: cC().wrapper,
                                    children: [
                                        y &&
                                            (0, C.jsx)('div', {
                                                className: (0, ek.$)(cC().imageWrapper, cC().imageWrapper_content),
                                                'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_CONTENT_LOGO,
                                                children: y,
                                            }),
                                        (null == (s = o.modalItem) ? void 0 : s.content.title) &&
                                            (0, C.jsx)(eo.t, {
                                                className: cC().title,
                                                style: x.title,
                                                size: 'xl',
                                                weight: 'black',
                                                variant: 'h1',
                                                lineClamp: 3,
                                                'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_TITLE_TEXT,
                                                children: o.modalItem.content.title,
                                            }),
                                        (null == (n = o.modalItem) ? void 0 : n.content.text) &&
                                            (0, C.jsx)(eo.t, {
                                                className: cC().text,
                                                style: x.text,
                                                size: 'xs',
                                                variant: 'h2',
                                                lineClamp: 4,
                                                'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_CONTENT_TEXT,
                                                children: o.modalItem.content.text,
                                            }),
                                        (0, C.jsx)(tR.r, {
                                            page: tB.l.MUSIC_DEEPLINK_SCREEN,
                                            places: [tD.R.TOP_BUTTON],
                                            children: (0, C.jsx)('div', { className: cC().buttons, children: v }),
                                        }),
                                    ],
                                }),
                                (0, C.jsxs)('div', {
                                    className: cC().disclaimerWrapper,
                                    style: x.disclaimer,
                                    children: [
                                        (0, C.jsx)(eA.t, {
                                            className: cC().disclaimer,
                                            type: 'text',
                                            variant: 'div',
                                            size: 'xs',
                                            weight: 'normal',
                                            'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_DISCLAIMER,
                                            children: g,
                                        }),
                                        _ &&
                                            (0, C.jsxs)(cm.n, {
                                                placement: u ? 'top' : 'top-start',
                                                open: m,
                                                onOpenChange: p,
                                                offsetOptions: 8,
                                                transform: !1,
                                                children: [
                                                    (0, C.jsxs)(q.t, {
                                                        variant: 'text',
                                                        color: 'secondary',
                                                        withHover: !1,
                                                        withRipple: !1,
                                                        className: (0, ek.$)(
                                                            cC().advDisclaimerTrigger,
                                                            u ? cC().advDisclaimerTrigger_modal : cC().advDisclaimerTrigger_fullscreen,
                                                        ),
                                                        'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                        children: [
                                                            (0, C.jsx)(eq.A, { id: 'ads.ad' }),
                                                            (0, C.jsx)(Q.t, { variant: 'moreOutlined', size: u ? 'xxxs' : 'xxs' }),
                                                        ],
                                                    }),
                                                    (0, C.jsx)(cm.t, {
                                                        className: cC().advDisclaimerPopover,
                                                        children: (0, C.jsx)(eA.t, {
                                                            className: cC().advDisclaimerText,
                                                            variant: 'p',
                                                            type: 'text',
                                                            size: 'xs',
                                                            weight: 'medium',
                                                            'data-test-id': Y.Kq.communicationModal.COMMUNICATION_MODAL_ADV_DISCLAIMER_TEXT,
                                                            children: _,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        !u && (null == (r = o.modalItem) ? void 0 : r.content.withShadow) && (0, C.jsx)('div', { className: cC().gradientOverlay }),
                    ],
                });
            });
            a(21867);
            var cy = a(41792),
                cg = a.n(cy);
            let cb = (0, h.PA)(() => {
                var e, t, a, i;
                let {
                        settings: { isMobile: l },
                        modals: { imageSliderModal: s },
                    } = (0, N.g)(),
                    { formatMessage: n } = (0, K.A)(),
                    { contentRef: r } = (0, T.g)(),
                    o = (0, rp.z)(),
                    c = (0, b.useRef)(null),
                    [d, u] = (0, b.useState)(!0),
                    [_, m] = (0, b.useState)(!1),
                    [p, v] = (0, b.useState)(0),
                    x = (null != (i = null == (e = s.images) ? void 0 : e.length) ? i : 0) > 1,
                    h = (0, A.c)(() => {
                        var e;
                        null == (e = c.current) || e.swiper.slideNext();
                    }),
                    y = (0, A.c)(() => {
                        var e;
                        null == (e = c.current) || e.swiper.slidePrev();
                    }),
                    g = (0, A.c)((e) => {
                        (u(e.isBeginning), m(e.isEnd), v(e.activeIndex));
                    });
                return (
                    (0, b.useEffect)(() => {
                        setTimeout(() => {
                            var e, t, a;
                            (null == (e = c.current) ? void 0 : e.swiper) &&
                                (u(0 === c.current.swiper.activeIndex),
                                m(c.current.swiper.activeIndex === (null != (a = null == (t = s.images) ? void 0 : t.length) ? a : 0) - 1),
                                v(c.current.swiper.activeIndex));
                        });
                    }, [null == (t = s.images) ? void 0 : t.length, l]),
                    (0, b.useEffect)(() => {
                        s.modal.isOpened
                            ? (null == o || o.disable(rm.M.MAIN, r_.l.CLOSE),
                              null == o || o.disable(rm.M.MAIN, r_.l.SLIDE_BACKWARD),
                              null == o || o.disable(rm.M.MAIN, r_.l.SLIDE_FORWARD),
                              null == o || o.enable(rm.M.IMAGE_SLIDER, r_.l.CLOSE))
                            : (null == o || o.disable(rm.M.IMAGE_SLIDER, r_.l.CLOSE),
                              null == o || o.enable(rm.M.MAIN, r_.l.CLOSE),
                              null == o || o.enable(rm.M.MAIN, r_.l.SLIDE_BACKWARD),
                              null == o || o.enable(rm.M.MAIN, r_.l.SLIDE_FORWARD));
                    }, [o, s.modal.isOpened]),
                    (0, b.useEffect)(
                        () => (
                            null == o ||
                                o.addShortcutsListener(rm.M.IMAGE_SLIDER, r_.l.CLOSE, () => {
                                    s.modal.isOpened && s.close();
                                }),
                            () => {
                                (null == o || o.removeShortcutsListener(rm.M.IMAGE_SLIDER, r_.l.CLOSE),
                                    null == o || o.disable(rm.M.IMAGE_SLIDER, r_.l.CLOSE),
                                    null == o || o.enable(rm.M.MAIN, r_.l.CLOSE),
                                    null == o || o.enable(rm.M.MAIN, r_.l.SLIDE_BACKWARD),
                                    null == o || o.enable(rm.M.MAIN, r_.l.SLIDE_FORWARD),
                                    s.close());
                            }
                        ),
                        [o, s],
                    ),
                    (0, C.jsxs)(f.a, {
                        className: (0, ek.$)(cg().root, { [cg().root_mobile]: l }),
                        contentClassName: cg().modalContent,
                        open: s.modal.isOpened,
                        size: l ? 'fullscreen' : 'fitContent',
                        placement: 'center',
                        showHeader: !1,
                        isMobile: l,
                        onClose: s.close,
                        escapeKey: !1,
                        onOpenChange: s.modal.onOpenChange,
                        portalNode: l ? null : r,
                        withAnimation: !s.modal.isOpened,
                        'data-test-id': Y.e8.imageSlider.IMAGE_SLIDER_MODAL,
                        children: [
                            (0, C.jsx)('div', {
                                className: cg().leftArrowWrapper,
                                children:
                                    x &&
                                    (0, C.jsx)(q.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, C.jsx)(Q.t, { variant: 'arrowLeft', size: 'xxs' }),
                                        onClick: y,
                                        disabled: d,
                                        'aria-label': n({ id: 'slider.prev-image' }),
                                        'data-test-id': Y.e8.imageSlider.IMAGE_SLIDER_MODAL_PREV_SLIDE_BUTTON,
                                    }),
                            }),
                            (0, C.jsx)('div', {
                                className: cg().rightArrowWrapper,
                                children:
                                    x &&
                                    (0, C.jsx)(q.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, C.jsx)(Q.t, { variant: 'arrowRight', size: 'xxs' }),
                                        onClick: h,
                                        disabled: _,
                                        'aria-label': n({ id: 'slider.next-image' }),
                                        'data-test-id': Y.e8.imageSlider.IMAGE_SLIDER_MODAL_NEXT_SLIDE_BUTTON,
                                    }),
                            }),
                            (0, C.jsx)(q.t, {
                                radius: 'round',
                                color: 'secondary',
                                size: 'xxs',
                                icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                className: cg().closeButton,
                                onClick: s.close,
                                'aria-label': n({ id: 'slider.close-image-modal' }),
                                'data-test-id': Y.e8.imageSlider.IMAGE_SLIDER_MODAL_CLOSE_BUTTON,
                            }),
                            (0, C.jsx)('div', {
                                className: cg().content,
                                children: (0, C.jsx)(n_.RC, {
                                    initialSlide: s.initialSlideIndex,
                                    className: cg().slider,
                                    wrapperClass: cg().wrapper,
                                    ref: c,
                                    onActiveIndexChange: g,
                                    a11y: { enabled: !0, containerMessage: n({ id: 'slider.image-slider-modal' }) },
                                    pagination: { dynamicBullets: !0, dynamicMainBullets: 4 },
                                    modules: [nu.dK, nu.s3],
                                    keyboard: !0,
                                    children:
                                        null == (a = s.images)
                                            ? void 0
                                            : a.map((e, t) => {
                                                  var a, i;
                                                  let l = ((e, t) => e >= t - 5 && e <= t + 5)(t, p) ? e : void 0;
                                                  return (0, C.jsxs)(
                                                      n_.qr,
                                                      {
                                                          className: cg().slide,
                                                          'data-test-id': Y.e8.imageSlider.IMAGE_SLIDER_MODAL_SLIDE,
                                                          children: [
                                                              (0, C.jsx)(tw._, {
                                                                  fit: 'contain',
                                                                  className: (0, ek.$)(cg().image, { [cg().image_loading]: !s.isImageLoaded(l) }),
                                                                  src: l,
                                                                  size: s.sizeImage,
                                                                  tabIndex: t === p ? 0 : -1,
                                                                  'aria-roledescription': n({ id: 'slider.slide' }),
                                                                  'aria-label': n(
                                                                      { id: 'slider.image-counter' },
                                                                      { index: t + 1, count: null != (i = null == (a = s.images) ? void 0 : a.length) ? i : 0 },
                                                                  ),
                                                                  onLoadBySrc: s.setImageIsLoaded,
                                                                  withLoadingIndicator: !1,
                                                                  withSrcSet: !1,
                                                                  withAvatarReplace: !0,
                                                                  withAspectRatio: s.withAspectRatio,
                                                              }),
                                                              t === p &&
                                                                  (0, C.jsx)('div', {
                                                                      className: (0, ek.$)(cg().loadingIndicator, {
                                                                          [cg().loadingIndicator_showed]: !s.isImageLoaded(l),
                                                                      }),
                                                                      children: (0, C.jsx)(tq.y, { size: 'm' }),
                                                                  }),
                                                          ],
                                                      },
                                                      t,
                                                  );
                                              }),
                                }),
                            }),
                        ],
                    })
                );
            });
            var cA = a(46372),
                cf = a(81217),
                cT = a(30664),
                cN = a(6489),
                cj = a.n(cN);
            let cL = (e) => {
                    let { title: t, description: a, withSubtitle: i } = e;
                    return (0, C.jsxs)('div', {
                        className: cj().root,
                        children: [
                            (0, C.jsx)(eo.t, {
                                variant: 'h1',
                                size: 'l',
                                weight: 'bold',
                                className: (0, ek.$)(cj().title, { [cj().title_withSubtitle]: i }),
                                dangerouslySetInnerHTML: { __html: (0, et.ky)(t) },
                                'data-test-id': Y.Kq.multivibe.MULTIVIBE_MODAL_TITLE,
                            }),
                            i &&
                                (0, C.jsx)(eA.t, {
                                    variant: 'div',
                                    type: 'entity',
                                    size: 'l',
                                    weight: 'medium',
                                    className: cj().subtitle,
                                    children: (0, C.jsx)(eq.A, { id: 'multivibe.modal-subtitle' }),
                                }),
                            (0, C.jsx)(eA.t, {
                                variant: 'div',
                                type: 'text',
                                size: 'l',
                                weight: 'medium',
                                className: cj().description,
                                dangerouslySetInnerHTML: { __html: (0, et.ky)(a) },
                                'data-test-id': Y.Kq.multivibe.MULTIVIBE_MODAL_DESCRIPTION,
                            }),
                        ],
                    });
                },
                cS = (0, h.PA)((e) => {
                    let { roomId: t, onClose: a } = e,
                        { formatMessage: i } = (0, K.A)(),
                        { initCopyVibeRoomInviteLink: l } = (0, cA.r)({ onSuccess: a }),
                        s = (0, rG.D)(),
                        n = (0, A.c)(() => {
                            s({ actionType: y.ActionType.Copied, userInteractionType: y.UserInteractionType.Tap });
                            let { copy: e } = l();
                            e(t);
                        });
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (0, C.jsx)(cT.t, { src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a58b7c30bdb737c087aeab4/%%' }),
                            (0, C.jsx)(cL, { title: i({ id: 'multivibe.only-member-modal-title' }), description: i({ id: 'multivibe.only-member-modal-description' }) }),
                            (0, C.jsx)(q.t, {
                                color: 'primary',
                                size: 'default',
                                onClick: n,
                                radius: 'xxxl',
                                isBlock: !0,
                                'data-test-id': Y.Kq.multivibe.MULTIVIBE_COPY_LINK_BUTTON,
                                children: i({ id: 'interface-actions.copy-link' }),
                            }),
                            (0, C.jsx)(cf.j, {}),
                        ],
                    });
                }),
                ck = (0, h.PA)((e) => {
                    let { roomId: t } = e,
                        { multivibe: a } = (0, N.g)(),
                        { disabledRoomInfoModal: i } = a;
                    return ((0, rT.u)(), (0, C.jsx)(cS, { roomId: t, onClose: i.close }));
                });
            var cI = a(47225),
                cE = a.n(cI);
            let cM = (0, h.PA)((e) => {
                    let {
                            modalModel: t,
                            children: a,
                            header: i,
                            ariaLabel: l,
                            closeButtonDataTestId: s,
                            className: n,
                            contentClassName: r,
                            headerClassName: o,
                            closeOnOutsidePress: c,
                            'data-test-id': d,
                        } = e,
                        {
                            settings: { isMobile: u },
                        } = (0, N.g)(),
                        { contentRef: _ } = (0, T.g)(),
                        { formatMessage: m } = (0, K.A)();
                    return (0, C.jsx)(f.a, {
                        'aria-label': l,
                        className: (0, ek.$)(cE().root, n),
                        contentClassName: (0, ek.$)(cE().content, r),
                        header: i,
                        headerClassName: (0, ek.$)(cE().header, o),
                        size: 'fitContent',
                        placement: u ? 'default' : 'right',
                        portalNode: u ? void 0 : _,
                        isMobile: u,
                        enableSwipe: u,
                        closeOnOutsidePress: c,
                        withOverlay: !0,
                        overlayColor: 'transparent',
                        labelClose: m({ id: 'interface-actions.close' }),
                        open: t.isOpened,
                        onOpenChange: t.onOpenChange,
                        onClose: t.close,
                        showHeader: !0,
                        closeButtonProps: u ? { hidden: !0 } : void 0,
                        closeButtonDataTestId: s,
                        'data-test-id': d,
                        children: a,
                    });
                }),
                cP = (e) => {
                    let { modalModel: t, children: a } = e;
                    return (0, C.jsx)(cM, {
                        modalModel: t,
                        closeButtonDataTestId: Y.Kq.multivibe.MULTIVIBE_MODAL_CLOSE_BUTTON,
                        'data-test-id': Y.Kq.multivibe.MULTIVIBE_MODAL,
                        children: a,
                    });
                },
                cw = (0, h.PA)((e) => {
                    let { roomId: t } = e,
                        { multivibe: a } = (0, N.g)(),
                        { resetDisabledRoomId: i, disabledRoomInfoModal: l } = a;
                    return (
                        (0, b.useEffect)(() => () => i(), [i]),
                        (0, C.jsx)(cP, {
                            modalModel: l,
                            children: (0, C.jsx)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.MultivibeUnifiedScreen,
                                pageIdForFrom: rg.b.MULTIVIBE_UNIFIED_SCREEN,
                                pageStyle: y.PageStyles.Sheet,
                                pagePlacement: y.PagePlacements.Bottom,
                                children: (0, C.jsx)(e$.F, {
                                    blockId: '',
                                    blockType: '',
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, C.jsx)(ck, { roomId: t }),
                                }),
                            }),
                        })
                    );
                });
            var cO = a(73531);
            let cR = (0, h.PA)((e) => {
                let { onLinkCreateSuccess: t } = e,
                    { formatMessage: a } = (0, K.A)();
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(cT.t, { src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a58b7c40bdb737c087aeab5/%%' }),
                        (0, C.jsx)(cL, {
                            title: a({ id: 'multivibe.invite-modal-invalid-title' }),
                            description: a({ id: 'multivibe.invite-modal-invalid-description' }),
                        }),
                        (0, C.jsx)(cO.M, { isBlock: !0, title: a({ id: 'multivibe.invite-modal-invalid-button-text' }), onSuccess: t }),
                        (0, C.jsx)(cf.j, {}),
                    ],
                });
            });
            var cB = a(21646),
                cD = a(47964);
            let cF = (0, h.PA)((e) => {
                let { seeds: t } = e,
                    { formatMessage: a } = (0, K.A)(),
                    { screen: i } = (0, cB.j)(),
                    l = null == i ? void 0 : i.pageIdForFrom,
                    s = (0, eQ.g)(),
                    { togglePlay: n, isPlaying: r } = (0, cD.B)({ seeds: t, pageIdForFrom: l, blockIdForFrom: y.EntityTypes.Multiwave }),
                    o = (0, A.c)(() => {
                        (r || s(), n());
                    });
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(cT.t, {}),
                        (0, C.jsx)(cL, { title: a({ id: 'multivibe.enabled-room-modal-title' }), description: a({ id: 'multivibe.enabled-room-modal-description' }) }),
                        (0, C.jsx)(q.t, {
                            color: 'primary',
                            size: 'default',
                            onClick: o,
                            radius: 'xxxl',
                            isBlock: !0,
                            'data-test-id': Y.Kq.multivibe.MULTIVIBE_PLAY_ROOM_BUTTON,
                            children: a({ id: 'multivibe.enabled-room-modal-button-text' }),
                        }),
                        (0, C.jsx)(cf.j, {}),
                    ],
                });
            });
            var cU = a(21377),
                cV = a(27506),
                cH = a(50550),
                cz = a.n(cH);
            let cW = (0, h.PA)((e) => {
                let { room: t, member: a } = e,
                    { formatMessage: i } = (0, K.A)(),
                    { enterVibeRoom: l, isPending: s } = ((e) => {
                        var t, a;
                        let { room: i } = e,
                            { multivibe: l } = (0, N.g)(),
                            { notify: s } = (0, en.l)(),
                            { formatMessage: n } = (0, K.A)(),
                            { screen: r } = (0, cB.j)(),
                            o = null == r ? void 0 : r.pageIdForFrom,
                            c = (0, eQ.g)(),
                            { resetContext: d, isPlaying: u } = (0, cD.B)({
                                seeds: null != (a = null == (t = i.wave) ? void 0 : t.seeds) ? a : [],
                                pageIdForFrom: o,
                                blockIdForFrom: y.EntityTypes.Multiwave,
                            }),
                            [_, m] = (0, b.useState)(!1),
                            p = (0, b.useRef)(!1);
                        return {
                            enterVibeRoom: (0, A.c)(async () => {
                                if (p.current) return;
                                (m(!0), (p.current = !0));
                                let e = await l.enterRoom({ roomId: i.id }),
                                    t = l.duplicateRoomId;
                                if ((t && e === cV.F.ERROR && l.errorName === cU.z.ROOM_DUPLICATION && (e = await l.enterRoom({ roomId: t })), e === cV.F.ERROR))
                                    s((0, C.jsx)(er.h, { error: n({ id: 'error-messages.error-during-action' }) }), { containerId: es.u.ERROR });
                                else {
                                    var a, r;
                                    let e = l.invitationRoom,
                                        t = null != (r = null == e || null == (a = e.wave) ? void 0 : a.seeds) ? r : [];
                                    (await d(t), u || c());
                                }
                                (m(!1), (p.current = !1));
                            }),
                            isPending: _,
                        };
                    })({ room: t }),
                    n = (0, A.c)(() => l()),
                    { name: r, cover: o } = a;
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)('div', {
                            className: cz().imageContainer,
                            children: (0, C.jsx)(cT.t, {
                                src: o.uri,
                                className: (0, ek.$)(cz().multivibeCover, cz().guestAvatar),
                                imageClassName: cz().multivibeAvatar,
                                withSrcSet: !1,
                                withAspectRatio: !1,
                                withTopSpace: !1,
                            }),
                        }),
                        (0, C.jsx)(cL, {
                            title: i({ id: 'multivibe.invite-modal-valid-title' }, { name: r }),
                            description: i({ id: 'multivibe.invite-modal-valid-description' }),
                        }),
                        (0, C.jsx)(q.t, {
                            color: 'primary',
                            size: 'default',
                            onClick: n,
                            disabled: s,
                            spinner: s ? (0, C.jsx)(tq.y, { size: 'xs' }) : void 0,
                            radius: 'xxxl',
                            isBlock: !0,
                            'data-test-id': Y.Kq.multivibe.MULTIVIBE_JOIN_ROOM_BUTTON,
                            children: i({ id: 'multivibe.invite-modal-valid-button-text' }),
                        }),
                        (0, C.jsx)(cf.j, {}),
                    ],
                });
            });
            var cK = a(1500);
            let cY = (0, h.PA)((e) => {
                let { onButtonClick: t } = e,
                    { formatMessage: a } = (0, K.A)();
                return (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(cT.t, {}),
                        (0, C.jsx)(cL, { title: a({ id: 'multivibe.invite-modal-draft-title' }), description: a({ id: 'multivibe.invite-modal-draft-description' }) }),
                        (0, C.jsx)(cK.m, { onButtonClick: t }),
                        (0, C.jsx)(cf.j, {}),
                    ],
                });
            });
            var cq = a(8962);
            let cQ = (0, h.PA)((e) => {
                    var t, a;
                    let { children: i } = e,
                        { multivibe: l, vibe: s } = (0, N.g)(),
                        { invitationRoom: n, inviteModal: r, isGetRoomByIdLoading: o } = l;
                    (0, rT.u)();
                    let c = ((e) => {
                        var t, a;
                        let { sonataState: i, vibe: l } = (0, N.g)();
                        return i.isVibeContext && (0, cq._)(null != (a = null == (t = l.meta) ? void 0 : t.seeds) ? a : [], e) && i.isPlaying;
                    })(null != (a = null == n || null == (t = n.wave) ? void 0 : t.seeds) ? a : []);
                    return ((0, b.useEffect)(() => {
                        c && r.close();
                    }, [c, r]),
                    o || s.isApplying || c)
                        ? (0, C.jsx)('div', { className: cz().spinnerWrapper, children: (0, C.jsx)(tq.y, { size: 'xl' }) })
                        : i;
                }),
                c$ = (0, h.PA)(() => {
                    var e, t;
                    let { multivibe: a, user: i } = (0, N.g)(),
                        { inviteModal: l, invitationRoom: s } = a,
                        n = l.close,
                        r = null != (t = null == s || null == (e = s.wave) ? void 0 : e.seedsId) ? t : '',
                        { blockType: o, content: c } = (0, tC.L)(() => {
                            var e, t;
                            if (!s) return { blockType: y.EntityTypes.MultivibeInvalidInvitation, content: (0, C.jsx)(cR, { onLinkCreateSuccess: n }) };
                            let { isDraft: a, isDisabled: l, isEnabled: r, owner: o, members: c } = s,
                                d = o.uid && o.uid === i.puid,
                                u = c[0],
                                _ = o.isActive ? o : u,
                                m = (null == _ ? void 0 : _.uid) && _.uid === i.puid,
                                p = null != (t = null == (e = s.wave) ? void 0 : e.seeds) ? t : [];
                            return r
                                ? { blockType: y.EntityTypes.MultivibeAlreadyExists, content: (0, C.jsx)(cF, { seeds: p }) }
                                : a && d
                                  ? { blockType: y.EntityTypes.MultivibePendingInvitation, content: (0, C.jsx)(cY, { onButtonClick: n }) }
                                  : a && !d && o
                                    ? { blockType: y.EntityTypes.MultivibeAcceptingInvitation, content: (0, C.jsx)(cW, { room: s, member: o }) }
                                    : l && m
                                      ? { blockType: y.EntityTypes.MultivibeAlone, content: (0, C.jsx)(cS, { roomId: s.id, onClose: n }) }
                                      : l && !m && _
                                        ? { blockType: y.EntityTypes.MultivibeAcceptingInvitation, content: (0, C.jsx)(cW, { room: s, member: _ }) }
                                        : { blockType: y.EntityTypes.MultivibeInvalidInvitation, content: (0, C.jsx)(cR, { onLinkCreateSuccess: n }) };
                        });
                    return (0, C.jsx)(cP, {
                        modalModel: l,
                        children: (0, C.jsx)(g.a, {
                            shouldTrackIncomingDeeplink: !1,
                            pageId: y.AppScreen.MultivibeUnifiedScreen,
                            pageIdForFrom: rg.b.MULTIVIBE_UNIFIED_SCREEN,
                            pageStyle: y.PageStyles.Sheet,
                            pagePlacement: y.PagePlacements.Bottom,
                            children: (0, C.jsx)(e$.F, {
                                blockId: '',
                                blockType: o,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, C.jsx)(eG.B, {
                                    objectId: r,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    objectType: y.DomainObjectType.Wave,
                                    children: (0, C.jsx)(cQ, { children: c }),
                                }),
                            }),
                        }),
                    });
                });
            var cG = a(45958),
                cZ = a.n(cG);
            let cX = (0, h.PA)(() => {
                    let { multivibe: e } = (0, N.g)(),
                        { formatMessage: t } = (0, K.A)(),
                        { promoModal: a } = e;
                    return (
                        (0, rT.u)(),
                        (0, C.jsxs)(C.Fragment, {
                            children: [
                                (0, C.jsx)(cT.t, {
                                    src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a4e4cb644dcec5277bcec98/%%',
                                    className: cZ().imageWrapper,
                                    size: 400,
                                    withTopSpace: !1,
                                }),
                                (0, C.jsx)(cL, {
                                    title: t({ id: 'multivibe.promo-modal-title' }),
                                    description: t({ id: 'multivibe.promo-modal-description' }),
                                    withSubtitle: !0,
                                }),
                                (0, C.jsx)(cO.M, { isBlock: !0, title: t({ id: 'interface-actions.copy-link' }), onSuccess: a.close }),
                                (0, C.jsx)(cf.j, {}),
                            ],
                        })
                    );
                }),
                cJ = (0, h.PA)(() => {
                    let { multivibe: e } = (0, N.g)(),
                        { promoModal: t } = e;
                    return (0, C.jsx)(cP, {
                        modalModel: t,
                        children: (0, C.jsx)(g.a, {
                            shouldTrackIncomingDeeplink: !1,
                            pageId: y.AppScreen.MultivibeSendingInvitationScreen,
                            pageIdForFrom: rg.b.MULTIVIBE_SENDING_INVITATION_SCREEN,
                            pageStyle: y.PageStyles.Sheet,
                            pagePlacement: y.PagePlacements.Bottom,
                            children: (0, C.jsx)(e$.F, { blockId: '', blockType: '', blockPosX: 1, blockPosY: 1, objectsCount: 1, children: (0, C.jsx)(cX, {}) }),
                        }),
                    });
                });
            var c0 = a(88623),
                c1 = a(21944),
                c2 = a(71594);
            let c4 = (e, t) => (c2.s.test(e) ? e : 0 === e.trim().length ? ''.concat(t, 'px') : ''.concat(Math.max(Number(e), t), 'px'));
            var c3 = a(639),
                c6 = a.n(c3);
            let c8 = (e) => {
                let { closeToast: t } = e;
                return (0, C.jsx)(l7.$, {
                    closeToast: t,
                    cover: (0, C.jsx)(Q.t, { className: c6().icon, size: 'xs', variant: 'chain' }),
                    message: (0, C.jsx)(eA.t, {
                        className: c6().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, C.jsx)(eq.A, { id: 'notifications-info.html-code-copied' }),
                    }),
                    coverRadius: 's',
                });
            };
            var c5 = a(19051),
                c7 = a.n(c5);
            let c9 = (0, h.PA)((e) => {
                let { entity: t } = e,
                    { formatMessage: a } = (0, K.A)(),
                    { language: i } = (0, tT.h)(),
                    { notify: l } = (0, en.l)(),
                    { fullscreenPlayer: s } = (0, N.g)();
                (0, b.useEffect)(() => {
                    t.setListenMessage((e) => a({ id: 'share.iframe-listen' }, { html: e }));
                }, [t, a]);
                let n = (0, A.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        t.setWidth(a);
                    }),
                    r = (0, A.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        !c2.s.test(a) && (0 === a.length || Number.isNaN(Number(a)) || Number(a) < c1.JQ) && t.setWidth(String(c1.JQ));
                    }),
                    o = (0, A.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        t.setHeight(a);
                    }),
                    c = (0, A.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        !c2.s.test(a) && (0 === a.length || Number.isNaN(Number(a)) || Number(a) < c1.IR) && t.setHeight(String(c1.IR));
                    }),
                    d = { width: c4(t.width, c1.JQ), height: c4(t.height, c1.IR) },
                    u = t.iframeUri.replace(c1.bL, i),
                    _ = t.iframeCode.replace(c1.bL, i),
                    m = (0, A.c)(async () => {
                        (await window.navigator.clipboard.writeText(_), l((0, C.jsx)(c8, {}), { containerId: s.isOpened ? es.u.FULLSCREEN_INFO : es.u.INFO }));
                    });
                return (0, C.jsxs)('div', {
                    className: c7().root,
                    'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR,
                    children: [
                        (0, C.jsxs)('form', {
                            className: c7().controls,
                            children: [
                                (0, C.jsxs)('div', {
                                    className: c7().settings,
                                    children: [
                                        (0, C.jsx)(c0.t, {
                                            containerClassName: c7().sizeInputContainer,
                                            size: 'xxxs',
                                            value: t.width,
                                            variant: 'secondary',
                                            pattern: '^\\d+(px|%)?$',
                                            min: c1.JQ,
                                            required: !0,
                                            onChange: n,
                                            onBlur: r,
                                            'aria-label': a({ id: 'share.iframe-editor-width' }),
                                            'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR_WIDTH_INPUT,
                                        }),
                                        (0, C.jsx)(Q.t, { size: 'xs', variant: 'close' }),
                                        (0, C.jsx)(c0.t, {
                                            containerClassName: c7().sizeInputContainer,
                                            size: 'xxxs',
                                            value: t.height,
                                            pattern: '^\\d+(px|%)?$',
                                            variant: 'secondary',
                                            min: c1.IR,
                                            required: !0,
                                            onChange: o,
                                            onBlur: c,
                                            'aria-label': a({ id: 'share.iframe-editor-height' }),
                                            'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR_HEIGHT_INPUT,
                                        }),
                                    ],
                                }),
                                (0, C.jsx)(c0.t, {
                                    inputClassName: c7().iframeCodeInput,
                                    containerClassName: c7().iframeCodeInputContainer,
                                    type: 'text',
                                    size: 'xxxs',
                                    variant: 'secondary',
                                    value: _,
                                    required: !0,
                                    readOnly: !0,
                                    'aria-label': a({ id: 'share.iframe-editor-code' }),
                                    'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR_CODE_INPUT,
                                }),
                                (0, C.jsx)(q.t, {
                                    color: 'primary',
                                    className: c7().copyButton,
                                    size: 'l',
                                    radius: 'xxxl',
                                    onClick: m,
                                    'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR_COPY_BUTTON,
                                    children: (0, C.jsx)(eA.t, {
                                        type: 'text',
                                        variant: 'div',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        children: (0, C.jsx)(eq.A, { id: 'share.iframe-copy' }),
                                    }),
                                }),
                            ],
                        }),
                        (0, C.jsx)('div', {
                            className: c7().iframeContainer,
                            style: d,
                            'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_EDITOR_PREVIEW,
                            children: (0, C.jsx)('iframe', { className: c7().iframe, src: u, title: a({ id: 'share.iframe-editor-preview' }) }),
                        }),
                    ],
                });
            });
            var de = a(81472),
                dt = a.n(de);
            let da = (0, h.PA)(() => {
                let {
                        shareIframe: e,
                        settings: { isMobile: t },
                    } = (0, N.g)(),
                    { formatMessage: a } = (0, K.A)();
                return e.entity
                    ? (0, C.jsx)(f.a, {
                          className: dt().root,
                          contentClassName: dt().content,
                          open: e.modal.isOpened,
                          onOpenChange: e.modal.onOpenChange,
                          placement: t ? 'default' : 'center',
                          size: 'fitContent',
                          title: a({ id: 'share.iframe-modal-title' }),
                          labelClose: a({ id: 'interface-actions.close' }),
                          onClose: e.closeModal,
                          overlayColor: 'full',
                          'data-test-id': Y.Kq.shareIframe.SHARE_IFRAME_MODAL,
                          closeButtonDataTestId: Y.Kq.shareIframe.SHARE_IFRAME_MODAL_CLOSE_BUTTON,
                          children: (0, C.jsx)(c9, { entity: e.entity }),
                      })
                    : null;
            });
            var di = a(43966),
                dl = a(87587),
                ds = a.n(dl),
                dn = a(19388),
                dr = a(1401),
                dc = a(37383),
                dd = a(45347),
                du = a(25555),
                d_ = a(55750),
                dm = a(52726),
                dp = a(63955),
                dv = a(27344),
                dx = a(48627),
                dC = a.n(dx);
            let dh = (0, h.PA)((e) => {
                    let { agentCoverUri: t } = e,
                        { lumen: a } = (0, N.g)(),
                        i = a.isEnabled;
                    return (
                        (0, b.useEffect)(() => {
                            i && a.isNeededToLoad && a.getData();
                        }, [i, a]),
                        (0, C.jsx)(dv.N, { agentCoverUri: t, className: dC().image, blurredClassName: dC().image_blurred, fit: 'cover' })
                    );
                }),
                dy = (0, h.PA)((e) => {
                    let { vibe: t } = e,
                        { formatMessage: a } = (0, K.A)(),
                        {
                            user: i,
                            freeAccess: l,
                            paywall: s,
                            slam: n,
                            sharedVibe: r,
                            vibe: { isApplying: o },
                            settings: { isMobile: c },
                        } = (0, N.g)(),
                        { isLikeEnabled: d } = t,
                        { notify: u } = (0, en.l)(),
                        { togglePlay: _ } = (0, cD.B)({ seeds: [...t.seeds] }),
                        { solidColor: m } = (0, d_.x)(),
                        p = (0, dc.s)();
                    (0, rT.u)();
                    let v = (0, o6.D)(),
                        x = (0, eQ.g)(),
                        h = (0, rG.D)(),
                        g = (0, rw.S)(),
                        f = (0, tC.L)(() => {
                            if (t.isQ2V) {
                                var e;
                                return (0, C.jsx)(dh, { agentCoverUri: null == (e = t.agent) ? void 0 : e.cover.uri });
                            }
                            return t.agent ? (0, C.jsx)(dd.s, { agent: t.agent, className: ds().agentView }) : null;
                        }),
                        T = (0, A.c)(() => {
                            if (i.isAuthorized && !o) {
                                if (l.isVibeStartRestricted) return void s.openModal();
                                (x(), _().catch(() => void 0), r.vibe === t && r.modal.close());
                            }
                        }),
                        j = (0, du.I)({
                            action: async () =>
                                !!i.hasPlus &&
                                !!d &&
                                !t.isLiked &&
                                !n.networkStatus.isOffline &&
                                !n.isOfflineModeEnabled &&
                                (h({ actionType: y.ActionType.Like, userInteractionType: y.UserInteractionType.Tap }),
                                (await t.toggleLike()) === dn.f.OK &&
                                    (r.vibe === t && r.modal.close(), c && u((0, C.jsx)(dr.T, { vibe: t }), { containerId: es.u.INFO }), !0)),
                            notification: (0, C.jsx)(dr.T, { vibe: t }),
                        }),
                        L = (0, A.c)(() => {
                            if (i.isAuthorized && i.hasPlus) return j();
                        }),
                        S = (0, A.c)((e) => {
                            e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (g({ to: y.AppScreen.CollectionWavesScreen }), r.modal.close());
                        }),
                        k = (0, b.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: t } = e;
                                return (0, C.jsx)(q.t, {
                                    color: 'primary',
                                    size: 'default',
                                    radius: 'xxxl',
                                    isBlock: !0,
                                    disabled: o,
                                    onClick: t ? void 0 : T,
                                    'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_LISTEN_BUTTON,
                                    children: a({ id: 'player-actions.listen' }),
                                });
                            },
                            [a, T, o],
                        ),
                        I = (0, tC.L)(() =>
                            i.isAuthorized
                                ? (0, C.jsx)(dm.S, {
                                      isEnabled: !o && l.isVibeStartRestricted,
                                      placement: 'top',
                                      textVariant: 'vibe',
                                      vibeTextVariant: t.stationType,
                                      renderChildren: k,
                                  })
                                : (0, C.jsx)(dp.Z, { isEnabled: !o, placement: 'top', textVariant: 'vibe', vibeTextVariant: t.stationType, renderChildren: k }),
                        ),
                        E = (0, b.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: t } = e;
                                return (0, C.jsx)(q.t, {
                                    color: 'secondary',
                                    size: 'default',
                                    radius: 'xxxl',
                                    isBlock: !0,
                                    disabled: !d,
                                    onClick: t ? void 0 : L,
                                    'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_ADD_COLLECTION_BUTTON,
                                    children: a({ id: 'interface-actions.add-to-collection' }),
                                });
                            },
                            [a, L, d],
                        ),
                        M = (0, tC.L)(() =>
                            i.isAuthorized && t.isLiked
                                ? (0, C.jsx)(av.N, {
                                      className: ds().collectionLink,
                                      href: lf.Z.collectionVibes.href,
                                      onClick: S,
                                      'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_GO_TO_COLLECTION_LINK,
                                      children: a({ id: 'interface-actions.go-to-collection' }),
                                  })
                                : i.isAuthorized
                                  ? (0, C.jsx)(dm.S, { isEnabled: d && !i.hasPlus, placement: 'top', textVariant: 'collectionFreemium', renderChildren: E })
                                  : (0, C.jsx)(dp.Z, { isEnabled: d, placement: 'top', textVariant: 'addToCollection', renderChildren: E }),
                        ),
                        P = (0, tC.L)(() => {
                            var e;
                            return t.isQ2V
                                ? { '--glow-color': m || p['--q2v-glow-color'] }
                                : { '--glow-color': (null == (e = t.agent) ? void 0 : e.cover.color) || void 0 };
                        });
                    return (0, C.jsxs)('div', {
                        className: ds().root,
                        ref: v,
                        children: [
                            f && (0, C.jsx)('div', { className: ds().agent, style: P, 'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL_AGENT, children: f }),
                            (0, C.jsxs)('div', {
                                className: ds().text,
                                children: [
                                    (0, C.jsx)(eo.t, {
                                        variant: 'h1',
                                        size: 'l',
                                        weight: 'bold',
                                        'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL_TITLE,
                                        children: t.title,
                                    }),
                                    (0, C.jsx)(eA.t, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL_DESCRIPTION,
                                        children: a({ id: 'shared-vibe.modal-description' }),
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('div', { className: ds().actions, children: [I, M] }),
                        ],
                    });
                }),
                dg = (0, h.PA)(() => {
                    let {
                        sharedVibe: e,
                        settings: { isMobile: t },
                    } = (0, N.g)();
                    return e.vibe
                        ? (0, C.jsx)(
                              g.a,
                              {
                                  shouldTrackIncomingDeeplink: !1,
                                  pageId: y.AppScreen.ShareScreen,
                                  mainObjectType: y.DomainObjectType.Wave,
                                  mainObjectId: e.modal.isOpened ? e.vibe.seedsId : void 0,
                                  children: (0, C.jsx)(e$.F, {
                                      blockId: e1.U.SHARED_VIBE,
                                      blockType: e1.U.SHARED_VIBE,
                                      blockPosX: 1,
                                      blockPosY: 1,
                                      objectsCount: 1,
                                      children: (0, C.jsx)(eG.B, {
                                          objectType: y.DomainObjectType.Wave,
                                          objectId: e.vibe.seedsId,
                                          objectPosX: 1,
                                          objectPosY: 1,
                                          children: (0, C.jsx)(cM, {
                                              className: ds().modal,
                                              header: e.isNdaLabelEnabled ? (0, C.jsx)(di.g, {}) : void 0,
                                              headerClassName: ds().header,
                                              modalModel: e.modal,
                                              closeOnOutsidePress: !t,
                                              ariaLabel: e.vibe.title,
                                              closeButtonDataTestId: Y.Kq.sharedVibe.SHARED_VIBE_MODAL_CLOSE_BUTTON,
                                              'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL,
                                              children: (0, C.jsx)(dy, { vibe: e.vibe }),
                                          }),
                                      }),
                                  }),
                              },
                              e.viewKey,
                          )
                        : null;
                });
            var db = a(90420);
            let dA = { src: '/_next/static/media/unavailable.354f4109.webp' };
            var df = a(40131),
                dT = a.n(df);
            let dN = (0, h.PA)(() => {
                let { formatMessage: e } = (0, K.A)(),
                    {
                        user: t,
                        sharedVibe: { unavailableModal: a },
                        freeAccess: i,
                        paywall: l,
                        vibe: s,
                        settings: { isMobile: n },
                    } = (0, N.g)(),
                    { contentRef: r } = (0, T.g)(),
                    { resetContext: o } = (0, cD.B)({ seeds: [db.M1] }),
                    c = (0, A.c)(async () => {
                        if (t.isAuthorized && !s.isApplying) {
                            if (i.isVibeStartRestricted) return void l.openModal();
                            (await o(), a.close());
                        }
                    });
                return (0, C.jsxs)(f.a, {
                    'aria-label': e({ id: 'shared-vibe.unavailable-title' }),
                    className: dT().root,
                    contentClassName: dT().content,
                    headerClassName: dT().header,
                    size: 'fitContent',
                    placement: n ? 'default' : 'right',
                    portalNode: n ? void 0 : r,
                    isMobile: n,
                    enableSwipe: n,
                    closeOnOutsidePress: !n,
                    withOverlay: !0,
                    overlayColor: 'transparent',
                    labelClose: e({ id: 'interface-actions.close' }),
                    open: a.isOpened,
                    onOpenChange: a.onOpenChange,
                    onClose: a.close,
                    showHeader: !0,
                    closeButtonProps: n ? { hidden: !0 } : void 0,
                    closeButtonDataTestId: Y.Kq.sharedVibe.SHARED_VIBE_MODAL_CLOSE_BUTTON,
                    'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL,
                    children: [
                        (0, C.jsx)(tw._, { src: dA.src, alt: '', fit: 'contain', className: dT().image }),
                        (0, C.jsxs)('div', {
                            className: dT().text,
                            children: [
                                (0, C.jsx)(eo.t, {
                                    variant: 'h1',
                                    size: 'l',
                                    weight: 'bold',
                                    'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL_TITLE,
                                    children: e({ id: 'shared-vibe.unavailable-title' }),
                                }),
                                (0, C.jsx)(eA.t, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 'l',
                                    weight: 'medium',
                                    'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_MODAL_DESCRIPTION,
                                    children: e({ id: 'shared-vibe.unavailable-description' }),
                                }),
                            ],
                        }),
                        (0, C.jsx)('div', {
                            className: dT().actions,
                            children: (0, C.jsx)(q.t, {
                                color: 'primary',
                                size: 'default',
                                radius: 'xxxl',
                                isBlock: !0,
                                disabled: !t.isAuthorized || s.isApplying,
                                onClick: c,
                                'data-test-id': Y.Kq.sharedVibe.SHARED_VIBE_LISTEN_BUTTON,
                                children: e({ id: 'shared-vibe.listen-my-vibe' }),
                            }),
                        }),
                    ],
                });
            });
            var dj = a(58660),
                dL = a.n(dj);
            let dS = (e) => {
                    let t = e.value.trim().length;
                    return ('number' == typeof e.minLength && !!(t < e.minLength)) || ('number' == typeof e.maxLength && !!(t > e.maxLength));
                },
                dk = (0, h.PA)((e) => {
                    let { open: t, title: a, content: i, onClose: l, onChange: s } = e,
                        {
                            settings: { isMobile: n },
                        } = (0, N.g)(),
                        { formatMessage: r } = (0, K.A)(),
                        [o, c] = (0, b.useState)(i),
                        [d, u] = (0, b.useState)(!1),
                        _ = (0, b.useCallback)(
                            (e) => (t) => {
                                let a = t.target.value,
                                    i = o.find((t) => t.key === e);
                                (i && (i.value = a), c([...o]), u(!1));
                            },
                            [o],
                        ),
                        m = (0, b.useCallback)(
                            (e) => {
                                e || l();
                            },
                            [l],
                        ),
                        p = (0, b.useCallback)(() => {
                            if (o.some(dS)) return void u(!0);
                            s(o);
                        }, [s, o]),
                        v = (0, b.useMemo)(
                            () =>
                                o.map((e) => {
                                    let t = _(e.key),
                                        a = d && dS(e);
                                    return (0, C.jsxs)(
                                        'div',
                                        {
                                            className: dL().field,
                                            children: [
                                                (0, C.jsx)(eA.t, { variant: 'div', size: 'm', className: dL().label, children: e.title }),
                                                (0, C.jsx)(c0.t, {
                                                    value: e.value,
                                                    containerClassName: (0, ek.$)(dL().input, { [dL().input_error]: a }),
                                                    placeholder: e.title,
                                                    onChange: t,
                                                    minLength: e.minLength,
                                                    maxLength: e.maxLength,
                                                    'data-test-id': Y.e8.ugc.UGC_EDIT_MODAL_FIELD_INPUT,
                                                }),
                                            ],
                                        },
                                        e.key,
                                    );
                                }),
                            [_, d, o],
                        );
                    return (0, C.jsxs)(f.a, {
                        size: 'fitContent',
                        placement: n ? 'default' : 'center',
                        open: t,
                        onOpenChange: m,
                        className: dL().root,
                        contentClassName: dL().modalContent,
                        showHeader: !1,
                        closeOnOutsidePress: !1,
                        isMobile: n,
                        'data-test-id': Y.e8.ugc.UGC_EDIT_MODAL,
                        overlayColor: 'full',
                        children: [
                            (0, C.jsxs)('div', {
                                className: dL().header,
                                children: [
                                    (0, C.jsx)(eo.t, { variant: 'h4', size: 'm', weight: 'bold', className: dL().title, children: a }),
                                    (0, C.jsx)(q.t, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, C.jsx)(Q.t, { variant: 'close', size: 'xxs' }),
                                        onClick: l,
                                        'aria-label': r({ id: 'ugc.close-edit-popup' }),
                                        'data-test-id': Y.e8.ugc.UGC_EDIT_MODAL_CLOSE_BUTTON,
                                    }),
                                ],
                            }),
                            (0, C.jsxs)('div', {
                                className: dL().content,
                                children: [
                                    v,
                                    (0, C.jsxs)('div', {
                                        className: dL().buttons,
                                        children: [
                                            (0, C.jsx)(q.t, {
                                                radius: 'xxxl',
                                                color: 'secondary',
                                                size: n ? 'l' : 'm',
                                                className: dL().button,
                                                onClick: l,
                                                'data-test-id': Y.e8.ugc.UGC_EDIT_MODAL_CANCEL_BUTTON,
                                                children: (0, C.jsx)(eq.A, { id: 'interface-actions.cancel' }),
                                            }),
                                            (0, C.jsx)(q.t, {
                                                radius: 'xxxl',
                                                color: 'primary',
                                                size: n ? 'l' : 'm',
                                                className: dL().button,
                                                onClick: p,
                                                children: (0, C.jsx)(eq.A, { id: 'interface-actions.save' }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var dI = (function (e) {
                return ((e.TITLE = 'title'), (e.ARTIST = 'artist'), e);
            })({});
            let dE = (0, h.PA)(() => {
                let {
                        modals: { ugcTrackEditModal: e },
                        fullscreenPlayer: t,
                    } = (0, N.g)(),
                    { notify: a } = (0, en.l)(),
                    { formatMessage: i } = (0, K.A)(),
                    l = (0, b.useMemo)(
                        () => [
                            { key: dI.TITLE, title: i({ id: 'track-modal.track-name' }), value: e.trackTitle, minLength: 1, maxLength: 200 },
                            { key: dI.ARTIST, title: i({ id: 'entity-names.singer' }), value: e.trackArtist, minLength: 0, maxLength: 200 },
                        ],
                        [i, e.trackArtist, e.trackTitle],
                    ),
                    s = (0, A.c)(async (l) => {
                        let { title: s, artist: n } = ((e) => {
                            var t, a;
                            let i = null == (t = e.find((e) => e.key === dI.TITLE)) ? void 0 : t.value,
                                l = null == (a = e.find((e) => e.key === dI.ARTIST)) ? void 0 : a.value;
                            return { title: (i = i ? i.trim() : ''), artist: (l = l ? l.trim() : '') };
                        })(l);
                        (e.track &&
                            (await e.track.changeTrackInfo(s, n)) === cV.F.ERROR &&
                            a((0, C.jsx)(er.h, { error: i({ id: 'ugc.editing-failed' }) }), { containerId: t.isOpened ? es.u.FULLSCREEN_ERROR : es.u.ERROR }),
                            e.close());
                    });
                return e.modal.isOpened
                    ? (0, C.jsx)(dk, { open: e.modal.isOpened, title: i({ id: 'entity-names.track' }), content: l, onClose: e.close, onChange: s })
                    : null;
            });
            var dM = a(38501);
            let dP = null,
                dw = [],
                dO = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === dP)
                        return void dw.push((e) => {
                            e.add(...t);
                        });
                    dP.add(...t);
                },
                dR = 'google-adwords',
                dB = '10983745785',
                dD = [aP.KZ, aP.UZ, aP.KG, aP.AZ, aP.AM, aP.GE, aP.TR];
            var dF = a(11899),
                dU = a(74591),
                dV = a(46474),
                dH = a(23703);
            let dz = null,
                dW = (0, h.PA)((e) => {
                    let {
                            className: t,
                            target: a,
                            silent: i,
                            serviceSessionId: l,
                            tariffOfferName: s,
                            offersBatchId: n,
                            offersPositionIds: r,
                            onLoad: o,
                            onSuccess: c,
                            onError: d,
                            onClose: u,
                        } = e,
                        _ = (0, b.useRef)(null),
                        { theme: m } = (0, tj.W)(),
                        { pwTools: p } = (0, dH.q)(),
                        v = (() => {
                            let { albumCPA: e } = (0, N.g)(),
                                { getClidFromQuery: t, checkIsValidClid: a } = (0, dV.I)();
                            return (0, b.useCallback)(async () => {
                                let i = t();
                                if (!i || !e.albumId) return;
                                let { parsedClid: l, queryClid: s } = i;
                                if ((l && (await e.getCpa({ albumId: l.albumId })), a(e.cpa, e.albumId))) return s;
                            }, [e, t, a]);
                        })(),
                        x = (0, A.c)((e) => {
                            'purchase_data' === e.type && (null == c || c());
                        }),
                        h = (0, A.c)(() => {
                            null == d || d();
                        }),
                        y = (0, A.c)(() => {
                            null == u || u();
                        }),
                        g = (0, A.c)((e) => {
                            'loaded' === e.data.status && (null == o || o());
                        }),
                        f = (0, b.useCallback)(async () => {
                            if (!p || !_.current) return;
                            let { lang: e, mode: t, platform: o, widgetServiceName: c, authMethod: d } = p.options;
                            if (!dz)
                                try {
                                    dz = await p.loadManager();
                                } catch (e) {
                                    y();
                                    return;
                                }
                            dz.send({
                                type: 'init',
                                options: {
                                    lang: e,
                                    mode: t,
                                    platform: o,
                                    widgetServiceName: c,
                                    authMethod: d,
                                    silent: i,
                                    usePlusHost: !0,
                                    theme: m,
                                    onSuccess: x,
                                    onError: h,
                                    onReport: g,
                                    onClose: y,
                                },
                            });
                            let u = {
                                    target: a,
                                    eventSessionId: l,
                                    tariffOfferName: s,
                                    offersBatchId: n,
                                    offersPositionIds: r,
                                    targetNode: _.current,
                                    isTarifficator: !0,
                                },
                                C = await v();
                            (null !== C && (u.clid = C), dz.send({ type: 'open', options: u }));
                        }, [m, p, a, i, s, l, n, r, x, h, g, y, v]);
                    return (
                        (0, b.useEffect)(
                            () => (
                                f(),
                                () => {
                                    null == dz || dz.send({ type: 'close' });
                                }
                            ),
                            [f],
                        ),
                        (0, C.jsx)('div', { className: t, ref: _ })
                    );
                });
            var dK = a(98876),
                dY = a.n(dK);
            let dq = (0, h.PA)(() => {
                let { paymentWidgetModal: e, advert: t } = (0, N.g)(),
                    a = (0, X.N)().get(Z.vg),
                    { state: i, toggleTrue: l } = (0, eg.e)(!1),
                    s = (() => {
                        let { user: e } = (0, N.g)(),
                            { add: t } = (() => {
                                let [e, t] = (0, b.useState)(null !== dP);
                                return {
                                    init: (0, b.useCallback)(() => {
                                        var a, i;
                                        void 0 === (null == (a = window) ? void 0 : a.Ya.yanalytics) ||
                                            e ||
                                            ((dP = window.Ya.yanalytics),
                                            t(!0),
                                            (i = dP),
                                            dw.forEach((e) => {
                                                e(i);
                                            }),
                                            (dw = []));
                                    }, [e]),
                                    add: dO,
                                };
                            })(),
                            [a, i] = (0, b.useState)(!1);
                        return (
                            (0, b.useEffect)(() => {
                                void 0 !== e.account.data.geoRegionIso &&
                                    dD.includes(e.account.data.geoRegionIso) &&
                                    (t({ alias: dR, action: 'init', params: { provider: 'google-adwords', id: 'AW-'.concat(dB) } }), i(!0));
                            }, [e.account.data.geoRegionIso, t]),
                            {
                                track: (0, b.useCallback)(
                                    (e) => {
                                        a && t({ alias: dR, action: 'track', params: { id: dB, ...e } });
                                    },
                                    [a, t],
                                ),
                            }
                        );
                    })();
                (0, b.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                );
                let n = (0, b.useCallback)(() => {
                        (e.setStatus(dU.c.SUCCESS), s.track({ label: dF.em }), a.reachGoal(dF.l8));
                    }, [e, s, a]),
                    r = (0, b.useCallback)(() => {
                        (e.onModalOpenChange(!1), e.reset());
                    }, [e]),
                    o = (0, b.useCallback)(() => {
                        e.setStatus(dU.c.ERROR);
                    }, [e]);
                return (0, C.jsx)(f.a, {
                    open: e.modal.isOpened,
                    size: 'fitContent',
                    placement: 'center',
                    showHeader: !1,
                    withAnimation: !1,
                    className: (0, ek.$)(dY().root, { [dY().root_loaded]: i, [dY().root_level_up]: t.isAdvertShown }),
                    'data-test-id': Y.OA.paymentWidget.PAYMENT_WIDGET,
                    contentClassName: dY().content,
                    overlayColor: 'full',
                    onOpenChange: e.onModalOpenChange,
                    children: (0, C.jsx)(dW, {
                        className: dY().widget,
                        target: e.target,
                        silent: e.isSilent,
                        serviceSessionId: e.serviceSessionId,
                        tariffOfferName: e.tariffOfferName,
                        offersBatchId: e.offersBatchId,
                        offersPositionIds: e.offersPositionIds,
                        onLoad: l,
                        onSuccess: n,
                        onError: o,
                        onClose: r,
                    }),
                });
            });
            var dQ = a(97434),
                d$ = a(49176),
                dG = a(19998),
                dZ = a(4826),
                dX = a.n(dZ);
            let dJ = (0, h.PA)(() => {
                    let {
                            disclaimerModalState: e,
                            modals: { disclaimerModal: t },
                        } = (0, N.g)(),
                        a = (0, b.useId)(),
                        i = (0, dQ.W)(e, t.close),
                        l = (0, A.c)((a, l) => {
                            if (a) return void t.open();
                            (l instanceof KeyboardEvent &&
                                l.key === d$.v.ESCAPE &&
                                ((e.type === oH.Z.UNSAFE && e.shouldHistoryBack) || (e.type === oH.Z.CONTENT_RESTRICTION && e.onDisclaimerRejectHandler)) &&
                                l.preventDefault(),
                                i());
                        });
                    return (0, C.jsx)(f.a, {
                        'aria-labelledby': a,
                        size: 'fitContent',
                        placement: 'center',
                        open: t.isOpened,
                        onOpenChange: l,
                        onClose: t.close,
                        showHeader: !1,
                        className: dX().root,
                        contentClassName: dX().content,
                        overlayClassName: dX().overlay,
                        overlayColor: 'full',
                        'data-test-id': Y.OA.disclaimer.DISCLAIMER_MODAL,
                        closeOnOutsidePress: e.shouldCloseModalOnOutsidePress,
                        escapeKey: e.shouldCloseModalOnEscape,
                        children: (0, C.jsx)(dG.M, { titleId: a, modalState: e, onClose: t.close }),
                    });
                }),
                d0 = (0, h.PA)(() => {
                    var e;
                    let { communication: t, experiments: a, user: i, multivibe: l } = (0, N.g)(),
                        s = (0, dM.d)(),
                        n = a.checkExperiment(tv.z.WebNextArtistInfo, 'on'),
                        { isEnabled: r, disabledRoomId: o } = l,
                        c = r && i.hasPlus;
                    return (0, C.jsxs)(C.Fragment, {
                        children: [
                            (null == (e = t.list) ? void 0 : e.modal) && (0, C.jsx)(ch, { modal: t.list.modal }),
                            (0, C.jsx)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.ExpandedPlayerScreen,
                                pageIdForFrom: rg.b.PLAYER,
                                children: (0, C.jsx)(rc, {}),
                            }),
                            s && (0, C.jsx)(oX, {}),
                            (0, C.jsx)(dJ, {}),
                            (0, C.jsx)(os, {}),
                            s && (0, C.jsx)(tp, {}),
                            (0, C.jsx)(tf, {}),
                            (0, C.jsx)(tk, {}),
                            n && (0, C.jsx)(c_, {}),
                            !i.hasPlus && (0, C.jsxs)(C.Fragment, { children: [(0, C.jsx)(l4, {}), (0, C.jsx)(t6, {}), (0, C.jsx)(ry, {})] }),
                            !i.hasPlus && (0, C.jsx)(aS, {}),
                            (0, C.jsx)(da, {}),
                            (0, C.jsx)(tM, {}),
                            (0, C.jsx)(to, {}),
                            (0, C.jsx)(dq, {}),
                            (0, C.jsx)(dE, {}),
                            (0, C.jsx)(al, {}),
                            (0, C.jsx)(cb, {}),
                            (0, C.jsx)(dg, {}),
                            (0, C.jsx)(dN, {}),
                            c && (0, C.jsxs)(C.Fragment, { children: [(0, C.jsx)(cJ, {}), (0, C.jsx)(c$, {}), o && (0, C.jsx)(cw, { roomId: o })] }),
                        ],
                    });
                });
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
        26404: (e) => {
            e.exports = {
                root: 'PlusModalLogoBlock_root__cKh28',
                icon: 'PlusModalLogoBlock_icon__fMixB',
                icon_ru: 'PlusModalLogoBlock_icon_ru__JAn4U',
                icon_en: 'PlusModalLogoBlock_icon_en__OmrOY',
            };
        },
        26756: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => d });
            var i = a(88800),
                l = a(84961),
                s = a(24767),
                n = a(72288),
                r = a(91292),
                o = a(12479),
                c = a.n(o);
            let d = (0, l.PA)((e) => {
                let { children: t, href: a, className: l } = e,
                    {
                        currentTrackInfo: { modal: o },
                    } = (0, n.g)();
                return a
                    ? (0, i.jsx)(r.N, {
                          className: c().link,
                          href: a,
                          onClick: o.close,
                          children: (0, i.jsx)(s.t, { className: l, variant: 'div', size: 'l', children: t }),
                      })
                    : (0, i.jsx)(s.t, { className: l, variant: 'div', size: 'l', children: t });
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
        27294: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => l });
            var i = a(18593);
            function l(e) {
                return (null == e ? void 0 : e.data.type) === i.K.Various;
            }
        },
        27344: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => d });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(74402),
                r = a(55750),
                o = a(72288);
            let c = { src: '/_next/static/media/q2v.08d8cb75.webp' },
                d = (0, s.PA)((e) => {
                    let { agentCoverUri: t, variant: a = 'cover', blurredClassName: s, className: d, ...u } = e,
                        { lumen: _ } = (0, o.g)(),
                        { uri: m, fallback: p } = (0, r.x)()[a],
                        v = {
                            src: _.isEnabled ? m : t,
                            fallbackSrc: _.isEnabled ? p : c.src,
                            withAvatarReplace: !0,
                            draggable: !1,
                            withFallback: !1,
                            withLoadingIndicator: !1,
                        };
                    return (0, i.jsxs)(i.Fragment, {
                        children: [s && (0, i.jsx)(n._, { ...v, fit: u.fit, className: (0, l.$)(d, s) }), (0, i.jsx)(n._, { ...v, ...u, className: d })],
                    });
                });
        },
        27533: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            let i = (e) => {
                let t = Math.floor(e / 1e3),
                    a = Math.floor(t / 3600),
                    i = Math.floor((t % 3600) / 60),
                    l = t % 60,
                    s = 'PT';
                return (a > 0 && (s += ''.concat(a, 'H')), i > 0 && (s += ''.concat(i, 'M')), (l > 0 || 'PT' === s) && (s += ''.concat(l, 'S')), s);
            };
        },
        27984: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), e);
            })({});
        },
        28579: (e) => {
            e.exports = { root: 'TransferTracksDisclaimer_root___sTxt' };
        },
        29359: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => r });
            var i = a(6858),
                l = a(18593),
                s = a(99344),
                n = a(49602);
            function r(e) {
                if (!e) return { title: void 0, type: void 0, sourceContextType: void 0 };
                let t = e.data.sourceContextType;
                if ((0, i.F)(e)) {
                    let a = e.data.meta.title;
                    if (a) return { title: a, type: l.K.Album, sourceContextType: t };
                }
                if ((0, s.K)(e)) {
                    let a = e.data.meta.title;
                    if (a) return { title: a, type: l.K.Playlist, sourceContextType: t };
                }
                if ((0, n.T)(e)) {
                    var a;
                    let i = null == (a = e.data.meta.artist) ? void 0 : a.name;
                    if (i) return { title: i, type: l.K.Artist, sourceContextType: t };
                }
                return { title: void 0, type: void 0, sourceContextType: t };
            }
        },
        29955: (e) => {
            e.exports = {
                root: 'TrackModal_root__QrFg6',
                header: 'TrackModal_header__hjfRd',
                closeButton: 'TrackModal_closeButton__VLm_R',
                modalContent: 'TrackModal_modalContent__AzQPF',
                content: 'TrackModal_content__9qH7W',
                container: 'TrackModal_container__JaG86',
            };
        },
        30664: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => d });
            var i = a(88800),
                l = a(65724),
                s = a(17392),
                n = a(74402),
                r = a(15757),
                o = a(25572),
                c = a.n(o);
            let d = (e) => {
                let {
                    radius: t = 'l',
                    size: a = 150,
                    src: o = 'avatars.mds.yandex.net/get-music-misc/29541/img.6a58b7c40bdb737c087aeab6/%%',
                    className: d,
                    imageClassName: u,
                    withSrcSet: _ = !0,
                    withAspectRatio: m = !0,
                    withTopSpace: p = !0,
                } = e;
                return (0, i.jsx)(r.t, {
                    className: (0, l.$)(c().root, d, { [c().root_marginBlockStart]: p }),
                    radius: t,
                    children: (0, i.jsx)(n._, {
                        className: (0, l.$)(c().image, u),
                        src: o,
                        size: a,
                        alt: '',
                        'aria-hidden': !0,
                        fit: 'cover',
                        withAvatarReplace: !0,
                        withAspectRatio: m,
                        withSrcSet: _,
                        'data-test-id': s.Kq.multivibe.MULTIVIBE_MODAL_IMAGE,
                    }),
                });
            };
        },
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        31142: (e) => {
            e.exports = {
                root: 'ArtistAboutModal_root__bmUo9',
                modalContent: 'ArtistAboutModal_modalContent__RGkJk',
                header: 'ArtistAboutModal_header__yLnAj',
                overlay: 'ArtistAboutModal_overlay__6hToT',
                closeButton: 'ArtistAboutModal_closeButton__Gnz25',
            };
        },
        31764: (e, t, a) => {
            'use strict';
            a.d(t, { X: () => _ });
            var i = a(88800),
                l = a(65724),
                s = a(53548),
                n = a(17392),
                r = a(34431),
                o = a(31006),
                c = a(19696),
                d = a(89544),
                u = a.n(d);
            let _ = (e) => {
                let {
                        carouselRef: t,
                        backwardControlClassName: a,
                        forwardControlClassName: d,
                        className: _,
                        withSecondaryColor: m,
                        buttonSize: p = 'xxxs',
                        buttonVariant: v = 'outline',
                    } = e,
                    { swipeBackward: x, swipeForward: C, shouldBackwardButtonBeDisabled: h, shouldForwardButtonBeDisabled: y, shouldHideControls: g } = (0, r.Y)(t),
                    b = (0, s.useCallback)(
                        (e) => {
                            (x(), e.stopPropagation());
                        },
                        [x],
                    ),
                    A = (0, s.useCallback)(
                        (e) => {
                            (C(), e.stopPropagation());
                        },
                        [C],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(u().root, _),
                    'data-test-id': n.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(u().control, a, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: b,
                            size: p,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: h,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(o.t, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(u().control, d, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: A,
                            size: p,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.t, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: y,
                            'data-test-id': n.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
                        }),
                    ],
                });
            };
        },
        32021: (e) => {
            e.exports = { topSection: 'PaywallBYMobile_topSection__sQ_sw' };
        },
        32353: (e, t, a) => {
            'use strict';
            a.d(t, { P: () => i, u: () => l });
            var i = (function (e) {
                    return ((e[(e.Mobile = 768)] = 'Mobile'), (e[(e.Desktop = 1440)] = 'Desktop'), e);
                })({}),
                l = (function (e) {
                    return ((e.Mobile = 'Mobile'), (e.Desktop = 'Desktop'), e);
                })({});
        },
        32468: (e) => {
            e.exports = { root: 'FullscreenPlayerDesktopPoster_root__d__YD', cover: 'FullscreenPlayerDesktopPoster_cover__CDmhM' };
        },
        33133: (e) => {
            e.exports = { playButtonCell: 'TrackAlbum_playButtonCell__pLJte', controlsBarCell: 'TrackAlbum_controlsBarCell__XUUCc' };
        },
        33169: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => f });
            // for PulseSync: BEGIN imports for native addon header title items
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderText = a(24767),
                pulseSyncHeaderIcon = a(19696);
            // for PulseSync: END imports for native addon header title items
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(50987),
                o = a(17392),
                c = a(18755),
                d = a(65840),
                u = a(31006),
                _ = a(19696),
                m = a(97674),
                p = a(24767),
                v = a(63807);
            let x = (e) => {
                let { children: t, title: a, className: l } = e,
                    { setTitleElement: s, setTitle: r } = (0, n.useContext)(v.B),
                    o = (0, n.useRef)(null);
                return (
                    (0, n.useEffect)(() => {
                        ((null == o ? void 0 : o.current) && s(o), a && r(a));
                    }, [o, a, s, r]),
                    (0, n.useEffect)(
                        () => () => {
                            r('');
                        },
                        [r],
                    ),
                    (0, i.jsx)('div', { ref: o, className: l, children: t })
                );
            };
            var C = a(78940),
                h = a(72288),
                y = a(91292),
                g = a(59378),
                b = a(48100),
                A = a.n(b);
            let f = (0, s.PA)((e) => {
                // for PulseSync: BEGIN refresh header titles when native addon slots change
                let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                (0, pulseSyncHeaderReact.useEffect)(() => {
                    const onNativeSlotChange = (e) => {
                        if (e.detail === 'headerTitleItems') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    pulseSyncSetHeaderSlotRevision((e) => e + 1);
                    return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                }, []);
                // for PulseSync: END refresh header titles when native addon slots change
                let {
                        title: t = '',
                        'aria-labelledby': a,
                        canChange: s = !1,
                        onChange: v,
                        maxTitleLength: b,
                        version: f = '',
                        onVersionClick: T,
                        className: N,
                        headingVariant: j = 'h2',
                        withHeadingClamp: L = !0,
                        link: S,
                        onTitleLinkClick: k,
                    } = e,
                    {
                        settings: { isMobile: I },
                    } = (0, h.g)(),
                    { formatMessage: E } = (0, r.A)(),
                    [M, P] = (0, n.useState)(!1),
                    w = (0, n.useRef)(null),
                    O = t.length + f.length > 25,
                    R = (0, C.Z)(null != S ? S : ''),
                    B = (0, c.c)((e) => {
                        (null == k || k(), R(e));
                    }),
                    D = (0, n.useMemo)(
                        () =>
                            I
                                ? { font: A().font_mobile, iconLink: A().arrowWrapper_mobile }
                                : O
                                  ? { font: A().font_long, iconLink: A().arrowWrapper_long }
                                  : { font: A().font_short, iconLink: A().arrowWrapper_short },
                        [I, O],
                    ),
                    F = !I && s && M,
                    U = (0, n.useCallback)(() => {
                        var e;
                        (P(!0), null == (e = w.current) || e.focus());
                    }, []),
                    V = (0, n.useCallback)(
                        (e) => {
                            (P(!1), null == v || v(e));
                        },
                        [v],
                    ),
                    H = (0, d.L)(() =>
                        (0, i.jsx)('span', {
                            className: (0, l.$)(A().arrowWrapper, D.iconLink),
                            children: (0, i.jsx)(_.t, { className: A().titleWithLinkIcon, size: 'xs', variant: 'arrowRight' }),
                        }),
                    ),
                    z = (0, d.L)(() =>
                        (0, i.jsxs)(m.t, {
                            variant: j,
                            id: a,
                            lineClamp: I && L ? 2 : void 0,
                            className: (0, l.$)(A().heading, { [A().heading_withVersion]: f }),
                            'data-test-id': o.e8.pageHeader.ENTITY_TITLE,
                            children: [
                                (0, i.jsx)(p.t, { className: (0, l.$)(A().font, D.font, A().title), variant: 'span', children: t }),
                                f &&
                                    (0, i.jsx)(p.t, {
                                        onClick: T,
                                        className: (0, l.$)(A().font, D.font, A().version, { [A().version_withOtherVersions]: T }),
                                        variant: 'span',
                                        'data-test-id': o.e8.pageHeader.ENTITY_VERSION,
                                        children: ' '.concat(f),
                                    }),
                                S && !I && H,
                            ],
                        }),
                    ),
                    W = (0, d.L)(() =>
                        S
                            ? (0, i.jsxs)(y.N, {
                                  className: A().titleWithLink,
                                  containerClassName: A().linkContainer,
                                  textClassName: A().linkText,
                                  href: S,
                                  onClick: B,
                                  children: [z, I && H],
                              })
                            : z,
                    );
                // for PulseSync: BEGIN render native addon items beside header titles
                const pulseSyncInjectHeaderTitleItems = (items) =>
                    window.pulsesyncApi?.injectNativeSlotItems?.('headerTitleItems', items, {
                        eventDetail: null,
                        renderItem: ({ key, payload }) => {
                            const text = String(payload?.text ?? '').trim(),
                                icon = String(payload?.icon ?? '').trim(),
                                label = String(payload?.label ?? text).trim();
                            if (!text && !icon) return null;
                            return (0, pulseSyncHeaderJsx.jsxs)(
                                pulseSyncHeaderText.t,
                                {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    ...(label
                                        ? {
                                              'aria-label': label,
                                          }
                                        : {}),
                                    'data-pulsesync-addon-header-item': 'title',
                                    children: [
                                        icon &&
                                            (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxs',
                                            }),
                                        text,
                                    ],
                                },
                                key,
                            );
                        },
                    }) ?? items;
                // for PulseSync: END render native addon items beside header titles
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        !F &&
                            (0, i.jsxs)('div', {
                                className: (0, l.$)(A().root, N),
                                // for PulseSync: BEGIN inject native addon items into the header title
                                children: pulseSyncInjectHeaderTitleItems([
                                    (0, i.jsx)(x, { title: t, className: A().stickyTitle, children: W }),
                                    s &&
                                        (0, i.jsx)('div', {
                                            className: (0, l.$)(A().editButton, { [A().editButton_centered]: !O && !I }),
                                            children: (0, i.jsx)(u.t, {
                                                onClick: U,
                                                'aria-label': E({ id: 'playlist-actions.change-title' }),
                                                icon: (0, i.jsx)(_.t, { size: 'xxs', variant: 'pencil' }),
                                                size: 's',
                                                radius: 'round',
                                                'data-test-id': o.e8.pageHeader.EDIT_TITLE_BUTTON,
                                            }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the header title
                            }),
                        F &&
                            (0, i.jsx)('div', {
                                className: A().textFieldContainer,
                                children: (0, i.jsx)(g.A, {
                                    text: t,
                                    className: (0, l.$)(A().font, D.font, A().textField, A().title, { [A().textField_long]: O && !I }),
                                    onChangeFinish: V,
                                    maxTextLength: b,
                                    minTextLength: 1,
                                    placeholder: E({ id: 'playlist-actions.enter-title' }),
                                    shouldFinishOnKeyPress: !0,
                                    withOutline: !0,
                                }),
                            }),
                    ],
                });
            });
        },
        33786: (e) => {
            e.exports = { root: 'NdaLabel_root__WeDgT', root_small: 'NdaLabel_root_small__1vy_B', text: 'NdaLabel_text__sfQ_Y' };
        },
        33884: (e) => {
            e.exports = {
                root: 'TrailerError_root__GwuKR',
                textContainer: 'TrailerError_textContainer__lF7RZ',
                title: 'TrailerError_title__Q52Pa',
                description: 'TrailerError_description__60UJ6',
            };
        },
        34232: (e, t, a) => {
            'use strict';
            a.d(t, { y: () => i });
            let i = (e) => (e ? e.replace('-', '_') : null);
        },
        34816: (e) => {
            e.exports = {
                root: 'FullscreenPlayerMobileContent_root__RITqv',
                wrapper: 'FullscreenPlayerMobileContent_wrapper__JPmBe',
                syncLyrics: 'FullscreenPlayerMobileContent_syncLyrics__HKUm0',
                trackInfoCoverContainer: 'FullscreenPlayerMobileContent_trackInfoCoverContainer__Y2hly',
                trackInfoCover: 'FullscreenPlayerMobileContent_trackInfoCover__zsEEq',
                contentContainer: 'FullscreenPlayerMobileContent_contentContainer__ILyg5',
                contentContainer_withSplitMode: 'FullscreenPlayerMobileContent_contentContainer_withSplitMode__Rdv5T',
                trackInfo: 'FullscreenPlayerMobileContent_trackInfo__IPGjo',
                metaContainer: 'FullscreenPlayerMobileContent_metaContainer__B2vTr',
                infoBlock: 'FullscreenPlayerMobileContent_infoBlock__ZcRdn',
                infoBlock_withExpandedSyncLyrics: 'FullscreenPlayerMobileContent_infoBlock_withExpandedSyncLyrics__qlbKX',
                coverWrapper: 'FullscreenPlayerMobileContent_coverWrapper___Y6ll',
                coverWrapper_enter: 'FullscreenPlayerMobileContent_coverWrapper_enter__oFtHh',
                coverWrapper_enter_active: 'FullscreenPlayerMobileContent_coverWrapper_enter_active__GM_of',
                'enter-fade': 'FullscreenPlayerMobileContent_enter-fade__Q0KNn',
                coverWrapper_exit: 'FullscreenPlayerMobileContent_coverWrapper_exit__QDk1i',
                coverWrapper_exit_active: 'FullscreenPlayerMobileContent_coverWrapper_exit_active__9S_wE',
                'exit-fade': 'FullscreenPlayerMobileContent_exit-fade__uS0jT',
                cover: 'FullscreenPlayerMobileContent_cover__W6pz2',
                metaText: 'FullscreenPlayerMobileContent_metaText__Fr74D',
                timeline: 'FullscreenPlayerMobileContent_timeline__Pta9W',
                content: 'FullscreenPlayerMobileContent_content__EAteH',
                syncLyricsContent: 'FullscreenPlayerMobileContent_syncLyricsContent__qhWG_',
                syncLyricsLoader: 'FullscreenPlayerMobileContent_syncLyricsLoader__0_W2j',
                syncLyricsScroller: 'FullscreenPlayerMobileContent_syncLyricsScroller__EqiCL',
                syncLyricsFooter: 'FullscreenPlayerMobileContent_syncLyricsFooter__bi9vY',
                syncLyricsCounter: 'FullscreenPlayerMobileContent_syncLyricsCounter___wm5g',
            };
        },
        34970: (e) => {
            e.exports = { root: 'TextField_root__RO2Hk', root_textarea: 'TextField_root_textarea__N0PF_', root_outline: 'TextField_root_outline__8JfQF' };
        },
        35232: (e) => {
            e.exports = {
                root: 'TrailerFooter_root__LKXby',
                playButtonShimmer: 'TrailerFooter_playButtonShimmer__5QwPi',
                linkButtonShimmer: 'TrailerFooter_linkButtonShimmer__ZV1s1',
            };
        },
        35765: (e) => {
            e.exports = {
                root: 'FamilyInviteInviter_root__2XR_p',
                icon: 'FamilyInviteInviter_icon__e5pZe',
                important: 'FamilyInviteInviter_important__wl_l1',
                iconShimmer: 'FamilyInviteInviter_iconShimmer__Dbxw_',
                root_mobile: 'FamilyInviteInviter_root_mobile__LRDAo',
                name: 'FamilyInviteInviter_name__0E0QC',
                nameShimmer: 'FamilyInviteInviter_nameShimmer__Zzoa1',
            };
        },
        37003: (e) => {
            e.exports = {
                content: 'MusicSectionMobile_content__lAARM',
                card: 'MusicSectionMobile_card__f5Xnr',
                logo_ru: 'MusicSectionMobile_logo_ru__itG4j',
                logo_en: 'MusicSectionMobile_logo_en__Tv2yd',
            };
        },
        37076: (e) => {
            e.exports = { root: 'SyncLyricsLine_root__r62BN' };
        },
        37383: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => r });
            var i = a(72288),
                l = a(8655),
                s = a(69704),
                n = a(23192);
            let r = () => {
                let { lumen: e } = (0, i.g)(),
                    { theme: t } = (0, s.W)();
                return e.isEnabled ? n.$Y : n.mQ[null != t ? t : l.S.Dark];
            };
        },
        37821: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => n });
            var i = a(8655),
                l = a(69704),
                s = a(5295);
            let n = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.48 : 0.4;
                return { '--cover-color': (0, s.e)(e, 0.8, a) };
            };
        },
        38053: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => c });
            var i = a(88800),
                l = a(65724),
                s = a(33580),
                n = a(97674),
                r = a(12479),
                o = a.n(r);
            let c = (e) => {
                let { title: t, className: a, titleClassName: r, infoDescription: c, ...d } = e;
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(o().root, a),
                    ...(0, s.OZ)(d),
                    children: [t && (0, i.jsx)(n.t, { variant: 'h4', className: (0, l.$)(o().infoTitle, r), children: t }), c],
                });
            };
        },
        38709: (e) => {
            e.exports = { root: 'PaywallFAQCollapse_root___gwrQ', root_collapsed: 'PaywallFAQCollapse_root_collapsed__gx8IK' };
        },
        38769: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => x });
            var i = a(88800),
                l = a(96706),
                s = a(53548),
                n = a(50987),
                r = a(19388),
                o = a(29595),
                c = a(74965),
                d = a(72288),
                u = a(66943),
                _ = a(4370),
                m = a(15077),
                p = a(42729);
            let v = (e) => {
                    let { clip: t, closeToast: a } = e;
                    return (0, i.jsx)(p.O, {
                        entityVariant: m.c.CLIP,
                        entityTitle: t.title,
                        collectionUrl: _.Z.collectionClips.href,
                        isLiked: t.isLiked,
                        closeToast: a,
                        coverUri: t.thumbnail,
                    });
                },
                x = (e) => {
                    let { user: t, fullscreenVideoPlayer: a, collection: _ } = (0, d.g)(),
                        { notify: m } = (0, c.l)(),
                        [p, x] = (0, s.useState)(!1),
                        { formatMessage: C } = (0, n.A)();
                    return (0, s.useCallback)(async () => {
                        if (!e) return;
                        let s = a.modal.isOpened ? o.u.FULLSCREEN_INFO : o.u.INFO,
                            n = a.modal.isOpened ? o.u.FULLSCREEN_ERROR : o.u.ERROR;
                        if (!t.isAuthorized) return void m((0, i.jsx)(u.h, { error: C({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n });
                        if (p) return;
                        let c = { ...(0, l.HO)(e), isLiked: !e.isLiked };
                        x(!0);
                        let d = await e.toggleLike();
                        (x(!1),
                            _.clips.reset(),
                            d === r.f.OK
                                ? m((0, i.jsx)(v, { clip: c }), { containerId: s })
                                : m((0, i.jsx)(u.h, { error: C({ id: 'error-messages.error-during-action' }) }), { containerId: n }));
                    }, [e, t.isAuthorized, p, C, m, a.modal.isOpened, _.clips]);
                };
        },
        39270: (e) => {
            e.exports = {
                cover: 'FreePlayerPlusNotification_cover__UiPL1',
                important: 'FreePlayerPlusNotification_important__ybkIx',
                icon: 'FreePlayerPlusNotification_icon__8kTww',
                text: 'FreePlayerPlusNotification_text__BMu7d',
                tryButton: 'FreePlayerPlusNotification_tryButton__DNc4D',
            };
        },
        39947: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => i });
            var i = (function (e) {
                return (
                    (e.KEY_P = 'KeyP'),
                    (e.KEY_F = 'KeyF'),
                    (e.KEY_D = 'KeyD'),
                    (e.KEY_L = 'KeyL'),
                    (e.KEY_J = 'KeyJ'),
                    (e.KEY_K = 'KeyK'),
                    (e.KEY_H = 'KeyH'),
                    (e.KEY_M = 'KeyM'),
                    (e.KEY_N = 'KeyN'),
                    (e.KEY_S = 'KeyS'),
                    (e.KEY_R = 'KeyR'),
                    (e.KEY_W = 'KeyW'),
                    (e.ESC = 'Escape'),
                    (e.SPACE = 'Space'),
                    (e.ARROW_LEFT = 'ArrowLeft'),
                    (e.ARROW_RIGHT = 'ArrowRight'),
                    (e.ARROW_UP = 'ArrowUp'),
                    (e.ARROW_DOWN = 'ArrowDown'),
                    (e.COMMA = 'Comma'),
                    (e.PERIOD = 'Period'),
                    (e.MINUS = 'Minus'),
                    (e.EQUAL = 'Equal'),
                    (e.DIGIT_0 = 'Digit0'),
                    e
                );
            })({});
        },
        40131: (e) => {
            e.exports = {
                root: 'UnavailableVibeModal_root__X2TFI',
                header: 'UnavailableVibeModal_header__DJyw6',
                content: 'UnavailableVibeModal_content__gUxkN',
                image: 'UnavailableVibeModal_image__Y59u1',
                text: 'UnavailableVibeModal_text__tefAJ',
                actions: 'UnavailableVibeModal_actions__N6Onc',
            };
        },
        40258: (e) => {
            e.exports = {
                root: 'PlayQueueBeforePlayingBlock_root__QIIfB',
                prevTrack: 'PlayQueueBeforePlayingBlock_prevTrack__5b6o4',
                animatedContent: 'PlayQueueBeforePlayingBlock_animatedContent__C04_K',
                animatedContent_moveToBottom: 'PlayQueueBeforePlayingBlock_animatedContent_moveToBottom__2gKF7',
                'move-to-bottom': 'PlayQueueBeforePlayingBlock_move-to-bottom__7EZIY',
                animatedContent_moveFromBottom: 'PlayQueueBeforePlayingBlock_animatedContent_moveFromBottom__0kTuW',
                'move-from-bottom': 'PlayQueueBeforePlayingBlock_move-from-bottom__8mDwi',
                'move-prev-track-from-bottom': 'PlayQueueBeforePlayingBlock_move-prev-track-from-bottom__mFqMq',
                animatedContent_moveFromBottomSingleTrack: 'PlayQueueBeforePlayingBlock_animatedContent_moveFromBottomSingleTrack__MIEIc',
                'move-from-bottom-single-track': 'PlayQueueBeforePlayingBlock_move-from-bottom-single-track__YhsMT',
                'move-prev-track-from-bottom-single-track': 'PlayQueueBeforePlayingBlock_move-prev-track-from-bottom-single-track__NGI9j',
            };
        },
        40512: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => l });
            var i = a(27277);
            let l = (e) => ({ type: i.z4.Unloaded, meta: { id: e.entityId } });
        },
        41792: (e) => {
            e.exports = {
                root: 'ImageSliderModal_root__AZO_D',
                root_mobile: 'ImageSliderModal_root_mobile__lBg8o',
                modalContent: 'ImageSliderModal_modalContent__R7c_w',
                closeButton: 'ImageSliderModal_closeButton__mabus',
                content: 'ImageSliderModal_content__Gjm6N',
                image: 'ImageSliderModal_image__ZUYEL',
                image_loading: 'ImageSliderModal_image_loading__1Fyyn',
                leftArrowWrapper: 'ImageSliderModal_leftArrowWrapper__2d5RO',
                rightArrowWrapper: 'ImageSliderModal_rightArrowWrapper__vSPiO',
                slider: 'ImageSliderModal_slider__gDVWR',
                wrapper: 'ImageSliderModal_wrapper__s31SU',
                slide: 'ImageSliderModal_slide__4VnYF',
                loadingIndicator: 'ImageSliderModal_loadingIndicator__3yfbk',
                loadingIndicator_showed: 'ImageSliderModal_loadingIndicator_showed__Ec0yW',
            };
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        41907: (e) => {
            e.exports = {
                modalHeader: 'CommunicationModal_modalHeader__TnzU6',
                modalContent: 'CommunicationModal_modalContent__d8REH',
                container: 'CommunicationModal_container__BIgb7',
                wrapper: 'CommunicationModal_wrapper__SRy17',
                imageWrapper: 'CommunicationModal_imageWrapper__LOr5C',
                imageWrapper_content: 'CommunicationModal_imageWrapper_content__PfjQl',
                imageWrapper_header: 'CommunicationModal_imageWrapper_header__8wsRZ',
                image: 'CommunicationModal_image__qzXK8',
                title: 'CommunicationModal_title__yvFAn',
                text: 'CommunicationModal_text__gGaLU',
                buttons: 'CommunicationModal_buttons__MDmp2',
                disclaimerWrapper: 'CommunicationModal_disclaimerWrapper__pMRYf',
                disclaimer: 'CommunicationModal_disclaimer__NJJSA',
                disclaimerLink: 'CommunicationModal_disclaimerLink__8yuBO',
                root: 'CommunicationModal_root__1dOYE',
                root_modal: 'CommunicationModal_root_modal__u_igG',
                button: 'CommunicationModal_button__qysqU',
                root_fullscreen: 'CommunicationModal_root_fullscreen__41Y5Y',
                gradientOverlay: 'CommunicationModal_gradientOverlay__MOg5g',
                buttonText: 'CommunicationModal_buttonText__2XS8u',
                closeButton: 'CommunicationModal_closeButton__EP7ay',
                closeButtonIcon: 'CommunicationModal_closeButtonIcon__ujXug',
                advDisclaimerTrigger: 'CommunicationModal_advDisclaimerTrigger__otvUP',
                advDisclaimerTrigger_modal: 'CommunicationModal_advDisclaimerTrigger_modal__osiyy',
                advDisclaimerTrigger_fullscreen: 'CommunicationModal_advDisclaimerTrigger_fullscreen__F4N7r',
                advDisclaimerPopover: 'CommunicationModal_advDisclaimerPopover__gu0oV',
                advDisclaimerText: 'CommunicationModal_advDisclaimerText__hiNjI',
            };
        },
        42205: (e, t, a) => {
            'use strict';
            a.d(t, { z: () => i });
            let i = (e, t) => {
                let a = Number(t);
                return !Number.isNaN(a) && a > 0 && a < e.length ? a : 0;
            };
        },
        43002: (e) => {
            e.exports = { topSection: 'PaywallBYDesktop_topSection__AS3Pv' };
        },
        43453: (e) => {
            e.exports = {
                root: 'PaywallFAQItem_root__008Hj',
                questionCollapse: 'PaywallFAQItem_questionCollapse__dN7g9',
                questionContainer: 'PaywallFAQItem_questionContainer__gOalt',
                answer: 'PaywallFAQItem_answer__mgvr2',
                answerContainer: 'PaywallFAQItem_answerContainer__z_P3g',
                answerContainer_enter: 'PaywallFAQItem_answerContainer_enter__zAisZ',
                answerContainer_enter_active: 'PaywallFAQItem_answerContainer_enter_active__N5iad',
                'animation-show': 'PaywallFAQItem_animation-show__YWHaS',
                answerContainer_exit: 'PaywallFAQItem_answerContainer_exit__y_3_j',
                answerContainer_exit_active: 'PaywallFAQItem_answerContainer_exit_active__IUs7C',
                'animation-hide': 'PaywallFAQItem_animation-hide__Eqrf5',
            };
        },
        43557: (e) => {
            e.exports = {
                root: 'TrackModalTitleShimmer_root__woixY',
                entityName: 'TrackModalTitleShimmer_entityName__9NMYB',
                title: 'TrackModalTitleShimmer_title__PXJfS',
                artists: 'TrackModalTitleShimmer_artists__mz6q9',
                important: 'TrackModalTitleShimmer_important__uBJ8_',
                artist: 'TrackModalTitleShimmer_artist__fre6F',
                controls: 'TrackModalTitleShimmer_controls__0kNh8',
                playButton: 'TrackModalTitleShimmer_playButton__PYklv',
                button: 'TrackModalTitleShimmer_button__j5_GI',
            };
        },
        43966: (e, t, a) => {
            'use strict';
            a.d(t, { g: () => c });
            var i = a(88800),
                l = a(65724),
                s = a(74648),
                n = a(24767),
                r = a(33786),
                o = a.n(r);
            let c = (e) => {
                let { className: t, size: a = 'm' } = e;
                return (0, i.jsx)('span', {
                    className: (0, l.$)(o().root, { [o().root_small]: 's' === a }, t),
                    children: (0, i.jsx)(n.t, {
                        variant: 'span',
                        size: 's' === a ? 'xs' : 'm',
                        weight: 'bold',
                        className: o().text,
                        children: (0, i.jsx)(s.A, { id: 'multivibe.nda' }),
                    }),
                });
            };
        },
        44057: (e) => {
            e.exports = {
                content_ru: 'KinopoiskSectionDesktop_content_ru__gILD5',
                content_by: 'KinopoiskSectionDesktop_content_by__31QvZ',
                card1: 'KinopoiskSectionDesktop_card1__nlqOH',
                card2: 'KinopoiskSectionDesktop_card2__ZMW4Z',
                card3: 'KinopoiskSectionDesktop_card3__n9_1i',
                card4: 'KinopoiskSectionDesktop_card4__TpOZ7',
                logo_ru: 'KinopoiskSectionDesktop_logo_ru__f6OLB',
                logo_en: 'KinopoiskSectionDesktop_logo_en__2oXnD',
            };
        },
        44502: (e) => {
            e.exports = {
                root: 'ArtistBandlinkScanner_root__D3cAC',
                descriptionTitleButton: 'ArtistBandlinkScanner_descriptionTitleButton__0M8Ag',
                icon: 'ArtistBandlinkScanner_icon__n5ntO',
                description: 'ArtistBandlinkScanner_description__n8ypX',
                descriptionTitle: 'ArtistBandlinkScanner_descriptionTitle__9Z1MT',
                descriptionTitleText: 'ArtistBandlinkScanner_descriptionTitleText__xWvIS',
                descriptionArtist: 'ArtistBandlinkScanner_descriptionArtist__7ZvJo',
            };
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
        44924: (e) => {
            e.exports = {
                title: 'OtherServicesSectionDesktop_title__TmiIR',
                content_ru: 'OtherServicesSectionDesktop_content_ru__tShm1',
                content_by: 'OtherServicesSectionDesktop_content_by__GAt4T',
                card: 'OtherServicesSectionDesktop_card__HqmGz',
                logo_ru: 'OtherServicesSectionDesktop_logo_ru__tox8Q',
                logo_en: 'OtherServicesSectionDesktop_logo_en__xuJro',
            };
        },
        45347: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => A });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(17392),
                o = a(99074),
                c = a(18755),
                d = a(65840),
                u = a(25005),
                _ = a(74402),
                m = a(1952),
                p = a(69704),
                v = a(35402),
                x = a(33580);
            let C = (e, t, a) => {
                let i = (i) => {
                    let l = (i + e / 30) % 12,
                        s = t * Math.min(a, 1 - a);
                    return a - s * Math.max(-1, Math.min(l - 3, 9 - l, 1));
                };
                return [i(0), i(8), i(4)];
            };
            var h = a(8655);
            let y = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
                return Math.min(a, Math.max(t, e)) / 100;
            };
            var g = a(68817),
                b = a.n(g);
            let A = (0, s.PA)((e) => {
                let { agent: t, isPlaying: a, className: s } = e,
                    [g, A] = (0, n.useState)(null),
                    { state: f, toggleTrue: T } = (0, u.e)(!1),
                    { state: N, toggleTrue: j, toggleFalse: L } = (0, u.e)(!1),
                    { theme: S } = (0, p.W)(),
                    k = (0, n.useRef)(null),
                    I = t.entityType === o.h.ARTIST,
                    E = t.entityType === o.h.ALBUM || t.entityType === o.h.TRACK || t.entityType === o.h.PLAYLIST,
                    M = t.cover.color,
                    P = t.cover.uri,
                    w = (0, c.c)(async () => {
                        if (f) {
                            if (!M) return void j();
                            if (S) {
                                L();
                                let {
                                        color: e,
                                        glow1: a,
                                        glow2: i,
                                    } = ((e) => {
                                        let { averageColor: t, theme: a, custom: i } = e,
                                            { h: l, s, l: n } = (0, x.g8)(t);
                                        if (i) {
                                            if (a === h.S.Dark) {
                                                let e = y(s + 5, 50, 100);
                                                return { color: C(l, e, y(n - 40, 12, 25)), glow1: C(l, e, y(n - 5, 45, 60)), glow2: C(l, e, y(n + 35, 80, 90)) };
                                            }
                                            let e = y(s - 2, 50, 100);
                                            return { color: C(l, e, y(n + 43, 80, 95)), glow1: C(l, e, y(n + 5, 45, 75)), glow2: C(l, e, y(n, 35, 55)) };
                                        }
                                        return { color: C(l, (s > 25 ? Math.min(s + 25, 60) : s) / 100, (n > 20 ? Math.min(n + 15, 60) : n) / 100) };
                                    })({ averageColor: M, theme: S, custom: !t.entityType }),
                                    l = JSON.stringify({
                                        rules: [
                                            { id: 'color', type: 'Color', value: e },
                                            { id: 'glow_1', type: 'Color', value: a },
                                            { id: 'glow_2', type: 'Color', value: i },
                                        ],
                                    });
                                (await (null == g ? void 0 : g.setThemeData(l)), j());
                            }
                        }
                    }),
                    O = (0, c.c)(() => {
                        (T(), w());
                    });
                ((0, n.useEffect)(() => {
                    a ? null == g || g.play() : null == g || g.pause();
                }, [g, a]),
                    (0, n.useEffect)(() => {
                        w();
                    }, [M, w, S, f]),
                    (0, n.useEffect)(() => {
                        if (g)
                            return (
                                g.setUseFrameInterpolation(!1),
                                g.setRenderConfig({ devicePixelRatio: 0.1 }),
                                g.addEventListener('load', O),
                                () => {
                                    g.removeEventListener('load', O);
                                }
                            );
                    }, [g, O]));
                let R = !f || !N,
                    B = (0, d.L)(() => {
                        if (!k.current) return;
                        let e = I ? 0.029 : 0.036;
                        return { '--blur-size': ''.concat(k.current.clientWidth * e, 'px') };
                    });
                return (0, i.jsxs)('div', {
                    ref: k,
                    className: (0, l.$)(b().root, s, { [b().root_loading]: R }),
                    style: B,
                    'data-test-id': R ? r.OA.vibe.VIBE_AGENT_LOADING_CARD : void 0,
                    children: [
                        (0, i.jsxs)('div', {
                            className: (0, l.$)(b().cover, { [b().cover_round]: I, [b().cover_square]: E, [b().cover_loading]: R }),
                            children: [
                                t.entityType &&
                                    P &&
                                    (0, i.jsx)(_._, { src: P, size: 200, fit: 'cover', withAvatarReplace: !0, className: b().image, withLoadingIndicator: !1 }),
                                (0, i.jsx)(v.j, { src: t.animationUri, loop: !0, dotLottieRefCallback: A, className: b().animation }),
                            ],
                        }),
                        (0, i.jsx)(m.W, { className: (0, l.$)(b().shimmer, { [b().shimmer_loading]: R }), isActive: !0, radius: I ? 'round' : 'm' }),
                    ],
                });
            });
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
        45958: (e) => {
            e.exports = { imageWrapper: 'MultivibePromoModal_imageWrapper___P4Nx', button: 'MultivibePromoModal_button__8vUYb' };
        },
        46200: (e) => {
            e.exports = {
                content_ru: 'BooksSectionDesktop_content_ru__Yauyu',
                content_by: 'BooksSectionDesktop_content_by___eqCQ',
                card: 'BooksSectionDesktop_card__blMRo',
                logo_ru: 'BooksSectionDesktop_logo_ru__SRY4d',
                logo_en: 'BooksSectionDesktop_logo_en__Szpr_',
            };
        },
        46372: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => A });
            var i = a(88800),
                l = a(50987),
                s = a(33580),
                n = a(39499),
                r = a(4086),
                o = a(41928),
                c = a(65523),
                d = a(29595),
                u = a(74965),
                _ = a(72131),
                m = a(202),
                p = a(66943),
                v = a(74648),
                x = a(19696),
                C = a(24767),
                h = a(59304),
                y = a(12863),
                g = a.n(y);
            let b = (e) => {
                    let { closeToast: t } = e,
                        a = (0, i.jsx)(C.t, { variant: 'div', type: 'controls', size: 'm', children: (0, i.jsx)(v.A, { id: 'multivibe.link-successfully-copied' }) });
                    return (0, i.jsx)(h.$, {
                        className: g().root,
                        closeToast: t,
                        cover: (0, i.jsx)(x.t, { size: 'xs', variant: 'chain' }),
                        message: a,
                        coverRadius: 's',
                    });
                },
                A = (e) => {
                    let { onSuccess: t } = e,
                        { notify: a } = (0, u.l)(),
                        { formatMessage: v } = (0, l.A)(),
                        x = (0, c.U)(),
                        C = (0, o.N)().get(r.V4),
                        h = (0, _._)(C.webHost),
                        { startClipboardWrite: y } = (0, m.$)({
                            format: (e) => {
                                let { href: t } = (0, s.no)('/multivibe/:roomId', { params: { roomId: e }, options: { host: 'https://'.concat(h) } });
                                return t;
                            },
                            onSuccess: () => {
                                (a((0, i.jsx)(b, {}), { containerId: d.u.INFO }), null == t || t());
                            },
                            onError: (e) => {
                                (x.error(new n.t('Failed to copy vibe room invite link', { cause: e })),
                                    a((0, i.jsx)(p.h, { error: v({ id: 'error-messages.multivibe-create-link' }) }), { containerId: d.u.ERROR }));
                            },
                        });
                    return { initCopyVibeRoomInviteLink: y };
                };
        },
        47225: (e) => {
            e.exports = { root: 'VibeModal_root__GAPMW', header: 'VibeModal_header__iF72V', content: 'VibeModal_content__loGj6' };
        },
        47580: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => i });
            let i = (e) => e.map((e) => e.name).join(', ');
        },
        47998: (e) => {
            e.exports = { root: 'MoreInfoLink_root___TgXc', content: 'MoreInfoLink_content__Rjqj_' };
        },
        48082: (e) => {
            e.exports = { root: 'TextShimmer_root__qqWug', text: 'TextShimmer_text__z8oN9' };
        },
        48100: (e) => {
            e.exports = {
                root: 'PageHeaderTitle_root__ESu2q',
                editButton: 'PageHeaderTitle_editButton__KF4eh',
                editButton_centered: 'PageHeaderTitle_editButton_centered__W9EwU',
                textField: 'PageHeaderTitle_textField__LXJ3X',
                textField_long: 'PageHeaderTitle_textField_long__ReeJz',
                title: 'PageHeaderTitle_title__caKyB',
                version: 'PageHeaderTitle_version__g5BeO',
                version_withOtherVersions: 'PageHeaderTitle_version_withOtherVersions__Amfwk',
                heading: 'PageHeaderTitle_heading__UADXi',
                heading_withVersion: 'PageHeaderTitle_heading_withVersion__jw12r',
                textFieldContainer: 'PageHeaderTitle_textFieldContainer__FSD_B',
                font_long: 'PageHeaderTitle_font_long__q9Leq',
                font_short: 'PageHeaderTitle_font_short__76VRG',
                font_mobile: 'PageHeaderTitle_font_mobile__M1__v',
                stickyTitle: 'PageHeaderTitle_stickyTitle__CL1m4',
                titleWithLinkIcon: 'PageHeaderTitle_titleWithLinkIcon__mBP_B',
                titleWithLink: 'PageHeaderTitle_titleWithLink__pJZN5',
                linkContainer: 'PageHeaderTitle_linkContainer__KUyIF',
                linkText: 'PageHeaderTitle_linkText__rSUmw',
                arrowWrapper: 'PageHeaderTitle_arrowWrapper__cadS3',
                arrowWrapper_long: 'PageHeaderTitle_arrowWrapper_long__xhAjB',
                arrowWrapper_short: 'PageHeaderTitle_arrowWrapper_short__45ema',
                arrowWrapper_mobile: 'PageHeaderTitle_arrowWrapper_mobile__iYnjq',
            };
        },
        48627: (e) => {
            e.exports = { image: 'SharedVibeModalLumen_image__jpStc', image_blurred: 'SharedVibeModalLumen_image_blurred__C5OaN' };
        },
        49176: (e, t, a) => {
            'use strict';
            a.d(t, { v: () => i });
            var i = (function (e) {
                return ((e.SPACE = 'Space'), (e.ENTER = 'Enter'), (e.ESCAPE = 'Escape'), e);
            })({});
        },
        49333: (e) => {
            e.exports = { image: 'FamilyInviteErrorView_image__OyVA_', image_small: 'FamilyInviteErrorView_image_small__uczsu' };
        },
        49556: (e) => {
            e.exports = {
                root: 'DownloadMobileApp_root__RU7VS',
                closeButton: 'DownloadMobileApp_closeButton__t38Rw',
                text: 'DownloadMobileApp_text__bCbs3',
                subtitle: 'DownloadMobileApp_subtitle__vPtiS',
                buttons: 'DownloadMobileApp_buttons__mL4w1',
                button: 'DownloadMobileApp_button__r0E7Z',
                stayButton: 'DownloadMobileApp_stayButton__k3Ot8',
            };
        },
        49602: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => l });
            var i = a(18593);
            function l(e) {
                return (null == e ? void 0 : e.data.type) === i.K.Artist;
            }
        },
        50180: (e) => {
            e.exports = { root: 'PaywallFAQ_root__lDVk4', title: 'PaywallFAQ_title__G44Rp', content: 'PaywallFAQ_content__QJL9h' };
        },
        50550: (e) => {
            e.exports = {
                imageContainer: 'MultivibeInviteModal_imageContainer__PYWbp',
                multivibeCover: 'MultivibeInviteModal_multivibeCover__CCkS0',
                multivibeAvatar: 'MultivibeInviteModal_multivibeAvatar__kBvGN',
                multivibeControl: 'MultivibeInviteModal_multivibeControl__hoO93',
                guestAvatar: 'MultivibeInviteModal_guestAvatar__pIobb',
                spinnerWrapper: 'MultivibeInviteModal_spinnerWrapper__KyeNf',
            };
        },
        51190: (e) => {
            e.exports = {
                root: 'PlusModal_root__RA4rI',
                root_error: 'PlusModal_root_error__BYJfM',
                root_mobile: 'PlusModal_root_mobile__pEOEu',
                header: 'PlusModal_header__Xj_1a',
                content: 'PlusModal_content__QHgFY',
                contentWrapper: 'PlusModal_contentWrapper__dYFpI',
                growContainer: 'PlusModal_growContainer__eDnbY',
                growContainer_withoutPaddings: 'PlusModal_growContainer_withoutPaddings__H4fPH',
                buttons: 'PlusModal_buttons___Gy1Y',
                text: 'PlusModal_text__ioQgs',
                title: 'PlusModal_title__znUSU',
                description: 'PlusModal_description__PjqMm',
                link: 'PlusModal_link__va_hh',
                linkContainer: 'PlusModal_linkContainer__5NaN1',
                linkArrow: 'PlusModal_linkArrow__xDKKi',
            };
        },
        52048: (e) => {
            e.exports = {
                button: 'PlusModalButton_button__Ayw3M',
                shimmer: 'PlusModalButton_shimmer__JDPqE',
                button_mobile: 'PlusModalButton_button_mobile__V2Et4',
                shimmer_mobile: 'PlusModalButton_shimmer_mobile__ndcfv',
                text: 'PlusModalButton_text__GRAK7',
            };
        },
        52819: (e) => {
            e.exports = {
                root: 'VibeRoomLimitExceeded_root__HYm6J',
                message: 'VibeRoomLimitExceeded_message__jXgyF',
                info: 'VibeRoomLimitExceeded_info__CYdxC',
                button: 'VibeRoomLimitExceeded_button__MrpbK',
            };
        },
        53132: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => h });
            var i = a(88800),
                l = a(65724),
                s = a(14231),
                n = a(84961),
                r = a(53548),
                o = a(17392),
                c = a(34431),
                d = a(70767),
                u = a(32353),
                _ = a(72288),
                m = a(31764),
                p = a(81192),
                v = a.n(p);
            let x = { [u.u.Desktop]: { start: 40, end: 20 }, [u.u.Mobile]: { start: 40, end: 40 } },
                C = (0, n.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: a,
                            forwardRef: n,
                            scrollPadding: p,
                            isCarouselBetweenArrows: C = !1,
                            controlsWrapperClassName: h,
                            buttonSize: y,
                            buttonVariant: g,
                            withSecondaryColor: b,
                        } = e,
                        {
                            settings: { isMobile: A },
                        } = (0, _.g)(),
                        f = (0, d.y)(n, null),
                        { shouldBackwardButtonBeDisabled: T, shouldForwardButtonBeDisabled: N, shouldHideControls: j } = (0, c.Y)(f),
                        [L, S] = (0, r.useMemo)(() => {
                            let e = (0, s.A)(x, p);
                            return [A ? e[u.u.Mobile].start : e[u.u.Desktop].start, A ? e[u.u.Mobile].end : e[u.u.Desktop].end];
                        }, [p, A]),
                        k = (0, r.useCallback)(
                            (e) => {
                                var t;
                                let a = null == (t = f.current) ? void 0 : t.children[e],
                                    { current: i } = f;
                                if (!i || !(a instanceof HTMLElement)) return;
                                if (a.offsetLeft - i.scrollLeft < L) {
                                    i.scrollLeft = a.offsetLeft - L;
                                    return;
                                }
                                let l = i.scrollLeft + i.clientWidth - a.offsetLeft - a.offsetWidth;
                                l < S && (i.scrollLeft -= l - S);
                            },
                            [f, S, L],
                        ),
                        I = (0, r.useCallback)(
                            (e) => {
                                var t, i;
                                (k(e), null == (t = (i = a.props).onTabChange) || t.call(i, e));
                            },
                            [a, k],
                        ),
                        E = (0, r.cloneElement)(a, { forwardRef: f, className: (0, l.$)(v().wrapper, a.props.className, v().carousel, v().important), onTabChange: I });
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(
                            v().root,
                            {
                                [v().root_carouselBetweenArrows]: C,
                                [v().root_arrowLeft_hidden]: T,
                                [v().root_arrowRight_hidden]: N,
                                [v().root_arrow_hidden]: T && N && j,
                            },
                            t,
                        ),
                        'data-test-id': o.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, i.jsx)('div', { className: v().list, children: E }),
                            !A &&
                                (0, i.jsx)(m.X, {
                                    className: (0, l.$)(v().buttons, h),
                                    carouselRef: f,
                                    backwardControlClassName: v().control,
                                    forwardControlClassName: v().control,
                                    withSecondaryColor: b,
                                    buttonSize: y,
                                    buttonVariant: g,
                                }),
                        ],
                    });
                }),
                h = (0, r.forwardRef)((e, t) => (0, i.jsx)(C, { forwardRef: t, ...e }));
        },
        53281: (e) => {
            e.exports = {
                root: 'FullscreenPlayerDesktop_root___8vo1',
                important: 'FullscreenPlayerDesktop_important__dGfiL',
                header: 'FullscreenPlayerDesktop_header__OBhzq',
                modalContent: 'FullscreenPlayerDesktop_modalContent__Zs_LC',
                notification: 'FullscreenPlayerDesktop_notification__luD_J',
                closeButton: 'FullscreenPlayerDesktop_closeButton__MQ64s',
            };
        },
        53301: (e, t, a) => {
            'use strict';
            a.d(t, { V: () => l });
            var i = a(42205);
            let l = (e, t) => {
                if (!e) return { clipIds: [], activeClipIndex: 0 };
                let a = e
                        .split(',')
                        .map(Number)
                        .filter((e) => e >= 0),
                    l = (0, i.z)(a, t);
                return { clipIds: a, activeClipIndex: l };
            };
        },
        55737: (e) => {
            e.exports = {
                itemCounter_3: 'ClipsCarouselContent_itemCounter_3__c_H3V',
                item: 'ClipsCarouselContent_item__Yy7_P',
                important: 'ClipsCarouselContent_important__nZYA0',
                itemCounter_5: 'ClipsCarouselContent_itemCounter_5__QeQd_',
            };
        },
        55750: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => o });
            var i = a(72288),
                l = a(8655),
                s = a(69704);
            let n = { src: '/_next/static/media/lumen-face.061816fc.webp' },
                r = { src: '/_next/static/media/lumen.1a45b1d2.webp' },
                o = () => {
                    var e, t, a;
                    let { lumen: o } = (0, i.g)(),
                        { theme: c } = (0, s.W)(),
                        d = null == (e = o.themes) ? void 0 : e[null != c ? c : l.S.Dark],
                        u = o.hasCompletedInitialLoad ? r.src : void 0,
                        _ = null == d ? void 0 : d.cover.uri;
                    return {
                        cover: { uri: _, fallback: u },
                        fullCover: { uri: (null == d || null == (t = d.fullCover) ? void 0 : t.uri) || _, fallback: u },
                        faceCover: { uri: null == d || null == (a = d.faceCover) ? void 0 : a.uri, fallback: o.hasCompletedInitialLoad ? n.src : void 0 },
                        solidColor: null == d ? void 0 : d.solidColor,
                    };
                };
        },
        56386: (e) => {
            e.exports = {
                root: 'TopSectionRUWithBenefits_root__wF1_n',
                main: 'TopSectionRUWithBenefits_main__0igzf',
                logo: 'TopSectionRUWithBenefits_logo__PbF2i',
                moreInfoChildren: 'TopSectionRUWithBenefits_moreInfoChildren__9OEAu',
                title: 'TopSectionRUWithBenefits_title__pXmdX',
                benefits: 'TopSectionRUWithBenefits_benefits__GweJJ',
                benefit: 'TopSectionRUWithBenefits_benefit__12ENa',
                benefit_recommendation: 'TopSectionRUWithBenefits_benefit_recommendation__PMApk',
                benefitLogo: 'TopSectionRUWithBenefits_benefitLogo__ntii8',
                benefitLabelDesktop: 'TopSectionRUWithBenefits_benefitLabelDesktop__eITJ5',
                benefitLabelMobile: 'TopSectionRUWithBenefits_benefitLabelMobile__ndVcr',
                buySubscriptionBlock: 'TopSectionRUWithBenefits_buySubscriptionBlock___AM6p',
                goHomeLink: 'TopSectionRUWithBenefits_goHomeLink__EJjJD',
            };
        },
        56446: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => u });
            var i = a(88800),
                l = a(53548),
                s = a(50987),
                n = a(17392),
                r = a(31006),
                o = a(19696),
                c = a(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: a,
                            size: l,
                            radius: d,
                            iconSize: u,
                            disabled: _,
                            onClick: m,
                            iconClassName: p,
                            className: v,
                            forwardRef: x,
                            style: C,
                            children: h,
                        } = e,
                        { formatMessage: y } = (0, s.A)(),
                        g = y({ id: 'trailer.button-aria-label' });
                    return (0, i.jsx)(r.t, {
                        className: v,
                        color: 'secondary',
                        radius: d,
                        size: l,
                        variant: t,
                        withRipple: a,
                        flexIcon: !0,
                        'aria-label': g,
                        onClick: m,
                        ref: x,
                        icon: (0, i.jsx)(o.t, { variant: 'trailer', size: u, className: p }),
                        disabled: _,
                        'data-intersection-property-id': c.N,
                        style: C,
                        'data-test-id': n.S7.TRAILER_BUTTON,
                        children: h,
                    });
                },
                u = (0, l.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => f });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(84807),
                o = a(52104),
                c = a(18755),
                d = a(70471),
                u = a(5407),
                _ = a(9618),
                m = a(4795),
                p = a(55693),
                v = a(27277),
                x = a(72288),
                C = a(8990),
                h = a(50987),
                y = a(47580),
                g = a(95993),
                b = a(27157),
                A = a.n(b);
            let f = (0, s.PA)((e) => {
                var t;
                let {
                        className: a,
                        track: s,
                        meta: b,
                        beforeBlock: f,
                        controls: T,
                        playButtonCellRender: N,
                        withLightning: j,
                        isPlaying: L,
                        isCurrent: S,
                        togglePlay: k,
                        restartPlay: I,
                        onPlayClick: E,
                        playButtonIconSize: M,
                        skipFreemiumCloseListeningPaywall: P = !1,
                        ...w
                    } = e,
                    { shouldShowBuySubscriptionModal: O, showBuySubscriptionModal: R } = (0, _.q)(),
                    {
                        track: B,
                        fullscreenPlayer: D,
                        settings: { isMobile: F },
                        album: U,
                        albumCPA: { isPlusCPAPlayerBarEnabled: V },
                        paywall: { modal: H },
                    } = (0, x.g)(),
                    z = (0, r.D)(),
                    W = (0, o.g)(),
                    K = (0, u.P)(),
                    Y = ((e) => {
                        let { track: t, withLightning: a } = e,
                            { formatMessage: i } = (0, h.A)();
                        return ((e, t, a) => {
                            var i;
                            let { withLightning: l, isAvailable: s = e.isAvailable } = t,
                                n = (0, y.j)(null != (i = e.artists) ? i : []);
                            return s
                                ? [n, e.title, e.version, l && a({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(a({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(n, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: a, isAvailable: t.isAvailableForInteraction }, i);
                    })({ withLightning: j, track: s }),
                    q = ((e) => {
                        let { sonataState: t } = (0, x.g)(),
                            a = t.status === v.MT.LOADING_MEDIA_SOURCE || t.status === v.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let i = t.entityMeta.entityId;
                            return a && i === e;
                        }
                        return a;
                    })(s.entityId),
                    Q = V(U.id, null == (t = U.meta) ? void 0 : t.isNonMusic),
                    $ = s.isAvailable && O && !Q,
                    G = (0, m.N)(),
                    Z = s.isAvailable && G && !Q && !P,
                    X = (0, g.w)({ track: s, callback: k, isCurrent: S }),
                    J = (0, c.c)(() => {
                        B.open({ trackId: s.id, albumId: s.albumId });
                    }),
                    ee = (0, g.w)({ track: s, callback: J }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ea, ei] = (0, n.useState)(!1),
                    el = (0, c.c)(() => {
                        if (!K()) {
                            if ($) return void R();
                            if (Z) return void H.open();
                            (ea || L || (ei(!0), null == et || et()), X(), L || W(), null == E || E(!L));
                        }
                    }),
                    es = (0, c.c)(() => {
                        if (L) return void I();
                        el();
                    }),
                    en = (0, c.c)((e) => {
                        if (!s.isAvailable && !s.hasModalAccess) {
                            (O && s.isAvailableOnlyForPlus && R(), G && s.isAvailableOnlyForPlus && H.open());
                            return;
                        }
                        if ($) return void R();
                        let t = !F && (2 === e.detail || (1 === e.detail && s.hasTrackLink && !D.isOpened));
                        return Z && !t
                            ? void H.open()
                            : ((0, d.P)(e, A().ripple), F)
                              ? void el()
                              : 2 === e.detail
                                ? void es()
                                : void (1 === e.detail && s.hasTrackLink && !D.isOpened && (ee(), Z && H.open()));
                    }),
                    er = null == N ? void 0 : N({ onPlayButtonClick: el, isPlaying: L, isCurrent: S, isLoading: q, playButtonIconSize: M });
                return (0, i.jsxs)(C.C, {
                    ref: z,
                    'aria-label': Y,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': s.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: en,
                    className: (0, l.$)(A().root, { [A().root_disabled]: !s.isAvailableForInteraction, [A().root_current]: S && F }, a),
                    ...w,
                    children: [f, er, b, T],
                });
            });
        },
        57934: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => p });
            var i = a(53548),
                l = a(80822),
                s = a(78299),
                n = a(97342),
                r = a(98708),
                o = a(64179),
                c = a(21646),
                d = a(58779),
                u = a(98427);
            let _ = {
                    [u.b.HOME]: l.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: l.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: l.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: l.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: l.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: l.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: l.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: l.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: l.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: l.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: l.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: l.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: l.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: l.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: l.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: l.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: l.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: l.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: l.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: l.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: l.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: l.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                m = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                p = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, r.s)()) ? void 0 : e.evgenInstance,
                        { hash: a } = (0, o.g)(),
                        { screen: d, block: u, object: p, tab: v } = (0, c.j)(),
                        x = null == d ? void 0 : d.pageIdForFrom,
                        C = null == d ? void 0 : d.pageId,
                        { tabId: h, tabPos: y, isTabSelectedByDefault: g } = null != v ? v : {},
                        { blockId: b, blockType: A, blockPosX: f, blockPosY: T, objectsCount: N } = null != u ? u : {},
                        { objectType: j, objectId: L, objectPosX: S, objectPosY: k } = null != p ? p : {},
                        I = null == d ? void 0 : d.skeletonId;
                    return (0, i.useCallback)(
                        (e, i) => {
                            if (t && void 0 !== a && x)
                                if (m.some((e) => e === x)) {
                                    if (void 0 === A || void 0 === b || void 0 === j || void 0 === L) return;
                                    let e = _[x];
                                    if (!e) return;
                                    let i = {
                                        hash: a,
                                        pageId: e,
                                        tabId: h,
                                        tabPos: y,
                                        entityType: A,
                                        entityId: b,
                                        entityPosX: f,
                                        entityPosY: T,
                                        isTabSelectedByDefault: g,
                                        objectsCount: N,
                                        objectType: j,
                                        objectId: L,
                                        objectPosX: S,
                                        objectPosY: k,
                                        from: e,
                                        to: l.AppScreen.TrailerScreen,
                                    };
                                    if ((I && (i.skeletonId = I), Object.values(i).some((e) => void 0 === e))) return;
                                    (0, s.QS)(t, i);
                                } else {
                                    if (!C) return;
                                    let s = { hash: a, pageId: C, mainObjectType: e, mainObjectId: i, from: C, to: l.AppScreen.TrailerScreen };
                                    if (Object.values(s).some((e) => void 0 === e)) return;
                                    (0, n.Mu)(t, s);
                                }
                        },
                        [b, f, T, A, a, g, t, L, S, k, j, N, x, C, I, h, y],
                    );
                });
        },
        58660: (e) => {
            e.exports = {
                root: 'EditContentModal_root__spGT4',
                modalContent: 'EditContentModal_modalContent__uk5Di',
                header: 'EditContentModal_header__F6BJQ',
                title: 'EditContentModal_title__OFu19',
                content: 'EditContentModal_content__6yEGM',
                field: 'EditContentModal_field__rexIL',
                label: 'EditContentModal_label__Cf3Kp',
                input: 'EditContentModal_input__8O8GH',
                input_error: 'EditContentModal_input_error__fxTOr',
                buttons: 'EditContentModal_buttons__bHzfS',
                button: 'EditContentModal_button__usS1Z',
            };
        },
        59378: (e, t, a) => {
            'use strict';
            a.d(t, { A: () => c });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(34970),
                o = a.n(r);
            let c = (0, s.PA)((e) => {
                let {
                        className: t,
                        text: a = '',
                        maxTextLength: s,
                        minTextLength: r,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: d = !1,
                        placeholder: u,
                        onChangeFinish: _,
                        withOutline: m = !1,
                        readOnly: p = !1,
                        'aria-label': v,
                        'data-test-id': x,
                    } = e,
                    [C, h] = (0, n.useState)(a),
                    y = (0, n.useRef)(!1),
                    g = (0, n.useRef)(null),
                    b = (0, n.useCallback)((e) => {
                        h(e.target.value);
                    }, []),
                    A = (0, n.useCallback)(
                        (e) => {
                            if (d && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (y.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [d],
                    ),
                    f = (0, n.useCallback)(() => {
                        let e = C.trim();
                        y.current || (r && e.length < r) ? ((y.current = !1), null == _ || _(a)) : null == _ || _(e);
                    }, [C, y, r, _, a]);
                ((0, n.useEffect)(() => {
                    g.current && ((g.current.selectionStart = g.current.value.length), (g.current.selectionEnd = g.current.value.length));
                }, []),
                    (0, n.useLayoutEffect)(() => {
                        let e = g.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [g, C]));
                let T = (0, n.useMemo)(() => ('textarea' === c ? (e) => (0, i.jsx)('textarea', { ref: g, rows: 6, ...e }) : (e) => (0, i.jsx)('input', { ...e })), [c]);
                return (0, i.jsx)(T, {
                    className: (0, l.$)(o().root, t, { [o().root_textarea]: 'textarea' === c, [o().root_outline]: m }),
                    type: 'text',
                    value: C,
                    readOnly: p,
                    maxLength: s,
                    onBlur: f,
                    onChange: b,
                    onKeyDown: A,
                    placeholder: u,
                    'aria-label': v,
                    autoFocus: !0,
                    'data-test-id': x,
                });
            });
        },
        59918: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => s });
            var i = a(41039),
                l = a(29201);
            let s = (e) => {
                var t, a, s, n, r;
                return e
                    ? {
                          id: e.id,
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
                                            disclaimers: (0, l.H)(e.disclaimers),
                                        };
                                    })) || [],
                          name: e.name,
                          cover: { uri: e.coverUri || '', type: i.Q.PIC, prefix: '', custom: !1 },
                          ogImage: '',
                          derivedColors: { accent: '', average: e.averageColor || '', miniPlayer: '', waveText: '' },
                          available: e.isAvailable,
                          disclaimers: (0, l.H)(e.disclaimers),
                          counts: {
                              directAlbums: (null == (a = e.counts) ? void 0 : a.albums) || 0,
                              alsoAlbums: (null == (s = e.counts) ? void 0 : s.compilations) || 0,
                              tracks: (null == (n = e.counts) ? void 0 : n.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (r = e.trailer) ? void 0 : r.isAvailable) },
                          hasPromotions: !1,
                          genres: [],
                          links: [],
                          ticketsAvailable: !1,
                          ratings: { week: 0, month: 0, day: 0 },
                          composer: e.isComposer || !1,
                          various: e.various || !1,
                      }
                    : {
                          id: '',
                          name: '',
                          various: !1,
                          composer: !1,
                          decomposed: [],
                          ogImage: '',
                          hasPromotions: !1,
                          genres: [],
                          ticketsAvailable: !1,
                          links: [],
                          ratings: { week: 0, month: 0, day: 0 },
                          counts: { directAlbums: 0, alsoAlbums: 0, tracks: 0, alsoTracks: 0 },
                          available: !1,
                          disclaimers: [],
                      };
            };
        },
        60413: (e) => {
            e.exports = {
                root: 'TopSectionDesktop_root__lDNkV',
                wrapper: 'TopSectionDesktop_wrapper__sEPZr',
                content: 'TopSectionDesktop_content__356Uk',
                title: 'TopSectionDesktop_title__JFo6R',
                label: 'TopSectionDesktop_label__JmilG',
                buySubscriptionBlock: 'TopSectionDesktop_buySubscriptionBlock__dhv3Z',
            };
        },
        60906: (e) => {
            e.exports = {
                root: 'TrackComplaintModal_root__vMG5q',
                root_mobile: 'TrackComplaintModal_root_mobile__B470z',
                content: 'TrackComplaintModal_content__kFsQz',
                iframe: 'TrackComplaintModal_iframe__qp1Jv',
            };
        },
        61304: (e) => {
            e.exports = {
                root: 'BuySubscriptionBlock_root__vcGLK',
                text_main: 'BuySubscriptionBlock_text_main__fU5RA',
                text_addition: 'BuySubscriptionBlock_text_addition__bbHYT',
                text_secondary: 'BuySubscriptionBlock_text_secondary__ZT9ke',
                buttonContainer: 'BuySubscriptionBlock_buttonContainer__Tu2hm',
                buttonContainer_columnLayout: 'BuySubscriptionBlock_buttonContainer_columnLayout__MH7PE',
                root_withSecondButton: 'BuySubscriptionBlock_root_withSecondButton___v2dL',
                button: 'BuySubscriptionBlock_button__EqUAg',
                stickyContainer: 'BuySubscriptionBlock_stickyContainer__yA50y',
                stickyContainer_enter: 'BuySubscriptionBlock_stickyContainer_enter__50hEo',
                stickyContainer_enter_active: 'BuySubscriptionBlock_stickyContainer_enter_active__4vFVC',
                'animation-show': 'BuySubscriptionBlock_animation-show__xlvuU',
                stickyContainer_exit: 'BuySubscriptionBlock_stickyContainer_exit__9Axef',
                stickyContainer_exit_active: 'BuySubscriptionBlock_stickyContainer_exit_active__HjXVn',
                'animation-hide': 'BuySubscriptionBlock_animation-hide__gnUki',
            };
        },
        61386: (e) => {
            e.exports = {
                root: 'MainCardDesktop_root__qa00U',
                root_horizontal: 'MainCardDesktop_root_horizontal__Fy_E0',
                textContainer: 'MainCardDesktop_textContainer__mzWGu',
                imageContainer: 'MainCardDesktop_imageContainer__81MQy',
                image: 'MainCardDesktop_image__nUJz3',
                root_vertical: 'MainCardDesktop_root_vertical__KGeJ2',
                imageContainer_align_center: 'MainCardDesktop_imageContainer_align_center__kEU_O',
                imageContainer_align_right: 'MainCardDesktop_imageContainer_align_right__T12Qo',
                text: 'MainCardDesktop_text__omw7l',
            };
        },
        61898: (e) => {
            e.exports = {
                title: 'ArtistStats_title__Yxyh1',
                count: 'ArtistStats_count__8h5zM',
                stats: 'ArtistStats_stats__Hammf',
                statsNumber_positive: 'ArtistStats_statsNumber_positive__GlukF',
                statsNumber_negative: 'ArtistStats_statsNumber_negative__C0bH5',
            };
        },
        62214: (e) => {
            e.exports = {
                root: 'PlayQueueTitle_root__E2XOW',
                root_withDnD: 'PlayQueueTitle_root_withDnD__8kctq',
                linkContainer: 'PlayQueueTitle_linkContainer__xqLIj',
                titleIcon: 'PlayQueueTitle_titleIcon__z1B_p',
                title: 'PlayQueueTitle_title__q3ppG',
                linkText: 'PlayQueueTitle_linkText__9mgvM',
                heading: 'PlayQueueTitle_heading__JrzQq',
                heading_withOffset: 'PlayQueueTitle_heading_withOffset__ZRyEr',
                subTitle: 'PlayQueueTitle_subTitle__RzrJA',
                modeTitle: 'PlayQueueTitle_modeTitle__KixWV',
            };
        },
        63028: (e) => {
            e.exports = {
                root: 'ArtistAboutModalImageSlider_root__L18Xb',
                button: 'ArtistAboutModalImageSlider_button__GPXyc',
                image: 'ArtistAboutModalImageSlider_image__3CTLr',
                moreCovers: 'ArtistAboutModalImageSlider_moreCovers__7oDPM',
                moreCoversText: 'ArtistAboutModalImageSlider_moreCoversText__W_P8L',
            };
        },
        63807: (e, t, a) => {
            'use strict';
            a.d(t, { B: () => i });
            let i = (0, a(53548).createContext)({
                title: null,
                setTitle: () => {},
                titleElement: null,
                scrollElement: null,
                setTitleElement: () => {},
                child: null,
                setChild: () => {},
                childElement: null,
                setChildElement: () => {},
                isScrolledChild: !1,
                isScrolledTitle: !1,
                isScrolling: !1,
                isHeaderHidden: !1,
            });
        },
        63983: (e) => {
            e.exports = {
                root: 'FullscreenPlayerMobile_root__Sqyh0',
                important: 'FullscreenPlayerMobile_important__1lAN3',
                header: 'FullscreenPlayerMobile_header__8KH28',
                headerCenter: 'FullscreenPlayerMobile_headerCenter___EqSP',
                modalContent: 'FullscreenPlayerMobile_modalContent__m2cbB',
                castButton: 'FullscreenPlayerMobile_castButton__3ZgER',
                footer: 'FullscreenPlayerMobile_footer__LRvhK',
                footerContainer: 'FullscreenPlayerMobile_footerContainer__aupK1',
                playQueueButton_active: 'FullscreenPlayerMobile_playQueueButton_active__CG2s8',
                syncLyricsButton_active: 'FullscreenPlayerMobile_syncLyricsButton_active__6L4YF',
                notification: 'FullscreenPlayerMobile_notification__V1cxP',
            };
        },
        64184: (e, t, a) => {
            'use strict';
            a.d(t, { _: () => i });
            var i = (function (e) {
                return ((e.INFO = 'INFO'), (e.SUCCESS = 'SUCCESS'), e);
            })({});
        },
        64310: (e, t, a) => {
            'use strict';
            a.d(t, { n: () => o });
            var i = a(88800),
                l = a(65724),
                s = a(1952),
                n = a(48082),
                r = a.n(n);
            let o = (e) => {
                let { className: t, textClassName: a, isActive: n } = e;
                return (0, i.jsx)('div', { className: (0, l.$)(r().root, t), children: (0, i.jsx)(s.W, { className: (0, l.$)(r().text, a), isActive: n, radius: 's' }) });
            };
        },
        65480: (e) => {
            e.exports = {
                content_ru: 'BooksSectionMobile_content_ru__xiiQh',
                content_by: 'BooksSectionMobile_content_by__t_UNK',
                card: 'BooksSectionMobile_card__t6bb7',
                logo_ru: 'BooksSectionMobile_logo_ru__cnYJJ',
                logo_en: 'BooksSectionMobile_logo_en__wcgiD',
            };
        },
        65797: (e) => {
            e.exports = {
                root: 'PaywallFooter_root__L_WxQ',
                link: 'PaywallFooter_link__rbIbe',
                important: 'PaywallFooter_important__bAbYb',
                list: 'PaywallFooter_list__WeuCr',
                list_primary: 'PaywallFooter_list_primary__A6hNR',
                list_secondary: 'PaywallFooter_list_secondary__QH2qi',
                item: 'PaywallFooter_item__4rY_9',
                ageRestriction: 'PaywallFooter_ageRestriction__bOKoH',
            };
        },
        66022: (e) => {
            e.exports = {
                icon: 'PlayQueueButton_icon__7fc0G',
                icon_active: 'PlayQueueButton_icon_active__4A8H2',
                animation_scaled: 'PlayQueueButton_animation_scaled__w_Wir',
                scale: 'PlayQueueButton_scale__dXShR',
                animation_unscaled: 'PlayQueueButton_animation_unscaled__Lt_j9',
                unscale: 'PlayQueueButton_unscale__BlmKQ',
            };
        },
        66197: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => i });
            var i = (function (e) {
                return ((e.VIDEO = 'video-ad-player'), (e.SLOT = 'video-ad-container'), e);
            })({});
        },
        67542: (e) => {
            e.exports = { root: 'PaywallRU_root__X8j2f' };
        },
        67984: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => h, D: () => x });
            var i = a(88800),
                l = a(65724),
                s = a(11558),
                n = a(53548),
                r = a(33580),
                o = a(80822),
                c = a(94394),
                d = a(17392),
                u = a(58205),
                _ = a(18486),
                m = a(31764),
                p = a(44616),
                v = a.n(p),
                x = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let C = (e) => {
                    let {
                            className: t,
                            forwardRef: a,
                            isShimmerVisible: p,
                            isColumnsShimmerVisible: x,
                            isHeaderWithoutControls: C,
                            maxColumnsCount: h,
                            carouselItemClassName: y,
                            carouselClassName: g,
                            children: b,
                            itemsCountPerColumn: A,
                            shimmer: f,
                            viewAllActionLink: T,
                            blockHeaderClassName: N,
                            additionalControl: j,
                            blockHeaderDescription: L,
                            blockHeaderTitle: S,
                            blockHeaderCoverUrl: k,
                            withBlockHeaderDescription: I,
                            withBlockHeaderCover: E,
                            blockHeaderHeadingVariant: M,
                            isShimmerActive: P,
                            shouldResetCarouselScroll: w,
                            beforeCarousel: O,
                            ...R
                        } = e,
                        [B, D] = (0, n.useState)(),
                        F = (0, n.useId)(),
                        U = (0, n.useRef)(null),
                        V = 'two' === h,
                        H = 'string' == typeof T ? String(T) : '',
                        z = null != x ? x : p,
                        W = (0, n.useCallback)(
                            (e) => {
                                let t = (0, s.A)(e, A).slice(0, V ? 2 : 1);
                                return (
                                    1 === t.length ? D('one') : D('two'),
                                    t.map((e, t) => (0, i.jsx)('div', { className: v().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [A, V],
                        ),
                        K = (0, n.useMemo)(() => {
                            if (z) return W(Array.from({ length: 2 * A }, (e, t) => (0, n.cloneElement)(f, { key: t })));
                            return W(b);
                        }, [b, W, z, A, f]),
                        Y = (0, n.useMemo)(
                            () =>
                                C
                                    ? null
                                    : (0, i.jsxs)('div', {
                                          className: v().controlsContainer,
                                          children: [j, (0, i.jsx)(m.X, { carouselRef: U, className: v().controls, backwardControlClassName: v().backwardControl })],
                                      }),
                            [j, C],
                        );
                    return (
                        (0, n.useEffect)(() => {
                            U.current && w && U.current.scrollTo(0, 0);
                        }, [w]),
                        (0, i.jsxs)('section', {
                            ref: a,
                            className: (0, l.$)(v().root, t),
                            ...(0, r.OZ)(R),
                            children: [
                                (0, i.jsx)(c.B, {
                                    objectType: o.DomainObjectType.Shortcut,
                                    objectId: H,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(_.T, {
                                        coverUrl: k,
                                        title: S,
                                        description: L,
                                        className: N,
                                        labeledForId: F,
                                        viewAllActionLink: T,
                                        controls: Y,
                                        isShimmerVisible: p,
                                        isShimmerActive: P,
                                        withDescription: I,
                                        withCover: E,
                                        headingVariant: M,
                                    }),
                                }),
                                O,
                                (0, i.jsx)(u.F, {
                                    itemClassName: (0, l.$)(v().item, v()['item_columns_'.concat(z && V ? 'two' : B)], y),
                                    className: g,
                                    ref: U,
                                    'aria-labelledby': F,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: K,
                                }),
                            ],
                        })
                    );
                },
                h = (0, n.forwardRef)((e, t) => (0, i.jsx)(C, { forwardRef: t, ...e }));
        },
        68164: (e) => {
            e.exports = {
                line: 'SyncLyricsScroller_line__Vh6WN',
                counter: 'SyncLyricsScroller_counter__B2E7K',
                counterLine: 'SyncLyricsScroller_counterLine__NpBT4',
                root: 'SyncLyricsScroller_root__amiLm',
                root_withVisibleUpperLyrics: 'SyncLyricsScroller_root_withVisibleUpperLyrics__d7noO',
                root_withVisibleScrolledLyrics: 'SyncLyricsScroller_root_withVisibleScrolledLyrics__lowGE',
                root_intro: 'SyncLyricsScroller_root_intro__13gls',
                root_outro: 'SyncLyricsScroller_root_outro__XlDH5',
                line_last: 'SyncLyricsScroller_line_last__liS_1',
                root_prepare: 'SyncLyricsScroller_root_prepare__h0Gf1',
                line_active: 'SyncLyricsScroller_line_active__6lLvH',
            };
        },
        68817: (e) => {
            e.exports = {
                root: 'VibeCardView_root__bt_Xt',
                root_loading: 'VibeCardView_root_loading__J8fOe',
                cover: 'VibeCardView_cover__fBDH_',
                cover_round: 'VibeCardView_cover_round__LPs63',
                cover_square: 'VibeCardView_cover_square__C45qF',
                cover_loading: 'VibeCardView_cover_loading__kpdrp',
                shimmer: 'VibeCardView_shimmer__Rp6yh',
                shimmer_loading: 'VibeCardView_shimmer_loading__74dZm',
                animation: 'VibeCardView_animation__x3VEI',
                image: 'VibeCardView_image__5fXOh',
            };
        },
        69323: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => F });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(50987),
                o = a(33580),
                c = a(80822),
                d = a(7600),
                u = a(84807),
                _ = a(17392),
                m = a(18593),
                p = a(18755),
                v = a(31006),
                x = a(71142),
                C = a(74402),
                h = a(15757),
                y = a(24767),
                g = a(13946),
                b = a(16717),
                A = a(44318),
                f = a(64284),
                T = a(98427),
                N = a(84384),
                j = a(54965),
                L = a(97361),
                S = a(99313),
                k = a(20585),
                I = a(39079),
                E = a(72288),
                M = a(90224),
                P = a(91292),
                w = a(16704),
                O = a(8299),
                R = a(9512),
                B = a(90865),
                D = a.n(B);
            let F = (0, s.PA)((e) => {
                var t;
                let { titleClassName: a, artistLinkClassName: s, clip: B, withVideo: F = !0, artistIdWithoutLink: U, shouldOpenModalOnCardClick: V = !0 } = e,
                    { fullscreenVideoPlayer: H } = (0, E.g)(),
                    { formatMessage: z } = (0, r.A)(),
                    W = (0, A.C)(),
                    { from: K } = (0, N.f)({ pageId: T.b.VIDEO_PLAYER, contextId: H.state.contextId, contextType: m.K.Various, blockId: f.U.CLIPS }),
                    Y = (0, L.P)(null != (t = B.duration) ? t : 0),
                    q = (0, d.S)(),
                    Q = (0, u.D)(),
                    { videoRef: $, handleMouseEnter: G, handleMouseLeave: Z } = (0, R.s)(),
                    X = F && B.previewUrl,
                    J = (0, n.useMemo)(() => H.ids.indexOf(B.clipId), [H, B.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, I.D)({
                        playContextParams: {
                            contextData: { type: m.K.Various, meta: { id: S.H.VARIOUS_CLIP_CONTEXT }, from: K },
                            queueParams: { index: J },
                            entitiesData: H.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(B.clipId),
                        sonataState: H.state,
                        playbackId: k.V.CLIP,
                    }),
                    ea = V ? B.url : (0, b.J)(H.ids, J),
                    ei = (0, p.c)(() => {
                        V ? (W([B.clipId]), q({ to: c.AppScreen.VideoScreen })) : ee || et();
                    }),
                    el = (0, O.X)({ clip: B, callback: ei }),
                    es = z({ id: 'entity-names.clip-name' }, { clipName: B.title }),
                    en = (0, n.useId)(),
                    er = B.isAvailable && B.isRestrictedByContentSettings,
                    eo = (0, n.useMemo)(
                        () =>
                            !B.isAvailable || er
                                ? (0, i.jsxs)(h.t, {
                                      radius: 'm',
                                      className: D().unavailableCover,
                                      children: [
                                          (0, i.jsx)(C.A, { className: D().image, iconVariant: 'unavailable', 'data-test-id': _.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                          er &&
                                              (0, i.jsx)(v.t, {
                                                  className: D().restrictionButton,
                                                  variant: 'text',
                                                  withRipple: !1,
                                                  'aria-label': es,
                                                  'aria-describedby': en,
                                                  'aria-haspopup': 'dialog',
                                                  onClick: el,
                                                  'data-test-id': _.S7.ENTITY_COVER_BUTTON,
                                              }),
                                      ],
                                  })
                                : (0, i.jsxs)(h.t, {
                                      radius: 'm',
                                      className: (0, l.$)(D().view, D().cover),
                                      onMouseEnter: G,
                                      onMouseLeave: Z,
                                      onClick: el,
                                      children: [
                                          X &&
                                              (0, i.jsx)('video', {
                                                  className: D().media,
                                                  ref: $,
                                                  poster: B.thumbnail && (0, o.oZ)(B.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, i.jsx)('source', { src: B.previewUrl, type: 'video/mp4' }),
                                              }),
                                          B.thumbnail &&
                                              (0, i.jsx)(C._, {
                                                  className: D().image,
                                                  'aria-hidden': !0,
                                                  src: B.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: o.oZ,
                                              }),
                                          void 0 !== B.duration &&
                                              (0, i.jsx)(y.t, {
                                                  role: 'text',
                                                  'aria-label': Y,
                                                  variant: 'span',
                                                  className: D().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: (0, j.E)(B.duration, B.duration) }),
                                              }),
                                          (0, i.jsx)(w.D, { variant: 'filled', className: D().playButton, onClick: el, iconSize: 'xl' }),
                                      ],
                                  }),
                        [Y, B.isAvailable, B.thumbnail, B.previewUrl, B.duration, es, en, G, Z, el, er, X, $],
                    ),
                    ec = (0, n.useMemo)(
                        () =>
                            B.hasArtists
                                ? (0, i.jsx)(
                                      g.i,
                                      { linkClassName: (0, l.$)(D().artistLink, s), artists: B.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: U },
                                      B.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [U, B, s],
                    );
                return (0, i.jsx)(x.M, {
                    ref: Q,
                    className: D().root,
                    explicitMarkComponent:
                        B.explicitDisclaimer &&
                        (0, i.jsx)('span', {
                            'aria-hidden': er,
                            children: (0, i.jsx)(
                                M.N,
                                { id: en, getDescriptionTexts: B.getDescriptionTexts, variant: B.explicitDisclaimer, size: 'xxs' },
                                B.getKey('ExplicitMarkIcon'),
                            ),
                        }),
                    'aria-label': es,
                    srTitle: !er && (0, i.jsx)(P.N, { className: D().srTitleLink, href: ea, onClick: el, children: es }),
                    title: (0, i.jsxs)(
                        y.t,
                        {
                            className: (0, l.$)(D().title, a),
                            variant: 'div',
                            type: 'entity',
                            size: 'm',
                            weight: 'medium',
                            lineClamp: 1,
                            'aria-hidden': !0,
                            children: [
                                (0, i.jsx)(P.N, {
                                    className: D().titleLink,
                                    href: ea,
                                    tabIndex: -1,
                                    'aria-label': es,
                                    onClick: el,
                                    'data-test-id': _.Kq.clip.CLIP_META_TITLE,
                                    children: B.title,
                                }),
                                B.version && (0, i.jsx)(y.t, { className: D().version, variant: 'span', children: ' '.concat(B.version) }),
                            ],
                        },
                        B.getKey('Title'),
                    ),
                    view: eo,
                    description: ec,
                    'data-test-id': _.Kq.clip.CLIP_CARD,
                });
            });
        },
        69824: (e) => {
            e.exports = {
                root: 'ArtistAboutModalContent_root__XGW1F',
                header: 'ArtistAboutModalContent_header__ws7Ap',
                title: 'ArtistAboutModalContent_title__hMO2k',
                subtitle: 'ArtistAboutModalContent_subtitle__OpssN',
                descriptionWrapper: 'ArtistAboutModalContent_descriptionWrapper__jNL4G',
                description: 'ArtistAboutModalContent_description__KlWvL',
                readMoreButton: 'ArtistAboutModalContent_readMoreButton__1ageU',
                bandlinkScanner: 'ArtistAboutModalContent_bandlinkScanner__Fwv2x',
            };
        },
        70278: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(59918);
            let l = (e) => {
                var t;
                if (!e)
                    return {
                        id: 0,
                        title: '',
                        availableForOptions: [],
                        availableForPremiumUsers: !0,
                        artists: [],
                        volumes: [],
                        ogImage: '',
                        availablePartially: !1,
                        trackCount: 0,
                        recent: !1,
                        veryImportant: !1,
                        labels: [],
                        metaType: '',
                        availableForMobile: !0,
                    };
                let a = (null == (t = e.artists) ? void 0 : t.map(i.N)) || [];
                return {
                    id: e.id,
                    title: e.title,
                    type: e.type,
                    coverUri: e.coverUri,
                    year: e.year,
                    version: e.version,
                    availableForOptions: e.availableForOptions || [],
                    availableForPremiumUsers: e.availableForPremiumUsers || !0,
                    artists: a,
                    volumes: [],
                    ogImage: e.coverUri || '',
                    availablePartially: !1,
                    trackCount: e.trackCount || 0,
                    recent: !1,
                    veryImportant: !1,
                    labels: [],
                    metaType: '',
                    availableForMobile: !0,
                };
            };
        },
        70322: (e, t, a) => {
            'use strict';
            a.d(t, { h: () => v });
            var i = a(88800),
                l = a(65724),
                s = a(80822),
                n = a(7600),
                r = a(84807),
                o = a(17392),
                c = a(18755),
                d = a(31006),
                u = a(24767),
                _ = a(72288),
                m = a(72858),
                p = a.n(m);
            let v = (e) => {
                let { className: t, text: a } = e,
                    {
                        settings: { isMobile: m },
                        paywall: v,
                    } = (0, _.g)(),
                    x = (0, n.S)(),
                    C = (0, r.D)(),
                    h = (0, c.c)((e) => {
                        (v.openModal(), e.stopPropagation(), x({ to: s.AppScreen.PaywallScreen }));
                    });
                return m
                    ? (0, i.jsx)(d.t, {
                          ref: C,
                          onClick: h,
                          className: (0, l.$)(p().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          children: (0, i.jsx)(u.t, { className: p().title, weight: 'bold', variant: 'div', size: 'l', children: a }),
                      })
                    : (0, i.jsx)(d.t, {
                          ref: C,
                          onClick: h,
                          className: (0, l.$)(p().root, t),
                          color: 'plus',
                          size: 'm',
                          radius: 'xxxl',
                          'data-test-id': o.S7.PLUS_PAYWALL_BUTTON,
                          children: (0, i.jsx)(u.t, { className: p().title, weight: 'bold', variant: 'div', size: 'm', children: a }),
                      });
            };
        },
        70558: (e) => {
            e.exports = { root: 'TextBlockShimmer_root__og5Bj', shimmer: 'TextBlockShimmer_shimmer__TpDdq' };
        },
        70810: (e) => {
            e.exports = { root: 'ArtistSocialLinks_root__9wQxA', link: 'ArtistSocialLinks_link__UFvCL', icon: 'ArtistSocialLinks_icon__Y9VLu' };
        },
        71335: (e) => {
            e.exports = {
                root: 'TrackModalLyricsShimmer_root__t88sX',
                title: 'TrackModalLyricsShimmer_title__lIyk4',
                lyrics: 'TrackModalLyricsShimmer_lyrics__BSM_Q',
                important: 'TrackModalLyricsShimmer_important__U1BbD',
                button: 'TrackModalLyricsShimmer_button__uAG_w',
            };
        },
        71594: (e, t, a) => {
            'use strict';
            a.d(t, { s: () => i });
            let i = RegExp('(px|%)$');
        },
        71660: (e) => {
            e.exports = { text: 'FreePlayerLoginNotification_text__u7Wr5', loginButton: 'FreePlayerLoginNotification_loginButton__ogYTA' };
        },
        71716: (e) => {
            e.exports = {
                root: 'PlayQueueAfterPlayingBlock_root__A7_wI',
                title: 'PlayQueueAfterPlayingBlock_title__nS_nG',
                title_withDnD: 'PlayQueueAfterPlayingBlock_title_withDnD__jsVTk',
                prevTrack: 'PlayQueueAfterPlayingBlock_prevTrack__wDAPP',
                animatedContent: 'PlayQueueAfterPlayingBlock_animatedContent__6rvOT',
                animatedContent_moveToTop: 'PlayQueueAfterPlayingBlock_animatedContent_moveToTop__bW549',
                'move-to-top': 'PlayQueueAfterPlayingBlock_move-to-top__c_AzJ',
                animatedContent_moveFromTop: 'PlayQueueAfterPlayingBlock_animatedContent_moveFromTop__ZLgMV',
                'move-from-top': 'PlayQueueAfterPlayingBlock_move-from-top___8bwu',
                'move-prev-track-from-top': 'PlayQueueAfterPlayingBlock_move-prev-track-from-top__XY1VA',
                animatedContent_moveFromTopSingleTrack: 'PlayQueueAfterPlayingBlock_animatedContent_moveFromTopSingleTrack__rrewW',
                'move-from-top-single-track': 'PlayQueueAfterPlayingBlock_move-from-top-single-track__8po97',
                'move-prev-track-from-top-single-track': 'PlayQueueAfterPlayingBlock_move-prev-track-from-top-single-track__ySSca',
            };
        },
        71880: (e) => {
            e.exports = {
                root: 'TrackLyricsModal_root__KsVRf',
                header: 'TrackLyricsModal_header__nWar3',
                modalContent: 'TrackLyricsModal_modalContent__uYdL2',
                content: 'TrackLyricsModal_content__Cstzi',
                explicitMark: 'TrackLyricsModal_explicitMark__eL04d',
                important: 'TrackLyricsModal_important__0Ie9h',
                version: 'TrackLyricsModal_version__l9sxZ',
                overlay: 'TrackLyricsModal_overlay__0Ehwu',
            };
        },
        72110: (e) => {
            e.exports = { root: 'PaywallBY_root__XMtUB' };
        },
        72806: (e) => {
            e.exports = {
                root: 'VideoPlayerBarDesktop_root__OxypO',
                info: 'VideoPlayerBarDesktop_info__ulYvU',
                infoCard: 'VideoPlayerBarDesktop_infoCard__mE___',
                coverContainer: 'VideoPlayerBarDesktop_coverContainer__xV_VP',
                cover: 'VideoPlayerBarDesktop_cover__Nf4WW',
                description: 'VideoPlayerBarDesktop_description__sAiwG',
                artists: 'VideoPlayerBarDesktop_artists__PNY62',
                artistLink: 'VideoPlayerBarDesktop_artistLink__FgFZ8',
                infoButtons: 'VideoPlayerBarDesktop_infoButtons__9xWZ3',
                sonata: 'VideoPlayerBarDesktop_sonata__VrtGS',
                meta: 'VideoPlayerBarDesktop_meta__KlPBv',
                slider: 'VideoPlayerBarDesktop_slider__xULTh',
                important: 'VideoPlayerBarDesktop_important__HR9Xf',
            };
        },
        72858: (e) => {
            e.exports = { root: 'PlusPaywallButton_root__ftsxl', title: 'PlusPaywallButton_title__8PpX0', subtitle: 'PlusPaywallButton_subtitle__brC59' };
        },
        73240: (e) => {
            e.exports = {
                root: 'FullscreenVideoPlayerDesktop_root__a69Pd',
                important: 'FullscreenVideoPlayerDesktop_important__NvXzL',
                header: 'FullscreenVideoPlayerDesktop_header__oiftJ',
                modalContent: 'FullscreenVideoPlayerDesktop_modalContent__YeGCV',
                closeButton: 'FullscreenVideoPlayerDesktop_closeButton__OqSFs',
                logoLink: 'FullscreenVideoPlayerDesktop_logoLink__o92zi',
                logo_ru: 'FullscreenVideoPlayerDesktop_logo_ru__uRbpz',
                logo_en: 'FullscreenVideoPlayerDesktop_logo_en__mBcdF',
            };
        },
        73441: (e) => {
            e.exports = { button: 'CrackdownModal_button__IWTpu', important: 'CrackdownModal_important__eKBtD', buttonMainText: 'CrackdownModal_buttonMainText__pAlET' };
        },
        73531: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => w });
            var i = a(88800),
                l = a(84961),
                s = a(80822),
                n = a(46640),
                r = a(17392),
                o = a(18755),
                c = a(31006),
                d = a(81038),
                u = a(53548),
                _ = a(50987),
                m = a(7600),
                p = a(21377),
                v = a(29595),
                x = a(74965),
                C = a(72288),
                h = a(27506),
                y = a(66943),
                g = a(74648),
                b = a(58390),
                A = a(78126),
                f = a(37848),
                T = a(24767),
                N = a(98427),
                j = a(4370),
                L = a(59304),
                S = a(1500),
                k = a(52819),
                I = a.n(k);
            let E = (e) => {
                    let { closeToast: t } = e,
                        a = (0, b.usePathname)() !== j.Z.collectionVibeRooms.href;
                    return (
                        (0, A.u)(),
                        (0, i.jsx)(L.$, {
                            closeToast: t,
                            className: I().root,
                            message: (0, i.jsxs)('div', {
                                className: I().message,
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: I().info,
                                        children: [
                                            (0, i.jsx)(T.t, {
                                                variant: 'h2',
                                                type: 'controls',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, i.jsx)(g.A, { id: 'multivibe.room-limit-exceeded-title' }),
                                            }),
                                            (0, i.jsx)(T.t, {
                                                variant: 'div',
                                                type: 'controls',
                                                size: 'xs',
                                                children: (0, i.jsx)(g.A, { id: 'multivibe.room-limit-exceeded-description' }),
                                            }),
                                        ],
                                    }),
                                    a && (0, i.jsx)('div', { className: I().button, children: (0, i.jsx)(S.m, { isBlock: !1 }) }),
                                ],
                            }),
                        })
                    );
                },
                M = (e) => {
                    let { closeToast: t } = e;
                    return (0, i.jsx)(f.a, {
                        shouldTrackIncomingDeeplink: !1,
                        pageId: s.AppScreen.MultivibeLimitScreen,
                        pageIdForFrom: N.b.MULTIVIBE_LIMIT_SCREEN,
                        pageStyle: s.PageStyles.Sheet,
                        pagePlacement: s.PagePlacements.Bottom,
                        children: (0, i.jsx)(E, { closeToast: t }),
                    });
                };
            var P = a(46372);
            let w = (0, l.PA)((e) => {
                let { title: t, isBlock: a = !1, onSuccess: l } = e,
                    { createVibeRoom: g, isPending: b } = ((e) => {
                        let { onSuccess: t } = e,
                            { multivibe: a } = (0, C.g)(),
                            { notify: l } = (0, x.l)(),
                            { formatMessage: n } = (0, _.A)(),
                            { initCopyVibeRoomInviteLink: r } = (0, P.r)({ onSuccess: t }),
                            c = (0, m.S)(),
                            [d, g] = (0, u.useState)(!1),
                            b = (0, u.useRef)(!1),
                            A = (0, o.c)(() => {
                                (g(!1), (b.current = !1));
                            });
                        return {
                            createVibeRoom: (0, o.c)(async () => {
                                if (b.current) return;
                                (g(!0), (b.current = !0));
                                let { copy: e, cancel: t } = r(),
                                    o = await a.createRoom(),
                                    d = a.createdRoomId;
                                if (o === h.F.ERROR && a.errorName === p.z.ROOM_LIMIT_EXCEEDED) {
                                    (t(), l((0, i.jsx)(M, {}), { containerId: v.u.INFO }), c({ to: s.AppScreen.MultivibeLimitScreen }), a.resetErrorName(), A());
                                    return;
                                }
                                if (o === h.F.OK && d) {
                                    (await e(d), A());
                                    return;
                                }
                                (t(), l((0, i.jsx)(y.h, { error: n({ id: 'error-messages.multivibe-create-link' }) }), { containerId: v.u.ERROR }), A());
                            }),
                            isPending: d,
                        };
                    })({ onSuccess: l }),
                    A = (0, n.D)(),
                    f = (0, o.c)(() => {
                        (A({ actionType: s.ActionType.Copied, userInteractionType: s.UserInteractionType.Tap }), g());
                    });
                return (0, i.jsx)(c.t, {
                    color: 'primary',
                    size: 'default',
                    onClick: f,
                    disabled: b,
                    spinner: b ? (0, i.jsx)(d.y, { size: 'xs' }) : void 0,
                    radius: 'xxxl',
                    isBlock: a,
                    'data-test-id': r.Kq.multivibe.MULTIVIBE_CREATE_ROOM_BUTTON,
                    children: t,
                });
            });
        },
        73805: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => w });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(50987),
                o = a(80822),
                c = a(17392),
                d = a(18755),
                u = a(19696),
                _ = a(24792),
                m = a(24767),
                p = a(42174),
                v = a(31006);
            let x = (e) => {
                let { className: t, variant: a = 'text', onClick: l, iconClassName: s, iconSize: o, size: d = 's', ariaLabel: _ } = e,
                    { formatMessage: m } = (0, r.A)(),
                    p = null != _ ? _ : m({ id: 'play-queue.delete-from-queue' }),
                    x = (0, n.useCallback)(
                        (e) => {
                            (null == l || l(), e.stopPropagation());
                        },
                        [l],
                    );
                return (0, i.jsx)(v.t, {
                    className: t,
                    withRipple: !1,
                    variant: a,
                    size: d,
                    radius: 'round',
                    'aria-label': p,
                    onClick: x,
                    icon: (0, i.jsx)(u.t, { size: o, className: s, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var C = a(5407),
                h = a(57934),
                y = a(55693),
                g = a(72288),
                b = a(49738),
                A = a(56446),
                f = a(64546),
                T = a(29831),
                N = a(30123),
                j = a(54965),
                L = a(11534),
                S = a(82092),
                k = a.n(S),
                I = a(79262),
                E = a(41867),
                M = a.n(E);
            let P = (0, s.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: a } = (0, r.A)();
                    return t.isDownloaded
                        ? (0, i.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': a({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, i.jsx)(I.A, { value: t.downloadingProgress, size: 16, className: M().downloadingProgress, progressBarClassName: M().progress })
                          : null;
                }),
                w = (0, s.PA)((e) => {
                    var t;
                    let {
                            className: a,
                            track: s,
                            withLightning: v,
                            ignoreDislikedStyles: S,
                            onLikeClick: I,
                            onContextMenuLike: E,
                            onContextMenuDislike: M,
                            utmLink: w,
                            withSecondaryColor: O,
                            handleRemove: R,
                            withTrailer: B = !0,
                            likeIconSize: D = 'xxs',
                            removeButtonAriaLabel: F,
                            hideControls: U,
                        } = e,
                        { user: V, trailer: H } = (0, g.g)(),
                        { formatMessage: z } = (0, r.A)(),
                        { sendLikeSearchFeedback: W } = (0, y.z)(),
                        [K, Y] = (0, n.useState)(!1),
                        [q, Q] = (0, n.useState)(!1),
                        $ = (0, C.P)(),
                        G = (0, p.K)(s),
                        {
                            duration: Z,
                            lightning: X,
                            ugc: J,
                        } = ((e, t, a) => {
                            var i;
                            let { withLightning: l, isUGC: s } = t,
                                n = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / N.k7);
                                              return (0, j.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== n ? { text: n, ariaLabel: (0, T.j)(Math.round((null != (i = e.durationMs) ? i : 0) / 1e3), a) } : null,
                                lightning: l ? { label: a({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: s ? { label: a({ id: 'ugc.track-description' }) } : null,
                            };
                        })(s, { withLightning: v, isUGC: s.isUGC }, z),
                        ee = (0, h.F)(),
                        et = V.hasPlus,
                        ea = !s.isRemoved && s.isAvailableForInteraction && !U,
                        ei = (0, d.c)(async () => {
                            (K || s.isLiked || (Y(!0), null == W || W()), await G(), null == I || I(s.isLiked));
                        }),
                        el = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        es = (0, d.c)((e) => {
                            if ((e.stopPropagation(), $())) return void e.preventDefault();
                            (H.openTrackTrailer(s.id), ee(o.DomainObjectType.Track, s.id));
                        }),
                        en = (0, n.useMemo)(() => {
                            if (ea)
                                return (0, i.jsx)('div', {
                                    onClick: el,
                                    children: (0, i.jsx)(L._, {
                                        track: s,
                                        open: q,
                                        onOpenChange: Q,
                                        placement: 'bottom',
                                        icon: (0, i.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: w,
                                        className: (0, l.$)(k().contextMenu, { [k().contextMenu_visible]: q }),
                                        handleRemove: R,
                                        withTrailer: B,
                                        onLikeAccepted: E,
                                        onDislikeAccepted: M,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [el, R, q, ea, B, s, w, E, M]);
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(k().root, k().controls, a, {
                            [k().controls_dislikedControls]: s.isDisliked,
                            [k().controls_dislikedColors]: s.isDisliked && !S,
                            [k().controls_disabled]: !s.isAvailableForInteraction,
                            [k().root_withSecondaryColor]: O,
                        }),
                        children: [
                            X && (0, i.jsx)(u.t, { 'aria-label': X.label, size: 'xxs', className: k().lightning, variant: 'lightning' }),
                            J &&
                                (0, i.jsxs)(_.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, i.jsx)(u.t, {
                                            'aria-label': J.label,
                                            size: 'xxs',
                                            className: k().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, i.jsx)(_.Z, { children: J.label }),
                                    ],
                                }),
                            et && (0, i.jsx)('div', { className: (0, l.$)(k().item, k().downloadIcon), children: (0, i.jsx)(P, { track: s }) }),
                            R && !U && (0, i.jsx)(x, { size: 'xs', iconSize: 'xxs', className: (0, l.$)(k().item, k().removeButton), onClick: R, ariaLabel: F }),
                            ea &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(b.c, {
                                        size: 'xs',
                                        iconSize: D,
                                        className: (0, l.$)(k().item, k().likeIcon),
                                        isLiked: s.isLiked,
                                        onClick: ei,
                                        disabled: !V.isAuthorized,
                                    }),
                                }),
                            (null == (t = s.trailer) ? void 0 : t.isAvailable) &&
                                s.isAvailableForInteraction &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(A.k, {
                                        className: (0, l.$)(k().item, k().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: es,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, l.$)(k().item, k().contextMenuWrapper),
                                children: [
                                    null !== Z &&
                                        (0, i.jsx)(m.t, {
                                            variant: 'span',
                                            className: (0, l.$)(k().duration, { [k().duration_hidden]: q && ea }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Z.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: Z.text }),
                                        }),
                                    en,
                                ],
                            }),
                        ],
                    });
                });
        },
        74591: (e, t, a) => {
            'use strict';
            a.d(t, { c: () => i });
            var i = (function (e) {
                return ((e.IDLE = 'idle'), (e.SUCCESS = 'success'), (e.ERROR = 'error'), e);
            })({});
        },
        74743: (e) => {
            e.exports = {
                root: 'PaywallFAQAnswer_root__IGMDE',
                list: 'PaywallFAQAnswer_list__rPZmm',
                listItem: 'PaywallFAQAnswer_listItem__5UQmO',
                link: 'PaywallFAQAnswer_link__WM9Xr',
            };
        },
        76056: (e) => {
            e.exports = {
                root: 'MultivibeCoBrand_root__fwk54',
                coBrandLabel: 'MultivibeCoBrand_coBrandLabel__ZGpSB',
                coBrandLogo: 'MultivibeCoBrand_coBrandLogo__qJTKY',
            };
        },
        76252: (e) => {
            e.exports = {
                root: 'PlayQueueNowPlayingBlock_root__aJSb8',
                important: 'PlayQueueNowPlayingBlock_important__sxxvA',
                track: 'PlayQueueNowPlayingBlock_track__ClZLs',
                track_withDnD: 'PlayQueueNowPlayingBlock_track_withDnD__D8h0r',
                track_moveFromTop: 'PlayQueueNowPlayingBlock_track_moveFromTop__pBBJt',
                'move-from-top': 'PlayQueueNowPlayingBlock_move-from-top__O5e0S',
                track_moveFromBottom: 'PlayQueueNowPlayingBlock_track_moveFromBottom__Jj2UO',
                'move-from-bottom': 'PlayQueueNowPlayingBlock_move-from-bottom__Cz7lV',
            };
        },
        76827: (e) => {
            e.exports = {
                root: 'ClipCardShimmer_root__sIvNr',
                cover: 'ClipCardShimmer_cover__yA4jz',
                title: 'ClipCardShimmer_title__MCApK',
                text: 'ClipCardShimmer_text__ajZGv',
            };
        },
        77605: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => o });
            var i = a(88800),
                l = a(1952),
                s = a(64310),
                n = a(76827),
                r = a.n(n);
            let o = (e) => {
                let { isActive: t } = e;
                return (0, i.jsxs)('div', {
                    className: r().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, i.jsx)(l.W, { isActive: t, className: r().cover, radius: 'l' }),
                        (0, i.jsx)(s.n, { isActive: t, className: r().title }),
                        (0, i.jsx)(s.n, { isActive: t, className: r().text }),
                    ],
                });
            };
        },
        78826: (e) => {
            e.exports = {
                content_ru: 'PlusSectionDesktop_content_ru__85q1P',
                content_by: 'PlusSectionDesktop_content_by__UBg10',
                card: 'PlusSectionDesktop_card__h8LmR',
                logo_ru: 'PlusSectionDesktop_logo_ru__G2AkZ',
                logo_en: 'PlusSectionDesktop_logo_en__gn4qE',
            };
        },
        80336: (e) => {
            e.exports = {
                root: 'PlayQueueDnDTrackWrapper_root__CithE',
                inner: 'PlayQueueDnDTrackWrapper_inner__xq3xM',
                dragging: 'PlayQueueDnDTrackWrapper_dragging__Tk9uP',
                dragOverlay: 'PlayQueueDnDTrackWrapper_dragOverlay__ulF2W',
            };
        },
        80380: (e) => {
            e.exports = { root: 'PlayQueue_root__ponhw', content: 'PlayQueue_content__zIUvd', scrollContent: 'PlayQueue_scrollContent__2dI0v' };
        },
        81192: (e) => {
            e.exports = {
                control: 'CarouselWithArrows_control__3uyYB',
                list: 'CarouselWithArrows_list__2f6lz',
                buttons: 'CarouselWithArrows_buttons__fW_Dp',
                root: 'CarouselWithArrows_root__RreSk',
                root_arrowLeft_hidden: 'CarouselWithArrows_root_arrowLeft_hidden__WmoMn',
                root_arrowRight_hidden: 'CarouselWithArrows_root_arrowRight_hidden__sQTGA',
                root_arrow_hidden: 'CarouselWithArrows_root_arrow_hidden__sltkz',
                control_left: 'CarouselWithArrows_control_left__GrTcO',
                control_right: 'CarouselWithArrows_control_right__Si_BV',
                root_carouselBetweenArrows: 'CarouselWithArrows_root_carouselBetweenArrows___aN_d',
                wrapper: 'CarouselWithArrows_wrapper__Kezgl',
                carousel: 'CarouselWithArrows_carousel__gm5sM',
                important: 'CarouselWithArrows_important__ZFlvq',
            };
        },
        81217: (e, t, a) => {
            'use strict';
            a.d(t, { j: () => ed });
            var i,
                l,
                s,
                n,
                r,
                o,
                c,
                d,
                u,
                _,
                m,
                p,
                v,
                x,
                C,
                h,
                y,
                g,
                b,
                A,
                f,
                T,
                N,
                j,
                L,
                S,
                k,
                I,
                E,
                M,
                P,
                w,
                O,
                R,
                B,
                D,
                F,
                U,
                V,
                H,
                z,
                W,
                K,
                Y,
                q,
                Q,
                $,
                G,
                Z = a(88800),
                X = a(65724),
                J = a(50987),
                ee = a(17392),
                et = a(84188),
                ea = a(53643),
                ei = a(53548);
            function el() {
                return (el = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let es = function (e) {
                return ei.createElement(
                    'svg',
                    el({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    i ||
                        (i = ei.createElement('path', {
                            d: 'M143.955 34.1578C152.203 34.1578 158.889 27.4714 158.889 19.2234C158.889 10.9754 152.203 4.28906 143.955 4.28906C135.707 4.28906 129.021 10.9754 129.021 19.2234C129.021 27.4714 135.707 34.1578 143.955 34.1578Z',
                            fill: '#1a1a1a',
                        })),
                    l ||
                        (l = ei.createElement('path', {
                            d: 'M155.43 16.4506L155.367 15.9825L151.532 15.0874L153.513 12.148L153.279 11.8293L150.19 13.3407L150.531 9.22976L150.19 9.06051L148.273 12.3609L146.016 7.39844H145.59L146.143 12.2551L140.498 7.76074L140.009 7.88899L144.354 13.3407L135.727 10.4661L135.323 10.913L143.033 15.2791L132.425 16.1742L132.318 16.8129L143.353 18.0056L134.13 25.5464L134.556 26.1216L145.483 20.1569L143.331 30.6159H143.991L148.209 20.7757L150.765 28.4646L151.212 28.1235L150.253 20.4134L154.151 24.8218L154.387 24.3749L151.49 18.9219L155.601 20.3711L155.643 19.9228L152.214 17.1752L155.43 16.4506Z',
                            fill: 'white',
                        })),
                    s ||
                        (s = ei.createElement('path', {
                            d: 'M215.61 24.5959C214.387 25.8513 213.165 26.5777 211.315 26.5777C209.465 26.5777 208.705 25.6187 208.705 23.8345V14.1211H200.675V24.2317C200.675 28.8579 203.386 30.9385 208.01 30.9385C210.918 30.9385 213.428 30.2779 215.412 28.8229H215.61L215.741 30.4425H223.638V14.1211H215.608V24.5959H215.61Z',
                            fill: 'currentColor',
                        })),
                    n ||
                        (n = ei.createElement('path', {
                            d: 'M239.399 19.9696C236.689 19.6383 234.277 19.5066 234.277 18.2841C234.277 17.391 235.532 17.0947 237.681 17.0947C240.192 17.0947 243.96 17.5906 245.478 18.5476V14.8474C243.132 14.0551 240.455 13.625 236.854 13.625C229.484 13.625 226.247 15.9381 226.247 19.2761C226.247 22.614 228.692 23.9352 231.764 24.5629C235.366 25.2893 238.572 25.2235 238.572 26.3142C238.572 27.2073 237.284 27.5036 234.573 27.5036C231.567 27.5036 228.295 26.9089 226.346 25.917V29.5842C227.305 29.9814 230.443 30.9383 235.697 30.9383C242.768 30.9383 246.602 29.22 246.602 25.3531C246.602 21.2558 242.77 20.3976 239.399 19.9675V19.9696Z',
                            fill: 'currentColor',
                        })),
                    r ||
                        (r = ei.createElement('path', {
                            d: 'M182.216 20.7146L176.587 7.91016H167.104V30.4444H170.706V13.8699L178.106 30.4444H182.203L189.507 13.8658V30.4444H197.568V7.91016H187.69L182.216 20.7146Z',
                            fill: 'currentColor',
                        })),
                    o || (o = ei.createElement('path', { d: 'M256.98 14.1211H248.917V30.4116H256.98V14.1211Z', fill: 'currentColor' })),
                    c ||
                        (c = ei.createElement('path', {
                            d: 'M252.914 7.54688C250.502 7.54688 248.553 8.5388 248.553 10.1893C248.553 11.8397 250.502 12.8316 252.914 12.8316C255.458 12.8316 257.343 11.8397 257.343 10.1893C257.343 8.5388 255.427 7.54688 252.914 7.54688Z',
                            fill: 'currentColor',
                        })),
                    d ||
                        (d = ei.createElement('path', {
                            d: 'M272.244 17.0947C275.053 17.0947 277.232 17.9878 278.622 18.7801V15.1787C277.498 14.5181 274.557 13.625 270.791 13.625C263.191 13.625 259.226 17.2593 259.226 22.2498C259.226 26.9748 263.092 30.9404 270.791 30.9404C273.897 30.9404 277.07 30.2469 278.622 29.3866V25.7524C277.002 26.7772 274.623 27.4378 272.244 27.4378C268.972 27.4378 267.387 25.2564 267.387 22.3485C267.387 19.4407 269.04 17.0947 272.244 17.0947Z',
                            fill: 'currentColor',
                        })),
                    u ||
                        (u = ei.createElement('path', {
                            d: 'M30.1723 7.91016H26.0894L33.4773 23.9846V30.4341H37.3977V26.6105C37.3977 23.7253 37.0416 22.8836 35.9386 20.4861L30.1723 7.91016Z',
                            fill: 'currentColor',
                        })),
                    _ || (_ = ei.createElement('path', { d: 'M40.7707 7.91016L35.9736 18.7986H39.9598L44.7569 7.91016H40.7707Z', fill: 'currentColor' })),
                    m ||
                        (m = ei.createElement('path', {
                            d: 'M56.0978 19.3164C56.0978 15.3631 54.0893 13.8711 50.0043 13.8711C47.4443 13.8711 45.4357 14.7457 44.2689 15.5236V18.7978C45.3699 17.9869 47.3805 16.9497 49.5516 16.9497C51.3996 16.9497 52.2413 17.598 52.2413 19.3472V20.2548H51.626C45.728 20.2548 43.1021 22.1995 43.1021 25.5045C43.1021 28.8096 45.1106 30.6576 48.0925 30.6576C50.3604 30.6576 51.3338 29.9126 52.0787 29.1347H52.2413C52.2742 29.5566 52.4039 30.1061 52.5335 30.4312H56.2934C56.1637 29.1018 56.0978 27.7744 56.0978 26.445V19.3164ZM52.2413 26.5438C51.7556 27.2558 50.8481 27.8403 49.4857 27.8403C47.8661 27.8403 47.0553 26.8689 47.0553 25.4099C47.0553 23.4981 48.3847 22.8169 51.6898 22.8169H52.2413V26.5438Z',
                            fill: 'currentColor',
                        })),
                    p ||
                        (p = ei.createElement('path', {
                            d: 'M98.4235 13.8086C93.7252 13.8086 91.4883 17.4058 91.4883 22.3325C91.4883 28.0042 94.2747 30.7577 99.2014 30.7577C101.665 30.7577 103.48 30.1094 104.614 29.3315V26.187C103.414 26.9978 101.405 27.7099 99.5265 27.7099C96.7175 27.7099 95.6268 26.3846 95.4909 23.6599H104.776V21.6184C104.776 15.9468 102.28 13.8086 98.4235 13.8086ZM100.854 20.8076H95.4827C95.5733 18.229 96.5117 16.8543 98.3576 16.8543C100.204 16.8543 100.854 18.443 100.854 20.4845V20.8076Z',
                            fill: 'currentColor',
                        })),
                    v ||
                        (v = ei.createElement('path', {
                            d: 'M67.7336 13.875C65.4328 13.875 64.0725 14.7167 63.2946 15.4946H63.1012L63.0045 14.1343H59.2446V30.4351H63.1012V18.7358C63.8132 17.8612 64.9492 17.1162 66.3424 17.1162C67.7356 17.1162 68.3201 17.6986 68.3201 18.9313V30.4351H72.1766V18.5424C72.1766 15.3011 70.8801 13.875 67.7377 13.875H67.7336Z',
                            fill: 'currentColor',
                        })),
                    x ||
                        (x = ei.createElement('path', {
                            d: 'M115.508 22.0291L120.104 14.1328H116.247L113.448 19.0554L110.349 14.1328H106.007L110.946 21.957L105.812 30.4336H109.734L113.012 24.9349L116.474 30.4336H120.816L115.508 22.0291Z',
                            fill: 'currentColor',
                        })),
                    C ||
                        (C = ei.createElement('path', {
                            d: 'M85.1684 16.039C84.1827 14.5778 82.771 13.8082 81.0855 13.8082C77.3586 13.8082 74.7656 16.9527 74.7656 22.3959C74.7656 27.8391 77.2928 30.7572 80.9229 30.7572C82.7339 30.7572 84.2403 29.9176 85.2569 28.3227L85.4586 30.4341H89.0229V7.91016H85.1664V16.039H85.1684ZM81.8943 27.7115C79.787 27.7115 78.7498 26.0919 78.7498 22.3959C78.7498 18.6999 79.8508 16.8539 82.0548 16.8539C84.1292 16.8539 85.1664 18.5064 85.1664 22.2662C85.1664 26.0261 84.0654 27.7115 81.8922 27.7115H81.8943Z',
                            fill: 'currentColor',
                        })),
                    h ||
                        (h = ei.createElement('path', {
                            d: 'M323.414 8.05762L312.271 19.1992L323.415 30.3438L321.847 32.0732L310.623 20.8486L299.399 32.0732L297.831 30.3438L308.974 19.1992L297.832 8.05762L299.4 6.32812L310.623 17.5508L321.846 6.32812L323.414 8.05762Z',
                            fill: 'currentColor',
                        })),
                    y ||
                        (y = ei.createElement('path', {
                            d: 'M356.484 5.33203C364.138 5.33203 370.344 11.5379 370.344 19.1919C370.344 26.846 364.138 33.0518 356.484 33.0518C348.83 33.0518 342.622 26.8487 342.622 19.1946C342.622 11.5406 348.83 5.33203 356.484 5.33203Z',
                            fill: 'white',
                        })),
                    g ||
                        (g = ei.createElement('path', {
                            d: 'M362.445 29.5138C357.739 32.2336 352.639 32.7254 349.381 31.0979C353.552 33.5949 358.918 33.8041 363.423 31.2011C367.928 28.5954 370.436 23.8378 370.343 18.9688C370.123 22.6124 367.151 26.794 362.445 29.5138Z',
                            fill: '#141414',
                        })),
                    b ||
                        (b = ei.createElement('path', {
                            d: 'M358.237 6.31939C359.19 7.97138 356.886 11.096 353.085 13.2887C349.284 15.4841 345.434 15.9243 344.48 14.2696C344.439 14.1908 344.401 14.1066 344.374 14.0169C344.127 13.248 344.423 12.2508 345.135 11.202C345.252 11.039 345.368 10.876 345.491 10.7184C346.567 9.31634 347.928 8.09908 349.553 7.16169C351.175 6.22157 352.908 5.65098 354.658 5.41731C354.862 5.38742 355.06 5.36569 355.256 5.3521C356.519 5.257 357.527 5.49883 358.071 6.0993C358.136 6.17266 358.193 6.24603 358.239 6.31939',
                            fill: '#141414',
                        })),
                    A ||
                        (A = ei.createElement('path', {
                            d: 'M364.128 8.10908C365.793 10.9974 362.432 16.062 356.62 19.4203C350.811 22.7814 344.746 23.1618 343.084 20.2735C342.806 19.7926 342.66 19.2655 342.63 18.6894C342.548 20.6267 342.874 22.6075 343.651 24.4823C343.768 24.7622 343.91 25.0257 344.043 25.3001C344.048 25.311 344.056 25.3246 344.062 25.3355C344.564 26.2049 345.306 26.8896 346.23 27.3842C349.491 29.1312 355.001 28.5308 360.155 25.5501C365.307 22.5695 368.584 18.0917 368.703 14.3937C368.738 13.3504 368.521 12.3668 368.024 11.4973C367.836 11.2147 367.638 10.9376 367.431 10.674C366.209 9.08995 364.687 7.85639 362.997 6.95703C363.467 7.26678 363.85 7.63087 364.125 8.10636C364.125 8.10636 364.125 8.10636 364.125 8.1118V8.10636L364.128 8.10908Z',
                            fill: '#141414',
                        })),
                    f ||
                        (f = ei.createElement('path', {
                            d: 'M383.126 15.6377C383.591 14.752 384.281 14.0374 385.197 13.4885C386.112 12.9424 387.221 12.6679 388.52 12.6679C390.052 12.6679 391.391 13.0293 392.541 13.7521C393.69 14.4748 394.589 15.4937 395.239 16.8088C395.888 18.1239 396.214 19.6808 396.214 21.474C396.214 23.2673 395.888 24.8405 395.239 26.1909C394.589 27.5413 393.685 28.5847 392.524 29.3183C391.364 30.0519 390.019 30.4187 388.487 30.4187C387.117 30.4187 385.968 30.1389 385.042 29.5791C384.112 29.0194 383.417 28.2505 382.955 27.2723V30.0682H379.578V6.40234H383.129V15.6377H383.126ZM387.723 26.6582C389.37 26.6582 390.606 26.1855 391.43 25.2399C392.253 24.2944 392.666 23.0391 392.666 21.474C392.666 19.909 392.253 18.6755 391.43 17.7761C390.606 16.8767 389.381 16.4257 387.759 16.4257C386.599 16.4257 385.628 16.5887 384.851 16.9148C384.074 17.2435 383.498 17.7679 383.129 18.4934V24.6259C383.498 25.3513 384.074 25.8703 384.851 26.1855C385.628 26.5006 386.585 26.6582 387.723 26.6582Z',
                            fill: 'currentColor',
                        })),
                    T ||
                        (T = ei.createElement('path', {
                            d: 'M414.383 24.6395C414.152 25.6828 413.723 26.642 413.095 27.5114C412.467 28.3809 411.628 29.0846 410.571 29.6172C409.514 30.1497 408.21 30.4187 406.656 30.4187C405.101 30.4187 403.68 30.0356 402.46 29.2694C401.243 28.5032 400.289 27.4489 399.605 26.1013C398.92 24.7563 398.578 23.2347 398.578 21.542C398.578 19.8493 398.925 18.3005 399.621 16.9664C400.317 15.6323 401.273 14.5808 402.493 13.8173C403.71 13.0511 405.12 12.668 406.721 12.668C408.321 12.668 409.726 13.0457 410.932 13.7983C412.139 14.5536 413.079 15.6024 413.753 16.9474C414.426 18.2923 414.764 19.871 414.764 21.6806C414.764 21.7512 414.758 21.8708 414.747 22.0447C414.736 22.2185 414.731 22.3408 414.731 22.4115H402.096C402.235 23.8271 402.716 24.9302 403.542 25.7182C404.365 26.5061 405.427 26.9028 406.726 26.9028C407.908 26.9028 408.867 26.6936 409.598 26.2752C410.329 25.8567 410.856 25.3133 411.182 24.6395H414.386H414.383ZM406.726 16.1812C405.495 16.1812 404.487 16.5235 403.699 17.2082C402.909 17.893 402.398 18.8494 402.167 20.0802H411.218C411.054 18.92 410.595 17.9799 409.843 17.2599C409.087 16.5398 408.049 16.1812 406.726 16.1812Z',
                            fill: 'currentColor',
                        })),
                    N ||
                        (N = ei.createElement('path', {
                            d: 'M432.796 24.6395C432.565 25.6828 432.136 26.642 431.508 27.5114C430.88 28.3809 430.041 29.0846 428.984 29.6172C427.927 30.1497 426.623 30.4187 425.069 30.4187C423.515 30.4187 422.094 30.0356 420.874 29.2694C419.656 28.5032 418.703 27.4489 418.018 26.1013C417.333 24.7563 416.991 23.2347 416.991 21.542C416.991 19.8493 417.339 18.3005 418.034 16.9664C418.73 15.6323 419.686 14.5808 420.906 13.8173C422.123 13.0511 423.533 12.668 425.134 12.668C426.734 12.668 428.139 13.0457 429.345 13.7983C430.552 14.5536 431.492 15.6024 432.166 16.9474C432.84 18.2923 433.177 19.871 433.177 21.6806C433.177 21.7512 433.171 21.8708 433.16 22.0447C433.149 22.2185 433.144 22.3408 433.144 22.4115H420.509C420.648 23.8271 421.129 24.9302 421.955 25.7182C422.778 26.5061 423.841 26.9028 425.139 26.9028C426.324 26.9028 427.28 26.6936 428.011 26.2752C428.742 25.8567 429.269 25.3133 429.596 24.6395H432.799H432.796ZM425.137 16.1812C423.906 16.1812 422.898 16.5235 422.11 17.2082C421.319 17.893 420.808 18.8494 420.577 20.0802H429.628C429.465 18.92 429.006 17.9799 428.253 17.2599C427.498 16.5398 426.46 16.1812 425.137 16.1812Z',
                            fill: 'currentColor',
                        })),
                    j || (j = ei.createElement('path', { d: 'M439.931 6.40234H436.38V30.0709H439.931V6.40234Z', fill: 'currentColor' })),
                    L ||
                        (L = ei.createElement('path', {
                            d: 'M445.952 6.01953C446.578 6.01953 447.107 6.24777 447.537 6.70424C447.966 7.16071 448.181 7.77749 448.181 8.56002C448.181 9.34254 447.966 9.96475 447.537 10.4348C447.107 10.9048 446.58 11.1385 445.952 11.1385C445.325 11.1385 444.792 10.9048 444.352 10.4348C443.912 9.96475 443.692 9.34254 443.692 8.56002C443.692 7.77749 443.912 7.16071 444.352 6.70424C444.792 6.24777 445.328 6.01953 445.952 6.01953ZM444.178 13.016H447.729V30.0712H444.178V13.016Z',
                            fill: 'currentColor',
                        })),
                    S ||
                        (S = ei.createElement('path', {
                            d: 'M466.489 30.071H462.937V19.6373C462.937 18.4744 462.636 17.6484 462.033 17.1593C461.429 16.6703 460.56 16.4257 459.422 16.4257C458.471 16.4257 457.669 16.5887 457.02 16.9148C456.37 17.2408 455.87 17.7625 455.523 18.4853V30.071H451.971V13.0158H455.349V16.1214C455.743 15.1433 456.387 14.3254 457.28 13.6624C458.175 12.9995 459.294 12.668 460.639 12.668C462.495 12.668 463.932 13.1625 464.954 14.1515C465.975 15.1405 466.486 16.6214 466.486 18.5994V30.0737L466.489 30.071Z',
                            fill: 'currentColor',
                        })),
                    k ||
                        (k = ei.createElement('path', {
                            d: 'M485.354 24.6395C485.123 25.6828 484.693 26.642 484.066 27.5114C483.438 28.3809 482.599 29.0846 481.542 29.6172C480.485 30.1497 479.18 30.4187 477.626 30.4187C476.072 30.4187 474.651 30.0356 473.431 29.2694C472.214 28.5032 471.26 27.4489 470.575 26.1013C469.891 24.7563 469.548 23.2347 469.548 21.542C469.548 19.8493 469.896 18.3005 470.592 16.9664C471.287 15.6323 472.244 14.5808 473.464 13.8173C474.681 13.0511 476.091 12.668 477.692 12.668C479.292 12.668 480.697 13.0457 481.903 13.7983C483.109 14.5536 484.049 15.6024 484.723 16.9474C485.397 18.2923 485.734 19.871 485.734 21.6806C485.734 21.7512 485.729 21.8708 485.718 22.0447C485.707 22.2185 485.702 22.3408 485.702 22.4115H473.067C473.206 23.8271 473.686 24.9302 474.513 25.7182C475.336 26.5061 476.398 26.9028 477.697 26.9028C478.881 26.9028 479.838 26.6936 480.569 26.2752C481.3 25.8567 481.827 25.3133 482.153 24.6395H485.356H485.354ZM477.697 16.1812C476.466 16.1812 475.458 16.5235 474.67 17.2082C473.879 17.893 473.369 18.8494 473.138 20.0802H482.188C482.025 18.92 481.566 17.9799 480.814 17.2599C480.058 16.5398 479.02 16.1812 477.697 16.1812Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function en() {
                return (en = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let er = function (e) {
                return ei.createElement(
                    'svg',
                    en({ height: 16, viewBox: '0 0 512 39', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    I ||
                        (I = ei.createElement('path', {
                            d: 'M15.1044 30.398H19.0119V7.89844H13.3124C7.58795 7.89844 4.57639 10.8353 4.57639 15.1909C4.57639 18.6504 6.21906 20.6913 9.18084 22.782L4.07861 30.398H8.30972L14.0093 21.886L12.0431 20.5669C9.62884 18.9491 8.45906 17.6798 8.45906 14.9669C8.45906 12.5775 10.1515 10.9598 13.3373 10.9598H15.0795V30.398H15.1044ZM90.5924 30.7216C92.3595 30.7216 93.6288 30.398 94.5746 29.726V26.59C93.604 27.262 92.4342 27.6851 90.8164 27.6851C88.0537 27.6851 86.9337 25.5447 86.9337 22.1847C86.9337 18.6504 88.3275 16.8335 90.8413 16.8335C92.3346 16.8335 93.7782 17.3562 94.5497 17.8291V14.5687C93.7533 14.1207 92.3097 13.7971 90.4182 13.7971C85.4902 13.7971 82.9515 17.3313 82.9515 22.2842C82.9515 27.71 85.4404 30.7216 90.5924 30.7216ZM66.5248 29.3029V26.1669C65.3302 26.9633 63.3142 27.6851 61.4475 27.6851C58.6351 27.6851 57.5648 26.366 57.4155 23.6531H66.6991V21.6122C66.6991 15.9375 64.2102 13.822 60.3524 13.822C55.6484 13.7971 53.4084 17.3811 53.4084 22.3091C53.4084 27.9838 56.1959 30.7216 61.0991 30.7216C63.5631 30.7216 65.38 30.0744 66.5248 29.3029ZM31.2573 14.1207V20.5669H26.1053V14.1207H22.2475V30.398H26.1053V23.6033H31.2573V30.398H35.1151V14.1207H31.2573ZM52.4626 27.3616H50.7453V14.1207H39.5204V15.5144C39.5204 19.4967 39.2715 24.6487 37.9026 27.3616H36.7079V34.1313H40.2671V30.398H48.9035V34.1064H52.4626V27.3616ZM78.82 30.398H83.1755L77.0031 21.6371L82.4288 14.1207H78.5462L73.1204 21.6371V14.1207H69.2626V30.398H73.1204V22.4087L78.82 30.398ZM60.2777 16.8335C62.1942 16.8335 62.7666 18.4264 62.7666 20.4673V20.7909H57.3906C57.4902 18.2024 58.436 16.8335 60.2777 16.8335ZM46.9124 27.3616H41.4617C42.5319 24.8976 42.8306 20.4673 42.8306 17.6549V17.182H46.9124V27.3616Z',
                            fill: 'currentColor',
                        })),
                    E ||
                        (E = ei.createElement('path', {
                            d: 'M116.964 34.1323C125.151 34.1323 131.787 27.4464 131.787 19.199C131.787 10.9515 125.151 4.26562 116.964 4.26562C108.777 4.26562 102.141 10.9515 102.141 19.199C102.141 27.4464 108.777 34.1323 116.964 34.1323Z',
                            fill: '#1a1a1a',
                        })),
                    M ||
                        (M = ei.createElement('path', {
                            d: 'M128.229 16.2255L128.133 15.7728L124.354 15.1061L126.554 12.1038L126.301 11.8095L123.067 13.3796L123.476 9.21877L123.145 9.02328L121.178 12.398L118.976 7.375H118.588L119.113 12.2211L113.561 7.72688L113.093 7.86475L117.36 13.3014L108.906 10.4555L108.516 10.8876L116.074 15.244L105.652 16.1268L105.536 16.775L116.366 17.9705L107.327 25.5473L107.717 26.0761L118.469 20.1497L116.347 30.5909H116.991L121.119 20.7588L123.633 28.4508L124.081 28.0969L123.049 20.2876L126.963 24.7818L127.216 24.3682L124.217 18.7957L128.405 20.3658L128.444 19.8946L124.685 17.0877L128.229 16.2255Z',
                            fill: 'white',
                        })),
                    P ||
                        (P = ei.createElement('path', {
                            d: 'M212.906 22.0459C215.931 21.4389 217.384 19.9511 217.384 18.3934C217.384 15.1236 212.826 13.5391 206.815 13.5391C202.687 13.5391 199.582 14.3313 197.435 15.4219V18.9551C199.318 17.9654 202.421 17.0064 205.658 17.0064C207.969 17.0064 209.323 17.5024 209.323 18.7576C209.323 20.0128 208.167 20.5088 205.426 20.5088H201.66V24.0091H205.393C208.926 24.0091 209.819 24.505 209.819 25.7602C209.819 26.8179 208.465 27.6102 205.294 27.6102C200.969 27.6102 198.458 26.2891 196.939 25.5627V29.1947C198.261 29.9869 201.333 30.9459 206.187 30.9459C213.782 30.9459 217.978 28.9642 217.978 25.7273C217.978 23.6572 216.153 22.511 212.906 22.048V22.0459Z',
                            fill: 'currentColor',
                        })),
                    w ||
                        (w = ei.createElement('path', {
                            d: 'M155.042 20.7252L149.414 7.92578H139.936V30.4503H143.535V13.8851L150.933 30.4503H155.03L162.327 13.8789V30.4503H170.385V7.92578H160.512L155.042 20.7252Z',
                            fill: 'currentColor',
                        })),
                    O ||
                        (O = ei.createElement('path', {
                            d: 'M192.348 14.1367L186.788 24.4421L180.757 14.1367H171.774L182.467 31.8625L179.238 36.9905H183.827L188.352 29.5269L196.939 14.1367H192.348Z',
                            fill: 'currentColor',
                        })),
                    R || (R = ei.createElement('path', { d: 'M250.276 14.1367H242.25V30.4508H250.276V14.1367Z', fill: 'currentColor' })),
                    B ||
                        (B = ei.createElement('path', {
                            d: 'M276.266 14.1367H270.223L261.504 20.6084V14.1367H253.479V30.4508H261.504V23.6478L267.218 30.4508H277.555L268.214 19.9993L276.266 14.1367Z',
                            fill: 'currentColor',
                        })),
                    D ||
                        (D = ei.createElement('path', {
                            d: 'M231.585 18.592H228.282V14.1328H220.224V30.449H231.552C237.596 30.449 241.329 28.3356 241.329 24.4053C241.329 20.8721 238.026 18.592 231.585 18.592ZM230.462 27.0475H228.282V21.9935H230.462C232.213 21.9935 233.236 22.8187 233.236 24.504C233.236 26.4528 232.344 27.0475 230.462 27.0475Z',
                            fill: 'currentColor',
                        })),
                    F ||
                        (F = ei.createElement('path', {
                            d: 'M293.54 14.1696L293.361 16.2213C291.725 14.7067 289.288 13.9062 286.175 13.9062C280.693 13.9062 276.201 16.8777 276.201 22.3946C276.201 27.9115 280.46 30.9159 286.142 30.9159C289.198 30.9159 291.694 30.1031 293.377 28.5268L293.54 30.4549H301.269V14.1696H293.54ZM288.85 27.2818C286.109 27.2818 284.424 25.9011 284.424 22.3617C284.424 18.6042 286.175 17.5403 288.85 17.5403C291.295 17.5403 293.243 18.5692 293.243 22.3617C293.243 26.1542 291.593 27.2818 288.85 27.2818Z',
                            fill: 'currentColor',
                        })),
                    U ||
                        (U = ei.createElement('path', {
                            d: 'M346.124 8.05762L334.981 19.1992L346.125 30.3438L344.557 32.0732L333.333 20.8486L322.109 32.0732L320.541 30.3438L331.684 19.1992L320.542 8.05762L322.11 6.32812L333.333 17.5508L344.556 6.32812L346.124 8.05762Z',
                            fill: 'currentColor',
                        })),
                    V ||
                        (V = ei.createElement('path', {
                            d: 'M482.764 11.5663C485.573 11.5663 487.57 10.0901 487.953 6.85547H485.193C484.908 7.99791 484.24 8.56777 482.767 8.56777C481.293 8.56777 480.531 7.99791 480.292 6.85547H477.532C477.909 10.0901 479.955 11.5663 482.761 11.5663',
                            fill: 'currentColor',
                        })),
                    H ||
                        (H = ei.createElement('path', {
                            d: 'M426.114 24.7279V13.043H422.643V30.0764H426.26L433.253 18.1962V30.0764H436.727V13.043H433.112L426.114 24.7279Z',
                            fill: 'currentColor',
                        })),
                    z ||
                        (z = ei.createElement('path', {
                            d: 'M411.712 13.1853C408.961 13.1853 406.614 14.4661 405.401 16.846C405.572 12.9845 406.34 10.6887 410.809 10.0917L417.756 9.13926L417.471 5.33203L410.239 6.33065C404.006 7.18544 402.245 11.994 402.245 19.5569C402.245 26.17 405.243 30.406 410.809 30.406C416.375 30.406 419.183 26.2162 419.183 21.318C419.183 16.4199 415.902 13.1826 411.712 13.1826M410.806 26.6476C407.664 26.6476 405.81 24.3655 405.81 20.9381V19.177C406.475 17.8446 408.239 16.7971 410.806 16.7971C413.52 16.7971 415.612 18.0807 415.612 21.318C415.612 24.5554 413.949 26.6476 410.806 26.6476Z',
                            fill: 'currentColor',
                        })),
                    W ||
                        (W = ei.createElement('path', {
                            d: 'M504.446 13.043V19.4173H497.689V13.043H494.218V30.0764H497.689V22.9369H504.446V30.0764H507.922V13.043H504.446Z',
                            fill: 'currentColor',
                        })),
                    K ||
                        (K = ei.createElement('path', {
                            d: 'M479.242 24.7279V13.043H475.768V30.0764H479.385L486.378 18.1962V30.0764H489.852V13.043H486.237L479.242 24.7279Z',
                            fill: 'currentColor',
                        })),
                    Y ||
                        (Y = ei.createElement('path', {
                            d: 'M442.973 23.4633C442.594 25.3656 442.07 26.177 441.022 26.177C440.452 26.177 440.024 26.1281 439.739 26.0331V29.9815C440.168 30.1714 440.55 30.3152 441.451 30.3152C443.258 30.3152 444.545 29.2678 445.163 27.6505C445.543 26.6518 445.782 25.2706 445.975 23.5095C446.167 21.7483 446.308 19.4173 446.308 16.6602H450.924V30.0792H454.398V13.043H443.408C443.408 18.1826 443.264 21.5583 442.976 23.4633',
                            fill: 'currentColor',
                        })),
                    q ||
                        (q = ei.createElement('path', {
                            d: 'M470.786 25.4604L470.834 18.7034C470.883 14.4213 468.265 12.6602 464.457 12.6602C461.315 12.6602 458.463 14.3725 458.034 18.3696H461.364C461.554 16.8012 462.791 16.2747 464.457 16.2747C466.124 16.2747 467.307 16.7984 467.48 18.5515L463.223 20.2719C460.322 21.4632 458.132 22.7929 458.132 25.6015C458.132 28.4101 459.749 30.3612 462.984 30.3612C465.217 30.3612 466.631 29.311 467.763 27.2595C467.931 29.311 469.293 30.2174 471.643 30.2174H472.596V26.9339H472.311C471.212 26.9339 470.786 26.5051 470.786 25.4577M464.265 26.7928C462.647 26.7928 461.456 26.364 461.456 24.8905C461.456 23.607 462.455 23.0371 464.17 22.3207L467.486 20.9422L467.45 25.5553C466.881 26.2717 465.738 26.7928 464.262 26.7928',
                            fill: 'currentColor',
                        })),
                    ei.createElement('path', {
                        d: 'M379.176 5.36719C386.82 5.36719 393.018 11.5651 393.018 19.2094C393.018 26.8537 386.82 33.0517 379.176 33.0517C371.532 33.0517 365.331 26.8565 365.331 19.2121C365.331 11.5678 371.532 5.36719 379.176 5.36719Z',
                        fill: 'white',
                        style: { fill: 'white', fillOpacity: 1 },
                    }),
                    Q ||
                        (Q = ei.createElement('path', {
                            d: 'M385.13 29.5199C380.43 32.2362 375.337 32.7274 372.083 31.1019C376.248 33.5958 381.608 33.8047 386.107 31.2051C390.606 28.6027 393.111 23.8511 393.019 18.9883C392.799 22.6273 389.83 26.8035 385.13 29.5199Z',
                            fill: '#141414',
                        })),
                    $ ||
                        ($ = ei.createElement('path', {
                            d: 'M380.929 6.35329C381.882 8.00318 379.581 11.1239 375.784 13.3138C371.988 15.5064 368.143 15.946 367.19 14.2934C367.149 14.2147 367.112 14.1306 367.084 14.041C366.837 13.2731 367.133 12.2771 367.844 11.2297C367.961 11.0669 368.078 10.904 368.2 10.7467C369.274 9.34642 370.634 8.13072 372.257 7.19451C373.877 6.2556 375.608 5.68573 377.355 5.45236C377.559 5.42251 377.757 5.4008 377.952 5.38723C379.214 5.29226 380.221 5.53377 380.764 6.13348C380.829 6.20675 380.886 6.28002 380.932 6.35329',
                            fill: '#141414',
                        })),
                    G ||
                        (G = ei.createElement('path', {
                            d: 'M386.813 8.14277C388.476 11.0274 385.119 16.0856 379.315 19.4396C373.513 22.7964 367.456 23.1763 365.795 20.2917C365.519 19.8114 365.372 19.2849 365.342 18.7097C365.261 20.6445 365.586 22.6227 366.363 24.4951C366.479 24.7746 366.62 25.0379 366.753 25.3119C366.759 25.3228 366.767 25.3363 366.772 25.3472C367.274 26.2156 368.015 26.8994 368.938 27.3933C372.194 29.1382 377.697 28.5384 382.845 25.5616C387.99 22.5847 391.263 18.1127 391.382 14.4194C391.418 13.3774 391.2 12.395 390.704 11.5267C390.517 11.2445 390.319 10.9677 390.112 10.7044C388.891 9.12239 387.372 7.8904 385.684 6.99219C386.153 7.30154 386.536 7.66517 386.81 8.14005C386.81 8.14005 386.81 8.14005 386.81 8.14548V8.14005L386.813 8.14277Z',
                            fill: '#141414',
                        })),
                );
            };
            var eo = a(76056),
                ec = a.n(eo);
            let ed = (e) => {
                let { className: t } = e,
                    { formatMessage: a } = (0, J.A)(),
                    i = (0, ea.j)() === et.Sz.EN ? es : er;
                return (0, Z.jsx)('div', {
                    className: (0, X.$)(ec().root, t),
                    'aria-label': a({ id: 'multivibe.promo-modal-co-brand-a11y' }),
                    'data-test-id': ee.Kq.multivibe.MULTIVIBE_CO_BRAND,
                    children: (0, Z.jsx)(i, { className: ec().coBrandLogo, 'aria-hidden': !0 }),
                });
            };
        },
        81223: (e) => {
            e.exports = {
                root: 'ClipAboutModalDesktop_root__F8UU5',
                root_withFullscreen: 'ClipAboutModalDesktop_root_withFullscreen__nTO1X',
                root_withWindows: 'ClipAboutModalDesktop_root_withWindows__kl4sc',
                header: 'ClipAboutModalDesktop_header__at6X6',
                modalContent: 'ClipAboutModalDesktop_modalContent__Rp_ON',
                explicitMark: 'ClipAboutModalDesktop_explicitMark__SLwRj',
                important: 'ClipAboutModalDesktop_important__LkqWo',
                content: 'ClipAboutModalDesktop_content__0dUY1',
                titleShimmer: 'ClipAboutModalDesktop_titleShimmer__zTtu_',
            };
        },
        81472: (e) => {
            e.exports = { root: 'ShareIframeModal_root__t_NbK', content: 'ShareIframeModal_content__jcq_o' };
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
        82787: (e) => {
            e.exports = {
                root: 'PlayQueueVibeBlock_root__cVjcM',
                ripple: 'PlayQueueVibeBlock_ripple__Ig_pb',
                vibeCover: 'PlayQueueVibeBlock_vibeCover__THxKz',
                title: 'PlayQueueVibeBlock_title__G3kir',
                vibeTitle: 'PlayQueueVibeBlock_vibeTitle__C5fWp',
            };
        },
        83547: (e) => {
            e.exports = {
                root: 'TopSectionMobile_root__bl_XJ',
                image: 'TopSectionMobile_image__t_hCH',
                content: 'TopSectionMobile_content__sqstr',
                title: 'TopSectionMobile_title__O_Zx0',
                buySubscriptionBlock: 'TopSectionMobile_buySubscriptionBlock__NSVnY',
                moreInfoLink: 'TopSectionMobile_moreInfoLink__zjcOO',
            };
        },
        83690: (e) => {
            e.exports = {
                content_ru: 'PlusSectionMobile_content_ru__OvJV0',
                content_by: 'PlusSectionMobile_content_by__d5iGm',
                card: 'PlusSectionMobile_card__QbwGe',
                logo_ru: 'PlusSectionMobile_logo_ru___FFew',
                logo_en: 'PlusSectionMobile_logo_en__u_HSO',
            };
        },
        85585: (e, t, a) => {
            'use strict';
            a.d(t, { u: () => i });
            var i = (function (e) {
                return ((e.SYNC_LYRICS = 'syncLyrics'), (e.PLAY_QUEUE = 'playQueue'), e);
            })({});
        },
        85614: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => o });
            var i = a(88800),
                l = a(65724),
                s = a(1952),
                n = a(70558),
                r = a.n(n);
            let o = (e) => {
                let { className: t, shimmerClassName: a, isActive: n = !1, count: o = 10, minWidth: c = 50, maxWidth: d = 90, multiplicity: u = 1 } = e;
                return (0, i.jsx)('div', {
                    className: (0, l.$)(r().root, t),
                    children: Array.from({ length: o }, (e, t) => {
                        let o = ''.concat(((e, t, a) => Math.floor((Math.floor(Math.random() * (t - e + 1)) + e) / a) * a)(c, d, u), '%');
                        return (0, i.jsx)(s.W, { width: o, className: (0, l.$)(r().shimmer, a), isActive: n, radius: 's' }, t);
                    }),
                });
            };
        },
        85904: (e) => {
            e.exports = {
                root: 'PageHeaderBase_root__xMIBu',
                root_withCover: 'PageHeaderBase_root_withCover__JIKxy',
                root_withCoverAndLogo: 'PageHeaderBase_root_withCoverAndLogo__nsTU2',
                logo: 'PageHeaderBase_logo__pD3fg',
                coverCell: 'PageHeaderBase_coverCell__nBx4c',
                content: 'PageHeaderBase_content___DNyv',
                info: 'PageHeaderBase_info__GRcah',
                entityContainer: 'PageHeaderBase_entityContainer__BDwxT',
                title_withDisclaimerLabel: 'PageHeaderBase_title_withDisclaimerLabel__Apuhc',
                entityName: 'PageHeaderBase_entityName__9Sj_Q',
                disclaimerLabel: 'PageHeaderBase_disclaimerLabel___2wo6',
                meta: 'PageHeaderBase_meta__bMvfR',
                meta_withDisclaimerLabel: 'PageHeaderBase_meta_withDisclaimerLabel__nxckS',
                controls: 'PageHeaderBase_controls__HzGgE',
                buttonContainer: 'PageHeaderBase_buttonContainer__Ad8ha',
                button: 'PageHeaderBase_button__lCrTR',
                bonusText: 'PageHeaderBase_bonusText__I43It',
                giftIcon: 'PageHeaderBase_giftIcon__uDQIG',
                oneClickDisclaimerText: 'PageHeaderBase_oneClickDisclaimerText__TGbFd',
            };
        },
        86696: (e) => {
            e.exports = {
                root: 'TrackAboutModalDesktop_root__NHeeO',
                root_withFullscreen: 'TrackAboutModalDesktop_root_withFullscreen__jOu4X',
                root_withCustomControls: 'TrackAboutModalDesktop_root_withCustomControls__b2JDR',
                header: 'TrackAboutModalDesktop_header__7Zl2n',
                modalContent: 'TrackAboutModalDesktop_modalContent__yf4i5',
                explicitMark: 'TrackAboutModalDesktop_explicitMark__tgVyh',
                important: 'TrackAboutModalDesktop_important__tCPvh',
                version: 'TrackAboutModalDesktop_version__m0z2v',
                explicit: 'TrackAboutModalDesktop_explicit__FGMHf',
                content: 'TrackAboutModalDesktop_content__eEGZu',
                artistLink: 'TrackAboutModalDesktop_artistLink__ao_zU',
                artists: 'TrackAboutModalDesktop_artists__2SlTA',
                overlay: 'TrackAboutModalDesktop_overlay__7cEGE',
                textShimmer: 'TrackAboutModalDesktop_textShimmer__r5_AA',
                text: 'TrackAboutModalDesktop_text__zcpo0',
            };
        },
        86889: (e) => {
            e.exports = {
                root: 'PaywallModal_root__HIYOy',
                header: 'PaywallModal_header__3oCYF',
                closeButton: 'PaywallModal_closeButton__rkLNM',
                content: 'PaywallModal_content__mVxnz',
            };
        },
        87587: (e) => {
            e.exports = {
                root: 'SharedVibeModal_root__gpHus',
                modal: 'SharedVibeModal_modal__Laq_2',
                header: 'SharedVibeModal_header__kx58_',
                agent: 'SharedVibeModal_agent__py1rB',
                agentView: 'SharedVibeModal_agentView__83YaM',
                text: 'SharedVibeModal_text__u_TnV',
                actions: 'SharedVibeModal_actions__iZ1r9',
                collectionLink: 'SharedVibeModal_collectionLink__AevkF',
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
        90503: (e) => {
            e.exports = { root: 'PaywallFAQQuestion_root__pS9KT' };
        },
        90865: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                view: 'ClipCard_view__MYSwA',
                playButton: 'ClipCard_playButton__0Wyss',
                duration: 'ClipCard_duration__89ZCx',
                image: 'ClipCard_image__hSUud',
                media: 'ClipCard_media__dU4RM',
                unavailableCover: 'ClipCard_unavailableCover__Zd9jl',
                restrictionButton: 'ClipCard_restrictionButton__NeMzf',
                cover: 'ClipCard_cover__ztEok',
                cover_withoutOffset: 'ClipCard_cover_withoutOffset__aasE2',
                root: 'ClipCard_root__kzWjg',
                srTitleLink: 'ClipCard_srTitleLink__0tQdz',
                title: 'ClipCard_title__I1s7Q',
                artistLink: 'ClipCard_artistLink__t6oPP',
                titleLink: 'ClipCard_titleLink__g3HDM',
                version: 'ClipCard_version__w9PM7',
            };
        },
        91086: (e) => {
            e.exports = {
                title: 'TrackModalTitle_title__3zfNn',
                important: 'TrackModalTitle_important__qNVlq',
                content: 'TrackModalTitle_content__mtQKw',
                explicitMark: 'TrackModalTitle_explicitMark__aRT_I',
                text: 'TrackModalTitle_text__3iWX4',
                artistCaption: 'TrackModalTitle_artistCaption__Sj1CR',
                link: 'TrackModalTitle_link__kzVsl',
                meta: 'TrackModalTitle_meta__xlEgt',
                entityName: 'TrackModalTitle_entityName__BRnTV',
            };
        },
        93015: (e, t, a) => {
            'use strict';
            a.d(t, { D: () => v });
            var i = a(88800),
                l = a(98644),
                s = a(65724),
                n = a(53548),
                r = a(50987),
                o = a(1952),
                c = a(13797),
                d = a.n(c);
            let u = (e) => {
                let { isActive: t, className: a } = e,
                    { formatMessage: l } = (0, r.A)(),
                    c = (0, n.useMemo)(() => l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.track' }) }), [l]);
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
            var _ = a(26835),
                m = a.n(_);
            let p = (e) => {
                    let { isActive: t, className: a } = e,
                        { formatMessage: l } = (0, r.A)(),
                        c = (0, n.useMemo)(() => l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.track' }) }), [l]);
                    return (0, i.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, s.$)(m().root, a),
                        children: [
                            (0, i.jsxs)('div', {
                                className: m().infoContainer,
                                children: [
                                    (0, i.jsx)(o.W, { isActive: t, className: m().cover, radius: 's' }),
                                    (0, i.jsx)('div', { className: m().textContainer, children: (0, i.jsx)(o.W, { isActive: t, className: m().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, i.jsx)(o.W, { isActive: t, className: m().action, radius: 'l' }),
                        ],
                    });
                },
                v = (e) => {
                    let { isActive: t, variant: a, className: s } = e;
                    switch (a) {
                        case l.X.PLAYLIST:
                            return (0, i.jsx)(p, { isActive: t, className: s });
                        case l.X.ALBUM:
                            return (0, i.jsx)(u, { isActive: t, className: s });
                    }
                };
        },
        93346: (e) => {
            e.exports = {
                root: 'VideoPlayerContainer_root__GHDoi',
                container: 'VideoPlayerContainer_container__pZe41',
                container_adaptiveAspectRatio: 'VideoPlayerContainer_container_adaptiveAspectRatio__mBFoR',
                loadingIndicator: 'VideoPlayerContainer_loadingIndicator__qDxPV',
                loadingIndicator_showed: 'VideoPlayerContainer_loadingIndicator_showed__KQCNf',
            };
        },
        93554: (e, t, a) => {
            'use strict';
            a.d(t, { k: () => T });
            // for PulseSync: BEGIN imports for native addon header action buttons and tooltips
            var pulseSyncHeaderReact = a(53548),
                pulseSyncHeaderJsx = a(88800),
                pulseSyncHeaderIcon = a(19696),
                pulseSyncHeaderButton = a(31006),
                pulseSyncHeaderTooltip = a(94398);
            // for PulseSync: END imports for native addon header action buttons and tooltips
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(74648),
                o = a(17392),
                c = a(88542),
                d = a(19696),
                u = a(37322),
                _ = a(24767),
                m = a(44450),
                p = a(26e3),
                v = a(40210),
                x = a(86462),
                C = a(91051),
                h = a(7628),
                y = a(85904),
                g = a.n(y),
                b = a(33169);
            let A = 'entity-header-block-controls',
                f = (0, s.PA)((e) => {
                    // for PulseSync: BEGIN refresh header action buttons when native addon slots change
                    let [, pulseSyncSetHeaderSlotRevision] = (0, pulseSyncHeaderReact.useState)(0);
                    (0, pulseSyncHeaderReact.useEffect)(() => {
                        const onNativeSlotChange = (e) => {
                            if (e.detail === 'headerActions') pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        };
                        document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                        pulseSyncSetHeaderSlotRevision((e) => e + 1);
                        return () => document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    }, []);
                    // for PulseSync: END refresh header action buttons when native addon slots change
                    let {
                            'aria-labelledby': t,
                            entityName: a,
                            title: s,
                            meta: m,
                            controls: p,
                            className: v,
                            forwardRef: y,
                            canChangeTitle: f = !1,
                            maxTitleLength: T,
                            onTitleChange: N,
                            cover: j,
                            version: L,
                            onVersionClick: S,
                            disclaimerLabel: k,
                            entityNameIcon: I,
                            headingVariant: E,
                            titleClassName: M,
                            metaClassName: P,
                            contentClassName: w,
                            withHeadingClamp: O,
                            entityNameClassName: R,
                            logo: B,
                            coverCellClassName: D,
                            infoClassName: F,
                            linkTitle: U,
                            onTitleLinkClick: V,
                            showMobileLoginButton: H,
                            showMobileSubscriptionButton: z,
                        } = e,
                        [W, K] = (0, c.d)(),
                        {
                            openPaymentWidgetModal: Y,
                            mainText: q,
                            mainTextA11y: Q,
                            isShimmerActive: $,
                            isShimmerVisible: G,
                            oneClickAvailable: Z,
                            oneClickDisclaimerText: X,
                            oneClickDisclaimerTextA11y: J,
                        } = (0, x.D)({ storeName: 'music', isEnabled: !!z, offerElement: { element: W, intersectionPropertyId: A } }),
                        ee = (0, n.useMemo)(
                            () =>
                                k
                                    ? (0, i.jsx)('div', {
                                          className: g().entityContainer,
                                          children: (0, i.jsx)(u.t, {
                                              size: 'm',
                                              className: g().disclaimerLabel,
                                              'data-test-id': o.e8.pageHeader.DISCLAIMER_LABEL,
                                              children: k,
                                          }),
                                      })
                                    : (0, i.jsxs)(_.t, {
                                          variant: 'div',
                                          type: 'text',
                                          size: 'm',
                                          weight: 'medium',
                                          className: (0, l.$)(g().entityName, R),
                                          'data-test-id': o.e8.pageHeader.ENTITY_NAME,
                                          children: [a, I],
                                      }),
                            [k, a, R, I],
                        );
                    // for PulseSync: BEGIN render native addon header action buttons
                    const pulseSyncInjectHeaderActionsItems = (items) =>
                        window.pulsesyncApi?.injectNativeSlotItems?.('headerActions', items, {
                            eventDetail: null,
                            renderItem: ({ key, payload, activate }) => {
                                const label = String(payload?.label ?? '').trim(),
                                    description = String(payload?.description ?? '').trim(),
                                    icon = String(payload?.icon ?? '').trim();
                                if (!label || !icon) return null;
                                return (0, pulseSyncHeaderJsx.jsx)(
                                    pulseSyncHeaderTooltip.k,
                                    {
                                        title: label,
                                        ...(description
                                            ? {
                                                  description,
                                              }
                                            : {}),
                                        children: (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderButton.t, {
                                            radius: 'round',
                                            size: 'xs',
                                            variant: 'text',
                                            withRipple: !1,
                                            'aria-label': label,
                                            icon: (0, pulseSyncHeaderJsx.jsx)(pulseSyncHeaderIcon.t, {
                                                variant: icon,
                                                size: 'xxs',
                                            }),
                                            onClick: activate,
                                            'data-pulsesync-addon-header-action': '',
                                        }),
                                    },
                                    key,
                                );
                            },
                        }) ?? items;
                    // for PulseSync: END render native addon header action buttons
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(
                            g().root,
                            { [g().root_withCover]: (0, n.isValidElement)(j), [g().root_withCoverAndLogo]: (0, n.isValidElement)(B) && (0, n.isValidElement)(j) },
                            v,
                        ),
                        ref: y,
                        'data-test-id': o.e8.pageHeader.ENTITY_HEADER,
                        children: [
                            j && (0, i.jsx)('div', { className: (0, l.$)(g().coverCell, D), children: j }),
                            (0, i.jsxs)('div', {
                                className: (0, l.$)(g().content, w),
                                children: [
                                    (0, i.jsxs)('div', {
                                        className: (0, l.$)(g().info, F),
                                        children: [
                                            ee,
                                            (0, i.jsx)(b.R, {
                                                onTitleLinkClick: V,
                                                link: U,
                                                className: (0, l.$)(g().title, M, { [g().title_withDisclaimerLabel]: !!k }),
                                                title: s,
                                                'aria-labelledby': t,
                                                canChange: f,
                                                maxTitleLength: T,
                                                onChange: N,
                                                version: L,
                                                onVersionClick: S,
                                                headingVariant: E,
                                                withHeadingClamp: O,
                                            }),
                                            !!m && (0, i.jsx)('div', { className: (0, l.$)(g().meta, { [g().meta_withDisclaimerLabel]: !!k }, P), children: m }),
                                        ],
                                    }),
                                    // for PulseSync: BEGIN inject native addon items into the header action group
                                    (0, i.jsx)('div', {
                                        className: g().controls,
                                        'data-test-id': o.e8.pageHeader.BASE_PAGE_HEADER_CONTROLS,
                                        children: pulseSyncInjectHeaderActionsItems(Array.isArray(p) ? p : [p]),
                                    }),
                                    // for PulseSync: END inject native addon items into the header action group
                                    H &&
                                        (0, i.jsxs)('div', {
                                            className: g().buttonContainer,
                                            children: [
                                                (0, i.jsx)(h.H, {
                                                    size: 'l',
                                                    variant: 'default',
                                                    buttonText: (0, i.jsx)(r.A, { id: 'authorization.enter-and-listen-button' }),
                                                    className: g().loginButton,
                                                    'data-test-id': o.e8.pageHeader.UNAUTHORIZED_BUTTON,
                                                }),
                                                (0, i.jsxs)(_.t, {
                                                    variant: 'div',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    className: g().bonusText,
                                                    children: [
                                                        (0, i.jsx)(d.t, { variant: 'gift', size: 'xxs', className: g().giftIcon }),
                                                        (0, i.jsx)(r.A, { id: 'payment.learn-personal-bonus' }),
                                                    ],
                                                }),
                                            ],
                                        }),
                                    z &&
                                        (0, i.jsxs)('div', {
                                            className: g().buttonContainer,
                                            children: [
                                                (0, i.jsx)(C.b, {
                                                    mainText: q,
                                                    ariaLabel: Q,
                                                    mainTextFontSize: 'm',
                                                    ref: K,
                                                    onClick: Y,
                                                    isShimmerActive: $,
                                                    isShimmerVisible: G,
                                                    color: 'primary',
                                                    className: g().button,
                                                    'data-intersection-property-id': A,
                                                    'data-test-id': o.e8.pageHeader.FREEMIUM_BUTTON,
                                                }),
                                                Z &&
                                                    (0, i.jsx)(_.t, {
                                                        variant: 'div',
                                                        size: 's',
                                                        weight: 'normal',
                                                        'aria-label': J,
                                                        className: g().oneClickDisclaimerText,
                                                        'data-test-id': o.e8.pageHeader.DISCLAIMER_TEXT,
                                                        children: X,
                                                    }),
                                            ],
                                        }),
                                ],
                            }),
                            (0, n.isValidElement)(B) && (0, i.jsx)('div', { className: g().logo, children: B }),
                        ],
                    });
                }),
                T = (0, n.forwardRef)((e, t) =>
                    (0, i.jsx)(m.r, { page: p.l.ENTITY_HEADER, places: [v.R.BOTTOM_BUTTON], children: (0, i.jsx)(f, { forwardRef: t, ...e }) }),
                );
        },
        93671: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => v });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(53548),
                r = a(80822),
                o = a(94394),
                c = a(58205),
                d = a(69323),
                u = a(77605),
                _ = a(55737),
                m = a.n(_);
            let p = (0, s.PA)((e) => {
                    let {
                            forwardRef: t,
                            clipCardTitleClassName: a,
                            clipCardArtistLinkClassName: s,
                            carouselItemClassName: _,
                            isShimmerVisible: p,
                            isShimmerActive: v,
                            containerClassName: x,
                            artistIdWithoutLink: C,
                            withVideo: h = !0,
                            clips: y,
                            shouldOpenModalOnCardClick: g = !0,
                            itemCounter: b,
                        } = e,
                        A = (0, n.useId)(),
                        f = (0, n.useMemo)(() => {
                            if (p) return Array.from({ length: 5 }, (e, t) => (0, i.jsx)(u.k, { isActive: v }, t));
                            return null == y
                                ? void 0
                                : y.map((e, t) =>
                                      (0, i.jsx)(
                                          o.B,
                                          {
                                              objectType: r.DomainObjectType.Video,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              objectId: String(e.clipId),
                                              children: (0, i.jsx)(d.F, {
                                                  titleClassName: a,
                                                  artistLinkClassName: s,
                                                  clip: e,
                                                  withVideo: h,
                                                  artistIdWithoutLink: C,
                                                  shouldOpenModalOnCardClick: g,
                                              }),
                                          },
                                          e.clipId,
                                      ),
                                  );
                        }, [a, s, p, v, C, h, y, g]);
                    return (0, i.jsx)(c.F, {
                        className: (0, l.$)(m().itemCounter, { [m()['itemCounter_'.concat(b)]]: b }, x),
                        ref: t,
                        itemClassName: (0, l.$)(m().item, m().important, _),
                        'aria-labelledby': A,
                        children: f,
                    });
                }),
                v = (0, n.forwardRef)((e, t) => (0, i.jsx)(p, { forwardRef: t, ...e }));
        },
        94770: (e) => {
            e.exports = { writers: 'Lyrics_writers__xvrNp' };
        },
        95993: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => o });
            var i = a(53548),
                l = a(18755),
                s = a(58217),
                n = a(72288),
                r = a(85587);
            let o = (e) => {
                let { track: t, callback: a, disclaimerRejectHandler: o, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: _ },
                    } = (0, n.g)(),
                    m = (0, s.l)({ entity: c && !c.isOpened ? null : t, entityType: r.n.TRACK, callback: a, onReject: o, preventDefaultWhenSafe: !1 }),
                    p = (0, l.c)(() => (null == c ? void 0 : c.onClose())),
                    v = _.isOpened && u.type === r.Z.REJECT && u.entityType === r.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && v && p();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, v, p]),
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && m();
                    }, [m, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, l.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), _.open());
                            return;
                        }
                        m(e);
                    })
                );
            };
        },
        96353: (e) => {
            e.exports = { growContainer: 'FamilyInviteStepInfo_growContainer__y0xmo', important: 'FamilyInviteStepInfo_important__YvkpI' };
        },
        96555: (e) => {
            e.exports = { root: 'PaywallOtherDesktop_root__c19Ht', topSection: 'PaywallOtherDesktop_topSection__d1CVV' };
        },
        97826: (e, t, a) => {
            'use strict';
            function i(e, t) {
                return e.map((e) => 'https://'.concat(t, '/artist/').concat(e.id));
            }
            a.d(t, { x: () => i });
        },
        98876: (e) => {
            e.exports = {
                root: 'PaymentWidgetModal_root__I6Hrp',
                root_loaded: 'PaymentWidgetModal_root_loaded__Rzltj',
                root_level_up: 'PaymentWidgetModal_root_level_up__pj52G',
                content: 'PaymentWidgetModal_content__ifRry',
                widget: 'PaymentWidgetModal_widget__cu_gr',
            };
        },
        99313: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.DISLIKED_TRACKS = 'disliked-tracks'), (e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
            })({});
        },
        99344: (e, t, a) => {
            'use strict';
            a.d(t, { K: () => l });
            var i = a(18593);
            function l(e) {
                return (null == e ? void 0 : e.data.type) === i.K.Playlist;
            }
        },
        99409: (e, t, a) => {
            'use strict';
            a.d(t, { q: () => i });
            let i = (e) => ({ controlSize: e ? 'l' : 's', iconSize: e ? 'm' : 'xxs' });
        },
        99479: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => p });
            var i = a(88800),
                l = a(65724),
                s = a(84961),
                n = a(17392),
                r = a(81038),
                o = a(24767),
                c = a(72288),
                d = a(16704),
                u = a(34945),
                _ = a(45873),
                m = a.n(_);
            let p = (0, s.PA)((e) => {
                let { className: t, track: a, position: s, onPlayButtonClick: _, isPlaying: p, isCurrent: v, withDislikeStyles: x = !0, isLoading: C } = e,
                    {
                        settings: { isMobile: h },
                    } = (0, c.g)();
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(t, m().root, {
                        [m().root_disabled]: !a.isAvailable && !a.hasModalAccess,
                        [m().root_playing]: p,
                        [m().root_disliked]: a.isDisliked && x,
                        [m().root_current]: v,
                    }),
                    children: [
                        (a.isAvailable || a.hasModalAccess) &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    !C && (0, i.jsx)(u.P, { stopAnimation: !p, className: m().playingAnimation }),
                                    C && h && (0, i.jsx)(r.y, { size: 'xs', className: m().spinner }),
                                    !h &&
                                        (0, i.jsx)(d.D, {
                                            variant: 'filled',
                                            className: m().playButton,
                                            iconClassName: m().playButtonIcon,
                                            isPlaying: p,
                                            onClick: _,
                                            iconSize: 'xs',
                                        }),
                                ],
                            }),
                        s &&
                            (0, i.jsx)(o.t, {
                                variant: 'div',
                                className: m().position,
                                weight: 'normal',
                                type: 'entity',
                                size: 'm',
                                'data-test-id': n.Kq.track.TRACK_POSITION,
                                children: s,
                            }),
                    ],
                });
            });
        },
    },
]);

(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9880],
    {
        202: (e, t, a) => {
            'use strict';
            a.d(t, { $: () => r });
            var i = a(39499),
                l = a(29993);
            let r = (e) => {
                let { format: t, onSuccess: a, onError: r } = e;
                return {
                    startClipboardWrite: (0, l.c)(() => {
                        let e = () => void 0,
                            l = () => void 0,
                            s = !1,
                            n = new Promise((t, a) => {
                                ((e = t), (l = a));
                            }),
                            o = (async (e) => {
                                try {
                                    (await window.navigator.clipboard.write([e]), null == a || a());
                                } catch (e) {
                                    s || null == r || r(e);
                                }
                            })(new ClipboardItem({ 'text/plain': (async () => new Blob([await n], { type: 'text/plain' }))() }));
                        return {
                            copy: (a) => (e(t(a)), o),
                            cancel: () => {
                                ((s = !0), l(new i.t('Clipboard write cancelled')));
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
                r = a(53548),
                s = a(49176),
                n = a(9519);
            class o extends i.uN {}
            (0, n._)(o, 'activators', [
                {
                    eventName: 'onKeyDown',
                    handler: (e) => {
                        let { nativeEvent: t } = e;
                        return (!(t.target instanceof HTMLElement) || 'button' !== t.target.tagName.toLowerCase()) && t.code === s.v.ENTER;
                    },
                },
            ]);
            let c = () => {
                let [e, t] = (0, r.useState)(null),
                    a = (0, r.useCallback)((e) => {
                        let { active: a } = e;
                        t(a.id);
                    }, []);
                return {
                    activeId: e,
                    handleDragStart: a,
                    handleDragCancel: (0, r.useCallback)(() => {
                        t(null);
                    }, []),
                    sensors: (0, i.FR)(
                        (0, i.MS)(i.cA, { activationConstraint: { distance: { y: 1 }, tolerance: 5 } }),
                        (0, i.MS)(i.IG, { activationConstraint: { delay: 250, tolerance: 5 } }),
                        (0, i.MS)(o, { coordinateGetter: l.JR, keyboardCodes: { start: [s.v.ENTER], cancel: [s.v.ESCAPE], end: [s.v.ENTER] } }),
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
                r = a(50987),
                s = a(74648),
                n = a(17392),
                o = a(29993),
                c = a(52300),
                d = a(19934),
                u = a(38769),
                _ = a(4370),
                m = a(95210),
                p = a(72288),
                v = a(98953),
                x = a(18130),
                h = a(93091),
                C = a(74064);
            let y = (0, l.PA)((e) => {
                let { onOpenChange: t, open: a, placement: l, isFullscreenMobile: y = !1, icon: g, size: A, clip: b, ...f } = e,
                    { currentClipInfo: T, settings: j, user: N } = (0, p.g)(),
                    { formatMessage: k } = (0, r.A)(),
                    { shareLink: S, pathname: I } = (0, x.b)(_.Z.video.href, { query: { ids: String(b.clipId) } }),
                    L = y || j.isMobile;
                (0, m.N)(a);
                let E = (0, u.K)(b),
                    M = (0, o.c)(() => {
                        (T.setClipId(b.clipId), T.modal.open());
                    }),
                    P = { variant: v.Y.CLIP, id: b.clipId, title: b.title, path: I };
                return (0, i.jsxs)(d.W1, {
                    isMobile: L,
                    placement: l,
                    offsetOptions: -10,
                    open: a,
                    onOpenChange: t,
                    icon: g,
                    size: A,
                    containerDataTestId: n.Kq.clip.CLIP_CONTEXT_MENU,
                    ariaLabel: k({ id: 'interface-actions.context-menu' }),
                    variant: 'text',
                    ...f,
                    children: [
                        (0, i.jsx)(h.T, { onClick: E, isLiked: b.isLiked, disabled: !N.isAuthorized }),
                        (0, i.jsx)(C.H, { shareLink: S, entityMeta: P }),
                        (0, i.jsx)(d.Dr, {
                            onClick: M,
                            icon: (0, i.jsx)(c.I, { variant: 'info', size: 'xxs' }),
                            'data-test-id': n.Kq.clip.CLIP_CONTEXT_MENU_ABOUT_TRACK_BUTTON,
                            children: (0, i.jsx)(s.A, { id: 'track-modal.clip-title' }),
                        }),
                    ],
                });
            });
        },
        1401: (e, t, a) => {
            'use strict';
            a.d(t, { T: () => c });
            var i = a(88800),
                l = a(52300),
                r = a(15077),
                s = a(42729),
                n = a(14307),
                o = a.n(n);
            let c = (e) => {
                let { vibe: t, closeToast: a } = e;
                return (0, i.jsx)(s.O, {
                    className: o().root,
                    closeToast: a,
                    entityVariant: r.c.VIBE,
                    customCover: (0, i.jsx)(l.I, { variant: 'vibe', size: 'xxs' }),
                    collectionUrl: '/collection',
                    isLiked: t.isLiked,
                });
            };
        },
        1425: (e) => {
            e.exports = { image: 'FamilyInviteStepSuccess_image__kDBnc', image_mobile: 'FamilyInviteStepSuccess_image_mobile__PyiXK' };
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
            a.d(t, { N: () => r });
            var i = a(72288),
                l = a(97956);
            let r = () => {
                var e, t;
                let {
                    user: a,
                    settings: { browserInfo: r },
                    experiments: s,
                } = (0, i.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    a.isAuthorized &&
                    !a.hasPlus &&
                    (null == (t = s.getExperiment(l.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        4826: (e) => {
            e.exports = { root: 'DisclaimerModal_root__l96Bq', overlay: 'DisclaimerModal_overlay__5w3NO', content: 'DisclaimerModal_content__rPx5x' };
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
                    r = null != a ? a : i.by,
                    s = (0, i.de)((0, i.aq)(e), l, r),
                    n = Math.round(255 * s[0]),
                    o = Math.round(255 * s[1]),
                    c = Math.round(255 * s[2]);
                return 'rgb('.concat(n, ', ').concat(o, ', ').concat(c, ')');
            };
        },
        5706: (e, t, a) => {
            'use strict';
            a.d(t, { f: () => l });
            var i = a(54667);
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
            a.d(t, { X: () => l });
            var i = a(58217);
            let l = (e) => {
                let { clip: t, callback: a, disclaimerRejectHandler: l } = e;
                return (0, i.l)({ entity: t, callback: a, onReject: l, modalBehavior: { closeOnOutside: !1, closeOnEscape: !1 }, preventDefaultWhenSafe: !0 });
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
            a.d(t, { K: () => C });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(17392),
                o = a(34126),
                c = a(39079),
                d = a(72288),
                u = a(39267),
                _ = a(13619),
                m = a(73805),
                p = a(15232),
                v = a(56712),
                x = a(26243),
                h = a.n(x);
            let C = (0, r.PA)((e) => {
                var t;
                let {
                        track: a,
                        playContextParams: r,
                        className: x,
                        withDNDBlock: C,
                        isDragging: y,
                        draggingClassName: g,
                        ignoreDislikedStyles: A,
                        withSecondaryColor: b,
                        handleRemove: f,
                        withDislike: T,
                        withTrailer: j = !0,
                        beforeTitle: N,
                        removeButtonAriaLabel: k,
                        hideControls: S,
                    } = e,
                    I = (0, c.D)({ playContextParams: r, entityId: a.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, d.g)(),
                    E = (0, o.X)(a.trackSource, { isMobile: L }),
                    M = (0, s.useCallback)(
                        (e) =>
                            (0, i.jsx)(u.q, {
                                isAvailable: a.isAvailable,
                                isDisliked: a.isDisliked,
                                coverUri: a.coverUri,
                                title: a.title,
                                className: h().playButtonCell,
                                ignoreDislikedStyles: A,
                                radius: 'xs',
                                ...e,
                            }),
                        [A, a.coverUri, a.isAvailable, a.isDisliked, a.title],
                    );
                return (0, i.jsx)(v.C, {
                    className: (0, l.$)(x, { [h().trackWithDots]: C, [h().important]: C }),
                    track: a,
                    beforeBlock: C ? (0, i.jsx)(_.O, { className: (0, l.$)(h().dots, g), isDragging: y }) : void 0,
                    meta: (0, i.jsx)(p.j, { withArtistLink: E, beforeTitle: N, track: a, ignoreDislikedStyles: A, withSecondaryColor: b }),
                    playButtonCellRender: M,
                    controls: (0, i.jsx)(m.Q, {
                        track: a,
                        className: h().controlsBarCell,
                        ignoreDislikedStyles: A,
                        utmLink: null == (t = r.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: b,
                        handleRemove: f,
                        withDislike: T,
                        withTrailer: j,
                        removeButtonAriaLabel: k,
                        hideControls: S,
                    }),
                    ...I,
                    'data-test-id': n.Kq.track.TRACK_PLAYLIST,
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
            a.d(t, { DQ: () => r, em: () => i, l8: () => l });
            let i = 'WCvtCKnr84oYEPnRuvUo',
                l = 'PAYMENT_COMPLETED',
                r = 500;
        },
        11940: (e, t, a) => {
            'use strict';
            a.d(t, { r: () => n });
            var i = a(88800),
                l = a(35412);
            let r = /\[([^([\])]+)\]\(((?:https?:\/)?\/[^(()\s)]+)\)/g,
                s = /\[[^([\])]+\]\((?:https?:\/)?\/[^(()\s)]+\)/,
                n = function (e, t) {
                    let a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                    if (!e || !t) return [];
                    let n = (0, l.ky)(e).toString(),
                        o = [...n.matchAll(r)];
                    return n.split(s).reduce((e, l, r) => {
                        e.push(l);
                        let { 1: s, 2: n } = o[r] || [];
                        return (s && n && e.push((0, i.jsx)(t, { href: n, ...a, children: s })), e);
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
                r = a(52300),
                s = a(30907),
                n = a.n(s);
            let o = (e) => {
                let { isDragging: t, className: a } = e;
                return (0, i.jsx)(r.I, { variant: 'dragDots', size: 'xxs', className: (0, l.$)(n().root, { [n().root_active]: t }, a), 'aria-hidden': !0 });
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
            e.exports = { root: 'NotificationLike_root__DM13k' };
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
            a.d(t, { T: () => y });
            var i = a(88800),
                l = a(65724),
                r = a(53548),
                s = a(7356),
                n = a(19548),
                o = a(67618),
                c = a(17392),
                d = a(52300),
                u = a(90688),
                _ = a(7555),
                m = a(19994),
                p = a(29504),
                v = a(91292),
                x = a(16782),
                h = a.n(x);
            let C = (e) => {
                    let {
                        className: t,
                        coverUrl: a,
                        labeledForId: x,
                        subTitle: C,
                        title: y,
                        description: g,
                        viewAllActionLink: A,
                        controls: b,
                        titleSize: f = 'm',
                        coverBackgroundColor: T,
                        coverRadius: j = 's',
                        titleClassName: N,
                        titleLineClamp: k,
                        fallbackIconVariant: S,
                        available: I = !0,
                        onViewAllAction: L,
                        titleChildren: E,
                        children: M,
                        headingRef: P,
                        coverContainerClassName: O,
                        headingVariant: w = 'h3',
                        withDescriptionWidthLimit: R = !0,
                        isShimmerVisible: D,
                        isShimmerActive: B,
                        withCover: F,
                        withDescription: U,
                        forwardRef: V,
                        shimmerCoverClassName: z,
                        shouldSendAnalyticsOnLoaded: W,
                        ...K
                    } = e;
                    (0, n.W)({ enabled: !!W });
                    let H = (0, r.useRef)(null),
                        Y = a || F,
                        q = g || U,
                        $ = (0, r.useCallback)(() => {
                            H.current && 'focus' in H.current && H.current.focus();
                        }, []),
                        Q = (0, o.S)(),
                        G = (0, r.useCallback)(() => {
                            L ? L() : Q({ to: s.AppScreen.Link });
                        }, [Q, L]),
                        Z = (0, r.useMemo)(
                            () =>
                                y && A && I
                                    ? (0, i.jsxs)(v.N, {
                                          className: h().title,
                                          containerClassName: h().linkContainer,
                                          textClassName: h().linkText,
                                          icon: (0, i.jsx)(d.I, { className: h().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                          iconPosition: 'right',
                                          href: A,
                                          onClick: G,
                                          'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                          children: [
                                              (0, i.jsx)(p.DZ, {
                                                  id: x,
                                                  className: (0, l.$)(h().heading, N),
                                                  variant: w,
                                                  size: f,
                                                  weight: 'bold',
                                                  lineClamp: k,
                                                  ref: P,
                                                  children: y,
                                              }),
                                              E,
                                          ],
                                      })
                                    : (0, i.jsxs)('div', {
                                          className: h().title,
                                          children: [
                                              (0, i.jsx)(p.DZ, {
                                                  id: x,
                                                  className: (0, l.$)(h().heading, N, { [h().heading_notAvailable]: !I }),
                                                  variant: w,
                                                  size: f,
                                                  weight: 'bold',
                                                  lineClamp: k,
                                                  ref: P,
                                                  'data-test-id': c.S7.BLOCK_HEADER_TITLE,
                                                  children: y,
                                              }),
                                              E,
                                          ],
                                      }),
                            [I, G, P, w, x, y, N, k, f, A, E],
                        ),
                        X = (0, r.useMemo)(() => (U && D ? (0, i.jsx)(m.W, { isActive: B, className: h().shimmerDescription }) : g), [U, D, g, B]),
                        J = (0, r.useMemo)(
                            () =>
                                F && D
                                    ? (0, i.jsx)(m.W, { isActive: B, className: (0, l.$)(h().shimmerCover, z), radius: 's' })
                                    : (0, i.jsx)(u._V, {
                                          src: a,
                                          fallbackIconVariant: S,
                                          style: { backgroundColor: T },
                                          className: h().cover,
                                          ref: H,
                                          onClick: $,
                                          fit: 'cover',
                                          withAvatarReplace: !0,
                                          fallbackIconSize: 's',
                                          'aria-hidden': !0,
                                          'data-test-id': c.S7.BLOCK_HEADER_COVER,
                                      }),
                            [T, a, S, $, B, D, z, F],
                        );
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(h().root, t),
                        ref: V,
                        ...K,
                        'data-test-id': c.S7.BLOCK_HEADER,
                        children: [
                            (0, i.jsxs)('div', {
                                className: h().start,
                                children: [
                                    Y && (0, i.jsx)(_.t, { radius: j, className: (0, l.$)(h().coverContainer, O), children: J }),
                                    (0, i.jsxs)('div', {
                                        className: h().textContainer,
                                        children: [
                                            C,
                                            Z,
                                            q &&
                                                (0, i.jsx)(p.HL, {
                                                    id: ''.concat(x, '-description'),
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    lineClamp: R ? 2 : void 0,
                                                    className: (0, l.$)(h().description, { [h().description_widthLimit]: R }),
                                                    'data-test-id': c.S7.BLOCK_HEADER_DESCRIPTION,
                                                    children: X,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            b || M,
                        ],
                    });
                },
                y = (0, r.forwardRef)((e, t) => (0, i.jsx)(C, { forwardRef: t, ...e }));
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
                r = a(53548),
                s = a(50987),
                n = a(74648),
                o = a(50408),
                c = a(96817),
                d = a(52300),
                u = a(17610),
                _ = a(29504),
                m = a(44230),
                p = a(77356),
                v = a(49034),
                x = a(26645),
                h = a(20150),
                C = a.n(h);
            let y = { width: 20, height: 8, tipRadius: 2, fill: 'var(--ym-background-color-primary-enabled-tooltip)' },
                g = (0, l.PA)((e) => {
                    let { children: t, customMessage: a, shouldForceOpenTooltip: l } = e,
                        { formatMessage: h } = (0, s.A)(),
                        { contentRef: g } = (0, m.g)(),
                        { setIsOnboardingOpened: A } = (0, x.w)(),
                        [b, f] = (0, o.d)(),
                        T = (0, v.z)({ id: p.h.TRAILER_BUTTON, ref: b }) || !!l,
                        [j, N] = (0, r.useState)(T),
                        k = (0, r.useCallback)(
                            (e) => {
                                (null == e || e.stopPropagation(), N(!1), A(!1));
                            },
                            [A],
                        ),
                        S = (0, r.useCallback)(
                            (e) => {
                                e || k();
                            },
                            [k],
                        );
                    return (0, i.jsxs)(u.m_, {
                        placement: 'bottom',
                        arrowProps: y,
                        offsetOptions: 14,
                        isHoverEnabled: !1,
                        open: j,
                        onOpenChange: S,
                        enableAriaDescribedby: !0,
                        referenceRef: f,
                        children: [
                            t,
                            (0, i.jsxs)(u.ZI, {
                                className: C().root,
                                rootNode: g,
                                children: [
                                    (0, i.jsx)(c.$, {
                                        icon: (0, i.jsx)(d.I, { variant: 'close', size: 'xxs' }),
                                        onClick: k,
                                        variant: 'text',
                                        className: C().close,
                                        withRipple: !1,
                                        'aria-label': h({ id: 'interface-actions.close' }),
                                    }),
                                    (0, i.jsx)(_.HL, {
                                        variant: 'span',
                                        className: C().text,
                                        children: a || (0, i.jsx)(n.A, { id: 'onboarding.trailer', values: { br: (0, i.jsx)('br', {}) } }),
                                    }),
                                ],
                            }),
                        ],
                    });
                });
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
        19548: (e, t, a) => {
            'use strict';
            a.d(t, { W: () => o });
            var i = a(53548),
                l = a(92009),
                r = a(19025),
                s = a(67890),
                n = a(59886);
            let o = (0, l.n)({ event: 'LandingBlock.Loaded', kind: 'hook', requiredScopes: ['screen', 'block'] }, ({ enabled: e = !0 } = {}) => {
                let t = (0, i.useRef)(!1),
                    a = (0, s.N)(),
                    { hash: l } = (0, r.g)(),
                    o = (0, n.w)(),
                    c = (0, i.useMemo)(() => (o ? a.createBlockReporter(o.snapshot) : null), [a, o]);
                (0, i.useEffect)(() => {
                    e && o && c && !t.current && c.loaded({ objectsCount: o.snapshot.block.objectsCount, viewUuid: o.block.loadedSession.start() }) && (t.current = !0);
                }, [e, l, c, o]);
            });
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
        19998: (e, t, a) => {
            'use strict';
            a.d(t, { M: () => f });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(74648),
                o = a(17392),
                c = a(29993),
                d = a(96817),
                u = a(29504),
                _ = a(4086),
                m = a(41928),
                p = a(46422),
                v = a(4370),
                x = a(78940),
                h = a(85587),
                C = a(15253),
                y = a(91292),
                g = a(28806),
                A = a.n(g);
            let b = {
                    [h.n.ALBUM]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-album' }),
                    [h.n.PODCAST]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-podcast' }),
                    [h.n.ARTIST]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-artist' }),
                    [h.n.TRACK]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-track' }),
                    [h.n.AUDIOBOOK]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-audiobook' }),
                    [h.n.CLIP]: (0, i.jsx)(n.A, { id: 'extra-explicit.confirm-unsafe-clip' }),
                },
                f = (0, r.PA)((e) => {
                    var t;
                    let { modalState: a, data: r, onClose: g, className: f } = e,
                        T = null != r ? r : null == a ? void 0 : a.modalData,
                        j = (0, p.W)(),
                        N = (0, x.Z)(v.Z.main.href),
                        k = (0, m.N)().get(_.U2),
                        S = (0, c.c)(() => {
                            if (g) return g();
                            (j.canBack && j.back(), N());
                        }),
                        I = (null == T || null == (t = T.details) ? void 0 : t.url) && T.details.text,
                        L = (0, c.c)(() => {
                            var e;
                            null == a || a.setConfirmUnsafeDisclaimer(!0);
                            let t = k.get(C.c.ExEx),
                                i = new Date(),
                                l = i.setMinutes(i.getMinutes() + 15),
                                r =
                                    null != (e = null == a ? void 0 : a.entityKey)
                                        ? e
                                        : ''.concat(null == a ? void 0 : a.entityType, '_').concat(null == a ? void 0 : a.entityId);
                            (t ? k.set(C.c.ExEx, [...t, r], { expires: new Date(l) }) : k.set(C.c.ExEx, [r], { expires: new Date(l) }),
                                null == g || g(),
                                (null == a ? void 0 : a.onDisclaimerConfirmHandler) && a.onDisclaimerConfirmHandler());
                        }),
                        E = (0, c.c)(() => {
                            ((null == a ? void 0 : a.shouldHistoryBack) ? (null == g || g(), j.canBack && j.back(), N()) : null == g || g(),
                                (null == a ? void 0 : a.onDisclaimerRejectHandler) && a.onDisclaimerRejectHandler());
                        });
                    (0, s.useEffect)(
                        () => () => {
                            null == a || a.reset();
                        },
                        [a],
                    );
                    let M = (0, s.useMemo)(() => {
                            if (T) {
                                var e, t;
                                return (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(u.DZ, {
                                            variant: 'h4',
                                            size: 'l',
                                            className: (0, l.$)(A().title, A().text),
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_TITLE,
                                            children: T.title,
                                        }),
                                        (0, i.jsx)(u.HL, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'normal',
                                            className: A().text,
                                            'data-test-id': o.OA.disclaimer.DISCLAIMER_DESCRIPTION,
                                            children: T.description,
                                        }),
                                        I &&
                                            (0, i.jsx)(y.N, {
                                                href: null == (e = T.details) ? void 0 : e.url,
                                                className: A().link,
                                                children: (0, i.jsx)(u.HL, {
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
                        P = (0, s.useMemo)(
                            () =>
                                (null == a ? void 0 : a.type) === h.Z.UNSAFE
                                    ? (0, i.jsxs)('div', {
                                          className: A().buttons,
                                          children: [
                                              (0, i.jsx)(d.$, {
                                                  color: 'primary',
                                                  onClick: E,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: A().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                                  children: (0, i.jsx)(n.A, { id: 'extra-explicit.reject-unsafe-entity' }),
                                              }),
                                              (0, i.jsx)(d.$, {
                                                  color: 'secondary',
                                                  onClick: L,
                                                  size: 'l',
                                                  radius: 'xxxl',
                                                  className: A().button,
                                                  'data-test-id': o.OA.disclaimer.DISCLAIMER_CONFIRM_BUTTON,
                                                  children: a.entityType && b[a.entityType],
                                              }),
                                          ],
                                      })
                                    : (0, i.jsx)('div', {
                                          className: A().buttons,
                                          children: (0, i.jsx)(d.$, {
                                              color: 'primary',
                                              onClick: S,
                                              size: 'l',
                                              radius: 'xxxl',
                                              className: A().button,
                                              'data-test-id': o.OA.disclaimer.DISCLAIMER_REJECT_BUTTON,
                                              children: (0, i.jsx)(n.A, { id: 'interface-actions.confirm' }),
                                          }),
                                      }),
                            [L, null == a ? void 0 : a.entityType, null == a ? void 0 : a.type, S, E],
                        );
                    return (0, i.jsx)('div', {
                        className: (0, l.$)(A().root, f),
                        'data-test-id': o.OA.disclaimer.DISCLAIMER_CONTENT,
                        children: (0, i.jsxs)('div', { className: A().container, children: [M, P] }),
                    });
                });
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
            a.d(t, { R: () => s });
            var i = a(8655),
                l = a(69704),
                r = a(5295);
            let s = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.6 : 0.35;
                return { '--trailer-color': (0, r.e)(e, 0.8, a) };
            };
        },
        21867: () => {},
        21944: (e, t, a) => {
            'use strict';
            a.d(t, { IR: () => l, JQ: () => i, bL: () => s, ew: () => r });
            let i = 220,
                l = 88,
                r = 'px',
                s = '{lang}';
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
        23192: (e, t, a) => {
            'use strict';
            a.d(t, { R: () => i });
            let i = '#b239f3';
        },
        23474: (e) => {
            e.exports = { root: 'SyncLyricsFooter_root__STCKQ', major: 'SyncLyricsFooter_major__QMZmT', writers: 'SyncLyricsFooter_writers__c7zhj' };
        },
        23577: (e, t, a) => {
            'use strict';
            (a.d(t, { FN: () => l, gj: () => i }), a(13687));
            let i = (e) => {
                    let { containerNodeRect: t, draggingNodeRect: a, transform: i } = e;
                    return a && t
                        ? (function (e, t, a) {
                              let i = { ...e };
                              return (
                                  t.top + e.y <= a.top ? (i.y = a.top - t.top) : t.bottom + e.y >= a.top + a.height && (i.y = a.top + a.height - t.bottom),
                                  t.left + e.x <= a.left ? (i.x = a.left - t.left) : t.right + e.x >= a.left + a.width && (i.x = a.left + a.width - t.right),
                                  i
                              );
                          })(i, a, t)
                        : i;
                },
                l = (e) => {
                    let { transform: t } = e;
                    return { ...t, x: 0 };
                };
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
            a.d(t, { S: () => r });
            var i = a(88800),
                l = a(35412);
            let r = (e) => {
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
                r = a(50987),
                s = a(29993),
                n = a(66943),
                o = a(29595),
                c = a(74965),
                d = a(72288);
            let u = (e) => {
                let { action: t, notification: a, showNotificationOnMobile: u = !1 } = e,
                    {
                        user: _,
                        settings: { isMobile: m },
                    } = (0, d.g)(),
                    { formatMessage: p } = (0, r.A)(),
                    { notify: v } = (0, c.l)(),
                    x = (0, l.useRef)(!1);
                return (0, s.c)(async () => {
                    if (!_.isAuthorized) return void v((0, i.jsx)(n.h, { error: p({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                    if (!x.current) {
                        x.current = !0;
                        try {
                            (await t())
                                ? (!m || u) && v(a, { containerId: o.u.INFO })
                                : v((0, i.jsx)(n.h, { error: p({ id: 'error-messages.error-during-action' }) }), { containerId: o.u.ERROR });
                        } finally {
                            x.current = !1;
                        }
                    }
                });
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
                r = a(29504),
                s = a(72288),
                n = a(91292),
                o = a(12479),
                c = a.n(o);
            let d = (0, l.PA)((e) => {
                let { children: t, href: a, className: l } = e,
                    {
                        currentTrackInfo: { modal: o },
                    } = (0, s.g)();
                return a
                    ? (0, i.jsx)(n.N, {
                          className: c().link,
                          href: a,
                          onClick: o.close,
                          children: (0, i.jsx)(r.HL, { className: l, variant: 'div', size: 'l', children: t }),
                      })
                    : (0, i.jsx)(r.HL, { className: l, variant: 'div', size: 'l', children: t });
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
        27169: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { Q: () => i }),
                (function (e) {
                    ((e.FROM_ALBUM_COVER = 'from-album-cover'), (e.FROM_ARTIST_PHOTOS = 'from-artist-photos'), (e.PIC = 'pic'), (e.MOSAIC = 'mosaic'));
                })(i || (i = {})));
        },
        27294: (e, t, a) => {
            'use strict';
            a.d(t, { p: () => l });
            var i = a(18593);
            function l(e) {
                return (null == e ? void 0 : e.data.type) === i.K.Various;
            }
        },
        27344: (e) => {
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
        27533: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => i });
            let i = (e) => {
                let t = Math.floor(e / 1e3),
                    a = Math.floor(t / 3600),
                    i = Math.floor((t % 3600) / 60),
                    l = t % 60,
                    r = 'PT';
                return (a > 0 && (r += ''.concat(a, 'H')), i > 0 && (r += ''.concat(i, 'M')), (l > 0 || 'PT' === r) && (r += ''.concat(l, 'S')), r);
            };
        },
        27984: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => i });
            var i = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), e);
            })({});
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
        29201: (e, t, a) => {
            'use strict';
            a.d(t, { H: () => l });
            var i = a(35396);
            let l = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                return e.map((e) => ((0, i.C)(e) ? e : void 0)).filter((e) => void 0 !== e);
            };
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
        30016: (e, t, a) => {
            'use strict';
            // for PulseSync: BEGIN reuse the remote-control status location in fullscreen content
            const pulseSyncControlStatus = a(9958930);
            // for PulseSync: END reuse the remote-control status location in fullscreen content
            (a.r(t), a.d(t, { ProductLayoutClientOnlyModalsContent: () => d1 }));
            var i,
                l,
                r,
                s,
                n,
                o,
                c,
                d,
                u,
                _,
                m,
                p,
                v,
                x,
                h = a(88800),
                C = a(84961),
                y = a(7356),
                g = a(65338),
                A = a(53548),
                b = a.t(A, 2),
                f = a(29993),
                T = a(11372),
                j = a(44230),
                N = a(72288),
                k = a(97956),
                S = a(54667),
                I = a(59918),
                L = a(70278),
                E = a(30144),
                M = a(324),
                P = a(46511),
                O = a(97826),
                w = a(13012),
                R = a(57297),
                D = a(2218),
                B = a(77863),
                F = a(45383),
                U = a(30123),
                V = a(54965),
                z = a(47580),
                W = a(19049);
            async function K(e, t, a) {
                var i, l, r, s, n, o, c;
                if (!e || !t) return { title: '', description: '', openGraph: {}, twitter: {}, appLinks: {}, other: {} };
                let d = await (0, P.W)(a.locale),
                    u = (0, w.N)(null != (i = e.title) ? i : '');
                return a.isNotFound
                    ? { robots: { index: !1 } }
                    : {
                          title:
                              null != (l = a.disclaimerTitle)
                                  ? l
                                  : (function (e) {
                                        var t;
                                        let { trackMeta: a, messageFormatter: i } = e,
                                            l = (0, z.j)(null != (t = a.artists) ? t : []);
                                        return i({ id: 'metadata.track-title' }, { trackTitle: a.title, artistsNames: l });
                                    })({ trackMeta: e, messageFormatter: d }),
                          description: (function (e) {
                              var t, a;
                              let { trackMeta: i, albumMeta: l, messageFormatter: r } = e,
                                  s = (0, z.j)(null != (a = i.artists) ? a : []),
                                  n = Math.round((i.durationMs || 0) / U.k7);
                              return r(
                                  { id: 'metadata.track-description' },
                                  {
                                      type: (null == (t = i.type) ? void 0 : t.replace('-', '_')) || null,
                                      artistsNames: s || null,
                                      trackTitle: i.title,
                                      albumTitle: (null == l ? void 0 : l.title) || null,
                                      duration: (0, V.E)(n),
                                      year: (null == l ? void 0 : l.year) || null,
                                  },
                              );
                          })({ trackMeta: e, albumMeta: t, messageFormatter: d }),
                          openGraph: (0, R.i)({
                              ogTitle: u,
                              ogDescription: (function (e) {
                                  var t, a;
                                  let { trackMeta: i, albumMeta: l, messageFormatter: r } = e,
                                      s = (0, W.Y)((0, z.j)(null != (a = i.artists) ? a : []), 96, !1);
                                  return r(
                                      { id: 'metadata.track-og-description' },
                                      {
                                          type: (null == (t = i.type) ? void 0 : t.replace('-', '_')) || null,
                                          artistsNames: s || null,
                                          year: (null == l ? void 0 : l.year) || null,
                                      },
                                  );
                              })({ trackMeta: e, albumMeta: t, messageFormatter: d }),
                              fullUrl: null != (r = a.fullUrl) ? r : '',
                              locale: a.locale,
                              ogImage: null != (s = e.ogImage) ? s : '',
                              siteName: d({ id: 'metadata.yandex-music' }),
                          }),
                          twitter: (0, D.H)({ cardType: B.W.APP, title: u, url: a.url, appName: d({ id: 'metadata.yandex-music' }) }),
                          appLinks: (0, M.X)({
                              additional: { ...a, url: null != (n = a.url) ? n : '', fullUrl: null != (o = a.fullUrl) ? o : '', host: a.host },
                              appName: d({ id: 'metadata.yandex-music' }),
                          }),
                          other: { 'music:musician': (0, O.x)(null != (c = null == e ? void 0 : e.artists) ? c : [], a.host) },
                          alternates: (0, F.S)('/album/:albumId/track/:trackId', a.tld, { params: { albumId: t.id, trackId: e.id } }),
                      };
            }
            var H = a(29955),
                Y = a.n(H),
                q = a(50987),
                $ = a(17392),
                Q = a(96817),
                G = a(52300),
                Z = a(5706),
                X = a(95993),
                J = a(4086),
                ee = a(41928),
                et = a(72131),
                ea = a(24586),
                ei = a(35412),
                el = a(16501),
                er = a(27533);
            let es = (0, C.PA)((e) => {
                var t;
                let { user: a, track: i } = e,
                    l = (0, ee.N)().get(J.V4),
                    r = (0, et._)(l.webHost);
                return a.isAuthorized
                    ? null
                    : (0, h.jsx)(ea.S, {
                          value: ((e) => {
                              var t, a;
                              let { host: i, track: l, album: r } = e,
                                  s = (0, el.m)(l.artists),
                                  n = { host: 'https://'.concat(i) },
                                  { href: o } = (null == r ? void 0 : r.id)
                                      ? (0, ei.no)('/album/:albumId/track/:trackId', { params: { albumId: r.id, trackId: l.id }, options: n })
                                      : (0, ei.no)('/track/:trackId', { params: { trackId: l.id }, options: n });
                              return {
                                  '@type': 'MusicRecording',
                                  name: l.title,
                                  url: o,
                                  thumbnailUrl: l.coverUri ? (0, ei.lU)(l.coverUri, 'orig') : void 0,
                                  duration: (0, er.F)(null != (t = l.durationMs) ? t : 0),
                                  genre: null != (a = l.genre) ? a : void 0,
                                  datePublished: l.pubDate,
                                  description: l.shortDescription,
                                  byArtist: s
                                      ? { '@type': 'MusicGroup', name: s.name, url: (0, ei.no)('/artist/:artistId', { params: { artistId: s.id }, options: n }).href }
                                      : void 0,
                                  inAlbum: r
                                      ? {
                                            '@type': 'MusicAlbum',
                                            name: r.title,
                                            url: (0, ei.no)('/album/:albumId', { params: { albumId: r.id }, options: n }).href,
                                            thumbnailUrl: r.coverUri ? (0, ei.lU)(r.coverUri, 'orig') : void 0,
                                        }
                                      : void 0,
                                  potentialAction: {
                                      '@type': 'ListenAction',
                                      expectsAcceptanceOf: { '@type': 'Offer', category: 'free', target: { '@type': 'EntryPoint', actionPlatform: o } },
                                  },
                              };
                          })({ host: r, track: i, album: null != (t = i.mainAlbum) ? t : void 0 }),
                      });
            });
            var en = a(29595),
                eo = a(74965),
                ec = a(66943),
                ed = a(29504),
                eu = a(61691),
                e_ = a(38514),
                em = a(34232),
                ep = a(18486),
                ev = a(15426),
                ex = a.n(ev),
                eh = a(19994),
                eC = a(27344),
                ey = a.n(eC);
            let eg = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, h.jsxs)('div', {
                        className: ey().root,
                        children: [
                            (0, h.jsx)(eh.W, { className: ey().title, isActive: t }),
                            (0, h.jsxs)('div', {
                                className: ey().coverBlock,
                                children: [
                                    (0, h.jsx)(eh.W, { className: ey().cover, isActive: t }),
                                    (0, h.jsxs)('div', {
                                        className: ey().linkBlock,
                                        children: [(0, h.jsx)(eh.W, { className: ey().link, isActive: t }), (0, h.jsx)(eh.W, { className: ey().description, isActive: t })],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                eA = (0, C.PA)((e) => {
                    var t;
                    let { onModalClose: a } = e,
                        { formatMessage: i } = (0, q.A)(),
                        {
                            settings: { isMobile: l },
                            track: r,
                            fullscreenPlayer: s,
                        } = (0, N.g)(),
                        n = (0, f.c)(() => {
                            (s.isOpened && s.close(), l && a());
                        }),
                        o = null == (t = r.meta) ? void 0 : t.mainAlbum;
                    if (r.isShimmerVisible) return (0, h.jsx)(eg, { isShimmerActive: r.isLoading });
                    if (!o) return null;
                    let c = ((e, t, a) =>
                            a(
                                e === eu._.AUDIOBOOK || e === eu._.FAIRY_TALE
                                    ? { id: 'entity-names.number-of-chapters' }
                                    : e === eu._.PODCAST
                                      ? { id: 'entity-names.number-of-episodes' }
                                      : { id: 'entity-names.number-of-tracks' },
                                { counter: t },
                            ))(o.type, o.trackCount, i),
                        d = ((e) => (e.title && e.isAvailable ? (0, e_.L)(e.id) : null))(o);
                    return (0, h.jsxs)('div', {
                        className: ex().root,
                        'data-test-id': $.Xk.track.TRACK_PAGE_ALBUM,
                        children: [
                            (0, h.jsx)(ed.DZ, {
                                variant: 'h2',
                                size: 'm',
                                lineClamp: 1,
                                className: ex().title,
                                'data-test-id': $.Xk.track.TRACK_PAGE_ALBUM_TITLE,
                                children: i({ id: 'track-modal.album-heading' }, { type: (0, em.y)(o.type) }),
                            }),
                            (0, h.jsx)(ep.T, {
                                title: null == o ? void 0 : o.title,
                                coverUrl: null == o ? void 0 : o.coverUri,
                                description: c,
                                viewAllActionLink: null == d ? void 0 : d.href,
                                onViewAllAction: n,
                                titleLineClamp: 1,
                                available: o.isAvailable,
                                titleSize: 'xs',
                                withCover: !0,
                                withDescription: !!c,
                            }),
                        ],
                    });
                });
            var eb = a(78275),
                ef = a(68211),
                eT = {
                    5881: (e, t, a) => {
                        function i() {
                            for (var e, t, a = 0, i = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            i,
                                            l = '';
                                        if ('string' == typeof t || 'number' == typeof t) l += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (i = e(t[a])) && (l && (l += ' '), (l += i));
                                            else for (a in t) t[a] && (l && (l += ' '), (l += a));
                                        return l;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (a.r(t), a.d(t, { clsx: () => i, default: () => l }));
                        let l = i;
                    },
                    2850: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            contentContainer: 'JjlbHZ4FaP9EAcR_1DxF',
                            contentContainer_block: 'iOlzvyUREgDkthkrx7Sf',
                            flexIcon: 'WsKeF73pWotx9W1tWdYY',
                            root: 'cpeagBA1_PblpJn8Xgtv',
                            root_withoutBorder: 'qU2apWBO1yyEK0lZ3lPO',
                            root_radius_xs: 'MmZbSs387gu2qrJ1lDWd',
                            root_radius_s: 'mlcrraysn7mW6xrBXSBF',
                            root_radius_m: 'dgV08FKVLZKFsucuiryn',
                            root_radius_l: 'S97_5dtzhpxo_amtfYRg',
                            root_radius_xl: 'nNBJnDHRlyLTniWosJhk',
                            root_radius_xxxl: 'zIMibMuH7wcqUoW7KH1B',
                            root_radius_round: 'uwk3hfWzB2VT7kE13SQk',
                            root_size: 'IlG7b1K0AD7E7AMx6F5p',
                            root_size_default: 'C_QGmfTz6UFX93vfPt6Z',
                            root_size_xxxs: 'eQt33MLDiQ6DRSuLaYEp',
                            root_size_xxs: 'oR11LfCBVqMbUJiAgknd',
                            root_size_xs: 'j1jXIVckFgZECecFzZMe',
                            root_size_s: 'WtFdWDF44egSVM_YiMUX',
                            root_size_m: 'Y2uqxoU7xa_AZ8FUCVOW',
                            root_size_l: 'SGYcNjvjmMsXeEVGUV2Z',
                            root_icon_left: 'kc5CjvU5hT9KEj0iTt3C',
                            root_icon_right: 'et24Jf7pT_X9Fvc7TznR',
                            root_primary: 'fXlFz1qMkliFUWOkHo8T',
                            root_primary_default: '_eTRQi5ADZCUvUKMZqJU',
                            ripple: 'spMT3NcRD9Yb0ntNaNct',
                            root_primary_outline: 'fCUSh2B0Ye9kEvceE8zc',
                            root_primary_text: 'qlPp6CSQQEMVZPqtqLiQ',
                            root_primary_withHover: 'KZF6_4K1p_Y_GMIAxaAn',
                            root_primary_withHover_default: 'rWukOKAJh5Ga7JuIp62L',
                            root_primary_withHover_outline: 'fdwWCJKgUqml5wNqrRcN',
                            root_primary_withHover_text: 'IgYbZLnYjW0nMahgpkus',
                            root_secondary: '_T4p_w41oaq6L4sztSdw',
                            root_secondary_default: 'iJVAJMgccD4vj4E4o068',
                            root_secondary_outline: 'pnM3iSP9keZOELI2oohr',
                            root_secondary_text: 'UDMYhpDjiAFT3xUx268O',
                            root_secondary_withHover: 'qUbrkhZIOVrvM0roV1QF',
                            root_secondary_withHover_default: 'nHWc2sto1C6Gm0Dpw_l0',
                            root_secondary_withHover_outline: 'i5WuBm5mfG0mflk_1jH_',
                            root_secondary_withHover_text: 'HbaqudSqu7Q3mv3zMPGr',
                            root_plus: 'ixLRsIJ2FvXO2k04n_QY',
                            root_plus_default: 'yRHwHzEGfDgRXGzYJqw2',
                            root_plus_outline: 'e777irPFmyQFFrURLF_U',
                            root_plus_text: 'vRqDhvmt3gt8TFp45_Zw',
                            root_plus_withHover: 'TZif6q3I2RwBEYXwK_iA',
                            root_plus_withHover_default: 'k3DhvmzpnM_Fb9oFdE4q',
                            root_plus_withHover_outline: 'RiDWYwGIxqbrUPR699DM',
                            root_plus_withHover_text: 'hC_mMCzWjkTn2j9xZzGc',
                            root_accent: 'jqD2jMT6n7F0WKyqwMsn',
                            root_accent_default: 'bDp0r9MtoYECZ8ObMoCh',
                            root_accent_outline: 'rXNyGp8NBAw2MUjACZNj',
                            root_accent_text: 'hmV4ERaXWAJc4uPLZL30',
                            root_accent_withHover: 'uKuxXu1N4TP5cWaEK5Ke',
                            root_accent_withHover_default: 't_hequUaUgAMhFuxizLb',
                            root_accent_withHover_outline: 'Oy9sPFTxNTo1_E29U4aF',
                            root_accent_withHover_text: 'LcKRSd3DLoh7k60Oqox8',
                            root_withActiveSpinner: 'nAGvO87rLs15SJgft6Hh',
                            block: 'BbCxxIjBGupN28bq2lSP',
                            icon: 'J9wTKytjOWG73QMoN5WP',
                            icon_position_left: 'elJfazUBui03YWZgHCbW',
                            icon_position_right: 'RBoEbyJKP5rEtLsXM1ji',
                            icon_withButtonSize: 'cE17_kCWJgx8kzQEkeVr',
                            spinnerContainer: 'STbBDGqYjUEcLuNvhu9w',
                        };
                    },
                    1733: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = {
                            root: 'BnN6sQIg6NahNBun6fkP',
                            fade: 'MM8MKXCw0gMkVvq7C1YS',
                            fade_active: 'MsLY_qiKofQrwKAr98EC',
                            button: 'Dp6n_Y0cfUyPQT1Z6uIm',
                            text: 'bfmUuyonXAK7HKYtDzUK',
                        };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var l = null;
                            if ((void 0 !== i && (l = '' + i), void 0 !== t.key && (l = '' + t.key), 'key' in t)) for (var r in ((i = {}), t)) 'key' !== r && (i[r] = t[r]);
                            else i = t;
                            return { $$typeof: a, type: e, key: l, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    792: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useCallbackRef = void 0));
                        let i = a(810);
                        t.useCallbackRef = function (e) {
                            let t = (0, i.useRef)({
                                stableFn: function () {
                                    for (var e = arguments.length, a = Array(e), i = 0; i < e; i++) a[i] = arguments[i];
                                    return t.current.callback(...a);
                                },
                                callback: e,
                            });
                            return (
                                (0, i.useInsertionEffect)(() => {
                                    t.current.callback = e;
                                }),
                                t.current.stableFn
                            );
                        };
                    },
                    588: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useResize = void 0));
                        let i = a(810),
                            l = a(1848);
                        t.useResize = (e, t) => {
                            (0, i.useEffect)(() => {
                                let a = (0, l.getElementFromRefOrElement)(t);
                                if (null === a) return;
                                let i = null != a ? a : document.documentElement,
                                    r = new ResizeObserver(e);
                                return (r.observe(i), () => r.disconnect());
                            }, [t, e]);
                        };
                    },
                    2111: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useTruncate = void 0));
                        let i = a(810),
                            l = a(588),
                            r = a(792);
                        t.useTruncate = function (e) {
                            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'vertical',
                                [a, s] = (0, i.useState)(0),
                                [n, o] = (0, i.useState)(!1);
                            (0, i.useEffect)(() => {
                                var i;
                                let l = null == (i = e.current) ? void 0 : i.offsetHeight;
                                a || !l || ('vertical' === t && s(l));
                            }, [a, t, e]);
                            let c = (0, r.useCallbackRef)(() => {
                                let i = e.current;
                                i && ('horizontal' === t && o(i.scrollWidth > i.clientWidth), 'vertical' === t && o(i.offsetHeight > 0 && a < i.scrollHeight));
                            });
                            return ((0, l.useResize)(c, e), { isTruncated: n });
                        };
                    },
                    6384: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.findColorBucketByLightness = t.findColorBucketByHue = t.findColorBucketByName = t.LIGHTNESS_COLOR_BUCKETS = t.COLOR_BUCKETS = void 0),
                            (t.COLOR_BUCKETS = [
                                { name: 'coral', start: 2, end: 19, primary: '#F53700', secondary: '#FFD7CC' },
                                { name: 'tangerine', start: 20, end: 64, primary: '#F56E00', secondary: '#FFE3CC' },
                                { name: 'clover', start: 65, end: 149, primary: '#34C03E', secondary: '#D7F4D9' },
                                { name: 'emerald', start: 150, end: 164, primary: '#00C789', secondary: '#CCFFEF' },
                                { name: 'turquoise', start: 165, end: 179, primary: '#00C7A6', secondary: '#CCFFF7' },
                                { name: 'aquamarine', start: 180, end: 189, primary: '#00B2CC', secondary: '#CCF9FF' },
                                { name: 'glacier', start: 190, end: 204, primary: '#5C8E9B', secondary: '#DFE9EC' },
                                { name: 'slate', start: 205, end: 219, primary: '#4F6C9B', secondary: '#DDE4EE' },
                                { name: 'sapphire', start: 220, end: 234, primary: '#0C41E8', secondary: '#CFDAFC' },
                                { name: 'indigo', start: 235, end: 249, primary: '#160CE8', secondary: '#D1CFFC' },
                                { name: 'amethyst', start: 250, end: 259, primary: '#5035C0', secondary: '#DDD7F4' },
                                { name: 'plum', start: 260, end: 269, primary: '#7C35C0', secondary: '#E6D7F4' },
                                { name: 'orchid', start: 270, end: 299, primary: '#BB1ADB', secondary: '#F3D1FA' },
                                { name: 'raspberry', start: 300, end: 329, primary: '#DB1A7D', secondary: '#FAD1E6' },
                                { name: 'fuchsia', start: 330, end: 339, primary: '#F5007C', secondary: '#FFCCE6' },
                                { name: 'carmine', start: 340, end: 1, primary: '#F5002E', secondary: '#FFCCD6' },
                            ]),
                            (t.LIGHTNESS_COLOR_BUCKETS = [
                                { name: 'amethyst', start: 0, end: 22 },
                                { name: 'indigo', start: 22, end: 32 },
                                { name: 'clover', start: 32, end: 42 },
                                { name: 'raspberry', start: 42, end: 51 },
                                { name: 'aquamarine', start: 51, end: 100 },
                            ]),
                            (t.findColorBucketByName = (e) => t.COLOR_BUCKETS.find((t) => t.name === e)),
                            (t.findColorBucketByHue = (e) =>
                                t.COLOR_BUCKETS.find((t) => ((e, t) => (e.start > e.end ? t >= e.start || t <= e.end : t >= e.start && t <= e.end))(t, e))),
                            (t.findColorBucketByLightness = (e) => {
                                let a = t.LIGHTNESS_COLOR_BUCKETS.find((a, i) =>
                                    ((e, a, i) => (i === t.LIGHTNESS_COLOR_BUCKETS.length - 1 ? a >= e.start && a <= e.end : a >= e.start && a < e.end))(a, e, i),
                                );
                                return (0, t.findColorBucketByName)(null == a ? void 0 : a.name);
                            }));
                    },
                    2633: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.createRipple = void 0),
                            (t.createRipple = function (e, t, a) {
                                let i = null != a ? a : e.currentTarget,
                                    l = document.createElement('span'),
                                    r = Math.max(i.clientWidth, i.clientHeight),
                                    s = r / 2,
                                    n = i.getBoundingClientRect(),
                                    o = 0 === e.clientX ? Math.round(n.width / 2) : e.clientX - n.left,
                                    c = 0 === e.clientY ? Math.round(n.height / 2) : e.clientY - n.top;
                                ((l.style.width = ''.concat(r, 'px')),
                                    (l.style.height = ''.concat(r, 'px')),
                                    (l.style.left = 0 === e.clientX ? '0px' : ''.concat(o - s, 'px')),
                                    (l.style.top = ''.concat(c - s, 'px')),
                                    l.classList.add(t));
                                let d = i.getElementsByClassName(t)[0];
                                (d && d.remove(), i.insertBefore(l, i.firstChild));
                            }));
                    },
                    1848: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getElementFromRefOrElement = void 0),
                            (t.getElementFromRefOrElement = (e) => {
                                if (void 0 !== e) {
                                    if (null === e || e instanceof HTMLElement) return e;
                                    if (null === e.current || e.current instanceof HTMLElement) return e.current;
                                }
                            }));
                    },
                    1888: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getVibePaletteColors =
                                t.getVibeColorBucketSelection =
                                t.getVibePaletteByBucketName =
                                t.FALLBACK_PALETTE =
                                t.FALLBACK_NAME =
                                t.SECONDARY_GRADIENT_STOPS =
                                t.PRIMARY_GRADIENT_STOPS =
                                t.PRIMARY_DARK_IDLE_STOPS =
                                    void 0));
                        let i = a(2660),
                            l = a(6384);
                        ((t.PRIMARY_DARK_IDLE_STOPS = Array.from({ length: 16 }, () => '#000000')),
                            (t.PRIMARY_GRADIENT_STOPS = {
                                carmine: [
                                    '#F5002E',
                                    '#CF0027',
                                    '#AF0021',
                                    '#94001C',
                                    '#7C0017',
                                    '#690014',
                                    '#590011',
                                    '#4B000E',
                                    '#40000C',
                                    '#36000A',
                                    '#2D0008',
                                    '#250007',
                                    '#1D0005',
                                    '#140004',
                                    '#0B0002',
                                    '#000000',
                                ],
                                fuchsia: [
                                    '#F5007C',
                                    '#CF0069',
                                    '#AF0059',
                                    '#94004B',
                                    '#7C003F',
                                    '#690035',
                                    '#59002D',
                                    '#4B0026',
                                    '#400020',
                                    '#36001B',
                                    '#2D0017',
                                    '#250013',
                                    '#1D000F',
                                    '#14000A',
                                    '#0B0006',
                                    '#000000',
                                ],
                                coral: [
                                    '#F53700',
                                    '#CF2F00',
                                    '#AF2700',
                                    '#942100',
                                    '#7C1C00',
                                    '#691800',
                                    '#591400',
                                    '#4B1100',
                                    '#400E00',
                                    '#360C00',
                                    '#2D0A00',
                                    '#250800',
                                    '#1D0700',
                                    '#140400',
                                    '#0B0200',
                                    '#000000',
                                ],
                                tangerine: [
                                    '#F56E00',
                                    '#CF5D00',
                                    '#AF4F00',
                                    '#944200',
                                    '#7C3800',
                                    '#692F00',
                                    '#592800',
                                    '#4B2200',
                                    '#401D00',
                                    '#361800',
                                    '#2D1400',
                                    '#251100',
                                    '#1D0D00',
                                    '#140900',
                                    '#0B0500',
                                    '#000000',
                                ],
                                clover: [
                                    '#34C03E',
                                    '#2CA334',
                                    '#25892C',
                                    '#1F7425',
                                    '#1A621F',
                                    '#16521B',
                                    '#134516',
                                    '#103B13',
                                    '#0D3210',
                                    '#0B2A0E',
                                    '#0A230B',
                                    '#081D09',
                                    '#061707',
                                    '#041005',
                                    '#020903',
                                    '#000000',
                                ],
                                emerald: [
                                    '#00C789',
                                    '#00A874',
                                    '#008E62',
                                    '#007853',
                                    '#006545',
                                    '#00553B',
                                    '#004832',
                                    '#003D2A',
                                    '#003424',
                                    '#002C1E',
                                    '#002519',
                                    '#001E15',
                                    '#001810',
                                    '#00100B',
                                    '#000906',
                                    '#000000',
                                ],
                                turquoise: [
                                    '#00C7A6',
                                    '#00A88C',
                                    '#008E77',
                                    '#007864',
                                    '#006554',
                                    '#005547',
                                    '#00483C',
                                    '#003D33',
                                    '#00342B',
                                    '#002C25',
                                    '#00251E',
                                    '#001E19',
                                    '#001814',
                                    '#00100E',
                                    '#000907',
                                    '#000000',
                                ],
                                aquamarine: [
                                    '#00B2CC',
                                    '#0096AC',
                                    '#007F92',
                                    '#006C7B',
                                    '#005A67',
                                    '#004C57',
                                    '#00414A',
                                    '#00363E',
                                    '#002E35',
                                    '#00272D',
                                    '#002125',
                                    '#001B1F',
                                    '#001518',
                                    '#000F11',
                                    '#000809',
                                    '#000000',
                                ],
                                glacier: [
                                    '#5C8E9B',
                                    '#4E7883',
                                    '#42666F',
                                    '#37565D',
                                    '#2F484F',
                                    '#273D42',
                                    '#213338',
                                    '#1C2B2F',
                                    '#182528',
                                    '#141F22',
                                    '#111A1C',
                                    '#0E1517',
                                    '#0B1112',
                                    '#080C0D',
                                    '#040607',
                                    '#000000',
                                ],
                                slate: [
                                    '#4F6C9B',
                                    '#435B83',
                                    '#384D6F',
                                    '#30415D',
                                    '#28374F',
                                    '#222E42',
                                    '#1D2738',
                                    '#18212F',
                                    '#141C28',
                                    '#111822',
                                    '#0F141C',
                                    '#0C1017',
                                    '#090D12',
                                    '#07090D',
                                    '#040507',
                                    '#000000',
                                ],
                                sapphire: [
                                    '#0C41E8',
                                    '#0A37C4',
                                    '#092EA6',
                                    '#07278C',
                                    '#062176',
                                    '#051C63',
                                    '#041854',
                                    '#041447',
                                    '#03113C',
                                    '#030E33',
                                    '#020C2B',
                                    '#020A23',
                                    '#01081B',
                                    '#010513',
                                    '#01030A',
                                    '#000000',
                                ],
                                indigo: [
                                    '#160CE8',
                                    '#130AC4',
                                    '#1009A6',
                                    '#0D078C',
                                    '#0B0676',
                                    '#090563',
                                    '#080454',
                                    '#070447',
                                    '#06033C',
                                    '#050333',
                                    '#04022B',
                                    '#030223',
                                    '#03011B',
                                    '#020113',
                                    '#01010A',
                                    '#000000',
                                ],
                                amethyst: [
                                    '#5035C0',
                                    '#442DA3',
                                    '#392689',
                                    '#302074',
                                    '#291B62',
                                    '#221752',
                                    '#1D1345',
                                    '#18103B',
                                    '#150E32',
                                    '#120C2A',
                                    '#0F0A23',
                                    '#0C081D',
                                    '#090617',
                                    '#070410',
                                    '#040209',
                                    '#000000',
                                ],
                                plum: [
                                    '#7C35C0',
                                    '#692DA3',
                                    '#592689',
                                    '#4B2074',
                                    '#3F1B62',
                                    '#351752',
                                    '#2D1345',
                                    '#26103B',
                                    '#200E32',
                                    '#1B0C2A',
                                    '#170A23',
                                    '#13081D',
                                    '#0F0617',
                                    '#0A0410',
                                    '#060209',
                                    '#000000',
                                ],
                                orchid: [
                                    '#BB1ADB',
                                    '#9E16B9',
                                    '#86139D',
                                    '#711084',
                                    '#5F0D6F',
                                    '#500B5E',
                                    '#44094F',
                                    '#390843',
                                    '#310739',
                                    '#290630',
                                    '#220528',
                                    '#1C0421',
                                    '#16031A',
                                    '#100212',
                                    '#08010A',
                                    '#000000',
                                ],
                                raspberry: [
                                    '#DB1A7D',
                                    '#B9166A',
                                    '#9D1359',
                                    '#84104B',
                                    '#6F0D40',
                                    '#5E0B36',
                                    '#4F092D',
                                    '#430826',
                                    '#390720',
                                    '#30061B',
                                    '#280517',
                                    '#210413',
                                    '#1A030F',
                                    '#12020A',
                                    '#0A0106',
                                    '#000000',
                                ],
                            }),
                            (t.SECONDARY_GRADIENT_STOPS = {
                                carmine: [
                                    '#FFCCD6',
                                    '#D8ADB5',
                                    '#B69299',
                                    '#9A7B81',
                                    '#82686D',
                                    '#6D575C',
                                    '#5C4A4D',
                                    '#4E3E42',
                                    '#423538',
                                    '#382D2F',
                                    '#2F2527',
                                    '#261F20',
                                    '#1E1819',
                                    '#151112',
                                    '#0B090A',
                                    '#000000',
                                ],
                                fuchsia: [
                                    '#FFCCE6',
                                    '#D8ADC3',
                                    '#B692A4',
                                    '#9A7B8B',
                                    '#826875',
                                    '#6D5763',
                                    '#5C4A53',
                                    '#4E3E46',
                                    '#42353C',
                                    '#382D32',
                                    '#2F252A',
                                    '#261F23',
                                    '#1E181B',
                                    '#151113',
                                    '#0B090A',
                                    '#000000',
                                ],
                                coral: [
                                    '#FFD7CC',
                                    '#D8B6AD',
                                    '#B69A92',
                                    '#9A827B',
                                    '#826D68',
                                    '#6D5C57',
                                    '#5C4E4A',
                                    '#4E423E',
                                    '#423835',
                                    '#382F2D',
                                    '#2F2825',
                                    '#26201F',
                                    '#1E1918',
                                    '#151211',
                                    '#0B0A09',
                                    '#000000',
                                ],
                                tangerine: [
                                    '#FFE3CC',
                                    '#D8C0AD',
                                    '#B6A292',
                                    '#9A897B',
                                    '#827368',
                                    '#6D6157',
                                    '#5C524A',
                                    '#4E463E',
                                    '#423B35',
                                    '#38322D',
                                    '#2F2A25',
                                    '#26221F',
                                    '#1E1B18',
                                    '#151311',
                                    '#0B0A09',
                                    '#000000',
                                ],
                                clover: [
                                    '#D7F4D9',
                                    '#B6CFB8',
                                    '#9AAE9B',
                                    '#829383',
                                    '#6D7C6E',
                                    '#5C695D',
                                    '#4E584F',
                                    '#424B42',
                                    '#383F38',
                                    '#2F3630',
                                    '#282D28',
                                    '#202521',
                                    '#191D1A',
                                    '#121412',
                                    '#0A0B0A',
                                    '#000000',
                                ],
                                emerald: [
                                    '#CCFFEF',
                                    '#ADD8CA',
                                    '#92B6AB',
                                    '#7B9A90',
                                    '#688279',
                                    '#576D66',
                                    '#4A5C56',
                                    '#3E4E49',
                                    '#35423E',
                                    '#2D3834',
                                    '#252F2C',
                                    '#1F2624',
                                    '#181E1C',
                                    '#111514',
                                    '#090B0B',
                                    '#000000',
                                ],
                                turquoise: [
                                    '#CCFFF7',
                                    '#ADD8D1',
                                    '#92B6B1',
                                    '#7B9A95',
                                    '#68827D',
                                    '#576D6A',
                                    '#4A5C59',
                                    '#3E4E4C',
                                    '#354240',
                                    '#2D3836',
                                    '#252F2D',
                                    '#1F2625',
                                    '#181E1D',
                                    '#111515',
                                    '#090B0B',
                                    '#000000',
                                ],
                                aquamarine: [
                                    '#CCF9FF',
                                    '#ADD3D8',
                                    '#92B2B6',
                                    '#7B969A',
                                    '#687F82',
                                    '#576B6D',
                                    '#4A5A5C',
                                    '#3E4C4E',
                                    '#354142',
                                    '#2D3738',
                                    '#252E2F',
                                    '#1F2626',
                                    '#181D1E',
                                    '#111515',
                                    '#090B0B',
                                    '#000000',
                                ],
                                glacier: [
                                    '#DFE9EC',
                                    '#BDC5C8',
                                    '#9FA7A9',
                                    '#868C8E',
                                    '#717678',
                                    '#606465',
                                    '#515455',
                                    '#444748',
                                    '#3A3C3D',
                                    '#313334',
                                    '#292B2B',
                                    '#222324',
                                    '#1A1B1C',
                                    '#131314',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                slate: [
                                    '#DDE4EE',
                                    '#BBC1CA',
                                    '#9EA3AA',
                                    '#85898F',
                                    '#707479',
                                    '#5F6266',
                                    '#505256',
                                    '#444649',
                                    '#393B3E',
                                    '#303234',
                                    '#292A2C',
                                    '#212224',
                                    '#1A1B1C',
                                    '#121314',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                sapphire: [
                                    '#CFDAFC',
                                    '#AFB9D5',
                                    '#949CB4',
                                    '#7D8398',
                                    '#696F80',
                                    '#595D6C',
                                    '#4B4F5B',
                                    '#3F434D',
                                    '#363941',
                                    '#2D3037',
                                    '#26282E',
                                    '#1F2126',
                                    '#181A1E',
                                    '#111215',
                                    '#090A0B',
                                    '#000000',
                                ],
                                indigo: [
                                    '#D1CFFC',
                                    '#B1AFD5',
                                    '#9594B4',
                                    '#7E7D98',
                                    '#6A6980',
                                    '#5A596C',
                                    '#4C4B5B',
                                    '#403F4D',
                                    '#363641',
                                    '#2E2D37',
                                    '#26262E',
                                    '#1F1F26',
                                    '#19181E',
                                    '#111115',
                                    '#09090B',
                                    '#000000',
                                ],
                                amethyst: [
                                    '#DDD7F4',
                                    '#BBB6CF',
                                    '#9E9AAE',
                                    '#858293',
                                    '#706D7C',
                                    '#5F5C69',
                                    '#504E58',
                                    '#44424B',
                                    '#39383F',
                                    '#302F36',
                                    '#29282D',
                                    '#212025',
                                    '#1A191D',
                                    '#121214',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                plum: [
                                    '#E6D7F4',
                                    '#C3B6CF',
                                    '#A49AAE',
                                    '#8B8293',
                                    '#756D7C',
                                    '#635C69',
                                    '#534E58',
                                    '#46424B',
                                    '#3C383F',
                                    '#322F36',
                                    '#2A282D',
                                    '#232025',
                                    '#1B191D',
                                    '#131214',
                                    '#0A0A0B',
                                    '#000000',
                                ],
                                orchid: [
                                    '#F3D1FA',
                                    '#CEB1D4',
                                    '#AE95B3',
                                    '#937E97',
                                    '#7B6A7F',
                                    '#685A6B',
                                    '#584C5A',
                                    '#4A404D',
                                    '#3F3641',
                                    '#352E37',
                                    '#2D262E',
                                    '#251F26',
                                    '#1D191D',
                                    '#141115',
                                    '#0B090B',
                                    '#000000',
                                ],
                                raspberry: [
                                    '#FAD1E6',
                                    '#D4B1C3',
                                    '#B395A4',
                                    '#977E8B',
                                    '#7F6A75',
                                    '#6B5A63',
                                    '#5A4C53',
                                    '#4D4046',
                                    '#41363C',
                                    '#372E32',
                                    '#2E262A',
                                    '#261F23',
                                    '#1D191B',
                                    '#151113',
                                    '#0B090A',
                                    '#000000',
                                ],
                            }),
                            (t.FALLBACK_NAME = 'slate'),
                            (t.FALLBACK_PALETTE = {
                                primary: '#4F6C9B',
                                secondary: '#DDE4EE',
                                primaryStops: t.PRIMARY_GRADIENT_STOPS[t.FALLBACK_NAME],
                                secondaryStops: t.SECONDARY_GRADIENT_STOPS[t.FALLBACK_NAME],
                                primaryDarkIdleStops: t.PRIMARY_DARK_IDLE_STOPS,
                            }));
                        let r = (e) => ({
                            primary: e.primary,
                            secondary: e.secondary,
                            primaryStops: t.PRIMARY_GRADIENT_STOPS[e.name],
                            secondaryStops: t.SECONDARY_GRADIENT_STOPS[e.name],
                            primaryDarkIdleStops: t.PRIMARY_DARK_IDLE_STOPS,
                        });
                        ((t.getVibePaletteByBucketName = (e) => {
                            let a = (0, l.findColorBucketByName)(e);
                            return a ? r(a) : t.FALLBACK_PALETTE;
                        }),
                            (t.getVibeColorBucketSelection = (e) => {
                                let t = (0, i.hexToHsl)(e),
                                    a = t.s > 0 ? 'hue' : 'lightness';
                                return { bucket: 'hue' === a ? (0, l.findColorBucketByHue)(t.h) : (0, l.findColorBucketByLightness)(t.l), hsl: t, mode: a };
                            }),
                            (t.getVibePaletteColors = (e) => {
                                if (!e) return t.FALLBACK_PALETTE;
                                let { bucket: a } = (0, t.getVibeColorBucketSelection)(e);
                                return a ? r(a) : t.FALLBACK_PALETTE;
                            }));
                    },
                    6882: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.getVibePaletteColors = t.getElementFromRefOrElement = t.createRipple = void 0));
                        var i = a(2633);
                        Object.defineProperty(t, 'createRipple', {
                            enumerable: !0,
                            get: function () {
                                return i.createRipple;
                            },
                        });
                        var l = a(1848);
                        Object.defineProperty(t, 'getElementFromRefOrElement', {
                            enumerable: !0,
                            get: function () {
                                return l.getElementFromRefOrElement;
                            },
                        });
                        var r = a(1888);
                        Object.defineProperty(t, 'getVibePaletteColors', {
                            enumerable: !0,
                            get: function () {
                                return r.getVibePaletteColors;
                            },
                        });
                    },
                    7291: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Button = void 0));
                        let l = a(4377),
                            r = a(810),
                            s = a(5881),
                            n = a(6882),
                            o = i(a(2850)),
                            c = (e) => {
                                let {
                                        forwardRef: t,
                                        isBlock: a,
                                        iconPosition: i = 'left',
                                        children: c,
                                        className: d,
                                        color: u = 'secondary',
                                        flexIcon: _,
                                        icon: m,
                                        spinner: p,
                                        role: v,
                                        onClick: x,
                                        radius: h = 'm',
                                        size: C,
                                        type: y = 'button',
                                        variant: g = 'default',
                                        withRipple: A = !0,
                                        withHover: b = !0,
                                        withBorder: f = !1,
                                        disabled: T,
                                        focusableWhenDisabled: j,
                                        'aria-disabled': N,
                                        iconClassName: k,
                                        contentContainerClassName: S,
                                        ...I
                                    } = e,
                                    L = (0, r.useId)(),
                                    E = !r.Children.toArray(c).filter(Boolean).length,
                                    M = 'left' === i,
                                    P = null,
                                    O = (0, r.isValidElement)(p);
                                if (m) {
                                    var w, R;
                                    P = (0, r.cloneElement)(m, {
                                        className: (0, s.clsx)(
                                            o.default.icon,
                                            {
                                                [o.default['icon_position_'.concat(i)]]: i && !E,
                                                [o.default.icon_withButtonSize]: !(null == (w = m.props) ? void 0 : w.size),
                                            },
                                            null == (R = m.props) ? void 0 : R.className,
                                            k,
                                        ),
                                        key: L,
                                    });
                                }
                                let D = (0, r.useMemo)(() => (O ? (0, l.jsx)('div', { className: o.default.spinnerContainer, children: p }) : null), [O, p]),
                                    B = (0, r.useCallback)(
                                        (e) => {
                                            if (T) {
                                                (e.preventDefault(), e.stopPropagation());
                                                return;
                                            }
                                            O || (A && (0, n.createRipple)(e, o.default.ripple), null == x || x(e));
                                        },
                                        [T, O, x, A],
                                    );
                                return (0, l.jsx)('button', {
                                    ref: t,
                                    className: (0, s.clsx)(
                                        o.default.root,
                                        o.default['root_'.concat(u, '_').concat(g)],
                                        o.default['root_radius_'.concat(h)],
                                        o.default.root_size,
                                        {
                                            [o.default['root_'.concat(u, '_withHover_').concat(g)]]: b && !T && !O,
                                            [o.default['root_size_'.concat(C)]]: C,
                                            [o.default.root_withoutBorder]: !f,
                                            [o.default.root_withActiveSpinner]: O,
                                            [o.default.block]: a,
                                            [o.default.flexIcon]: _,
                                            [o.default.iconOnly]: E,
                                            [o.default.root_icon_left]: m && !E && M,
                                            [o.default.root_icon_right]: m && !E && !M,
                                        },
                                        d,
                                    ),
                                    type: y,
                                    role: v,
                                    onClick: B,
                                    ...I,
                                    disabled: T && !j,
                                    'aria-disabled': (T && j) || N,
                                    'data-disabled': T || void 0,
                                    'aria-live': O ? 'polite' : 'off',
                                    'aria-busy': O,
                                    children:
                                        m || O
                                            ? (0, l.jsxs)('span', {
                                                  className: (0, s.clsx)(o.default.contentContainer, { [o.default.contentContainer_block]: a }, S),
                                                  children: [m && M && P, !E && c, m && !M && P, D],
                                              })
                                            : c,
                                });
                            };
                        t.Button = (0, r.forwardRef)((e, t) => (0, l.jsx)(c, { forwardRef: t, ...e }));
                    },
                    7642: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CollapsableText = void 0));
                        let l = a(4377),
                            r = a(5881),
                            s = a(810),
                            n = a(2111),
                            o = a(7291),
                            c = i(a(1733));
                        t.CollapsableText = (e) => {
                            var t;
                            let {
                                    className: a,
                                    children: i,
                                    lineClamp: d,
                                    moreText: u,
                                    lessText: _,
                                    buttonClassName: m,
                                    buttonProps: p,
                                    withFade: v,
                                    initialOpen: x = !1,
                                    open: h,
                                    onOpenChange: C,
                                    ...y
                                } = e,
                                [g, A] = (0, s.useState)(x),
                                b = (0, s.useRef)(null),
                                { isTruncated: f } = (0, n.useTruncate)(b),
                                T = null != h ? h : g,
                                j = null != C ? C : A,
                                N = (0, s.cloneElement)(i, {
                                    ref: b,
                                    lineClamp: (!T && d) || void 0,
                                    className: (0, r.clsx)(null == (t = i.props) ? void 0 : t.className, c.default.text),
                                }),
                                k = (0, s.useMemo)(
                                    () => (v && f ? (0, l.jsx)('div', { className: (0, r.clsx)(c.default.fade, { [c.default.fade_active]: !T }), children: N }) : N),
                                    [f, T, N, v],
                                ),
                                S = (0, s.useCallback)(() => {
                                    j(!T);
                                }, [T, j]),
                                I = T ? _ : u;
                            return (0, l.jsxs)('div', {
                                className: (0, r.clsx)(c.default.root, a),
                                ...y,
                                children: [
                                    k,
                                    f &&
                                        I &&
                                        (0, l.jsx)(o.Button, {
                                            ...p,
                                            variant: 'text',
                                            withRipple: !1,
                                            onClick: S,
                                            className: (0, r.clsx)(c.default.button, m),
                                            color: 'primary',
                                            children: I,
                                        }),
                                ],
                            });
                        };
                    },
                    2660: (e) => {
                        e.exports = ef;
                    },
                    810: (e) => {
                        e.exports = b;
                    },
                },
                ej = {};
            function eN(e) {
                var t = ej[e];
                if (void 0 !== t) return t.exports;
                var a = (ej[e] = { exports: {} });
                return (eT[e].call(a.exports, a, a.exports, eN), a.exports);
            }
            ((eN.d = (e, t) => {
                for (var a in t) eN.o(t, a) && !eN.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (eN.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (eN.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var ek = {};
            (() => {
                (Object.defineProperty(ek, 'X', { value: !0 }), (ek.f = void 0));
                var e = eN(7642);
                Object.defineProperty(ek, 'f', {
                    enumerable: !0,
                    get: function () {
                        return e.CollapsableText;
                    },
                });
            })();
            var eS = ek.f;
            ek.X;
            var eI = a(85614),
                eL = a(94770),
                eE = a.n(eL);
            let eM = (e) => {
                let { lyrics: t, authors: a, source: i, isShimmerVisible: l, isShimmerActive: r } = e,
                    { formatMessage: s } = (0, q.A)();
                return l
                    ? (0, h.jsx)(eI.q, { count: 25, isActive: r })
                    : (0, h.jsxs)(h.Fragment, {
                          children: [
                              t,
                              (0, h.jsxs)('div', {
                                  className: eE().writers,
                                  children: [
                                      a.length > 0 &&
                                          (0, h.jsx)(ed.HL, {
                                              variant: 'div',
                                              size: 'l',
                                              weight: 'medium',
                                              'data-test-id': $.e8.content.TRACK_LYRICS_AUTHORS,
                                              children: s({ id: 'entity-names.authors' }, { authors: a }),
                                          }),
                                      i &&
                                          (0, h.jsx)(ed.HL, {
                                              variant: 'div',
                                              size: 'l',
                                              weight: 'medium',
                                              'data-test-id': $.e8.content.TRACK_LYRICS_SOURCE,
                                              children: s({ id: 'entity-names.source' }, { source: i }),
                                          }),
                                  ],
                              }),
                          ],
                      });
            };
            var eP = a(776),
                eO = a.n(eP),
                ew = a(65724),
                eR = a(71335),
                eD = a.n(eR);
            let eB = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, h.jsxs)('div', {
                        className: eD().root,
                        children: [
                            (0, h.jsx)(eh.W, { className: eD().title, isActive: t }),
                            (0, h.jsx)(eI.q, { className: (0, ew.$)(eD().lyrics, eD().important), count: 4, isActive: t }),
                            (0, h.jsx)(eh.W, { className: eD().button, isActive: t }),
                        ],
                    });
                },
                eF = (0, C.PA)((e) => {
                    var t, a, i, l;
                    let { track: r } = e,
                        { formatMessage: s } = (0, q.A)(),
                        { notify: n } = (0, eo.l)(),
                        { track: o, trackLyrics: c } = (0, N.g)(),
                        { state: d, setState: u } = (0, eb.e)(!1),
                        _ = c.currentTrackId !== (null == (t = o.meta) ? void 0 : t.id),
                        // for PulseSync: BEGIN track identity and availability for plain-text lyrics fallback
                        m = o.isResolved && (null == (a = o.meta) ? void 0 : a.isLyricsAvailable),
                        trackId = null == r ? void 0 : r.id,
                        isAvailable = null == r ? void 0 : r.isAvailable,
                        isLyricsAvailable = null == r ? void 0 : r.isLyricsAvailable;
                    // for PulseSync: END track identity and availability for plain-text lyrics fallback
                    ((0, A.useEffect)(() => {
                        var e;
                        // for PulseSync: BEGIN load native plain-text lyrics for resolved track metadata
                        (null == (e = o.meta) ? void 0 : e.id) && m && _ && (c.setTrack(o.meta), c.getLyrics(o.meta.id));
                        // for PulseSync: END load native plain-text lyrics for resolved track metadata
                    }, [_, m, c, null == (i = o.meta) ? void 0 : i.id]),
                        // for PulseSync: BEGIN load fallback plain-text lyrics when native lyrics are unavailable
                        (0, A.useEffect)(() => {
                            const currentTrackId = c.currentTrackId == null ? null : String(c.currentTrackId);
                            const requestedTrackId = trackId == null ? null : String(trackId);
                            const hasLyrics = Boolean(c.lyrics && String(c.lyrics).trim().length > 0);
                            const hasLyricsForRequestedTrack =
                                hasLyrics && (!c.currentTrackId || (requestedTrackId && currentTrackId && requestedTrackId === currentTrackId));
                            if (
                                !trackId ||
                                isAvailable === false ||
                                isLyricsAvailable ||
                                c.isLoading ||
                                hasLyricsForRequestedTrack ||
                                (requestedTrackId && currentTrackId && requestedTrackId === currentTrackId && c.isRejected)
                            )
                                return;
                            c.setTrack(r);
                            c.getLyrics(trackId);
                        }, [trackId, isAvailable, isLyricsAvailable, c.currentTrackId, c.isRejected, c.isLoading, c.lyrics, c, r]),
                        // for PulseSync: END load fallback plain-text lyrics when native lyrics are unavailable
                        c.shouldShowErrorNotification &&
                            (n(
                                (0, h.jsx)(ec.h, {
                                    error: s({
                                        id: 'error-messages.error-during-action',
                                    }),
                                }),
                                {
                                    containerId: en.u.ERROR,
                                },
                            ),
                            c.resetShouldShowError()));
                    let p = (0, f.c)((e) => {
                        (u(e),
                            e &&
                                r &&
                                c.sendViews({
                                    trackId: r.id,
                                    albumId: r.albumId,
                                }));
                    });
                    // for PulseSync: BEGIN show loading state only until plain-text lyrics are available
                    const hasLyrics = Boolean(c.lyrics && String(c.lyrics).trim().length > 0);
                    const shouldShowShimmer = c.isShimmerVisible || o.isShimmerVisible || (c.isLoading && !hasLyrics);
                    return shouldShowShimmer
                        ? (0, h.jsx)(eB, {
                              isShimmerActive: c.isLoading || o.isLoading,
                          })
                        : !hasLyrics
                          ? null
                          : (0, h.jsxs)('div', {
                                className: eO().root,
                                'data-test-id': $.Xk.track.TRACK_PAGE_LYRICS,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        size: 'm',
                                        lineClamp: 1,
                                        className: eO().title,
                                        'data-test-id': $.e8.content.TRACK_LYRICS_TITLE,
                                        children: s({
                                            id: 'entity-names.text',
                                        }),
                                    }),
                                    (0, h.jsx)(eS, {
                                        moreText: s({
                                            id: 'track-modal.read-more',
                                        }),
                                        buttonClassName: eO().button,
                                        buttonProps: {
                                            'data-test-id': $.e8.content.TRACK_LYRICS_TITLE_READ_MORE_BUTTON,
                                        },
                                        open: d,
                                        onOpenChange: p,
                                        lineClamp: 4,
                                        withFade: !0,
                                        children: (0, h.jsx)(
                                            ed.HL,
                                            {
                                                variant: 'div',
                                                className: eO().lyrics,
                                                size: 'l',
                                                weight: 'medium',
                                                'data-test-id': $.e8.content.TRACK_LYRICS_TEXT,
                                                children: (0, h.jsx)(eM, {
                                                    lyrics: c.lyrics,
                                                    authors: c.writersNames,
                                                    source: null == (l = c.major) ? void 0 : l.prettyName,
                                                    isShimmerVisible: c.isShimmerVisible,
                                                    isShimmerActive: c.isLoading,
                                                }),
                                            },
                                            null == r ? void 0 : r.getKey('lyrics'),
                                        ),
                                    }),
                                ],
                            });
                    // for PulseSync: END show loading state only until plain-text lyrics are available
                });
            var eU = a(18593),
                eV = a(40512),
                ez = a(10829),
                eW = a(84384),
                eK = a(98644),
                eH = a(67984),
                eY = a(93015),
                eq = a(19722),
                e$ = a.n(eq);
            let eQ = (0, C.PA)((e) => {
                let { tracks: t, contextId: a, isShimmerVisible: i, isShimmerActive: l, autoflowSeeds: r, shouldResetCarouselScroll: s } = e,
                    { formatMessage: n } = (0, q.A)(),
                    { from: o } = (0, eW.f)({ contextId: a, contextType: eU.K.Various }),
                    c = (0, f.c)((e, a) => ({
                        contextData: { type: eU.K.Various, meta: { id: e.entityId }, from: o, overrideAutoflowSeeds: r },
                        queueParams: { index: a },
                        loadContextMeta: !1,
                        entitiesData: t.map(eV.$),
                    }));
                return (0, h.jsx)(eH.$, {
                    className: e$().root,
                    shimmer: (0, h.jsx)(eY.D, { variant: eK.X.PLAYLIST, isActive: l }),
                    maxColumnsCount: eH.D.TWO,
                    itemsCountPerColumn: 4,
                    blockHeaderTitle: n({ id: 'track-modal.similar-tracks' }),
                    blockHeaderHeadingVariant: 'h2',
                    isShimmerVisible: i,
                    isShimmerActive: l,
                    carouselItemClassName: (0, ew.$)(e$().item, e$().important),
                    blockHeaderClassName: e$().title,
                    carouselClassName: e$().tracksContainer,
                    shouldResetCarouselScroll: s,
                    'data-test-id': $.Xk.track.TRACK_PAGE_SIMILAR_TRACKS,
                    children: t.map((e, t) => (0, h.jsx)(ez.K, { track: e, playContextParams: c(e, t), withDislike: !1, withTrailer: !1 }, e.id)),
                });
            });
            var eG = a(61097),
                eZ = a(13946),
                eX = a(90224),
                eJ = a(74648),
                e0 = a(4638),
                e1 = a(19996),
                e2 = a(23248),
                e4 = a(99409),
                e8 = a(1829),
                e3 = a(42174),
                e6 = a(5407),
                e5 = a(64284),
                e9 = a(9618),
                e7 = a(4795),
                te = a(39079),
                tt = a(49738),
                ta = a(16704),
                ti = a(70322),
                tl = a(25196),
                tr = a.n(tl);
            let ts = (0, C.PA)((e) => {
                var t, a, i;
                let { track: l } = e,
                    { shouldShowBuySubscriptionModal: r, showBuySubscriptionModal: s } = (0, e9.q)(),
                    { from: n, utmLink: o } = (0, eW.f)({ contextId: l.id, contextType: eU.K.Various }),
                    {
                        user: c,
                        settings: { isMobile: d },
                        albumCPA: { isPlusCPAPlayerBarEnabled: u },
                        paywall: { modal: _ },
                    } = (0, N.g)(),
                    m = (0, e0.g)(),
                    p = (0, e6.P)(),
                    v = !c.hasPlus && l.isTrackMusic && ((l.isAvailable && !l.hasModalAccess) || (null == (t = l.mainAlbum) ? void 0 : t.isAvailableOnlyForPlus)),
                    x = (0, e7.N)(),
                    C = u(null == (a = l.mainAlbum) ? void 0 : a.id, null == (i = l.mainAlbum) ? void 0 : i.isNonMusic),
                    g = l.isAvailable && x && !C,
                    { iconSize: b, controlSize: T } = (0, e4.q)(d),
                    [j, k] = (0, A.useState)(!1),
                    { isPlaying: S, togglePlay: I } = (0, te.D)({
                        playContextParams: { contextData: { type: eU.K.Various, meta: { id: l.entityId }, from: n, utmLink: o }, loadContextMeta: !0 },
                        entityId: l.entityId,
                    }),
                    L = (0, f.c)(() => {
                        (I(), S || m());
                    }),
                    E = (0, X.w)({ track: l, callback: L }),
                    M = (0, f.c)(() => {
                        if (!p()) {
                            if (r && !C) return void s();
                            if (g) return void _.open();
                            E();
                        }
                    }),
                    P = (0, e3.K)(l),
                    O = (0, f.c)((e) => {
                        e.stopPropagation();
                    });
                return (0, h.jsxs)('div', {
                    className: tr().root,
                    children: [
                        v &&
                            (0, h.jsx)(
                                e1.F,
                                {
                                    blockId: e5.U.BUY_SUBSCRIPTION_BUTTON,
                                    blockType: y.EntityTypes.Button,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, h.jsx)(e2.B, {
                                        objectId: e5.U.BUY_SUBSCRIPTION_BUTTON,
                                        objectType: y.DomainObjectType.Link,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, h.jsx)(ti.h, { text: (0, h.jsx)(eJ.A, { id: 'payment.high-quality-offer-button-title' }) }),
                                    }),
                                },
                                l.id,
                            ),
                        (0, h.jsxs)('div', {
                            className: tr().controlsContainer,
                            children: [
                                (0, h.jsx)(ta.D, {
                                    className: (0, ew.$)({ [tr().disabledButtonByDisclaimer]: !l.isAvailable && l.hasModalAccess }),
                                    withRipple: l.isAvailable,
                                    buttonVariant: 'default',
                                    radius: 'xxxl',
                                    size: T,
                                    color: v ? 'secondary' : 'primary',
                                    iconSize: b,
                                    isPlaying: S,
                                    onClick: M,
                                    disabled: !l.isAvailable && !l.hasModalAccess,
                                    children: !d && (0, h.jsx)(eJ.A, { id: 'player-actions.listen' }),
                                }),
                                (0, h.jsx)(tt.c, {
                                    isLiked: l.isLiked,
                                    onClick: P,
                                    variant: 'default',
                                    size: T,
                                    iconSize: b,
                                    withRipple: !d,
                                    disabled: !l.isAvailable || !c.isAuthorized,
                                }),
                                l.isAvailable &&
                                    (0, h.jsx)(e8._, {
                                        track: l,
                                        open: j,
                                        onOpenChange: k,
                                        size: T,
                                        icon: (0, h.jsx)(G.I, { variant: 'more', size: b }),
                                        className: (0, ew.$)(tr().menuButton, { [tr().menuButton_active]: j }),
                                        wrapperClassName: tr().menuWrapper,
                                        onClick: O,
                                        withTrailer: !1,
                                        'data-test-id': $.e8.pageHeader.TRACK_HEADER_CONTEXT_MENU_BUTTON,
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var tn = a(91086),
                to = a.n(tn),
                tc = a(43557),
                td = a.n(tc);
            let tu = (e) => {
                    let { isShimmerActive: t } = e;
                    return (0, h.jsxs)('div', {
                        className: td().root,
                        children: [
                            (0, h.jsx)(eh.W, { className: td().entityName, isActive: t }),
                            (0, h.jsx)(eh.W, { className: td().title, isActive: t }),
                            (0, h.jsx)(eI.q, {
                                className: (0, ew.$)(td().artists, td().important),
                                shimmerClassName: td().artist,
                                count: 3,
                                minWidth: 10,
                                maxWidth: 30,
                                isActive: t,
                            }),
                            (0, h.jsxs)('div', {
                                className: td().controls,
                                children: [
                                    (0, h.jsx)(eh.W, { className: td().playButton, isActive: t }),
                                    (0, h.jsx)(eh.W, { className: td().button, isActive: t }),
                                    (0, h.jsx)(eh.W, { className: td().button, isActive: t }),
                                    (0, h.jsx)(eh.W, { className: td().button, isActive: t }),
                                ],
                            }),
                        ],
                    });
                },
                t_ = (0, C.PA)((e) => {
                    let { track: t, isShimmerVisible: a, isShimmerActive: i, isTrackPage: l } = e,
                        { formatMessage: r } = (0, q.A)(),
                        {
                            settings: { isMobile: s },
                        } = (0, N.g)(),
                        n = null == t ? void 0 : t.explicitDisclaimer,
                        o = (0, A.useMemo)(() => {
                            if (n)
                                return (0, h.jsx)(eX.N, {
                                    className: (0, ew.$)(to().explicitMark, to().important),
                                    getDescriptionTexts: t.getDescriptionTexts,
                                    size: 'xxs',
                                    variant: n,
                                });
                        }, [n, null == t ? void 0 : t.getDescriptionTexts]);
                    return a
                        ? (0, h.jsx)(tu, { isShimmerActive: i })
                        : t
                          ? (0, h.jsx)(eG.k, {
                                entityName: r({ id: 'entity-names.track-type' }, { type: (0, em.y)(t.type) }),
                                entityNameIcon: o,
                                controls: (0, h.jsx)(ts, { track: t }),
                                meta: (0, h.jsx)(eZ.i, {
                                    className: (0, ew.$)(to().text, to().important),
                                    linkClassName: to().link,
                                    captionClassName: to().artistCaption,
                                    artists: t.artists,
                                    variant: 'breakWord',
                                    separator: s ? '' : void 0,
                                }),
                                title: t.title,
                                version: t.version,
                                headingVariant: l ? 'h1' : 'div',
                                titleClassName: (0, ew.$)(to().title, to().important),
                                metaClassName: (0, ew.$)(to().meta, to().important),
                                contentClassName: (0, ew.$)(to().content, to().important),
                                withHeadingClamp: !1,
                                entityNameClassName: to().entityName,
                            })
                          : null;
                }),
                tm = (0, C.PA)(() => {
                    var e, t, a, i, l, r, s;
                    let { formatMessage: n } = (0, q.A)(),
                        { notify: o } = (0, eo.l)(),
                        {
                            user: c,
                            track: d,
                            albumCPA: { isPlusCPAPlayerBarEnabled: u },
                        } = (0, N.g)(),
                        _ = u(null == (t = d.meta) || null == (e = t.mainAlbum) ? void 0 : e.id, null == (i = d.meta) || null == (a = i.mainAlbum) ? void 0 : a.isNonMusic),
                        { shouldShowSimilarTracks: m } = ((e, t, a) => {
                            let i = null != e ? e : [],
                                l = i.length > 0 && (0, Z.f)(t) && !a;
                            return { tracks: l ? i.slice(0, 8) : [], shouldShowSimilarTracks: l };
                        })(d.similarTracks, null == (l = d.meta) ? void 0 : l.type, _),
                        p = (0, f.c)(() => {
                            (d.setAnimationState(!0), d.close(), d.reset());
                        });
                    return (
                        (0, X.w)({ track: d.meta, disclaimerRejectHandler: p, trackModal: { isOpened: d.isOpened, onClose: () => d.close() } }),
                        d.isRejected && o((0, h.jsx)(ec.h, { error: n({ id: 'error-messages.error-during-action' }) }), { containerId: en.u.ERROR }),
                        (0, h.jsxs)('div', {
                            'data-test-id': $.Xk.track.TRACK_PAGE,
                            children: [
                                (0, h.jsxs)('header', {
                                    className: Y().header,
                                    children: [
                                        (0, h.jsx)(Q.$, {
                                            radius: 'round',
                                            color: 'secondary',
                                            size: 'xxs',
                                            icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                            className: Y().closeButton,
                                            onClick: p,
                                            'aria-label': n({ id: 'interface-actions.close' }),
                                            'data-test-id': $.Xk.track.TRACK_PAGE_CLOSE_BUTTON,
                                        }),
                                        (0, h.jsx)(t_, { track: d.meta, isShimmerVisible: d.isShimmerVisible, isShimmerActive: d.isLoading, isTrackPage: d.isTrackPage }),
                                    ],
                                }),
                                (0, h.jsxs)('div', {
                                    className: Y().content,
                                    'data-test-id': $.Xk.track.TRACK_PAGE_CONTENT,
                                    children: [
                                        (0, h.jsx)(eA, { onModalClose: p }),
                                        // for PulseSync: BEGIN show the track lyrics section when LRCLIB fallback is enabled
                                        d.meta &&
                                            ((null == (r = d.meta) ? void 0 : r.isLyricsAvailable) || window.nativeSettings?.get('modSettings.lrclib.useText') !== !1) &&
                                            (0, h.jsx)(eF, { track: d.meta }, d.meta.id),
                                        // for PulseSync: END show the track lyrics section when LRCLIB fallback is enabled
                                        m &&
                                            d.similarTracks &&
                                            (0, h.jsx)(eQ, {
                                                tracks: d.similarTracks,
                                                contextId: null == (s = d.meta) ? void 0 : s.entityId,
                                                isShimmerVisible: d.isShimmerVisible,
                                                isShimmerActive: d.isLoading,
                                                autoflowSeeds: d.seeds,
                                                shouldResetCarouselScroll: d.shouldReloadMeta,
                                            }),
                                    ],
                                }),
                                d.meta && (0, h.jsx)(es, { user: c, track: d.meta }),
                            ],
                        })
                    );
                }),
                tp = (0, C.PA)(() => {
                    var e;
                    let { contentRef: t } = (0, j.g)(),
                        {
                            album: a,
                            track: i,
                            settings: { isMobile: l },
                            experiments: r,
                        } = (0, N.g)(),
                        s = r.checkExperiment(k.z.WebNextTrackModalCloseOnNavigate, 'on');
                    (i.trackId && i.albumId && i.isOpened && i.getData(),
                        (0, A.useEffect)(
                            () => () => {
                                i.reset();
                            },
                            [i],
                        ),
                        (0, A.useEffect)(() => {
                            i.isOpened && i.setAnimationState(!1);
                        }, [i]),
                        ((e, t, a) => {
                            var i, l;
                            let r = null != (i = null == e ? void 0 : e.title) ? i : '',
                                s = null != (l = null == t ? void 0 : t.title) ? l : '',
                                n = null == t ? void 0 : t.isLegalRejected,
                                o = (0, A.useCallback)(
                                    (i) => {
                                        if (!a || !e || !t || n) return;
                                        let l = { ...(0, L.f)(e), title: r };
                                        return K(
                                            {
                                                ...((e) =>
                                                    e
                                                        ? { id: e.id, artists: e.artists.map(I.N), durationMs: e.durationMs, title: e.title, type: e.type }
                                                        : { id: 0, artists: [], durationMs: 0, title: '', type: S.S.TRACK })(t),
                                                title: s,
                                            },
                                            l,
                                            i,
                                        );
                                    },
                                    [e, r, t, s, n, a],
                                );
                            (0, E.C)(o);
                        })(a.meta, i.meta, i.isOpened));
                    let n = (0, f.c)((e) => {
                        var t;
                        null == (t = i.onOpenChange) || t.call(i, e);
                    });
                    return l || t
                        ? (0, h.jsx)(g.a, {
                              shouldTrackIncomingDeeplink: !1,
                              pageId: y.AppScreen.TrackScreen,
                              pagePlacement: y.PagePlacements.Right,
                              pageStyle: y.PageStyles.Sheet,
                              mainObjectType: y.DomainObjectType.Track,
                              mainObjectId: null == (e = i.meta) ? void 0 : e.id,
                              children: (0, h.jsx)(T.a, {
                                  size: 'fitContent',
                                  placement: l ? 'default' : 'right',
                                  open: i.isOpened,
                                  onOpenChange: n,
                                  className: Y().root,
                                  contentClassName: Y().modalContent,
                                  portalNode: l ? null : t,
                                  showHeader: !1,
                                  withOverlay: s || l,
                                  closeOnOutsidePress: s,
                                  withAnimation: s || i.withAnimation,
                                  isMobile: l,
                                  lockScroll: l,
                                  children: (0, h.jsx)(tm, {}),
                              }),
                          })
                        : null;
                });
            var tv = a(38053),
                tx = a(26756),
                th = a(81223),
                tC = a.n(th);
            let ty = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        { notify: t } = (0, eo.l)(),
                        { contentRef: a } = (0, j.g)(),
                        {
                            currentClipInfo: i,
                            settings: { isMobile: l, isWindowsApplication: r },
                            fullscreenVideoPlayer: s,
                        } = (0, N.g)(),
                        { modal: n, clip: o } = i;
                    (!o && i.isClipIdle && i.getClip(), !i.credits && i.isCreditsIdle && i.getCreditsInfo());
                    let c = null == o ? void 0 : o.title,
                        d = null == o ? void 0 : o.explicitDisclaimer,
                        u = (0, A.useMemo)(
                            () =>
                                i.isClipLoading || i.isClipRejected
                                    ? (0, h.jsx)(eI.q, { className: tC().titleShimmer, count: 1 })
                                    : o
                                      ? (0, h.jsxs)('span', {
                                            children: [
                                                c,
                                                d &&
                                                    (0, h.jsx)(eX.N, {
                                                        getDescriptionTexts: o.getDescriptionTexts,
                                                        className: (0, ew.$)(tC().explicitMark, tC().important),
                                                        size: 'xxs',
                                                        variant: d,
                                                    }),
                                            ],
                                        })
                                      : void 0,
                            [o, c, d, i.isClipLoading, i.isClipRejected],
                        );
                    (0, A.useEffect)(
                        () => () => {
                            (n.close(), i.reset());
                        },
                        [i, n],
                    );
                    let _ = (0, A.useCallback)(() => {
                            (n.close(), i.reset());
                        }, [i, n]),
                        m = (0, A.useCallback)(
                            (e) => {
                                var t;
                                (e || i.reset(), null == (t = n.onOpenChange) || t.call(n, e));
                            },
                            [i, n],
                        );
                    i.isRejected &&
                        (_(),
                        t((0, h.jsx)(ec.h, { error: e({ id: 'error-messages.error-during-action' }) }), {
                            containerId: s.modal.isOpened ? en.u.FULLSCREEN_ERROR : en.u.ERROR,
                        }));
                    let p = (0, A.useMemo)(() => {
                        var e;
                        return i.isCreditsLoading || i.isCreditsRejected
                            ? (0, h.jsx)(eI.q, {})
                            : (null == (e = i.credits) ? void 0 : e.length)
                              ? i.credits.map((e) => {
                                    let t = (0, h.jsx)(tx.D, { children: e.value });
                                    return (0, h.jsx)(tv.O, { infoDescription: t, title: e.title }, e.title);
                                })
                              : null;
                    }, [i.credits, i.isCreditsLoading, i.isCreditsRejected]);
                    return (0, h.jsx)(T.a, {
                        'data-test-id': $.Kq.clip.CLIP_ABOUT_MODAL,
                        placement: l ? 'default' : 'right',
                        open: n.isOpened,
                        onClose: _,
                        contentClassName: tC().modalContent,
                        title: u,
                        headerClassName: tC().header,
                        className: (0, ew.$)(tC().root, { [tC().root_withFullscreen]: s.modal.isOpened, [tC().root_withWindows]: r }),
                        onOpenChange: m,
                        labelClose: e({ id: 'interface-actions.close' }),
                        portalNode: l || s.modal.isOpened ? null : a,
                        children: (0, h.jsx)('div', { className: tC().content, children: p }),
                    });
                }),
                tg = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, h.jsx)(ty, {});
                });
            var tA = a(64310),
                tb = a(79070);
            let tf = (0, C.PA)(() => {
                let { formatMessage: e } = (0, q.A)(),
                    { currentTrackInfo: t } = (0, N.g)(),
                    { fullTrack: a } = t,
                    i = (0, tb.L)(() => {
                        var t, i, l;
                        if (!(null == a || null == (t = a.mainAlbum) ? void 0 : t.title)) return;
                        let r = (0, h.jsx)(tx.D, {
                            href: null == a || null == (i = a.mainAlbum) ? void 0 : i.url,
                            children: null == a || null == (l = a.mainAlbum) ? void 0 : l.title,
                        });
                        return (0, h.jsx)(tv.O, { title: e({ id: 'entity-names.audiobook' }), infoDescription: r });
                    }),
                    l = (0, tb.L)(() => {
                        if (!(null == a ? void 0 : a.shortDescription)) return;
                        let e = (0, h.jsx)(tx.D, { children: null == a ? void 0 : a.shortDescription });
                        return (0, h.jsx)(tv.O, { infoDescription: e });
                    });
                return (0, h.jsxs)(h.Fragment, { children: [l, i] });
            });
            var tT = a(86696),
                tj = a.n(tT);
            let tN = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        { currentTrackInfo: t } = (0, N.g)(),
                        a = t.fullTrack,
                        i = (0, A.useMemo)(
                            () =>
                                t.fullDescription
                                    ? (0, h.jsx)('span', { className: tj().text, dangerouslySetInnerHTML: { __html: (0, ei.ky)(t.fullDescription) } })
                                    : null == a
                                      ? void 0
                                      : a.shortDescription,
                            [null == a ? void 0 : a.shortDescription, t.fullDescription],
                        ),
                        l = (0, tb.L)(() => {
                            if (!i) return;
                            let e = (0, h.jsx)(tx.D, { children: i });
                            return (0, h.jsx)(tv.O, { infoDescription: e });
                        }),
                        r = (0, tb.L)(() => {
                            var t, i, l;
                            if (!(null == a || null == (t = a.mainAlbum) ? void 0 : t.title)) return;
                            let r = (0, h.jsx)(tx.D, {
                                href: null == a || null == (i = a.mainAlbum) ? void 0 : i.url,
                                children: null == a || null == (l = a.mainAlbum) ? void 0 : l.title,
                            });
                            return (0, h.jsx)(tv.O, { title: e({ id: 'entity-names.podcast' }), infoDescription: r });
                        });
                    return (0, h.jsxs)(h.Fragment, { children: [l, r] });
                }),
                tk = (0, C.PA)(() => {
                    var e, t, a, i, l;
                    let { formatMessage: r } = (0, q.A)(),
                        { notify: s } = (0, eo.l)(),
                        { contentRef: n } = (0, j.g)(),
                        {
                            currentTrackInfo: o,
                            settings: { isMobile: c, isWindowsApplication: d, isLinuxApplication: u },
                            fullscreenPlayer: _,
                            experiments: m,
                        } = (0, N.g)(),
                        { modal: p } = o,
                        v = o.isUGC,
                        x = m.checkExperiment(k.z.WebEditorsFeatures, 'on');
                    (v && o.isTrackIdle && o.getTrackMeta(),
                        o.fullTrack || !o.isTrackIdle || v || o.getFullTrack(),
                        !o.credits && o.isCreditsIdle && o.getCreditsInfo(),
                        ((null == (e = o.fullTrack) ? void 0 : e.isTrackPodcast) || (null == (a = o.fullTrack) || null == (t = a.mainAlbum) ? void 0 : t.isPodcast)) &&
                            o.getFullDescription(),
                        (0, A.useEffect)(
                            () => () => {
                                (p.close(), o.reset());
                            },
                            [o, p],
                        ));
                    let C = (0, A.useCallback)(() => {
                            (p.close(), o.reset());
                        }, [o, p]),
                        y = (0, A.useCallback)(
                            (e) => {
                                var t;
                                (e || o.reset(), null == (t = p.onOpenChange) || t.call(p, e));
                            },
                            [o, p],
                        );
                    o.isRejected &&
                        (C(),
                        s((0, h.jsx)(ec.h, { error: r({ id: 'error-messages.error-during-action' }) }), {
                            containerId: _.isOpened ? en.u.FULLSCREEN_ERROR : en.u.ERROR,
                        }));
                    let g = o.fullTrack,
                        b = null == g ? void 0 : g.explicitDisclaimer,
                        f = (0, A.useMemo)(() => {
                            var e;
                            if (g)
                                return (0, h.jsxs)('span', {
                                    children: [
                                        g.title,
                                        g.version && (0, h.jsx)('span', { className: tj().version, children: g.version }),
                                        b &&
                                            (0, h.jsx)(eX.N, {
                                                className: (0, ew.$)(tj().explicitMark, tj().important, { [tj().explicit]: !g.isTrackNonMusic }),
                                                getDescriptionTexts: null == (e = o.fullTrack) ? void 0 : e.getDescriptionTexts,
                                                size: 'xxs',
                                                variant: b,
                                            }),
                                    ],
                                });
                        }, [g, b, null == (i = o.fullTrack) ? void 0 : i.getDescriptionTexts]),
                        I = (0, A.useMemo)(() => {
                            var e;
                            return (null == g ? void 0 : g.type) === S.S.AUDIOBOOK
                                ? (0, h.jsx)(tf, {})
                                : (null == g ? void 0 : g.isTrackPodcast) || (null == g || null == (e = g.mainAlbum) ? void 0 : e.isPodcast)
                                  ? (0, h.jsx)(tN, {})
                                  : void 0;
                        }, [g]),
                        L = (0, A.useMemo)(() => {
                            var e;
                            return (null == (e = o.credits) ? void 0 : e.length)
                                ? o.credits.map((e) => {
                                      let { title: t, value: a } = e,
                                          i = (0, h.jsx)(tx.D, { children: a });
                                      return (0, h.jsx)(tv.O, { title: t, infoDescription: i }, t);
                                  })
                                : null;
                        }, [o.credits]),
                        E = (0, A.useMemo)(() => {
                            var e;
                            if ((null == (e = o.fullTrack) ? void 0 : e.major) && x) {
                                let e = o.fullTrack.major.name;
                                if (e) {
                                    let t = (0, h.jsx)(tx.D, { children: e });
                                    return (0, h.jsx)(tv.O, { title: 'Major', infoDescription: t }, e);
                                }
                            }
                            return null;
                        }, [null == (l = o.fullTrack) ? void 0 : l.major, x]);
                    return (0, h.jsx)(T.a, {
                        placement: c ? 'default' : 'right',
                        open: p.isOpened,
                        onClose: C,
                        contentClassName: tj().modalContent,
                        title: f,
                        headerClassName: tj().header,
                        className: (0, ew.$)(tj().root, { [tj().root_withFullscreen]: _.isOpened, [tj().root_withCustomControls]: d || u }),
                        overlayClassName: tj().overlay,
                        onOpenChange: y,
                        labelClose: r({ id: 'interface-actions.close' }),
                        portalNode: c || _.isOpened ? null : n,
                        'data-test-id': $.Xk.track.TRACK_ABOUT_MODAL,
                        closeButtonDataTestId: $.Xk.track.TRACK_ABOUT_MODAL_CLOSE_BUTTON,
                        children: (0, h.jsxs)('div', {
                            className: tj().content,
                            children: [
                                (o.isTrackLoading || o.isTrackRejected) && (0, h.jsx)(tA.n, { textClassName: tj().textShimmer }),
                                I,
                                (o.isCreditsLoading || o.isCreditsRejected) && (0, h.jsx)(tA.n, { textClassName: tj().textShimmer }),
                                L,
                                E,
                            ],
                        }),
                    });
                }),
                tS = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, h.jsx)(tk, {});
                });
            var tI = a(51611),
                tL = a(8655),
                tE = a(69704),
                tM = a(60906),
                tP = a.n(tM);
            let tO = (0, C.PA)(() => {
                let e = (0, A.useRef)(null),
                    t = (0, A.useRef)(null),
                    { formatMessage: a } = (0, q.A)(),
                    { language: i } = (0, tI.h)(),
                    { contentRef: l } = (0, j.g)(),
                    { theme: r } = (0, tE.W)(),
                    s = (0, ee.N)().get(J.V4),
                    n = (0, et._)(s.feedbackForm.host),
                    {
                        trackComplaint: o,
                        settings: { isMobile: c },
                        fullscreenPlayer: d,
                        slam: u,
                    } = (0, N.g)(),
                    { modal: _, trackId: m } = o,
                    p = (0, A.useCallback)(() => {
                        null !== t.current && (window.clearTimeout(t.current), (t.current = null));
                    }, []),
                    v = (0, A.useCallback)(() => {
                        (p(),
                            (t.current = window.setTimeout(() => {
                                (_.isOpened || o.reset(), (t.current = null));
                            }, 300)));
                    }, [p, _, o]),
                    x = (0, A.useCallback)(() => {
                        (_.close(), v());
                    }, [_, v]),
                    C = (0, A.useCallback)(
                        (e) => {
                            (e ? p() : v(), _.onOpenChange(e));
                        },
                        [p, _, v],
                    );
                ((0, A.useEffect)(() => {
                    u.isOfflineModeEnabled && _.isOpened && x();
                }, [x, _.isOpened, u.isOfflineModeEnabled]),
                    (0, A.useEffect)(
                        () => () => {
                            (p(), _.close(), o.reset());
                        },
                        [p, _, o],
                    ),
                    (0, A.useEffect)(() => {
                        if (!_.isOpened) return;
                        let t = new URL(n).origin,
                            a = (a) => {
                                var i, l;
                                ((e) => {
                                    let { data: t, origin: a, source: i, expectedOrigin: l, expectedSource: r } = e;
                                    if (a !== l || null === r || i !== r || 'string' != typeof t) return !1;
                                    let s = (0, ei.UL)(t);
                                    return 'object' == typeof s && null !== s && 'COMPLAINT_RESULT' === s.postMessageType && 'close' === s.action;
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
                    }, [n, x, _.isOpened]));
                let y = (0, A.useMemo)(
                    () =>
                        m
                            ? ((e) => {
                                  let { contentId: t, host: a, lang: i, theme: l } = e,
                                      r = new URL('/complaint', a);
                                  return (r.searchParams.set('contentId', t), r.searchParams.set('theme', l), r.searchParams.set('lang', i), r.toString());
                              })({ contentId: m, host: n, lang: i, theme: r === tL.S.Light ? 'white' : 'black' })
                            : null,
                    [n, i, r, m],
                );
                return (0, h.jsx)(T.a, {
                    className: (0, ew.$)(tP().root, { [tP().root_mobile]: c }),
                    contentClassName: tP().content,
                    open: _.isOpened,
                    size: c ? 'fullscreen' : 'fitContent',
                    placement: 'center',
                    showHeader: !1,
                    isMobile: c,
                    onClose: x,
                    onOpenChange: C,
                    portalNode: c || d.isOpened ? null : l,
                    restoreFocus: !1,
                    transitionDuration: 300,
                    children: y && (0, h.jsx)('iframe', { ref: e, className: tP().iframe, src: y, title: a({ id: 'interface-actions.report-problem' }) }),
                });
            });
            var tw = a(71880),
                tR = a.n(tw);
            let tD = (0, C.PA)(() => {
                var e;
                let { formatMessage: t } = (0, q.A)(),
                    { notify: a } = (0, eo.l)(),
                    { contentRef: i } = (0, j.g)(),
                    {
                        trackLyrics: l,
                        settings: { isMobile: r },
                        fullscreenPlayer: s,
                    } = (0, N.g)(),
                    { modal: n, track: o } = l,
                    c = null == o ? void 0 : o.explicitDisclaimer;
                ((0, A.useEffect)(() => {
                    // for PulseSync: BEGIN load modal lyrics when LRCLIB fallback is enabled
                    o && (o.isLyricsAvailable || window.nativeSettings?.get('modSettings.lrclib.useText') !== !1) && l.modal.isOpened && l.getLyrics(o.id);
                    // for PulseSync: END load modal lyrics when LRCLIB fallback is enabled
                }, [o, l, l.modal.isOpened]),
                    (0, A.useEffect)(() => {
                        n.isOpened && o && l.isResolved && l.sendViews({ trackId: o.id, albumId: o.albumId });
                    }, [o, l, l.isResolved, n.isOpened]));
                let d = (0, A.useCallback)(
                    (e) => {
                        var t;
                        null == (t = n.onOpenChange) || t.call(n, e);
                    },
                    [n],
                );
                l.isRejected && l.modal.isOpened && a((0, h.jsx)(ec.h, { error: t({ id: 'error-messages.error-during-action' }) }), { containerId: en.u.ERROR });
                let u = (0, A.useMemo)(() => {
                    if (o)
                        return (0, h.jsxs)('span', {
                            'data-test-id': $.e8.content.TRACK_LYRICS_TITLE,
                            children: [
                                o.title,
                                o.version && (0, h.jsx)('span', { className: tR().version, children: o.version }),
                                c &&
                                    (0, h.jsx)(eX.N, {
                                        className: (0, ew.$)(tR().explicitMark, tR().important),
                                        getDescriptionTexts: o.getDescriptionTexts,
                                        size: 'xxs',
                                        variant: c,
                                    }),
                            ],
                        });
                }, [o, null == o ? void 0 : o.title, null == o ? void 0 : o.version, c]);
                return (0, h.jsx)(T.a, {
                    size: 'fitContent',
                    placement: r ? 'default' : 'right',
                    open: n.isOpened,
                    onOpenChange: d,
                    onClose: n.close,
                    className: tR().root,
                    contentClassName: tR().modalContent,
                    portalNode: r || s.isOpened ? null : i,
                    title: u,
                    headerClassName: tR().header,
                    overlayClassName: tR().overlay,
                    labelClose: t({ id: 'interface-actions.close' }),
                    restoreFocus: !0,
                    'data-test-id': $.e8.content.TRACK_LYRICS_MODAL,
                    closeButtonDataTestId: $.e8.content.TRACK_LYRICS_CLOSE_BUTTON,
                    lockScroll: r,
                    children: (0, h.jsx)('div', {
                        className: tR().content,
                        'data-test-id': $.e8.content.TRACK_LYRICS_TEXT,
                        children: (0, h.jsx)(eM, {
                            lyrics: l.lyrics,
                            authors: l.writersNames,
                            source: null == (e = l.major) ? void 0 : e.prettyName,
                            isShimmerVisible: l.isShimmerVisible,
                            isShimmerActive: l.isLoading,
                        }),
                    }),
                });
            });
            var tB = a(50408),
                tF = a(90688),
                tU = a(73170),
                tV = a(44450),
                tz = a(26e3),
                tW = a(40210),
                tK = a(86462),
                tH = a(51190),
                tY = a.n(tH),
                tq = a(53643),
                t$ = a(26404),
                tQ = a.n(t$);
            let tG = () => {
                    let e = (0, tq.j)();
                    return (0, h.jsx)('div', {
                        className: tQ().root,
                        'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_LOGO,
                        children: (0, h.jsx)(G.I, { variant: 'yandexPlus'.concat(e), className: (0, ew.$)(tQ().icon, tQ()['icon_'.concat(e.toLocaleLowerCase())]) }),
                    });
                },
                tZ = (0, C.PA)((e) => {
                    let { hasError: t, children: a, ...i } = e,
                        {
                            settings: { isMobile: l },
                        } = (0, N.g)(),
                        { formatMessage: r } = (0, q.A)();
                    return (0, h.jsxs)(T.a, {
                        size: 'fitContent',
                        placement: l ? 'default' : 'center',
                        labelClose: r({ id: 'interface-actions.close' }),
                        className: (0, ew.$)(tY().root, { [tY().root_mobile]: l, [tY().root_error]: t }),
                        headerClassName: tY().header,
                        contentClassName: tY().content,
                        ...i,
                        closeButtonDataTestId: $.e8.crackdownModal.CRACKDOWN_MODAL_CLOSE_BUTTON,
                        children: [!l && (0, h.jsx)(tG, {}), (0, h.jsx)('div', { className: tY().contentWrapper, children: a })],
                    });
                });
            var tX = a(21416),
                tJ = a(52048),
                t0 = a.n(tJ);
            let t1 = (e) => {
                    let { children: t, forwardRef: a, text: i, isMobile: l, showSpinner: r, size: s = 'm', className: n, ...o } = e;
                    return (0, h.jsx)(Q.$, {
                        className: (0, ew.$)(t0().button, { [t0().button_mobile]: l }, n),
                        isBlock: !0,
                        radius: 'xxxl',
                        size: s,
                        ref: a,
                        spinner: r ? (0, h.jsx)(tX.y, {}) : null,
                        ...o,
                        children: null != t ? t : (0, h.jsx)(ed.HL, { className: t0().text, variant: 'div', size: 'm', children: i }),
                    });
                },
                t2 = (0, A.forwardRef)((e, t) => (0, h.jsx)(t1, { forwardRef: t, ...e })),
                t4 = (e) => {
                    let { isMobile: t, isActive: a, className: i } = e;
                    return (0, h.jsx)(eh.W, { className: (0, ew.$)(t0().shimmer, { [t0().shimmer_mobile]: t }, i), isActive: a, radius: 'xxxl' });
                };
            var t8 = a(58390),
                t3 = a(73441),
                t6 = a.n(t3);
            let t5 = (0, C.PA)(() => {
                    let {
                            modals: { crackdownModal: e },
                        } = (0, N.g)(),
                        t = (0, t8.useRouter)(),
                        a = (0, ee.N)().get(J.QG),
                        i = (0, f.c)(() => {
                            (e.close(), a.authorizationUrl && t.push(a.authorizationUrl));
                        });
                    return (0, h.jsx)(Q.$, {
                        className: (0, ew.$)(t6().button, t6().important),
                        variant: 'default',
                        color: 'secondary',
                        isBlock: !0,
                        radius: 'xxxl',
                        size: 'xs',
                        onClick: i,
                        'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_ALREADY_IN_PLUS_BUTTON,
                        children: (0, h.jsx)(ed.HL, {
                            className: t6().buttonMainText,
                            variant: 'span',
                            children: (0, h.jsx)(eJ.A, { id: 'buy-subscription.already-in-plus', values: { nbsp: '\xa0' } }),
                        }),
                    });
                }),
                t9 = 'crackdown-buy-subscription-button',
                t7 = (0, C.PA)((e) => {
                    let { withAlreadyInPlusButton: t } = e,
                        {
                            user: a,
                            modals: { crackdownModal: i },
                        } = (0, N.g)(),
                        [l, r] = (0, tB.d)(),
                        [s, n] = (0, A.useState)(i.isOpened),
                        {
                            mainText: o,
                            mainTextA11y: c,
                            additionText: d,
                            isShimmerVisible: u,
                            isShimmerActive: _,
                            openPaymentWidgetModal: m,
                            saveOfferAndAuthorize: p,
                        } = (0, tK.D)({ storeName: 'music', isEnabled: s, offerElement: { element: l, intersectionPropertyId: t9 } }),
                        v = (0, f.c)(() => {
                            if ((i.close(), !a.isAuthorized)) return void p();
                            m();
                        }),
                        x = (0, tb.L)(() =>
                            u
                                ? (0, h.jsx)(t4, { className: (0, ew.$)(t6().button, t6().important), isActive: _ })
                                : (0, h.jsxs)(t2, {
                                      className: (0, ew.$)(t6().button, t6().important),
                                      color: 'plus',
                                      size: 'xs',
                                      ref: r,
                                      'data-intersection-property-id': t9,
                                      onClick: v,
                                      'aria-label': c,
                                      'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_SUBSCRIPTION_BUTTON,
                                      children: [
                                          (0, h.jsx)(ed.HL, { variant: 'div', className: t6().buttonMainText, children: o }),
                                          d && (0, h.jsx)(ed.HL, { variant: 'div', size: 'm', weight: 'normal', children: d }),
                                      ],
                                  }),
                        );
                    return (
                        (0, A.useEffect)(() => {
                            setTimeout(() => {
                                n(!0);
                            }, 2500);
                        }, []),
                        (0, h.jsxs)(tZ, {
                            open: i.isOpened,
                            onClose: i.close,
                            'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL,
                            children: [
                                (0, h.jsx)('div', {
                                    className: tY().growContainer,
                                    'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_PICTURE,
                                    children: (0, h.jsx)(tF._V, {
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.672491383c0f014022130e5b/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.6724913d3c0f014022130e5e/orig 2x',
                                    }),
                                }),
                                (0, h.jsxs)('div', {
                                    className: tY().text,
                                    'aria-hidden': !0,
                                    children: [
                                        (0, h.jsx)(ed.DZ, {
                                            variant: 'h1',
                                            size: 'xl',
                                            className: tY().title,
                                            'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_TITLE_TEXT,
                                            children: (0, h.jsx)(eJ.A, { id: 'crackdown.title', values: { br: (0, h.jsx)('br', {}), nbsp: '\xa0' } }),
                                        }),
                                        (0, h.jsx)(ed.HL, {
                                            variant: 'span',
                                            size: 'm',
                                            className: tY().description,
                                            'data-test-id': $.e8.crackdownModal.CRACKDOWN_MODAL_DESCRIPTION_TEXT,
                                            children: (0, h.jsx)(eJ.A, { id: 'crackdown.description', values: { br: (0, h.jsx)('br', {}), nbsp: '\xa0' } }),
                                        }),
                                    ],
                                }),
                                (0, h.jsxs)(tU.q, {
                                    children: [
                                        (0, h.jsx)(ed.DZ, { variant: 'h1', children: (0, h.jsx)(eJ.A, { id: 'crackdown.title', values: { br: ' ', nbsp: '\xa0' } }) }),
                                        (0, h.jsx)(ed.HL, {
                                            variant: 'div',
                                            children: (0, h.jsx)(eJ.A, { id: 'crackdown.description', values: { br: ' ', nbsp: '\xa0' } }),
                                        }),
                                    ],
                                }),
                                (0, h.jsxs)('div', { className: tY().buttons, children: [x, t && (0, h.jsx)(t5, {})] }),
                            ],
                        })
                    );
                });
            t7.displayName = 'CrackdownModalComponent';
            let ae = (e) => (0, h.jsx)(tV.r, { page: tz.l.CRACKDOWN_SCREEN, places: [tW.R.TOP_BUTTON], children: (0, h.jsx)(t7, { ...e }) });
            var at = a(79272),
                aa = a(78940),
                ai = a(6900),
                al = a(49556),
                ar = a.n(al);
            let as = (0, C.PA)(() => {
                let { downloadMobileApp: e, user: t, settings: a } = (0, N.g)(),
                    { formatMessage: i } = (0, q.A)(),
                    l = (0, at.q)({ browserInfo: a.browserInfo, login: t.account.data.login }),
                    r = (0, aa.Z)(l());
                return (0, h.jsxs)('div', {
                    className: (0, ew.$)(ar().root, (0, ai.J)(tL.S.Dark)),
                    children: [
                        (0, h.jsx)(Q.$, {
                            className: ar().closeButton,
                            radius: 'round',
                            size: 'xxs',
                            icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                            'aria-label': i({ id: 'interface-actions.close' }),
                            onClick: e.modal.close,
                        }),
                        (0, h.jsxs)('div', {
                            className: ar().text,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    variant: 'h1',
                                    size: 'xl',
                                    weight: 'bold',
                                    children: (0, h.jsx)(eJ.A, { id: 'download-mobile-app.title', values: { nbsp: '\xa0' } }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    className: ar().subtitle,
                                    variant: 'p',
                                    size: 'l',
                                    weight: 'bold',
                                    children: (0, h.jsx)(eJ.A, { id: 'download-mobile-app.subtitle', values: { nbsp: '\xa0' } }),
                                }),
                            ],
                        }),
                        (0, h.jsxs)('div', {
                            className: ar().buttons,
                            children: [
                                (0, h.jsx)(Q.$, {
                                    role: 'link',
                                    className: ar().button,
                                    color: 'primary',
                                    size: 'm',
                                    radius: 'xxxl',
                                    onClick: r,
                                    children: (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, h.jsx)(eJ.A, { id: 'download-mobile-app.listen-in-app' }),
                                    }),
                                }),
                                (0, h.jsx)(Q.$, {
                                    className: (0, ew.$)(ar().button, ar().stayButton),
                                    variant: 'text',
                                    size: 'm',
                                    color: 'secondary',
                                    radius: 'xxxl',
                                    onClick: e.modal.close,
                                    children: (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        weight: 'medium',
                                        children: (0, h.jsx)(eJ.A, { id: 'download-mobile-app.stay' }),
                                    }),
                                }),
                            ],
                        }),
                    ],
                });
            });
            var an = a(6930),
                ao = a.n(an);
            let ac = (0, C.PA)(() => {
                let { downloadMobileApp: e } = (0, N.g)();
                return (0, h.jsx)(T.a, {
                    className: ao().root,
                    contentClassName: ao().content,
                    open: e.modal.isOpened,
                    size: 'fullscreen',
                    placement: 'center',
                    showHeader: !1,
                    closeOnOutsidePress: !1,
                    overlayColor: 'full',
                    onOpenChange: e.modal.onOpenChange,
                    onClose: e.modal.close,
                    children: (0, h.jsx)(as, {}),
                });
            });
            var ad = a(64184);
            let au = () => {
                let {
                    familyInvite: { modal: e, isSuccess: t, reset: a },
                } = (0, N.g)();
                return (0, A.useCallback)(() => {
                    if ((e.close(), t)) return void window.location.reload();
                    a();
                }, [e, t, a]);
            };
            var a_ = a(11028),
                am = a(49333),
                ap = a.n(am);
            let av = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = au();
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsxs)('div', {
                                className: tY().text,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tY().title,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.invitation-error-title' }),
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tY().description,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.invitation-error-description' }),
                                    }),
                                ],
                            }),
                            (0, h.jsx)('div', {
                                className: tY().buttons,
                                children: (0, h.jsx)(t2, {
                                    color: 'primary',
                                    isMobile: t,
                                    text: e({ id: 'interface-actions.confirm' }),
                                    onClick: a,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_INVITATION_ERROR_BUTTON_CONFIRM,
                                }),
                            }),
                        ],
                    });
                }),
                ax = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            settings: { isMobile: t },
                            paywall: { modal: a },
                        } = (0, N.g)(),
                        i = au(),
                        l = (0, A.useCallback)(() => {
                            (i(), a.open());
                        }, [i, a]);
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsxs)('div', {
                                className: tY().text,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tY().title,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.subscription-error-title' }),
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tY().description,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.subscription-error-description' }),
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('div', {
                                className: tY().buttons,
                                children: [
                                    (0, h.jsx)(t2, {
                                        color: 'primary',
                                        isMobile: t,
                                        text: e({ id: 'family.about1' }),
                                        onClick: l,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_SUBSCRIPTION_ERROR_BUTTON_ABOUT,
                                    }),
                                    (0, h.jsx)(t2, {
                                        color: 'secondary',
                                        isMobile: t,
                                        text: (0, h.jsx)(eJ.A, { id: 'family.later' }),
                                        onClick: i,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_SUBSCRIPTION_ERROR_BUTTON_LATER,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                ah = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            familyInvite: { retry: t },
                        } = (0, N.g)();
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsxs)('div', {
                                className: tY().text,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tY().title,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_TITLE,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.unknown-error-title' }),
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tY().description,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_DESCRIPTION,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.unknown-error-description' }),
                                    }),
                                ],
                            }),
                            (0, h.jsx)('div', {
                                className: tY().buttons,
                                children: (0, h.jsx)(t2, {
                                    color: 'primary',
                                    text: e({ id: 'family.retry' }),
                                    onClick: t,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_ERROR_UNKNOWN_ERROR_BUTTON_RETRY,
                                }),
                            }),
                        ],
                    });
                }),
                aC = { [a_.C.INVITATION_IS_INVALID]: (0, h.jsx)(av, {}), [a_.C.SUBSCRIPTION_IS_NOT_AVAILABLE]: (0, h.jsx)(ax, {}), [a_.C.UNKNOWN]: (0, h.jsx)(ah, {}) },
                ay = (0, C.PA)(() => {
                    let {
                            familyInvite: { error: e },
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = t || e === a_.C.SUBSCRIPTION_IS_NOT_AVAILABLE;
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)('div', {
                                className: (0, ew.$)(tY().growContainer, tY().growContainer_withoutPaddings),
                                children: (0, h.jsx)(tF._V, {
                                    className: (0, ew.$)(ap().image, { [ap().image_small]: a }),
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.6724b88e3c0f01402213116b/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6724b88c3c0f01402213116a/orig 2x',
                                    fit: 'contain',
                                    'aria-hidden': !0,
                                }),
                            }),
                            aC[null != e ? e : a_.C.UNKNOWN],
                        ],
                    });
                });
            var ag = a(91292),
                aA = a(47436),
                ab = a(35765),
                af = a.n(ab);
            let aT = (e) => {
                    let { avatarSrc: t, name: a, isMobile: i } = e;
                    return (0, h.jsxs)('div', {
                        className: (0, ew.$)(af().root, { [af().root_mobile]: i }),
                        children: [
                            (0, h.jsx)(aA.n, {
                                className: (0, ew.$)(af().icon, af().important),
                                avatarSrc: t,
                                hasPlus: !0,
                                'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_INVITER_AVATAR,
                            }),
                            (0, h.jsx)(ed.HL, {
                                className: af().name,
                                variant: 'div',
                                size: 'm',
                                'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_INVITER_NAME,
                                children: a,
                            }),
                        ],
                    });
                },
                aj = (e) => {
                    let { isActive: t, isMobile: a } = e;
                    return (0, h.jsxs)('div', {
                        className: (0, ew.$)(af().root, { [af().root_mobile]: a }),
                        children: [
                            (0, h.jsx)(eh.W, { className: af().iconShimmer, isActive: t, radius: 'round' }),
                            (0, h.jsx)(eh.W, { className: af().nameShimmer, isActive: t, radius: 'xs' }),
                        ],
                    });
                };
            var aN = a(96353),
                ak = a.n(aN);
            let aS = (0, C.PA)(() => {
                let {
                        user: e,
                        location: t,
                        settings: { isMobile: a },
                        familyInvite: {
                            isInfoShimmerVisible: i,
                            isInfoShimmerActive: l,
                            isAcceptanceActive: r,
                            info: { data: s },
                            acceptInvite: n,
                        },
                    } = (0, N.g)(),
                    { name: o = '', avatarUrl: c = '' } = s || {},
                    d = (0, ee.N)(),
                    u = (0, t8.useRouter)(),
                    _ = d.get(J.QG),
                    m = au(),
                    p = (0, A.useCallback)(() => {
                        if (!e.isAuthorized) {
                            _.authorizationUrl && u.push(_.authorizationUrl);
                            return;
                        }
                        n();
                    }, [_.authorizationUrl, u, e.isAuthorized, n]),
                    v = (0, A.useMemo)(() => (i ? (0, h.jsx)(aj, { isActive: l, isMobile: a }) : (0, h.jsx)(aT, { avatarSrc: c, name: o, isMobile: a })), [i, l, a, c, o]),
                    x = (0, A.useMemo)(
                        () =>
                            i
                                ? (0, h.jsx)(t4, { isActive: l, isMobile: a })
                                : (0, h.jsx)(t2, {
                                      color: 'plus',
                                      isMobile: a,
                                      text: (0, h.jsx)(eJ.A, { id: 'family.accept' }),
                                      onClick: p,
                                      showSpinner: r,
                                      'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_BUTTON_ACCEPT,
                                  }),
                        [i, l, r, a, p],
                    );
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)('div', { className: (0, ew.$)(tY().growContainer, ak().growContainer, ak().important), children: v }),
                        (0, h.jsxs)('div', {
                            className: tY().text,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    variant: 'h1',
                                    size: 'xl',
                                    className: tY().title,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_TITLE,
                                    children: (0, h.jsx)(eJ.A, { id: 'family.info-title', values: { br: '\n' } }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    variant: 'span',
                                    size: 'm',
                                    className: tY().description,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_DESCRIPTION,
                                    children: (0, h.jsx)(eJ.A, { id: 'family.info-description', values: { br: '\n' } }),
                                }),
                                (0, h.jsx)(ag.N, {
                                    target: '_blank',
                                    href: 'https://yandex.'.concat(t.tld, '/legal/yandex_plus_conditions/'),
                                    icon: (0, h.jsx)(G.I, { variant: 'arrowRight', size: 'xxxs', className: tY().linkArrow }),
                                    iconPosition: 'right',
                                    className: tY().link,
                                    containerClassName: tY().linkContainer,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_TERMS,
                                    children: (0, h.jsx)(ed.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, h.jsx)(eJ.A, { id: 'family.terms' }) }),
                                }),
                            ],
                        }),
                        (0, h.jsxs)('div', {
                            className: tY().buttons,
                            children: [
                                x,
                                (0, h.jsx)(t2, {
                                    color: 'secondary',
                                    isMobile: a,
                                    text: (0, h.jsx)(eJ.A, { id: 'family.reject' }),
                                    onClick: m,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_INFO_BUTTON_REJECT,
                                }),
                            ],
                        }),
                    ],
                });
            });
            var aI = a(1425),
                aL = a.n(aI);
            let aE = (0, C.PA)(() => {
                    let {
                            location: e,
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        a = au();
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)('div', {
                                className: tY().growContainer,
                                children: (0, h.jsx)(tF._V, {
                                    className: (0, ew.$)(aL().image, { [aL().image_mobile]: t }),
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6724a5445724776f278ec59d/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6724a5445724776f278ec59d/orig 2x',
                                    fit: 'contain',
                                    'aria-hidden': !0,
                                }),
                            }),
                            (0, h.jsxs)('div', {
                                className: tY().text,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xl',
                                        className: tY().title,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_TITLE,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.success-title' }),
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 'm',
                                        className: tY().description,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_DESCRIPTION,
                                        children: (0, h.jsx)(eJ.A, { id: 'family.success-description', values: { br: '\n' } }),
                                    }),
                                    (0, h.jsx)(ag.N, {
                                        target: '_blank',
                                        href: 'https://plus.yandex.'.concat(e.tld, '/'),
                                        icon: (0, h.jsx)(G.I, { variant: 'arrowRight', size: 'xxxs', className: tY().linkArrow }),
                                        iconPosition: 'right',
                                        className: tY().link,
                                        containerClassName: tY().linkContainer,
                                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_ABOUT,
                                        children: (0, h.jsx)(ed.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, h.jsx)(eJ.A, { id: 'family.about' }) }),
                                    }),
                                ],
                            }),
                            (0, h.jsx)('div', {
                                className: tY().buttons,
                                children: (0, h.jsx)(t2, {
                                    color: 'plus',
                                    isMobile: t,
                                    text: (0, h.jsx)(eJ.A, { id: 'family.go-to-music' }),
                                    onClick: a,
                                    'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL_STEP_SUCCESS_BUTTON_FINISH,
                                }),
                            }),
                        ],
                    });
                }),
                aM = { [ad._.INFO]: (0, h.jsx)(aS, {}), [ad._.SUCCESS]: (0, h.jsx)(aE, {}) },
                aP = (0, C.PA)(() => {
                    let {
                            familyInvite: { modal: e, step: t, hasError: a },
                        } = (0, N.g)(),
                        i = au(),
                        l = (0, A.useCallback)(
                            (t) => {
                                (t || i(), e.onOpenChange(t));
                            },
                            [i, e],
                        ),
                        r = (0, A.useMemo)(() => (a ? (0, h.jsx)(ay, {}) : aM[t]), [a, t]);
                    return (0, h.jsx)(tZ, {
                        open: e.isOpened,
                        hasError: a,
                        onOpenChange: l,
                        onClose: i,
                        'data-test-id': $.e8.familyInvite.FAMILY_INVITE_MODAL,
                        children: r,
                    });
                });
            var aO = a(30282),
                aw = a(9630),
                aR = a(44236),
                aD = a(30688),
                aB = (function (e) {
                    return ((e.RU = 'ru'), (e.BY = 'by'), (e.KZ = 'kz'), (e.UZ = 'uz'), (e.KG = 'kg'), (e.AZ = 'az'), (e.AM = 'am'), (e.GE = 'ge'), (e.TR = 'tr'), e);
                })({}),
                aF = (function (e) {
                    return ((e.RU = 'ru'), (e.BY = 'by'), (e.OTHER = 'other'), e);
                })({});
            let aU = { [aB.RU]: aF.RU, [aB.BY]: aF.BY };
            var aV = a(3005),
                az = a.n(aV),
                aW = a(72110),
                aK = a.n(aW),
                aH = a(50180),
                aY = a.n(aH);
            let aq = (e) => {
                let { className: t, children: a, ...i } = e;
                return (0, h.jsxs)('section', {
                    className: (0, ew.$)(aY().root, t),
                    ...i,
                    children: [
                        (0, h.jsx)(ed.DZ, {
                            className: aY().title,
                            variant: 'h2',
                            size: 'xxl',
                            children: (0, h.jsx)(eJ.A, { id: 'faq.title', values: { nbsp: '\xa0' } }),
                        }),
                        (0, h.jsx)('div', { className: aY().content, children: a }),
                    ],
                });
            };
            var a$ = a(74743),
                aQ = a.n(a$);
            let aG = (e) => {
                let { children: t } = e;
                return (0, h.jsx)(ed.HL, { className: aQ().root, variant: 'span', size: 'l', weight: 'normal', children: t });
            };
            var aZ = a(16967),
                aX = a(38709),
                aJ = a.n(aX);
            let a0 = (e) => {
                let { className: t, isCollapsed: a } = e;
                return (0, h.jsx)('div', { className: (0, ew.$)(aJ().root, { [aJ().root_collapsed]: a }, t) });
            };
            var a1 = a(43453),
                a2 = a.n(a1);
            let a4 = {
                    exit: a2().answerContainer_exit,
                    exitActive: a2().answerContainer_exit_active,
                    enter: a2().answerContainer_enter,
                    enterActive: a2().answerContainer_enter_active,
                },
                a8 = (e) => {
                    let { question: t, answer: a, questionDataTestId: i, answerDataTestId: l } = e,
                        { state: r, toggle: s } = (0, eb.e)(!0),
                        n = (0, A.useRef)(null);
                    return (0, h.jsxs)('div', {
                        className: a2().root,
                        children: [
                            (0, h.jsxs)(Q.$, {
                                className: a2().questionContainer,
                                withRipple: !1,
                                withHover: !1,
                                variant: 'text',
                                onClick: s,
                                'aria-expanded': !r,
                                'data-test-id': i,
                                children: [t, (0, h.jsx)(a0, { className: a2().questionCollapse, isCollapsed: r })],
                            }),
                            (0, h.jsx)(aZ.A, {
                                nodeRef: n,
                                in: !r,
                                timeout: 300,
                                classNames: a4,
                                unmountOnExit: !0,
                                children: (0, h.jsx)('div', {
                                    className: a2().answerContainer,
                                    ref: n,
                                    'data-test-id': l,
                                    children: (0, h.jsx)('div', { className: a2().answer, children: a }),
                                }),
                            }),
                        ],
                    });
                };
            var a3 = a(90503),
                a6 = a.n(a3);
            let a5 = (e) => {
                    let { children: t } = e;
                    return (0, h.jsx)(ed.HL, { className: a6().root, variant: 'span', size: 'm', children: t });
                },
                a9 = (e) => {
                    let { className: t, faqProps: a, variant: i } = e,
                        { location: l } = (0, N.g)(),
                        r = {
                            cancelUntilEndQuestion: (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-cancel-until-end-other-countries', values: { nbsp: ' ' } }),
                            cancelUntilEndStep1Link: (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end-step-1-link-other-countries' }),
                            cancelUntilEndStep2: (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end-step-2-other-countries', values: { nbsp: ' ' } }),
                            afraidForgetCancel: (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-afraid-forget-cancel-other-countries', values: { nbsp: ' ' } }),
                            whereElseSubscribe: (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-where-else-subscribe-other-countries', values: { nbsp: ' ' } }),
                        };
                    i === aF.RU &&
                        ((r.cancelUntilEndQuestion = (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-cancel-until-end', values: { nbsp: ' ' } })),
                        (r.cancelUntilEndStep1Link = (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end-step-1-link' })),
                        (r.cancelUntilEndStep2 = (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end-step-2', values: { nbsp: ' ' } })),
                        (r.afraidForgetCancel = (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-afraid-forget-cancel', values: { nbsp: ' ' } })),
                        (r.whereElseSubscribe = (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-where-else-subscribe', values: { nbsp: ' ' } })));
                    let s = {
                        nbsp: '\xa0',
                        steps: (0, h.jsxs)('ul', {
                            className: aQ().list,
                            children: [
                                (0, h.jsx)('li', {
                                    className: aQ().listITem,
                                    children: (0, h.jsx)(eJ.A, {
                                        id: 'paywall.faq-answer-cancel-until-end-step-1',
                                        values: {
                                            link: (0, h.jsx)(ag.N, {
                                                className: aQ().link,
                                                href: 'http://plus.yandex.'.concat(l.tld, '/my'),
                                                target: '_blank',
                                                children: r.cancelUntilEndStep1Link,
                                            }),
                                        },
                                    }),
                                }),
                                (0, h.jsx)('li', { className: aQ().listITem, children: r.cancelUntilEndStep2 }),
                            ],
                        }),
                    };
                    return (0, h.jsxs)(aq, {
                        className: t,
                        ...a,
                        'data-test-id': $.e8.paywall.PAYWALL_FAQ_SECTION,
                        children: [
                            (0, h.jsx)(a8, {
                                question: (0, h.jsx)(a5, { children: (0, h.jsx)(eJ.A, { id: 'paywall.faq-question-without-card-binding' }) }),
                                answer: (0, h.jsx)(aG, { children: (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-without-card-binding', values: { nbsp: '\xa0' } }) }),
                                questionDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_DEMO_PERIOD_QUESTION,
                                answerDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_DEMO_PERIOD_ANSWER,
                            }),
                            (0, h.jsx)(a8, {
                                question: (0, h.jsx)(a5, { children: r.afraidForgetCancel }),
                                answer: (0, h.jsx)(aG, { children: (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-afraid-forget-cancel', values: { nbsp: '\xa0' } }) }),
                                questionDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_FORGET_CANCEL_SUB_QUESTION,
                                answerDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_FORGET_CANCEL_SUB_ANSWER,
                            }),
                            (0, h.jsx)(a8, {
                                question: (0, h.jsx)(a5, { children: r.cancelUntilEndQuestion }),
                                answer: (0, h.jsx)(aG, {
                                    children:
                                        i === aF.RU
                                            ? (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end', values: s })
                                            : (0, h.jsx)(eJ.A, { id: 'paywall.faq-answer-cancel-until-end-other-countries', values: s }),
                                }),
                                questionDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_CAN_CANCEL_SUB_QUESTION,
                                answerDataTestId: $.e8.paywall.PAYWALL_FAQ_ITEM_CAN_CANCEL_SUB_ANSWER,
                            }),
                            !1,
                        ],
                    });
                };
            var a7 = a(99839),
                ie = a(88178),
                it = a.n(ie);
            let ia = (0, C.PA)((e) => {
                    let { links: t, ageRestriction: a } = e,
                        { location: i } = (0, N.g)(),
                        { language: l } = (0, tI.h)(),
                        { formatDate: r } = (0, q.A)();
                    return (0, h.jsxs)('footer', {
                        className: it().root,
                        'data-test-id': $.e8.paywall.PAYWALL_FOOTER,
                        children: [
                            (0, h.jsx)('ul', {
                                className: (0, ew.$)(it().list, it().list_primary),
                                children: t.map((e, t) => {
                                    let { href: a, text: i, testId: l } = e;
                                    return (0, h.jsx)(
                                        'li',
                                        {
                                            className: it().item,
                                            'data-test-id': l,
                                            children: (0, h.jsx)(ag.N, {
                                                className: (0, ew.$)(it().link, it().important),
                                                href: a,
                                                children: (0, h.jsx)(ed.HL, { type: 'controls', variant: 'span', size: 'l', weight: 'medium', children: i }),
                                            }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, h.jsxs)('ul', {
                                className: (0, ew.$)(it().list, it().list_secondary),
                                children: [
                                    (0, h.jsx)('li', {
                                        className: it().item,
                                        'data-test-id': $.e8.paywall.PAYWALL_FOOTER_ITEM_YANDEX_LINK,
                                        children: (0, h.jsx)(ag.N, {
                                            className: (0, ew.$)(it().link, it().important),
                                            target: '_blank',
                                            href: 'https://ya.'.concat(i.tld),
                                            children: (0, h.jsxs)(ed.HL, {
                                                type: 'controls',
                                                variant: 'span',
                                                size: 'l',
                                                weight: 'medium',
                                                children: ['\xa9', ' 2018–', r(new Date(), (0, a7.m)()), '\xa0', (0, h.jsx)(eJ.A, { id: 'footer.yandex-music' })],
                                            }),
                                        }),
                                    }),
                                    (0, h.jsxs)('li', {
                                        className: it().item,
                                        'data-test-id': $.e8.paywall.PAYWALL_FOOTER_ITEM_ALL_PROJECTS_LINK,
                                        children: [
                                            (0, h.jsx)(ag.N, {
                                                className: (0, ew.$)(it().link, it().important),
                                                target: '_blank',
                                                href: 'https://yandex.'.concat(i.tld, '/all?lang=').concat(l),
                                                children: (0, h.jsx)(ed.HL, {
                                                    type: 'controls',
                                                    variant: 'span',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    children: (0, h.jsx)(eJ.A, { id: 'footer.yandex-project' }),
                                                }),
                                            }),
                                            (0, h.jsx)(ed.HL, {
                                                className: (0, ew.$)(it().item, it().ageRestriction),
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
                ii = (0, C.PA)((e) => {
                    let { variant: t } = e,
                        { location: a } = (0, N.g)(),
                        i =
                            t === aF.RU
                                ? (0, h.jsx)(eJ.A, { id: 'paywall-footer.subscription-terms-link' })
                                : (0, h.jsx)(eJ.A, { id: 'paywall-footer.subscription-terms-link-other-countries' });
                    return (0, h.jsx)(ia, {
                        ageRestriction: '0+',
                        links: [
                            { href: 'https://yandex.'.concat(a.tld, '/legal/yandex_plus_conditions/'), text: i, testId: $.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_SUB },
                            {
                                href: 'https://yandex.'.concat(a.tld, '/legal/yandex_plus_privilege_list'),
                                text: (0, h.jsx)(eJ.A, { id: 'paywall-footer.privileges-terms-link' }),
                                testId: $.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_PRIVILEGE,
                            },
                            {
                                href: 'https://yandex.'.concat(a.tld, '/legal/plus_loyalty/'),
                                text: (0, h.jsx)(eJ.A, { id: 'paywall-footer.cashback-terms-link' }),
                                testId: $.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_CASHBACK,
                            },
                            {
                                href: 'https://yandex.'.concat(a.tld, '/legal/plus_generalrules/'),
                                text: (0, h.jsx)(eJ.A, { id: 'paywall-footer.promotion-terms-link' }),
                                testId: $.e8.paywall.PAYWALL_FOOTER_ITEM_CONDITIONS_PROMO,
                            },
                            {
                                href: 'https://yandex.'.concat(a.tld, '/support/plus'),
                                text: (0, h.jsx)(eJ.A, { id: 'paywall-footer.support-link' }),
                                testId: $.e8.paywall.PAYWALL_FOOTER_ITEM_SUPPORT,
                            },
                        ],
                    });
                });
            var il = a(61386),
                ir = a.n(il);
            let is = (e) => {
                let { variant: t = 'horizontal', className: a, text: i, imageAlign: l = 'center', imageSrc: r, image2xSrc: s, ...n } = e;
                return (0, h.jsxs)('div', {
                    className: (0, ew.$)(ir().root, ir()['root_'.concat(t)], a),
                    ...(0, ei.OZ)(n),
                    children: [
                        (0, h.jsx)('div', {
                            className: ir().textContainer,
                            children: (0, h.jsx)(ed.DZ, { variant: 'h3', size: 'xl', className: ir().text, children: i }),
                        }),
                        (0, h.jsx)('div', {
                            className: (0, ew.$)(ir().imageContainer, ir()['imageContainer_align_'.concat(l)]),
                            children: (0, h.jsx)(tF._V, {
                                className: ir().image,
                                src: r,
                                srcSet: s ? ''.concat(s, ' 2x') : void 0,
                                fit: 'horizontal' === t ? 'cover' : 'none',
                                'aria-hidden': !0,
                            }),
                        }),
                    ],
                });
            };
            var io = a(5045),
                ic = a.n(io);
            let id = (e) => {
                let { id: t, className: a, contentClassName: i, heading: l, content: r, ...s } = e;
                return (0, h.jsxs)('section', {
                    className: (0, ew.$)(ic().root, a),
                    id: t,
                    ...(0, ei.OZ)(s),
                    children: [
                        (0, h.jsx)('div', { className: ic().headingContainer, children: l }),
                        (0, h.jsx)('div', { className: (0, ew.$)(ic().contentContainer, i), children: r }),
                    ],
                });
            };
            var iu = a(44057),
                i_ = a.n(iu);
            let im = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66743ac814d05542b9b518b4/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66b2317aaf6bde7f5d486c61/orig',
                },
                ip = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66743aea14d05542b9b518b6/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.66b2317caf6bde7f5d486c62/orig',
                },
                iv = (e) => {
                    let { className: t, variant: a = aF.RU } = e,
                        i = (0, tq.j)();
                    return (0, h.jsx)(id, {
                        className: t,
                        contentClassName: i_()['content_'.concat(a)],
                        heading: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(G.I, { variant: 'kinopoisk'.concat(i), className: i_()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, h.jsx)(tU.q, { children: (0, h.jsx)(ed.DZ, { variant: 'h2', children: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-title' }) }) }),
                            ],
                        }),
                        content: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(is, {
                                    className: i_().card1,
                                    variant: 'vertical',
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-movies', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: im[a],
                                    image2xSrc: ip[a],
                                    'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_CHOOSE_FILM,
                                }),
                                (0, h.jsx)(is, {
                                    className: i_().card2,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-exclusive', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66743b78de307e536b5852ba/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.66743b96de307e536b5852bc/orig',
                                    'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_WATCH_EXCLUSIVES,
                                }),
                                a === aF.RU &&
                                    (0, h.jsx)(is, {
                                        className: i_().card3,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-sport', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66743e3514d05542b9b518ff/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.66743e5514d05542b9b51902/orig',
                                        'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_WATCH_SPORT,
                                    }),
                                (0, h.jsx)(is, {
                                    className: i_().card4,
                                    variant: 'vertical',
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-channels', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageAlign: 'right',
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.66743c3c14d05542b9b518f8/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.66743c5514d05542b9b518fa/orig',
                                    'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_MANY_CHANNELS,
                                }),
                            ],
                        }),
                        'data-test-id': $.e8.paywall.PAYWALL_KINOPOISK_SECTION,
                    });
                };
            var ix = a(65453),
                ih = a(47998),
                iC = a.n(ih);
            let iy = 'content-anchor',
                ig = (e) => {
                    let { className: t, shouldShowLabel: a = !0, anchorId: i = iy, children: l } = e;
                    return (0, h.jsxs)(ix.N, {
                        className: (0, ew.$)(iC().root, t),
                        href: '#'.concat(i),
                        role: 'button',
                        children: [
                            (0, h.jsx)('div', { className: iC().content, children: l }),
                            a && (0, h.jsx)(ed.HL, { variant: 'span', children: (0, h.jsx)(eJ.A, { id: 'paywall.more-info', values: { nbsp: '\xa0' } }) }),
                            (0, h.jsx)(G.I, { variant: 'arrowDown', size: 'xs' }),
                        ],
                    });
                };
            var iA = a(6133),
                ib = a.n(iA);
            let iT = (e) => {
                let { className: t, variant: a = aF.RU } = e,
                    i = (0, tq.j)(),
                    l = (0, A.useMemo)(
                        () =>
                            a === aF.RU
                                ? (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-books', values: { br: '\n', nbsp: '\xa0' } })
                                : (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-books-alternative', values: { br: '\n', nbsp: '\xa0' } }),
                        [a],
                    );
                return (0, h.jsx)(id, {
                    id: iy,
                    className: t,
                    contentClassName: ib().content,
                    heading: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(G.I, { variant: 'musicLogoCenter'.concat(i), className: ib()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, h.jsx)(tU.q, {
                                children: (0, h.jsx)(ed.DZ, { variant: 'h2', children: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(is, {
                                className: ib().card,
                                variant: 'vertical',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-recommendations', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.6672d19b5a94b319a48169ce/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.6672b094f164645e9c012622/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_FIND_INTERESTING,
                            }),
                            (0, h.jsx)(is, {
                                className: ib().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-many-devices', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.6672d53cef7546320ecbe015/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.6672d45cff447523654b51a4/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_SMART_RECOMENDATIONS,
                            }),
                            (0, h.jsx)(is, {
                                className: ib().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-without-internet', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.6703f9237733220b25bd3744/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.6703f91a37dd1d4ade86c11a/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_LISTEN_WITHOUT_INTERNET,
                            }),
                            (0, h.jsx)(is, {
                                className: ib().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-playlists', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66740bd5ff447523654b56e3/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.66740bb7ff447523654b56b7/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_MAKE_COLLECTIONS,
                            }),
                            (0, h.jsx)(is, {
                                className: ib().card,
                                variant: 'vertical',
                                text: l,
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.6674522214d05542b9b51983/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6674527a14d05542b9b51985/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_LISTEN_AUDIOBOKS,
                            }),
                        ],
                    }),
                    'data-test-id': $.e8.paywall.PAYWALL_MUSIC_SECTION,
                });
            };
            var ij = a(78826),
                iN = a.n(ij);
            let ik = (e) => {
                let { className: t, variant: a = aF.RU } = e,
                    i = (0, tq.j)();
                return (0, h.jsx)(id, {
                    className: t,
                    contentClassName: iN()['content_'.concat(a)],
                    heading: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(G.I, { variant: 'yandexPlus'.concat(i), className: iN()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, h.jsx)(tU.q, {
                                children: (0, h.jsx)(ed.DZ, { variant: 'h2', children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(is, {
                                className: iN().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-benefit-family', values: { br: '\n', nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66756428fda47e2147b8b478/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.66756449fda47e2147b8b47a/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_ADD_CLOSES,
                            }),
                            (0, h.jsx)(is, {
                                className: iN().card,
                                variant: 'vertical',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-benefit-devices', values: { br: '\n' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f29c21b8a7ae33ed006e72/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/29541/img.66f292cc89f5b04b855a8040/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_ADD_CLOSES,
                            }),
                            a === aF.RU &&
                                (0, h.jsxs)(h.Fragment, {
                                    children: [
                                        (0, h.jsx)(is, {
                                            className: iN().card,
                                            variant: 'vertical',
                                            text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-spend-points', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageAlign: 'right',
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eebcc48f03fb5a1cf861dd/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eebcd66fc33b70f1711a33/orig',
                                            'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_SPEND_POINTS,
                                        }),
                                        (0, h.jsx)(is, {
                                            className: iN().card,
                                            text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-benefit-options', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eebd405566813399938420/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.68eebd498f03fb5a1cf861df/orig',
                                            'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_BENEFIT_OPTIONS,
                                        }),
                                    ],
                                }),
                        ],
                    }),
                    'data-test-id': $.e8.paywall.PAYWALL_PLUS_SECTION,
                });
            };
            var iS = a(53405),
                iI = a(8840),
                iL = a(61304),
                iE = a.n(iL);
            let iM = {
                    exit: iE().stickyContainer_exit,
                    exitActive: iE().stickyContainer_exit_active,
                    enter: iE().stickyContainer_enter,
                    enterActive: iE().stickyContainer_enter_active,
                },
                iP = 'buy-subscription-block-button-container',
                iO = 'buy-subscription-block-first-button',
                iw = 'buy-subscription-block-second-button',
                iR = (0, C.PA)((e) => {
                    var t;
                    let { className: a, shouldShowFixed: i, place: l, hasColumnLayout: r } = e,
                        s = (0, A.useRef)(null),
                        [n, o] = (0, tB.d)(),
                        [c, d] = (0, tB.d)(),
                        { user: u } = (0, N.g)(),
                        _ = (0, tK.D)({ storeName: 'music', place: l || tW.R.BLOCK_1, offerElement: { element: n, intersectionPropertyId: iO } }),
                        m = (0, tK.D)({ storeName: 'music', place: tW.R.BLOCK_2, offerElement: { element: c, intersectionPropertyId: iw } }),
                        p = (0, A.useRef)(null),
                        [v, x] = (0, A.useState)(),
                        [C, y] = (0, A.useState)(!1),
                        { isIntersecting: g } = null != (t = (0, iI.BL)([s], { preflightCheck: !1 }, !i)[iP]) ? t : {},
                        b = (0, A.useCallback)(() => {
                            if (!u.isAuthorized) return void _.saveOfferAndAuthorize();
                            _.openPaymentWidgetModal();
                        }, [u.isAuthorized, _]),
                        f = (0, A.useCallback)(() => {
                            if (!u.isAuthorized) return void m.saveOfferAndAuthorize();
                            m.openPaymentWidgetModal();
                        }, [u.isAuthorized, m]);
                    ((0, A.useEffect)(() => {
                        if (!g) {
                            var e;
                            x(null == (e = s.current) ? void 0 : e.closest('[data-buy-subscription-block-portal]'));
                        }
                    }, [g]),
                        (0, A.useEffect)(() => {
                            i &&
                                setTimeout(() => {
                                    y(!0);
                                }, 300);
                        }, [i, y]));
                    let T = void 0 !== m.mainText,
                        j = i && v,
                        k = !!(j && !g && C);
                    return (0, h.jsxs)('div', {
                        className: (0, ew.$)(iE().root, a, { [iE().root_withSecondButton]: T }),
                        children: [
                            (0, h.jsxs)('div', {
                                ref: s,
                                className: (0, ew.$)(iE().buttonContainer, { [iE().buttonContainer_columnLayout]: r }),
                                'data-intersection-property-id': iP,
                                children: [
                                    (0, h.jsxs)(Q.$, {
                                        isBlock: !0,
                                        radius: 'xxxl',
                                        size: 'l',
                                        color: 'plus',
                                        className: iE().button,
                                        ref: o,
                                        onClick: b,
                                        'aria-label': _.mainTextA11y,
                                        'data-intersection-property-id': iO,
                                        'data-test-id': $.e8.paywall.PAYWALL_OFFER_BUTTON,
                                        children: [
                                            (0, h.jsx)(ed.HL, { className: iE().text_main, variant: 'div', size: 'l', children: _.mainText }),
                                            _.additionText && (0, h.jsx)(ed.HL, { className: iE().text_addition, variant: 'div', size: 'm', children: _.additionText }),
                                        ],
                                    }),
                                    T &&
                                        (0, h.jsxs)(Q.$, {
                                            isBlock: !0,
                                            radius: 'xxxl',
                                            size: 'l',
                                            color: 'secondary',
                                            className: iE().button,
                                            ref: d,
                                            onClick: f,
                                            'aria-label': m.mainTextA11y,
                                            'data-intersection-property-id': iw,
                                            'data-test-id': $.e8.paywall.PAYWALL_SECOND_OFFER_BUTTON,
                                            children: [
                                                (0, h.jsx)(ed.HL, { className: iE().text_main, variant: 'div', size: 'l', children: m.mainText }),
                                                m.additionText && (0, h.jsx)(ed.HL, { className: iE().text_addition, variant: 'div', size: 'm', children: m.additionText }),
                                            ],
                                        }),
                                ],
                            }),
                            _.disclaimerText &&
                                (0, h.jsx)(ed.HL, {
                                    className: iE().text_secondary,
                                    variant: 'div',
                                    size: 's',
                                    weight: 'normal',
                                    'aria-label': _.disclaimerTextA11y,
                                    'data-test-id': $.e8.paywall.PAYWALL_OFFER_DISCLAIMER_TEXT,
                                    children: _.disclaimerText,
                                }),
                            j &&
                                (0, iS.createPortal)(
                                    (0, h.jsx)(aZ.A, {
                                        in: k,
                                        nodeRef: p,
                                        timeout: 300,
                                        classNames: iM,
                                        unmountOnExit: !0,
                                        'data-test-id': $.e8.paywall.PAYWALL_BUY_SUBSCRIPTION_BLOCK_FLOATING,
                                        children: (0, h.jsx)('div', {
                                            className: iE().stickyContainer,
                                            'aria-hidden': !0,
                                            ref: p,
                                            children: (0, h.jsx)(iR, { place: tW.R.BOTTOM_BUTTON }),
                                        }),
                                    }),
                                    v,
                                ),
                        ],
                    });
                });
            iR.displayName = 'BuySubscriptionBlock';
            var iD = a(60413),
                iB = a.n(iD);
            let iF = (e) => {
                let { className: t } = e;
                return (0, h.jsx)('section', {
                    className: (0, ew.$)(iB().root, t),
                    children: (0, h.jsx)('div', {
                        className: iB().wrapper,
                        children: (0, h.jsxs)('div', {
                            className: iB().content,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    variant: 'h1',
                                    size: 'xxl',
                                    className: iB().title,
                                    children: (0, h.jsx)(eJ.A, { id: 'paywall.music-on-many-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    variant: 'div',
                                    size: 'l',
                                    weight: 'normal',
                                    className: iB().label,
                                    children: (0, h.jsx)(eJ.A, { id: 'paywall.recommendations-on-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, h.jsx)(iR, { className: iB().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                            ],
                        }),
                    }),
                });
            };
            var iU = a(43002),
                iV = a.n(iU);
            let iz = () =>
                (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)(iF, { className: iV().topSection }),
                        (0, h.jsx)(iT, { className: az().section, variant: aF.BY }),
                        (0, h.jsx)(iv, { className: az().section, variant: aF.BY }),
                        (0, h.jsx)(ik, { className: az().section, variant: aF.BY }),
                        (0, h.jsx)(a9, { className: az().section_faq }),
                        (0, h.jsx)(ii, {}),
                    ],
                });
            var iW = a(6554),
                iK = a.n(iW);
            let iH = (e) => {
                let { className: t, text: a, imageSrc: i, image2xSrc: l } = e;
                return (0, h.jsxs)('div', {
                    className: (0, ew.$)(iK().root, t),
                    children: [
                        (0, h.jsx)(tF._V, { className: iK().image, src: i, srcSet: l ? ''.concat(l, ' 2x') : void 0, fit: 'cover', 'aria-hidden': !0 }),
                        (0, h.jsx)(ed.HL, { className: iK().text, variant: 'span', size: 'l', weight: 'medium', children: a }),
                    ],
                });
            };
            var iY = a(9219),
                iq = a.n(iY);
            let i$ = (e) => {
                let { id: t, className: a, contentClassName: i, heading: l, content: r } = e;
                return (0, h.jsxs)('section', {
                    className: (0, ew.$)(iq().root, a),
                    id: t,
                    children: [
                        (0, h.jsx)('div', { className: iq().headingContainer, children: l }),
                        (0, h.jsx)('div', { className: (0, ew.$)(iq().contentContainer, i), children: r }),
                    ],
                });
            };
            var iQ = a(10935),
                iG = a.n(iQ);
            let iZ = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66743f6a14d05542b9b51906/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66b240550e8bdd7a18b0d48f/orig',
                },
                iX = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.667440e414d05542b9b5192c/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.66b240560e8bdd7a18b0d490/orig',
                },
                iJ = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.66744288699ba338f5126199/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.66b240db0e8bdd7a18b0d493/orig',
                },
                i0 = {
                    [aF.RU]: 'https://avatars.mds.yandex.net/get-music-misc/2419084/img.667442a8699ba338f512619b/orig',
                    [aF.BY]: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66b240da0e8bdd7a18b0d492/orig',
                },
                i1 = (e) => {
                    let { className: t, variant: a = aF.RU } = e,
                        i = (0, tq.j)();
                    return (0, h.jsx)('div', {
                        'data-test-id': $.e8.paywall.MOBILE_PAYWALL_KINOPOISK_SECTION,
                        children: (0, h.jsx)(i$, {
                            className: t,
                            contentClassName: iG()['content_'.concat(a)],
                            heading: (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(G.I, { variant: 'kinopoisk'.concat(i), className: iG()['logo_'.concat(i.toLocaleLowerCase())] }),
                                    (0, h.jsx)(tU.q, {
                                        children: (0, h.jsx)(ed.DZ, { variant: 'h2', children: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-title' }) }),
                                    }),
                                ],
                            }),
                            content: (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(iH, {
                                        className: iG().card1,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-movies', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: iZ[a],
                                        image2xSrc: iX[a],
                                    }),
                                    (0, h.jsx)(iH, {
                                        className: iG().card2,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-exclusive', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.667441724ca5c169150d1473/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.667441934ca5c169150d1475/orig',
                                    }),
                                    a === aF.RU &&
                                        (0, h.jsx)(iH, {
                                            className: iG().card3,
                                            text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-sport', values: { br: '\n', nbsp: '\xa0' } }),
                                            imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.667441e54ca5c169150d1477/orig',
                                            image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667441ff4ca5c169150d1479/orig',
                                        }),
                                    (0, h.jsx)(iH, {
                                        className: (0, ew.$)(iG().card4, iG()['card4_'.concat(a)]),
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.kinopoisk-part-benefit-channels', values: { br: '\n', nbsp: '\xa0' } }),
                                        imageSrc: iJ[a],
                                        image2xSrc: i0[a],
                                    }),
                                ],
                            }),
                        }),
                    });
                };
            var i2 = a(37003),
                i4 = a.n(i2);
            let i8 = (e) => {
                let { className: t, variant: a = aF.RU } = e,
                    i = (0, tq.j)(),
                    l = (0, A.useMemo)(
                        () =>
                            a === aF.RU
                                ? (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-books', values: { br: '\n', nbsp: '\xa0' } })
                                : (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-books-alternative', values: { br: '\n', nbsp: '\xa0' } }),
                        [a],
                    );
                return (0, h.jsx)('div', {
                    'data-test-id': $.e8.paywall.MOBILE_PAYWALL_MUSIC_SECTION,
                    children: (0, h.jsx)(i$, {
                        id: iy,
                        className: t,
                        contentClassName: i4().content,
                        heading: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(G.I, { variant: 'musicLogoCenter'.concat(i), className: i4()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, h.jsx)(tU.q, {
                                    children: (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-title', values: { nbsp: '\xa0' } }),
                                    }),
                                }),
                            ],
                        }),
                        content: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(iH, {
                                    className: i4().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-recommendations', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667415134ca5c169150d135d/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.667415424ca5c169150d135f/orig',
                                }),
                                (0, h.jsx)(iH, {
                                    className: i4().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-many-devices', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.6674157e4ca5c169150d1361/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.667415a74ca5c169150d1364/orig',
                                }),
                                (0, h.jsx)(iH, {
                                    className: i4().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-playlists', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.667415d64ca5c169150d1366/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.667415f44ca5c169150d1368/orig',
                                }),
                                (0, h.jsx)(iH, {
                                    className: i4().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.music-part-benefit-without-internet-mobile', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667417c14ca5c169150d1382/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.667417e14ca5c169150d1384/orig',
                                }),
                                (0, h.jsx)(iH, {
                                    className: i4().card,
                                    text: l,
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.667418304ca5c169150d1386/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.6674184e4ca5c169150d1388/orig',
                                }),
                            ],
                        }),
                    }),
                });
            };
            var i3 = a(83690),
                i6 = a.n(i3);
            let i5 = (e) => {
                let { className: t, variant: a = aF.RU } = e,
                    i = (0, tq.j)();
                return (0, h.jsx)('div', {
                    'data-test-id': $.e8.paywall.MOBILE_PAYWALL_PLUS_SECTION,
                    children: (0, h.jsx)(i$, {
                        className: t,
                        contentClassName: i6()['content_'.concat(a)],
                        heading: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(G.I, { variant: 'yandexPlus'.concat(i), className: i6()['logo_'.concat(i.toLocaleLowerCase())] }),
                                (0, h.jsx)(tU.q, {
                                    children: (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-title', values: { nbsp: '\xa0' } }),
                                    }),
                                }),
                            ],
                        }),
                        content: (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(iH, {
                                    className: i6().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-benefit-family', values: { br: '\n', nbsp: '\xa0' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/29541/img.667566fbcc842022e134a7ac/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66756714cc842022e134a7ae/orig',
                                }),
                                (0, h.jsx)(iH, {
                                    className: i6().card,
                                    text: (0, h.jsx)(eJ.A, { id: 'paywall.plus-part-benefit-devices', values: { br: '\n' } }),
                                    imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/34161/img.67cade4deeed590a0d455116/orig',
                                    image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.67cade4beeed590a0d455115/orig',
                                }),
                            ],
                        }),
                    }),
                });
            };
            var i9 = a(83547),
                i7 = a.n(i9);
            let le = (e) => {
                let { className: t, moreInfoLinkProps: a } = e;
                return (0, h.jsxs)('section', {
                    className: (0, ew.$)(i7().root, t),
                    children: [
                        (0, h.jsx)('div', { className: i7().image }),
                        (0, h.jsxs)('div', {
                            className: i7().content,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    className: i7().title,
                                    variant: 'h1',
                                    size: 'xl',
                                    weight: 'bold',
                                    children: (0, h.jsx)(eJ.A, { id: 'paywall.music-on-many-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    variant: 'div',
                                    size: 'l',
                                    children: (0, h.jsx)(eJ.A, { id: 'paywall.recommendations-on-devices', values: { nbsp: '\xa0' } }),
                                }),
                                (0, h.jsx)(iR, { className: i7().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                                (0, h.jsx)(ig, { ...a, className: (0, ew.$)(i7().moreInfoLink, null == a ? void 0 : a.className) }),
                            ],
                        }),
                    ],
                });
            };
            var lt = a(32021),
                la = a.n(lt);
            let li = () =>
                    (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(le, { className: la().topSection }),
                            (0, h.jsx)(i8, { className: az().section, variant: aF.BY }),
                            (0, h.jsx)(i1, { className: az().section, variant: aF.BY }),
                            (0, h.jsx)(i5, { className: az().section, variant: aF.BY }),
                            (0, h.jsx)(a9, { className: az().section_faq }),
                            (0, h.jsx)(ii, {}),
                        ],
                    }),
                ll = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return (0, h.jsx)('div', { className: aK().root, children: e ? (0, h.jsx)(li, {}) : (0, h.jsx)(iz, {}) });
                });
            var lr = a(96555),
                ls = a.n(lr);
            let ln = () =>
                (0, h.jsxs)('div', {
                    className: ls().root,
                    children: [(0, h.jsx)(iF, { className: ls().topSection }), (0, h.jsx)(a9, { className: az().section_faq }), (0, h.jsx)(ii, {})],
                });
            var lo = a(16521),
                lc = a.n(lo);
            let ld = () =>
                    (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(le, { className: lc().topSection, moreInfoLinkProps: { shouldShowLabel: !1 } }),
                            (0, h.jsx)(a9, { faqProps: { id: iy } }),
                            (0, h.jsx)(ii, {}),
                        ],
                    }),
                lu = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? (0, h.jsx)(ld, {}) : (0, h.jsx)(ln, {});
                });
            var l_ = a(67542),
                lm = a.n(l_),
                lp = a(34303);
            let lv = () => {
                let { experiments: e } = (0, N.g)(),
                    t = (0, t8.useSearchParams)().get(lp.K.UTM_MEDIUM),
                    a = e.checkExperiment(k.z.WebNextPaidPerformancePaywallTopSection, 'music_benefits') && 'paid_performance' === t;
                return e.checkExperiment(k.z.WebNextPaywallTopSection, 'music_benefits') || a;
            };
            var lx = a(46200),
                lh = a.n(lx);
            let lC = (e) => {
                let { className: t, variant: a = aF.RU } = e,
                    i = (0, tq.j)();
                return (0, h.jsx)(id, {
                    className: t,
                    contentClassName: lh()['content_'.concat(a)],
                    heading: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(G.I, { variant: 'yandexBooks'.concat(i), className: lh()['logo_'.concat(i.toLocaleLowerCase())] }),
                            (0, h.jsx)(tU.q, {
                                children: (0, h.jsx)(ed.DZ, { variant: 'h2', children: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-title', values: { nbsp: '\xa0' } }) }),
                            }),
                        ],
                    }),
                    content: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(is, {
                                className: lh().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-app-desktop', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68c02cb364560d354cb53936/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.68c02ce6cccb5e758b864480/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_READ_IN_APP,
                            }),
                            (0, h.jsx)(is, {
                                className: lh().card,
                                variant: 'vertical',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-follow-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6a89798264a4b59f3a749/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f6a890ed792c3f4a135a74/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_FIND_NEWS,
                            }),
                            (0, h.jsx)(is, {
                                className: lh().card,
                                variant: 'vertical',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-download-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.66f6a8c8caf72c4bc9eaea8c/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/2406661/img.66f6a8bf4e6e980968aa844d/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_DOWNLOAD_BOOKS,
                            }),
                            (0, h.jsx)(is, {
                                className: lh().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-speed-desktop', values: { br: '\n' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68c02cbc9daf1b03347faca5/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68c02cdccccb5e758b86447e/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_CHOOSE_PASE,
                            }),
                        ],
                    }),
                    'data-test-id': $.e8.paywall.PAYWALL_BOOKS_SECTION,
                });
            };
            var ly = a(44924),
                lg = a.n(ly);
            let lA = (e) => {
                let { className: t, variant: a = aF.RU } = e;
                return (0, h.jsx)(id, {
                    className: t,
                    contentClassName: lg()['content_'.concat(a)],
                    heading: (0, h.jsx)(ed.DZ, {
                        variant: 'h2',
                        className: lg().title,
                        children: (0, h.jsx)(eJ.A, { id: 'paywall.other-services-part-title', values: { nbsp: '\xa0' } }),
                    }),
                    content: (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(is, {
                                className: lg().card,
                                variant: 'vertical',
                                imageAlign: 'right',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.other-services-part-benefit-maps', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68eec5170c5fe5082085b079/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec52e94053d016bcd7bf3/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_MAPS,
                            }),
                            (0, h.jsx)(is, {
                                className: lg().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.other-services-part-benefit-your-plus', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec5408fcfeb05fbb439ec/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec547b510f9053778b2d0/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_YOUR_PLUS,
                            }),
                            (0, h.jsx)(is, {
                                className: lg().card,
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.pay-part-benefit-split-desktop', values: { nbsp: '\xa0' } }),
                                imageAlign: 'right',
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.68eec5516fc33b70f1711a3a/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68eec558b510f9053778b2d2/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_DIVIDE_PAYMENT,
                            }),
                            (0, h.jsx)(is, {
                                className: lg().card,
                                variant: 'vertical',
                                imageAlign: 'right',
                                text: (0, h.jsx)(eJ.A, { id: 'paywall.other-services-part-save', values: { nbsp: '\xa0' } }),
                                imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.68eec565d57d6359e4120722/orig',
                                image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70683/img.68eec56e6fc33b70f1711a3c/orig',
                                'data-test-id': $.e8.paywall.PAYWALL_SECTION_CARD_TAKE_SAVES,
                            }),
                        ],
                    }),
                    'data-test-id': $.e8.paywall.PAYWALL_OTHER_SERVICES_SECTION,
                });
            };
            var lb = a(4370);
            function lf() {
                return (lf = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lT = function (e) {
                return A.createElement(
                    'svg',
                    lf({ width: 64, height: 64, viewBox: '0 0 64 64', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    A.createElement(
                        'mask',
                        { id: 'mask0_1016_316950', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: -1, y: 0, width: 65, height: 64 },
                        i || (i = A.createElement('circle', { cx: 31.6934, cy: 32, r: 32, fill: '#D9D9D9' })),
                    ),
                    l ||
                        (l = A.createElement(
                            'g',
                            { mask: 'url(#mask0_1016_316950)' },
                            A.createElement('path', { d: 'M17.9864 0V29.0933L0 16V0H17.9864Z', fill: 'url(#paint0_linear_1016_316950)' }),
                            A.createElement('path', { d: 'M58.2771 0L36.0641 16.04L17.9844 29.0933V0H58.2771Z', fill: 'url(#paint1_linear_1016_316950)' }),
                            A.createElement('path', { d: 'M63.9993 0V31.88L36.0664 39.36V16.04L58.2794 0H63.9993Z', fill: 'url(#paint2_linear_1016_316950)' }),
                            A.createElement('path', { d: 'M63.9993 31.8789V60.5189L36.0664 53.0389V39.3589L63.9993 31.8789Z', fill: 'url(#paint3_linear_1016_316950)' }),
                            A.createElement('path', { d: 'M63.9993 60.5191V63.9991H36.0664V53.0391L63.9993 60.5191Z', fill: 'url(#paint4_linear_1016_316950)' }),
                            A.createElement('path', { d: 'M36.0661 16.04V64H0V16L17.9864 29.0933L36.0661 16.04Z', fill: '#FFDAEA' }),
                            A.createElement('path', {
                                d: 'M27.0129 47.8395C24.8663 51.4394 21.5197 53.0261 18.013 53.0261C10.9998 53.0261 5.75991 48.0928 5.75991 40.6796C5.75991 40.6796 5.77324 39.6396 5.79991 39.3063L36.0661 39.3463V16.04L17.9864 29.0931L0 16V63.9992H36.0661V53.0394C32.5728 53.0261 29.3995 51.4394 27.0129 47.8528V47.8395ZM18.013 49.0128C21.5463 49.0128 23.7063 47.1862 23.9996 43.0662H11.1598C11.7198 46.7728 14.5864 49.0128 18.0264 49.0128H18.013ZM30.0262 43.0662H43.026C42.466 46.7728 39.4394 49.0128 35.9994 49.0128C32.5595 49.0128 30.3062 47.1862 30.0128 43.0662H30.0262Z',
                                fill: '#4D0000',
                            }),
                        )),
                    r ||
                        (r = A.createElement(
                            'defs',
                            null,
                            A.createElement(
                                'linearGradient',
                                { id: 'paint0_linear_1016_316950', x1: 8.99319, y1: 29.0933, x2: 8.99319, y2: -2.64766, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FFDAEA' }),
                                A.createElement('stop', { offset: 0.6, stopColor: '#FFB56F' }),
                                A.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            A.createElement(
                                'linearGradient',
                                { id: 'paint1_linear_1016_316950', x1: 38.1307, y1: 29.0933, x2: 38.1307, y2: 0, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FFDAEA' }),
                                A.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                A.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            A.createElement(
                                'linearGradient',
                                { id: 'paint2_linear_1016_316950', x1: 36.0664, y1: 19.68, x2: 63.9993, y2: 19.68, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FFDAEA' }),
                                A.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                A.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            A.createElement(
                                'linearGradient',
                                { id: 'paint3_linear_1016_316950', x1: 36.0664, y1: 46.1989, x2: 67.0254, y2: 46.1989, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FFDAEA' }),
                                A.createElement('stop', { offset: 0.6, stopColor: '#FFB56F' }),
                                A.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
                            ),
                            A.createElement(
                                'linearGradient',
                                { id: 'paint4_linear_1016_316950', x1: 36.0664, y1: 58.5191, x2: 63.9993, y2: 58.5191, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FFDAEA' }),
                                A.createElement('stop', { offset: 0.4, stopColor: '#FFB56F' }),
                                A.createElement('stop', { offset: 0.9, stopColor: '#FF5D5D' }),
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
            let lN = function (e) {
                return A.createElement(
                    'svg',
                    lj({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    A.createElement(
                        'g',
                        { clipPath: 'url(#clip0_4165_10094)' },
                        s || (s = A.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                        n ||
                            (n = A.createElement('path', {
                                d: 'M18.4483 14.2142C21.818 11.7173 25.8007 10.2079 29.9516 9.83281V16.7015C27.2684 17.0494 24.7059 18.0767 22.5139 19.7009C19.7692 21.7347 17.7508 24.5968 16.7563 27.8649C15.7619 31.133 15.8441 34.6342 16.9909 37.8521C18.1376 41.0699 20.2881 43.8341 23.1252 45.7368C25.9624 47.6395 29.3359 48.58 32.7482 48.4197C36.1605 48.2594 39.4309 47.0066 42.0771 44.8462C44.7233 42.6859 46.6052 39.7322 47.4451 36.421C48.031 34.1114 48.0883 31.7131 47.6293 29.4009L53.3973 24.7639L53.3935 24.7265C54.9505 29.0095 55.1883 33.669 54.0643 38.1001C52.8644 42.8304 50.1761 47.0498 46.3958 50.1361C42.6155 53.2223 37.9434 55.012 33.0687 55.241C28.194 55.4701 23.3747 54.1264 19.3216 51.4083C15.2686 48.6901 12.1964 44.7414 10.5583 40.1444C8.92008 35.5475 8.80263 30.5458 10.2232 25.877C11.6438 21.2082 14.5273 17.1196 18.4483 14.2142Z',
                                fill: '#FCCA00',
                            })),
                        o ||
                            (o = A.createElement('path', {
                                d: 'M49.048 17.4203L49.0722 17.4808L45.2177 23.6027C43.8161 21.5255 41.9377 19.7966 39.7395 18.5728V32.5043C39.7395 36.7786 36.2744 40.2436 32.0001 40.2436C27.7258 40.2436 24.2607 36.7786 24.2607 32.5043C24.2607 28.2299 27.7258 24.7649 32.0001 24.7649C33.602 24.7649 35.0903 25.2516 36.325 26.0852V10.1518C41.3497 11.1183 45.7865 13.7369 49.048 17.4203Z',
                                fill: '#FC3F1D',
                            })),
                        A.createElement(
                            'mask',
                            { id: 'mask0_4165_10094', style: { maskType: 'alpha' }, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 64, height: 65 },
                            c || (c = A.createElement('ellipse', { cx: 32, cy: 32.5, rx: 32, ry: 32, fill: 'white' })),
                        ),
                        d || (d = A.createElement('g', { mask: 'url(#mask0_4165_10094)' })),
                        u ||
                            (u = A.createElement(
                                'g',
                                { clipPath: 'url(#clip1_4165_10094)' },
                                A.createElement('rect', { width: 63.9999, height: 63.9999, transform: 'translate(0 0.5)', fill: 'black' }),
                                A.createElement('path', {
                                    d: 'M63.9999 10.0984L30.9887 27.7682L48.1919 10.0984L38.6559 10.0984L26.9439 26.3551V10.0984H19.2L19.2 54.8984H26.9439L26.9439 38.668L38.6559 54.8984H48.1919L31.4355 37.7842L63.9999 54.8984V46.5784L34.2988 34.6629L63.9999 36.6584V28.3384L34.487 30.2571L63.9999 18.4184V10.0984Z',
                                    fill: 'url(#paint0_radial_4165_10094)',
                                }),
                            )),
                    ),
                    _ ||
                        (_ = A.createElement(
                            'defs',
                            null,
                            A.createElement(
                                'radialGradient',
                                {
                                    id: 'paint0_radial_4165_10094',
                                    cx: 0,
                                    cy: 0,
                                    r: 1,
                                    gradientUnits: 'userSpaceOnUse',
                                    gradientTransform: 'translate(19.2 10.0984) rotate(45) scale(63.3567 63.3567)',
                                },
                                A.createElement('stop', { offset: 0.5, stopColor: '#FF5500' }),
                                A.createElement('stop', { offset: 1, stopColor: '#BBFF00' }),
                            ),
                            A.createElement('clipPath', { id: 'clip0_4165_10094' }, A.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                            A.createElement(
                                'clipPath',
                                { id: 'clip1_4165_10094' },
                                A.createElement('rect', { width: 63.9999, height: 63.9999, fill: 'white', transform: 'translate(0 0.5)' }),
                            ),
                        )),
                );
            };
            function lk() {
                return (lk = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var a = arguments[t];
                              for (var i in a) ({}).hasOwnProperty.call(a, i) && (e[i] = a[i]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let lS = function (e) {
                return A.createElement(
                    'svg',
                    lk({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    m ||
                        (m = A.createElement('path', {
                            d: 'M32 64.5C49.6731 64.5 64 50.1731 64 32.5C64 14.8269 49.6731 0.5 32 0.5C14.3269 0.5 0 14.8269 0 32.5C0 50.1731 14.3269 64.5 32 64.5Z',
                            fill: 'black',
                        })),
                    p ||
                        (p = A.createElement('path', {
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
            let lL = function (e) {
                return A.createElement(
                    'svg',
                    lI({ xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 65', fill: 'none' }, e),
                    v ||
                        (v = A.createElement(
                            'g',
                            { clipPath: 'url(#clip0_4032_54517)' },
                            A.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' }),
                            A.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M64 32.5C64 50.1731 49.6731 64.5 32 64.5C14.3269 64.5 0 50.1731 0 32.5C0 14.8269 14.3269 0.5 32 0.5C35.4533 0.5 38.7788 1.04699 41.8946 2.05907L34.6013 24.5H13.303L10.7003 32.5H32.0013L25.7613 51.7H34.5613L40.8013 32.5H64ZM62.9919 24.5H43.4013L49.508 5.71001C56.0847 10.0168 60.9791 16.68 62.9919 24.5Z',
                                fill: 'url(#paint0_linear_4032_54517)',
                            }),
                        )),
                    x ||
                        (x = A.createElement(
                            'defs',
                            null,
                            A.createElement(
                                'linearGradient',
                                { id: 'paint0_linear_4032_54517', x1: -253254e-12, y1: 28.2333, x2: 64, y2: 28.2333, gradientUnits: 'userSpaceOnUse' },
                                A.createElement('stop', { stopColor: '#FF5C4D' }),
                                A.createElement('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                A.createElement('stop', { offset: 1, stopColor: '#8341EF' }),
                            ),
                            A.createElement('clipPath', { id: 'clip0_4032_54517' }, A.createElement('rect', { y: 0.5, width: 64, height: 64, rx: 32, fill: 'white' })),
                        )),
                );
            };
            var lE = a(15230),
                lM = a.n(lE);
            let lP = () =>
                    (0, h.jsxs)('ul', {
                        className: lM().services,
                        children: [
                            (0, h.jsxs)('li', {
                                className: lM().service,
                                children: [
                                    (0, h.jsx)(lS, { className: lM().serviceLogo, 'aria-hidden': !0 }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lM().serviceLabel,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-benefit-music', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: lM().service,
                                children: [
                                    (0, h.jsx)(lN, { className: lM().serviceLogo, 'aria-hidden': !0 }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lM().serviceLabel,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-benefit-kinopoisk', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: lM().service,
                                children: [
                                    (0, h.jsx)(lT, { className: lM().serviceLogo, 'aria-hidden': !0 }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lM().serviceLabel,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-benefit-books', values: { br: '\n' } }),
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: lM().service,
                                children: [
                                    (0, h.jsx)(lL, { className: lM().serviceLogo, 'aria-hidden': !0 }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        size: 'm',
                                        className: lM().serviceLabel,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.plus-benefit-cashback', values: { br: '\n', nbsp: '\xa0' } }),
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
                        l = (0, tq.j)(),
                        r = (0, t8.usePathname)(),
                        s = !a.isTouch && (r === lb.Z.pay.href || i.freemiumCollectionBarrier);
                    return (0, h.jsxs)('section', {
                        className: (0, ew.$)(lM().root, t),
                        'data-test-id': $.e8.paywall.PAYWALL_TOP_SECTION,
                        children: [
                            (0, h.jsxs)('div', {
                                className: lM().main,
                                children: [
                                    (0, h.jsx)(G.I, { variant: 'yandexPlus'.concat(l), className: (0, ew.$)(lM().logo, lM()['logo_'.concat(l.toLowerCase())]) }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xxxl',
                                        weight: 'bold',
                                        className: lM().title,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.open-plus-benefits', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                    (0, h.jsx)(lP, {}),
                                    (0, h.jsx)(iR, { className: lM().buySubscriptionBlock, shouldShowFixed: !0 }),
                                    s &&
                                        (0, h.jsx)(ix.N, {
                                            className: lM().goHomeLink,
                                            href: '/',
                                            children: (0, h.jsx)(ed.HL, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, h.jsx)(eJ.A, { id: 'navigation.go-home' }),
                                            }),
                                        }),
                                ],
                            }),
                            (0, h.jsx)(ig, {
                                'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                children: (0, h.jsx)(tF._V, {
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                    fit: 'contain',
                                    className: lM().moreInfoChildren,
                                    'aria-hidden': !0,
                                    'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                }),
                            }),
                        ],
                    });
                };
            var lw = a(3146),
                lR = a.n(lw);
            let lD = (e) => {
                let { className: t } = e,
                    {
                        settings: { browserInfo: a },
                        paywall: i,
                    } = (0, N.g)(),
                    l = (0, tq.j)(),
                    r = (0, t8.usePathname)(),
                    s = !a.isTouch && (r === lb.Z.pay.href || i.freemiumCollectionBarrier);
                return (0, h.jsxs)('section', {
                    className: (0, ew.$)(lR().root, t),
                    'data-test-id': $.e8.paywall.PAYWALL_TOP_SECTION,
                    children: [
                        (0, h.jsxs)('div', {
                            className: lR().main,
                            children: [
                                (0, h.jsx)('div', {
                                    className: lR().logoWrap,
                                    children: (0, h.jsx)(G.I, {
                                        variant: 'musicLogoCenter'.concat(l),
                                        className: (0, ew.$)(lR().logo, lR()['logo_'.concat(l.toLowerCase())]),
                                    }),
                                }),
                                (0, h.jsx)('video', {
                                    preload: 'metadata',
                                    loop: !0,
                                    autoPlay: !0,
                                    muted: !0,
                                    playsInline: !0,
                                    disablePictureInPicture: !0,
                                    width: 1e3,
                                    height: 1e3,
                                    src: ''.concat('', '/media/paywall_family_offer/family_offer.mp4'),
                                    poster: ''.concat('', '/media/paywall_family_offer/family_offer.png'),
                                    className: lR().video,
                                }),
                                (0, h.jsxs)('div', {
                                    className: lR().textBlock,
                                    children: [
                                        (0, h.jsx)(ed.DZ, {
                                            variant: 'h1',
                                            size: 'xxxl',
                                            weight: 'bold',
                                            className: lR().title,
                                            children: (0, h.jsx)(eJ.A, { id: 'paywall.family-offer-title', values: { br: '\n', nbsp: '\xa0' } }),
                                        }),
                                        (0, h.jsx)(ed.HL, {
                                            variant: 'p',
                                            size: 'm',
                                            weight: 'bold',
                                            className: lR().subtitle,
                                            children: (0, h.jsx)(eJ.A, { id: 'paywall.family-offer-text', values: { br: '\n' } }),
                                        }),
                                        (0, h.jsx)(iR, { className: lR().buySubscriptionBlock, shouldShowFixed: !0, hasColumnLayout: !0 }),
                                        s &&
                                            (0, h.jsx)(ix.N, {
                                                className: lR().goHomeLink,
                                                href: '/',
                                                children: (0, h.jsx)(ed.HL, {
                                                    variant: 'span',
                                                    size: 'm',
                                                    weight: 'medium',
                                                    children: (0, h.jsx)(eJ.A, { id: 'navigation.go-home' }),
                                                }),
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        (0, h.jsx)(ig, {
                            'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                            children: (0, h.jsx)(tF._V, {
                                src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                fit: 'contain',
                                className: lR().moreInfoChildren,
                                'aria-hidden': !0,
                                'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                            }),
                        }),
                    ],
                });
            };
            var lB = a(56386),
                lF = a.n(lB);
            let lU = (e) => {
                    let { children: t } = e,
                        {
                            settings: { isMobile: a, browserInfo: i },
                        } = (0, N.g)();
                    return a || i.isTablet
                        ? (0, h.jsx)(ed.HL, { variant: 'span', size: 'm', className: lF().benefitLabelMobile, children: t })
                        : (0, h.jsx)(ed.DZ, { variant: 'h2', size: 'm', className: lF().benefitLabelDesktop, children: t });
                },
                lV = () => {
                    let {
                            settings: { isMobile: e, browserInfo: t },
                        } = (0, N.g)(),
                        { formatMessage: a } = (0, q.A)(),
                        i = a(e || t.isTablet ? { id: 'paywall.music-benefit-all-in-one-mobile' } : { id: 'paywall.music-benefit-all-in-one-desktop' }, {
                            br: '\n',
                            nbsp: '\xa0',
                        });
                    return (0, h.jsxs)('ul', {
                        className: lF().benefits,
                        children: [
                            (0, h.jsxs)('li', {
                                className: lF().benefit,
                                children: [
                                    (0, h.jsx)(tF._V, {
                                        className: lF().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad41840fb42546cc35e13/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad43c40fb42546cc35e15/orig',
                                    }),
                                    (0, h.jsx)(lU, { children: (0, h.jsx)(eJ.A, { id: 'paywall.music-benefit-audio', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: (0, ew.$)(lF().benefit, lF().benefit_recommendation),
                                children: [
                                    (0, h.jsx)(tF._V, {
                                        className: lF().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.693ad52e40fb42546cc35e1a/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.693ad53793461475f95b4f50/orig',
                                    }),
                                    (0, h.jsx)(lU, { children: (0, h.jsx)(eJ.A, { id: 'paywall.music-benefit-recommendation', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: lF().benefit,
                                children: [
                                    (0, h.jsx)(tF._V, {
                                        className: lF().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad56040fb42546cc35e1c/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/2413828/img.693ad56640fb42546cc35e1e/orig',
                                    }),
                                    (0, h.jsx)(lU, { children: (0, h.jsx)(eJ.A, { id: 'paywall.music-benefit-without-network', values: { nbsp: '\xa0' } }) }),
                                ],
                            }),
                            (0, h.jsxs)('li', {
                                className: lF().benefit,
                                children: [
                                    (0, h.jsx)(tF._V, {
                                        className: lF().benefitLogo,
                                        src: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad56e621a600def9091d8/orig',
                                        srcSet: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.693ad57632413276cc433bf8/orig',
                                    }),
                                    (0, h.jsx)(lU, { children: i }),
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
                        l = (0, tq.j)(),
                        r = (0, t8.usePathname)(),
                        s = !a.isTouch && (r === lb.Z.pay.href || i.freemiumCollectionBarrier);
                    return (0, h.jsxs)('section', {
                        className: (0, ew.$)(lF().root, t),
                        'data-test-id': $.e8.paywall.PAYWALL_TOP_SECTION,
                        children: [
                            (0, h.jsxs)('div', {
                                className: lF().main,
                                children: [
                                    (0, h.jsx)(G.I, { variant: 'musicLogoCenter'.concat(l), className: (0, ew.$)(lF().logo, lF()['logo_'.concat(l.toLowerCase())]) }),
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'xxxl',
                                        weight: 'bold',
                                        className: lF().title,
                                        children: (0, h.jsx)(eJ.A, { id: 'paywall.music-benefits-title', values: { br: '\n', nbsp: '\xa0' } }),
                                    }),
                                    (0, h.jsx)(lV, {}),
                                    (0, h.jsx)(iR, { className: lF().buySubscriptionBlock, shouldShowFixed: !0 }),
                                    s &&
                                        (0, h.jsx)(ix.N, {
                                            className: lF().goHomeLink,
                                            href: '/',
                                            children: (0, h.jsx)(ed.HL, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                children: (0, h.jsx)(eJ.A, { id: 'navigation.go-home' }),
                                            }),
                                        }),
                                ],
                            }),
                            (0, h.jsx)(ig, {
                                'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                children: (0, h.jsx)(tF._V, {
                                    src: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb31b8fcfeb05fbb439da/orig',
                                    srcSet: 'https://avatars.mds.yandex.net/get-music-misc/49997/img.68eeb33c5566813399938412/orig',
                                    fit: 'contain',
                                    className: lF().moreInfoChildren,
                                    'aria-hidden': !0,
                                    'data-test-id': $.e8.paywall.PAYWALL_MORE_INFO_LINK,
                                }),
                            }),
                        ],
                    });
                },
                lW = { family_offer: (0, h.jsx)(lD, {}), default: (0, h.jsx)(lO, {}) },
                lK = () => {
                    var e;
                    let t = lv(),
                        { experiments: a } = (0, N.g)(),
                        i = (null == (e = a.getExperiment(k.z.WebNextPaywallTopSection)) ? void 0 : e.group) || 'default';
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            t ? (0, h.jsx)(lz, {}) : lW[i] || lW.default,
                            (0, h.jsx)(iT, { className: az().section }),
                            (0, h.jsx)(iv, { className: az().section }),
                            (0, h.jsx)(lC, { className: az().section }),
                            (0, h.jsx)(ik, { className: az().section }),
                            (0, h.jsx)(lA, { className: az().section }),
                            (0, h.jsx)(a9, { className: az().section_faq, variant: aF.RU }),
                            (0, h.jsx)(ii, { variant: aF.RU }),
                        ],
                    });
                };
            var lH = a(65480),
                lY = a.n(lH);
            let lq = (e) => {
                    let { className: t, variant: a = aF.RU } = e,
                        i = (0, tq.j)();
                    return (0, h.jsx)('div', {
                        'data-test-id': $.e8.paywall.MOBILE_PAYWALL_BOOKS_SECTION,
                        children: (0, h.jsx)(i$, {
                            className: t,
                            contentClassName: lY()['content_'.concat(a)],
                            heading: (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(G.I, { variant: 'yandexBooks'.concat(i), className: lY()['logo_'.concat(i.toLocaleLowerCase())] }),
                                    (0, h.jsx)(tU.q, {
                                        children: (0, h.jsx)(ed.DZ, {
                                            variant: 'h2',
                                            children: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-title', values: { nbsp: '\xa0' } }),
                                        }),
                                    }),
                                ],
                            }),
                            content: (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(iH, {
                                        className: lY().card,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-switch-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/69699/img.68c0128ad8f3372f64a885b4/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28052/img.68c012b2fbed8f7a98fb1441/orig',
                                    }),
                                    (0, h.jsx)(iH, {
                                        className: lY().card,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-read-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6ac99ed792c3f4a135afd/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/28592/img.66f6ac924e6e980968aa8463/orig',
                                    }),
                                    (0, h.jsx)(iH, {
                                        className: lY().card,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-download-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/40584/img.66f6aca698264a4b59f3a7be/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.66f6ac9fcaf72c4bc9eaeaab/orig',
                                    }),
                                    (0, h.jsx)(iH, {
                                        className: lY().card,
                                        text: (0, h.jsx)(eJ.A, { id: 'paywall.books-part-benefit-speed-mobile', values: { nbsp: '\xa0' } }),
                                        imageSrc: 'https://avatars.mds.yandex.net/get-music-misc/30221/img.68c01296fbed8f7a98fb143c/orig',
                                        image2xSrc: 'https://avatars.mds.yandex.net/get-music-misc/70850/img.68c012bbd8f3372f64a885b9/orig',
                                    }),
                                ],
                            }),
                        }),
                    });
                },
                l$ = { family_offer: (0, h.jsx)(lD, {}), default: (0, h.jsx)(lO, {}) },
                lQ = () => {
                    var e;
                    let t = lv(),
                        { experiments: a } = (0, N.g)(),
                        i = (null == (e = a.getExperiment(k.z.WebNextPaywallTopSection)) ? void 0 : e.group) || 'default';
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            t ? (0, h.jsx)(lz, {}) : l$[i] || l$.default,
                            (0, h.jsx)(i8, { className: az().section }),
                            (0, h.jsx)(i1, { className: az().section }),
                            (0, h.jsx)(lq, { className: az().section }),
                            (0, h.jsx)(i5, { className: az().section }),
                            (0, h.jsx)(a9, { className: az().section_faq, variant: aF.RU }),
                            (0, h.jsx)(ii, { variant: aF.RU }),
                        ],
                    });
                },
                lG = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return (0, h.jsx)('div', { className: lm().root, children: e ? (0, h.jsx)(lQ, {}) : (0, h.jsx)(lK, {}) });
                }),
                lZ = { [aF.RU]: (0, h.jsx)(lG, {}), [aF.BY]: (0, h.jsx)(ll, {}), [aF.OTHER]: (0, h.jsx)(lu, {}) },
                lX = [tW.R.BLOCK_1, tW.R.BLOCK_2, tW.R.BOTTOM_BUTTON],
                lJ = (0, C.PA)((e) => {
                    let { useOverlayScroll: t = !0 } = e,
                        { user: a } = (0, N.g)(),
                        i = (0, aD.j)(),
                        l = (0, tb.L)(() =>
                            (0, h.jsx)('div', {
                                'data-buy-subscription-block-portal': !0,
                                className: az().root,
                                'data-test-id': $.e8.paywall.PAYWALL,
                                children: lZ[((e) => (e && aU[e]) || aF.OTHER)(a.account.data.geoRegionIso)],
                            }),
                        ),
                        r = (0, A.useMemo)(
                            () => (i.isContextDefined ? l : (0, h.jsx)(tV.r, { page: tz.l.MUSIC_PAYWALL_SCREEN, places: lX, children: l })),
                            [i.isContextDefined, l],
                        );
                    return t ? (0, h.jsx)(aR.C, { className: (0, ew.$)(az().overlayScroll, { [az().overlayScroll_desktop]: aO.NN }), children: r }) : r;
                });
            var l0 = a(86889),
                l1 = a.n(l0);
            let l2 = (0, C.PA)(() => {
                let { paywall: e } = (0, N.g)(),
                    { formatMessage: t } = (0, q.A)(),
                    a = (0, aw.e)(),
                    i = e.freemiumCollectionBarrier,
                    l = (0, f.c)((t, a) => {
                        (null == a || a.preventDefault(), e.onOpenChange(t));
                    });
                return (
                    (0, A.useEffect)(() => {
                        e.modal.isOpened && aO.NN && (null == a || a.pause());
                    }, [e.modal.isOpened, a]),
                    (0, h.jsxs)(T.a, {
                        open: e.modal.isOpened,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        onClose: i ? void 0 : e.closeModal,
                        onOpenChange: l,
                        closeOnOutsidePress: !1,
                        escapeKey: !i,
                        className: l1().root,
                        contentClassName: l1().content,
                        overlayColor: 'full',
                        'data-test-id': $.e8.paywallModal.PAYWALL_MODAL,
                        children: [
                            !i &&
                                (0, h.jsx)('header', {
                                    className: l1().header,
                                    children: (0, h.jsx)(Q.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                        className: l1().closeButton,
                                        onClick: e.closeModal,
                                        'aria-label': t({ id: 'interface-actions.close' }),
                                        'data-test-id': $.e8.paywallModal.PAYWALL_MODAL_CLOSE_BUTTON,
                                    }),
                                }),
                            (0, h.jsx)(lJ, {}),
                        ],
                    })
                );
            });
            var l4 = a(32353),
                l8 = a(85838),
                l3 = a(92644),
                l6 = a(12670),
                l5 = a(59304),
                l9 = a(7628),
                l7 = a(71660),
                re = a.n(l7);
            let rt = () =>
                (0, h.jsx)(l5.$, {
                    message: (0, h.jsx)(ed.HL, {
                        className: re().text,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, h.jsx)(eJ.A, { id: 'onboarding.authorize-to-listen-full', values: { br: '\n', nbsp: ' ' } }),
                    }),
                    withDefaultCloseButton: !1,
                    closeButton: (0, h.jsx)(l9.H, {
                        className: re().loginButton,
                        variant: 'text',
                        size: 'xxs',
                        withRipple: !1,
                        buttonText: (0, h.jsx)(eJ.A, { id: 'authorization.enter-button' }),
                    }),
                });
            var ra = a(39270),
                ri = a.n(ra);
            let rl = (0, C.PA)((e) => {
                    let { closeToast: t } = e,
                        {
                            paywall: { modal: a },
                        } = (0, N.g)(),
                        i = (0, A.useCallback)(() => {
                            (a.open(), null == t || t());
                        }, [a, t]);
                    return (0, h.jsx)(l5.$, {
                        message: (0, h.jsx)(ed.HL, {
                            className: ri().text,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, h.jsx)(eJ.A, { id: 'onboarding.try-plus-to-listen-full', values: { br: '\n', nbsp: ' ' } }),
                        }),
                        cover: (0, h.jsx)(G.I, { className: ri().icon, variant: 'plusColor' }),
                        coverRadius: 'round',
                        coverClassName: (0, ew.$)(ri().cover, ri().important),
                        withDefaultCloseButton: !1,
                        closeButton: (0, h.jsx)(Q.$, {
                            className: ri().tryButton,
                            variant: 'text',
                            color: 'primary',
                            size: 'xxs',
                            onClick: i,
                            withRipple: !1,
                            children: (0, h.jsx)(eJ.A, { id: 'payment.try-button' }),
                        }),
                    });
                }),
                rr = () => {
                    let { freePlayerAccess: e } = (0, N.g)(),
                        { notify: t } = (0, eo.l)();
                    (0, A.useEffect)(() => {
                        switch (e.shownRestrictionModal) {
                            case l6.h.FullscreenSubscription:
                                t((0, h.jsx)(rl, {}), { containerId: en.u.FULLSCREEN_INFO });
                                break;
                            case l6.h.FullscreenUnauthorized:
                                t((0, h.jsx)(rt, {}), { containerId: en.u.FULLSCREEN_INFO });
                                break;
                            default:
                                return;
                        }
                        e.hideRestrictionModal();
                    }, [e, e.shownRestrictionModal, t]);
                };
            var rs = a(53281),
                rn = a.n(rs),
                ro = a(52456),
                rc = a(5866),
                rd = a(16208),
                ru = a(48215),
                r_ = a(15232),
                rm = a(85585);
            let rp = (0, A.createContext)({ difference: 0, isSingleTrackSwitch: !1 }),
                rv = () => (0, A.useContext)(rp);
            var rx = a(80380),
                rh = a.n(rx),
                rC = a(47618);
            let ry = (0, C.PA)((e) => {
                let { children: t } = e,
                    {
                        fullscreenPlayer: {
                            playQueue: { itemsKeys: a, isDragAndDropEnabled: i },
                        },
                    } = (0, N.g)();
                return i ? (0, h.jsx)(rC.gB, { items: a, strategy: rC._G, children: t }) : t;
            });
            var rg = a(79546),
                rA = a(26401);
            let rb = (e) => {
                let t = (0, aw.e)(),
                    {
                        fullscreenPlayer: {
                            playQueue: { trackMap: a },
                        },
                    } = (0, N.g)(),
                    i = null == t ? void 0 : t.state.queueState.entityList.value,
                    l = null == i ? void 0 : i[e];
                if (!l) return null;
                let {
                        context: { data: r },
                    } = l,
                    s = a.get(String(l.entity.data.meta.id));
                return s ? { track: s, playContextParams: { contextData: r, queueParams: { index: e } } } : null;
            };
            var rf = a(80336),
                rT = a.n(rf);
            let rj = (0, C.PA)(
                    (0, A.forwardRef)((e, t) => {
                        let { children: a, 'data-index': i, className: l, ...r } = e,
                            { isDragging: s, listeners: n, setNodeRef: o, transform: c, transition: d, attributes: u } = (0, rC.gl)({ id: String(i) }),
                            _ = (0, A.useCallback)(
                                (e) => {
                                    (o(e), 'function' == typeof t && t(e));
                                },
                                [t, o],
                            ),
                            m = { transition: d, '--translate-y': c ? ''.concat(Math.round(c.y), 'px') : void 0 };
                        return (0, h.jsx)('div', {
                            ref: _,
                            'data-index': i,
                            style: m,
                            ...r,
                            className: (0, ew.$)(rT().root, l),
                            children: (0, h.jsx)('div', { ref: t, className: (0, ew.$)(rT().inner, { [rT().dragging]: s }), ...n, ...u, role: 'listitem', children: a }),
                        });
                    }),
                ),
                rN = (e) => {
                    let { index: t, isDragAndDropEnabled: a, blockRef: i, className: l, isRemoveAvailable: r, hideControls: s } = e,
                        n = (0, aw.e)(),
                        o = a && !s,
                        c = (0, A.useMemo)(() => {
                            let e = null == n ? void 0 : n.state.queueState.order.value.indexOf(t);
                            return 'number' == typeof e ? [e] : [];
                        }, [t, null == n ? void 0 : n.state.queueState.order.value]),
                        d = rb(t),
                        u = null == d ? void 0 : d.track,
                        _ = null == d ? void 0 : d.playContextParams,
                        m = (0, rA.i)(null != u ? u : null, rg.N.HIDE, c),
                        p = (0, f.c)(() => {
                            (m(), (null == i ? void 0 : i.current) && i.current.focus());
                        }),
                        v = (0, tb.L)(() =>
                            u && _
                                ? (0, h.jsx)(ez.K, {
                                      track: u,
                                      playContextParams: _,
                                      className: l,
                                      withDNDBlock: o,
                                      handleRemove: r ? p : void 0,
                                      withSecondaryColor: !0,
                                      hideControls: s,
                                  })
                                : null,
                        );
                    return v ? (o ? (0, h.jsx)(rj, { 'data-index': t, children: v }) : v) : null;
                };
            var rk = a(71716),
                rS = a.n(rk),
                rI = a(52073),
                rL = a(55211),
                rE = a(188),
                rM = a(27294),
                rP = a(21284),
                rO = a(93512),
                rw = a(67174),
                rR = a(20584),
                rD = a(6858),
                rB = a(49602),
                rF = a(99344);
            let rU = (e) => !!(e && 'object' == typeof e && ('playlistUuid' in e || 'playlistTitle' in e));
            var rV = (function (e) {
                return ((e.Artist = 'artist'), (e.Playlist = 'playlist'), (e.Album = 'album'), (e.Track = 'track'), e);
            })({});
            let rz = () => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            experiments: t,
                            sonataState: { entityMeta: a },
                            vibe: i,
                        } = (0, N.g)(),
                        l = (0, aw.e)(),
                        r = null == l ? void 0 : l.state.currentContext.value,
                        s = null == r ? void 0 : r.data.meta,
                        n = null == l ? void 0 : l.state.queueState.currentEntity.value,
                        o = null == a ? void 0 : a.mainArtist,
                        c = (null == r ? void 0 : r.data.type) === eU.K.Artist ? r.data.meta.artist : void 0,
                        d = (null == c ? void 0 : c.name) ? c : o,
                        u = null == a ? void 0 : a.mainAlbum,
                        _ = null == a ? void 0 : a.isPodcast,
                        m = (function () {
                            let e = (0, aw.e)(),
                                t = null == e ? void 0 : e.state.queueState.currentEntity.value;
                            return (0, A.useMemo)(
                                () =>
                                    (function (e) {
                                        if (!e) return { title: void 0, type: void 0, sourceContextType: void 0 };
                                        let t = e.data.sourceContextType;
                                        if ((0, rD.F)(e)) {
                                            let a = e.data.meta.title;
                                            if (a) return { title: a, type: eU.K.Album, sourceContextType: t };
                                        }
                                        if ((0, rF.K)(e)) {
                                            let a = e.data.meta.title;
                                            if (a) return { title: a, type: eU.K.Playlist, sourceContextType: t };
                                        }
                                        if ((0, rB.T)(e)) {
                                            var a;
                                            let i = null == (a = e.data.meta.artist) ? void 0 : a.name;
                                            if (i) return { title: i, type: eU.K.Artist, sourceContextType: t };
                                        }
                                        return { title: void 0, type: void 0, sourceContextType: t };
                                    })(null == t ? void 0 : t.sourceContext),
                                [null == t ? void 0 : t.sourceContext],
                            );
                        })(),
                        p = (0, tb.L)(() => {
                            if (m.type)
                                return (function (e) {
                                    let { sourceType: t, sourceContext: a } = e;
                                    if (a)
                                        switch (t) {
                                            case eU.K.Album: {
                                                if (!(0, rD.F)(a)) return;
                                                let e = a.data.meta.id;
                                                if (!e) return;
                                                let { href: t } = (0, rw.u)('/album/:albumId', { params: { albumId: String(e) } });
                                                return t;
                                            }
                                            case eU.K.Artist: {
                                                if (!(0, rB.T)(a)) return;
                                                let e = a.data.meta.id;
                                                if (!e) return;
                                                let { href: t } = (0, rw.u)('/artist/:artistId', { params: { artistId: String(e) } });
                                                return t;
                                            }
                                            case eU.K.Playlist: {
                                                if (!(0, rF.K)(a)) return;
                                                let e = a.data.meta.playlistUuid;
                                                if (!e) return;
                                                let { href: t } = (0, rw.u)('/playlists/:playlistUuid', { params: { playlistUuid: e } });
                                                return t;
                                            }
                                            default:
                                                return;
                                        }
                                })({ sourceType: m.type, sourceContext: null == n ? void 0 : n.sourceContext });
                            switch (null == r ? void 0 : r.data.type) {
                                case eU.K.Vibe:
                                    var e;
                                    return ((e, t) => {
                                        var a, i;
                                        let l = (0, rE.i)(t) ? (null == t ? void 0 : t.data.parentContext) : null,
                                            r = (0, rE.i)(t) ? (null == t ? void 0 : t.data.parentContextId) : null;
                                        if (l || r)
                                            switch (e) {
                                                case rV.Artist: {
                                                    let { href: e } = (0, rw.u)('/artist/:artistId', {
                                                        params: { artistId: (null != (a = null == l ? void 0 : l.data.meta.id) ? a : r) || '' },
                                                    });
                                                    return e;
                                                }
                                                case rV.Playlist: {
                                                    let e = null == l ? void 0 : l.data.meta,
                                                        t = rU(e) ? e.playlistUuid : r;
                                                    if (!t) return;
                                                    let { href: a } = (0, rw.u)('/playlists/:playlistUuid', { params: { playlistUuid: String(t) } });
                                                    return a;
                                                }
                                                case rV.Album: {
                                                    if (!(null == l ? void 0 : l.data.meta.id) && !r) return;
                                                    let { href: e } = (0, rw.u)('/album/:albumId', {
                                                        params: { albumId: (null != (i = null == l ? void 0 : l.data.meta.id) ? i : r) || '' },
                                                    });
                                                    return e;
                                                }
                                                case rV.Track: {
                                                    if (!r) return;
                                                    if (String(r).includes(':')) {
                                                        let [e, t] = String(r).split(':'),
                                                            { href: a } = (0, rw.u)('/album/:albumId/track/:trackId', { params: { albumId: e || '', trackId: t || '' } });
                                                        return a;
                                                    }
                                                    let { href: e } = (0, rw.u)('/track/:trackId', { params: { trackId: r } });
                                                    return e;
                                                }
                                                default:
                                                    return;
                                            }
                                    })(null == i || null == (e = i.meta) ? void 0 : e.stationType, r);
                                case eU.K.Artist: {
                                    if (!(null == d ? void 0 : d.id)) return;
                                    let { href: e } = (0, rw.u)('/artist/:artistId', { params: { artistId: String(d.id) } });
                                    return e;
                                }
                                case eU.K.Playlist: {
                                    if (!rU(s)) return;
                                    let { href: e } = (0, rw.u)('/playlists/:playlistUuid', { params: { playlistUuid: null == s ? void 0 : s.playlistUuid } });
                                    return e;
                                }
                                case eU.K.Album: {
                                    if (!(null == u ? void 0 : u.id)) return;
                                    let { href: e } = (0, rw.u)('/album/:albumId', { params: { albumId: u.id } });
                                    return e;
                                }
                                default:
                                    return;
                            }
                        }),
                        v = (0, tb.L)(() => {
                            if (m.title) return m.title;
                            switch (null == r ? void 0 : r.data.type) {
                                case eU.K.Vibe:
                                    var e, t;
                                    return ((e, t) => (t && e ? t : (0, h.jsx)(eJ.A, { id: 'entity-names.my-vibe' })))(
                                        null == i || null == (e = i.meta) ? void 0 : e.stationType,
                                        null == i || null == (t = i.meta) ? void 0 : t.title,
                                    );
                                case eU.K.Artist:
                                    return null == d ? void 0 : d.name;
                                case eU.K.Playlist:
                                    if (!rU(s)) return;
                                    return null == s ? void 0 : s.title;
                                case eU.K.Album:
                                    return null == u ? void 0 : u.title;
                                case eU.K.Various:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing' });
                                default:
                                    return (0, h.jsx)(eJ.A, { id: 'entity-names.my-vibe' });
                            }
                        }),
                        x = (0, tb.L)(() => {
                            if (m.type) {
                                let e = (function (e) {
                                    let { sourceType: t, sourceContext: a, sourceContextType: i } = e,
                                        l = (function (e) {
                                            switch (e) {
                                                case rR.h.SEARCH:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-search' });
                                                case rR.h.DOWNLOADED_TRACKS:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-downloads' });
                                                case rR.h.MUSIC_HISTORY:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-history' });
                                                case rR.h.MUSIC_HISTORY_SEARCH:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-history-search' });
                                                case rR.h.ARTIST_MY_COLLECTION:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-artist-collection' });
                                                case rR.h.ARTIST_FAMILIAR_FROM_WAVE:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-artist-wave' });
                                                default:
                                                    return;
                                            }
                                        })(i);
                                    if (l) return l;
                                    if (i === rR.h.BASED_ON_ENTITY_BY_DEFAULT || void 0 === i)
                                        switch (t) {
                                            case eU.K.Album:
                                                if ((0, rD.F)(a) && a.data.meta.type === eu._.PODCAST) return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-podcast' });
                                                return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-album' });
                                            case eU.K.Artist:
                                                return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-artist-popular-tracks' });
                                            case eU.K.Playlist:
                                                return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-playlist' });
                                        }
                                })({ sourceType: m.type, sourceContext: null == n ? void 0 : n.sourceContext, sourceContextType: m.sourceContextType });
                                if (e) return e;
                            }
                            switch (null == r ? void 0 : r.data.type) {
                                case eU.K.Vibe:
                                    var a, l;
                                    if (!t.checkExperiment(k.z.WebNextVibeDescription, 'on') || void 0 === (null == i || null == (a = i.meta) ? void 0 : a.description))
                                        return ((e, t) => {
                                            let a = (0, rE.i)(t) ? (null == t ? void 0 : t.data.parentContext) : null;
                                            switch (e) {
                                                case rV.Artist:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-my-wave-by-artist' });
                                                case rV.Playlist:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-my-wave-by-playlist' });
                                                case rV.Album:
                                                    if ((null == a ? void 0 : a.data.type) === eu._.PODCAST)
                                                        return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-my-wave-by-podcast' });
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-my-wave-by-album' });
                                                case rV.Track:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-my-wave-by-track' });
                                                default:
                                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing' });
                                            }
                                        })(null == i || null == (l = i.meta) ? void 0 : l.stationType, r);
                                    if (null == i ? void 0 : i.isMyVibe) return e({ id: 'play-queue.now-playing' });
                                    return e({ id: 'play-queue.now-playing-by-entity' }, { entity: null == i ? void 0 : i.meta.getDescription() });
                                case eU.K.Artist:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-artist-popular-tracks' });
                                case eU.K.Playlist:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-playlist' });
                                case eU.K.Album:
                                    if (_) return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-podcast' });
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.now-playing-from-album' });
                                default:
                                    return;
                            }
                        }),
                        C = (0, tb.L)(() => ((0, rM.p)(r) ? (0, h.jsx)(eJ.A, { id: 'entity-names.my-vibe' }) : v));
                    return {
                        url: p,
                        title: v,
                        subTitle: x,
                        vibeBlockTitle: C,
                        vibeBlockSubTitle: (0, tb.L)(() => {
                            switch (null == r ? void 0 : r.data.type) {
                                case eU.K.Artist:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.my-wave-by-artist' });
                                case eU.K.Playlist:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.my-wave-by-playlist' });
                                case eU.K.Album:
                                    return (0, h.jsx)(eJ.A, { id: 'play-queue.my-wave-by-album' });
                                default:
                                    return;
                            }
                        }),
                        vibeBlockAgent: (0, tb.L)(() => {
                            var e, t, a;
                            switch (null == r ? void 0 : r.data.type) {
                                case eU.K.Album:
                                    return (0, rO.K)({ animationUri: '', cover: { uri: r.data.meta.coverUri }, entity: { type: rP.h.ALBUM } });
                                case eU.K.Artist:
                                    return (0, rO.K)({
                                        animationUri: '',
                                        cover: { uri: null == (t = r.data.meta.artist) || null == (e = t.cover) ? void 0 : e.uri },
                                        entity: { type: rP.h.ARTIST },
                                    });
                                case eU.K.Playlist:
                                    return (0, rO.K)({
                                        animationUri: '',
                                        cover: { uri: null == (a = r.data.meta.cover) ? void 0 : a.uri },
                                        entity: { type: rP.h.PLAYLIST },
                                    });
                                case eU.K.Various:
                                    return (0, rO.K)({
                                        animationUri: '',
                                        cover: { uri: 'avatars.mds.yandex.net/get-music-misc/2419084/img.686688add03ee35062c02822/%%' },
                                        entity: { type: rP.h.TRACK },
                                    });
                            }
                        }),
                    };
                },
                rW = { src: '/_next/static/media/vibeCover.c55d574d.png' };
            var rK = a(82787),
                rH = a.n(rK);
            let rY = (0, C.PA)(() => {
                    let { experiments: e } = (0, N.g)(),
                        t = (0, aw.e)(),
                        { vibeBlockTitle: a, vibeBlockSubTitle: i, vibeBlockAgent: l } = rz(),
                        r = (0, A.useCallback)(
                            (e) => {
                                ((0, rI.P)(e, rH().ripple), null == t || t.moveForward());
                            },
                            [t],
                        ),
                        s = (0, tb.L)(() =>
                            e.checkExperiment(k.z.WebNextWaveAgentExperiment, 'on') && l
                                ? (0, h.jsx)(rL.n, { agent: l, shouldShowControl: !1 })
                                : (0, h.jsx)(tF._V, {
                                      src: rW.src,
                                      className: rH().vibeCover,
                                      fit: 'cover',
                                      'aria-hidden': !0,
                                      'data-test-id': $.e8.player.PLAY_QUEUE_VIBE_BLOCK_IMAGE,
                                  }),
                        );
                    return (0, h.jsxs)('div', {
                        className: rH().root,
                        onClick: r,
                        'data-test-id': $.e8.player.PLAY_QUEUE_VIBE_BLOCK,
                        children: [
                            s,
                            (0, h.jsxs)('div', {
                                children: [
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'div',
                                        size: 'm',
                                        className: rH().title,
                                        'data-test-id': $.e8.player.PLAY_QUEUE_VIBE_BLOCK_TITLE,
                                        children: a,
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'div',
                                        size: 'm',
                                        className: rH().vibeTitle,
                                        'data-test-id': $.e8.player.PLAY_QUEUE_VIBE_BLOCK_VIBE_TITLE,
                                        children: i,
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                rq = (0, C.PA)(() => {
                    var e;
                    let {
                            fullscreenPlayer: {
                                playQueue: { afterTracksIds: t, isVibeBlockShowed: a, isDragAndDropEnabled: i, currentIndex: l },
                            },
                            sonataState: { isVibeContext: r },
                        } = (0, N.g)(),
                        s = (0, aw.e)(),
                        n = null == s ? void 0 : s.state.queueState.order.value,
                        o = null != (e = null == s ? void 0 : s.state.queueState.livePlayableIndex.value) ? e : 0,
                        c = null == s ? void 0 : s.state.queueState.entityList.value,
                        { isMovingForward: d, isMovingBackward: u, difference: _, isSingleTrackSwitch: m } = rv(),
                        p = l - _,
                        v = (0, A.useId)(),
                        x = (0, A.useRef)(null);
                    return a || 0 !== t.length
                        ? (0, h.jsxs)('div', {
                              className: rS().root,
                              'data-test-id': $.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK,
                              children: [
                                  (0, h.jsx)(ed.HL, {
                                      variant: 'div',
                                      size: 'm',
                                      className: (0, ew.$)(rS().title, { [rS().title_withDnD]: i }),
                                      'data-test-id': $.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK_TITLE,
                                      children: (0, h.jsx)(eJ.A, { id: 'play-queue.next-in' }),
                                  }),
                                  (0, h.jsx)(ry, {
                                      children: (0, h.jsxs)('div', {
                                          tabIndex: 0,
                                          ref: x,
                                          className: (0, ew.$)(rS().animatedContent, {
                                              [rS().animatedContent_moveToTop]: d,
                                              [rS().animatedContent_moveFromTop]: u && !m,
                                              [rS().animatedContent_moveFromTopSingleTrack]: u && m,
                                          }),
                                          children: [
                                              t.map((e) => {
                                                  let t = ((e) => {
                                                      var t, a;
                                                      let { index: i, order: l, livePlayableIndex: r, isVibeContext: s, entityList: n } = e,
                                                          o = null != (a = null == l ? void 0 : l.indexOf(i)) ? a : -1,
                                                          c = !!(null == n || null == (t = n[i]) ? void 0 : t.sourceContext);
                                                      return s && o > r && !c;
                                                  })({ index: e, order: n, livePlayableIndex: o, isVibeContext: r, entityList: c });
                                                  return (null == n ? void 0 : n[p]) === e
                                                      ? (0, h.jsx)(
                                                            'div',
                                                            {
                                                                className: rS().prevTrack,
                                                                children: (0, h.jsx)(rN, { index: e, isDragAndDropEnabled: i, isRemoveAvailable: !0, hideControls: t }, e),
                                                            },
                                                            v,
                                                        )
                                                      : (0, h.jsx)(rN, { index: e, isDragAndDropEnabled: i, blockRef: x, isRemoveAvailable: !0, hideControls: t }, e);
                                              }),
                                              a && (0, h.jsx)(rY, {}),
                                          ],
                                      }),
                                  }),
                              ],
                          })
                        : (0, h.jsx)('div', { className: rS().root, 'data-test-id': $.e8.player.PLAY_QUEUE_AFTER_PLAYING_BLOCK });
                });
            var r$ = a(40258),
                rQ = a.n(r$);
            let rG = (0, C.PA)((e) => {
                    let { forwardRef: t, scrollToNowPlayingBlock: a } = e,
                        {
                            fullscreenPlayer: {
                                playQueue: { beforeTracksIds: i, isDragAndDropEnabled: l, currentIndex: r },
                            },
                        } = (0, N.g)(),
                        s = (0, aw.e)(),
                        n = null == s ? void 0 : s.state.queueState.order.value;
                    (0, A.useEffect)(() => {
                        a();
                        let e = new ResizeObserver(() => a());
                        return (
                            'function' != typeof t && (null == t ? void 0 : t.current) && e.observe(t.current),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, [t, a]);
                    let { isMovingForward: o, isMovingBackward: c, difference: d, isSingleTrackSwitch: u } = rv(),
                        _ = r - d,
                        m = (0, A.useId)();
                    return (0, h.jsx)('div', {
                        className: rQ().root,
                        ref: t,
                        children: (0, h.jsx)(ry, {
                            children: (0, h.jsx)('div', {
                                className: (0, ew.$)(rQ().animatedContent, {
                                    [rQ().animatedContent_moveToBottom]: c,
                                    [rQ().animatedContent_moveFromBottom]: o && !u,
                                    [rQ().animatedContent_moveFromBottomSingleTrack]: o && u,
                                }),
                                'data-test-id': $.e8.player.PLAY_QUEUE_BEFORE_PLAYING_BLOCK,
                                children:
                                    null == i
                                        ? void 0
                                        : i.map((e) =>
                                              (null == n ? void 0 : n[_]) === e
                                                  ? (0, h.jsx)(
                                                        'div',
                                                        {
                                                            className: rQ().prevTrack,
                                                            children: (0, h.jsx)(rN, { index: e, isDragAndDropEnabled: l, isRemoveAvailable: !0 }, e),
                                                        },
                                                        m,
                                                    )
                                                  : (0, h.jsx)(rN, { index: e, isDragAndDropEnabled: l, isRemoveAvailable: !0 }, e),
                                          ),
                            }),
                        }),
                    });
                }),
                rZ = (0, A.forwardRef)((e, t) => (0, h.jsx)(rG, { forwardRef: t, ...e }));
            var rX = a(45144),
                rJ = a(23577),
                r0 = a(408),
                r1 = a(11888),
                r2 = a.n(r1);
            let r4 = (e) => {
                    let { index: t } = e,
                        a = rb(t),
                        i = null == a ? void 0 : a.track,
                        l = null == a ? void 0 : a.playContextParams;
                    return i && l
                        ? (0, h.jsx)('div', {
                              className: r2().root,
                              children: (0, h.jsx)(ez.K, {
                                  track: i,
                                  playContextParams: l,
                                  draggingClassName: r2().dots,
                                  className: r2().noHoverItem,
                                  withDNDBlock: !0,
                                  isDragging: !0,
                                  withSecondaryColor: !0,
                              }),
                          })
                        : null;
                },
                r8 = (0, C.PA)((e) => {
                    let { children: t } = e,
                        {
                            fullscreenPlayer: {
                                playQueue: { isDragAndDropEnabled: a },
                            },
                        } = (0, N.g)(),
                        { activeId: i, handleDragStart: l, handleDragCancel: r, sensors: s } = (0, r0.Y)(),
                        n = (0, A.useCallback)((e) => {
                            let { active: t, over: a } = e;
                            if (!t.id || !(null == a ? void 0 : a.id)) return;
                        }, []),
                        o = (0, A.useMemo)(() => {
                            if (i)
                                return (0, iS.createPortal)(
                                    (0, h.jsx)(rX.Hd, { dropAnimation: { duration: 0 }, children: (0, h.jsx)(r4, { index: Number(i) }) }),
                                    window.document.body,
                                );
                        }, [i]);
                    return a
                        ? (0, h.jsxs)(rX.Mp, {
                              sensors: s,
                              collisionDetection: rX.fp,
                              onDragStart: l,
                              onDragEnd: n,
                              onDragCancel: r,
                              modifiers: [rJ.FN],
                              children: [t, o],
                          })
                        : t;
                });
            var r3 = a(41925),
                r6 = a(62214),
                r5 = a.n(r6);
            let r9 = (0, C.PA)(() => {
                let {
                        fullscreenPlayer: e,
                        sonataState: { isContextRepeatMode: t, isOneRepeatMode: a, shuffle: i },
                    } = (0, N.g)(),
                    { formatMessage: l } = (0, q.A)(),
                    { isDragAndDropEnabled: r } = e.playQueue,
                    { url: s, title: n, subTitle: o } = rz(),
                    c = (0, r3.C)({ onClick: e.close }),
                    d = (0, A.useMemo)(() => {
                        let e = (0, h.jsx)(ed.DZ, {
                            variant: 'h2',
                            size: 'm',
                            weight: 'bold',
                            lineClamp: 1,
                            className: (0, ew.$)(r5().heading, { [r5().heading_withOffset]: !o }),
                            'data-test-id': s ? void 0 : $.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                            children: n,
                        });
                        return s
                            ? (0, h.jsx)(ag.N, {
                                  className: r5().title,
                                  containerClassName: r5().linkContainer,
                                  textClassName: r5().linkText,
                                  icon: (0, h.jsx)(G.I, { className: r5().titleIcon, size: 'xs', variant: 'arrowRight' }),
                                  iconPosition: 'right',
                                  href: s,
                                  onClick: c,
                                  'data-test-id': $.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                                  children: e,
                              })
                            : e;
                    }, [c, o, n, s]),
                    u = (0, tb.L)(() => (t ? l({ id: 'play-queue.repeat-context' }) : a ? l({ id: 'play-queue.repeat-one' }) : i ? l({ id: 'play-queue.shuffle' }) : null));
                return (0, h.jsxs)('div', {
                    className: (0, ew.$)(r5().root, { [r5().root_withDnD]: r }),
                    children: [
                        (0, h.jsx)(ed.HL, {
                            variant: 'div',
                            size: 'm',
                            className: r5().subTitle,
                            'data-test-id': $.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_SUBTITLE,
                            children: o,
                        }),
                        d,
                        (0, h.jsx)(ed.HL, {
                            variant: 'div',
                            size: 'm',
                            className: r5().modeTitle,
                            'data-test-id': $.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK_MODE_TITLE,
                            children: u,
                        }),
                    ],
                });
            });
            var r7 = a(76252),
                se = a.n(r7);
            let st = (0, C.PA)(() => {
                    var e, t;
                    let { from: a } = (0, eW.f)(),
                        {
                            fullscreenPlayer: {
                                playQueue: { currentIndex: i, isDragAndDropEnabled: l },
                            },
                            sonataState: { entityMeta: r },
                        } = (0, N.g)(),
                        { isMovingForward: s, isMovingBackward: n } = rv(),
                        o = (0, aw.e)(),
                        c = null == o || null == (t = o.state.currentContext) || null == (e = t.value) ? void 0 : e.data;
                    if (!c || !r) return null;
                    let d = { contextData: { ...c, from: a }, queueParams: { index: i, entityId: r.id } };
                    return (0, h.jsxs)('div', {
                        className: se().root,
                        'data-test-id': $.e8.player.PLAY_QUEUE_NOW_PLAYING_BLOCK,
                        children: [
                            (0, h.jsx)(r9, {}),
                            (0, h.jsx)(ez.K, {
                                track: r,
                                playContextParams: d,
                                className: (0, ew.$)(se().track, se().important, {
                                    [se().track_withDnD]: l,
                                    [se().track_moveFromTop]: n,
                                    [se().track_moveFromBottom]: s,
                                }),
                                withSecondaryColor: !0,
                            }),
                        ],
                    });
                }),
                sa = () => {
                    let { style: e, contextValue: t } = (() => {
                            var e;
                            let {
                                    fullscreenPlayer: {
                                        playQueue: { updateTracks: t, hiddenTrackIds: a },
                                    },
                                } = (0, N.g)(),
                                i = (0, aw.e)(),
                                [l, r] = (0, A.useState)(),
                                s = (0, A.useRef)(void 0),
                                n = (0, A.useRef)(void 0),
                                o = (0, A.useRef)(void 0),
                                { state: c, handleDebouncedToggle: d } = (0, ro.F)({ delay: 600, throttleTimeout: 600 }),
                                { state: u, handleDebouncedToggle: _ } = (0, ro.F)({ delay: 600, throttleTimeout: 600 }),
                                m = (0, f.c)(() => {
                                    var e;
                                    let a = null == i ? void 0 : i.state.queueState.entityList.value,
                                        l = null == i ? void 0 : i.state.queueState.index.value,
                                        r = null == i ? void 0 : i.state.queueState.order.value,
                                        s = null == i || null == (e = i.state.currentContext.value) ? void 0 : e.data.type;
                                    a && 'number' == typeof l && r && s && t(a, l, r, s);
                                }),
                                p = (0, f.c)(() => {
                                    var e;
                                    let t = null == i ? void 0 : i.state.queueState.index.value,
                                        l = null == i || null == (e = i.state.currentContext.value) ? void 0 : e.data.type,
                                        c = s.current;
                                    if ('number' == typeof t && 'number' == typeof c) {
                                        let e = a.reduce((e, t) => (t < c ? e + 1 : e - 1), 0),
                                            i = t - c;
                                        o.current = i;
                                        let s = l !== n.current,
                                            u = 1 === Math.abs(i) ? i : i + e;
                                        i > 0 || s ? (d(), r(s ? 1 : u)) : i < 0 && (_(), r(u));
                                    }
                                    ((s.current = t), (n.current = l));
                                });
                            ((0, A.useEffect)(() => {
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
                                (0, A.useEffect)(() => {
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
                            let v = (0, A.useMemo)(() => {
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
                        a = (0, A.useRef)(null),
                        i = (0, A.useRef)(null),
                        { state: l, handleDebouncedToggle: r, reset: s } = (0, ro.F)({ delay: 1e4, throttleTimeout: 2e3 }),
                        n = (0, A.useCallback)(function () {
                            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 'instant';
                            if (i.current && a.current) {
                                let t = i.current.clientHeight;
                                a.current.scrollTo({ top: t, behavior: e });
                            }
                        }, []);
                    return (
                        (0, A.useEffect)(() => {
                            l || (n('smooth'), s());
                        }, [l, s, n]),
                        (0, A.useEffect)(() => {
                            let e = a.current;
                            return (
                                null == e || e.addEventListener('scroll', r),
                                () => {
                                    null == e || e.removeEventListener('scroll', r);
                                }
                            );
                        }, [r]),
                        (0, h.jsx)(r8, {
                            children: (0, h.jsx)(rp.Provider, {
                                value: t,
                                children: (0, h.jsx)('div', {
                                    className: rh().root,
                                    style: e,
                                    'data-test-id': $.e8.player.PLAY_QUEUE,
                                    children: (0, h.jsx)('div', {
                                        className: rh().content,
                                        ref: a,
                                        children: (0, h.jsxs)('div', {
                                            className: rh().scrollContent,
                                            children: [(0, h.jsx)(rZ, { ref: i, scrollToNowPlayingBlock: n }), (0, h.jsx)(st, {}), (0, h.jsx)(rq, {})],
                                        }),
                                    }),
                                }),
                            }),
                        })
                    );
                },
                si = (0, A.createContext)({});
            var sl = a(5276),
                sr = a.n(sl),
                ss = a(22666),
                sn = a.n(ss);
            let so = (0, C.PA)((e) => {
                let { className: t, icon: a } = e,
                    { sonataState: i } = (0, N.g)(),
                    l = (0, A.useCallback)(
                        (e) => {
                            let t = { animationDelay: ''.concat((e + 1) * 0.275, 's'), animationDuration: ''.concat(1.1, 's, ').concat(1.1, 's') };
                            return a
                                ? (0, A.cloneElement)(a, {
                                      className: (0, ew.$)(sn().element, sn().element_withIcon, { [sn().element_paused]: i.isPaused }),
                                      key: e,
                                      style: t,
                                  })
                                : (0, h.jsx)(
                                      'div',
                                      { className: (0, ew.$)(sn().element, sn().element_withDefaultElement, { [sn().element_paused]: i.isPaused }), style: t },
                                      e,
                                  );
                        },
                        [a, i],
                    );
                return (0, h.jsx)('div', { className: (0, ew.$)(sn().root, t), children: Array.from({ length: 4 }, (e, t) => l(t)) });
            });
            var sc = a(61758),
                sd = a(44361),
                su = a(39947),
                s_ = (function (e) {
                    return ((e.INTRO = 'intro'), (e.PREPARE = 'prepare'), (e.PLAYING = 'playing'), (e.OUTRO = 'outro'), e);
                })({}),
                sm = a(7123),
                sp = a(23474),
                sv = a.n(sp);
            let sx = (0, C.PA)(() => {
                var e, t, a;
                let { formatMessage: i } = (0, q.A)(),
                    {
                        fullscreenPlayer: { syncLyrics: l },
                    } = (0, N.g)();
                return (0, h.jsxs)('footer', {
                    className: sv().root,
                    children: [
                        l.hasWriters &&
                            (0, h.jsx)(ed.HL, {
                                className: sv().writers,
                                variant: 'div',
                                size: 'l',
                                weight: 'medium',
                                children: i({ id: 'entity-names.authors' }, { authors: null == (e = l.writers) ? void 0 : e.join(', ') }),
                            }),
                        (null == (t = l.major) ? void 0 : t.prettyName) &&
                            (0, h.jsx)(ed.HL, {
                                className: sv().major,
                                variant: 'div',
                                size: 'l',
                                weight: 'medium',
                                children: i({ id: 'entity-names.source' }, { source: null == (a = l.major) ? void 0 : a.prettyName }),
                            }),
                    ],
                });
            });
            var sh = a(37076),
                sC = a.n(sh);
            let sy = (e) => {
                // for PulseSync: BEGIN render timed word opacity for synchronized lyrics
                let { className: t, text: a, words: i, progressPosition: l, isActive: n } = e;
                if (!n || !Array.isArray(i) || !i.length)
                    return (0, h.jsx)('span', {
                        className: (0, ew.$)(sC().root, t),
                        children: a,
                    });
                return (0, h.jsx)('span', {
                    className: (0, ew.$)(sC().root, t),
                    children: i.map((e, t) => {
                        const a = typeof e.toSec === 'number' && e.toSec > e.fromSec ? e.toSec : e.fromSec;
                        const i = l < e.fromSec ? 0 : a <= e.fromSec || l >= a ? 1 : (l - e.fromSec) / (a - e.fromSec);
                        return (0, h.jsx)(
                            'span',
                            {
                                className: 'PulseSyncWordLyrics_word',
                                style: {
                                    opacity: 0.35 + 0.65 * Math.max(0, Math.min(1, i)),
                                },
                                children: e.text,
                            },
                            ''.concat(e.fromSec, ':').concat(e.toSec, ':').concat(t),
                        );
                    }),
                });
                // for PulseSync: END render timed word opacity for synchronized lyrics
            };
            var sg = a(68164),
                sA = a.n(sg);
            let sb = (0, C.PA)((e) => {
                var t, a;
                let { state: i, progressPosition: l, shouldShowScrolledLyrics: r, setProgressPosition: s } = e,
                    n = (0, aw.e)(),
                    o = (0, sd.Mn)(),
                    {
                        fullscreenPlayer: { syncLyrics: c },
                    } = (0, N.g)(),
                    d = (0, A.useCallback)(
                        (e) => (t) => {
                            r &&
                                (t.stopPropagation(),
                                s(e + 0.01),
                                null == n ||
                                    n.setProgress(e + 0.01).catch(() => {
                                        s(l);
                                    }));
                        },
                        [l, s, r, n],
                    ),
                    u = c.getActiveLineIndex(l);
                // for PulseSync: BEGIN read and subscribe to the word-sync lyrics preference
                const [pulseSyncWordSyncEnabled, setPulseSyncWordSyncEnabled] = (0, A.useState)(() => window.nativeSettings?.get('modSettings.lrclib.useWordSync') !== !1);
                (0, A.useEffect)(
                    () =>
                        window.musicDesktop?.pulsesync.settings.onChange?.((key, value) => {
                            if (key === 'modSettings.lrclib.useWordSync') setPulseSyncWordSyncEnabled(value !== !1);
                        }),
                    [],
                );
                // for PulseSync: END read and subscribe to the word-sync lyrics preference
                return (
                    ((e) => {
                        let t = (0, A.useRef)(0),
                            {
                                fullscreenPlayer: { syncLyrics: a },
                                sonataState: { contextId: i, contextType: l },
                            } = (0, N.g)();
                        (0, A.useEffect)(() => {
                            !a.hasLyricsViewed &&
                                null !== e &&
                                'visible' === document.visibilityState &&
                                (t.current++,
                                t.current >= 2 &&
                                    a.sendViews({
                                        contextId: i,
                                        contextType: l,
                                    }));
                        }, [e, i, l, a]);
                    })(u),
                    (0, A.useEffect)(() => {
                        if (!r) {
                            // for PulseSync: BEGIN update the synchronized lyrics scroll state
                            o.update();
                            // for PulseSync: END update the synchronized lyrics scroll state
                            if (((i === s_.INTRO || i === s_.PREPARE) && o.slideTo(0), i === s_.OUTRO)) {
                                var e;
                                o.slideTo(Number(null == (e = c.lines) ? void 0 : e.length));
                            }
                            null !== u && o.slideTo(u + 1);
                        }
                    }, [u, r, i, o, null == (t = c.lines) ? void 0 : t.length]),
                    null == (a = c.lines)
                        ? void 0
                        : a.map((e, t) => {
                              var a;
                              return (0, h.jsx)(
                                  sd.qr,
                                  {
                                      onClickCapture: d(e.fromSec),
                                      className: (0, ew.$)(sA().line, {
                                          [sA().line_last]: t === Number(null == (a = c.lines) ? void 0 : a.length) - 1 && !r,
                                          [sA().line_active]: t === u && !r,
                                      }),
                                      'data-test-id': $.e8.player.SYNC_LYRICS_LINE,
                                      // for PulseSync: BEGIN pass word timing and active-line state to lyric rendering
                                      children: (0, h.jsx)(sy, {
                                          text: e.text,
                                          words: e.words,
                                          progressPosition: l,
                                          isActive: pulseSyncWordSyncEnabled && t === u && !r,
                                      }),
                                      // for PulseSync: END pass word timing and active-line state to lyric rendering
                                  },
                                  e.key,
                              );
                          })
                );
            });
            sb.displayName = 'SwiperSlide';
            let sf = { forceToAxis: !0 },
                sT = (0, C.PA)(() => {
                    let {
                            fullscreenPlayer: { syncLyrics: e },
                            settings: { isMobile: t },
                        } = (0, N.g)(),
                        { progressPosition: a, setProgressPosition: i } = (() => {
                            var e;
                            let t = (0, aw.e)(),
                                [a, i] = (0, A.useState)(null != (e = null == t ? void 0 : t.state.playerState.progress.value.position) ? e : 0),
                                l = (0, A.useCallback)((e) => {
                                    i(e);
                                }, []);
                            return (
                                (0, A.useEffect)(() => {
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
                                state: (0, A.useMemo)(() => {
                                    let { startSec: e, endSec: i } = a;
                                    return e && e >= 3 && e - t > 0 && e - t <= 3 ? s_.PREPARE : e && e > t ? s_.INTRO : i && t > i ? s_.OUTRO : s_.PLAYING;
                                }, [t, a]),
                            };
                        })({ position: a }),
                        { scrollerClassName: r, footerClassName: s, counterClassName: n } = (0, A.useContext)(si),
                        { state: o, handleDebouncedToggle: c, reset: d } = (0, ro.F)({ delay: 3e3, throttleTimeout: 300 }),
                        { state: u, handleDebouncedToggle: _, reset: m } = (0, ro.F)({ delay: 3e3, throttleTimeout: 300 }),
                        p = (0, A.useCallback)(() => {
                            u || c();
                        }, [c, u]),
                        v = (0, A.useCallback)(() => {
                            (o && d(), _());
                        }, [_, d, o]),
                        x = (0, A.useCallback)(
                            (e) => {
                                switch (e.code) {
                                    case su.Y.KEY_L:
                                    case su.Y.KEY_J:
                                    case su.Y.ARROW_LEFT:
                                    case su.Y.ARROW_RIGHT:
                                        c();
                                }
                            },
                            [c],
                        ),
                        C = (0, A.useMemo)(() => (l === s_.PREPARE ? Math.ceil(Number(e.startSec) - a) : null), [a, l, e.startSec]),
                        y = (0, A.useMemo)(
                            () => (l === s_.PREPARE ? (0, h.jsx)(sy, { className: sA().counterLine, text: C }) : l === s_.INTRO ? (0, h.jsx)(so, {}) : null),
                            [C, l],
                        );
                    return (
                        ((e) => {
                            let { onSetProgressEventChange: t } = e,
                                a = (0, aw.e)();
                            (0, A.useEffect)(() => {
                                let e =
                                    null == a
                                        ? void 0
                                        : a.state.playerState.event.onChange((e) => {
                                              e === sm.Iu.SET_PROGRESS && t();
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [t, a]);
                        })({ onSetProgressEventChange: m }),
                        (0, A.useEffect)(
                            () => (
                                window.addEventListener('keydown', x),
                                () => {
                                    window.removeEventListener('keydown', x);
                                }
                            ),
                            [x],
                        ),
                        (0, A.useEffect)(
                            () => (
                                window.addEventListener('mousemove', p),
                                () => {
                                    window.removeEventListener('mousemove', p);
                                }
                            ),
                            [p],
                        ),
                        (0, h.jsxs)(sd.RC, {
                            className: (0, ew.$)(
                                sA().root,
                                { [sA()['root_'.concat(l)]]: !u, [sA().root_withVisibleUpperLyrics]: o, [sA().root_withVisibleScrolledLyrics]: u },
                                r,
                            ),
                            modules: [sc.FJ, sc.U1],
                            slidesPerView: 'auto',
                            spaceBetween: 32,
                            direction: 'vertical',
                            mousewheel: sf,
                            freeMode: !0,
                            onScroll: v,
                            onTouchMove: t ? v : void 0,
                            allowTouchMove: t,
                            children: [
                                (0, h.jsx)(sd.qr, { className: (0, ew.$)(sA().counter, n), children: y }),
                                (0, h.jsx)(sb, { setProgressPosition: i, shouldShowScrolledLyrics: u, state: l, progressPosition: a }),
                                (0, h.jsx)(sd.qr, { className: s, children: (0, h.jsx)(sx, {}) }),
                            ],
                        })
                    );
                }),
                sj = (0, C.PA)((e) => {
                    let { className: t, counterClassName: a, footerClassName: i, scrollerClassName: l, contentClassName: r, loaderClassName: s } = e,
                        n = (0, A.useRef)(null),
                        // for PulseSync: BEGIN access the player runtime for next-track lyrics prefetch
                        sonataRuntimeState = (0, aw.e)(),
                        // for PulseSync: END access the player runtime for next-track lyrics prefetch
                        {
                            sonataState: { entityMeta: o },
                            // for PulseSync: BEGIN access the synchronized lyrics model and automatic hiding action
                            fullscreenPlayer: { syncLyrics: c, autoHideSyncLyrics: d },
                            // for PulseSync: END access the synchronized lyrics model and automatic hiding action
                        } = (0, N.g)();
                    // for PulseSync: BEGIN load, prefetch and auto-hide synchronized lyrics per track
                    (0, A.useEffect)(() => {
                        const trackId = null == o ? void 0 : o.id;
                        const nativeAvailable =
                            (null == o ? void 0 : o.isSyncLyricsAvailable) ||
                            (null == o ? void 0 : o.isSyncLyricsAvailableWithOfflineFeature) ||
                            (null == o ? void 0 : o.hasSyncLyrics);
                        let lrclibEnabled = !0;
                        try {
                            lrclibEnabled = window.nativeSettings?.get('modSettings.lrclib.useText') !== !1;
                        } catch (_error) {}
                        if (
                            trackId &&
                            !(null == o ? void 0 : o.isNonMusic) &&
                            c.currentTrackId !== trackId &&
                            (nativeAvailable || lrclibEnabled || o.trackSource === 'UGC')
                        ) {
                            c.getData(trackId);
                        }
                        c.prefetchNextTrack(sonataRuntimeState);
                    }, [
                        null == o ? void 0 : o.id,
                        null == o ? void 0 : o.isSyncLyricsAvailable,
                        null == o ? void 0 : o.isSyncLyricsAvailableWithOfflineFeature,
                        null == o ? void 0 : o.hasSyncLyrics,
                        null == o ? void 0 : o.isNonMusic,
                        null == o ? void 0 : o.trackSource,
                        c.currentTrackId,
                        c,
                        sonataRuntimeState,
                    ]);
                    (0, A.useEffect)(() => {
                        const trackId = null == o ? void 0 : o.id;
                        if (!trackId || String(c.currentTrackId) !== String(trackId) || c.isLoadingForTrack(trackId)) return;
                        if (c.isRejected || c.hasInvalidLyrics) d(trackId);
                    }, [null == o ? void 0 : o.id, c.currentTrackId, c.isLoading, c.isRejected, c.hasInvalidLyrics, c.lines, c, d]);
                    let u = (0, A.useMemo)(() => {
                            const trackId = null == o ? void 0 : o.id;
                            if (trackId && c.hasLyricsForTrack(trackId))
                                return (0, h.jsx)(sT, {
                                    key: String(trackId),
                                });
                            if (trackId && c.isLoadingForTrack(trackId))
                                return (0, h.jsx)(so, {
                                    className: s,
                                });
                            if (c.isRejected || c.hasInvalidLyrics) return null;
                            return (0, h.jsx)(so, {
                                className: s,
                            });
                        }, [null == o ? void 0 : o.id, c.currentTrackId, c.lines, c.isLoading, c.isResolved, c.isRejected, c.hasInvalidLyrics, s, c]),
                        _ = (0, A.useMemo)(
                            () => ({
                                counterClassName: a,
                                scrollerClassName: l,
                                footerClassName: i,
                            }),
                            [a, i, l],
                        );
                    // for PulseSync: END load, prefetch and auto-hide synchronized lyrics per track
                    return (0, h.jsx)(si.Provider, {
                        value: _,
                        children: (0, h.jsx)('div', {
                            ref: n,
                            className: (0, ew.$)(sr().root, t),
                            children: (0, h.jsx)('div', {
                                className: (0, ew.$)(sr().content, r),
                                'data-test-id': $.e8.player.SYNC_LYRICS_CONTENT,
                                children: u,
                            }),
                        }),
                    });
                });
            var sN = a(17743),
                sk = a(64014),
                sS = a(64546),
                sI = a(81883),
                sL = a(66022),
                sE = a.n(sL);
            let sM = (0, C.PA)((e) => {
                    let {
                            className: t,
                            variant: a = 'text',
                            iconSize: i,
                            iconClassName: l,
                            withRipple: r = !1,
                            size: s = 's',
                            forwardRef: n,
                            children: o,
                            color: c,
                            disabled: d = !1,
                        } = e,
                        { formatMessage: u } = (0, q.A)(),
                        {
                            fullscreenPlayer: { isPlayQueueMode: _, hidePlayQueue: m, showPlayQueue: p },
                        } = (0, N.g)(),
                        v = (0, A.useCallback)(() => (_ ? m() : p()), [m, _, p]),
                        { scaleAnimation: x, unscaleAnimation: C, handleAnimationEnd: y, handleClick: g } = (0, sI.C)({ shouldStartFromUnscale: _, onClick: v });
                    return (0, h.jsx)(Q.$, {
                        className: (0, ew.$)(sE().root, { [sE().animation_scaled]: x, [sE().animation_unscaled]: C }, t),
                        color: c,
                        onAnimationEnd: y,
                        withRipple: r,
                        variant: a,
                        size: s,
                        radius: 'xxxl',
                        'aria-label': u({ id: 'play-queue.title' }),
                        'aria-pressed': _,
                        onClick: g,
                        icon: (0, h.jsx)(G.I, { size: i, className: (0, ew.$)(sE().icon, l, { [sE().icon_active]: _ }), variant: 'playQueue' }),
                        ref: n,
                        disabled: d,
                        'data-test-id': $.e8.player.FULLSCREEN_PLAYER_QUEUE_BUTTON,
                        children: o,
                    });
                }),
                sP = (0, A.forwardRef)((e, t) => (0, h.jsx)(sM, { forwardRef: t, ...e }));
            var sO = a(6252),
                sw = a.n(sO);
            let sR = (0, C.PA)((e) => {
                    let {
                            className: t,
                            variant: a = 'text',
                            iconSize: i,
                            iconClassName: l,
                            withRipple: r = !1,
                            size: s = 's',
                            forwardRef: n,
                            children: o,
                            color: c,
                            disabled: d = !1,
                        } = e,
                        { formatMessage: u } = (0, q.A)(),
                        {
                            fullscreenPlayer: { isSyncLyricsMode: _, hideSyncLyrics: m, showSyncLyrics: p },
                        } = (0, N.g)(),
                        v = (0, A.useCallback)(() => (_ ? m() : p()), [m, _, p]),
                        { scaleAnimation: x, unscaleAnimation: C, handleAnimationEnd: y, handleClick: g } = (0, sI.C)({ shouldStartFromUnscale: _, onClick: v }),
                        b = ''.concat(u({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(u({ id: 'warning-messages.can-break-accessibility' }));
                    return (0, h.jsx)(Q.$, {
                        className: (0, ew.$)(sw().root, { [sw().animation_scaled]: x, [sw().animation_unscaled]: C }, t),
                        color: c,
                        onAnimationEnd: y,
                        withRipple: r,
                        variant: a,
                        size: s,
                        radius: 'xxxl',
                        'aria-label': b,
                        'aria-pressed': _,
                        onClick: g,
                        icon: (0, h.jsx)(G.I, { size: i, className: (0, ew.$)(sw().icon, l, { [sw().icon_active]: _ }), variant: 'syncLyrics' }),
                        ref: n,
                        disabled: d,
                        'data-test-id': $.e8.player.PLAYERBAR_DESKTOP_SYNC_LYRICS_BUTTON,
                        children: o,
                    });
                }),
                sD = (0, A.forwardRef)((e, t) => (0, h.jsx)(sR, { forwardRef: t, ...e }));
            var sB = a(18888),
                sF = a.n(sB);
            let sU = (0, C.PA)(() => {
                var e;
                let [t, a] = (0, A.useState)(!1),
                    // for PulseSync: BEGIN access synchronized lyrics auto-hide and restore actions
                    {
                        sonataState: i,
                        user: l,
                        fullscreenPlayer: { syncLyrics: syncLyricsModel, autoHideSyncLyrics, restoreSyncLyricsForTrack },
                    } = (0, N.g)(),
                    // for PulseSync: END access synchronized lyrics auto-hide and restore actions
                    { entityMeta: r } = i,
                    { handleDebouncedToggle: s } = (0, ro.F)({
                        delay: 1500,
                        throttleTimeout: 300,
                    }),
                    n = i.canSpeed && ((null == r ? void 0 : r.isNonMusic) || (null == r || null == (e = r.mainAlbum) ? void 0 : e.isNonMusic)),
                    o = (0, e3.K)(r),
                    c = (0, A.useCallback)((e) => {
                        e.stopPropagation();
                    }, []),
                    d = (0, tb.L)(() => {
                        if ((null == r || !r.isRemoved) && (null == r ? void 0 : r.isAvailable))
                            return (0, h.jsx)(e8._, {
                                track: r,
                                open: t,
                                onOpenChange: a,
                                placement: 'left',
                                icon: (0, h.jsx)(G.I, {
                                    variant: 'more',
                                    size: 'm',
                                }),
                                className: (0, ew.$)(sF().menuButton, {
                                    [sF().menuButton_active]: t,
                                }),
                                wrapperClassName: sF().menuWrapper,
                                onClick: c,
                                size: 'l',
                                'data-test-id': $.e8.player.FULLSCREEN_PLAYER_CONTEXT_MENU_BUTTON,
                            });
                    }),
                    // for PulseSync: BEGIN restore synchronized lyrics when a new track has valid lyrics
                    restoreTrackId = null == r ? void 0 : r.id,
                    restoreSyncLyricsEffect =
                        ((0, A.useEffect)(() => {
                            if (!restoreTrackId || String(syncLyricsModel.currentTrackId) !== String(restoreTrackId) || syncLyricsModel.isLoadingForTrack(restoreTrackId))
                                return;
                            if (syncLyricsModel.isRejected || syncLyricsModel.hasInvalidLyrics) {
                                autoHideSyncLyrics(restoreTrackId);
                                return;
                            }
                            if (syncLyricsModel.hasLyricsForTrack(restoreTrackId)) restoreSyncLyricsForTrack(restoreTrackId);
                        }, [
                            restoreTrackId,
                            syncLyricsModel.currentTrackId,
                            syncLyricsModel.lines,
                            syncLyricsModel.isLoading,
                            syncLyricsModel.isRejected,
                            syncLyricsModel.hasInvalidLyrics,
                            syncLyricsModel.isResolved,
                            syncLyricsModel,
                            autoHideSyncLyrics,
                            restoreSyncLyricsForTrack,
                        ]),
                        null),
                    // for PulseSync: END restore synchronized lyrics when a new track has valid lyrics
                    // for PulseSync: BEGIN refresh synchronized lyrics availability when model state changes
                    u = (0, A.useMemo)(() => {
                        // for PulseSync: BEGIN include cached fallback results in synchronized lyrics availability
                        const trackId = null == r ? void 0 : r.id;
                        const syncLyricsAvailable =
                            (null == r ? void 0 : r.isSyncLyricsAvailable) ||
                            (null == r ? void 0 : r.isSyncLyricsAvailableWithOfflineFeature) ||
                            (null == r ? void 0 : r.hasSyncLyrics) ||
                            (trackId && syncLyricsModel.hasLyricsForTrack(trackId));
                        if (syncLyricsAvailable)
                            return (0, h.jsx)(sD, {
                                className: sF().syncLyricsButton,
                                iconSize: 'm',
                                size: 'l',
                                variant: 'default',
                                color: 'secondary',
                                disabled: !l.isAuthorized,
                            });
                        // for PulseSync: END include cached fallback results in synchronized lyrics availability
                    }, [
                        null == r ? void 0 : r.id,
                        null == r ? void 0 : r.isSyncLyricsAvailable,
                        null == r ? void 0 : r.isSyncLyricsAvailableWithOfflineFeature,
                        null == r ? void 0 : r.hasSyncLyrics,
                        syncLyricsModel.currentTrackId,
                        syncLyricsModel.lines,
                        syncLyricsModel.isResolved,
                        l.isAuthorized,
                    ]);
                // for PulseSync: END refresh synchronized lyrics availability when model state changes
                return (
                    (0, A.useEffect)(
                        () => (
                            window.addEventListener('mousemove', s),
                            () => {
                                window.removeEventListener('mousemove', s);
                            }
                        ),
                        [s],
                    ),
                    (0, h.jsxs)('div', {
                        className: (0, ew.$)(sF().root, {
                            [sF().root_visible]: t,
                        }),
                        children: [
                            (0, h.jsx)(sP, {
                                className: sF().playQueueButton,
                                iconSize: 'm',
                                size: 'l',
                                variant: 'default',
                                color: 'secondary',
                                disabled: !l.isAuthorized,
                            }),
                            (0, h.jsx)(sN.$, {
                                className: sF().sonataControls,
                                isMobile: !1,
                                entityMeta: r,
                                isFullscreen: !0,
                            }),
                            d,
                            u,
                            (0, h.jsxs)('div', {
                                className: sF().bottomRightButtonsWrapper,
                                children: [
                                    n &&
                                        (0, h.jsx)(sk.i, {
                                            className: sF().speedButton,
                                            size: 'l',
                                            iconSize: 'm',
                                            isIconCentered: !0,
                                        }),
                                    (0, h.jsx)(sS.WithOffline, {
                                        fallback: (0, h.jsx)(tt.c, {
                                            className: sF().likeButton,
                                            isLiked: null == r ? void 0 : r.isLiked,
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
            var sV = a(7555),
                sz = a(81877),
                sW = a(32468),
                sK = a.n(sW);
            let sH = (e) => {
                let { className: t, children: a, coverUri: i } = e;
                return (0, h.jsxs)(sV.t, {
                    radius: 'm',
                    className: (0, ew.$)(sK().root, t),
                    'data-test-id': $.e8.player.FULLSCREEN_PLAYER_POSTER_CONTENT,
                    children: [(0, h.jsx)(sz.B, { className: sK().cover, src: i, size: 400, fit: 'cover', withAvatarReplace: !0 }), a],
                });
            };
            var sY = a(18340),
                sq = a.n(sY);
            let s$ = {
                    enter: sq().additionalContent_enter,
                    enterActive: sq().additionalContent_enter_active,
                    exit: sq().additionalContent_exit,
                    exitActive: sq().additionalContent_exit_active,
                    appear: sq().additionalContent_enter,
                    appearActive: sq().additionalContent_enter_active,
                },
                sQ = (e) => {
                    let { isModeActive: t, shouldDisableInsetTransition: a, children: i } = e,
                        l = (0, A.useRef)(null);
                    return (0, h.jsx)(aZ.A, {
                        in: t,
                        nodeRef: l,
                        timeout: 800,
                        unmountOnExit: !0,
                        appear: !0,
                        classNames: s$,
                        children: (0, h.jsx)('div', {
                            ref: l,
                            className: (0, ew.$)(sq().additionalContent, { [sq().additionalContent_withDisabledInsetTransition]: a }),
                            children: i,
                        }),
                    });
                },
                sG = (0, C.PA)(() => {
                    var e;
                    let { state: t, handleDebouncedToggle: a } = (0, ro.F)({ delay: 150, throttleTimeout: 100 }),
                        {
                            sonataState: { entityMeta: i },
                            fullscreenPlayer: l,
                        } = (0, N.g)(),
                        { state: r, toggleTrue: s } = (0, eb.e)(!1),
                        n = (null == i ? void 0 : i.isTrackPodcast) || (null == i || null == (e = i.mainAlbum) ? void 0 : e.isPodcast),
                        o = null == i ? void 0 : i.isTrackAudiobook,
                        c = {
                            [rm.u.PLAY_QUEUE]: { component: (0, h.jsx)(sa, {}), isActive: l.isPlayQueueMode },
                            [rm.u.SYNC_LYRICS]: {
                                component: (0, h.jsx)(sj, {
                                    className: sq().syncLyrics,
                                    loaderClassName: sq().syncLyricsLoader,
                                    contentClassName: sq().syncLyricsContent,
                                    scrollerClassName: sq().syncLyricsScroller,
                                    counterClassName: sq().syncLyricsCounter,
                                    footerClassName: sq().syncLyricsFooter,
                                }),
                                isActive: l.isSyncLyricsMode,
                            },
                        },
                        d = (0, A.useMemo)(
                            () =>
                                i
                                    ? o
                                        ? (0, h.jsx)(rd.Z, {
                                              hasLineClamp: !1,
                                              className: (0, ew.$)(sq().meta, { [sq().meta_isSplitMode]: l.isSplitMode }),
                                              titleContainerClassName: sq().title,
                                              track: i,
                                              withSecondaryColor: !0,
                                              captionSize: 'l',
                                              explicitSize: 'xs',
                                              withAuthor: !0,
                                              textClassName: (0, ew.$)(sq().nonMusicAuthors, sq().ellipsis),
                                              withContextMenuArtists: !0,
                                          })
                                        : n
                                          ? (0, h.jsx)(ru.w, {
                                                className: (0, ew.$)(sq().meta, { [sq().meta_isSplitMode]: l.isSplitMode }),
                                                titleContainerClassName: sq().title,
                                                track: i,
                                                withSecondaryColor: !0,
                                                withDate: !1,
                                                captionSize: 'l',
                                                explicitSize: 'xs',
                                                withPodcastName: !0,
                                                textClassName: sq().nonMusicAuthors,
                                            })
                                          : (0, h.jsx)(r_.j, {
                                                hasLineClamp: !1,
                                                className: (0, ew.$)(sq().meta, { [sq().meta_isSplitMode]: l.isSplitMode }),
                                                titleContainerClassName: sq().title,
                                                track: i,
                                                withSecondaryColor: !0,
                                                withAlbumLink: !1,
                                                captionSize: 'l',
                                                explicitSize: 'xs',
                                                withAllArtistsTitle: !0,
                                                artistsClassName: sq().artists,
                                                textClassName: sq().ellipsis,
                                                withContextMenuArtists: !0,
                                            })
                                    : null,
                            [i, null == i ? void 0 : i.id, n, o, l.isSplitMode],
                        );
                    return (
                        (0, A.useEffect)(
                            () => (
                                window.addEventListener('resize', a),
                                () => {
                                    window.removeEventListener('resize', a);
                                }
                            ),
                            [a],
                        ),
                        (0, A.useEffect)(() => {
                            l.isSplitMode && s();
                        }, [l.isSplitMode, l.mode, s]),
                        (0, h.jsxs)('div', {
                            className: sq().root,
                            children: [
                                (0, h.jsxs)('div', {
                                    className: (0, ew.$)(sq().fullscreenContent, {
                                        [sq().fullscreenContent_withDisabledInsetTransition]: t,
                                        [sq().fullscreenContent_enter]: l.isSplitMode,
                                        [sq().fullscreenContent_leave]: !l.isSplitMode && r,
                                    }),
                                    'data-test-id': $.e8.player.FULLSCREEN_PLAYER_FULLSCREEN_CONTENT,
                                    children: [
                                        // for PulseSync: BEGIN show room or remote-device text in the existing fullscreen status position
                                        (0, h.jsx)(pulseSyncControlStatus.S, { fullscreen: true }),
                                        // for PulseSync: END show room or remote-device text in the existing fullscreen status position
                                        (0, h.jsx)(sH, {
                                            className: (0, ew.$)(sq().poster, sq().important),
                                            coverUri: null == i ? void 0 : i.coverUri,
                                            children: (0, h.jsx)(sU, {}),
                                        }),
                                        (0, h.jsxs)('div', {
                                            className: sq().info,
                                            children: [
                                                d,
                                                (0, h.jsx)(rc.v, {
                                                    className: sq().sliderContainer,
                                                    sliderClassName: sq().slider,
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
                                    return (0, h.jsx)(sQ, { isModeActive: l, shouldDisableInsetTransition: t, children: i }, a);
                                }),
                            ],
                        })
                    );
                }),
                sZ = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            currentTrackInfo: { modal: t },
                            modals: { ugcTrackEditModal: a },
                            sonataState: { entityMeta: i },
                            fullscreenPlayer: l,
                            fullscreenVideoPlayer: r,
                            advert: s,
                        } = (0, N.g)(),
                        n = (0, l3.K)(i);
                    (rr(),
                        (0, A.useEffect)(() => {
                            s.isAdvertShown && l.close();
                        }, [s.isAdvertShown, l]));
                    let o = !t.isOpened && !r.modal.isOpened && !a.modal.isOpened;
                    return (0, h.jsxs)(T.a, {
                        className: (0, ew.$)(rn().root, rn().important),
                        open: l.isOpened,
                        onOpenChange: o ? l.onOpenChange : void 0,
                        onClose: l.close,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        style: n,
                        contentClassName: rn().modalContent,
                        closeOnOutsidePress: !1,
                        'data-test-id': $.e8.player.FULLSCREEN_PLAYER_MODAL,
                        children: [
                            (0, h.jsx)('header', {
                                className: rn().header,
                                children: (0, h.jsx)(Q.$, {
                                    className: rn().closeButton,
                                    radius: 'round',
                                    color: 'secondary',
                                    size: 'm',
                                    icon: (0, h.jsx)(G.I, { variant: 'arrowDown', size: 'xs' }),
                                    onClick: l.close,
                                    'aria-label': e({ id: 'interface-actions.close' }),
                                    'data-test-id': $.e8.player.FULLSCREEN_PLAYER_CLOSE_BUTTON,
                                }),
                            }),
                            (0, h.jsx)(sG, {}),
                            (0, h.jsx)(l8.Notification, {
                                className: rn().notification,
                                enableMultiContainer: !0,
                                containerId: en.u.FULLSCREEN_INFO,
                                position: 'bottom-center',
                            }),
                            (0, h.jsx)(l8.Notification, {
                                className: rn().notification,
                                enableMultiContainer: !0,
                                containerId: en.u.FULLSCREEN_ERROR,
                                position: 'bottom-center',
                            }),
                        ],
                    });
                });
            var sX = a(63983),
                sJ = a.n(sX),
                s0 = a(27397),
                s1 = a(36361),
                s2 = a(14315),
                s4 = a(68039),
                s8 = a(58292);
            let s3 = (0, C.PA)((e) => {
                var t, a, i, l;
                let { className: r, onSyncLyricsButtonClick: s } = e,
                    {
                        sonataState: n,
                        settings: { isLandscape: o },
                        // for PulseSync: BEGIN access the synchronized lyrics model in fullscreen player controls
                        fullscreenPlayer: { isSyncLyricsMode: c, syncLyrics: syncLyricsModel },
                        // for PulseSync: END access the synchronized lyrics model in fullscreen player controls
                        user: { hasPlus: d },
                    } = (0, N.g)(),
                    { formatMessage: u } = (0, q.A)(),
                    [_, m] = (0, A.useState)(!1),
                    p = (0, s0.A)(),
                    // for PulseSync: BEGIN fullscreen player repeat and shuffle hook bindings
                    x = (0, s1.e)(),
                    v = null === n.entityMeta,
                    // for PulseSync: END fullscreen player repeat and shuffle hook bindings
                    C = (null == (t = n.entityMeta) ? void 0 : t.isNonMusic) || (null == (i = n.entityMeta) || null == (a = i.mainAlbum) ? void 0 : a.isNonMusic),
                    y = n.canSpeed && C,
                    g = (0, f.c)(() => {
                        // for PulseSync: BEGIN initialize repeat and shuffle hooks for the fullscreen player
                        x(n);
                        // for PulseSync: END initialize repeat and shuffle hooks for the fullscreen player
                    }),
                    b = (0, f.c)(() => {
                        p(n);
                    }),
                    // for PulseSync: BEGIN refresh the fullscreen lyrics button when fallback results change
                    T = (0, A.useMemo)(() => {
                        if (C) return;
                        // for PulseSync: BEGIN check fallback lyrics availability for the fullscreen lyrics button
                        const track = n.entityMeta;
                        const trackId = null == track ? void 0 : track.id;
                        const syncLyricsAvailable =
                            (null == track ? void 0 : track.isSyncLyricsAvailable) ||
                            (null == track ? void 0 : track.isSyncLyricsAvailableWithOfflineFeature) ||
                            (null == track ? void 0 : track.hasSyncLyrics) ||
                            (trackId && syncLyricsModel.hasLyricsForTrack(trackId));
                        let t = ''
                            .concat(
                                u({
                                    id: 'interface-actions.open-sync-lyrics',
                                }),
                                ' ',
                            )
                            .concat(
                                u({
                                    id: 'warning-messages.can-break-accessibility',
                                }),
                            );
                        // for PulseSync: END check fallback lyrics availability for the fullscreen lyrics button
                        return (0, h.jsx)(Q.$, {
                            className: (0, ew.$)(sJ().syncLyricsButton, {
                                [sJ().syncLyricsButton_active]: c,
                            }),
                            radius: 'round',
                            size: 'xxxs',
                            variant: 'text',
                            // for PulseSync: BEGIN enable the synchronized lyrics button for fallback results
                            disabled: !syncLyricsAvailable || o,
                            // for PulseSync: END enable the synchronized lyrics button for fallback results
                            withRipple: !1,
                            withHover: !1,
                            'aria-label': t,
                            icon: (0, h.jsx)(G.I, {
                                variant: 'syncLyrics',
                                size: 'xs',
                            }),
                            onClick: s,
                        });
                    }, [
                        u,
                        C,
                        c,
                        s,
                        o,
                        null == (l = n.entityMeta) ? void 0 : l.id,
                        null == l ? void 0 : l.isSyncLyricsAvailable,
                        null == l ? void 0 : l.isSyncLyricsAvailableWithOfflineFeature,
                        null == l ? void 0 : l.hasSyncLyrics,
                        syncLyricsModel.currentTrackId,
                        syncLyricsModel.lines,
                        syncLyricsModel.isResolved,
                    ]);
                // for PulseSync: END refresh the fullscreen lyrics button when fallback results change
                return (0, h.jsx)('div', {
                    className: (0, ew.$)(sJ().footer, r),
                    children: (0, h.jsxs)('div', {
                        className: sJ().footerContainer,
                        children: [
                            // for PulseSync: BEGIN fullscreen repeat, speed and settings controls
                            (v || n.canChangeRepeatMode) &&
                                (0, h.jsx)(s2.s, {
                                    onClick: b,
                                    isDisabled: v,
                                    repeatMode: n.repeatMode,
                                    variant: 'text',
                                }),
                            y &&
                                (0, h.jsx)(sk.i, {
                                    size: 'xxxs',
                                    iconSize: 'l',
                                }),
                            (0, h.jsx)(s8.p$, {
                                open: _,
                                onOpenChange: m,
                                icon: (0, h.jsx)(G.I, {
                                    variant: 'settings',
                                    size: 'xs',
                                }),
                                size: 'xxxs',
                                disabled: !d,
                            }),
                            // for PulseSync: END fullscreen repeat, speed and settings controls
                            T,
                            // for PulseSync: BEGIN fullscreen shuffle control
                            (v || n.canShuffle) &&
                                (0, h.jsx)(s4.u, {
                                    onClick: g,
                                    isDisabled: v,
                                    shuffle: n.shuffle,
                                    variant: 'text',
                                }),
                            // for PulseSync: END fullscreen shuffle control
                        ],
                    }),
                });
            });
            var s6 = a(34816),
                s5 = a.n(s6);
            let s9 = {
                    enter: s5().coverWrapper_enter,
                    enterActive: s5().coverWrapper_enter_active,
                    exit: s5().coverWrapper_exit,
                    exitActive: s5().coverWrapper_exit_active,
                },
                s7 = (0, C.PA)((e) => {
                    var t;
                    let { className: a } = e,
                        i = (0, A.useRef)(null),
                        [l, r] = (0, A.useState)(!1),
                        { state: s, handleDebouncedToggle: n, reset: o } = (0, ro.F)({ delay: 7e3, throttleTimeout: 0 }),
                        {
                            fullscreenPlayer: { isSplitMode: c, isSyncLyricsMode: d, showSyncLyrics: u, hideSyncLyrics: _, isPlayQueueMode: m, syncLyrics: p },
                            sonataState: { entityMeta: v },
                            settings: { isLandscape: x },
                        } = (0, N.g)(),
                        C = (null == v ? void 0 : v.isTrackPodcast) || (null == v || null == (t = v.mainAlbum) ? void 0 : t.isPodcast),
                        y = null == v ? void 0 : v.isTrackAudiobook,
                        g = (s || !c || x) && !m,
                        b = (0, A.useCallback)(() => {
                            d && !x && (s ? o() : n());
                        }, [d, s, o, n, x]),
                        f = (0, A.useCallback)(() => {
                            d && !x && s && n();
                        }, [n, d, s, x]),
                        T = (0, A.useCallback)(() => {
                            if (null == v ? void 0 : v.isSyncLyricsAvailable) return d ? _() : u();
                        }, [null == v ? void 0 : v.isSyncLyricsAvailable, _, d, u]),
                        j = (0, A.useMemo)(() => {
                            if (v)
                                return y
                                    ? (0, h.jsx)(rd.Z, {
                                          textClassName: s5().metaText,
                                          track: v,
                                          withSecondaryColor: !0,
                                          captionSize: 'l',
                                          explicitSize: 'xs',
                                          withAuthor: !0,
                                          withContextMenuArtists: !0,
                                      })
                                    : C
                                      ? (0, h.jsx)(ru.w, {
                                            textClassName: s5().metaText,
                                            track: v,
                                            withSecondaryColor: !0,
                                            withDate: !1,
                                            captionSize: 'l',
                                            explicitSize: 'xs',
                                            withPodcastName: !0,
                                        })
                                      : (0, h.jsx)(r_.j, {
                                            textClassName: s5().metaText,
                                            track: v,
                                            withSecondaryColor: !0,
                                            withAlbumLink: !1,
                                            captionSize: 'l',
                                            explicitSize: 'xs',
                                            withAllArtistsTitle: !0,
                                            withContextMenuArtists: !0,
                                        });
                        }, [v, y, C]);
                    return (
                        (0, A.useEffect)(() => {
                            d && x && p.setInvisible();
                        }, [x, d, p]),
                        (0, A.useLayoutEffect)(() => {
                            d && !x && n();
                        }, [n, d, x]),
                        (0, h.jsxs)('div', {
                            onTouchEnd: f,
                            className: (0, ew.$)(s5().root, a),
                            children: [
                                (0, h.jsx)('div', {
                                    className: s5().content,
                                    children: (0, h.jsxs)('div', {
                                        className: s5().wrapper,
                                        children: [
                                            (0, h.jsxs)('div', {
                                                className: (0, ew.$)(s5().infoBlock, { [s5().infoBlock_withExpandedSyncLyrics]: !s && d && !x }),
                                                children: [
                                                    (0, h.jsxs)('div', {
                                                        onClick: b,
                                                        className: (0, ew.$)(s5().contentContainer, { [s5().contentContainer_withSplitMode]: c }),
                                                        children: [
                                                            d &&
                                                                !x &&
                                                                (0, h.jsx)(sj, {
                                                                    className: s5().syncLyrics,
                                                                    scrollerClassName: s5().syncLyricsScroller,
                                                                    contentClassName: s5().syncLyricsContent,
                                                                    loaderClassName: s5().syncLyricsLoader,
                                                                    footerClassName: s5().syncLyricsFooter,
                                                                    counterClassName: s5().syncLyricsCounter,
                                                                }),
                                                            m && (0, h.jsx)(sa, {}),
                                                            (0, h.jsx)(aZ.A, {
                                                                in: !c || (x && d),
                                                                nodeRef: i,
                                                                timeout: 200,
                                                                unmountOnExit: !0,
                                                                classNames: s9,
                                                                children: (0, h.jsx)(sV.t, {
                                                                    ref: i,
                                                                    radius: 'm',
                                                                    className: s5().coverWrapper,
                                                                    children: (0, h.jsx)(sz.B, {
                                                                        className: s5().cover,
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
                                                        (0, h.jsxs)('div', {
                                                            className: s5().trackInfo,
                                                            children: [
                                                                !s &&
                                                                    d &&
                                                                    !x &&
                                                                    (0, h.jsx)(sV.t, {
                                                                        className: s5().trackInfoCoverContainer,
                                                                        radius: 'xs',
                                                                        children: (0, h.jsx)(sz.B, {
                                                                            className: s5().trackInfoCover,
                                                                            src: null == v ? void 0 : v.coverUri,
                                                                            size: 200,
                                                                            fit: 'cover',
                                                                            withAvatarReplace: !0,
                                                                        }),
                                                                    }),
                                                                (0, h.jsxs)('div', {
                                                                    className: s5().metaContainer,
                                                                    children: [
                                                                        j,
                                                                        !(null == v ? void 0 : v.isRemoved) &&
                                                                            (null == v ? void 0 : v.isAvailable) &&
                                                                            (0, h.jsx)(
                                                                                e8._,
                                                                                {
                                                                                    className: (0, ew.$)(s5().contextMenu, { [s5().contextMenu_visible]: l }),
                                                                                    track: v,
                                                                                    open: l,
                                                                                    onOpenChange: r,
                                                                                    placement: 'bottom',
                                                                                    isFullscreenMobile: !0,
                                                                                    size: 'xs',
                                                                                    icon: (0, h.jsx)(G.I, { variant: 'more', size: 'xxs' }),
                                                                                    'data-test-id': $.e8.player.MOBILE_FULLSCREEN_PLAYER_CONTEXT_MENU_BUTTON,
                                                                                },
                                                                                v.idWithContext,
                                                                            ),
                                                                    ],
                                                                }),
                                                            ],
                                                        }),
                                                ],
                                            }),
                                            g && (0, h.jsx)(rc.v, { className: s5().timeline, disabled: !v, isMobile: !0, isFullscreen: !0, showThumbVariant: 'always' }),
                                            g && (0, h.jsx)(sN.$, { className: s5().buttonsBlock, isMobile: !0, entityMeta: v, isFullscreen: !0 }),
                                        ],
                                    }),
                                }),
                                g && (0, h.jsx)(s3, { onSyncLyricsButtonClick: T }),
                            ],
                        })
                    );
                });
            var ne = a(94398),
                nt = a(11114),
                na = a.n(nt);
            let ni = (0, C.PA)((e) => {
                    let { children: t, className: a } = e,
                        { url: i, title: l, subTitle: r } = rz(),
                        { fullscreenPlayer: s } = (0, N.g)(),
                        n = (0, f.c)((e) => {
                            (e.stopPropagation(), s.isOpened && s.close());
                        }),
                        o = (0, A.useMemo)(() => {
                            let e = (0, h.jsx)(ed.HL, {
                                variant: 'span',
                                size: 'm',
                                className: na().title,
                                lineClamp: 1,
                                'data-test-id': $.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK_TITLE,
                                children: l,
                            });
                            return i ? (0, h.jsx)(ag.N, { href: i, target: '_self', onClick: n, className: na().link, children: e }) : e;
                        }, [n, l, i]);
                    return (0, h.jsxs)('div', {
                        className: (0, ew.$)(na().root, a),
                        'data-test-id': $.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK,
                        children: [
                            (0, h.jsxs)('div', {
                                className: na().textBlock,
                                children: [
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'span',
                                        size: 's',
                                        weight: 'normal',
                                        className: na().subTitle,
                                        'data-test-id': $.e8.player.MOBILE_PLAY_QUEUE_NOW_PLAYING_BLOCK_SUBTITLE,
                                        children: r,
                                    }),
                                    o,
                                ],
                            }),
                            t,
                        ],
                    });
                }),
                nl = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            fullscreenPlayer: { showPlayQueue: t, isPlayQueueMode: a, hidePlayQueue: i, close: l },
                            user: r,
                        } = (0, N.g)(),
                        s = (0, A.useCallback)(() => (a ? i() : t()), [i, a, t]);
                    return (0, h.jsxs)('header', {
                        className: sJ().header,
                        children: [
                            (0, h.jsx)(Q.$, {
                                radius: 'round',
                                color: 'secondary',
                                size: 's',
                                variant: 'text',
                                icon: (0, h.jsx)(G.I, { variant: 'arrowDown', size: 'xs' }),
                                onClick: l,
                                'aria-label': e({ id: 'interface-actions.close' }),
                                'data-test-id': $.e8.player.MOBILE_FULLSCREEN_PLAYER_CLOSE_BUTTON,
                            }),
                            (0, h.jsx)(ni, {
                                className: sJ().headerCenter,
                                children: (0, h.jsx)(ne.k, {
                                    title: e({ id: 'player-actions.cast' }),
                                    description: e({ id: 'future-feature.message' }),
                                    children: (0, h.jsx)(Q.$, {
                                        className: sJ().castButton,
                                        radius: 'round',
                                        size: 's',
                                        variant: 'text',
                                        disabled: !0,
                                        withRipple: !1,
                                        'aria-label': e({ id: 'player-actions.cast' }),
                                        icon: (0, h.jsx)(G.I, { variant: 'cast', size: 'xs' }),
                                    }),
                                }),
                            }),
                            (0, h.jsx)(Q.$, {
                                className: (0, ew.$)(sJ().playQueueButton, { [sJ().playQueueButton_active]: a }),
                                radius: 'round',
                                size: 's',
                                variant: 'text',
                                withRipple: !1,
                                withHover: !1,
                                'aria-label': e({ id: 'play-queue.title' }),
                                onClick: s,
                                icon: (0, h.jsx)(G.I, { variant: 'playQueue', size: 'xs' }),
                                disabled: !r.isAuthorized,
                                'data-test-id': $.e8.player.MOBILE_FULLSCREEN_PLAYER_QUEUE_BUTTON,
                            }),
                        ],
                    });
                }),
                nr = (0, C.PA)(() => {
                    let {
                            sonataState: { entityMeta: e },
                            fullscreenPlayer: t,
                            advert: a,
                            settings: { isMobile: i },
                        } = (0, N.g)(),
                        l = (0, l3.K)(e);
                    return (
                        rr(),
                        (0, A.useEffect)(() => {
                            a.isAdvertShown && t.close();
                        }, [a.isAdvertShown, t]),
                        (0, h.jsxs)(T.a, {
                            className: (0, ew.$)(sJ().root, sJ().important),
                            open: t.isOpened,
                            onClose: t.close,
                            onOpenChange: t.onOpenChange,
                            size: 'fullscreen',
                            placement: 'center',
                            showHeader: !1,
                            style: l,
                            contentClassName: sJ().modalContent,
                            lockScroll: i,
                            'data-test-id': $.e8.player.MOBILE_FULLSCREEN_PLAYER_MODAL,
                            children: [
                                (0, h.jsx)(nl, {}),
                                (0, h.jsx)(s7, {}),
                                (0, h.jsx)(l8.Notification, {
                                    className: sJ().notification,
                                    enableMultiContainer: !0,
                                    containerId: en.u.FULLSCREEN_INFO,
                                    position: 'bottom-center',
                                }),
                                (0, h.jsx)(l8.Notification, {
                                    className: sJ().notification,
                                    enableMultiContainer: !0,
                                    containerId: en.u.FULLSCREEN_ERROR,
                                    position: 'bottom-center',
                                }),
                            ],
                        })
                    );
                }),
                ns = (0, C.PA)(() => {
                    let {
                            settings: { isMobileLandscapeHeight: e, layout: t },
                        } = (0, N.g)(),
                        a = t === l4.u.Mobile;
                    return (!a && e) || a ? (0, h.jsx)(nr, {}) : (0, h.jsx)(sZ, {});
                });
            var nn = a(56049),
                no = a(91467),
                nc = a(51318),
                nd = a(17071),
                nu = a(38860),
                n_ = a(26208),
                nm = a(66197),
                np = a(8888),
                nv = a.n(np);
            let nx = (0, C.PA)((e) => {
                let { className: t } = e,
                    {
                        advert: a,
                        user: i,
                        paywall: { modal: l },
                    } = (0, N.g)(),
                    r = a.isAdvertDisabled(n_.f.VIDEO),
                    { notify: s, dismiss: n } = (0, eo.l)(),
                    { formatMessage: o } = (0, q.A)(),
                    c = (0, nu.z)(),
                    d = (0, no.r)(),
                    [u, _] = (0, A.useState)(!1),
                    m = (0, A.useRef)(null),
                    p = (0, A.useCallback)(
                        (e) => {
                            (e.stopPropagation(), e.preventDefault(), l.open(), _(!0), null == d || d.pauseVideoAdvert(), n());
                        },
                        [d, n, l],
                    );
                (0, A.useEffect)(() => {
                    u && !l.isOpened && (_(!1), null == d || d.resumeVideoAdvert());
                }, [d, u, l.isOpened]);
                let v = (0, A.useCallback)(() => {
                    s(
                        (0, h.jsx)(l5.$, {
                            className: nv().notify,
                            message: (0, h.jsx)(ed.HL, {
                                className: nv().text,
                                variant: 'div',
                                type: 'controls',
                                size: 'm',
                                children: (0, h.jsx)(eJ.A, { id: 'ads.notification' }),
                            }),
                            cover: (0, h.jsx)(G.I, { className: nv().icon, variant: 'plusColor' }),
                            coverRadius: 'round',
                            withDefaultCloseButton: !1,
                            coverClassName: (0, ew.$)(nv().cover, nv().important),
                            closeButton: (0, h.jsx)(Q.$, {
                                className: nv().notifyClose,
                                variant: 'text',
                                color: 'primary',
                                size: 'xxs',
                                onClick: p,
                                withRipple: !1,
                                ref: m,
                                'data-intersection-property-id': 'video-ad-button',
                                children: (0, h.jsx)(eJ.A, { id: 'ads.disable-ads' }),
                            }),
                        }),
                        { containerId: en.u.AD_INFO },
                    );
                }, [p, s]);
                if (
                    ((0, A.useEffect)(() => {
                        if (!i.hasPlus && !r)
                            return (
                                null == c ||
                                    c.addShortcutsListener(nd.M.MAIN, nc.l.CLOSE, () => {
                                        a.isAdvertShown && a.isVideoAdvert && v();
                                    }),
                                () => {
                                    null == c || c.removeShortcutsListener(nd.M.MAIN, nc.l.CLOSE);
                                }
                            );
                    }, [v, c, a.isAdvertShown, a.isVideoAdvert, i.hasPlus, r]),
                    i.hasPlus || r)
                )
                    return;
                let x = a.isAdvertShown && a.isVideoAdvert;
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)(T.a, {
                            className: (0, ew.$)(nv().root, { [nv().root_hidden]: !x }, t),
                            contentClassName: nv().content,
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
                            'data-test-id': $.e8.ad.VIDEO_AD,
                            children: (0, h.jsxs)(h.Fragment, {
                                children: [
                                    (0, h.jsx)(Q.$, {
                                        className: nv().close,
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                        onClick: v,
                                        'aria-label': o({ id: 'interface-actions.close-ad' }),
                                        withRipple: !1,
                                    }),
                                    (0, h.jsx)(nn.b, {
                                        data: a.data,
                                        mediaContent: (0, h.jsx)('div', {
                                            className: nv().videoBlock,
                                            id: nm.s.SLOT,
                                            children: (0, h.jsx)('video', { id: nm.s.VIDEO, className: nv().video }),
                                        }),
                                    }),
                                ],
                            }),
                        }),
                        (0, h.jsx)(l8.Notification, { enableMultiContainer: !0, containerId: en.u.AD_INFO, position: 'bottom-center' }),
                    ],
                });
            });
            nx.displayName = 'VideoAd';
            var nh = a(20585),
                nC = a(32384),
                ny = a(39882),
                ng = a(19025),
                nA = a(58096),
                nb = a(92009);
            let nf = (0, nb.n)({ event: 'Screen.Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, ny.s)(),
                    { hash: t } = (0, ng.g)(),
                    { screen: a } = (0, nA.j)(),
                    i = null == a ? void 0 : a.pageId;
                return (0, A.useCallback)(
                    (a) => {
                        if (!e || !i || void 0 === t || void 0 === a) return;
                        let l = { hash: t, pageId: i, mainObjectType: y.DomainObjectType.Trailer, mainObjectId: a };
                        (0, nC.XB)(e.evgenInstance, l);
                    },
                    [e, t, i],
                );
            });
            var nT = a(99698);
            let nj = (0, nb.n)({ event: 'Screen.Opened', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    let e = (0, ny.s)(),
                        { hash: t } = (0, ng.g)(),
                        { screen: a } = (0, nA.j)(),
                        i = null == a ? void 0 : a.pageId;
                    return (0, A.useCallback)(
                        (a) => {
                            if (!e || !i || void 0 === t || void 0 === a) return;
                            let l = { hash: t, pageId: i, mainObjectType: y.DomainObjectType.Trailer, mainObjectId: a };
                            (0, nC.w5)(e.evgenInstance, l);
                        },
                        [e, t, i],
                    );
                }),
                nN = (0, nb.n)({ event: 'Screen.Started/ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    let e = (0, ny.s)(),
                        { hash: t } = (0, ng.g)(),
                        { screen: a } = (0, nA.j)(),
                        i = null == a ? void 0 : a.pageId;
                    return (0, A.useCallback)(
                        (a, l) => {
                            if (!e || !i || void 0 === t || void 0 === a) return;
                            let r = { hash: t, pageId: i, mainObjectType: y.DomainObjectType.Trailer, mainObjectId: a };
                            l
                                ? (0, nC.bv)(e.evgenInstance, { ...r, actionType: y.ActionType.Pause, userInteractionType: y.UserInteractionType.Tap })
                                : (0, nC.e7)(e.evgenInstance, r);
                        },
                        [e, t, i],
                    );
                });
            var nk = a(27984),
                nS = a(98427);
            let nI = (e) => {
                    let { variant: t, blockId: a, meta: i } = e,
                        l = ((e) => {
                            switch (e) {
                                case nk.H.ALBUM:
                                    return nS.b.ALBUM;
                                case nk.H.ARTIST:
                                    return nS.b.ARTIST;
                                case nk.H.PLAYLIST:
                                    return nS.b.PLAYLIST;
                                case nk.H.TRACK:
                                    return nS.b.TRACK;
                            }
                        })(t),
                        r = ((e) => {
                            switch (e) {
                                case nk.H.ALBUM:
                                    return eU.K.Album;
                                case nk.H.ARTIST:
                                    return eU.K.Artist;
                                case nk.H.PLAYLIST:
                                    return eU.K.Playlist;
                                case nk.H.TRACK:
                                default:
                                    return eU.K.Various;
                            }
                        })(t),
                        s = (null == i ? void 0 : i.uuid) || (null == i ? void 0 : i.id);
                    return (0, eW.f)({ pageId: l, blockId: a, contextId: s, contextType: r, pageEntityId: s });
                },
                nL = (e) => {
                    let { variant: t, id: a, from: i, uuid: l, utmLink: r } = e;
                    switch (t) {
                        case nk.H.ALBUM:
                            return { type: eU.K.Album, trailer: !0, meta: { id: Number(a) }, from: i, utmLink: r };
                        case nk.H.ARTIST:
                            return { type: eU.K.Artist, trailer: !0, meta: { id: String(a) }, from: i, utmLink: r };
                        case nk.H.PLAYLIST:
                            return { type: eU.K.Playlist, trailer: !0, meta: { id: String(a), uuid: l }, from: i, utmLink: r };
                        case nk.H.TRACK:
                            return { type: eU.K.Various, trailer: !0, meta: { id: String(a) }, from: i, utmLink: r };
                    }
                };
            var nE = a(33884),
                nM = a.n(nE);
            let nP = (0, C.PA)(() => {
                    let { trailer: e } = (0, N.g)(),
                        { variant: t, id: a } = e,
                        i = (0, A.useCallback)(() => {
                            if (t && a)
                                switch (t) {
                                    case nk.H.ALBUM:
                                        e.getAlbumTrailer(Number(a));
                                        break;
                                    case nk.H.ARTIST:
                                        e.getArtistTrailer(a);
                                        break;
                                    case nk.H.PLAYLIST:
                                        e.getPlaylistTrailer(a);
                                        break;
                                    case nk.H.TRACK:
                                        e.getTrackTrailer(a);
                                }
                        }, [a, e, t]);
                    return (0, h.jsxs)('div', {
                        className: nM().root,
                        children: [
                            (0, h.jsxs)('div', {
                                className: nM().textContainer,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h2',
                                        className: nM().title,
                                        size: 'xs',
                                        weight: 'bold',
                                        children: (0, h.jsx)(eJ.A, { id: 'error-messages.something-went-wrong' }),
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        className: nM().description,
                                        variant: 'span',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'normal',
                                        children: (0, h.jsx)(eJ.A, { id: 'trailer.something-went-wrong-description' }),
                                    }),
                                ],
                            }),
                            (0, h.jsx)(Q.$, {
                                onClick: i,
                                color: 'secondary',
                                size: 'default',
                                radius: 'xxxl',
                                children: (0, h.jsx)(ed.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, h.jsx)(eJ.A, { id: 'page-error.reload' }) }),
                            }),
                        ],
                    });
                }),
                nO = () =>
                    (0, h.jsx)('div', {
                        className: nM().root,
                        children: (0, h.jsxs)('div', {
                            className: nM().textContainer,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    variant: 'h2',
                                    className: nM().title,
                                    size: 'xs',
                                    weight: 'bold',
                                    children: (0, h.jsx)(eJ.A, { id: 'trailer.not-found-title' }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    className: nM().description,
                                    variant: 'span',
                                    type: 'text',
                                    size: 'l',
                                    weight: 'normal',
                                    children: (0, h.jsx)(eJ.A, { id: 'trailer.not-found-description' }),
                                }),
                            ],
                        }),
                    }),
                nw = (0, nb.n)({ event: 'Screen.Started', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    let e = (0, ny.s)(),
                        { hash: t } = (0, ng.g)(),
                        { screen: a } = (0, nA.j)(),
                        i = null == a ? void 0 : a.pageId;
                    return (0, A.useCallback)(
                        (a, l) => {
                            e && i && void 0 !== t && void 0 !== l && void 0 !== a && (0, nC.e7)(e.evgenInstance, { hash: t, pageId: i, mainObjectType: a, mainObjectId: l });
                        },
                        [e, t, i],
                    );
                }),
                nR = (0, nb.n)({ event: 'Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    let e = (0, ny.s)(),
                        { hash: t } = (0, ng.g)(),
                        { screen: a } = (0, nA.j)(),
                        i = null == a ? void 0 : a.pageId;
                    return (0, A.useCallback)(
                        (a, l) => {
                            if (!e || !i || void 0 === t || void 0 === a || void 0 === l) return;
                            let r = { hash: t, pageId: i, mainObjectType: y.DomainObjectType.Trailer, mainObjectId: a, from: y.AppScreen.TrailerScreen, to: l };
                            (0, nC.Mu)(e.evgenInstance, r);
                        },
                        [e, t, i],
                    );
                }),
                nD = {
                    [nk.H.ALBUM]: y.DomainObjectType.Album,
                    [nk.H.ARTIST]: y.DomainObjectType.Artist,
                    [nk.H.PLAYLIST]: y.DomainObjectType.Playlist,
                    [nk.H.TRACK]: y.DomainObjectType.Track,
                },
                nB = { [nk.H.ALBUM]: y.AppScreen.AlbumScreen, [nk.H.ARTIST]: y.AppScreen.ArtistScreen, [nk.H.PLAYLIST]: y.AppScreen.PlaylistScreen };
            var nF = a(35232),
                nU = a.n(nF);
            let nV = (0, C.PA)((e) => {
                var t, a;
                let { variant: i, isShimmerVisible: l, isShimmerActive: r, className: s } = e,
                    {
                        trailer: { state: n, meta: o, modal: c, objectId: d, resetUtmLink: u, tracks: _ },
                        albumCPA: { isPlusCPAPlayerBarEnabled: m },
                        paywall: { modal: p },
                    } = (0, N.g)(),
                    v = (0, e7.N)(),
                    x = (0, aw.e)(),
                    { from: C } = nI({ variant: i, blockId: e5.U.TRAILER }),
                    y = nR(),
                    g = nf(),
                    b = nw(),
                    f = (0, aa.Z)(null != (a = null == o ? void 0 : o.url) ? a : ''),
                    T = (0, A.useCallback)(() => {
                        f();
                        let e = nB[i];
                        e && y(d, e);
                    }, [f, d, y, i]),
                    j = ((e) => {
                        let {
                            trailer: { meta: t },
                            artist: a,
                            album: i,
                            playlist: l,
                        } = (0, N.g)();
                        switch (e) {
                            case nk.H.ALBUM:
                                return i.id === Number(null == t ? void 0 : t.id);
                            case nk.H.ARTIST:
                                return a.id === (null == t ? void 0 : t.id);
                            case nk.H.PLAYLIST:
                                return l.uuid === (null == t ? void 0 : t.uuid);
                            case nk.H.TRACK:
                                return !1;
                        }
                    })(i),
                    k = !j && i !== nk.H.TRACK,
                    S = m(
                        (function (e, t, a) {
                            if (e === nk.H.ALBUM && (null == t ? void 0 : t.id)) return Number(t.id);
                            if (e === nk.H.TRACK) {
                                var i;
                                return null == a || null == (i = a[0]) ? void 0 : i.albumId;
                            }
                        })(i, o, _),
                    ),
                    I = (0, A.useCallback)(() => {
                        var e, t, a, l;
                        if (v && !S) return void p.open();
                        let r =
                            null == x || null == (a = x.playbackController.activePlayback.value) || null == (t = a.state) || null == (e = t.currentContext.value)
                                ? void 0
                                : e.utmLink;
                        (null == x || x.stop(nh.V.TRAILER), u(), c.close(), g(d), k && T());
                        let s = n.status !== sm.MT.PLAYING || i === nk.H.ALBUM ? { index: 0 } : { entityId: null == (l = n.entityMeta) ? void 0 : l.id },
                            _ = ((e) => {
                                let { variant: t, id: a, from: i, uuid: l, utmLink: r } = e;
                                switch (t) {
                                    case nk.H.ALBUM:
                                        return { type: eU.K.Album, meta: { id: Number(a) }, from: i, utmLink: r };
                                    case nk.H.ARTIST:
                                        return { type: eU.K.Artist, meta: { id: String(a) }, from: i, utmLink: r };
                                    case nk.H.PLAYLIST:
                                        return { type: eU.K.Playlist, meta: { id: String(a), uuid: l }, from: i, utmLink: r };
                                    case nk.H.TRACK:
                                        return { type: eU.K.Various, meta: { id: String(a) }, from: i, utmLink: r };
                                }
                            })({ variant: i, id: null == o ? void 0 : o.id, uuid: null == o ? void 0 : o.uuid, from: C, utmLink: r });
                        null == x ||
                            x.playContext({ contextData: _, queueParams: s }).then(() => {
                                (null == o ? void 0 : o.id) && b(nD[i], o.id);
                            });
                    }, [x, u, c, g, d, k, n.status, null == (t = n.entityMeta) ? void 0 : t.id, i, null == o ? void 0 : o.id, null == o ? void 0 : o.uuid, C, T, b, v, S, p]),
                    L = (0, A.useMemo)(
                        () =>
                            (0, h.jsxs)('div', {
                                className: (0, ew.$)(nU().root, s),
                                children: [
                                    (0, h.jsx)(Q.$, {
                                        radius: 'xxxl',
                                        size: 'default',
                                        color: 'secondary',
                                        icon: (0, h.jsx)(G.I, { variant: 'play', size: 'xxxs' }),
                                        className: nU().button,
                                        onClick: I,
                                        'data-test-id': $.e8.trailer.TRAILER_LISTEN_FULL_VERSION_BUTTON,
                                        children: (0, h.jsx)(eJ.A, { id: 'trailer.listen-full-version' }),
                                    }),
                                    k &&
                                        (0, h.jsx)(Q.$, {
                                            radius: 'xxxl',
                                            size: 'default',
                                            color: 'secondary',
                                            onClick: T,
                                            className: nU().button,
                                            'data-test-id': $.e8.trailer.TRAILER_NAVIGATE_TO_ENTITY_BUTTON,
                                            children: (0, h.jsx)(eJ.A, { id: 'trailer.navigate' }),
                                        }),
                                ],
                            }),
                        [s, I, T, k],
                    );
                return l
                    ? ((e) => {
                          let { isActive: t, className: a, isCurrentEntityPage: i } = e;
                          return (0, h.jsxs)('div', {
                              className: (0, ew.$)(nU().root, a),
                              children: [
                                  (0, h.jsx)(eh.W, { isActive: t, radius: 'xxxl', className: nU().playButtonShimmer }),
                                  i && (0, h.jsx)(eh.W, { isActive: t, radius: 'xxxl', className: nU().linkButtonShimmer }),
                              ],
                          });
                      })({ isActive: r, isCurrentEntityPage: j, className: s })
                    : L;
            });
            var nz = a(37821),
                nW = a(20924),
                nK = a(18130),
                nH = a(49343),
                nY = a(19038),
                nq = a(98953),
                n$ = a(13068),
                nQ = a.n(n$);
            let nG = (0, C.PA)((e) => {
                var t;
                let { variant: a, isShimmerVisible: i, isShimmerActive: l, className: r } = e,
                    {
                        trailer: { meta: s, objectId: n, utmLink: o, personalColor: c, shareable: d, title: u, state: _ },
                        playlist: { shouldShowTrailerOnboarding: m, isRewind2024Playlist: p },
                    } = (0, N.g)(),
                    { from: v } = nI({ variant: a, blockId: e5.U.TRAILER, meta: s }),
                    x = nR(),
                    C = nN(),
                    y = (0, e0.g)(),
                    g = a === nk.H.ARTIST ? 'round' : 's',
                    { notify: b } = (0, eo.l)(),
                    T = (0, e6.P)(),
                    j = (0, h.jsx)(eJ.A, { id: 'onboarding.rewind-trailer', values: { br: (0, h.jsx)('br', {}) } }),
                    { togglePlay: k, isPlaying: S } = (0, te.D)({
                        playContextParams: {
                            contextData: nL({ variant: a, id: null == s ? void 0 : s.id, uuid: null == s ? void 0 : s.uuid, from: v, utmLink: o }),
                            loadContextMeta: !0,
                        },
                        sonataState: _,
                        playbackId: nh.V.TRAILER,
                    }),
                    I = (0, f.c)(() => {
                        !T() && (C(n, S), k(), S || y());
                    }),
                    L = (0, A.useCallback)(() => {
                        let e = nB[a];
                        e && x(n, e);
                    }, [n, x, a]),
                    E = (0, nW.R)(c || 0),
                    M = (0, nz.m)(c || 0),
                    P = (0, A.useMemo)(() => {
                        let e, t;
                        return (
                            'number' == typeof c ? ((e = E), (t = M)) : (e = { '--trailer-color': null == s ? void 0 : s.averageColor }),
                            (0, h.jsxs)('div', {
                                className: nQ().coverContainer,
                                'data-test-id': $.e8.trailer.TRAILER_COVER,
                                children: [
                                    (0, h.jsx)(sV.t, {
                                        radius: g,
                                        className: nQ().cover,
                                        style: t,
                                        withShadow: !0,
                                        children: (0, h.jsx)(tF._V, {
                                            'aria-hidden': !0,
                                            src: null == s ? void 0 : s.coverUri,
                                            size: 100,
                                            fit: 'cover',
                                            withAvatarReplace: !0,
                                        }),
                                    }),
                                    (0, h.jsx)('div', {
                                        className: nQ().iconContainer,
                                        style: e,
                                        children: (0, h.jsx)(G.I, { variant: 'trailer', size: 'xs', className: nQ().icon }),
                                    }),
                                ],
                            })
                        );
                    }, [g, null == s ? void 0 : s.coverUri, M, null == s ? void 0 : s.averageColor, c, E]),
                    O = (0, A.useMemo)(() => {
                        let e = null == s ? void 0 : s.url;
                        return e
                            ? (0, h.jsx)(ag.N, {
                                  href: e,
                                  className: nQ().link,
                                  onClick: L,
                                  'data-test-id': $.e8.trailer.TRAILER_ENTITY_TITLE,
                                  children: (0, h.jsx)(ed.HL, {
                                      variant: 'span',
                                      type: 'controls',
                                      lineClamp: 1,
                                      className: nQ().text,
                                      children: null == s ? void 0 : s.title,
                                  }),
                              })
                            : (0, h.jsx)(ed.HL, {
                                  variant: 'span',
                                  type: 'controls',
                                  lineClamp: 1,
                                  className: nQ().text,
                                  'data-test-id': $.e8.trailer.TRAILER_ENTITY_TITLE,
                                  children: null == s ? void 0 : s.title,
                              });
                    }, [L, s]),
                    w = (0, A.useMemo)(
                        () =>
                            (0, h.jsxs)('div', {
                                className: nQ().textContainer,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        className: (0, ew.$)(nQ().text, nQ().title),
                                        lineClamp: 1,
                                        'data-test-id': $.e8.trailer.TRAILER_MODAL_TITLE,
                                        children: u,
                                    }),
                                    O,
                                ],
                            }),
                        [O, u],
                    ),
                    { pattern: R, params: D } = null != (t = null == s ? void 0 : s.getSharingProps(a)) ? t : { pattern: lb.Z.main.href, params: {} },
                    { shareLink: B } = (0, nK.b)(R, { params: D, query: { [lp.K.OPEN_TRAILER]: 'true' } }),
                    F = (0, A.useCallback)(async () => {
                        (await window.navigator.clipboard.writeText(B),
                            b(
                                (0, h.jsx)(nH.D, {
                                    entityTitle: null == s ? void 0 : s.title,
                                    entityVariant: ((e) => {
                                        switch (e) {
                                            case nk.H.ALBUM:
                                                return nq.Y.ALBUM;
                                            case nk.H.ARTIST:
                                                return nq.Y.ARTIST;
                                            case nk.H.PLAYLIST:
                                                return nq.Y.PLAYLIST;
                                            case nk.H.TRACK:
                                                return nq.Y.TRACK;
                                        }
                                    })(a),
                                }),
                                { containerId: en.u.INFO },
                            ));
                    }, [B, b, null == s ? void 0 : s.title, a]);
                return (0, h.jsxs)('div', {
                    className: (0, ew.$)(nQ().root, r),
                    'data-test-id': $.e8.trailer.TRAILER_HEADER,
                    children: [
                        i ? (0, h.jsx)('div', { className: nQ().coverContainer, children: (0, h.jsx)(eh.W, { isActive: l, radius: g, className: nQ().cover }) }) : P,
                        i
                            ? ((e) =>
                                  (0, h.jsxs)('div', {
                                      className: nQ().textContainer,
                                      children: [
                                          (0, h.jsx)('div', {
                                              className: nQ().shimmerContainer,
                                              children: (0, h.jsx)(eh.W, { isActive: e, radius: 'xl', className: nQ().titleShimmer }),
                                          }),
                                          (0, h.jsx)('div', {
                                              className: nQ().shimmerContainer,
                                              children: (0, h.jsx)(eh.W, { isActive: e, radius: 'xl', className: nQ().descriptionShimmer }),
                                          }),
                                      ],
                                  }))(l)
                            : w,
                        !i &&
                            d &&
                            (0, h.jsx)(Q.$, {
                                className: nQ().share,
                                icon: (0, h.jsx)(G.I, { variant: 'share', size: 'xxs' }),
                                onClick: F,
                                variant: 'text',
                                withRipple: !1,
                                withHover: !1,
                            }),
                        !i &&
                            (0, h.jsx)(nY.L, {
                                customMessage: p ? j : void 0,
                                shouldForceOpenTooltip: !!m,
                                children: (0, h.jsx)(ta.D, {
                                    className: nQ().playButton,
                                    iconSize: 'm',
                                    variant: 'filled',
                                    isPlaying: S,
                                    iconClassName: nQ().playButtonIcon,
                                    onClick: I,
                                }),
                            }),
                    ],
                });
            });
            var nZ = a(73805),
                nX = a(99479),
                nJ = a(56712),
                n0 = a(33133),
                n1 = a.n(n0);
            let n2 = (0, C.PA)((e) => {
                let { track: t, albumArtists: a, position: i, playContextParams: l, withLightning: r, onPlayClick: s, onLikeClick: n, onDislikeClick: o } = e,
                    {
                        trailer: c,
                        settings: { isMobile: d },
                        album: u,
                    } = (0, N.g)(),
                    _ = (0, te.D)({ playContextParams: l, entityId: t.entityId, sonataState: c.state, playbackId: nh.V.TRAILER }),
                    m = (0, A.useCallback)((e) => (0, h.jsx)(nX.G, { track: t, position: i, className: n1().playButtonCell, ...e }), [t, i]);
                return (0, h.jsx)(nJ.C, {
                    track: t,
                    withLightning: r,
                    meta: (0, h.jsx)(r_.j, { withArtistLink: !d, albumArtists: a, track: t, withSavingQueryParams: u.id === t.albumId }),
                    playButtonCellRender: m,
                    onPlayClick: s,
                    controls: (0, h.jsx)(nZ.Q, { withLightning: r, track: t, className: n1().controlsBarCell, onLikeClick: n, onDislikeClick: o }),
                    skipFreemiumCloseListeningPaywall: !0,
                    ..._,
                    'data-test-id': $.Kq.track.TRACK_ALBUM,
                });
            });
            var n4 = a(39267),
                n8 = a(26243),
                n3 = a.n(n8);
            let n6 = (0, C.PA)((e) => {
                let { track: t, playContextParams: a, onPlayClick: i, onLikeClick: l, onDislikeClick: r } = e,
                    {
                        trailer: s,
                        settings: { isMobile: n },
                    } = (0, N.g)(),
                    o = (0, te.D)({ playContextParams: a, entityId: t.entityId, sonataState: s.state, playbackId: nh.V.TRAILER }),
                    c = (0, A.useCallback)(
                        (e) =>
                            (0, h.jsx)(n4.q, {
                                isAvailable: t.isAvailable,
                                isDisliked: t.isDisliked,
                                coverUri: t.coverUri,
                                title: t.title,
                                className: n3().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [t],
                    );
                return (0, h.jsx)(nJ.C, {
                    track: t,
                    meta: (0, h.jsx)(r_.j, { withArtistLink: !n, track: t }),
                    playButtonCellRender: c,
                    onPlayClick: i,
                    controls: (0, h.jsx)(nZ.Q, { track: t, className: n3().controlsBarCell, onLikeClick: l, onDislikeClick: r }),
                    skipFreemiumCloseListeningPaywall: !0,
                    ...o,
                    'data-test-id': $.Kq.track.TRACK_PLAYLIST,
                });
            });
            var n5 = a(61729);
            let n9 = (0, nb.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e) => {
                    let t = (0, ny.s)(),
                        { hash: a } = (0, ng.g)(),
                        { screen: i, block: l, object: r } = (0, nA.j)(),
                        s = null == i ? void 0 : i.pageId,
                        { blockType: n, blockId: o, blockPosX: c, blockPosY: d, objectsCount: u } = null != l ? l : {},
                        { objectType: _, objectId: m, objectPosX: p, objectPosY: v } = null != r ? r : {};
                    return (0, A.useCallback)(
                        (i) => {
                            if (
                                !t ||
                                !s ||
                                void 0 === a ||
                                void 0 === e ||
                                void 0 === n ||
                                void 0 === o ||
                                void 0 === c ||
                                void 0 === d ||
                                void 0 === u ||
                                void 0 === _ ||
                                void 0 === m ||
                                void 0 === p ||
                                void 0 === v
                            )
                                return;
                            let l = {
                                hash: a,
                                pageId: s,
                                mainObjectType: y.DomainObjectType.Trailer,
                                mainObjectId: e,
                                entityType: n,
                                entityId: o,
                                entityPosX: c,
                                entityPosY: d,
                                objectsCount: u,
                                objectType: _,
                                objectId: m,
                                objectPosX: p,
                                objectPosY: v,
                                userInteractionType: y.UserInteractionType.Tap,
                                actionType: i ? y.ActionType.Dislike : y.ActionType.Undislike,
                            };
                            (0, n5.h_)(t.evgenInstance, l);
                        },
                        [t, o, c, d, n, a, e, m, p, v, _, u, s],
                    );
                }),
                n7 = (0, nb.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e) => {
                    let t = (0, ny.s)(),
                        { hash: a } = (0, ng.g)(),
                        { screen: i, block: l, object: r } = (0, nA.j)(),
                        s = null == i ? void 0 : i.pageId,
                        { blockType: n, blockId: o, blockPosX: c, blockPosY: d, objectsCount: u } = null != l ? l : {},
                        { objectType: _, objectId: m, objectPosX: p, objectPosY: v } = null != r ? r : {};
                    return (0, A.useCallback)(
                        (i) => {
                            if (
                                !t ||
                                !s ||
                                void 0 === a ||
                                void 0 === e ||
                                void 0 === n ||
                                void 0 === o ||
                                void 0 === c ||
                                void 0 === d ||
                                void 0 === u ||
                                void 0 === _ ||
                                void 0 === m ||
                                void 0 === p ||
                                void 0 === v
                            )
                                return;
                            let l = {
                                hash: a,
                                pageId: s,
                                mainObjectType: y.DomainObjectType.Trailer,
                                mainObjectId: e,
                                entityType: n,
                                entityId: o,
                                entityPosX: c,
                                entityPosY: d,
                                objectsCount: u,
                                objectType: _,
                                objectId: m,
                                objectPosX: p,
                                objectPosY: v,
                                userInteractionType: y.UserInteractionType.Tap,
                                actionType: i ? y.ActionType.Like : y.ActionType.Unlike,
                            };
                            (0, n5.h_)(t.evgenInstance, l);
                        },
                        [t, o, c, d, n, a, e, m, p, v, _, u, s],
                    );
                }),
                oe = (0, nb.n)({ event: 'LandingBlock.Started/ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e) => {
                    let t = (0, ny.s)(),
                        { hash: a } = (0, ng.g)(),
                        { screen: i, block: l, object: r } = (0, nA.j)(),
                        s = null == i ? void 0 : i.pageId,
                        { blockType: n, blockId: o, blockPosX: c, blockPosY: d, objectsCount: u } = null != l ? l : {},
                        { objectType: _, objectId: m, objectPosX: p, objectPosY: v } = null != r ? r : {};
                    return (0, A.useCallback)(
                        (i) => {
                            if (
                                !t ||
                                !s ||
                                void 0 === a ||
                                void 0 === e ||
                                void 0 === n ||
                                void 0 === o ||
                                void 0 === c ||
                                void 0 === d ||
                                void 0 === u ||
                                void 0 === _ ||
                                void 0 === m ||
                                void 0 === p ||
                                void 0 === v
                            )
                                return;
                            let l = {
                                hash: a,
                                pageId: s,
                                mainObjectType: y.DomainObjectType.Trailer,
                                mainObjectId: e,
                                entityType: n,
                                entityId: o,
                                entityPosX: c,
                                entityPosY: d,
                                objectsCount: u,
                                objectType: _,
                                objectId: m,
                                objectPosX: p,
                                objectPosY: v,
                            };
                            i
                                ? (0, n5.er)(t.evgenInstance, l)
                                : (0, n5.h_)(t.evgenInstance, { ...l, actionType: y.ActionType.Pause, userInteractionType: y.UserInteractionType.Tap });
                        },
                        [t, o, c, d, n, a, e, m, p, v, _, u, s],
                    );
                });
            var ot = a(11146),
                oa = a.n(ot);
            let oi = (0, C.PA)((e) => {
                let { variant: t, track: a, playContextParams: i } = e,
                    {
                        trailer: { meta: l, objectId: r },
                    } = (0, N.g)(),
                    s = t === nk.H.ALBUM ? n2 : n6,
                    { isActive: n, progress: o } = ((e, t) => {
                        var a;
                        let i = (0, aw.e)(),
                            {
                                trailer: { state: l },
                            } = (0, N.g)(),
                            [r, s] = (0, A.useState)(0),
                            n = (null == (a = l.entityMeta) ? void 0 : a.id) === e;
                        return (
                            (0, A.useEffect)(() => {
                                let e =
                                    null == i
                                        ? void 0
                                        : i.getState(nh.V.TRAILER).playerState.progress.onChange(() => {
                                              let e,
                                                  a = i.getState(nh.V.TRAILER).playerState,
                                                  l = a.progress.value;
                                              ((e = t ? t / 1e3 : l.duration), n || s(0), a.status.value === sm.MT.PLAYING && n && s((l.position / e) * 100));
                                          });
                                return () => {
                                    null == e || e();
                                };
                            }, [t, n, i]),
                            { isActive: n, progress: r }
                        );
                    })(a.id, a.durationMs),
                    c = oe(r),
                    d = n7(r),
                    u = n9(r),
                    _ = (0, A.useMemo)(() => ({ '--track-progress': ''.concat(o || 0, '%') }), [o]);
                return (0, h.jsx)('div', {
                    className: (0, ew.$)(oa().root, { [oa().root_active]: n }),
                    style: _,
                    children: (0, h.jsx)(s, {
                        position: a.positionInAlbum,
                        withLightning: !!(null == a ? void 0 : a.isBest),
                        track: a,
                        playContextParams: i,
                        albumArtists: null == l ? void 0 : l.albumArtists,
                        onPlayClick: c,
                        onLikeClick: d,
                        onDislikeClick: u,
                    }),
                });
            });
            var ol = a(12708),
                or = a.n(ol);
            let os = (0, C.PA)((e) => {
                let { variant: t } = e,
                    {
                        trailer: a,
                        playlist: { setShouldShowTrailerOnboarding: i },
                    } = (0, N.g)(),
                    {
                        isLoading: l,
                        isRejected: r,
                        tracks: s,
                        meta: n,
                        state: o,
                        shouldAutoStartPlaying: c,
                        setShouldAutoStartPlaying: d,
                        isNotFound: u,
                        modal: _,
                        utmLink: m,
                    } = a,
                    p = (0, aw.e)(),
                    { from: v } = nI({ variant: t, blockId: e5.U.TRAILER, meta: n }),
                    x = nj(),
                    C = nN(),
                    [g, b] = (0, A.useState)(!1),
                    f = l || r,
                    { isPlaying: T } = (0, te.D)({
                        playContextParams: {
                            contextData: nL({ variant: t, id: null == n ? void 0 : n.id, uuid: null == n ? void 0 : n.uuid, from: v, utmLink: m }),
                            loadContextMeta: !0,
                        },
                        sonataState: a.state,
                        playbackId: nh.V.TRAILER,
                    });
                ((0, A.useEffect)(() => {
                    _.isOpened &&
                        (null == n ? void 0 : n.id) &&
                        c &&
                        (x(a.objectId),
                        null == p ||
                            p
                                .playContext(
                                    {
                                        contextData: nL({ variant: t, id: null == n ? void 0 : n.id, uuid: null == n ? void 0 : n.uuid, from: v, utmLink: m }),
                                        queueParams: { index: 0 },
                                        loadContextMeta: !0,
                                    },
                                    nh.V.TRAILER,
                                )
                                .then(() => {
                                    b(!0);
                                }),
                        d(!1));
                }, [v, null == n ? void 0 : n.id, null == n ? void 0 : n.uuid, _.isOpened, x, C, d, c, p, o.status, a.objectId, t, m, T]),
                    (0, A.useEffect)(() => {
                        g && (T ? (C(a.objectId), b(!1)) : i(!0));
                    }, [g, T, C, a.objectId, i]));
                let j = (0, A.useCallback)(
                        (e) => ({
                            contextData: nL({ variant: t, id: null == n ? void 0 : n.id, uuid: null == n ? void 0 : n.uuid, from: v, utmLink: m }),
                            queueParams: { index: e },
                            loadContextMeta: !0,
                        }),
                        [v, null == n ? void 0 : n.id, null == n ? void 0 : n.uuid, t, m],
                    ),
                    k = (0, A.useMemo)(
                        () =>
                            f
                                ? ((e, t) => {
                                      let a = t === nk.H.ALBUM ? eK.X.ALBUM : eK.X.PLAYLIST;
                                      return Array.from({ length: t === nk.H.TRACK ? 1 : 5 }, (t, i) =>
                                          (0, h.jsx)(
                                              'div',
                                              {
                                                  className: or().trackContainer,
                                                  children: (0, h.jsx)(eY.D, {
                                                      isActive: e,
                                                      className: (0, ew.$)(or().trackShimmer, { [or().albumShimmer]: a === eK.X.ALBUM }),
                                                      variant: a,
                                                  }),
                                              },
                                              i,
                                          ),
                                      );
                                  })(l, t)
                                : null == s
                                  ? void 0
                                  : s.map((e, a) =>
                                        (0, h.jsx)(
                                            e1.F,
                                            {
                                                blockType: y.DomainObjectType.SmartPreview,
                                                blockId: e.id,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: s.length,
                                                children: (0, h.jsx)(e2.B, {
                                                    objectType: y.DomainObjectType.SmartPreview,
                                                    objectId: e.id,
                                                    objectPosX: 1,
                                                    objectPosY: a + 1,
                                                    children: (0, h.jsx)(oi, { variant: t, track: e, playContextParams: j(a) }),
                                                }),
                                            },
                                            e.id,
                                        ),
                                    ),
                        [j, l, f, s, t],
                    );
                return r
                    ? u
                        ? (0, h.jsx)(nO, {})
                        : (0, h.jsx)(nP, {})
                    : (0, h.jsxs)('div', {
                          className: or().root,
                          children: [
                              (0, h.jsx)(nG, { isShimmerVisible: f, isShimmerActive: l, variant: t, className: or().header }),
                              k,
                              (0, h.jsx)(nV, { isShimmerVisible: f, isShimmerActive: l, variant: t, className: or().footer }),
                          ],
                      });
            });
            var on = a(25378),
                oo = a.n(on);
            let oc = (0, C.PA)(() => {
                let {
                        settings: { isMobile: e },
                        trailer: t,
                        sonataState: a,
                        fullscreenPlayer: i,
                    } = (0, N.g)(),
                    l = (0, aw.e)(),
                    { contentRef: r } = (0, j.g)(),
                    { formatMessage: s } = (0, q.A)(),
                    n = nf();
                ((() => {
                    let { trailer: e } = (0, N.g)(),
                        t = (0, aw.e)(),
                        a = (0, nu.z)(),
                        i = (0, e3.K)(e.state.entityMeta),
                        l = (0, nT.m)(e.state.entityMeta);
                    ((0, A.useEffect)(() => {
                        e.modal.isOpened
                            ? (null == a || a.disable(nd.M.MAIN),
                              null == a || a.enable(nd.M.MAIN, nc.l.TOGGLE_MUTE),
                              null == a || a.enable(nd.M.MAIN, nc.l.INCREASE_VOLUME),
                              null == a || a.enable(nd.M.MAIN, nc.l.DECREASE_VOLUME),
                              null == a || a.enable(nd.M.MAIN, nc.l.TOGGLE_FULLSCREEN_PLAYER),
                              null == a || a.enable(nd.M.TRAILER))
                            : (null == a || a.disable(nd.M.TRAILER), null == a || a.enable(nd.M.MAIN));
                    }, [a, e.modal.isOpened]),
                        (0, A.useEffect)(
                            () => (
                                null == a ||
                                    a.addShortcutsListener(nd.M.TRAILER, nc.l.TOGGLE_PLAY, () => {
                                        null == t || t.togglePause(nh.V.TRAILER);
                                    }),
                                null == a || a.addShortcutsListener(nd.M.TRAILER, nc.l.LIKE, i),
                                null == a || a.addShortcutsListener(nd.M.TRAILER, nc.l.DISLIKE, l),
                                null == a ||
                                    a.addShortcutsListener(nd.M.TRAILER, nc.l.MOVE_FORWARD, async () => {
                                        var e;
                                        (null == t || null == (e = t.getState(nh.V.TRAILER).currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                            (await (null == t ? void 0 : t.moveForward(nh.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(nd.M.TRAILER, nc.l.MOVE_BACKWARD, async () => {
                                        var e;
                                        (null == t || null == (e = t.getState(nh.V.TRAILER).currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                            (await (null == t ? void 0 : t.moveBackward(nh.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(nd.M.TRAILER, nc.l.SLIDE_FORWARD, async () => {
                                        (null == t ? void 0 : t.getState(nh.V.TRAILER).playerState.progress.value.duration) &&
                                            (await (null == t ? void 0 : t.slideForward(1, nh.V.TRAILER)));
                                    }),
                                null == a ||
                                    a.addShortcutsListener(nd.M.TRAILER, nc.l.SLIDE_BACKWARD, async () => {
                                        (null == t ? void 0 : t.getState(nh.V.TRAILER).playerState.progress.value.duration) &&
                                            (await (null == t ? void 0 : t.slideBackward(1, nh.V.TRAILER)));
                                    }),
                                () => {
                                    (null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.TOGGLE_PLAY),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.LIKE),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.DISLIKE),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.MOVE_FORWARD),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.MOVE_BACKWARD),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.SLIDE_FORWARD),
                                        null == a || a.removeShortcutsListener(nd.M.TRAILER, nc.l.SLIDE_BACKWARD));
                                }
                            ),
                            [l, i, a, t],
                        ));
                })(),
                    (0, A.useEffect)(() => {
                        let e =
                                null == l
                                    ? void 0
                                    : l.getState(nh.V.TRAILER).queueState.currentEntity.onChange((e) => {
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
                                    : l.getState(nh.V.TRAILER).playerState.status.onChange((e) => {
                                          e && t.state.setStatus(e);
                                      });
                        return () => {
                            (null == e || e(), null == a || a());
                        };
                    }, [l, t.state]));
                let o = (0, A.useCallback)(() => {
                        null == l ||
                            l.stop(nh.V.TRAILER).finally(() => {
                                (t.sonataStatusBeforeTrailerStart !== sm.MT.PLAYING || t.isManuallyPaused || null == l || l.resume(),
                                    t.setAnimationState(!0),
                                    t.resetUtmLink(),
                                    t.modal.close(),
                                    n(t.objectId));
                            });
                    }, [n, l, t]),
                    c = (0, A.useCallback)(
                        (e) => {
                            (t.modal.onOpenChange(e), e || o());
                        },
                        [o, t.modal],
                    );
                return (
                    (0, A.useEffect)(() => {
                        t.modal.isOpened && t.isResolved && a.status === sm.MT.PLAYING && o();
                    }, [o, a.status, t, t.modal.isOpened]),
                    (0, A.useEffect)(() => {
                        t.modal.isOpened && t.isResolved && t.setAnimationState(!1);
                    }, [t]),
                    (0, A.useEffect)(() => {
                        i.isOpened && t.modal.isOpened && o();
                    }, [i.isOpened, o, t.modal.isOpened]),
                    (0, h.jsxs)(T.a, {
                        size: 'fitContent',
                        placement: e ? 'default' : 'right',
                        open: t.modal.isOpened,
                        onOpenChange: c,
                        onClose: o,
                        className: oo().root,
                        contentClassName: oo().modalContent,
                        portalNode: e ? null : r,
                        showHeader: !1,
                        withOverlay: e,
                        closeOnOutsidePress: e,
                        'data-test-id': $.e8.trailer.TRAILER_MODAL,
                        withAnimation: t.withAnimation,
                        isMobile: e,
                        lockScroll: e,
                        overlayColor: 'full',
                        enableSwipe: !0,
                        children: [
                            !e &&
                                (0, h.jsx)('div', {
                                    className: oo().header,
                                    children: (0, h.jsx)(Q.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                        onClick: o,
                                        'aria-label': s({ id: 'trailer.close' }),
                                        'data-test-id': $.e8.trailer.TRAILER_CLOSE_BUTTON,
                                    }),
                                }),
                            t.variant && (0, h.jsx)(os, { variant: t.variant }),
                        ],
                    })
                );
            });
            var od = a(53301),
                ou = a(53073),
                o_ = a(83418);
            async function om(e) {
                var t;
                let a = await (0, P.W)(e.locale),
                    i = a({ id: 'metadata.main-description' }),
                    l = a({ id: 'metadata.main-title' });
                return {
                    title: l,
                    description: i,
                    openGraph: (0, R.i)({
                        ogTitle: l,
                        ogDescription: i,
                        ogType: 'website',
                        fullUrl: null != (t = e.fullUrl) ? t : '',
                        locale: e.locale,
                        siteName: a({ id: 'metadata.yandex-music' }),
                        customImage: (0, o_.v)({ host: e.host }),
                    }),
                    facebook: (0, ou.k)(),
                    twitter: (0, D.H)({ cardType: B.W.SUMMARY_LARGE_IMAGE, title: l, description: i }),
                    alternates: (0, F.S)(lb.Z.main.href, e.tld),
                };
            }
            var op = a(10325),
                ov = a(18610),
                ox = a(29201),
                oh = a(35396);
            async function oC(e) {
                var t, a, i, l, r, s, n;
                let o,
                    c,
                    { clipMeta: d, additional: u } = e,
                    _ = await (0, P.W)(u.locale);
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
                        openGraph: (0, R.i)({
                            ogTitle: o,
                            ogDescription: c,
                            ogType: 'website',
                            fullUrl: null != (r = u.fullUrl) ? r : '',
                            locale: u.locale,
                            customImage: (0, o_.v)({ host: u.host }),
                            siteName: _({ id: 'metadata.yandex-music' }),
                        }),
                        twitter: (0, D.H)({ cardType: B.W.SUMMARY_LARGE_IMAGE, title: o, description: c }),
                        facebook: (0, ou.k)(),
                        appLinks: (0, M.X)({
                            additional: { ...u, url: null != (s = u.url) ? s : '', fullUrl: null != (n = u.fullUrl) ? n : '', host: u.host },
                            appName: _({ id: 'metadata.yandex-music' }),
                        }),
                    }
                );
            }
            var oy = a(38769),
                og = a(55482),
                oA = a(93671),
                ob = a(86535),
                of = a(94058),
                oT = a(86200),
                oj = a(777),
                oN = a(8641),
                ok = a(28692),
                oS = a(99313),
                oI = a(51976);
            let oL = (0, C.PA)((e) => {
                let { className: t } = e,
                    { fullscreenVideoPlayer: a } = (0, N.g)(),
                    i = (0, aw.e)(),
                    { from: l } = (0, eW.f)({ pageId: nS.b.VIDEO_PLAYER, contextId: a.state.contextId, contextType: eU.K.Various }),
                    r = (0, f.c)(() => {
                        null == i || i.moveForward(nh.V.CLIP);
                    }),
                    s = (0, f.c)(() => {
                        null == i || i.moveBackward(nh.V.CLIP);
                    }),
                    { isPlaying: n, togglePlay: o } = (0, te.D)({
                        playContextParams: { contextData: { type: eU.K.Various, meta: { id: oS.H.VARIOUS_CLIP_CONTEXT }, from: l }, loadContextMeta: !0 },
                        sonataState: a.state,
                        playbackId: nh.V.CLIP,
                    });
                return (0, h.jsx)(oI.Z, {
                    className: t,
                    isPlaying: n,
                    canMoveBackward: a.state.canMoveBackward,
                    canMoveForward: a.state.canMoveForward,
                    canShuffle: !1,
                    onClickPlayPause: o,
                    onClickNext: r,
                    onClickPrev: s,
                    canChangeRepeatMode: !1,
                    shuffle: !1,
                    repeatMode: ok.pM.NONE,
                });
            });
            var oE = a(17610),
                oM = a(17387),
                oP = a(6667),
                oO = a(24548),
                ow = a(10782),
                oR = a.n(ow);
            let oD = (0, C.PA)((e) => {
                let {
                        className: t,
                        clip: a,
                        withExplicitMark: i = !0,
                        withSecondaryColor: l,
                        captionSize: r = 'm',
                        explicitSize: s = 'xxxs',
                        withAllArtistsTitle: n,
                        withCustomTooltip: o = !0,
                        hasLineClamp: c = !0,
                        withArtistLink: d,
                    } = e,
                    u = (0, oP.$)({ withCustomTooltip: o }),
                    _ = (0, A.useCallback)(
                        (e) => {
                            let t = String(a.title);
                            return (0, h.jsx)(oE.m_, {
                                enabled: u,
                                offsetOptions: 4,
                                placement: 'top',
                                text: t,
                                hoverSettings: oO.V,
                                children: (0, h.jsx)(ed.HL, {
                                    className: (0, ew.$)(oR().text, oR().title),
                                    type: 'entity',
                                    size: r,
                                    weight: 'medium',
                                    variant: 'span',
                                    'data-test-id': e,
                                    children: a.title,
                                }),
                            });
                        },
                        [u, r, a.title],
                    ),
                    m = (0, A.useMemo)(() => _($.Kq.clip.CLIP_META_TITLE), [_]),
                    p = (0, oM.s)(a.artists);
                return (0, h.jsx)('div', {
                    className: (0, ew.$)(oR().root, { [oR().root_withSecondaryColor]: l }, t),
                    children: (0, h.jsxs)('div', {
                        className: oR().metaContainer,
                        children: [
                            (0, h.jsxs)('div', {
                                className: oR().titleContainer,
                                children: [
                                    (0, h.jsx)(ed.HL, { type: 'entity', size: r, weight: 'medium', variant: 'div', lineClamp: 1, children: m }),
                                    a.explicitDisclaimer &&
                                        i &&
                                        (0, h.jsx)(eX.N, {
                                            getDescriptionTexts: a.getDescriptionTexts,
                                            size: s,
                                            variant: a.explicitDisclaimer,
                                            className: oR().explicitMark,
                                            trackId: String(a.clipId),
                                        }),
                                ],
                            }),
                            p.length > 0 &&
                                (0, h.jsx)(eZ.i, {
                                    linkClassName: oR().link,
                                    captionClassName: oR().artistCaption,
                                    artists: p,
                                    withLink: d,
                                    lineClamp: +!!c,
                                    captionSize: r,
                                    withAllArtistsTitle: n,
                                    withCustomTooltip: u,
                                }),
                        ],
                    }),
                });
            });
            var oB = a(72806),
                oF = a.n(oB);
            let oU = (0, C.PA)((e) => {
                    let { entityMeta: t, onLikeClick: a, onContextMenuOpenChange: i, isContextMenuOpened: l } = e,
                        { user: r, sonataState: s, fullscreenVideoPlayer: n, freeAccess: o } = (0, N.g)(),
                        c = (0, oN.d)(),
                        d = (0, f.c)(async (e) => {
                            await c(s, e);
                        }),
                        u = (0, A.useMemo)(
                            () =>
                                t
                                    ? (0, h.jsx)('div', { className: oF().description, children: (0, h.jsx)(oD, { captionSize: 'l', clip: t, withSecondaryColor: !0 }) })
                                    : null,
                            [t],
                        );
                    return (0, h.jsxs)('section', {
                        className: oF().root,
                        children: [
                            (0, h.jsxs)('div', {
                                className: oF().info,
                                children: [
                                    (0, h.jsx)('div', { className: oF().infoCard, children: u }),
                                    (0, h.jsxs)('div', {
                                        className: oF().infoButtons,
                                        children: [
                                            n.clipActive &&
                                                (0, h.jsx)(oj.z, {
                                                    placement: 'top-start',
                                                    icon: (0, h.jsx)(G.I, { variant: 'more', size: 'm' }),
                                                    size: 'l',
                                                    clip: n.clipActive,
                                                    onOpenChange: i,
                                                    open: l,
                                                    'data-test-id': $.Kq.clip.CLIP_CONTEXT_MENU_BUTTON,
                                                }),
                                            t &&
                                                (0, h.jsx)(tt.c, {
                                                    className: oF().likeButton,
                                                    isLiked: t.isLiked,
                                                    iconSize: 'xs',
                                                    onClick: a,
                                                    disabled: !r.isAuthorized,
                                                }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('div', {
                                className: oF().sonata,
                                children: [
                                    (0, h.jsx)(oL, {}),
                                    (0, h.jsx)(rc.v, {
                                        sliderClassName: (0, ew.$)(oF().slider, oF().important),
                                        disabled: !t,
                                        isMobile: !1,
                                        isFullscreen: !1,
                                        canMoveForward: n.state.canMoveForward,
                                        customDuration: (null == r ? void 0 : r.isAuthorized) && !o.isFreeDesktopUser ? void 0 : 29,
                                        sonataPlaybackId: nh.V.CLIP,
                                    }),
                                ],
                            }),
                            (0, h.jsx)('div', {
                                className: oF().meta,
                                children: (0, h.jsx)(oT.r, {
                                    sonataVolume: s.volume,
                                    onVolumeClick: d,
                                    horizontalSliderClassName: (0, ew.$)(oF().slider, oF().important),
                                }),
                            }),
                        ],
                    });
                }),
                oV = (0, C.PA)((e) => {
                    let { className: t, isSettingsMenuOpened: a, onSettingsMenuOpenChange: i, isContextMenuOpened: l, onContextMenuOpenChange: r } = e,
                        { fullscreenVideoPlayer: s } = (0, N.g)(),
                        n = (0, oy.K)(s.state.entityMeta),
                        {
                            settings: { isMobile: o },
                        } = (0, N.g)();
                    return o
                        ? null
                        : (0, h.jsx)(oU, {
                              className: t,
                              onLikeClick: n,
                              entityMeta: s.state.entityMeta,
                              isSettingsMenuOpened: a,
                              onSettingsMenuOpenChange: i,
                              isContextMenuOpened: l,
                              onContextMenuOpenChange: r,
                          });
                });
            var oz = a(11451),
                oW = a.n(oz);
            let oK = (0, C.PA)(() => {
                    let { fullscreenVideoPlayer: e } = (0, N.g)(),
                        { state: t, toggleTrue: a, toggleFalse: i } = (0, eb.e)(!1),
                        { state: l, toggleTrue: r, toggleFalse: s } = (0, eb.e)(!1),
                        { state: n, toggleTrue: o, toggleFalse: c } = (0, eb.e)(!1),
                        d = (0, A.useRef)(null),
                        [u, _] = (0, A.useState)(!1),
                        [m, p] = (0, A.useState)(!1),
                        v = m || u,
                        x = (0, A.useMemo)(
                            () =>
                                (0, og.A)(() => {
                                    (i(), s());
                                }, 1500),
                            [s, i],
                        ),
                        C = (0, A.useMemo)(
                            () =>
                                (0, og.A)(() => {
                                    s();
                                }, 1500),
                            [s],
                        ),
                        y = (0, f.c)(() => {
                            (C.cancel(), r(), o());
                        }),
                        g = (0, f.c)(() => {
                            (C(), c());
                        }),
                        b = (0, f.c)(() => {
                            u || m || x();
                        }),
                        T = (0, f.c)((e) => {
                            (e.stopPropagation(), x.cancel(), C.cancel(), a(), r(), x());
                        }),
                        j = (0, f.c)((e) => {
                            (e.stopPropagation(), x.cancel(), C.cancel(), a(), x());
                        }),
                        k = (0, f.c)(() => {
                            (t ? x.cancel() : a(), x());
                        });
                    ((0, A.useEffect)(
                        () => (
                            window.addEventListener('mousemove', k),
                            () => {
                                window.removeEventListener('mousemove', k);
                            }
                        ),
                        [k],
                    ),
                        (0, A.useEffect)(() => {
                            t || s();
                        }, [s, t]));
                    let S = e.state.status !== sm.MT.PLAYING,
                        I = (0, A.useMemo)(
                            () =>
                                (0, h.jsx)(oA.t, {
                                    className: oW().carousel,
                                    containerClassName: oW().carouselBlock,
                                    clipCardTitleClassName: (0, ew.$)(oW().clipCardTitle, oW().important),
                                    clipCardArtistLinkClassName: (0, ew.$)(oW().clipCardArtist, oW().important),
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
                        (0, A.useEffect)(() => {
                            (l || n) && (a(), r());
                        }, [n, l, r, a]),
                        (0, h.jsxs)('div', {
                            className: (0, ew.$)(oW().root, { [oW().root_visible]: t || S || n || v, [oW().root_withHoveredCarousel]: l }),
                            onMouseEnter: a,
                            onMouseLeave: b,
                            onFocus: j,
                            children: [
                                (0, h.jsx)(oV, { isSettingsMenuOpened: u, onSettingsMenuOpenChange: _, isContextMenuOpened: m, onContextMenuOpenChange: p }),
                                (0, h.jsx)(e1.F, {
                                    blockId: ob.h.CLIPS_CAROUSEL,
                                    blockType: ob.h.CLIPS_CAROUSEL,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: e.clips.length,
                                    children: (0, h.jsx)('div', {
                                        className: oW().carouselContainer,
                                        onMouseEnter: y,
                                        onMouseLeave: g,
                                        onFocus: T,
                                        children: (0, h.jsx)(of.F, {
                                            className: oW().carouselWrapper,
                                            carouselElement: I,
                                            ref: d,
                                            isCarouselBetweenArrows: !0,
                                            controlsWrapperClassName: oW().carouselControls,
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
                oH = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, h.jsx)(oK, {});
                });
            var oY = a(15816),
                oq = a(8299),
                o$ = a(42205),
                oQ = a(16717),
                oG = a(14912),
                oZ = a(93346),
                oX = a.n(oZ);
            let oJ = (0, C.PA)((e) => {
                let { closeModal: t, withAdaptiveAspectRatio: a } = e,
                    i = (0, A.useRef)(null),
                    l = (0, aw.e)(),
                    {
                        sonataState: { isVHCoreRegistered: r },
                        fullscreenVideoPlayer: s,
                        advert: n,
                    } = (0, N.g)(),
                    { from: o } = (0, eW.f)({ pageId: nS.b.VIDEO_PLAYER, contextId: s.state.contextId, contextType: eU.K.Various }),
                    c = (0, oG.X)();
                (0, oY.u)();
                let { state: d, toggleFalse: u } = (0, eb.e)(!0),
                    { togglePlay: _ } = (0, te.D)({
                        playContextParams: { contextData: { type: eU.K.Various, meta: { id: oS.H.VARIOUS_CLIP_CONTEXT }, from: o }, loadContextMeta: !0 },
                        sonataState: s.state,
                        playbackId: nh.V.CLIP,
                    }),
                    m = (0, oq.X)({ clip: s.clips[s.clipActiveIndex], callback: _, disclaimerRejectHandler: t });
                return (
                    (0, A.useEffect)(() => {
                        let e, t, a;
                        if (i.current && l && r) {
                            let r, d;
                            (s.setSonataStatusBeforeClipStart(),
                                l.setVideoCoreContainer({ container: i.current, playbackId: nh.V.CLIP }),
                                l
                                    .setContext(
                                        {
                                            contextData: { type: eU.K.Various, meta: { id: oS.H.VARIOUS_CLIP_CONTEXT }, from: o },
                                            entitiesData: s.entitiesData,
                                            queueParams: { index: s.clipActiveIndex },
                                            loadContextMeta: !1,
                                        },
                                        nh.V.CLIP,
                                    )
                                    .then(() => {
                                        n.isAdvertShown || m();
                                    }));
                            let u = l.getState(nh.V.CLIP);
                            ((e = u.queueState.currentEntity.onChange((e) => {
                                var t;
                                let a = null == e ? void 0 : e.context.data.type,
                                    i = null == e ? void 0 : e.context.data.meta.id,
                                    l = null == e ? void 0 : e.entity.data.meta.id;
                                if (l) {
                                    let e = (0, o$.z)(s.ids, s.ids.indexOf(Number(l)));
                                    (s.setClipIndex(e), c((0, oQ.J)(s.ids, e)));
                                }
                                (s.state.setEntityMeta(null != (t = null == e ? void 0 : e.entity) ? t : null), a && s.state.setContextType(a), i && s.state.setContextId(i));
                            })),
                                (t = u.playerState.status.onChange((e) => {
                                    e && s.state.setStatus(e);
                                })),
                                (a = u.currentContext.onChange((e) => {
                                    (null == r || r(),
                                        null == d || d(),
                                        (r =
                                            null == e
                                                ? void 0
                                                : e.availableActions.moveBackward.onChange((e) => {
                                                      s.state.setCanMoveBackward(!!e);
                                                  })),
                                        (d =
                                            null == e
                                                ? void 0
                                                : e.availableActions.moveForward.onChange((e) => {
                                                      s.state.setCanMoveForward(!!e);
                                                  })));
                                })));
                        }
                        return () => {
                            (null == l || l.destroyVideoCore(nh.V.CLIP),
                                s.isPlayingSonataStatusBeforeClipStart && (null == l || l.resume()),
                                null == e || e(),
                                null == t || t(),
                                null == a || a());
                        };
                    }, [l, r, s, o, c, _, m, n.isAdvertShown]),
                    (0, A.useEffect)(() => {
                        s.state.status === sm.MT.PLAYING && u();
                    }, [s.state.status, u]),
                    (0, h.jsxs)('div', {
                        className: oX().root,
                        children: [
                            (0, h.jsx)('div', { onClick: _, ref: i, className: (0, ew.$)(oX().container, { [oX().container_adaptiveAspectRatio]: a }) }),
                            (0, h.jsx)('div', {
                                className: (0, ew.$)(oX().loadingIndicator, { [oX().loadingIndicator_showed]: d }),
                                children: (0, h.jsx)(tX.y, { size: 'm' }),
                            }),
                        ],
                    })
                );
            });
            var o0 = a(73240),
                o1 = a.n(o0);
            let o2 = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        {
                            advertBanners: {
                                banners: { topAdvertBanner: t },
                            },
                            fullscreenVideoPlayer: a,
                            modals: { disclaimerModal: i },
                        } = (0, N.g)(),
                        { defaultLayoutRef: l } = (0, j.g)(),
                        r = (0, A.useCallback)(() => {
                            window.history.back();
                        }, []),
                        s = (0, ov.p)(),
                        { notify: n } = (0, eo.l)(),
                        o = (0, aw.e)(),
                        c = (0, tq.j)(),
                        [d] = a.ids,
                        [u, _] = (0, A.useState)(!1),
                        m = a.modal.isOpened,
                        p = (0, A.useCallback)(
                            (e) => {
                                if (u && !m && e.url === lb.Z.main.href) return om(e);
                            },
                            [u, m],
                        );
                    (0, E.C)(p);
                    let v = (0, f.c)(() => {
                            let e = (0, op.q)(lp.K.IDS),
                                t = (0, op.q)(lp.K.ACTIVE_INDEX),
                                { clipIds: i, activeClipIndex: l } = (0, od.V)(e, t);
                            i.length
                                ? (a.setIds(i), a.setClipIndex(l), a.setAnimationState(!1), null == o || o.setEntityByIndex(a.clipActiveIndex, nh.V.CLIP), a.modal.open())
                                : (a.modal.close(), a.reset());
                        }),
                        x = (0, f.c)(() => {
                            if (a.modal.isOpened && !i.isOpened) {
                                if ((a.setAnimationState(!0), a.isOpenedFromMain)) {
                                    (s(lb.Z.main.href), _(!0), a.modal.close(), a.reset());
                                    return;
                                }
                                r();
                            }
                        });
                    (((e) => {
                        let { fullscreenVideoPlayer: t, advert: a } = (0, N.g)(),
                            i = (0, aw.e)(),
                            l = (0, nu.z)(),
                            r = (0, oy.K)(t.state.entityMeta);
                        (0, A.useEffect)(() => {
                            if (a.isAdvertShown) {
                                null == l || l.disable(nd.M.VIDEO_PLAYER);
                                return;
                            }
                            t.modal.isOpened
                                ? (null == l || l.disable(nd.M.MAIN),
                                  null == l || l.enable(nd.M.MAIN, nc.l.TOGGLE_MUTE),
                                  null == l || l.enable(nd.M.MAIN, nc.l.INCREASE_VOLUME),
                                  null == l || l.enable(nd.M.MAIN, nc.l.DECREASE_VOLUME),
                                  null == l || l.enable(nd.M.VIDEO_PLAYER))
                                : (null == l || l.disable(nd.M.VIDEO_PLAYER), null == l || l.enable(nd.M.MAIN));
                        }, [l, t.modal.isOpened, a.isAdvertShown]);
                        let s = null == i ? void 0 : i.getState(nh.V.CLIP);
                        (0, A.useEffect)(
                            () => (
                                null == l || l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.CLOSE, e),
                                null == l ||
                                    l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.TOGGLE_PLAY, () => {
                                        null == i || i.togglePause(nh.V.CLIP);
                                    }),
                                null == l || l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.LIKE, r),
                                null == l ||
                                    l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.MOVE_FORWARD, async () => {
                                        var e;
                                        (null == s || null == (e = s.currentContext.value) ? void 0 : e.availableActions.moveForward.value) &&
                                            (await (null == i ? void 0 : i.moveForward(nh.V.CLIP)));
                                    }),
                                null == l ||
                                    l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.MOVE_BACKWARD, async () => {
                                        var e;
                                        (null == s || null == (e = s.currentContext.value) ? void 0 : e.availableActions.moveBackward.value) &&
                                            (await (null == i ? void 0 : i.moveBackward(nh.V.CLIP)));
                                    }),
                                null == l ||
                                    l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.SLIDE_FORWARD, async () => {
                                        (null == s ? void 0 : s.playerState.progress.value.duration) && (await (null == i ? void 0 : i.slideForward(1, nh.V.CLIP)));
                                    }),
                                null == l ||
                                    l.addShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.SLIDE_BACKWARD, async () => {
                                        (null == s ? void 0 : s.playerState.progress.value.duration) && (await (null == i ? void 0 : i.slideBackward(1, nh.V.CLIP)));
                                    }),
                                () => {
                                    (null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.CLOSE),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.TOGGLE_PLAY),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.LIKE),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.MOVE_FORWARD),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.MOVE_BACKWARD),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.SLIDE_FORWARD),
                                        null == l || l.removeShortcutsListener(nd.M.VIDEO_PLAYER, nc.l.SLIDE_BACKWARD));
                                }
                            ),
                            [l, t.ids, e, r, i, s, a.isAdvertShown],
                        );
                    })(x),
                        0 === a.ids.length && x(),
                        (0, A.useEffect)(
                            () => () => {
                                (a.reset(), t.setIsShowBanner(!0));
                            },
                            [a, t, t.setIsShowBanner],
                        ),
                        (0, A.useEffect)(() => {
                            a.modal.isOpened ? t.setIsShowBanner(!1) : t.setIsShowBanner(!0);
                        }, [a.modal.isOpened, t, t.setIsShowBanner]));
                    let C = (0, f.c)(() => {
                        (a.setAnimationState(!0), s(lb.Z.main.href), a.modal.close(), a.reset());
                    });
                    return (
                        (0, A.useEffect)(() => {
                            if (a.isNotFound || a.isSomethingWrong) {
                                x();
                                let t = a.modal.isOpened ? en.u.FULLSCREEN_ERROR : en.u.ERROR;
                                n((0, h.jsx)(ec.h, { error: e({ id: 'error-messages.something-went-wrong' }) }), { containerId: t });
                            }
                        }, [a.isNotFound, a.isSomethingWrong, a.modal.isOpened, x, e, n]),
                        (0, A.useEffect)(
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
                                l = (0, A.useCallback)(
                                    (e) => {
                                        if (a && t && !i)
                                            return oC({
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
                                                        (null == (t = e.disclaimers) ? void 0 : t.every((e) => (0, oh.C)(e))) && (a = (0, ox.H)(e.disclaimers)),
                                                        {
                                                            clipId: e.clipId,
                                                            title: e.title,
                                                            thumbnail: e.thumbnail,
                                                            previewUrl: e.previewUrl,
                                                            duration: e.duration,
                                                            disclaimers: a,
                                                            version: e.version,
                                                            artists: e.artists.map((e) => {
                                                                let t = (0, I.N)(e),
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
                            (0, E.C)(l);
                        })(a),
                        (0, A.useEffect)(() => {
                            a.isNeededToLoad && a.modal.isOpened && d && a.getClips();
                        }, [a, a.isNeededToLoad, a.modal.isOpened, d]),
                        (0, h.jsx)(T.a, {
                            className: (0, ew.$)(o1().root, o1().important),
                            open: a.modal.isOpened,
                            onOpenChange: a.modal.onOpenChange,
                            onClose: x,
                            portalNode: l,
                            size: 'fullscreen',
                            placement: 'center',
                            showHeader: !1,
                            contentClassName: o1().modalContent,
                            closeOnOutsidePress: !1,
                            escapeKey: !1,
                            transitionDuration: 300 * !!a.withAnimation,
                            'data-test-id': $.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_MODAL,
                            children: (0, h.jsxs)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.VideoScreen,
                                pageIdForFrom: nS.b.VIDEO_PLAYER,
                                mainObjectType: y.DomainObjectType.Video,
                                mainObjectId: void 0 !== d ? String(d) : void 0,
                                children: [
                                    (0, h.jsxs)('header', {
                                        className: o1().header,
                                        children: [
                                            (0, h.jsx)(Q.$, {
                                                className: o1().closeButton,
                                                radius: 'round',
                                                color: 'secondary',
                                                size: 'm',
                                                icon: (0, h.jsx)(G.I, { variant: 'arrowDown', size: 'xs' }),
                                                onClick: x,
                                                'aria-label': e({ id: 'interface-actions.close' }),
                                                'data-test-id': $.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_CLOSE_BUTTON,
                                            }),
                                            (0, h.jsx)(ag.N, {
                                                className: o1().logoLink,
                                                href: '/',
                                                onClick: C,
                                                'aria-label': e({ id: 'navigation.page-main' }),
                                                'data-test-id': $.e8.videoPlayer.FULLSCREEN_VIDEO_PLAYER_LABEL_BUTTON,
                                                children: (0, h.jsx)(G.I, {
                                                    variant: 'musicLogoCenter'.concat(c),
                                                    className: o1()['logo_'.concat(c.toLocaleLowerCase())],
                                                }),
                                            }),
                                        ],
                                    }),
                                    (0, h.jsx)(oJ, { closeModal: x, withAdaptiveAspectRatio: !0 }),
                                    (0, h.jsx)(oH, {}),
                                    (0, h.jsx)(l8.Notification, {
                                        className: o1().notification,
                                        enableMultiContainer: !0,
                                        containerId: en.u.FULLSCREEN_INFO,
                                        position: 'bottom-center',
                                    }),
                                    (0, h.jsx)(l8.Notification, {
                                        className: o1().notification,
                                        enableMultiContainer: !0,
                                        containerId: en.u.FULLSCREEN_ERROR,
                                        position: 'bottom-center',
                                    }),
                                ],
                            }),
                        })
                    );
                }),
                o4 = (0, C.PA)(() => {
                    let {
                        settings: { isMobile: e },
                    } = (0, N.g)();
                    return e ? null : (0, h.jsx)(o2, {});
                });
            var o8 = a(31142),
                o3 = a.n(o8),
                o6 = a(84403),
                o5 = a(44502),
                o9 = a.n(o5);
            let o7 = (e) => {
                let { className: t, artistId: a, artistName: i } = e;
                return (0, h.jsxs)(ag.N, {
                    href: 'https://band.link/scanner?search='.concat(a, '&type=artist_id&service=yandex_music'),
                    className: (0, ew.$)(o9().root, t),
                    'data-test-id': $.e8.content.ARTIST_ABOUT_BANDLINK_SCANNER,
                    children: [
                        (0, h.jsx)(G.I, { className: o9().icon, variant: 'bandlink' }),
                        (0, h.jsxs)('div', {
                            className: o9().description,
                            children: [
                                (0, h.jsxs)('div', {
                                    className: o9().descriptionTitle,
                                    children: [
                                        (0, h.jsx)(ed.HL, {
                                            variant: 'div',
                                            size: 'l',
                                            weight: 'medium',
                                            className: o9().descriptionTitleText,
                                            children: (0, h.jsx)(eJ.A, { id: 'artist.artist-in-playlists' }),
                                        }),
                                        (0, h.jsx)(G.I, { variant: 'link', size: 'xxs', className: o9().descriptionTitleButton }),
                                    ],
                                }),
                                (0, h.jsx)(ed.HL, { variant: 'div', size: 'l', weight: 'medium', className: o9().descriptionArtist, children: null != i ? i : '' }),
                            ],
                        }),
                    ],
                });
            };
            var ce = a(67618),
                ct = a(45149),
                ca = a(70810),
                ci = a.n(ca);
            let cl = (e) => {
                    var t;
                    let { link: a, artistName: i, shouldSendAnalyticsOnNavigate: l } = e,
                        { formatMessage: r } = (0, q.A)(),
                        s = (0, ce.S)(),
                        n = (0, ct.D)(),
                        o = (0, f.c)(() => {
                            var e;
                            l && s({ to: y.AppScreen.Link, deepLink: null != (e = a.url) ? e : void 0 });
                        });
                    return (0, h.jsx)('div', {
                        ref: n,
                        children: (0, h.jsx)(ag.N, {
                            href: a.url,
                            className: ci().link,
                            target: '_blank',
                            'aria-label': r({ id: 'artist.artist-links-label' }, { artistName: i, linkName: a.title }),
                            onClick: o,
                            'data-test-id': $.OA.artists.ARTIST_SOCIAL_LINK,
                            children: (0, h.jsx)(tF._V, {
                                fit: 'contain',
                                className: ci().icon,
                                size: 100,
                                src: null != (t = a.imgUrl) ? t : void 0,
                                fallbackIconVariant: 'site',
                                fallbackIconSize: 'xs',
                                withAvatarReplace: !0,
                            }),
                        }),
                    });
                },
                cr = (e) => {
                    let { links: t, artistName: a, shouldSendAnalyticsOnNavigate: i } = e;
                    return (0, h.jsx)('div', {
                        className: ci().root,
                        'data-test-id': $.e8.content.ARTIST_ABOUT_SOCIAL_LINKS,
                        children: t.map((e, t) =>
                            (0, h.jsx)(
                                e2.B,
                                {
                                    objectType: y.DomainObjectType.Link,
                                    objectId: String(e.url),
                                    objectPosX: t + 1,
                                    objectPosY: 1,
                                    children: (0, h.jsx)(cl, { link: e, artistName: a, shouldSendAnalyticsOnNavigate: i }, e.url),
                                },
                                e.url,
                            ),
                        ),
                    });
                };
            var cs = a(61898),
                cn = a.n(cs);
            let co = (e) => {
                let { lastMonthListeners: t, lastMonthListenersDelta: a } = e,
                    i = (0, A.useMemo)(() => {
                        let e = (0, h.jsx)('br', {});
                        if (0 === a) return (0, h.jsx)(eJ.A, { id: 'artist.stats-same-listeners-per-month', values: { br: e } });
                        let t = (0, h.jsx)(ed.HL, {
                            variant: 'span',
                            className: (0, ew.$)({ [cn().statsNumber_positive]: a > 0, [cn().statsNumber_negative]: a < 0 }),
                            size: 'l',
                            weight: 'medium',
                            children: Math.abs(a).toLocaleString('ru'),
                        });
                        return a > 0
                            ? (0, h.jsx)(eJ.A, { id: 'artist.stats-more-listeners-per-month', values: { number: t, br: e, nbsp: '\xa0' } })
                            : (0, h.jsx)(eJ.A, { id: 'artist.stats-less-listeners-per-month', values: { number: t, br: e, nbsp: '\xa0' } });
                    }, [a]);
                return (0, h.jsxs)('div', {
                    'data-test-id': $.e8.content.ARTIST_ABOUT_STATS,
                    children: [
                        (0, h.jsx)(ed.HL, {
                            variant: 'div',
                            className: cn().title,
                            size: 'l',
                            weight: 'medium',
                            'data-test-id': $.e8.content.ARTIST_ABOUT_STATS_TITLE,
                            children: (0, h.jsx)(eJ.A, { id: 'artist.stats-listeners-per-month' }),
                        }),
                        (0, h.jsx)(ed.DZ, {
                            size: 'xxl',
                            variant: 'div',
                            className: cn().count,
                            'data-test-id': $.e8.content.ARTIST_ABOUT_STATS_COUNT,
                            children: t.toLocaleString('ru'),
                        }),
                        (0, h.jsx)(ed.HL, {
                            variant: 'div',
                            className: cn().stats,
                            size: 'l',
                            weight: 'medium',
                            'data-test-id': $.e8.content.ARTIST_ABOUT_STATS_DYNAMIC,
                            children: i,
                        }),
                    ],
                });
            };
            var cc = a(63028),
                cd = a.n(cc);
            let cu = (0, C.PA)((e) => {
                let { covers: t } = e,
                    { formatMessage: a } = (0, q.A)(),
                    {
                        modals: { imageSliderModal: i, artistAboutModal: l },
                    } = (0, N.g)(),
                    r = t.slice(0, 1),
                    s = t.length - 2 + 1,
                    n = (0, f.c)((e) => () => {
                        (l.close(), i.openImages({ images: t, initialSlideIndex: e }));
                    });
                return (0, h.jsxs)('div', {
                    className: cd().root,
                    'data-test-id': $.e8.content.ARTIST_ABOUT_IMAGE_SLIDER,
                    children: [
                        r.map((e, t) =>
                            (0, h.jsx)(
                                Q.$,
                                {
                                    className: cd().button,
                                    onClick: n(t),
                                    'aria-label': a({ id: 'slider.view-artist-covers' }),
                                    'data-test-id': $.e8.content.ARTIST_ABOUT_IMAGE_SLIDER_BUTTON,
                                    children: (0, h.jsx)(tF._V, { fit: 'contain', className: cd().image, src: e, size: 400, withAvatarReplace: !0 }),
                                },
                                t,
                            ),
                        ),
                        t[1] &&
                            (0, h.jsxs)(Q.$, {
                                className: cd().button,
                                onClick: n(1),
                                'aria-label': a({ id: 'slider.view-artist-covers' }),
                                'data-test-id': $.e8.content.ARTIST_ABOUT_IMAGE_SLIDER_BUTTON,
                                children: [
                                    (0, h.jsx)(tF._V, { fit: 'contain', className: cd().image, src: t[1], size: 400, withAvatarReplace: !0 }),
                                    (0, h.jsx)('div', {
                                        className: cd().moreCovers,
                                        children: (0, h.jsx)(ed.HL, {
                                            variant: 'span',
                                            className: cd().moreCoversText,
                                            size: 'm',
                                            weight: 'medium',
                                            children: (0, h.jsx)(eJ.A, { id: 'slider.images-left-count', values: { imagesLeft: s } }),
                                        }),
                                    }),
                                ],
                            }),
                    ],
                });
            });
            var c_ = a(69824),
                cm = a.n(c_);
            let cp = (0, C.PA)(() => {
                var e, t, a, i, l, r, s, n;
                let { formatMessage: o } = (0, q.A)(),
                    {
                        modals: { artistAboutModal: c },
                    } = (0, N.g)(),
                    { state: d, setState: u } = (0, eb.e)(!1),
                    _ = ((e) => {
                        let { formatMessage: t } = (0, q.A)();
                        return t(e === o6.o.COMPOSER ? { id: 'entity-names.composer' } : { id: 'entity-names.singer' });
                    })(c.artistType);
                return (0, h.jsxs)('div', {
                    className: cm().root,
                    children: [
                        c.isResolved &&
                            (0, h.jsxs)('header', {
                                className: cm().header,
                                'data-test-id': $.e8.content.ARTIST_ABOUT_HEADER,
                                children: [
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'm',
                                        weight: 'medium',
                                        className: cm().subtitle,
                                        'data-test-id': $.e8.content.ARTIST_ABOUT_HEADER_SUBTITLE,
                                        children: _,
                                    }),
                                    (0, h.jsx)(ed.DZ, {
                                        size: 'xxl',
                                        variant: 'div',
                                        className: cm().title,
                                        'data-test-id': $.e8.content.ARTIST_ABOUT_HEADER_TITLE,
                                        children: null == (e = c.artist) ? void 0 : e.name,
                                    }),
                                ],
                            }),
                        c.description &&
                            (0, h.jsx)(eS, {
                                moreText: o({ id: 'track-modal.read-more' }),
                                className: cm().descriptionWrapper,
                                buttonClassName: cm().readMoreButton,
                                buttonProps: { 'data-test-id': $.e8.content.ARTIST_ABOUT_DESCRIPTION_READ_MORE_BUTTON },
                                open: d,
                                onOpenChange: u,
                                lineClamp: 7,
                                withFade: !0,
                                'data-test-id': $.e8.content.ARTIST_ABOUT_DESCRIPTION,
                                children: (0, h.jsx)(
                                    ed.HL,
                                    {
                                        variant: 'div',
                                        className: cm().description,
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': $.e8.content.ARTIST_ABOUT_DESCRIPTION_TEXT,
                                        children: c.description,
                                    },
                                    null == (t = c.artist) ? void 0 : t.getKey('description'),
                                ),
                            }),
                        c.isArtistStatsAvailable &&
                            (0, h.jsx)(co, { lastMonthListeners: null != (s = c.lastMonthListeners) ? s : 0, lastMonthListenersDelta: c.lastMonthListenersDelta }),
                        c.isResolved &&
                            (0, h.jsx)(o7, {
                                className: cm().bandlinkScanner,
                                artistId: null == (a = c.artist) ? void 0 : a.id,
                                artistName: null == (i = c.artist) ? void 0 : i.name,
                            }),
                        c.links &&
                            (null == (l = c.links) ? void 0 : l.length) > 0 &&
                            (0, h.jsx)(cr, { links: c.links, artistName: null != (n = null == (r = c.artist) ? void 0 : r.name) ? n : '' }),
                        c.covers && c.covers.length > 0 && (0, h.jsx)(cu, { covers: c.covers }),
                    ],
                });
            });
            var cv = a(24352),
                cx = a.n(cv);
            let ch = () =>
                    (0, h.jsxs)('div', {
                        className: cx().root,
                        children: [(0, h.jsx)(eh.W, { className: cx().entityName }), (0, h.jsx)(eh.W, { className: cx().title }), (0, h.jsx)(eI.q, { count: 4 })],
                    }),
                cC = (0, C.PA)(() => {
                    let { formatMessage: e } = (0, q.A)(),
                        { notify: t } = (0, eo.l)(),
                        { contentRef: a } = (0, j.g)(),
                        {
                            modals: { artistAboutModal: i },
                            settings: { isMobile: l },
                        } = (0, N.g)();
                    (0, A.useEffect)(() => {
                        i.isRejected && (t((0, h.jsx)(ec.h, { error: e({ id: 'artist-errors.error-during-loading-artist-info' }) }), { containerId: en.u.ERROR }), i.close());
                    }, [i, i.isRejected, e, t]);
                    let r = (0, tb.L)(() => (i.isLoading ? (0, h.jsx)(ch, {}) : (0, h.jsx)(cp, {})));
                    return (0, h.jsxs)(T.a, {
                        placement: l ? 'default' : 'right',
                        size: l ? 'fullscreen' : 'fitContent',
                        open: i.modal.isOpened,
                        onClose: i.close,
                        contentClassName: o3().modalContent,
                        headerClassName: o3().header,
                        className: o3().root,
                        overlayClassName: o3().overlay,
                        onOpenChange: i.onOpenChange,
                        labelClose: e({ id: 'interface-actions.close' }),
                        portalNode: l ? null : a,
                        showHeader: !1,
                        'data-test-id': $.Xk.artist.ARTIST_ABOUT_MODAL,
                        children: [
                            (0, h.jsx)(Q.$, {
                                radius: 'round',
                                color: 'secondary',
                                size: 'xxs',
                                icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                className: o3().closeButton,
                                onClick: i.close,
                                'aria-label': e({ id: 'interface-actions.close' }),
                                'data-test-id': $.Xk.artist.ARTIST_ABOUT_MODAL_CLOSE_BUTTON,
                            }),
                            r,
                        ],
                    });
                });
            var cy = a(34712),
                cg = a(416),
                cA = a(11940),
                cb = a(41907),
                cf = a.n(cb);
            let cT = (0, C.PA)((e) => {
                var t, a, i, l, r, s, n;
                let { modal: o } = e,
                    { formatMessage: c } = (0, q.A)(),
                    { communication: d } = (0, N.g)(),
                    u = null == (t = o.modalItem) ? void 0 : t.content.isModal,
                    _ = null == (a = o.modalItem) ? void 0 : a.content.advDisclaimer,
                    [m, p] = (0, A.useState)(!1),
                    v = (0, A.useMemo)(() => {
                        var e;
                        return null == (e = o.modalItem)
                            ? void 0
                            : e.content.buttons.map((e) => {
                                  var t;
                                  return (0, h.jsx)(
                                      cg.t,
                                      {
                                          screenId: null == (t = o.modalItem) ? void 0 : t.screenId,
                                          anchorId: o.anchorId,
                                          button: e,
                                          buttonSize: 'default',
                                          buttonClassName: cf().button,
                                          textClassName: cf().buttonText,
                                          hide: o.close,
                                          feedbackToken: o.modalItem ? o.modalItem.feedbackToken : null,
                                      },
                                      e.text,
                                  );
                              });
                    }, [o]),
                    x = (0, A.useMemo)(() => {
                        let e = { bg: {}, title: {}, text: {}, disclaimer: {} };
                        if (!o.modalItem) return e;
                        let { bgUrl: t, bgUrlLarge: a, bgColor: i, titleColor: l, textColor: r, disclaimerColor: s } = o.modalItem.content;
                        return (
                            t && (e.bg['--bg-url'] = 'url("'.concat(t, '")')),
                            a && (e.bg['--bg-url-large'] = 'url("'.concat(a, '")')),
                            i && (e.bg.backgroundColor = i),
                            l && (e.title.color = l),
                            r && (e.text.color = r),
                            s && (e.disclaimer['--disclaimer-color'] = s),
                            e
                        );
                    }, [o]),
                    C = (0, A.useCallback)(() => {
                        (o.modalItem &&
                            o.modalItem.content.closeActionId &&
                            d.action(o.modalItem.anchorId, o.modalItem.screenId, o.modalItem.content.closeActionId, o.modalItem.feedbackToken),
                            o.close());
                    }, [o, d]),
                    y = (0, A.useMemo)(() => {
                        var e;
                        if (null == (e = o.modalItem) ? void 0 : e.content.logoUrl)
                            return (0, h.jsx)(tF._V, {
                                className: cf().image,
                                withAvatarReplace: !0,
                                withFallback: !1,
                                src: o.modalItem.content.logoUrl,
                                withAspectRatio: !0,
                                size: 400,
                                fit: 'cover',
                            });
                    }, [o]),
                    g = (0, A.useMemo)(() => {
                        var e;
                        return (
                            (null == (e = o.modalItem) ? void 0 : e.content.disclaimer) &&
                            (0, cA.r)(o.modalItem.content.disclaimer, ag.N, { className: cf().disclaimerLink, style: x.disclaimer, target: '_blank' })
                        );
                    }, [o, x]);
                return (0, h.jsxs)(T.a, {
                    style: x.bg,
                    className: (0, ew.$)(cf().root, u ? cf().root_modal : cf().root_fullscreen),
                    headerClassName: cf().modalHeader,
                    contentClassName: cf().modalContent,
                    header:
                        y &&
                        (0, h.jsx)('div', {
                            className: (0, ew.$)(cf().imageWrapper, cf().imageWrapper_header),
                            'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_HEADER_LOGO,
                            children: y,
                        }),
                    open: o.isOpened,
                    onOpenChange: o.onOpenChange,
                    onClose: C,
                    closeOnOutsidePress: !1,
                    size: u ? 'fitContent' : 'fullscreen',
                    overlayColor: u ? 'full' : 'transparent',
                    placement: 'center',
                    labelClose: c({ id: 'interface-actions.close' }),
                    customCloseButton: (0, h.jsx)(
                        Q.$,
                        {
                            radius: 'round',
                            size: 'xxs',
                            icon: (0, h.jsx)(G.I, { className: cf().closeButtonIcon, variant: 'close', size: 'xxs' }),
                            onClick: C,
                            'aria-label': c({ id: 'interface-actions.close' }),
                            className: cf().closeButton,
                            withHover: !1,
                            'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_CLOSE_CROSS_BUTTON,
                        },
                        ''.concat(null == (i = o.modalItem) ? void 0 : i.anchorId, '-').concat(null == (l = o.modalItem) ? void 0 : l.content.closeActionId),
                    ),
                    'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL,
                    children: [
                        (0, h.jsxs)('div', {
                            className: cf().container,
                            children: [
                                (0, h.jsxs)('div', {
                                    className: cf().wrapper,
                                    children: [
                                        y &&
                                            (0, h.jsx)('div', {
                                                className: (0, ew.$)(cf().imageWrapper, cf().imageWrapper_content),
                                                'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_CONTENT_LOGO,
                                                children: y,
                                            }),
                                        (null == (r = o.modalItem) ? void 0 : r.content.title) &&
                                            (0, h.jsx)(ed.DZ, {
                                                className: cf().title,
                                                style: x.title,
                                                size: 'xl',
                                                weight: 'black',
                                                variant: 'h1',
                                                lineClamp: 3,
                                                'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_TITLE_TEXT,
                                                children: o.modalItem.content.title,
                                            }),
                                        (null == (s = o.modalItem) ? void 0 : s.content.text) &&
                                            (0, h.jsx)(ed.DZ, {
                                                className: cf().text,
                                                style: x.text,
                                                size: 'xs',
                                                variant: 'h2',
                                                lineClamp: 4,
                                                'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_CONTENT_TEXT,
                                                children: o.modalItem.content.text,
                                            }),
                                        (0, h.jsx)(tV.r, {
                                            page: tz.l.MUSIC_DEEPLINK_SCREEN,
                                            places: [tW.R.TOP_BUTTON],
                                            children: (0, h.jsx)('div', { className: cf().buttons, children: v }),
                                        }),
                                    ],
                                }),
                                (0, h.jsxs)('div', {
                                    className: cf().disclaimerWrapper,
                                    style: x.disclaimer,
                                    children: [
                                        (0, h.jsx)(ed.HL, {
                                            className: cf().disclaimer,
                                            type: 'text',
                                            variant: 'div',
                                            size: 'xs',
                                            weight: 'normal',
                                            'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_DISCLAIMER,
                                            children: g,
                                        }),
                                        _ &&
                                            (0, h.jsxs)(cy.AM, {
                                                placement: u ? 'top' : 'top-start',
                                                open: m,
                                                onOpenChange: p,
                                                offsetOptions: 8,
                                                transform: !1,
                                                children: [
                                                    (0, h.jsxs)(Q.$, {
                                                        variant: 'text',
                                                        color: 'secondary',
                                                        withHover: !1,
                                                        withRipple: !1,
                                                        className: (0, ew.$)(
                                                            cf().advDisclaimerTrigger,
                                                            u ? cf().advDisclaimerTrigger_modal : cf().advDisclaimerTrigger_fullscreen,
                                                        ),
                                                        'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_ADV_DISCLAIMER_TRIGGER_BUTTON,
                                                        children: [
                                                            (0, h.jsx)(eJ.A, { id: 'ads.ad' }),
                                                            (0, h.jsx)(G.I, { variant: 'moreOutlined', size: u ? 'xxxs' : 'xxs' }),
                                                        ],
                                                    }),
                                                    (0, h.jsx)(cy.hl, {
                                                        className: cf().advDisclaimerPopover,
                                                        children: (0, h.jsx)(ed.HL, {
                                                            className: cf().advDisclaimerText,
                                                            variant: 'p',
                                                            type: 'text',
                                                            size: 'xs',
                                                            weight: 'medium',
                                                            'data-test-id': $.Kq.communicationModal.COMMUNICATION_MODAL_ADV_DISCLAIMER_TEXT,
                                                            children: _,
                                                        }),
                                                    }),
                                                ],
                                            }),
                                    ],
                                }),
                            ],
                        }),
                        !u && (null == (n = o.modalItem) ? void 0 : n.content.withShadow) && (0, h.jsx)('div', { className: cf().gradientOverlay }),
                    ],
                });
            });
            a(21867);
            var cj = a(41792),
                cN = a.n(cj);
            let ck = (0, C.PA)(() => {
                var e, t, a, i;
                let {
                        settings: { isMobile: l },
                        modals: { imageSliderModal: r },
                    } = (0, N.g)(),
                    { formatMessage: s } = (0, q.A)(),
                    { contentRef: n } = (0, j.g)(),
                    o = (0, nu.z)(),
                    c = (0, A.useRef)(null),
                    [d, u] = (0, A.useState)(!0),
                    [_, m] = (0, A.useState)(!1),
                    [p, v] = (0, A.useState)(0),
                    x = (null != (i = null == (e = r.images) ? void 0 : e.length) ? i : 0) > 1,
                    C = (0, f.c)(() => {
                        var e;
                        null == (e = c.current) || e.swiper.slideNext();
                    }),
                    y = (0, f.c)(() => {
                        var e;
                        null == (e = c.current) || e.swiper.slidePrev();
                    }),
                    g = (0, f.c)((e) => {
                        (u(e.isBeginning), m(e.isEnd), v(e.activeIndex));
                    });
                return (
                    (0, A.useEffect)(() => {
                        setTimeout(() => {
                            var e, t, a;
                            (null == (e = c.current) ? void 0 : e.swiper) &&
                                (u(0 === c.current.swiper.activeIndex),
                                m(c.current.swiper.activeIndex === (null != (a = null == (t = r.images) ? void 0 : t.length) ? a : 0) - 1),
                                v(c.current.swiper.activeIndex));
                        });
                    }, [null == (t = r.images) ? void 0 : t.length, l]),
                    (0, A.useEffect)(() => {
                        r.modal.isOpened
                            ? (null == o || o.disable(nd.M.MAIN, nc.l.CLOSE),
                              null == o || o.disable(nd.M.MAIN, nc.l.SLIDE_BACKWARD),
                              null == o || o.disable(nd.M.MAIN, nc.l.SLIDE_FORWARD),
                              null == o || o.enable(nd.M.IMAGE_SLIDER, nc.l.CLOSE))
                            : (null == o || o.disable(nd.M.IMAGE_SLIDER, nc.l.CLOSE),
                              null == o || o.enable(nd.M.MAIN, nc.l.CLOSE),
                              null == o || o.enable(nd.M.MAIN, nc.l.SLIDE_BACKWARD),
                              null == o || o.enable(nd.M.MAIN, nc.l.SLIDE_FORWARD));
                    }, [o, r.modal.isOpened]),
                    (0, A.useEffect)(
                        () => (
                            null == o ||
                                o.addShortcutsListener(nd.M.IMAGE_SLIDER, nc.l.CLOSE, () => {
                                    r.modal.isOpened && r.close();
                                }),
                            () => {
                                (null == o || o.removeShortcutsListener(nd.M.IMAGE_SLIDER, nc.l.CLOSE),
                                    null == o || o.disable(nd.M.IMAGE_SLIDER, nc.l.CLOSE),
                                    null == o || o.enable(nd.M.MAIN, nc.l.CLOSE),
                                    null == o || o.enable(nd.M.MAIN, nc.l.SLIDE_BACKWARD),
                                    null == o || o.enable(nd.M.MAIN, nc.l.SLIDE_FORWARD),
                                    r.close());
                            }
                        ),
                        [o, r],
                    ),
                    (0, h.jsxs)(T.a, {
                        className: (0, ew.$)(cN().root, { [cN().root_mobile]: l }),
                        contentClassName: cN().modalContent,
                        open: r.modal.isOpened,
                        size: l ? 'fullscreen' : 'fitContent',
                        placement: 'center',
                        showHeader: !1,
                        isMobile: l,
                        onClose: r.close,
                        escapeKey: !1,
                        onOpenChange: r.modal.onOpenChange,
                        portalNode: l ? null : n,
                        withAnimation: !r.modal.isOpened,
                        'data-test-id': $.e8.imageSlider.IMAGE_SLIDER_MODAL,
                        children: [
                            (0, h.jsx)('div', {
                                className: cN().leftArrowWrapper,
                                children:
                                    x &&
                                    (0, h.jsx)(Q.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'arrowLeft', size: 'xxs' }),
                                        onClick: y,
                                        disabled: d,
                                        'aria-label': s({ id: 'slider.prev-image' }),
                                        'data-test-id': $.e8.imageSlider.IMAGE_SLIDER_MODAL_PREV_SLIDE_BUTTON,
                                    }),
                            }),
                            (0, h.jsx)('div', {
                                className: cN().rightArrowWrapper,
                                children:
                                    x &&
                                    (0, h.jsx)(Q.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'arrowRight', size: 'xxs' }),
                                        onClick: C,
                                        disabled: _,
                                        'aria-label': s({ id: 'slider.next-image' }),
                                        'data-test-id': $.e8.imageSlider.IMAGE_SLIDER_MODAL_NEXT_SLIDE_BUTTON,
                                    }),
                            }),
                            (0, h.jsx)(Q.$, {
                                radius: 'round',
                                color: 'secondary',
                                size: 'xxs',
                                icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                className: cN().closeButton,
                                onClick: r.close,
                                'aria-label': s({ id: 'slider.close-image-modal' }),
                                'data-test-id': $.e8.imageSlider.IMAGE_SLIDER_MODAL_CLOSE_BUTTON,
                            }),
                            (0, h.jsx)('div', {
                                className: cN().content,
                                children: (0, h.jsx)(sd.RC, {
                                    initialSlide: r.initialSlideIndex,
                                    className: cN().slider,
                                    wrapperClass: cN().wrapper,
                                    ref: c,
                                    onActiveIndexChange: g,
                                    a11y: { enabled: !0, containerMessage: s({ id: 'slider.image-slider-modal' }) },
                                    pagination: { dynamicBullets: !0, dynamicMainBullets: 4 },
                                    modules: [sc.dK, sc.s3],
                                    keyboard: !0,
                                    children:
                                        null == (a = r.images)
                                            ? void 0
                                            : a.map((e, t) => {
                                                  var a, i;
                                                  let l = ((e, t) => e >= t - 5 && e <= t + 5)(t, p) ? e : void 0;
                                                  return (0, h.jsxs)(
                                                      sd.qr,
                                                      {
                                                          className: cN().slide,
                                                          'data-test-id': $.e8.imageSlider.IMAGE_SLIDER_MODAL_SLIDE,
                                                          children: [
                                                              (0, h.jsx)(tF._V, {
                                                                  fit: 'contain',
                                                                  className: (0, ew.$)(cN().image, { [cN().image_loading]: !r.isImageLoaded(l) }),
                                                                  src: l,
                                                                  size: r.sizeImage,
                                                                  tabIndex: t === p ? 0 : -1,
                                                                  'aria-roledescription': s({ id: 'slider.slide' }),
                                                                  'aria-label': s(
                                                                      { id: 'slider.image-counter' },
                                                                      { index: t + 1, count: null != (i = null == (a = r.images) ? void 0 : a.length) ? i : 0 },
                                                                  ),
                                                                  onLoadBySrc: r.setImageIsLoaded,
                                                                  withLoadingIndicator: !1,
                                                                  withSrcSet: !1,
                                                                  withAvatarReplace: !0,
                                                                  withAspectRatio: r.withAspectRatio,
                                                              }),
                                                              t === p &&
                                                                  (0, h.jsx)('div', {
                                                                      className: (0, ew.$)(cN().loadingIndicator, {
                                                                          [cN().loadingIndicator_showed]: !r.isImageLoaded(l),
                                                                      }),
                                                                      children: (0, h.jsx)(tX.y, { size: 'm' }),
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
            var cS = a(94854),
                cI = a(46372),
                cL = a(81217),
                cE = a(30664),
                cM = a(6489),
                cP = a.n(cM);
            let cO = (e) => {
                    let { title: t, description: a, withSubtitle: i } = e;
                    return (0, h.jsxs)('div', {
                        className: cP().root,
                        children: [
                            (0, h.jsx)(ed.DZ, {
                                variant: 'h1',
                                size: 'l',
                                weight: 'bold',
                                className: (0, ew.$)(cP().title, { [cP().title_withSubtitle]: i }),
                                dangerouslySetInnerHTML: { __html: (0, ei.ky)(t) },
                                'data-test-id': $.Kq.multivibe.MULTIVIBE_MODAL_TITLE,
                            }),
                            i &&
                                (0, h.jsx)(ed.HL, {
                                    variant: 'div',
                                    type: 'entity',
                                    size: 'l',
                                    weight: 'medium',
                                    className: cP().subtitle,
                                    children: (0, h.jsx)(eJ.A, { id: 'multivibe.modal-subtitle' }),
                                }),
                            (0, h.jsx)(ed.HL, {
                                variant: 'div',
                                type: 'text',
                                size: 'l',
                                weight: 'medium',
                                className: cP().description,
                                dangerouslySetInnerHTML: { __html: (0, ei.ky)(a) },
                                'data-test-id': $.Kq.multivibe.MULTIVIBE_MODAL_DESCRIPTION,
                            }),
                        ],
                    });
                },
                cw = (0, C.PA)((e) => {
                    let { roomId: t, onClose: a } = e,
                        { formatMessage: i } = (0, q.A)(),
                        { initCopyVibeRoomInviteLink: l } = (0, cI.r)({ onSuccess: a }),
                        r = (0, cS.D)(),
                        s = (0, f.c)(() => {
                            r({ actionType: y.ActionType.Copied, userInteractionType: y.UserInteractionType.Tap });
                            let { copy: e } = l();
                            e(t);
                        });
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (0, h.jsx)(cE.t, { src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a58b7c30bdb737c087aeab4/%%' }),
                            (0, h.jsx)(cO, { title: i({ id: 'multivibe.only-member-modal-title' }), description: i({ id: 'multivibe.only-member-modal-description' }) }),
                            (0, h.jsx)(Q.$, {
                                color: 'primary',
                                size: 'default',
                                onClick: s,
                                radius: 'xxxl',
                                isBlock: !0,
                                'data-test-id': $.Kq.multivibe.MULTIVIBE_COPY_LINK_BUTTON,
                                children: i({ id: 'interface-actions.copy-link' }),
                            }),
                            (0, h.jsx)(cL.j, {}),
                        ],
                    });
                }),
                cR = (0, C.PA)((e) => {
                    let { roomId: t } = e,
                        { multivibe: a } = (0, N.g)(),
                        { disabledRoomInfoModal: i } = a;
                    return ((0, oY.u)(), (0, h.jsx)(cw, { roomId: t, onClose: i.close }));
                });
            var cD = a(47225),
                cB = a.n(cD);
            let cF = (0, C.PA)((e) => {
                    let {
                            modalModel: t,
                            children: a,
                            header: i,
                            ariaLabel: l,
                            closeButtonDataTestId: r,
                            className: s,
                            contentClassName: n,
                            headerClassName: o,
                            closeOnOutsidePress: c,
                            'data-test-id': d,
                        } = e,
                        {
                            settings: { isMobile: u },
                        } = (0, N.g)(),
                        { contentRef: _ } = (0, j.g)(),
                        { formatMessage: m } = (0, q.A)();
                    return (0, h.jsx)(T.a, {
                        'aria-label': l,
                        className: (0, ew.$)(cB().root, s),
                        contentClassName: (0, ew.$)(cB().content, n),
                        header: i,
                        headerClassName: (0, ew.$)(cB().header, o),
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
                        closeButtonProps: u && { hidden: !0 },
                        closeButtonDataTestId: r,
                        'data-test-id': d,
                        children: a,
                    });
                }),
                cU = (e) => {
                    let { modalModel: t, children: a } = e;
                    return (0, h.jsx)(cF, {
                        modalModel: t,
                        closeButtonDataTestId: $.Kq.multivibe.MULTIVIBE_MODAL_CLOSE_BUTTON,
                        'data-test-id': $.Kq.multivibe.MULTIVIBE_MODAL,
                        children: a,
                    });
                },
                cV = (0, C.PA)((e) => {
                    let { roomId: t } = e,
                        { multivibe: a } = (0, N.g)(),
                        { resetDisabledRoomId: i, disabledRoomInfoModal: l } = a;
                    return (
                        (0, A.useEffect)(() => () => i(), [i]),
                        (0, h.jsx)(cU, {
                            modalModel: l,
                            children: (0, h.jsx)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.MultivibeUnifiedScreen,
                                pageIdForFrom: nS.b.MULTIVIBE_UNIFIED_SCREEN,
                                pageStyle: y.PageStyles.Sheet,
                                pagePlacement: y.PagePlacements.Bottom,
                                children: (0, h.jsx)(e1.F, {
                                    blockId: '',
                                    blockType: '',
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, h.jsx)(cR, { roomId: t }),
                                }),
                            }),
                        })
                    );
                });
            var cz = a(73531);
            let cW = (0, C.PA)((e) => {
                let { onLinkCreateSuccess: t } = e,
                    { formatMessage: a } = (0, q.A)();
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)(cE.t, { src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a58b7c40bdb737c087aeab5/%%' }),
                        (0, h.jsx)(cO, {
                            title: a({ id: 'multivibe.invite-modal-invalid-title' }),
                            description: a({ id: 'multivibe.invite-modal-invalid-description' }),
                        }),
                        (0, h.jsx)(cz.M, { isBlock: !0, title: a({ id: 'multivibe.invite-modal-invalid-button-text' }), onSuccess: t }),
                        (0, h.jsx)(cL.j, {}),
                    ],
                });
            });
            var cK = a(47964);
            let cH = (0, C.PA)((e) => {
                let { seeds: t } = e,
                    { formatMessage: a } = (0, q.A)(),
                    { screen: i } = (0, nA.j)(),
                    l = null == i ? void 0 : i.pageIdForFrom,
                    r = (0, e0.g)(),
                    { togglePlay: s, isPlaying: n } = (0, cK.B)({ seeds: t, pageIdForFrom: l, blockIdForFrom: y.EntityTypes.Multiwave }),
                    o = (0, f.c)(() => {
                        (n || r(), s());
                    });
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)(cE.t, {}),
                        (0, h.jsx)(cO, { title: a({ id: 'multivibe.enabled-room-modal-title' }), description: a({ id: 'multivibe.enabled-room-modal-description' }) }),
                        (0, h.jsx)(Q.$, {
                            color: 'primary',
                            size: 'default',
                            onClick: o,
                            radius: 'xxxl',
                            isBlock: !0,
                            'data-test-id': $.Kq.multivibe.MULTIVIBE_PLAY_ROOM_BUTTON,
                            children: a({ id: 'multivibe.enabled-room-modal-button-text' }),
                        }),
                        (0, h.jsx)(cL.j, {}),
                    ],
                });
            });
            var cY = a(67879),
                cq = a(27506),
                c$ = a(50550),
                cQ = a.n(c$);
            let cG = (0, C.PA)((e) => {
                let { room: t, member: a } = e,
                    { formatMessage: i } = (0, q.A)(),
                    { enterVibeRoom: l, isPending: r } = ((e) => {
                        var t, a;
                        let { room: i } = e,
                            { multivibe: l } = (0, N.g)(),
                            { notify: r } = (0, eo.l)(),
                            { formatMessage: s } = (0, q.A)(),
                            { screen: n } = (0, nA.j)(),
                            o = null == n ? void 0 : n.pageIdForFrom,
                            c = (0, e0.g)(),
                            { resetContext: d, isPlaying: u } = (0, cK.B)({
                                seeds: null != (a = null == (t = i.wave) ? void 0 : t.seeds) ? a : [],
                                pageIdForFrom: o,
                                blockIdForFrom: y.EntityTypes.Multiwave,
                            }),
                            [_, m] = (0, A.useState)(!1),
                            p = (0, A.useRef)(!1);
                        return {
                            enterVibeRoom: (0, f.c)(async () => {
                                if (p.current) return;
                                (m(!0), (p.current = !0));
                                let e = await l.enterRoom({ roomId: i.id }),
                                    t = l.duplicateRoomId;
                                if ((t && e === cq.F.ERROR && l.errorName === cY.z.ROOM_DUPLICATION && (e = await l.enterRoom({ roomId: t })), e === cq.F.ERROR))
                                    r((0, h.jsx)(ec.h, { error: s({ id: 'error-messages.error-during-action' }) }), { containerId: en.u.ERROR });
                                else {
                                    var a, n;
                                    let e = l.invitationRoom,
                                        t = null != (n = null == e || null == (a = e.wave) ? void 0 : a.seeds) ? n : [];
                                    (await d(t), u || c());
                                }
                                (m(!1), (p.current = !1));
                            }),
                            isPending: _,
                        };
                    })({ room: t }),
                    s = (0, f.c)(() => l()),
                    { name: n, cover: o } = a;
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)('div', {
                            className: cQ().imageContainer,
                            children: (0, h.jsx)(cE.t, {
                                src: o.uri,
                                className: (0, ew.$)(cQ().multivibeCover, cQ().guestAvatar),
                                imageClassName: cQ().multivibeAvatar,
                                withSrcSet: !1,
                                withAspectRatio: !1,
                                withTopSpace: !1,
                            }),
                        }),
                        (0, h.jsx)(cO, {
                            title: i({ id: 'multivibe.invite-modal-valid-title' }, { name: n }),
                            description: i({ id: 'multivibe.invite-modal-valid-description' }),
                        }),
                        (0, h.jsx)(Q.$, {
                            color: 'primary',
                            size: 'default',
                            onClick: s,
                            disabled: r,
                            spinner: r ? (0, h.jsx)(tX.y, { size: 'xs' }) : void 0,
                            radius: 'xxxl',
                            isBlock: !0,
                            'data-test-id': $.Kq.multivibe.MULTIVIBE_JOIN_ROOM_BUTTON,
                            children: i({ id: 'multivibe.invite-modal-valid-button-text' }),
                        }),
                        (0, h.jsx)(cL.j, {}),
                    ],
                });
            });
            var cZ = a(1500);
            let cX = (0, C.PA)((e) => {
                let { onButtonClick: t } = e,
                    { formatMessage: a } = (0, q.A)();
                return (0, h.jsxs)(h.Fragment, {
                    children: [
                        (0, h.jsx)(cE.t, {}),
                        (0, h.jsx)(cO, { title: a({ id: 'multivibe.invite-modal-draft-title' }), description: a({ id: 'multivibe.invite-modal-draft-description' }) }),
                        (0, h.jsx)(cZ.m, { onButtonClick: t }),
                        (0, h.jsx)(cL.j, {}),
                    ],
                });
            });
            var cJ = a(8962);
            let c0 = (0, C.PA)((e) => {
                    var t, a;
                    let { children: i } = e,
                        { multivibe: l, vibe: r } = (0, N.g)(),
                        { invitationRoom: s, inviteModal: n, isGetRoomByIdLoading: o } = l;
                    (0, oY.u)();
                    let c = ((e) => {
                        var t, a;
                        let { sonataState: i, vibe: l } = (0, N.g)();
                        return i.isVibeContext && (0, cJ._)(null != (a = null == (t = l.meta) ? void 0 : t.seeds) ? a : [], e) && i.isPlaying;
                    })(null != (a = null == s || null == (t = s.wave) ? void 0 : t.seeds) ? a : []);
                    return ((0, A.useEffect)(() => {
                        c && n.close();
                    }, [c, n]),
                    o || r.isApplying || c)
                        ? (0, h.jsx)('div', { className: cQ().spinnerWrapper, children: (0, h.jsx)(tX.y, { size: 'xl' }) })
                        : i;
                }),
                c1 = (0, C.PA)(() => {
                    var e, t;
                    let { multivibe: a, user: i } = (0, N.g)(),
                        { inviteModal: l, invitationRoom: r } = a,
                        s = l.close,
                        n = null != (t = null == r || null == (e = r.wave) ? void 0 : e.seedsId) ? t : '',
                        { blockType: o, content: c } = (0, tb.L)(() => {
                            var e, t;
                            if (!r) return { blockType: y.EntityTypes.MultivibeInvalidInvitation, content: (0, h.jsx)(cW, { onLinkCreateSuccess: s }) };
                            let { isDraft: a, isDisabled: l, isEnabled: n, owner: o, members: c } = r,
                                d = o.uid && o.uid === i.puid,
                                u = c[0],
                                _ = o.isActive ? o : u,
                                m = (null == _ ? void 0 : _.uid) && _.uid === i.puid,
                                p = null != (t = null == (e = r.wave) ? void 0 : e.seeds) ? t : [];
                            return n
                                ? { blockType: y.EntityTypes.MultivibeAlreadyExists, content: (0, h.jsx)(cH, { seeds: p }) }
                                : a && d
                                  ? { blockType: y.EntityTypes.MultivibePendingInvitation, content: (0, h.jsx)(cX, { onButtonClick: s }) }
                                  : a && !d && o
                                    ? { blockType: y.EntityTypes.MultivibeAcceptingInvitation, content: (0, h.jsx)(cG, { room: r, member: o }) }
                                    : l && m
                                      ? { blockType: y.EntityTypes.MultivibeAlone, content: (0, h.jsx)(cw, { roomId: r.id, onClose: s }) }
                                      : l && !m && _
                                        ? { blockType: y.EntityTypes.MultivibeAcceptingInvitation, content: (0, h.jsx)(cG, { room: r, member: _ }) }
                                        : { blockType: y.EntityTypes.MultivibeInvalidInvitation, content: (0, h.jsx)(cW, { onLinkCreateSuccess: s }) };
                        });
                    return (0, h.jsx)(cU, {
                        modalModel: l,
                        children: (0, h.jsx)(g.a, {
                            shouldTrackIncomingDeeplink: !1,
                            pageId: y.AppScreen.MultivibeUnifiedScreen,
                            pageIdForFrom: nS.b.MULTIVIBE_UNIFIED_SCREEN,
                            pageStyle: y.PageStyles.Sheet,
                            pagePlacement: y.PagePlacements.Bottom,
                            children: (0, h.jsx)(e1.F, {
                                blockId: '',
                                blockType: o,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, h.jsx)(e2.B, {
                                    objectId: n,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    objectType: y.DomainObjectType.Wave,
                                    children: (0, h.jsx)(c0, { children: c }),
                                }),
                            }),
                        }),
                    });
                });
            var c2 = a(45958),
                c4 = a.n(c2);
            let c8 = (0, C.PA)(() => {
                    let { multivibe: e } = (0, N.g)(),
                        { formatMessage: t } = (0, q.A)(),
                        { promoModal: a } = e;
                    return (
                        (0, oY.u)(),
                        (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(cE.t, {
                                    src: 'avatars.mds.yandex.net/get-music-misc/28052/img.6a4e4cb644dcec5277bcec98/%%',
                                    className: c4().imageWrapper,
                                    size: 400,
                                    withTopSpace: !1,
                                }),
                                (0, h.jsx)(cO, {
                                    title: t({ id: 'multivibe.promo-modal-title' }),
                                    description: t({ id: 'multivibe.promo-modal-description' }),
                                    withSubtitle: !0,
                                }),
                                (0, h.jsx)(cz.M, { isBlock: !0, title: t({ id: 'interface-actions.copy-link' }), onSuccess: a.close }),
                                (0, h.jsx)(cL.j, {}),
                            ],
                        })
                    );
                }),
                c3 = (0, C.PA)(() => {
                    let { multivibe: e } = (0, N.g)(),
                        { promoModal: t } = e;
                    return (0, h.jsx)(cU, {
                        modalModel: t,
                        children: (0, h.jsx)(g.a, {
                            shouldTrackIncomingDeeplink: !1,
                            pageId: y.AppScreen.MultivibeSendingInvitationScreen,
                            pageIdForFrom: nS.b.MULTIVIBE_SENDING_INVITATION_SCREEN,
                            pageStyle: y.PageStyles.Sheet,
                            pagePlacement: y.PagePlacements.Bottom,
                            children: (0, h.jsx)(e1.F, { blockId: '', blockType: '', blockPosX: 1, blockPosY: 1, objectsCount: 1, children: (0, h.jsx)(c8, {}) }),
                        }),
                    });
                });
            var c6 = a(40617),
                c5 = a(21944),
                c9 = a(71594);
            let c7 = (e, t) => (c9.s.test(e) ? e : 0 === e.trim().length ? ''.concat(t, 'px') : ''.concat(Math.max(Number(e), t), 'px'));
            var de = a(639),
                dt = a.n(de);
            let da = (e) => {
                let { closeToast: t } = e;
                return (0, h.jsx)(l5.$, {
                    closeToast: t,
                    cover: (0, h.jsx)(G.I, { className: dt().icon, size: 'xs', variant: 'chain' }),
                    message: (0, h.jsx)(ed.HL, {
                        className: dt().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, h.jsx)(eJ.A, { id: 'notifications-info.html-code-copied' }),
                    }),
                    coverRadius: 's',
                });
            };
            var di = a(19051),
                dl = a.n(di);
            let dr = (0, C.PA)((e) => {
                let { entity: t } = e,
                    { formatMessage: a } = (0, q.A)(),
                    { language: i } = (0, tI.h)(),
                    { notify: l } = (0, eo.l)(),
                    { fullscreenPlayer: r } = (0, N.g)();
                (0, A.useEffect)(() => {
                    t.setListenMessage((e) => a({ id: 'share.iframe-listen' }, { html: e }));
                }, [t, a]);
                let s = (0, f.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        t.setWidth(a);
                    }),
                    n = (0, f.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        !c9.s.test(a) && (0 === a.length || Number.isNaN(Number(a)) || Number(a) < c5.JQ) && t.setWidth(String(c5.JQ));
                    }),
                    o = (0, f.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        t.setHeight(a);
                    }),
                    c = (0, f.c)((e) => {
                        let {
                            target: { value: a },
                        } = e;
                        !c9.s.test(a) && (0 === a.length || Number.isNaN(Number(a)) || Number(a) < c5.IR) && t.setHeight(String(c5.IR));
                    }),
                    d = { width: c7(t.width, c5.JQ), height: c7(t.height, c5.IR) },
                    u = t.iframeUri.replace(c5.bL, i),
                    _ = t.iframeCode.replace(c5.bL, i),
                    m = (0, f.c)(async () => {
                        (await window.navigator.clipboard.writeText(_), l((0, h.jsx)(da, {}), { containerId: r.isOpened ? en.u.FULLSCREEN_INFO : en.u.INFO }));
                    });
                return (0, h.jsxs)('div', {
                    className: dl().root,
                    'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR,
                    children: [
                        (0, h.jsxs)('form', {
                            className: dl().controls,
                            children: [
                                (0, h.jsxs)('div', {
                                    className: dl().settings,
                                    children: [
                                        (0, h.jsx)(c6.p, {
                                            containerClassName: dl().sizeInputContainer,
                                            size: 'xxxs',
                                            value: t.width,
                                            variant: 'secondary',
                                            pattern: '^\\d+(px|%)?$',
                                            min: c5.JQ,
                                            required: !0,
                                            onChange: s,
                                            onBlur: n,
                                            'aria-label': a({ id: 'share.iframe-editor-width' }),
                                            'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR_WIDTH_INPUT,
                                        }),
                                        (0, h.jsx)(G.I, { size: 'xs', variant: 'close' }),
                                        (0, h.jsx)(c6.p, {
                                            containerClassName: dl().sizeInputContainer,
                                            size: 'xxxs',
                                            value: t.height,
                                            pattern: '^\\d+(px|%)?$',
                                            variant: 'secondary',
                                            min: c5.IR,
                                            required: !0,
                                            onChange: o,
                                            onBlur: c,
                                            'aria-label': a({ id: 'share.iframe-editor-height' }),
                                            'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR_HEIGHT_INPUT,
                                        }),
                                    ],
                                }),
                                (0, h.jsx)(c6.p, {
                                    inputClassName: dl().iframeCodeInput,
                                    containerClassName: dl().iframeCodeInputContainer,
                                    type: 'text',
                                    size: 'xxxs',
                                    variant: 'secondary',
                                    value: _,
                                    required: !0,
                                    readOnly: !0,
                                    'aria-label': a({ id: 'share.iframe-editor-code' }),
                                    'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR_CODE_INPUT,
                                }),
                                (0, h.jsx)(Q.$, {
                                    color: 'primary',
                                    className: dl().copyButton,
                                    size: 'l',
                                    radius: 'xxxl',
                                    onClick: m,
                                    'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR_COPY_BUTTON,
                                    children: (0, h.jsx)(ed.HL, {
                                        type: 'text',
                                        variant: 'div',
                                        size: 'm',
                                        weight: 'medium',
                                        lineClamp: 1,
                                        children: (0, h.jsx)(eJ.A, { id: 'share.iframe-copy' }),
                                    }),
                                }),
                            ],
                        }),
                        (0, h.jsx)('div', {
                            className: dl().iframeContainer,
                            style: d,
                            'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_EDITOR_PREVIEW,
                            children: (0, h.jsx)('iframe', { className: dl().iframe, src: u, title: a({ id: 'share.iframe-editor-preview' }) }),
                        }),
                    ],
                });
            });
            var ds = a(81472),
                dn = a.n(ds);
            let dc = (0, C.PA)(() => {
                let {
                        shareIframe: e,
                        settings: { isMobile: t },
                    } = (0, N.g)(),
                    { formatMessage: a } = (0, q.A)();
                return e.entity
                    ? (0, h.jsx)(T.a, {
                          className: dn().root,
                          contentClassName: dn().content,
                          open: e.modal.isOpened,
                          onOpenChange: e.modal.onOpenChange,
                          placement: t ? 'default' : 'center',
                          size: 'fitContent',
                          title: a({ id: 'share.iframe-modal-title' }),
                          labelClose: a({ id: 'interface-actions.close' }),
                          onClose: e.closeModal,
                          overlayColor: 'full',
                          'data-test-id': $.Kq.shareIframe.SHARE_IFRAME_MODAL,
                          closeButtonDataTestId: $.Kq.shareIframe.SHARE_IFRAME_MODAL_CLOSE_BUTTON,
                          children: (0, h.jsx)(dr, { entity: e.entity }),
                      })
                    : null;
            });
            var dd = a(43966),
                du = a(87587),
                d_ = a.n(du),
                dm = a(79390),
                dp = a(23192),
                dv = a(1401),
                dx = a(45347),
                dh = a(25555),
                dC = a(81438),
                dy = a(48627),
                dg = a.n(dy);
            let dA = (0, C.PA)(() => {
                    let { lumen: e } = (0, N.g)(),
                        { cover: t, fallbackImage: a } = (0, dC.x)(),
                        i = e.isEnabled ? t : a;
                    return (
                        (0, A.useEffect)(() => {
                            e.isEnabled && !e.themes && e.getData();
                        }, [e]),
                        (0, h.jsxs)(h.Fragment, {
                            children: [
                                (0, h.jsx)(tF._V, {
                                    alt: '',
                                    className: (0, ew.$)(dg().image, dg().image_blurred),
                                    src: i,
                                    fit: 'cover',
                                    draggable: !1,
                                    withAvatarReplace: !0,
                                    withFallback: !1,
                                    withLoadingIndicator: !1,
                                }),
                                (0, h.jsx)(tF._V, {
                                    alt: '',
                                    className: dg().image,
                                    src: i,
                                    fit: 'cover',
                                    draggable: !1,
                                    withAvatarReplace: !0,
                                    withFallback: !1,
                                    withLoadingIndicator: !1,
                                }),
                            ],
                        })
                    );
                }),
                db = (0, C.PA)((e) => {
                    let { vibe: t } = e,
                        { formatMessage: a } = (0, q.A)(),
                        {
                            user: i,
                            freeAccess: l,
                            paywall: r,
                            slam: s,
                            sharedVibe: n,
                            vibe: o,
                            settings: { isMobile: c },
                        } = (0, N.g)(),
                        { notify: d } = (0, eo.l)(),
                        { togglePlay: u } = (0, cK.B)({ seeds: t.seeds }),
                        { solidColor: _ } = (0, dC.x)();
                    (0, oY.u)();
                    let m = (0, ct.D)(),
                        p = (0, e0.g)(),
                        v = (0, cS.D)(),
                        x = (0, ce.S)(),
                        C = (0, tb.L)(() => (t.isQ2V ? (0, h.jsx)(dA, {}) : t.agent ? (0, h.jsx)(dx.s, { agent: t.agent, className: d_().agentView }) : null)),
                        g = (0, f.c)(async () => {
                            if (i.isAuthorized && !o.isApplying) {
                                if (l.isVibeStartRestricted) return void r.openModal();
                                (p(), await u(), n.vibe === t && n.modal.close());
                            }
                        }),
                        A = (0, dh.I)({
                            action: async () =>
                                !!t.isLikeEnabled &&
                                !t.isLiked &&
                                !s.networkStatus.isOffline &&
                                !s.isOfflineModeEnabled &&
                                (v({ actionType: y.ActionType.Like, userInteractionType: y.UserInteractionType.Tap }),
                                (await t.toggleLike()) === dm.f.OK &&
                                    (n.vibe === t && n.modal.close(), c && d((0, h.jsx)(dv.T, { vibe: t }), { containerId: en.u.INFO }), !0)),
                            notification: (0, h.jsx)(dv.T, { vibe: t }),
                        }),
                        b = (0, f.c)((e) => {
                            e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (x({ to: y.AppScreen.CollectionWavesScreen }), n.modal.close());
                        }),
                        T = (0, tb.L)(() =>
                            i.isAuthorized && t.isLiked
                                ? (0, h.jsx)(ag.N, {
                                      className: d_().collectionLink,
                                      href: lb.Z.collectionVibes.href,
                                      onClick: b,
                                      'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_GO_TO_COLLECTION_LINK,
                                      children: a({ id: 'interface-actions.go-to-collection' }),
                                  })
                                : (0, h.jsx)(Q.$, {
                                      color: 'secondary',
                                      size: 'default',
                                      radius: 'xxxl',
                                      isBlock: !0,
                                      disabled: !i.isAuthorized || !t.isLikeEnabled,
                                      onClick: A,
                                      'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_ADD_COLLECTION_BUTTON,
                                      children: a({ id: 'interface-actions.add-to-collection' }),
                                  }),
                        ),
                        j = (0, tb.L)(() => {
                            var e;
                            return t.isQ2V ? { '--glow-color': _ || dp.R } : { '--glow-color': (null == (e = t.agent) ? void 0 : e.cover.color) || void 0 };
                        });
                    return (0, h.jsxs)('div', {
                        className: d_().root,
                        ref: m,
                        children: [
                            C && (0, h.jsx)('div', { className: d_().agent, style: j, 'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL_AGENT, children: C }),
                            (0, h.jsxs)('div', {
                                className: d_().text,
                                children: [
                                    (0, h.jsx)(ed.DZ, {
                                        variant: 'h1',
                                        size: 'l',
                                        weight: 'bold',
                                        'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL_TITLE,
                                        children: t.title,
                                    }),
                                    (0, h.jsx)(ed.HL, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'medium',
                                        'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL_DESCRIPTION,
                                        children: a({ id: 'shared-vibe.modal-description' }),
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('div', {
                                className: d_().actions,
                                children: [
                                    (0, h.jsx)(Q.$, {
                                        color: 'primary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        isBlock: !0,
                                        disabled: !i.isAuthorized || o.isApplying,
                                        onClick: g,
                                        'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_LISTEN_BUTTON,
                                        children: a({ id: 'player-actions.listen' }),
                                    }),
                                    T,
                                ],
                            }),
                        ],
                    });
                }),
                df = (0, C.PA)(() => {
                    let {
                        sharedVibe: e,
                        settings: { isMobile: t },
                    } = (0, N.g)();
                    return e.vibe
                        ? (0, h.jsx)(
                              g.a,
                              {
                                  shouldTrackIncomingDeeplink: !1,
                                  pageId: y.AppScreen.ShareScreen,
                                  mainObjectType: y.DomainObjectType.Wave,
                                  mainObjectId: e.modal.isOpened ? e.vibe.seedsId : void 0,
                                  children: (0, h.jsx)(e1.F, {
                                      blockId: e5.U.SHARED_VIBE,
                                      blockType: e5.U.SHARED_VIBE,
                                      blockPosX: 1,
                                      blockPosY: 1,
                                      objectsCount: 1,
                                      children: (0, h.jsx)(e2.B, {
                                          objectType: y.DomainObjectType.Wave,
                                          objectId: e.vibe.seedsId,
                                          objectPosX: 1,
                                          objectPosY: 1,
                                          children: (0, h.jsx)(cF, {
                                              className: d_().modal,
                                              header: e.isNdaLabelEnabled ? (0, h.jsx)(dd.g, {}) : void 0,
                                              headerClassName: d_().header,
                                              modalModel: e.modal,
                                              closeOnOutsidePress: !t,
                                              ariaLabel: e.vibe.title,
                                              closeButtonDataTestId: $.Kq.sharedVibe.SHARED_VIBE_MODAL_CLOSE_BUTTON,
                                              'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL,
                                              children: (0, h.jsx)(db, { vibe: e.vibe }),
                                          }),
                                      }),
                                  }),
                              },
                              e.viewKey,
                          )
                        : null;
                });
            var dT = a(90420);
            let dj = { src: '/_next/static/media/unavailable.ab1224d7.png' };
            var dN = a(40131),
                dk = a.n(dN);
            let dS = (0, C.PA)(() => {
                let { formatMessage: e } = (0, q.A)(),
                    {
                        user: t,
                        sharedVibe: { unavailableModal: a },
                        freeAccess: i,
                        paywall: l,
                        vibe: r,
                        settings: { isMobile: s },
                    } = (0, N.g)(),
                    { contentRef: n } = (0, j.g)(),
                    { resetContext: o } = (0, cK.B)({ seeds: [dT.M1] }),
                    c = (0, f.c)(async () => {
                        if (t.isAuthorized && !r.isApplying) {
                            if (i.isVibeStartRestricted) return void l.openModal();
                            (await o(), a.close());
                        }
                    });
                return (0, h.jsxs)(T.a, {
                    'aria-label': e({ id: 'shared-vibe.unavailable-title' }),
                    className: dk().root,
                    contentClassName: dk().content,
                    headerClassName: dk().header,
                    size: 'fitContent',
                    placement: s ? 'default' : 'right',
                    portalNode: s ? void 0 : n,
                    isMobile: s,
                    enableSwipe: s,
                    closeOnOutsidePress: !s,
                    withOverlay: !0,
                    overlayColor: 'transparent',
                    labelClose: e({ id: 'interface-actions.close' }),
                    open: a.isOpened,
                    onOpenChange: a.onOpenChange,
                    onClose: a.close,
                    showHeader: !0,
                    closeButtonProps: s && { hidden: !0 },
                    closeButtonDataTestId: $.Kq.sharedVibe.SHARED_VIBE_MODAL_CLOSE_BUTTON,
                    'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL,
                    children: [
                        (0, h.jsx)(tF._V, { src: dj.src, alt: '', fit: 'contain', className: dk().image }),
                        (0, h.jsxs)('div', {
                            className: dk().text,
                            children: [
                                (0, h.jsx)(ed.DZ, {
                                    variant: 'h1',
                                    size: 'l',
                                    weight: 'bold',
                                    'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL_TITLE,
                                    children: e({ id: 'shared-vibe.unavailable-title' }),
                                }),
                                (0, h.jsx)(ed.HL, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 'l',
                                    weight: 'medium',
                                    'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_MODAL_DESCRIPTION,
                                    children: e({ id: 'shared-vibe.unavailable-description' }),
                                }),
                            ],
                        }),
                        (0, h.jsx)('div', {
                            className: dk().actions,
                            children: (0, h.jsx)(Q.$, {
                                color: 'primary',
                                size: 'default',
                                radius: 'xxxl',
                                isBlock: !0,
                                disabled: !t.isAuthorized || r.isApplying,
                                onClick: c,
                                'data-test-id': $.Kq.sharedVibe.SHARED_VIBE_LISTEN_BUTTON,
                                children: e({ id: 'shared-vibe.listen-my-vibe' }),
                            }),
                        }),
                    ],
                });
            });
            var dI = a(58660),
                dL = a.n(dI);
            let dE = (e) => {
                    let t = e.value.trim().length;
                    return ('number' == typeof e.minLength && !!(t < e.minLength)) || ('number' == typeof e.maxLength && !!(t > e.maxLength));
                },
                dM = (0, C.PA)((e) => {
                    let { open: t, title: a, content: i, onClose: l, onChange: r } = e,
                        {
                            settings: { isMobile: s },
                        } = (0, N.g)(),
                        { formatMessage: n } = (0, q.A)(),
                        [o, c] = (0, A.useState)(i),
                        [d, u] = (0, A.useState)(!1),
                        _ = (0, A.useCallback)(
                            (e) => (t) => {
                                let a = t.target.value,
                                    i = o.find((t) => t.key === e);
                                (i && (i.value = a), c([...o]), u(!1));
                            },
                            [o],
                        ),
                        m = (0, A.useCallback)(
                            (e) => {
                                e || l();
                            },
                            [l],
                        ),
                        p = (0, A.useCallback)(() => {
                            if (o.some(dE)) return void u(!0);
                            r(o);
                        }, [r, o]),
                        v = (0, A.useMemo)(
                            () =>
                                o.map((e) => {
                                    let t = _(e.key),
                                        a = d && dE(e);
                                    return (0, h.jsxs)(
                                        'div',
                                        {
                                            className: dL().field,
                                            children: [
                                                (0, h.jsx)(ed.HL, { variant: 'div', size: 'm', className: dL().label, children: e.title }),
                                                (0, h.jsx)(c6.p, {
                                                    value: e.value,
                                                    containerClassName: (0, ew.$)(dL().input, { [dL().input_error]: a }),
                                                    placeholder: e.title,
                                                    onChange: t,
                                                    minLength: e.minLength,
                                                    maxLength: e.maxLength,
                                                    'data-test-id': $.e8.ugc.UGC_EDIT_MODAL_FIELD_INPUT,
                                                }),
                                            ],
                                        },
                                        e.key,
                                    );
                                }),
                            [_, d, o],
                        );
                    return (0, h.jsxs)(T.a, {
                        size: 'fitContent',
                        placement: s ? 'default' : 'center',
                        open: t,
                        onOpenChange: m,
                        className: dL().root,
                        contentClassName: dL().modalContent,
                        showHeader: !1,
                        closeOnOutsidePress: !1,
                        isMobile: s,
                        'data-test-id': $.e8.ugc.UGC_EDIT_MODAL,
                        overlayColor: 'full',
                        children: [
                            (0, h.jsxs)('div', {
                                className: dL().header,
                                children: [
                                    (0, h.jsx)(ed.DZ, { variant: 'h4', size: 'm', weight: 'bold', className: dL().title, children: a }),
                                    (0, h.jsx)(Q.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'xxs',
                                        icon: (0, h.jsx)(G.I, { variant: 'close', size: 'xxs' }),
                                        onClick: l,
                                        'aria-label': n({ id: 'ugc.close-edit-popup' }),
                                        'data-test-id': $.e8.ugc.UGC_EDIT_MODAL_CLOSE_BUTTON,
                                    }),
                                ],
                            }),
                            (0, h.jsxs)('div', {
                                className: dL().content,
                                children: [
                                    v,
                                    (0, h.jsxs)('div', {
                                        className: dL().buttons,
                                        children: [
                                            (0, h.jsx)(Q.$, {
                                                radius: 'xxxl',
                                                color: 'secondary',
                                                size: s ? 'l' : 'm',
                                                className: dL().button,
                                                onClick: l,
                                                'data-test-id': $.e8.ugc.UGC_EDIT_MODAL_CANCEL_BUTTON,
                                                children: (0, h.jsx)(eJ.A, { id: 'interface-actions.cancel' }),
                                            }),
                                            (0, h.jsx)(Q.$, {
                                                radius: 'xxxl',
                                                color: 'primary',
                                                size: s ? 'l' : 'm',
                                                className: dL().button,
                                                onClick: p,
                                                children: (0, h.jsx)(eJ.A, { id: 'interface-actions.save' }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                });
            var dP = (function (e) {
                return ((e.TITLE = 'title'), (e.ARTIST = 'artist'), e);
            })({});
            let dO = (0, C.PA)(() => {
                let {
                        modals: { ugcTrackEditModal: e },
                        fullscreenPlayer: t,
                    } = (0, N.g)(),
                    { notify: a } = (0, eo.l)(),
                    { formatMessage: i } = (0, q.A)(),
                    l = (0, A.useMemo)(
                        () => [
                            { key: dP.TITLE, title: i({ id: 'track-modal.track-name' }), value: e.trackTitle, minLength: 1, maxLength: 200 },
                            { key: dP.ARTIST, title: i({ id: 'entity-names.singer' }), value: e.trackArtist, minLength: 0, maxLength: 200 },
                        ],
                        [i, e.trackArtist, e.trackTitle],
                    ),
                    r = (0, f.c)(async (l) => {
                        let { title: r, artist: s } = ((e) => {
                            var t, a;
                            let i = null == (t = e.find((e) => e.key === dP.TITLE)) ? void 0 : t.value,
                                l = null == (a = e.find((e) => e.key === dP.ARTIST)) ? void 0 : a.value;
                            return { title: (i = i ? i.trim() : ''), artist: (l = l ? l.trim() : '') };
                        })(l);
                        (e.track &&
                            (await e.track.changeTrackInfo(r, s)) === cq.F.ERROR &&
                            a((0, h.jsx)(ec.h, { error: i({ id: 'ugc.editing-failed' }) }), { containerId: t.isOpened ? en.u.FULLSCREEN_ERROR : en.u.ERROR }),
                            e.close());
                    });
                return e.modal.isOpened
                    ? (0, h.jsx)(dM, { open: e.modal.isOpened, title: i({ id: 'entity-names.track' }), content: l, onClose: e.close, onChange: r })
                    : null;
            });
            var dw = a(38501);
            let dR = null,
                dD = [],
                dB = function () {
                    for (var e = arguments.length, t = Array(e), a = 0; a < e; a++) t[a] = arguments[a];
                    if (null === dR)
                        return void dD.push((e) => {
                            e.add(...t);
                        });
                    dR.add(...t);
                },
                dF = 'google-adwords',
                dU = '10983745785',
                dV = [aB.KZ, aB.UZ, aB.KG, aB.AZ, aB.AM, aB.GE, aB.TR];
            var dz = a(11899),
                dW = a(74591),
                dK = a(46474),
                dH = a(23703);
            let dY = null,
                dq = (0, C.PA)((e) => {
                    let {
                            className: t,
                            target: a,
                            silent: i,
                            serviceSessionId: l,
                            tariffOfferName: r,
                            offersBatchId: s,
                            offersPositionIds: n,
                            onLoad: o,
                            onSuccess: c,
                            onError: d,
                            onClose: u,
                        } = e,
                        _ = (0, A.useRef)(null),
                        { theme: m } = (0, tE.W)(),
                        { pwTools: p } = (0, dH.q)(),
                        v = (() => {
                            let { albumCPA: e } = (0, N.g)(),
                                { getClidFromQuery: t, checkIsValidClid: a } = (0, dK.I)();
                            return (0, A.useCallback)(async () => {
                                let i = t();
                                if (!i || !e.albumId) return;
                                let { parsedClid: l, queryClid: r } = i;
                                if ((l && (await e.getCpa({ albumId: l.albumId })), a(e.cpa, e.albumId))) return r;
                            }, [e, t, a]);
                        })(),
                        x = (0, f.c)((e) => {
                            'purchase_data' === e.type && (null == c || c());
                        }),
                        C = (0, f.c)(() => {
                            null == d || d();
                        }),
                        y = (0, f.c)(() => {
                            null == u || u();
                        }),
                        g = (0, f.c)((e) => {
                            'loaded' === e.data.status && (null == o || o());
                        }),
                        b = (0, A.useCallback)(async () => {
                            if (!p || !_.current) return;
                            let { lang: e, mode: t, platform: o, widgetServiceName: c, authMethod: d } = p.options;
                            if (!dY)
                                try {
                                    dY = await p.loadManager();
                                } catch (e) {
                                    y();
                                    return;
                                }
                            dY.send({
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
                                    onError: C,
                                    onReport: g,
                                    onClose: y,
                                },
                            });
                            let u = {
                                    target: a,
                                    eventSessionId: l,
                                    tariffOfferName: r,
                                    offersBatchId: s,
                                    offersPositionIds: n,
                                    targetNode: _.current,
                                    isTarifficator: !0,
                                },
                                h = await v();
                            (null !== h && (u.clid = h), dY.send({ type: 'open', options: u }));
                        }, [m, p, a, i, r, l, s, n, x, C, g, y, v]);
                    return (
                        (0, A.useEffect)(
                            () => (
                                b(),
                                () => {
                                    null == dY || dY.send({ type: 'close' });
                                }
                            ),
                            [b],
                        ),
                        (0, h.jsx)('div', { className: t, ref: _ })
                    );
                });
            var d$ = a(98876),
                dQ = a.n(d$);
            let dG = (0, C.PA)(() => {
                let { paymentWidgetModal: e, advert: t } = (0, N.g)(),
                    a = (0, ee.N)().get(J.vg),
                    { state: i, toggleTrue: l } = (0, eb.e)(!1),
                    r = (() => {
                        let { user: e } = (0, N.g)(),
                            { add: t } = (() => {
                                let [e, t] = (0, A.useState)(null !== dR);
                                return {
                                    init: (0, A.useCallback)(() => {
                                        var a, i;
                                        void 0 === (null == (a = window) ? void 0 : a.Ya.yanalytics) ||
                                            e ||
                                            ((dR = window.Ya.yanalytics),
                                            t(!0),
                                            (i = dR),
                                            dD.forEach((e) => {
                                                e(i);
                                            }),
                                            (dD = []));
                                    }, [e]),
                                    add: dB,
                                };
                            })(),
                            [a, i] = (0, A.useState)(!1);
                        return (
                            (0, A.useEffect)(() => {
                                void 0 !== e.account.data.geoRegionIso &&
                                    dV.includes(e.account.data.geoRegionIso) &&
                                    (t({ alias: dF, action: 'init', params: { provider: 'google-adwords', id: 'AW-'.concat(dU) } }), i(!0));
                            }, [e.account.data.geoRegionIso, t]),
                            {
                                track: (0, A.useCallback)(
                                    (e) => {
                                        a && t({ alias: dF, action: 'track', params: { id: dU, ...e } });
                                    },
                                    [a, t],
                                ),
                            }
                        );
                    })();
                (0, A.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                );
                let s = (0, A.useCallback)(() => {
                        (e.setStatus(dW.c.SUCCESS), r.track({ label: dz.em }), a.reachGoal(dz.l8));
                    }, [e, r, a]),
                    n = (0, A.useCallback)(() => {
                        (e.onModalOpenChange(!1), e.reset());
                    }, [e]),
                    o = (0, A.useCallback)(() => {
                        e.setStatus(dW.c.ERROR);
                    }, [e]);
                return (0, h.jsx)(T.a, {
                    open: e.modal.isOpened,
                    size: 'fitContent',
                    placement: 'center',
                    showHeader: !1,
                    withAnimation: !1,
                    className: (0, ew.$)(dQ().root, { [dQ().root_loaded]: i, [dQ().root_level_up]: t.isAdvertShown }),
                    'data-test-id': $.OA.paymentWidget.PAYMENT_WIDGET,
                    contentClassName: dQ().content,
                    overlayColor: 'full',
                    onOpenChange: e.onModalOpenChange,
                    children: (0, h.jsx)(dq, {
                        className: dQ().widget,
                        target: e.target,
                        silent: e.isSilent,
                        serviceSessionId: e.serviceSessionId,
                        tariffOfferName: e.tariffOfferName,
                        offersBatchId: e.offersBatchId,
                        offersPositionIds: e.offersPositionIds,
                        onLoad: l,
                        onSuccess: s,
                        onError: o,
                        onClose: n,
                    }),
                });
            });
            var dZ = a(19998),
                dX = a(4826),
                dJ = a.n(dX);
            let d0 = (0, C.PA)(() => {
                    let {
                        disclaimerModalState: e,
                        modals: { disclaimerModal: t },
                    } = (0, N.g)();
                    return (0, h.jsx)(T.a, {
                        size: 'fitContent',
                        placement: 'center',
                        open: t.isOpened,
                        onOpenChange: t.onOpenChange,
                        onClose: t.close,
                        showHeader: !1,
                        className: dJ().root,
                        contentClassName: dJ().content,
                        overlayClassName: dJ().overlay,
                        overlayColor: 'full',
                        'data-test-id': $.OA.disclaimer.DISCLAIMER_MODAL,
                        closeOnOutsidePress: e.shouldCloseModalOnOutsidePress,
                        escapeKey: e.shouldCloseModalOnEscape,
                        children: (0, h.jsx)(dZ.M, { modalState: e, onClose: t.close }),
                    });
                }),
                d1 = (0, C.PA)(() => {
                    var e;
                    let { communication: t, experiments: a, user: i, multivibe: l, trailer: r } = (0, N.g)(),
                        s = (0, dw.d)(),
                        n = a.checkExperiment(k.z.WebNextArtistInfo, 'on'),
                        { isEnabled: o, disabledRoomId: c } = l,
                        d = o && i.hasPlus;
                    return (0, h.jsxs)(h.Fragment, {
                        children: [
                            (null == (e = t.list) ? void 0 : e.modal) && (0, h.jsx)(cT, { modal: t.list.modal }),
                            (0, h.jsx)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.ExpandedPlayerScreen,
                                pageIdForFrom: nS.b.PLAYER,
                                children: (0, h.jsx)(ns, {}),
                            }),
                            s && (0, h.jsx)(o4, {}),
                            (0, h.jsx)(d0, {}),
                            (0, h.jsx)(g.a, {
                                shouldTrackIncomingDeeplink: !1,
                                pageId: y.AppScreen.TrailerScreen,
                                pageIdForFrom: nS.b.TRAILER,
                                mainObjectType: y.DomainObjectType.Trailer,
                                mainObjectId: r.objectId,
                                children: (0, h.jsx)(oc, {}),
                            }),
                            s && (0, h.jsx)(tg, {}),
                            (0, h.jsx)(tS, {}),
                            (0, h.jsx)(tO, {}),
                            n && (0, h.jsx)(cC, {}),
                            !i.hasPlus && (0, h.jsxs)(h.Fragment, { children: [(0, h.jsx)(l2, {}), (0, h.jsx)(ae, {}), (0, h.jsx)(nx, {})] }),
                            !i.hasPlus && (0, h.jsx)(aP, {}),
                            (0, h.jsx)(dc, {}),
                            (0, h.jsx)(tD, {}),
                            (0, h.jsx)(tp, {}),
                            (0, h.jsx)(dG, {}),
                            (0, h.jsx)(dO, {}),
                            (0, h.jsx)(ac, {}),
                            (0, h.jsx)(ck, {}),
                            i.hasPlus && (0, h.jsxs)(h.Fragment, { children: [(0, h.jsx)(df, {}), (0, h.jsx)(dS, {})] }),
                            d && (0, h.jsxs)(h.Fragment, { children: [(0, h.jsx)(c3, {}), (0, h.jsx)(c1, {}), c && (0, h.jsx)(cV, { roomId: c })] }),
                        ],
                    });
                });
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
                r = a(53548),
                s = a(17392),
                n = a(88021),
                o = a(96817),
                c = a(52300),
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
                    { swipeBackward: x, swipeForward: h, shouldBackwardButtonBeDisabled: C, shouldForwardButtonBeDisabled: y, shouldHideControls: g } = (0, n.Y)(t),
                    A = (0, r.useCallback)(
                        (e) => {
                            (x(), e.stopPropagation());
                        },
                        [x],
                    ),
                    b = (0, r.useCallback)(
                        (e) => {
                            (h(), e.stopPropagation());
                        },
                        [h],
                    );
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(u().root, _),
                    'data-test-id': s.S7.CAROUSEL_CONTROLS,
                    children: [
                        (0, i.jsx)(o.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(u().control, a, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: A,
                            size: p,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.I, { size: 'xxs', variant: 'arrowLeft' }),
                            disabled: C,
                            'data-test-id': s.S7.CAROUSEL_CONTROLS_BACKWARD_BUTTON,
                        }),
                        (0, i.jsx)(o.$, {
                            tabIndex: -1,
                            'aria-hidden': !0,
                            className: (0, l.$)(u().control, d, { [u().control_hidden]: g, [u().control_withSecondaryColor]: m }),
                            onClick: b,
                            size: p,
                            radius: 'round',
                            variant: v,
                            withRipple: !1,
                            icon: (0, i.jsx)(c.I, { size: 'xxs', variant: 'arrowRight' }),
                            disabled: y,
                            'data-test-id': s.S7.CAROUSEL_CONTROLS_FORWARD_BUTTON,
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
        35396: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { C: () => r }),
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
                })(i || (i = {})));
            let l = new Set(Object.values(i)),
                r = (e) => 'string' == typeof e && l.has(e);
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
        37821: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => s });
            var i = a(8655),
                l = a(69704),
                r = a(5295);
            let s = (e) => {
                let { theme: t } = (0, l.W)(),
                    a = t === i.S.Light ? 0.48 : 0.4;
                return { '--cover-color': (0, r.e)(e, 0.8, a) };
            };
        },
        38053: (e, t, a) => {
            'use strict';
            a.d(t, { O: () => c });
            var i = a(88800),
                l = a(65724),
                r = a(35412),
                s = a(29504),
                n = a(12479),
                o = a.n(n);
            let c = (e) => {
                let { title: t, className: a, titleClassName: n, infoDescription: c, ...d } = e;
                return (0, i.jsxs)('div', {
                    className: (0, l.$)(o().root, a),
                    ...(0, r.OZ)(d),
                    children: [t && (0, i.jsx)(s.DZ, { variant: 'h4', className: (0, l.$)(o().infoTitle, n), children: t }), c],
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
                r = a(53548),
                s = a(50987),
                n = a(79390),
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
                        [p, x] = (0, r.useState)(!1),
                        { formatMessage: h } = (0, s.A)();
                    return (0, r.useCallback)(async () => {
                        if (!e) return;
                        let r = a.modal.isOpened ? o.u.FULLSCREEN_INFO : o.u.INFO,
                            s = a.modal.isOpened ? o.u.FULLSCREEN_ERROR : o.u.ERROR;
                        if (!t.isAuthorized) return void m((0, i.jsx)(u.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: s });
                        if (p) return;
                        let c = { ...(0, l.HO)(e), isLiked: !e.isLiked };
                        x(!0);
                        let d = await e.toggleLike();
                        (x(!1),
                            _.clips.reset(),
                            d === n.f.OK
                                ? m((0, i.jsx)(v, { clip: c }), { containerId: r })
                                : m((0, i.jsx)(u.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: s }));
                    }, [e, t.isAuthorized, p, h, m, a.modal.isOpened, _.clips]);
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
            var i = a(7123);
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
                r = a(74648),
                s = a(29504),
                n = a(33786),
                o = a.n(n);
            let c = (e) => {
                let { className: t, size: a = 'm' } = e;
                return (0, i.jsx)('span', {
                    className: (0, l.$)(o().root, { [o().root_small]: 's' === a }, t),
                    children: (0, i.jsx)(s.HL, {
                        variant: 'span',
                        size: 's' === a ? 'xs' : 'm',
                        weight: 'bold',
                        className: o().text,
                        children: (0, i.jsx)(r.A, { id: 'multivibe.nda' }),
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
            a.d(t, { s: () => b });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(17392),
                o = a(21284),
                c = a(29993),
                d = a(79070),
                u = a(78275),
                _ = a(90688),
                m = a(19994),
                p = a(69704),
                v = a(35402),
                x = a(35412);
            let h = (e, t, a) => {
                let i = (i) => {
                    let l = (i + e / 30) % 12,
                        r = t * Math.min(a, 1 - a);
                    return a - r * Math.max(-1, Math.min(l - 3, 9 - l, 1));
                };
                return [i(0), i(8), i(4)];
            };
            var C = a(8655);
            let y = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
                return Math.min(a, Math.max(t, e)) / 100;
            };
            var g = a(68817),
                A = a.n(g);
            let b = (0, r.PA)((e) => {
                let { agent: t, isPlaying: a, className: r } = e,
                    [g, b] = (0, s.useState)(null),
                    { state: f, toggleTrue: T } = (0, u.e)(!1),
                    { state: j, toggleTrue: N, toggleFalse: k } = (0, u.e)(!1),
                    { theme: S } = (0, p.W)(),
                    I = (0, s.useRef)(null),
                    L = t.entityType === o.h.ARTIST,
                    E = t.entityType === o.h.ALBUM || t.entityType === o.h.TRACK || t.entityType === o.h.PLAYLIST,
                    M = t.cover.color,
                    P = t.cover.uri,
                    O = (0, c.c)(async () => {
                        if (f) {
                            if (!M) return void N();
                            if (S) {
                                k();
                                let {
                                        color: e,
                                        glow1: a,
                                        glow2: i,
                                    } = ((e) => {
                                        let { averageColor: t, theme: a, custom: i } = e,
                                            { h: l, s: r, l: s } = (0, x.g8)(t);
                                        if (i) {
                                            if (a === C.S.Dark) {
                                                let e = y(r + 5, 50, 100);
                                                return { color: h(l, e, y(s - 40, 12, 25)), glow1: h(l, e, y(s - 5, 45, 60)), glow2: h(l, e, y(s + 35, 80, 90)) };
                                            }
                                            let e = y(r - 2, 50, 100);
                                            return { color: h(l, e, y(s + 43, 80, 95)), glow1: h(l, e, y(s + 5, 45, 75)), glow2: h(l, e, y(s, 35, 55)) };
                                        }
                                        return { color: h(l, (r > 25 ? Math.min(r + 25, 60) : r) / 100, (s > 20 ? Math.min(s + 15, 60) : s) / 100) };
                                    })({ averageColor: M, theme: S, custom: !t.entityType }),
                                    l = JSON.stringify({
                                        rules: [
                                            { id: 'color', type: 'Color', value: e },
                                            { id: 'glow_1', type: 'Color', value: a },
                                            { id: 'glow_2', type: 'Color', value: i },
                                        ],
                                    });
                                (await (null == g ? void 0 : g.setThemeData(l)), N());
                            }
                        }
                    }),
                    w = (0, c.c)(() => {
                        (T(), O());
                    });
                ((0, s.useEffect)(() => {
                    a ? null == g || g.play() : null == g || g.pause();
                }, [g, a]),
                    (0, s.useEffect)(() => {
                        O();
                    }, [M, O, S, f]),
                    (0, s.useEffect)(() => {
                        if (g)
                            return (
                                g.setUseFrameInterpolation(!1),
                                g.setRenderConfig({ devicePixelRatio: 0.1 }),
                                g.addEventListener('load', w),
                                () => {
                                    g.removeEventListener('load', w);
                                }
                            );
                    }, [g, w]));
                let R = !f || !j,
                    D = (0, d.L)(() => {
                        if (!I.current) return;
                        let e = L ? 0.029 : 0.036;
                        return { '--blur-size': ''.concat(I.current.clientWidth * e, 'px') };
                    });
                return (0, i.jsxs)('div', {
                    ref: I,
                    className: (0, l.$)(A().root, r, { [A().root_loading]: R }),
                    style: D,
                    'data-test-id': R ? n.OA.vibe.VIBE_AGENT_LOADING_CARD : void 0,
                    children: [
                        (0, i.jsxs)('div', {
                            className: (0, l.$)(A().cover, { [A().cover_round]: L, [A().cover_square]: E, [A().cover_loading]: R }),
                            children: [
                                t.entityType &&
                                    P &&
                                    (0, i.jsx)(_._V, { src: P, size: 200, fit: 'cover', withAvatarReplace: !0, className: A().image, withLoadingIndicator: !1 }),
                                (0, i.jsx)(v.j, { src: t.animationUri, loop: !0, dotLottieRefCallback: b, className: A().animation }),
                            ],
                        }),
                        (0, i.jsx)(m.W, { className: (0, l.$)(A().shimmer, { [A().shimmer_loading]: R }), isActive: !0, radius: L ? 'round' : 'm' }),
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
        53073: (e, t, a) => {
            'use strict';
            function i() {
                return { appId: '117328825040925' };
            }
            a.d(t, { k: () => i });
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
        53323: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => d });
            var i,
                l = a(87819),
                r = a(53548),
                s = {
                    5881: (e, t, a) => {
                        function i() {
                            for (var e, t, a = 0, i = ''; a < arguments.length;)
                                (e = arguments[a++]) &&
                                    (t = (function e(t) {
                                        var a,
                                            i,
                                            l = '';
                                        if ('string' == typeof t || 'number' == typeof t) l += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (a = 0; a < t.length; a++) t[a] && (i = e(t[a])) && (l && (l += ' '), (l += i));
                                            else for (a in t) t[a] && (l && (l += ' '), (l += a));
                                        return l;
                                    })(e)) &&
                                    (i && (i += ' '), (i += t));
                            return i;
                        }
                        (a.r(t), a.d(t, { clsx: () => i, default: () => l }));
                        let l = i;
                    },
                    2876: (e, t, a) => {
                        (a.r(t), a.d(t, { default: () => i }));
                        let i = { root: 'IZnFMW4gXBshJODnvB1P', item: 'VJ9IexhAEuYSCyGiMfN4' };
                    },
                    9097: (e, t) => {
                        var a = Symbol.for('react.transitional.element');
                        function i(e, t, i) {
                            var l = null;
                            if ((void 0 !== i && (l = '' + i), void 0 !== t.key && (l = '' + t.key), 'key' in t))
                                for (var r in ((i = {}), t)) 'key' !== r && (i[r] = t[r]);
                            else i = t;
                            return { $$typeof: a, type: e, key: l, ref: void 0 !== (t = i.ref) ? t : null, props: i };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = i), (t.jsxs = i));
                    },
                    4377: (e, t, a) => {
                        e.exports = a(9097);
                    },
                    792: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useCallbackRef = void 0));
                        let i = a(810);
                        t.useCallbackRef = function (e) {
                            let t = (0, i.useRef)({
                                stableFn: function () {
                                    for (var e = arguments.length, a = Array(e), i = 0; i < e; i++) a[i] = arguments[i];
                                    return t.current.callback(...a);
                                },
                                callback: e,
                            });
                            return (
                                (0, i.useInsertionEffect)(() => {
                                    t.current.callback = e;
                                }),
                                t.current.stableFn
                            );
                        };
                    },
                    597: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.useIntersectionObserver = t.createIntersectionObserver = t.getElementNameByDataAttribute = t.isInViewportNow = t.defaultOptions = void 0));
                        let i = a(810),
                            { innerWidth: l = 0, innerHeight: r = 0 } = window;
                        function s(e) {
                            let { top: t, right: a, bottom: i, left: s } = e.getBoundingClientRect();
                            return ((t >= 0 && t <= r) || (i >= 0 && i <= r)) && ((s >= 0 && s <= l) || (a >= 0 && a <= l));
                        }
                        function n(e) {
                            var t, a;
                            let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'data-intersection-property-id';
                            return null != (a = null == e || null == (t = e.getAttribute) ? void 0 : t.call(e, i)) ? a : e.attributes[0];
                        }
                        function o(e, t) {
                            let a = new IntersectionObserver((t) => {
                                t.forEach((t) => {
                                    e(t, a);
                                });
                            }, t);
                            return a;
                        }
                        ((t.defaultOptions = { threshold: 0, preflightCheck: !0 }),
                            (t.isInViewportNow = s),
                            (t.getElementNameByDataAttribute = n),
                            (t.createIntersectionObserver = o),
                            (t.useIntersectionObserver = function (e, a, l) {
                                let [{ freezeOnceVisible: r, preflightCheck: c, ...d }, u = !1] =
                                        'boolean' == typeof a || void 0 === a ? [t.defaultOptions, a] : [{ ...t.defaultOptions, ...a }, l],
                                    [_, m] = (0, i.useState)({}),
                                    p = (0, i.useRef)(new Set()),
                                    v = (0, i.useMemo)(
                                        () =>
                                            u
                                                ? null
                                                : o((e) => {
                                                      let t = n(e.target);
                                                      if (t && v) {
                                                          if (p.current.has(t)) return;
                                                          (m((a) => ({ ...a, [t]: { isIntersecting: e.isIntersecting } })),
                                                              r && e.isIntersecting && (p.current.add(t), v.unobserve(e.target)));
                                                      }
                                                  }, d),
                                        [u],
                                    );
                                return (
                                    (0, i.useLayoutEffect)(
                                        () => (
                                            v &&
                                                !u &&
                                                e.forEach((e) => {
                                                    if (e.current) {
                                                        let t = !1;
                                                        if (c && (t = s(e.current))) {
                                                            let t = n(e.current);
                                                            m((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                                        }
                                                        t || v.observe(e.current);
                                                    }
                                                }),
                                            () => {
                                                v && v.disconnect();
                                            }
                                        ),
                                        [u, v, e.length],
                                    ),
                                    _
                                );
                            }));
                    },
                    4012: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useMergeRefs = void 0));
                        var i = a(1964);
                        Object.defineProperty(t, 'useMergeRefs', {
                            enumerable: !0,
                            get: function () {
                                return i.useMergeRefs;
                            },
                        });
                    },
                    1676: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useToggle = void 0));
                        let i = a(810);
                        t.useToggle = (e) => {
                            let [t, a] = (0, i.useState)(e);
                            (0, i.useEffect)(() => {
                                a(e);
                            }, [e]);
                            let l = (0, i.useCallback)(() => {
                                    a((e) => !e);
                                }, []),
                                r = (0, i.useCallback)(() => {
                                    a(!0);
                                }, []),
                                s = (0, i.useCallback)(() => {
                                    a(!1);
                                }, []);
                            return { state: t, toggle: l, setState: a, toggleTrue: r, toggleFalse: s };
                        };
                    },
                    1258: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.AutoScrollCarousel = void 0));
                        let i = a(4377),
                            l = a(810),
                            r = a(792),
                            s = a(597),
                            n = a(4012),
                            o = a(1676),
                            c = a(7962),
                            d = a(2134),
                            u = a(7262);
                        t.AutoScrollCarousel = (e) => {
                            let {
                                    ref: t,
                                    children: a,
                                    autoplay: { enabled: _, delay: m, stopOnMouseEnter: p, stopOnFocusIn: v, stopOnInteraction: x },
                                    onPointerEnter: h,
                                    onPointerLeave: C,
                                    onPointerDown: y,
                                    onPointerUp: g,
                                    onPointerCancel: A,
                                    onFocus: b,
                                    onBlur: f,
                                    onScroll: T,
                                    onScrollEnd: j,
                                    ...N
                                } = e,
                                { state: k, toggleTrue: S, toggleFalse: I } = (0, o.useToggle)(!1),
                                { state: L, toggleTrue: E, toggleFalse: M } = (0, o.useToggle)(!1),
                                { state: P, setState: O, toggleFalse: w } = (0, o.useToggle)(!1),
                                { state: R, setState: D } = (0, o.useToggle)(!1),
                                { state: B, setState: F } = (0, o.useToggle)(!1),
                                { state: U, toggleTrue: V, toggleFalse: z } = (0, o.useToggle)(!1),
                                { state: W, toggleTrue: K } = (0, o.useToggle)(!1),
                                { state: H, setState: Y } = (0, o.useToggle)(!1),
                                q = (0, l.useRef)(null),
                                $ = (0, n.useMergeRefs)([q, t]),
                                Q = (0, u.useScrollEndFallback)(z),
                                G = l.Children.count(a),
                                Z = _ && G > 1 && R && B && !H && !((p && P) || (v && k) || (x && W) || L || U),
                                X = (0, r.useCallbackRef)((e) => {
                                    (O('mouse' === e.pointerType), null == h || h(e));
                                }),
                                J = (0, r.useCallbackRef)((e) => {
                                    (w(), M(), null == C || C(e));
                                }),
                                ee = (0, r.useCallbackRef)((e) => {
                                    (E(), K(), null == y || y(e));
                                }),
                                et = (0, r.useCallbackRef)((e) => {
                                    (M(), null == g || g(e));
                                }),
                                ea = (0, r.useCallbackRef)((e) => {
                                    (M(), null == A || A(e));
                                }),
                                ei = (0, r.useCallbackRef)((e) => {
                                    (L || S(), null == b || b(e));
                                }),
                                el = (0, r.useCallbackRef)((e) => {
                                    (e.currentTarget.contains(e.relatedTarget) || I(), null == f || f(e));
                                }),
                                er = (0, r.useCallbackRef)((e) => {
                                    (V(), Q(e.currentTarget), null == T || T(e));
                                }),
                                es = (0, r.useCallbackRef)((e) => {
                                    (z(), null == j || j(e));
                                });
                            return (
                                (0, l.useEffect)(() => {
                                    let e = matchMedia('(prefers-reduced-motion: reduce)'),
                                        t = () => Y(e.matches);
                                    return (t(), e.addEventListener('change', t), () => e.removeEventListener('change', t));
                                }, [Y]),
                                (0, l.useEffect)(() => {
                                    let e = q.current;
                                    if (!e) return;
                                    let t = (0, s.createIntersectionObserver)((e) => {
                                        D(e.isIntersecting && e.intersectionRatio > 0);
                                    });
                                    return (t.observe(e), () => t.disconnect());
                                }, [q, D]),
                                (0, l.useEffect)(() => {
                                    let e = () => F('visible' === document.visibilityState);
                                    return (document.addEventListener('visibilitychange', e), e(), () => document.removeEventListener('visibilitychange', e));
                                }, [F]),
                                (0, l.useEffect)(() => {
                                    let e = q.current;
                                    if (!e || !Z) return;
                                    let t = setInterval(() => {
                                        let a = (0, d.getNextCarouselScrollPosition)(e);
                                        void 0 !== a && (clearInterval(t), V(), e.scrollTo({ left: a, behavior: 'smooth' }));
                                    }, m);
                                    return () => clearInterval(t);
                                }, [q, m, Z, G, V]),
                                (0, i.jsx)(c.CarouselBase, {
                                    ref: $,
                                    ...N,
                                    onPointerEnter: X,
                                    onPointerLeave: J,
                                    onPointerDown: ee,
                                    onPointerUp: et,
                                    onPointerCancel: ea,
                                    onFocus: ei,
                                    onBlur: el,
                                    onScroll: er,
                                    onScrollEnd: es,
                                    children: a,
                                })
                            );
                        };
                    },
                    2134: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }),
                            (t.getNextCarouselScrollPosition = void 0),
                            (t.getNextCarouselScrollPosition = (e) => {
                                let t = e.scrollWidth - e.clientWidth;
                                if (t <= 1) return;
                                let a = getComputedStyle(e),
                                    i = parseFloat(a.scrollPaddingLeft) || 0,
                                    l = parseFloat(a.scrollPaddingRight) || 0,
                                    r = e.getBoundingClientRect().left + e.clientLeft,
                                    s = 0;
                                for (let a of e.children) {
                                    let n = a.getBoundingClientRect(),
                                        o = getComputedStyle(a).scrollSnapAlign,
                                        c = n.left - r + e.scrollLeft,
                                        d = Math.max(0, Math.min(t, 'center' === o ? c + n.width / 2 - (e.clientWidth + i - l) / 2 : c - i));
                                    if (d > e.scrollLeft + 1) {
                                        s = d;
                                        break;
                                    }
                                }
                                if (!(1 >= Math.abs(s - e.scrollLeft))) return s;
                            }));
                    },
                    7262: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useScrollEndFallback = void 0));
                        let i = a(810),
                            l = a(792);
                        t.useScrollEndFallback = (e) => {
                            let t = (0, i.useRef)(void 0),
                                a = (0, l.useCallbackRef)(e);
                            return (
                                (0, i.useEffect)(() => () => clearTimeout(t.current), []),
                                (0, l.useCallbackRef)((e) => {
                                    'onscrollend' in e || (clearTimeout(t.current), (t.current = setTimeout(a, 200)));
                                })
                            );
                        };
                    },
                    4014: (e, t, a) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Carousel = void 0));
                        let i = a(4377),
                            l = a(1258),
                            r = a(7962);
                        t.Carousel = (e) => {
                            let { autoplay: t, ...a } = e;
                            return t ? (0, i.jsx)(l.AutoScrollCarousel, { ...a, autoplay: t }) : (0, i.jsx)(r.CarouselBase, { ...a });
                        };
                    },
                    7962: function (e, t, a) {
                        var i =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.CarouselBase = void 0));
                        let l = a(4377),
                            r = a(5881),
                            s = a(810),
                            n = i(a(2876));
                        t.CarouselBase = (e) => {
                            let { className: t, itemClassName: a, children: i, ref: o, role: c, ...d } = e;
                            return (0, l.jsx)('ol', {
                                ref: o,
                                className: (0, r.clsx)(n.default.root, t),
                                ...d,
                                role: null != c ? c : 'list',
                                children: s.Children.map(i, (e) => (0, l.jsx)('li', { className: (0, r.clsx)(n.default.item, a), children: e })),
                            });
                        };
                    },
                    1964: (e) => {
                        e.exports = l;
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(r, 2));
                    },
                },
                n = {};
            function o(e) {
                var t = n[e];
                if (void 0 !== t) return t.exports;
                var a = (n[e] = { exports: {} });
                return (s[e].call(a.exports, a, a.exports, o), a.exports);
            }
            ((o.d = (e, t) => {
                for (var a in t) o.o(t, a) && !o.o(e, a) && Object.defineProperty(e, a, { enumerable: !0, get: t[a] });
            }),
                (o.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (o.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var c = {};
            (() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                var e = o(4014);
                Object.defineProperty(c, 'l', {
                    enumerable: !0,
                    get: function () {
                        return e.Carousel;
                    },
                });
            })();
            var d = c.l;
            c.X;
        },
        55737: (e) => {
            e.exports = {
                itemCounter_3: 'ClipsCarouselContent_itemCounter_3__c_H3V',
                item: 'ClipsCarouselContent_item__Yy7_P',
                important: 'ClipsCarouselContent_important__nZYA0',
                itemCounter_5: 'ClipsCarouselContent_itemCounter_5__QeQd_',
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
                r = a(50987),
                s = a(17392),
                n = a(96817),
                o = a(52300),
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
                            style: h,
                            children: C,
                        } = e,
                        { formatMessage: y } = (0, r.A)(),
                        g = y({ id: 'trailer.button-aria-label' });
                    return (0, i.jsx)(n.$, {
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
                        icon: (0, i.jsx)(o.I, { variant: 'trailer', size: u, className: p }),
                        disabled: _,
                        'data-intersection-property-id': c.N,
                        style: h,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: C,
                    });
                },
                u = (0, l.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, a) => {
            'use strict';
            a.d(t, { C: () => f });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(45149),
                o = a(4638),
                c = a(29993),
                d = a(52073),
                u = a(5407),
                _ = a(9618),
                m = a(4795),
                p = a(55693),
                v = a(7123),
                x = a(72288),
                h = a(8990),
                C = a(50987),
                y = a(47580),
                g = a(95993),
                A = a(27157),
                b = a.n(A);
            let f = (0, r.PA)((e) => {
                var t;
                let {
                        className: a,
                        track: r,
                        meta: A,
                        beforeBlock: f,
                        controls: T,
                        playButtonCellRender: j,
                        withLightning: N,
                        isPlaying: k,
                        isCurrent: S,
                        togglePlay: I,
                        restartPlay: L,
                        onPlayClick: E,
                        playButtonIconSize: M,
                        skipFreemiumCloseListeningPaywall: P = !1,
                        ...O
                    } = e,
                    { shouldShowBuySubscriptionModal: w, showBuySubscriptionModal: R } = (0, _.q)(),
                    {
                        track: D,
                        fullscreenPlayer: B,
                        settings: { isMobile: F },
                        album: U,
                        albumCPA: { isPlusCPAPlayerBarEnabled: V },
                        paywall: { modal: z },
                    } = (0, x.g)(),
                    W = (0, n.D)(),
                    K = (0, o.g)(),
                    H = (0, u.P)(),
                    Y = ((e) => {
                        let { track: t, withLightning: a } = e,
                            { formatMessage: i } = (0, C.A)();
                        return ((e, t, a) => {
                            var i;
                            let { withLightning: l } = t,
                                r = (0, y.j)(null != (i = e.artists) ? i : []);
                            return e.isAvailable
                                ? [r, e.title, e.version, l && a({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(a({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(r, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: a }, i);
                    })({ withLightning: N, track: r }),
                    q = ((e) => {
                        let { sonataState: t } = (0, x.g)(),
                            a = t.status === v.MT.LOADING_MEDIA_SOURCE || t.status === v.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let i = t.entityMeta.entityId;
                            return a && i === e;
                        }
                        return a;
                    })(r.entityId),
                    $ = V(U.id, null == (t = U.meta) ? void 0 : t.isNonMusic),
                    Q = r.isAvailable && w && !$,
                    G = (0, m.N)(),
                    Z = r.isAvailable && G && !$ && !P,
                    X = (0, g.w)({ track: r, callback: I }),
                    J = (0, c.c)(() => {
                        D.open({ trackId: r.id, albumId: r.albumId });
                    }),
                    ee = (0, g.w)({ track: r, callback: J }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ea, ei] = (0, s.useState)(!1),
                    el = (0, c.c)(() => {
                        if (!H()) {
                            if (Q) return void R();
                            if (Z) return void z.open();
                            (ea || k || (ei(!0), null == et || et()), X(), k || K(), null == E || E(!k));
                        }
                    }),
                    er = (0, c.c)(() => {
                        if (k) return void L();
                        el();
                    }),
                    es = (0, c.c)((e) => {
                        if (!r.isAvailable && !r.hasModalAccess) {
                            (w && r.isAvailableOnlyForPlus && R(), G && r.isAvailableOnlyForPlus && z.open());
                            return;
                        }
                        if (Q) return void R();
                        let t = !F && (2 === e.detail || (1 === e.detail && r.hasTrackLink && !B.isOpened));
                        return Z && !t
                            ? void z.open()
                            : ((0, d.P)(e, b().ripple), F)
                              ? void el()
                              : 2 === e.detail
                                ? void er()
                                : void (1 === e.detail && r.hasTrackLink && !B.isOpened && (ee(), Z && z.open()));
                    }),
                    en = null == j ? void 0 : j({ onPlayButtonClick: el, isPlaying: k, isCurrent: S, isLoading: q, playButtonIconSize: M });
                return (0, i.jsxs)(h.C, {
                    ref: W,
                    'aria-label': Y,
                    // for PulseSync WebHost: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': r.id,
                    // for PulseSync WebHost: END publish the track ID on the native track DOM element for addons
                    onClick: es,
                    className: (0, l.$)(b().root, { [b().root_disabled]: !r.isAvailable, [b().root_current]: S && F }, a),
                    ...O,
                    children: [f, en, A, T],
                });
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
                r = a(84961),
                s = a(53548),
                n = a(34970),
                o = a.n(n);
            let c = (0, r.PA)((e) => {
                let {
                        className: t,
                        text: a = '',
                        maxTextLength: r,
                        minTextLength: n,
                        variant: c = 'input',
                        shouldFinishOnKeyPress: d = !1,
                        placeholder: u,
                        onChangeFinish: _,
                        withOutline: m = !1,
                        readOnly: p = !1,
                        'aria-label': v,
                        'data-test-id': x,
                    } = e,
                    [h, C] = (0, s.useState)(a),
                    y = (0, s.useRef)(!1),
                    g = (0, s.useRef)(null),
                    A = (0, s.useCallback)((e) => {
                        C(e.target.value);
                    }, []),
                    b = (0, s.useCallback)(
                        (e) => {
                            if (d && ['Enter', 'Escape'].includes(e.key)) {
                                var t;
                                ('Escape' === e.key && (y.current = !0), null == (t = e.currentTarget) || t.blur());
                            }
                        },
                        [d],
                    ),
                    f = (0, s.useCallback)(() => {
                        let e = h.trim();
                        y.current || (n && e.length < n) ? ((y.current = !1), null == _ || _(a)) : null == _ || _(e);
                    }, [h, y, n, _, a]);
                ((0, s.useEffect)(() => {
                    g.current && ((g.current.selectionStart = g.current.value.length), (g.current.selectionEnd = g.current.value.length));
                }, []),
                    (0, s.useLayoutEffect)(() => {
                        let e = g.current;
                        if (e) {
                            e.style.height = '0px';
                            let t = e.scrollHeight;
                            e.style.height = ''.concat(t, 'px');
                        }
                    }, [g, h]));
                let T = (0, s.useMemo)(() => ('textarea' === c ? (e) => (0, i.jsx)('textarea', { ref: g, rows: 6, ...e }) : (e) => (0, i.jsx)('input', { ...e })), [c]);
                return (0, i.jsx)(T, {
                    className: (0, l.$)(o().root, t, { [o().root_textarea]: 'textarea' === c, [o().root_outline]: m }),
                    type: 'text',
                    value: h,
                    readOnly: p,
                    maxLength: r,
                    onBlur: f,
                    onChange: A,
                    onKeyDown: b,
                    placeholder: u,
                    'aria-label': v,
                    autoFocus: !0,
                    'data-test-id': x,
                });
            });
        },
        59918: (e, t, a) => {
            'use strict';
            a.d(t, { N: () => r });
            var i = a(27169),
                l = a(29201);
            let r = (e) => {
                var t, a, r, s, n;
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
                              alsoAlbums: (null == (r = e.counts) ? void 0 : r.compilations) || 0,
                              tracks: (null == (s = e.counts) ? void 0 : s.tracks) || 0,
                              alsoTracks: 0,
                          },
                          trailer: { available: !!(null == (n = e.trailer) ? void 0 : n.isAvailable) },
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
        65480: (e) => {
            e.exports = {
                content_ru: 'BooksSectionMobile_content_ru__xiiQh',
                content_by: 'BooksSectionMobile_content_by__t_UNK',
                card: 'BooksSectionMobile_card__t6bb7',
                logo_ru: 'BooksSectionMobile_logo_ru__cnYJJ',
                logo_en: 'BooksSectionMobile_logo_en__wcgiD',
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
            a.d(t, { $: () => C, D: () => x });
            var i = a(88800),
                l = a(65724),
                r = a(35802),
                s = a(53548),
                n = a(35412),
                o = a(7356),
                c = a(23248),
                d = a(17392),
                u = a(53323),
                _ = a(18486),
                m = a(31764),
                p = a(44616),
                v = a.n(p),
                x = (function (e) {
                    return ((e.ONE = 'one'), (e.TWO = 'two'), e);
                })({});
            let h = (e) => {
                    let {
                            className: t,
                            forwardRef: a,
                            isShimmerVisible: p,
                            isColumnsShimmerVisible: x,
                            isHeaderWithoutControls: h,
                            maxColumnsCount: C,
                            carouselItemClassName: y,
                            carouselClassName: g,
                            children: A,
                            itemsCountPerColumn: b,
                            shimmer: f,
                            viewAllActionLink: T,
                            blockHeaderClassName: j,
                            additionalControl: N,
                            blockHeaderDescription: k,
                            blockHeaderTitle: S,
                            blockHeaderCoverUrl: I,
                            withBlockHeaderDescription: L,
                            withBlockHeaderCover: E,
                            blockHeaderHeadingVariant: M,
                            isShimmerActive: P,
                            shouldResetCarouselScroll: O,
                            beforeCarousel: w,
                            ...R
                        } = e,
                        [D, B] = (0, s.useState)(),
                        F = (0, s.useId)(),
                        U = (0, s.useRef)(null),
                        V = 'two' === C,
                        z = 'string' == typeof T ? String(T) : '',
                        W = null != x ? x : p,
                        K = (0, s.useCallback)(
                            (e) => {
                                let t = (0, r.A)(e, b).slice(0, V ? 2 : 1);
                                return (
                                    1 === t.length ? B('one') : B('two'),
                                    t.map((e, t) => (0, i.jsx)('div', { className: v().column, 'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_COLUMN, children: e }, t))
                                );
                            },
                            [b, V],
                        ),
                        H = (0, s.useMemo)(() => {
                            if (W) return K(Array.from({ length: 2 * b }, (e, t) => (0, s.cloneElement)(f, { key: t })));
                            return K(A);
                        }, [A, K, W, b, f]),
                        Y = (0, s.useMemo)(
                            () =>
                                h
                                    ? null
                                    : (0, i.jsxs)('div', {
                                          className: v().controlsContainer,
                                          children: [N, (0, i.jsx)(m.X, { carouselRef: U, className: v().controls, backwardControlClassName: v().backwardControl })],
                                      }),
                            [N, h],
                        );
                    return (
                        (0, s.useEffect)(() => {
                            U.current && O && U.current.scrollTo(0, 0);
                        }, [O]),
                        (0, i.jsxs)('section', {
                            ref: a,
                            className: (0, l.$)(v().root, t),
                            ...(0, n.OZ)(R),
                            children: [
                                (0, i.jsx)(c.B, {
                                    objectType: o.DomainObjectType.Shortcut,
                                    objectId: z,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, i.jsx)(_.T, {
                                        coverUrl: I,
                                        title: S,
                                        description: k,
                                        className: j,
                                        labeledForId: F,
                                        viewAllActionLink: T,
                                        controls: Y,
                                        isShimmerVisible: p,
                                        isShimmerActive: P,
                                        withDescription: L,
                                        withCover: E,
                                        headingVariant: M,
                                    }),
                                }),
                                w,
                                (0, i.jsx)(u.F, {
                                    itemClassName: (0, l.$)(v().item, v()['item_columns_'.concat(W && V ? 'two' : D)], y),
                                    className: g,
                                    ref: U,
                                    'aria-labelledby': F,
                                    'data-test-id': d.S7.CAROUSEL_WITH_COLUMNS_BLOCK_CAROUSEL,
                                    children: H,
                                }),
                            ],
                        })
                    );
                },
                C = (0, s.forwardRef)((e, t) => (0, i.jsx)(h, { forwardRef: t, ...e }));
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
            a.d(t, { F: () => B });
            var i = a(88800),
                l = a(65724),
                r = a(55482),
                s = a(84961),
                n = a(53548),
                o = a(50987),
                c = a(35412),
                d = a(7356),
                u = a(67618),
                _ = a(45149),
                m = a(17392),
                p = a(18593),
                v = a(29993),
                x = a(29832),
                h = a(90688),
                C = a(7555),
                y = a(29504),
                g = a(13946),
                A = a(16717),
                b = a(44318),
                f = a(64284),
                T = a(98427),
                j = a(84384),
                N = a(54965),
                k = a(97361),
                S = a(99313),
                I = a(20585),
                L = a(39079),
                E = a(72288),
                M = a(90224),
                P = a(91292),
                O = a(16704),
                w = a(8299),
                R = a(90865),
                D = a.n(R);
            let B = (0, s.PA)((e) => {
                var t;
                let { titleClassName: a, artistLinkClassName: s, clip: R, withVideo: B = !0, artistIdWithoutLink: F, shouldOpenModalOnCardClick: U = !0 } = e,
                    { fullscreenVideoPlayer: V } = (0, E.g)(),
                    { formatMessage: z } = (0, o.A)(),
                    W = (0, b.C)(),
                    { from: K } = (0, j.f)({ pageId: T.b.VIDEO_PLAYER, contextId: V.state.contextId, contextType: p.K.Various, blockId: f.U.CLIPS }),
                    H = (0, k.P)(null != (t = R.duration) ? t : 0),
                    Y = (0, u.S)(),
                    q = (0, _.D)(),
                    $ = (0, n.useRef)(null),
                    Q = B && R.previewUrl,
                    G = (0, v.c)(() => {
                        $.current && (($.current.currentTime = 0), $.current.play());
                    }),
                    Z = (0, n.useMemo)(() => (0, r.A)(G, 500), [G]),
                    X = (0, v.c)(() => {
                        var e;
                        null == (e = $.current) || e.pause();
                    }),
                    J = (0, n.useMemo)(() => V.ids.indexOf(R.clipId), [V, R.clipId]),
                    { isPlaying: ee, togglePlay: et } = (0, L.D)({
                        playContextParams: {
                            contextData: { type: p.K.Various, meta: { id: S.H.VARIOUS_CLIP_CONTEXT }, from: K },
                            queueParams: { index: J },
                            entitiesData: V.entitiesData,
                            loadContextMeta: !1,
                        },
                        entityId: String(R.clipId),
                        sonataState: V.state,
                        playbackId: I.V.CLIP,
                    }),
                    ea = U ? R.url : (0, A.J)(V.ids, J),
                    ei = (0, v.c)(() => {
                        U ? (W([R.clipId]), Y({ to: d.AppScreen.VideoScreen })) : ee || et();
                    }),
                    el = (0, w.X)({ clip: R, callback: ei }),
                    er = z({ id: 'entity-names.clip-name' }, { clipName: R.title }),
                    es = (0, n.useMemo)(
                        () =>
                            R.isAvailable
                                ? (0, i.jsxs)(C.t, {
                                      radius: 'm',
                                      className: (0, l.$)(D().view, D().cover),
                                      onMouseEnter: Z,
                                      onMouseLeave: X,
                                      onClick: el,
                                      children: [
                                          Q &&
                                              (0, i.jsx)('video', {
                                                  className: D().media,
                                                  ref: $,
                                                  poster: R.thumbnail && (0, c.oZ)(R.thumbnail, 1280),
                                                  playsInline: !0,
                                                  muted: !0,
                                                  loop: !0,
                                                  'aria-hidden': !0,
                                                  children: (0, i.jsx)('source', { src: R.previewUrl, type: 'video/mp4' }),
                                              }),
                                          R.thumbnail &&
                                              (0, i.jsx)(h._V, {
                                                  className: D().image,
                                                  'aria-hidden': !0,
                                                  src: R.thumbnail,
                                                  fit: 'cover',
                                                  withAvatarReplace: !0,
                                                  size: 1280,
                                                  createUrlReplacer: c.oZ,
                                              }),
                                          void 0 !== R.duration &&
                                              (0, i.jsx)(y.HL, {
                                                  role: 'text',
                                                  'aria-label': H,
                                                  variant: 'span',
                                                  className: D().duration,
                                                  type: 'entity',
                                                  size: 'xs',
                                                  weight: 'medium',
                                                  children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: (0, N.E)(R.duration, R.duration) }),
                                              }),
                                          (0, i.jsx)(O.D, { variant: 'filled', className: D().playButton, onClick: el, iconSize: 'xl' }),
                                      ],
                                  })
                                : (0, i.jsx)(C.t, {
                                      radius: 'm',
                                      className: D().unavailableCover,
                                      children: (0, i.jsx)(h.Ab, { className: D().image, iconVariant: 'unavailable', 'data-test-id': m.S7.ENTITY_COVER_FALLBACK_IMAGE }),
                                  }),
                        [H, R.isAvailable, R.thumbnail, R.previewUrl, R.duration, Z, X, el, Q],
                    ),
                    en = (0, n.useMemo)(
                        () =>
                            R.hasArtists
                                ? (0, i.jsx)(
                                      g.i,
                                      { linkClassName: (0, l.$)(D().artistLink, s), artists: R.artists, lineClamp: 1, withAllArtistsTitle: !0, artistIdWithoutLink: F },
                                      R.getKey('SeparatedArtists'),
                                  )
                                : null,
                        [F, R, s],
                    );
                return (0, i.jsx)(x.MN, {
                    ref: q,
                    className: D().root,
                    explicitMarkComponent:
                        R.explicitDisclaimer &&
                        (0, i.jsx)(M.N, { getDescriptionTexts: R.getDescriptionTexts, variant: R.explicitDisclaimer, size: 'xxs' }, R.getKey('ExplicitMarkIcon')),
                    'aria-label': er,
                    srTitle: (0, i.jsx)(P.N, { className: D().srTitleLink, href: ea, onClick: el, children: er }),
                    title: (0, i.jsxs)(
                        y.HL,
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
                                    'aria-label': er,
                                    onClick: el,
                                    'data-test-id': m.Kq.clip.CLIP_META_TITLE,
                                    children: R.title,
                                }),
                                R.version && (0, i.jsx)(y.HL, { className: D().version, variant: 'span', children: ' '.concat(R.version) }),
                            ],
                        },
                        R.getKey('Title'),
                    ),
                    view: es,
                    description: en,
                    'data-test-id': m.Kq.clip.CLIP_CARD,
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
                r = a(7356),
                s = a(67618),
                n = a(45149),
                o = a(17392),
                c = a(29993),
                d = a(96817),
                u = a(29504),
                _ = a(72288),
                m = a(72858),
                p = a.n(m);
            let v = (e) => {
                let { className: t, text: a } = e,
                    {
                        settings: { isMobile: m },
                        paywall: v,
                    } = (0, _.g)(),
                    x = (0, s.S)(),
                    h = (0, n.D)(),
                    C = (0, c.c)((e) => {
                        (v.openModal(), e.stopPropagation(), x({ to: r.AppScreen.PaywallScreen }));
                    });
                return m
                    ? (0, i.jsx)(d.$, {
                          ref: h,
                          onClick: C,
                          className: (0, l.$)(p().root, t),
                          color: 'plus',
                          size: 'l',
                          radius: 'xxxl',
                          children: (0, i.jsx)(u.HL, { className: p().title, weight: 'bold', variant: 'div', size: 'l', children: a }),
                      })
                    : (0, i.jsx)(d.$, {
                          ref: h,
                          onClick: C,
                          className: (0, l.$)(p().root, t),
                          color: 'plus',
                          size: 'm',
                          radius: 'xxxl',
                          'data-test-id': o.S7.PLUS_PAYWALL_BUTTON,
                          children: (0, i.jsx)(u.HL, { className: p().title, weight: 'bold', variant: 'div', size: 'm', children: a }),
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
        73805: (e, t, a) => {
            'use strict';
            a.d(t, { Q: () => O });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(50987),
                o = a(7356),
                c = a(17392),
                d = a(29993),
                u = a(52300),
                _ = a(17610),
                m = a(29504),
                p = a(42174),
                v = a(96817);
            let x = (e) => {
                let { className: t, variant: a = 'text', onClick: l, iconClassName: r, iconSize: o, size: d = 's', ariaLabel: _ } = e,
                    { formatMessage: m } = (0, n.A)(),
                    p = null != _ ? _ : m({ id: 'play-queue.delete-from-queue' }),
                    x = (0, s.useCallback)(
                        (e) => {
                            (null == l || l(), e.stopPropagation());
                        },
                        [l],
                    );
                return (0, i.jsx)(v.$, {
                    className: t,
                    withRipple: !1,
                    variant: a,
                    size: d,
                    radius: 'round',
                    'aria-label': p,
                    onClick: x,
                    icon: (0, i.jsx)(u.I, { size: o, className: r, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var h = a(5407),
                C = a(57934),
                y = a(55693),
                g = a(72288),
                A = a(49738),
                b = a(56446),
                f = a(64546),
                T = a(29831),
                j = a(30123),
                N = a(54965),
                k = a(1829),
                S = a(82092),
                I = a.n(S),
                L = a(79262),
                E = a(41867),
                M = a.n(E);
            let P = (0, r.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: a } = (0, n.A)();
                    return t.isDownloaded
                        ? (0, i.jsx)(u.I, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': a({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, i.jsx)(L.A, { value: t.downloadingProgress, size: 16, className: M().downloadingProgress, progressBarClassName: M().progress })
                          : null;
                }),
                O = (0, r.PA)((e) => {
                    var t;
                    let {
                            className: a,
                            track: r,
                            withLightning: v,
                            ignoreDislikedStyles: S,
                            onLikeClick: L,
                            utmLink: E,
                            withSecondaryColor: M,
                            handleRemove: O,
                            withTrailer: w = !0,
                            likeIconSize: R = 'xxs',
                            removeButtonAriaLabel: D,
                            hideControls: B,
                        } = e,
                        { user: F, trailer: U } = (0, g.g)(),
                        { formatMessage: V } = (0, n.A)(),
                        { sendLikeSearchFeedback: z } = (0, y.z)(),
                        [W, K] = (0, s.useState)(!1),
                        [H, Y] = (0, s.useState)(!1),
                        q = (0, h.P)(),
                        $ = (0, p.K)(r),
                        {
                            duration: Q,
                            lightning: G,
                            ugc: Z,
                        } = ((e, t, a) => {
                            var i;
                            let { withLightning: l, isUGC: r } = t,
                                s = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / j.k7);
                                              return (0, N.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== s ? { text: s, ariaLabel: (0, T.j)(Math.round((null != (i = e.durationMs) ? i : 0) / 1e3), a) } : null,
                                lightning: l ? { label: a({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: r ? { label: a({ id: 'ugc.track-description' }) } : null,
                            };
                        })(r, { withLightning: v, isUGC: r.isUGC }, V),
                        X = (0, C.F)(),
                        J = F.hasPlus,
                        ee = !r.isRemoved && r.isAvailable && !B,
                        et = (0, d.c)(async () => {
                            (W || r.isLiked || (K(!0), null == z || z()), await $(), null == L || L(r.isLiked));
                        }),
                        ea = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        ei = (0, d.c)((e) => {
                            if ((e.stopPropagation(), q())) return void e.preventDefault();
                            (U.openTrackTrailer(r.id), X(o.DomainObjectType.Track, r.id));
                        }),
                        el = (0, s.useMemo)(() => {
                            if (ee)
                                return (0, i.jsx)('div', {
                                    onClick: ea,
                                    children: (0, i.jsx)(k._, {
                                        track: r,
                                        open: H,
                                        onOpenChange: Y,
                                        placement: 'bottom',
                                        icon: (0, i.jsx)(u.I, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: E,
                                        className: (0, l.$)(I().contextMenu, { [I().contextMenu_visible]: H }),
                                        handleRemove: O,
                                        withTrailer: w,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [ea, O, H, ee, w, r, E]);
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(I().root, I().controls, a, {
                            [I().controls_dislikedControls]: r.isDisliked,
                            [I().controls_dislikedColors]: r.isDisliked && !S,
                            [I().controls_disabled]: !r.isAvailable,
                            [I().root_withSecondaryColor]: M,
                        }),
                        children: [
                            G && (0, i.jsx)(u.I, { 'aria-label': G.label, size: 'xxs', className: I().lightning, variant: 'lightning' }),
                            Z &&
                                (0, i.jsxs)(_.m_, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, i.jsx)(u.I, {
                                            'aria-label': Z.label,
                                            size: 'xxs',
                                            className: I().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, i.jsx)(_.ZI, { children: Z.label }),
                                    ],
                                }),
                            J && (0, i.jsx)('div', { className: (0, l.$)(I().item, I().downloadIcon), children: (0, i.jsx)(P, { track: r }) }),
                            O && !B && (0, i.jsx)(x, { size: 'xs', iconSize: 'xxs', className: (0, l.$)(I().item, I().removeButton), onClick: O, ariaLabel: D }),
                            ee &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(A.c, {
                                        size: 'xs',
                                        iconSize: R,
                                        className: (0, l.$)(I().item, I().likeIcon),
                                        isLiked: r.isLiked,
                                        onClick: et,
                                        disabled: !F.isAuthorized,
                                    }),
                                }),
                            (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                r.isAvailable &&
                                (0, i.jsx)(f.WithOffline, {
                                    fallback: (0, i.jsx)(b.k, {
                                        className: (0, l.$)(I().item, I().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: ei,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, i.jsxs)('div', {
                                className: (0, l.$)(I().item, I().contextMenuWrapper),
                                children: [
                                    null !== Q &&
                                        (0, i.jsx)(m.HL, {
                                            variant: 'span',
                                            className: (0, l.$)(I().duration, { [I().duration_hidden]: H && ee }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Q.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, i.jsx)('span', { 'aria-hidden': 'true', children: Q.text }),
                                        }),
                                    el,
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
                l = a(19994),
                r = a(64310),
                s = a(76827),
                n = a.n(s);
            let o = (e) => {
                let { isActive: t } = e;
                return (0, i.jsxs)('div', {
                    className: n().root,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    children: [
                        (0, i.jsx)(l.W, { isActive: t, className: n().cover, radius: 'l' }),
                        (0, i.jsx)(r.n, { isActive: t, className: n().title }),
                        (0, i.jsx)(r.n, { isActive: t, className: n().text }),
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
        81438: (e, t, a) => {
            'use strict';
            a.d(t, { x: () => s });
            var i = a(72288),
                l = a(8655),
                r = a(69704);
            let s = () => {
                var e, t, a, s, n, o;
                let { lumen: c } = (0, i.g)(),
                    { theme: d } = (0, r.W)(),
                    u = null != d ? d : l.S.Dark,
                    _ = null == (e = c.themes) ? void 0 : e[u],
                    m = c.getFallbackImage()[u],
                    p = null != (s = null == _ ? void 0 : _.cover.uri) ? s : m;
                return {
                    cover: p,
                    fullCover: null != (n = null == _ || null == (t = _.fullCover) ? void 0 : t.uri) ? n : p,
                    faceCover: null != (o = null == _ || null == (a = _.faceCover) ? void 0 : a.uri) ? o : p,
                    solidColor: null == _ ? void 0 : _.solidColor,
                    fallbackImage: m,
                };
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
        83418: (e, t, a) => {
            'use strict';
            function i(e) {
                let { host: t, url: a } = e;
                return a || (t ? 'https://'.concat(t, '/meta/home.png') : '');
            }
            a.d(t, { v: () => i });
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
        84403: (e, t, a) => {
            'use strict';
            var i;
            (a.d(t, { o: () => i }),
                (function (e) {
                    ((e.ARTIST = 'artist'), (e.COMPOSER = 'composer'));
                })(i || (i = {})));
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
                r = a(19994),
                s = a(70558),
                n = a.n(s);
            let o = (e) => {
                let { className: t, shimmerClassName: a, isActive: s = !1, count: o = 10, minWidth: c = 50, maxWidth: d = 90, multiplicity: u = 1 } = e;
                return (0, i.jsx)('div', {
                    className: (0, l.$)(n().root, t),
                    children: Array.from({ length: o }, (e, t) => {
                        let o = ''.concat(((e, t, a) => Math.floor((Math.floor(Math.random() * (t - e + 1)) + e) / a) * a)(c, d, u), '%');
                        return (0, i.jsx)(r.W, { width: o, className: (0, l.$)(n().shimmer, a), isActive: s, radius: 's' }, t);
                    }),
                });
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
        88021: (e, t, a) => {
            'use strict';
            a.d(t, { Y: () => d });
            var i,
                l = a(46257),
                r = a(53548),
                s = {
                    352: (e) => {
                        e.exports = l;
                    },
                    810: (e) => {
                        e.exports = i || (i = a.t(r, 2));
                    },
                },
                n = {};
            function o(e) {
                var t = n[e];
                if (void 0 !== t) return t.exports;
                var a = (n[e] = { exports: {} });
                return (s[e](a, a.exports, o), a.exports);
            }
            var c = {};
            ((() => {
                (Object.defineProperty(c, 'X', { value: !0 }), (c.l = void 0));
                let e = o(810),
                    t = o(352);
                c.l = (a) => {
                    let [i, l] = (0, e.useState)(!0),
                        [r, s] = (0, e.useState)(!0),
                        n = () => {
                            let e = null == a ? void 0 : a.current;
                            e && (l(0 === e.scrollLeft), s(e.scrollWidth - e.scrollLeft <= e.offsetWidth + 10));
                        };
                    ((0, e.useEffect)(() => {
                        n();
                    }, [a, n]),
                        (0, e.useEffect)(() => {
                            let e = null == a ? void 0 : a.current;
                            return (
                                null == e || e.addEventListener('scroll', n),
                                window.addEventListener('resize', n),
                                () => {
                                    (null == e || e.removeEventListener('scroll', n), window.removeEventListener('resize', n));
                                }
                            );
                        }, [a, n]));
                    let o = (0, e.useMemo)(
                        () =>
                            (0, t.throttle)(
                                () => {
                                    a && a.current && (a.current.scrollLeft += a.current.offsetWidth / 2);
                                },
                                420,
                                { trailing: !1 },
                            ),
                        [a],
                    );
                    return {
                        swipeBackward: (0, e.useMemo)(
                            () =>
                                (0, t.throttle)(
                                    () => {
                                        a && a.current && (a.current.scrollLeft -= a.current.offsetWidth / 2);
                                    },
                                    420,
                                    { trailing: !1 },
                                ),
                            [a],
                        ),
                        swipeForward: o,
                        shouldBackwardButtonBeDisabled: i,
                        shouldForwardButtonBeDisabled: r,
                        shouldHideControls: i && r,
                    };
                };
            })(),
                c.X);
            var d = c.l;
        },
        88178: (e) => {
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
                r = a(65724),
                s = a(53548),
                n = a(50987),
                o = a(19994),
                c = a(13797),
                d = a.n(c);
            let u = (e) => {
                let { isActive: t, className: a } = e,
                    { formatMessage: l } = (0, n.A)(),
                    c = (0, s.useMemo)(() => l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.track' }) }), [l]);
                return (0, i.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, r.$)(d().root, a),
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
                        { formatMessage: l } = (0, n.A)(),
                        c = (0, s.useMemo)(() => l({ id: 'loading-messages.entity-is-loading' }, { entityName: l({ id: 'entity-names.track' }) }), [l]);
                    return (0, i.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, r.$)(m().root, a),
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
                    let { isActive: t, variant: a, className: r } = e;
                    switch (a) {
                        case l.X.PLAYLIST:
                            return (0, i.jsx)(p, { isActive: t, className: r });
                        case l.X.ALBUM:
                            return (0, i.jsx)(u, { isActive: t, className: r });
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
        93671: (e, t, a) => {
            'use strict';
            a.d(t, { t: () => v });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(53548),
                n = a(7356),
                o = a(23248),
                c = a(53323),
                d = a(69323),
                u = a(77605),
                _ = a(55737),
                m = a.n(_);
            let p = (0, r.PA)((e) => {
                    let {
                            forwardRef: t,
                            clipCardTitleClassName: a,
                            clipCardArtistLinkClassName: r,
                            carouselItemClassName: _,
                            isShimmerVisible: p,
                            isShimmerActive: v,
                            containerClassName: x,
                            artistIdWithoutLink: h,
                            withVideo: C = !0,
                            clips: y,
                            shouldOpenModalOnCardClick: g = !0,
                            itemCounter: A,
                        } = e,
                        b = (0, s.useId)(),
                        f = (0, s.useMemo)(() => {
                            if (p) return Array.from({ length: 5 }, (e, t) => (0, i.jsx)(u.k, { isActive: v }, t));
                            return null == y
                                ? void 0
                                : y.map((e, t) =>
                                      (0, i.jsx)(
                                          o.B,
                                          {
                                              objectType: n.DomainObjectType.Video,
                                              objectPosX: t + 1,
                                              objectPosY: 1,
                                              objectId: String(e.clipId),
                                              children: (0, i.jsx)(d.F, {
                                                  titleClassName: a,
                                                  artistLinkClassName: r,
                                                  clip: e,
                                                  withVideo: C,
                                                  artistIdWithoutLink: h,
                                                  shouldOpenModalOnCardClick: g,
                                              }),
                                          },
                                          e.clipId,
                                      ),
                                  );
                        }, [a, r, p, v, h, C, y, g]);
                    return (0, i.jsx)(c.F, {
                        className: (0, l.$)(m().itemCounter, { [m()['itemCounter_'.concat(A)]]: A }, x),
                        ref: t,
                        itemClassName: (0, l.$)(m().item, m().important, _),
                        'aria-labelledby': b,
                        children: f,
                    });
                }),
                v = (0, s.forwardRef)((e, t) => (0, i.jsx)(p, { forwardRef: t, ...e }));
        },
        94058: (e, t, a) => {
            'use strict';
            a.d(t, { F: () => b });
            var i = a(88800),
                l = a(65724),
                r = a(14231),
                s = a(84961),
                n = a(53548),
                o = a.t(n, 2),
                c = a(17392),
                d = a(88021),
                u = {
                    810: (e) => {
                        e.exports = o;
                    },
                },
                _ = {},
                m = {};
            ((() => {
                (Object.defineProperty(m, '__esModule', { value: !0 }), (m.useForwardRef = void 0));
                let e = (function e(t) {
                    var a = _[t];
                    if (void 0 !== a) return a.exports;
                    var i = (_[t] = { exports: {} });
                    return (u[t](i, i.exports, e), i.exports);
                })(810);
                m.useForwardRef = function (t, a) {
                    let i = (0, e.useRef)(a);
                    return (
                        (0, e.useEffect)(() => {
                            t && ('function' == typeof t ? t(i.current) : (t.current = i.current));
                        }, [t]),
                        i
                    );
                };
            })(),
                m.__esModule);
            var p = m.useForwardRef,
                v = a(32353),
                x = a(72288),
                h = a(31764),
                C = a(81192),
                y = a.n(C);
            let g = { [v.u.Desktop]: { start: 40, end: 20 }, [v.u.Mobile]: { start: 40, end: 40 } },
                A = (0, s.PA)((e) => {
                    let {
                            className: t,
                            carouselElement: a,
                            forwardRef: s,
                            scrollPadding: o,
                            isCarouselBetweenArrows: u = !1,
                            controlsWrapperClassName: _,
                            buttonSize: m,
                            buttonVariant: C,
                            withSecondaryColor: A,
                        } = e,
                        {
                            settings: { isMobile: b },
                        } = (0, x.g)(),
                        f = p(s, null),
                        { shouldBackwardButtonBeDisabled: T, shouldForwardButtonBeDisabled: j, shouldHideControls: N } = (0, d.Y)(f),
                        [k, S] = (0, n.useMemo)(() => {
                            let e = (0, r.A)(g, o);
                            return [b ? e[v.u.Mobile].start : e[v.u.Desktop].start, b ? e[v.u.Mobile].end : e[v.u.Desktop].end];
                        }, [o, b]),
                        I = (0, n.useCallback)(
                            (e) => {
                                var t;
                                let a = null == (t = f.current) ? void 0 : t.children[e],
                                    { current: i } = f;
                                if (!i || !(a instanceof HTMLElement)) return;
                                if (a.offsetLeft - i.scrollLeft < k) {
                                    i.scrollLeft = a.offsetLeft - k;
                                    return;
                                }
                                let l = i.scrollLeft + i.clientWidth - a.offsetLeft - a.offsetWidth;
                                l < S && (i.scrollLeft -= l - S);
                            },
                            [f, S, k],
                        ),
                        L = (0, n.useCallback)(
                            (e) => {
                                var t, i;
                                (I(e), null == (t = (i = a.props).onTabChange) || t.call(i, e));
                            },
                            [a, I],
                        ),
                        E = (0, n.cloneElement)(a, { forwardRef: f, className: (0, l.$)(y().wrapper, a.props.className, y().carousel, y().important), onTabChange: L });
                    return (0, i.jsxs)('div', {
                        className: (0, l.$)(
                            y().root,
                            {
                                [y().root_carouselBetweenArrows]: u,
                                [y().root_arrowLeft_hidden]: T,
                                [y().root_arrowRight_hidden]: j,
                                [y().root_arrow_hidden]: T && j && N,
                            },
                            t,
                        ),
                        'data-test-id': c.S7.CAROUSEL_WITH_ARROWS,
                        children: [
                            (0, i.jsx)('div', { className: y().list, children: E }),
                            !b &&
                                (0, i.jsx)(h.X, {
                                    className: (0, l.$)(y().buttons, _),
                                    carouselRef: f,
                                    backwardControlClassName: y().control,
                                    forwardControlClassName: y().control,
                                    withSecondaryColor: A,
                                    buttonSize: m,
                                    buttonVariant: C,
                                }),
                        ],
                    });
                }),
                b = (0, n.forwardRef)((e, t) => (0, i.jsx)(A, { forwardRef: t, ...e }));
        },
        94770: (e) => {
            e.exports = { writers: 'Lyrics_writers__xvrNp' };
        },
        95993: (e, t, a) => {
            'use strict';
            a.d(t, { w: () => o });
            var i = a(53548),
                l = a(29993),
                r = a(58217),
                s = a(72288),
                n = a(85587);
            let o = (e) => {
                let { track: t, callback: a, disclaimerRejectHandler: o, trackModal: c } = e,
                    {
                        disclaimerModalState: d,
                        modals: { disclaimerModal: u },
                    } = (0, s.g)(),
                    _ = (0, r.l)({ entity: c && !c.isOpened ? null : t, entityType: n.n.TRACK, callback: a, onReject: o, preventDefaultWhenSafe: !1 }),
                    m = (0, l.c)(() => (null == c ? void 0 : c.onClose())),
                    p = u.isOpened && d.type === n.Z.REJECT && d.entityType === n.n.TRACK && d.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && p && m();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, p, m]),
                    (0, i.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && _();
                    }, [_, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    _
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
                return ((e.VARIOUS_CLIP_CONTEXT = 'various-clip-context'), e);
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
        99479: (e, t, a) => {
            'use strict';
            a.d(t, { G: () => p });
            var i = a(88800),
                l = a(65724),
                r = a(84961),
                s = a(17392),
                n = a(21416),
                o = a(29504),
                c = a(72288),
                d = a(16704),
                u = a(34945),
                _ = a(45873),
                m = a.n(_);
            let p = (0, r.PA)((e) => {
                let { className: t, track: a, position: r, onPlayButtonClick: _, isPlaying: p, isCurrent: v, withDislikeStyles: x = !0, isLoading: h } = e,
                    {
                        settings: { isMobile: C },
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
                                    !h && (0, i.jsx)(u.P, { stopAnimation: !p, className: m().playingAnimation }),
                                    h && C && (0, i.jsx)(n.y, { size: 'xs', className: m().spinner }),
                                    !C &&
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
                        r &&
                            (0, i.jsx)(o.HL, {
                                variant: 'div',
                                className: m().position,
                                weight: 'normal',
                                type: 'entity',
                                size: 'm',
                                'data-test-id': s.Kq.track.TRACK_POSITION,
                                children: r,
                            }),
                    ],
                });
            });
        },
        99839: (e, t, a) => {
            'use strict';
            a.d(t, { m: () => i });
            let i = () => ({ year: 'numeric' });
        },
    },
]);

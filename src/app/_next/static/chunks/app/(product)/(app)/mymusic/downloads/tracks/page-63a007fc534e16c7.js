(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1287],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => s });
            var r = i(50987),
                n = i(64485);
            let s = (e, t) => {
                let { formatMessage: i } = (0, r.A)();
                if (e)
                    switch (t) {
                        case n._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case n._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case n._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case n._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        3150: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            var r = (function (e) {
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
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            var r = i(72288),
                n = i(97956);
            let s = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: s },
                    experiments: a,
                } = (0, r.g)();
                return (
                    !(null == s ? void 0 : s.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = a.getExperiment(n.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var r = i(64485),
                n = i(15077);
            let s = (e) => {
                switch (e) {
                    case r._.PODCAST:
                        return n.c.PODCAST;
                    case r._.AUDIOBOOK:
                        return n.c.AUDIOBOOK;
                    case r._.FAIRY_TALE:
                        return n.c.FAIRY_TALE;
                    default:
                        return n.c.ALBUM;
                }
            };
        },
        7628: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => m });
            var r = i(88800),
                n = i(74648),
                s = i(58390),
                a = i(17392),
                o = i(18755),
                l = i(31006),
                c = i(24767),
                d = i(99890),
                u = i(4086),
                _ = i(41928);
            let m = (e) => {
                let { size: t = 'm', variant: i = 'default', color: m = 'primary', withRipple: p = !0, buttonText: h, isBlock: g, key: x, className: v } = e,
                    A = (0, s.useRouter)(),
                    k = (0, _.N)().get(u.QG),
                    C = (0, o.c)(() => {
                        k.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), A.push(k.authorizationUrl));
                    });
                return (0, r.jsx)(
                    l.t,
                    {
                        onClick: C,
                        className: v,
                        isBlock: g,
                        color: m,
                        variant: i,
                        size: t,
                        radius: 'xxxl',
                        withRipple: p,
                        'data-test-id': a.S7.UNAUTHORIZED_BUTTON,
                        children: h || (0, r.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, r.jsx)(n.A, { id: 'authorization.enter-button' }) }),
                    },
                    x,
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
            i.d(t, { K: () => v });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(17392),
                l = i(34126),
                c = i(39079),
                d = i(72288),
                u = i(39267),
                _ = i(13619),
                m = i(73805),
                p = i(15232),
                h = i(56712),
                g = i(26243),
                x = i.n(g);
            let v = (0, s.PA)((e) => {
                var t;
                let {
                        track: i,
                        playContextParams: s,
                        className: g,
                        withDNDBlock: v,
                        isDragging: A,
                        draggingClassName: k,
                        ignoreDislikedStyles: C,
                        withSecondaryColor: b,
                        handleRemove: N,
                        withDislike: T,
                        withTrailer: f = !0,
                        beforeTitle: y,
                        removeButtonAriaLabel: S,
                        hideControls: j,
                    } = e,
                    E = (0, c.D)({ playContextParams: s, entityId: i.entityId }),
                    {
                        settings: { isMobile: L },
                    } = (0, d.g)(),
                    I = (0, l.X)(i.trackSource, { isMobile: L }),
                    O = (0, a.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.q, {
                                hasContentRestrictionModalAccess: i.isAvailable && i.isRestrictedByContentSettings,
                                isAvailable: i.isAvailableForInteraction,
                                isDisliked: i.isDisliked,
                                coverUri: i.coverUri,
                                title: i.title,
                                className: x().playButtonCell,
                                ignoreDislikedStyles: C,
                                radius: 'xs',
                                ...e,
                            }),
                        [C, i.coverUri, i.isAvailable, i.isRestrictedByContentSettings, i.isAvailableForInteraction, i.isDisliked, i.title],
                    );
                return (0, r.jsx)(h.C, {
                    className: (0, n.$)(g, { [x().trackWithDots]: v, [x().important]: v }),
                    track: i,
                    beforeBlock: v ? (0, r.jsx)(_.O, { className: (0, n.$)(x().dots, k), isDragging: A }) : void 0,
                    meta: (0, r.jsx)(p.j, { withArtistLink: I, beforeTitle: y, track: i, ignoreDislikedStyles: C, withSecondaryColor: b }),
                    playButtonCellRender: O,
                    controls: (0, r.jsx)(m.Q, {
                        track: i,
                        className: x().controlsBarCell,
                        ignoreDislikedStyles: C,
                        utmLink: null == (t = s.contextData) ? void 0 : t.utmLink,
                        withSecondaryColor: b,
                        handleRemove: N,
                        withDislike: T,
                        withTrailer: f,
                        removeButtonAriaLabel: S,
                        hideControls: j,
                    }),
                    ...E,
                    'data-test-id': o.Kq.track.TRACK_PLAYLIST,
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
        11510: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => l });
            var r = i(53548),
                n = i(96820),
                s = i(18755),
                a = i(71978);
            let o = [n.DT.IDLE, n.DT.DOWNLOADED],
                l = (e) => {
                    var t;
                    let i = (0, a.j)(),
                        l = (0, s.c)((t) => {
                            let { state: i } = t;
                            o.includes(i.loadingState) && e();
                        });
                    (0, r.useEffect)(() => {
                        var t, r;
                        return (
                            null == (t = i.store) || t.tracks.events.on(n.je.STATE_CHANGED, e),
                            null == (r = i.store) || r.tracks.events.on(n.je.ENTITY_CHANGED, l),
                            () => {
                                var t, r;
                                (null == (t = i.store) || t.tracks.events.off(n.je.STATE_CHANGED, e),
                                    null == (r = i.store) || r.tracks.events.off(n.je.ENTITY_CHANGED, l));
                            }
                        );
                    }, [e, l, null == (t = i.store) ? void 0 : t.tracks.events]);
                };
        },
        13619: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => l });
            var r = i(88800),
                n = i(65724),
                s = i(19696),
                a = i(30907),
                o = i.n(a);
            let l = (e) => {
                let { isDragging: t, className: i } = e;
                return (0, r.jsx)(s.t, { variant: 'dragDots', size: 'xxs', className: (0, n.$)(o().root, { [o().root_active]: t }, i), 'aria-hidden': !0 });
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
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => z });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(65840),
                l = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                _ = i(35994);
            let m = (e, t) => {
                let { withLink: i, separator: r } = t,
                    n = i && !e.various ? (0, _.R)(e.id) : null;
                return { artist: e, name: e.name, separator: r, link: n };
            };
            var p = i(21010),
                h = i.n(p),
                g = i(17392),
                x = i(24767),
                v = i(91292),
                A = i(50987),
                k = i(80822),
                C = i(7600),
                b = i(78940),
                N = i(55693),
                T = i(58217);
            let f = (0, s.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: n, captionSize: s = 'm', allArtistsTitle: a, withCustomTooltip: o, hoverSettings: c } = e,
                        {
                            name: _,
                            link: m,
                            title: p,
                            ariaLabel: h,
                            tooltipText: f,
                            isTooltipEnabled: y,
                            handleNavigate: S,
                        } = ((e) => {
                            var t, i;
                            let { item: r, allArtistsTitle: n, withCustomTooltip: s } = e,
                                { formatMessage: a } = (0, A.A)(),
                                o = ((e, t) => {
                                    let { item: i, allArtistsTitle: r, withCustomTooltip: n } = e,
                                        s = r || i.name;
                                    return {
                                        ...i,
                                        title: n ? void 0 : s,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: s,
                                        isTooltipEnabled: !r && n,
                                    };
                                })({ item: r, allArtistsTitle: n, withCustomTooltip: s }, a),
                                {
                                    track: l,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                _ = (0, b.Z)(null != (i = null == (t = o.link) ? void 0 : t.href) ? i : o.artist.url),
                                { sendNavigateSearchFeedback: m } = (0, N.z)(),
                                p = (0, C.S)(),
                                h = (0, d.c)((e) => {
                                    (c && l.isOpened && l.close(), _(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: r, fullscreenPlayer: n, fullscreenVideoPlayer: s } = (0, u.g)(),
                                        { modal: a } = r;
                                    return (0, T.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), a.isOpened && (r.reset(), a.close()), n.isOpened && n.close());
                                        },
                                        onAfterHandled: () => {
                                            s.modal.isOpened && s.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: h }),
                                x = (0, d.c)((e) => {
                                    (p({ to: k.AppScreen.ArtistScreen }), null == m || m(), g(e));
                                });
                            return { ...o, handleNavigate: x };
                        })({ item: t, allArtistsTitle: a, withCustomTooltip: o });
                    return m
                        ? (0, r.jsx)(v.N, {
                              ...m,
                              'aria-label': h,
                              className: i,
                              onClick: S,
                              title: p,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, r.jsx)(l.m, {
                                  enabled: y,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: f,
                                  hoverSettings: c,
                                  children: (0, r.jsx)(x.t, { variant: 'span', type: 'entity', size: s, weight: 'medium', className: n, children: _ }),
                              }),
                          })
                        : (0, r.jsx)(l.m, {
                              enabled: y,
                              offsetOptions: 4,
                              placement: 'top',
                              text: f,
                              hoverSettings: c,
                              children: (0, r.jsx)(x.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: s,
                                  weight: 'medium',
                                  className: n,
                                  title: p,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: _,
                              }),
                          });
                }),
                y = (e) => {
                    let { group: t, linkClassName: i, captionClassName: n, captionSize: s, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: c } = e;
                    return (0, r.jsxs)(r.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, r.jsx)(f, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: n,
                                captionSize: s,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, r.jsxs)(
                                    a.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, r.jsx)(f, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: n,
                                                captionSize: s,
                                                allArtistsTitle: o,
                                                withCustomTooltip: l,
                                                hoverSettings: c,
                                            }),
                                        ],
                                    },
                                    e.artist.id,
                                ),
                            ),
                        ],
                    });
                };
            var S = i(74648),
                j = i(59583);
            let E = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: s } = e;
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        ' ',
                        (0, r.jsx)(j.N, {
                            role: 'button',
                            href: '',
                            className: (0, n.$)(h().spoiler, i),
                            onClick: s,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, r.jsx)(S.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var L = i(61013),
                I = i(87819),
                O = i(40634),
                R = i(48468),
                P = i.n(R);
            let D = (0, s.PA)((e) => {
                    let { label: t, artists: i, forwardRef: n } = e;
                    return (0, r.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, I.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, r.jsx)('div', { ref: n, children: t }),
                            (0, r.jsx)(l.Z, { className: P().tooltipContent, children: i.map((e) => (0, r.jsx)(O.V, { artist: e, className: P().artistItem }, e.id)) }),
                        ],
                    });
                }),
                w = (0, a.forwardRef)((e, t) => (0, r.jsx)(D, { forwardRef: t, ...e }));
            var M = i(42551),
                B = i(70396),
                U = i.n(B);
            let W = (0, s.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: s } = (0, A.A)();
                    return (0, r.jsx)(M.W1, {
                        isMobile: !0,
                        className: (0, n.$)(U().root, U().important),
                        label: t,
                        ariaLabel: s({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, r.jsx)(O.V, { artist: e }, e.id)),
                    });
                }),
                F = (0, s.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: n } = e,
                        [s, l] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        _ = (0, d.c)(() => {
                            let e = n.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        m = (0, o.L)(() =>
                            (0, L.A)(() => {
                                _();
                            }, 100),
                        );
                    if (
                        ((0, a.useEffect)(
                            () => (
                                window.addEventListener('resize', m),
                                _(),
                                () => {
                                    window.removeEventListener('resize', m);
                                }
                            ),
                            [m, _],
                        ),
                        (0, a.useEffect)(() => {
                            _();
                        }, [t, _]),
                        0 !== t.length)
                    )
                        return (s || c) && (!c || 1 !== t.length) ? (c ? (0, r.jsx)(W, { artists: t, label: i }) : (0, r.jsx)(w, { artists: t, label: i })) : i;
                }),
                z = (0, s.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: s,
                            linkClassName: _,
                            captionClassName: p,
                            captionSize: g,
                            variant: x = 'breakAll',
                            spoilerComponent: v,
                            ...A
                        } = e,
                        k = ((e) => {
                            var t, i, r;
                            let { separator: n, visibleArtistsCount: s, withLink: o, withComposer: l, artistIdWithoutLink: c, withContextMenu: _ } = e,
                                p = null != (t = e.artists) ? t : [],
                                h = null == (i = e.withAllArtistsTitle) || i,
                                g = null == (r = e.withCustomTooltip) || r,
                                x = (0, a.useRef)(null),
                                [v, A] = (0, a.useState)(!1),
                                {
                                    settings: { isMobile: k },
                                } = (0, u.g)(),
                                C = ((!k || 1 === p.length) && _) || !_,
                                b = ((e, t) => {
                                    var i, r, n;
                                    let s = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        a = null == (r = null == t ? void 0 : t.withLink) || r,
                                        o = null != (n = null == t ? void 0 : t.separator) ? n : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(o),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: r } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => r || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: s, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: r, separator: n, isFirst: s } = t;
                                                return {
                                                    primary: m(e, { withLink: r, separator: s ? void 0 : n }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = n ? e.separator : '';
                                                        return m(e, { withLink: r, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: a && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: d,
                                    };
                                })(p, { separator: n, visibleArtistsCount: v ? void 0 : s, withComposer: l, withLink: !!C && o, artistIdWithoutLink: c }),
                                N = h ? b.allArtistsTitle : '',
                                T = (0, d.c)((e) => {
                                    (A(!0), e.preventDefault());
                                });
                            return {
                                artists: p,
                                groups: b.groups,
                                hiddenArtistsCount: b.hiddenArtistsCount,
                                allArtistsTitle: N,
                                withCustomTooltip: g,
                                withContextMenu: _,
                                labelRef: x,
                                handleOnSpoilerClick: T,
                                isTooltipEnabled: !!N && g && !_ && !k,
                                title: !N || g || _ ? void 0 : N,
                            };
                        })(A),
                        C = (0, o.L)(() =>
                            k.hiddenArtistsCount <= 0
                                ? null
                                : (0, a.isValidElement)(v)
                                  ? v
                                  : (0, r.jsx)(E, { spoilerClassName: s, spoilerArtistsCount: k.hiddenArtistsCount, handleOnSpoilerClick: k.handleOnSpoilerClick }),
                        ),
                        b = (0, r.jsx)(l.m, {
                            referenceRef: k.labelRef,
                            enabled: k.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: k.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, r.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, n.$)(h().root, h()['root_variant_'.concat(x)], { [h().root_clamp]: i && i > 0, [h().ellipsis]: !i }, t),
                                title: k.title,
                                children: [
                                    k.groups.map((e) =>
                                        (0, r.jsx)(
                                            y,
                                            {
                                                group: e,
                                                linkClassName: _,
                                                captionClassName: p,
                                                captionSize: g,
                                                allArtistsTitle: k.allArtistsTitle,
                                                withCustomTooltip: k.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    C,
                                ],
                            }),
                        });
                    return k.withContextMenu ? (0, r.jsx)(F, { labelRef: k.labelRef, artists: k.artists, label: b }) : b;
                });
        },
        14847: (e, t, i) => {
            'use strict';
            i.d(t, { SomethingWentWrong: () => L });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(74648);
            i(30282);
            var l = i(80822),
                c = i(78126),
                d = i(17533),
                u = i(37848),
                _ = i(31006),
                m = i(19696),
                p = i(97674),
                h = i(24767),
                g = i(44230),
                x = i(4370),
                v = i(72288),
                A = i(97956),
                k = i(16689),
                C = i(74402),
                b = i(78940);
            let N = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var T = i(96856),
                f = i.n(T);
            let y = (0, s.PA)((e) => {
                let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                    { slam: a } = (0, v.g)(),
                    { contentRef: l } = (0, g.g)(),
                    c = (0, b.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, r.jsxs)('div', {
                    className: (0, n.$)(f().root, t),
                    children: [
                        i &&
                            (0, r.jsx)(k.L, {
                                withBackwardFallback: '/',
                                className: (0, n.$)(f().navigation, { [f().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: s,
                            }),
                        (0, r.jsxs)('div', {
                            className: (0, n.$)(f().content, { [f().content_shrink]: !i }),
                            children: [
                                (0, r.jsx)(C._, { className: f().image, src: N.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, r.jsxs)('div', {
                                    className: f().message,
                                    children: [
                                        (0, r.jsx)(p.t, {
                                            className: f().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, r.jsx)(h.t, {
                                            className: f().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, r.jsx)(_.t, {
                                        className: f().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, r.jsx)(h.t, {
                                            className: f().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, r.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var S = i(9184),
                j = i.n(S);
            let E = (0, s.PA)((e) => {
                    let { className: t, withBackwardControl: i = !0, onBack: s } = e,
                        u = (0, a.useContext)(v.P),
                        { contentRef: C } = (0, g.g)(),
                        b = null == u ? void 0 : u.experiments.checkExperiment(A.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let N = (0, d.I)(),
                        T = (0, a.useCallback)(() => {
                            (N({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [N]);
                    return b
                        ? (0, r.jsx)(y, { className: t, withBackwardControl: i, onBack: s })
                        : (0, r.jsxs)('div', {
                              className: (0, n.$)(j().root, t),
                              children: [
                                  i &&
                                      (0, r.jsx)(k.L, {
                                          withBackwardFallback: '/',
                                          className: (0, n.$)(j().navigation, { [j().navigation_desktop]: !C }),
                                          withForwardControl: !1,
                                          onBackwardClick: s,
                                      }),
                                  (0, r.jsxs)('div', {
                                      className: (0, n.$)(j().content, { [j().content_shrink]: !i }),
                                      children: [
                                          (0, r.jsx)(m.t, { className: j().icon, variant: 'attention', size: 'xxl' }),
                                          (0, r.jsx)(p.t, {
                                              className: (0, n.$)(j().title, j().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, r.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, r.jsxs)(h.t, {
                                              className: (0, n.$)(j().text, j().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, r.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, r.jsx)(_.t, {
                                              onClick: T,
                                              className: j().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, r.jsxs)(h.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, r.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                L = (e) =>
                    (0, r.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, r.jsx)(E, { ...e }),
                    });
            L.displayName = 'SomethingWentWrong';
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => f });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                _ = i(24767),
                m = i(13946),
                p = i(55693),
                h = i(72288),
                g = i(24548),
                x = i(85587),
                v = i(90224),
                A = i(91292),
                k = i(7608),
                C = i(6667),
                b = i(85463),
                N = i(65462),
                T = i.n(N);
            let f = (0, s.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: s,
                        albumArtists: N,
                        withExplicitMark: f,
                        withSecondaryColor: y,
                        captionSize: S = 'm',
                        explicitSize: j = 'xxxs',
                        withAllArtistsTitle: E,
                        textClassName: L,
                        artistsClassName: I,
                        ignoreDislikedStyles: O,
                        withCustomTooltip: R = !0,
                        hasLineClamp: P = !0,
                        withSavingQueryParams: D,
                        beforeTitle: w,
                        withArtistLink: M,
                        variant: B,
                        withTrackLink: U,
                        afterTitle: W,
                        withContextMenuArtists: F,
                    } = e,
                    { formatMessage: z } = (0, o.A)(),
                    { sendNavigateSearchFeedback: Y } = (0, p.z)(),
                    {
                        settings: { isMobile: H },
                        slam: K,
                    } = (0, h.g)(),
                    $ = (0, C.$)({ withCustomTooltip: R }),
                    G = (0, l.useSearchParams)(),
                    q = (0, k.B)(s, {
                        isMobile: H,
                        isOfflineModeEnabled: K.isOfflineModeEnabled,
                        albumArtists: N,
                        withTrackLink: U,
                        withArtistLink: M,
                        variant: B,
                        withExplicitMark: f,
                        query: D ? Object.fromEntries(G) : void 0,
                    }),
                    {
                        displayTitle: V,
                        ariaLabel: X,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, r) => {
                        var n, s;
                        let { canEnableCustomTooltip: a, isMobile: o } = i,
                            l = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, r),
                            c = t.shouldShowRemovedTitle ? l : ''.concat(l, ' ').concat(null != (n = t.version) ? n : ''),
                            d = r({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: l,
                            ariaLabel: ''.concat(d, ' ').concat(null != (s = e.version) ? s : ''),
                            tooltipText: c,
                            isTooltipEnabled: a && !o,
                            titleAttribute: !a && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: a ? void 0 : t.version,
                        };
                    })(s, q, { canEnableCustomTooltip: $, isMobile: H }, z),
                    et = (0, b.O)({ track: s, onNavigate: Y, withSavingQueryParams: D, entityType: x.n.TRACK }),
                    ei = (0, a.useCallback)(
                        (e) =>
                            (0, r.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: g.V,
                                children: (0, r.jsx)(_.t, {
                                    className: (0, n.$)(T().text, T().title),
                                    type: 'entity',
                                    size: S,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: V,
                                }),
                            }),
                        [S, V, Z, ee],
                    ),
                    er = (0, d.L)(() =>
                        q.shouldShowRemovedTitle
                            ? (0, r.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: g.V,
                                  children: (0, r.jsx)(_.t, {
                                      className: (0, n.$)(T().text, T().title),
                                      type: 'entity',
                                      size: S,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: V,
                                  }),
                              })
                            : q.link
                              ? (0, r.jsx)(A.N, {
                                    onClick: et,
                                    className: T().albumLink,
                                    href: q.link.href,
                                    'aria-label': X,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    en = (0, a.useMemo)(() => +!!P, [P]);
                return (0, r.jsx)('div', {
                    className: (0, n.$)(
                        T().root,
                        { [T().root_disabled]: !s.isAvailableForInteraction, [T().root_disliked]: s.isDisliked && !O, [T().root_withSecondaryColor]: y },
                        t,
                    ),
                    children: (0, r.jsxs)('div', {
                        className: T().metaContainer,
                        children: [
                            (0, r.jsxs)('div', {
                                className: (0, n.$)(T().titleContainer, { [T().titleContainer_withVersion]: s.version }, i),
                                children: [
                                    (0, r.jsxs)(_.t, {
                                        className: (0, n.$)(T().text, L),
                                        type: 'entity',
                                        size: S,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            w,
                                            er,
                                            q.version &&
                                                (0, r.jsxs)(_.t, {
                                                    className: (0, n.$)(T().text, T().version),
                                                    type: 'entity',
                                                    size: S,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', q.version],
                                                }),
                                        ],
                                    }),
                                    q.explicitMark &&
                                        (0, r.jsx)(v.N, {
                                            containerClassName: T().explicitMarkContainer,
                                            getDescriptionTexts: s.getDescriptionTexts,
                                            size: j,
                                            variant: q.explicitMark,
                                            className: T().explicitMark,
                                            trackId: s.id,
                                        }),
                                    W,
                                ],
                            }),
                            q.artists.length > 0 &&
                                (0, r.jsx)(m.i, {
                                    className: (0, n.$)(T().text, { [T().artists]: P }, I, L),
                                    withAllArtistsTitle: E,
                                    linkClassName: (0, n.$)(T().text, T().link),
                                    captionClassName: (0, n.$)(T().text, T().artistCaption),
                                    artists: q.artists,
                                    withLink: q.withArtistLink,
                                    lineClamp: en,
                                    captionSize: S,
                                    withContextMenu: F,
                                }),
                        ],
                    }),
                });
            });
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18278: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var r = i(88800),
                n = i(53548),
                s = i(17392),
                a = i(24767),
                o = i(15526),
                l = i.n(o);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [o, c] = (0, n.useState)(null);
                if (
                    ((0, n.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, r.jsx)(
                            a.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': s.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(i, '-descpription-text-').concat(t),
                        ),
                    );
            };
        },
        21010: (e) => {
            e.exports = {
                root_clamp: 'SeparatedArtists_root_clamp__SyvjM',
                root_variant_breakAll: 'SeparatedArtists_root_variant_breakAll__34YbW',
                root_variant_breakWord: 'SeparatedArtists_root_variant_breakWord__1sziE',
                ellipsis: 'SeparatedArtists_ellipsis__0SUCv',
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => r });
            let r = { delay: { open: 1e3, close: 0 } };
        },
        24975: (e, t, i) => {
            'use strict';
            (i.r(t), i.d(t, { NotFound: () => O }));
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(74648);
            i(30282);
            var o = i(80822),
                l = i(78126),
                c = i(31266),
                d = i(94394),
                u = i(37848),
                _ = i(17392),
                m = i(19696),
                p = i(72113),
                h = i(97674),
                g = i(24767),
                x = i(98427),
                v = i(44230),
                A = i(4370),
                k = i(95210),
                C = i(16689),
                b = i(53548),
                N = i(72288),
                T = i(26827),
                f = i.n(T),
                y = i(7600),
                S = i(18755),
                j = i(31006),
                E = i(78940);
            let L = () => {
                    let e = (0, y.S)(),
                        t = (0, E.Z)(A.Z.main.href),
                        i = (0, S.c)(() => {
                            (e({ to: o.AppScreen.MainScreen }), t());
                        });
                    return (0, r.jsx)(j.t, {
                        onClick: i,
                        className: f().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, r.jsx)(g.t, { type: 'controls', variant: 'span', size: 'm', children: (0, r.jsx)(a.A, { id: 'navigation.page-main' }) }),
                    });
                },
                I = (0, s.PA)((e) => {
                    let { className: t, title: i, description: s, iconVariant: u = 'musicLogo', iconClassName: x, iconSize: T } = e,
                        { contentRef: y, setContentScrollRef: S } = (0, v.g)();
                    return (
                        (0, l.u)(),
                        (0, k.N)(!0),
                        !(function () {
                            let { location: e } = (0, N.g)();
                            (0, b.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, r.jsxs)(p.N, {
                            className: (0, n.$)(f().root, { [f().root_desktop]: !y }, t),
                            containerClassName: f().container,
                            ref: S,
                            'data-test-id': _.e8.notFound.NOT_FOUND,
                            children: [
                                (0, r.jsx)(C.L, { withBackwardFallback: '/', className: f().navigation, withForwardControl: !1 }),
                                (0, r.jsx)(c.F, {
                                    blockId: o.EntityTypes.Error,
                                    blockType: o.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, r.jsxs)('div', {
                                        className: f().content,
                                        children: [
                                            (0, r.jsx)(m.t, { className: (0, n.$)(f().icon, x), variant: u, size: T }),
                                            (0, r.jsx)(h.t, {
                                                className: (0, n.$)(f().title, f().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': _.e8.notFound.NOT_FOUND_TITLE,
                                                children: i || (0, r.jsx)(a.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, r.jsx)(g.t, {
                                                className: (0, n.$)(f().text, f().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: s || (0, r.jsx)(a.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, r.jsx)(d.B, {
                                                objectType: o.DomainObjectType.Link,
                                                objectId: A.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, r.jsx)(L, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                O = (e) =>
                    (0, r.jsx)(u.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: o.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: x.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: o.PageStyles.Fullscreen,
                        pagePlacement: o.PagePlacements.Fullscreen,
                        mainObjectType: o.DomainObjectType.NonApplicable,
                        mainObjectId: o.DomainObjectType.NonApplicable,
                        children: (0, r.jsx)(I, { ...e }),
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
        26827: (e) => {
            e.exports = {
                root: 'NotFound_root__47ZX6',
                root_desktop: 'NotFound_root_desktop___QqSb',
                container: 'NotFound_container__h1XeE',
                navigation: 'NotFound_navigation__q8rIW',
                content: 'NotFound_content__3kry_',
                icon: 'NotFound_icon___Wa9y',
                title: 'NotFound_title__akG_o',
                important: 'NotFound_important__z1LWl',
                text: 'NotFound_text__oxDZv',
                button: 'NotFound_button__jF4uH',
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
        30907: (e) => {
            e.exports = { root: 'DragAndDropIcon_root__OstQU', root_active: 'DragAndDropIcon_root_active__xOTKt' };
        },
        31510: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => r });
            let r = (e) => ({ uri: e.uri, color: e.color });
        },
        34088: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)),
                Promise.resolve().then(i.bind(i, 20551)),
                Promise.resolve().then(i.bind(i, 8679)),
                Promise.resolve().then(i.bind(i, 24975)));
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => n });
            var r = i(67174);
            let n = (e) => (0, r.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => s });
            var r = i(53548);
            i(30282);
            var n = i(58390);
            let s = (e) => {
                let t = (0, n.usePathname)(),
                    [i, s] = (0, r.useState)(!1);
                ((0, r.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, r.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, i, t]));
            };
        },
        38514: (e, t, i) => {
            'use strict';
            i.d(t, { L: () => n });
            var r = i(67174);
            let n = (e) => (0, r.u)('/album/:albumId', { params: { albumId: e } });
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => A });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(80822),
                l = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                _ = i(42551),
                m = i(15757),
                p = i(24767),
                h = i(78940),
                g = i(72288),
                x = i(80932),
                v = i.n(x);
            let A = (0, s.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: s } = (0, g.g)(),
                    x = (0, h.Z)(t.url),
                    k = (0, l.S)(),
                    C = (0, a.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, r.jsx)(A, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    b = (0, d.c)((e) => {
                        (s.isOpened && s.close(), k({ to: o.AppScreen.ArtistScreen }), x(e));
                    });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsxs)(_.Dr, {
                            className: (0, n.$)(v().root, i),
                            onClick: b,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, r.jsx)(m.t, {
                                    radius: 'round',
                                    className: v().cover,
                                    children: (0, r.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: v().image }),
                                }),
                                (0, r.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        C,
                    ],
                });
            });
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var r = i(88800),
                n = i(84961),
                s = i(17392),
                a = i(19696),
                o = i(42551),
                l = i(108),
                c = i(72288);
            let d = (0, n.PA)((e) => {
                let { isLiked: t, onClick: i, className: n, iconClassName: d, albumType: u, disabled: _ } = e,
                    { user: m } = (0, c.g)(),
                    p = t ? 'liked' : 'like',
                    h = (0, l.$)(t, u);
                return (0, r.jsx)(o.Dr, {
                    className: n,
                    onClick: i,
                    icon: (0, r.jsx)(a.t, { className: d, variant: p, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: _ || !m.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: h,
                });
            });
        },
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => r });
            let r = (e) => e.map((e) => e.name).join(', ');
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        51072: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => s });
            var r = i(4182),
                n = i(3150);
            let s = (e, t, i) => {
                switch (e) {
                    case n.j.YANDEX:
                        if (t === r.r.RU || t === r.r.KZ || t === r.r.KG) return 'https://ya.ru';
                        return;
                    case n.j.YANDEX_PROJECTS:
                        if (t === r.r.KG) return 'https://yandex.ru/all';
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case n.j.PAYWALL_YANDEX_PROJECTS:
                        return 'https://yandex.'.concat(t, '/all?lang=').concat(i);
                    case n.j.COPYRIGHT_HOLDER:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/performers-and-copyright-holders/copyright.html?lang=ru';
                        return 'https://yandex.'.concat(t, '/support/music/performers-and-copyright-holders/copyright.html?lang=').concat(i);
                    case n.j.AGREEMENT:
                        return 'https://yandex.ru/legal/music_termsofuse?lang='.concat(i);
                    case n.j.RECOMMENDATION_RULES:
                        return 'https://music.yandex.ru/legal/recommendations/ru/#music';
                    case n.j.HELP:
                        if (t === r.r.KG) return 'https://yandex.ru/support/music/ru/';
                        return 'https://yandex.'.concat(t, '/support/music/index.html?lang=').concat(i);
                    case n.j.PRIVACY_POLICY:
                        if (t === r.r.KG) return 'https://yandex.com/legal/confidential/ky/';
                        return 'https://yandex.'.concat(t, '/legal/confidential/').concat(i);
                    case n.j.PAYWALL_SUBSCRIPTION_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_conditions/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_conditions/');
                    case n.j.PAYWALL_PRIVILEGE_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/yandex_plus_privilege_list/ru/';
                        return 'https://yandex.'.concat(t, '/legal/yandex_plus_privilege_list');
                    case n.j.PAYWALL_CASHBACK_TERMS:
                        if (t === r.r.KG) return 'https://yandex.ru/legal/plus_loyalty/ru/';
                        return 'https://yandex.'.concat(t, '/legal/plus_loyalty/');
                    case n.j.PAYWALL_PROMOTION_TERMS:
                        return 'https://yandex.'.concat(t, '/legal/plus_generalrules/');
                    case n.j.PAYWALL_SUPPORT:
                        return 'https://yandex.'.concat(t, '/support/plus');
                }
            };
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => r });
            let r = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var r = i(88800),
                n = i(53548),
                s = i(50987),
                a = i(17392),
                o = i(31006),
                l = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: n,
                            radius: d,
                            iconSize: u,
                            disabled: _,
                            onClick: m,
                            iconClassName: p,
                            className: h,
                            forwardRef: g,
                            style: x,
                            children: v,
                        } = e,
                        { formatMessage: A } = (0, s.A)(),
                        k = A({ id: 'trailer.button-aria-label' });
                    return (0, r.jsx)(o.t, {
                        className: h,
                        color: 'secondary',
                        radius: d,
                        size: n,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': k,
                        onClick: m,
                        ref: g,
                        icon: (0, r.jsx)(l.t, { variant: 'trailer', size: u, className: p }),
                        disabled: _,
                        'data-intersection-property-id': c.N,
                        style: x,
                        'data-test-id': a.S7.TRAILER_BUTTON,
                        children: v,
                    });
                },
                u = (0, n.forwardRef)((e, t) => (0, r.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => N });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(84807),
                l = i(52104),
                c = i(18755),
                d = i(70471),
                u = i(5407),
                _ = i(9618),
                m = i(4795),
                p = i(55693),
                h = i(27277),
                g = i(72288),
                x = i(8990),
                v = i(50987),
                A = i(47580),
                k = i(95993),
                C = i(27157),
                b = i.n(C);
            let N = (0, s.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: s,
                        meta: C,
                        beforeBlock: N,
                        controls: T,
                        playButtonCellRender: f,
                        withLightning: y,
                        isPlaying: S,
                        isCurrent: j,
                        togglePlay: E,
                        restartPlay: L,
                        onPlayClick: I,
                        playButtonIconSize: O,
                        skipFreemiumCloseListeningPaywall: R = !1,
                        ...P
                    } = e,
                    { shouldShowBuySubscriptionModal: D, showBuySubscriptionModal: w } = (0, _.q)(),
                    {
                        track: M,
                        fullscreenPlayer: B,
                        settings: { isMobile: U },
                        album: W,
                        albumCPA: { isPlusCPAPlayerBarEnabled: F },
                        paywall: { modal: z },
                    } = (0, g.g)(),
                    Y = (0, o.D)(),
                    H = (0, l.g)(),
                    K = (0, u.P)(),
                    $ = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: r } = (0, v.A)();
                        return ((e, t, i) => {
                            var r;
                            let { withLightning: n, isAvailable: s = e.isAvailable } = t,
                                a = (0, A.j)(null != (r = e.artists) ? r : []);
                            return s
                                ? [a, e.title, e.version, n && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(a, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i, isAvailable: t.isAvailableForInteraction }, r);
                    })({ withLightning: y, track: s }),
                    G = ((e) => {
                        let { sonataState: t } = (0, g.g)(),
                            i = t.status === h.MT.LOADING_MEDIA_SOURCE || t.status === h.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let r = t.entityMeta.entityId;
                            return i && r === e;
                        }
                        return i;
                    })(s.entityId),
                    q = F(W.id, null == (t = W.meta) ? void 0 : t.isNonMusic),
                    V = s.isAvailable && D && !q,
                    X = (0, m.N)(),
                    Z = s.isAvailable && X && !q && !R,
                    J = (0, k.w)({ track: s, callback: E, isCurrent: j }),
                    Q = (0, c.c)(() => {
                        M.open({ trackId: s.id, albumId: s.albumId });
                    }),
                    ee = (0, k.w)({ track: s, callback: Q }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ei, er] = (0, a.useState)(!1),
                    en = (0, c.c)(() => {
                        if (!K()) {
                            if (V) return void w();
                            if (Z) return void z.open();
                            (ei || S || (er(!0), null == et || et()), J(), S || H(), null == I || I(!S));
                        }
                    }),
                    es = (0, c.c)(() => {
                        if (S) return void L();
                        en();
                    }),
                    ea = (0, c.c)((e) => {
                        if (!s.isAvailable && !s.hasModalAccess) {
                            (D && s.isAvailableOnlyForPlus && w(), X && s.isAvailableOnlyForPlus && z.open());
                            return;
                        }
                        if (V) return void w();
                        let t = !U && (2 === e.detail || (1 === e.detail && s.hasTrackLink && !B.isOpened));
                        return Z && !t
                            ? void z.open()
                            : ((0, d.P)(e, b().ripple), U)
                              ? void en()
                              : 2 === e.detail
                                ? void es()
                                : void (1 === e.detail && s.hasTrackLink && !B.isOpened && (ee(), Z && z.open()));
                    }),
                    eo = null == f ? void 0 : f({ onPlayButtonClick: en, isPlaying: S, isCurrent: j, isLoading: G, playButtonIconSize: O });
                return (0, r.jsxs)(x.C, {
                    ref: Y,
                    'aria-label': $,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': s.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: ea,
                    className: (0, n.$)(b().root, { [b().root_disabled]: !s.isAvailableForInteraction, [b().root_current]: j && U }, i),
                    ...P,
                    children: [N, eo, C, T],
                });
            });
        },
        57448: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => s });
            var r = i(4086),
                n = i(41928);
            let s = () => {
                let e = (0, n.N)(),
                    t = e.get(r.$I),
                    i = e.get(r.EN),
                    s = e.get(r.N1),
                    a = e.get(r._1),
                    o = e.get(r.V3),
                    l = e.get(r.Lb),
                    c = e.get(r.wK),
                    d = e.get(r.tz),
                    u = e.get(r.$8),
                    _ = e.get(r.Oo),
                    m = e.get(r.X4),
                    p = e.get(r.O9),
                    h = e.get(r.E),
                    g = e.get(r.wH),
                    x = e.get(r.ok),
                    v = e.get(r.X8),
                    A = e.get(r.yq),
                    k = e.get(r.NN),
                    C = e.get(r.qN),
                    b = e.get(r.ro),
                    N = e.get(r.nM),
                    T = e.get(r.Ut),
                    f = e.get(r.K1),
                    y = e.get(r.eu),
                    S = e.get(r.SD),
                    j = e.get(r.aE),
                    E = e.get(r.ki),
                    L = e.get(r.c9),
                    I = e.get(r.en),
                    O = e.get(r.jQ),
                    R = e.get(r.cZ),
                    P = e.get(r.Zl),
                    D = e.get(r.CN),
                    w = e.get(r.P1),
                    M = e.get(r.zj),
                    B = e.get(r.re),
                    U = e.get(r.JM),
                    W = e.get(r.Lk),
                    F = e.get(r.$$),
                    z = e.get(r.sv),
                    Y = e.get(r.gd),
                    H = e.get(r.Ez),
                    K = e.get(r.u2),
                    $ = e.get(r.TD),
                    G = e.get(r.dh),
                    q = e.get(r.LC),
                    V = e.get(r.PL),
                    X = e.get(r.DT);
                return {
                    accountResource: t,
                    afterTrackResource: i,
                    disclaimersResource: s,
                    usersResource: a,
                    landingResource: o,
                    landing3Resource: l,
                    landingBlocksResource: c,
                    albumResource: d,
                    libraryResource: u,
                    tracksResource: _,
                    topResource: m,
                    artistsResource: p,
                    slidesResource: h,
                    redAlertResource: g,
                    rotorResource: x,
                    waveResource: v,
                    searchResource: A,
                    searchPlaylistResource: k,
                    playlistResource: C,
                    playlistsResource: b,
                    pinResource: N,
                    metatagsResource: T,
                    tagResource: f,
                    feedResource: y,
                    wizard3Resource: S,
                    pinsResource: j,
                    musicHistoryResource: E,
                    dynamicPagesResource: L,
                    chartResource: I,
                    clipsResource: O,
                    lyricViewsResource: R,
                    nonMusicResource: P,
                    donationResource: D,
                    loaderResource: w,
                    lumenResource: M,
                    prefixlessResource: B,
                    streamsResource: U,
                    filtersResource: W,
                    ugcResource: F,
                    collectionResource: z,
                    adsResource: Y,
                    personalResource: H,
                    familyResource: K,
                    childrenLandingResource: $,
                    promoResource: G,
                    telemetryResource: q,
                    labelsResource: V,
                    concertsResource: X,
                    wordsResource: e.get(r.dA),
                    wheelResource: e.get(r.$Y),
                };
            };
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => p });
            var r = i(53548),
                n = i(80822),
                s = i(78299),
                a = i(97342),
                o = i(98708),
                l = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let _ = {
                    [u.b.HOME]: n.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: n.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: n.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: n.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: n.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: n.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: n.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: n.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: n.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: n.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: n.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: n.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: n.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: n.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: n.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: n.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: n.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: n.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: n.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: n.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: n.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: n.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                m = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                p = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, l.g)(),
                        { screen: d, block: u, object: p, tab: h } = (0, c.j)(),
                        g = null == d ? void 0 : d.pageIdForFrom,
                        x = null == d ? void 0 : d.pageId,
                        { tabId: v, tabPos: A, isTabSelectedByDefault: k } = null != h ? h : {},
                        { blockId: C, blockType: b, blockPosX: N, blockPosY: T, objectsCount: f } = null != u ? u : {},
                        { objectType: y, objectId: S, objectPosX: j, objectPosY: E } = null != p ? p : {},
                        L = null == d ? void 0 : d.skeletonId;
                    return (0, r.useCallback)(
                        (e, r) => {
                            if (t && void 0 !== i && g)
                                if (m.some((e) => e === g)) {
                                    if (void 0 === b || void 0 === C || void 0 === y || void 0 === S) return;
                                    let e = _[g];
                                    if (!e) return;
                                    let r = {
                                        hash: i,
                                        pageId: e,
                                        tabId: v,
                                        tabPos: A,
                                        entityType: b,
                                        entityId: C,
                                        entityPosX: N,
                                        entityPosY: T,
                                        isTabSelectedByDefault: k,
                                        objectsCount: f,
                                        objectType: y,
                                        objectId: S,
                                        objectPosX: j,
                                        objectPosY: E,
                                        from: e,
                                        to: n.AppScreen.TrailerScreen,
                                    };
                                    if ((L && (r.skeletonId = L), Object.values(r).some((e) => void 0 === e))) return;
                                    (0, s.QS)(t, r);
                                } else {
                                    if (!x) return;
                                    let s = { hash: i, pageId: x, mainObjectType: e, mainObjectId: r, from: x, to: n.AppScreen.TrailerScreen };
                                    if (Object.values(s).some((e) => void 0 === e)) return;
                                    (0, a.Mu)(t, s);
                                }
                        },
                        [C, N, T, b, i, k, t, S, j, E, y, f, g, x, L, v, A],
                    );
                });
        },
        60266: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var r = i(88800);
            i(30282);
            var n = i(11006),
                s = i.n(n);
            let a = (e) => {
                let { children: t } = e;
                return (0, r.jsx)('footer', { className: s().empty });
            };
        },
        62293: (e, t, i) => {
            'use strict';
            i.d(t, { v: () => n });
            var r = i(97956);
            let n = (e) => {
                let { checkExperiment: t, getDisclaimerContent: i, getExplicitContent: n, userRegion: s } = e;
                return 'ru' === s && t(r.z.WebNextFooterDisclaimer, 'on') ? i() : n();
            };
        },
        65523: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => o });
            var r = i(4086),
                n = i(41928),
                s = i(44084);
            let a = new WeakMap(),
                o = () =>
                    ((e) => {
                        if (e instanceof s.r) return e;
                        let t = a.get(e);
                        if (t) return t;
                        let i = {
                            log: (t, i) => e.info(t, i),
                            trace: (t, i) => e.trace(t, i),
                            debug: (t, i) => e.debug(t, i),
                            info: (t, i) => e.info(t, i),
                            warn: (t, i) => e.warn(t, i),
                            error: (t, i) => e.error(t, i),
                            fatal: (t, i) => e.fatal(t, i),
                            child: (t) => e.child(t),
                        };
                        return (a.set(e, i), i);
                    })((0, n.N)().get(r.Zf));
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var r = i(88800),
                n = i(61013),
                s = i(84961),
                a = i(53548),
                o = i(5332),
                l = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: r } = e,
                        n = 0.6 * t.clientHeight;
                    return i + (r ? 60 : 76) >= t.offsetTop + n;
                },
                u = (0, s.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: s = '', headerElement: u, headerThreshold: _, shouldHideHeader: m } = e,
                        [p, h] = (0, a.useState)(s),
                        [g, x] = (0, a.useState)(null),
                        [v, A] = (0, a.useState)(null),
                        [k, C] = (0, a.useState)(null),
                        [b, N] = (0, a.useState)(!1),
                        [T, f] = (0, a.useState)(!1),
                        [y, S] = (0, a.useState)(!1),
                        [j, E] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: L },
                        } = (0, l.g)();
                    (0, a.useLayoutEffect)(() => {
                        h(s);
                    }, [s]);
                    let I = (0, a.useCallback)(() => {
                        let e = null != _ ? _ : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let r = (e) => {
                            (S(e > t),
                                m && E(e > 30),
                                (null == g ? void 0 : g.current) && N(d({ element: null == g ? void 0 : g.current, scrollTop: e, isMobile: L })),
                                (null == v ? void 0 : v.current) && f(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: L })));
                        };
                        L ? r(window.scrollY) : i && r(i.scrollTop);
                    }, [_, u, L, m, g, v, i]);
                    (0, a.useEffect)(() => {
                        L ? 0 === window.scrollY && S(!1) : (i && 0 !== i.scrollTop) || S(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, L]);
                    let O = (0, a.useMemo)(() => (L ? { onScroll: (0, n.A)(I, 200) } : { onScroll: (0, n.A)(I, 200), elementRef: i }), [I, i, L]);
                    (0, o.L)(O);
                    let R = (0, a.useMemo)(
                        () => ({
                            title: p,
                            setTitle: h,
                            titleElement: g,
                            scrollElement: L ? null : i,
                            setTitleElement: x,
                            childElement: v,
                            setChildElement: A,
                            child: k,
                            setChild: C,
                            isScrolledChild: T,
                            isScrolledTitle: b,
                            isScrolling: y,
                            isHeaderHidden: j,
                        }),
                        [p, b, g, i, y, L, k, v, T, j],
                    );
                    return (0, r.jsx)(c.B.Provider, { value: R, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => P });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(80822),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                _ = i(24792),
                m = i(24767),
                p = i(42174),
                h = i(31006);
            let g = (e) => {
                let { className: t, variant: i = 'text', onClick: n, iconClassName: s, iconSize: l, size: d = 's', ariaLabel: _ } = e,
                    { formatMessage: m } = (0, o.A)(),
                    p = null != _ ? _ : m({ id: 'play-queue.delete-from-queue' }),
                    g = (0, a.useCallback)(
                        (e) => {
                            (null == n || n(), e.stopPropagation());
                        },
                        [n],
                    );
                return (0, r.jsx)(h.t, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: d,
                    radius: 'round',
                    'aria-label': p,
                    onClick: g,
                    icon: (0, r.jsx)(u.t, { size: l, className: s, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var x = i(5407),
                v = i(57934),
                A = i(55693),
                k = i(72288),
                C = i(49738),
                b = i(56446),
                N = i(64546),
                T = i(29831),
                f = i(30123),
                y = i(54965),
                S = i(11534),
                j = i(82092),
                E = i.n(j),
                L = i(79262),
                I = i(41867),
                O = i.n(I);
            let R = (0, s.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, o.A)();
                    return t.isDownloaded
                        ? (0, r.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, r.jsx)(L.A, { value: t.downloadingProgress, size: 16, className: O().downloadingProgress, progressBarClassName: O().progress })
                          : null;
                }),
                P = (0, s.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: s,
                            withLightning: h,
                            ignoreDislikedStyles: j,
                            onLikeClick: L,
                            onContextMenuLike: I,
                            onContextMenuDislike: O,
                            utmLink: P,
                            withSecondaryColor: D,
                            handleRemove: w,
                            withTrailer: M = !0,
                            likeIconSize: B = 'xxs',
                            removeButtonAriaLabel: U,
                            hideControls: W,
                        } = e,
                        { user: F, trailer: z } = (0, k.g)(),
                        { formatMessage: Y } = (0, o.A)(),
                        { sendLikeSearchFeedback: H } = (0, A.z)(),
                        [K, $] = (0, a.useState)(!1),
                        [G, q] = (0, a.useState)(!1),
                        V = (0, x.P)(),
                        X = (0, p.K)(s),
                        {
                            duration: Z,
                            lightning: J,
                            ugc: Q,
                        } = ((e, t, i) => {
                            var r;
                            let { withLightning: n, isUGC: s } = t,
                                a = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / f.k7);
                                              return (0, y.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== a ? { text: a, ariaLabel: (0, T.j)(Math.round((null != (r = e.durationMs) ? r : 0) / 1e3), i) } : null,
                                lightning: n ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: s ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(s, { withLightning: h, isUGC: s.isUGC }, Y),
                        ee = (0, v.F)(),
                        et = F.hasPlus,
                        ei = !s.isRemoved && s.isAvailableForInteraction && !W,
                        er = (0, d.c)(async () => {
                            (K || s.isLiked || ($(!0), null == H || H()), await X(), null == L || L(s.isLiked));
                        }),
                        en = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        es = (0, d.c)((e) => {
                            if ((e.stopPropagation(), V())) return void e.preventDefault();
                            (z.openTrackTrailer(s.id), ee(l.DomainObjectType.Track, s.id));
                        }),
                        ea = (0, a.useMemo)(() => {
                            if (ei)
                                return (0, r.jsx)('div', {
                                    onClick: en,
                                    children: (0, r.jsx)(S._, {
                                        track: s,
                                        open: G,
                                        onOpenChange: q,
                                        placement: 'bottom',
                                        icon: (0, r.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: P,
                                        className: (0, n.$)(E().contextMenu, { [E().contextMenu_visible]: G }),
                                        handleRemove: w,
                                        withTrailer: M,
                                        onLikeAccepted: I,
                                        onDislikeAccepted: O,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [en, w, G, ei, M, s, P, I, O]);
                    return (0, r.jsxs)('div', {
                        className: (0, n.$)(E().root, E().controls, i, {
                            [E().controls_dislikedControls]: s.isDisliked,
                            [E().controls_dislikedColors]: s.isDisliked && !j,
                            [E().controls_disabled]: !s.isAvailableForInteraction,
                            [E().root_withSecondaryColor]: D,
                        }),
                        children: [
                            J && (0, r.jsx)(u.t, { 'aria-label': J.label, size: 'xxs', className: E().lightning, variant: 'lightning' }),
                            Q &&
                                (0, r.jsxs)(_.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, r.jsx)(u.t, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: E().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, r.jsx)(_.Z, { children: Q.label }),
                                    ],
                                }),
                            et && (0, r.jsx)('div', { className: (0, n.$)(E().item, E().downloadIcon), children: (0, r.jsx)(R, { track: s }) }),
                            w && !W && (0, r.jsx)(g, { size: 'xs', iconSize: 'xxs', className: (0, n.$)(E().item, E().removeButton), onClick: w, ariaLabel: U }),
                            ei &&
                                (0, r.jsx)(N.WithOffline, {
                                    fallback: (0, r.jsx)(C.c, {
                                        size: 'xs',
                                        iconSize: B,
                                        className: (0, n.$)(E().item, E().likeIcon),
                                        isLiked: s.isLiked,
                                        onClick: er,
                                        disabled: !F.isAuthorized,
                                    }),
                                }),
                            (null == (t = s.trailer) ? void 0 : t.isAvailable) &&
                                s.isAvailableForInteraction &&
                                (0, r.jsx)(N.WithOffline, {
                                    fallback: (0, r.jsx)(b.k, {
                                        className: (0, n.$)(E().item, E().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: es,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, r.jsxs)('div', {
                                className: (0, n.$)(E().item, E().contextMenuWrapper),
                                children: [
                                    null !== Z &&
                                        (0, r.jsx)(m.t, {
                                            variant: 'span',
                                            className: (0, n.$)(E().duration, { [E().duration_hidden]: G && ei }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Z.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, r.jsx)('span', { 'aria-hidden': 'true', children: Z.text }),
                                        }),
                                    ea,
                                ],
                            }),
                        ],
                    });
                });
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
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
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => s });
            var r = i(53548),
                n = i(52150);
            function s() {
                return (0, r.useContext)(n.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => h });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(53548),
                o = i(50987),
                l = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                _ = i(94398),
                m = i(17332),
                p = i.n(m);
            let h = (0, s.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: s, containerClassName: m, variant: h,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: g = 'xxxs',
                    ...x
                } = e,
                    { formatMessage: v } = (0, o.A)(),
                    {
                        settings: { isMobile: A },
                    } = (0, u.g)(),
                    [k, C] = (0, a.useState)(null);
                (0, a.useEffect)(() => {
                    i && i().then(C);
                }, [i, s]);
                let {
                    iconVariant: b,
                    descriptionText: N,
                    isTooltipEnabled: T,
                    ariaLabel: f,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: r, isMobile: n } = e,
                        s = (null == r ? void 0 : r.join('\n')) || '';
                    return {
                        iconVariant: ((e) => {
                            switch (e) {
                                case d.JU.E:
                                    return 'explicit';
                                case d.JU.AGE_12:
                                case d.JU.AGE_16:
                                case d.JU.AGE_18:
                                    return 'adult';
                                case d.JU.EXCLAMATION:
                            }
                            return 'exclamation';
                        })(i),
                        descriptionText: s,
                        isTooltipEnabled: !!(null == r ? void 0 : r.length) && !n,
                        ariaLabel: s.length > 0 ? s : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: k, isMobile: A }, v);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = h === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${g})`, height: `var(--ym-icon-size-${g})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, r.jsx)(_.k, {
                    description: N,
                    placement: 'bottom-start',
                    enabled: T,
                    children: (0, r.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, r.jsxs)('svg', {
                                      className: (0, n.$)(p().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': f,
                                      style: iconStyle,
                                      ...x,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, r.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, r.jsx)('text', {
                                              x: '8',
                                              y: '9',
                                              fill: 'currentColor',
                                              fontSize: '7',
                                              fontWeight: '700',
                                              textAnchor: 'middle',
                                              dominantBaseline: 'middle',
                                              children: 'S',
                                          }),
                                      ],
                                  })
                                : (0, r.jsx)(c.t, {
                                      className: (0, n.$)(p().explicitMark, t),
                                      'aria-label': f,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : b,
                                      size: resolvedIcon ? resolvedIcon.size : g,
                                      style: iconStyle,
                                      ...x,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => h });
            var r = i(88800),
                n = i(50987),
                s = i(18755),
                a = i(87762),
                o = i(29595),
                l = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                _ = i(53548),
                m = i(19388),
                p = i(96295);
            let h = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: h },
                    } = (0, c.g)(),
                    { formatMessage: g } = (0, n.A)(),
                    { notify: x } = (0, l.l)(),
                    v = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, a] = (0, _.useState)(!1),
                            { formatMessage: h } = (0, n.A)();
                        return (0, s.c)(async (n) => {
                            let { album: s, withLink: l = !0, withNotification: c = !0 } = n;
                            if (i) return;
                            let _ = { ...(0, u.HO)(s), url: s.url, isLiked: !s.isLiked };
                            a(!0);
                            let g = await s.toggleLike();
                            if ((a(!1), !c)) return;
                            let x = t.isOpened;
                            g === m.f.OK
                                ? e((0, r.jsx)(p.T, { withLink: l, album: _ }), { containerId: x ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, r.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: x ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: A } = (0, a.T)();
                return (0, s.c)(async () => {
                    if (e)
                        return h({ pageAlbumId: A, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? v({ album: e })
                              : void x((0, r.jsx)(d.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => h });
            var r = i(88800),
                n = i(98644),
                s = i(65724),
                a = i(53548),
                o = i(50987),
                l = i(1952),
                c = i(13797),
                d = i.n(c);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: n } = (0, o.A)(),
                    c = (0, a.useMemo)(() => n({ id: 'loading-messages.entity-is-loading' }, { entityName: n({ id: 'entity-names.track' }) }), [n]);
                return (0, r.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, s.$)(d().root, i),
                    children: [
                        (0, r.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, r.jsx)('div', { className: d().coverContainer, children: (0, r.jsx)(l.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, r.jsx)('div', { className: d().textContainer, children: (0, r.jsx)(l.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, r.jsx)(l.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var _ = i(26835),
                m = i.n(_);
            let p = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: n } = (0, o.A)(),
                        c = (0, a.useMemo)(() => n({ id: 'loading-messages.entity-is-loading' }, { entityName: n({ id: 'entity-names.track' }) }), [n]);
                    return (0, r.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, s.$)(m().root, i),
                        children: [
                            (0, r.jsxs)('div', {
                                className: m().infoContainer,
                                children: [
                                    (0, r.jsx)(l.W, { isActive: t, className: m().cover, radius: 's' }),
                                    (0, r.jsx)('div', { className: m().textContainer, children: (0, r.jsx)(l.W, { isActive: t, className: m().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, r.jsx)(l.W, { isActive: t, className: m().action, radius: 'l' }),
                        ],
                    });
                },
                h = (e) => {
                    let { isActive: t, variant: i, className: s } = e;
                    switch (i) {
                        case n.X.PLAYLIST:
                            return (0, r.jsx)(p, { isActive: t, className: s });
                        case n.X.ALBUM:
                            return (0, r.jsx)(u, { isActive: t, className: s });
                    }
                };
        },
        94144: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => n, P: () => s });
            var r = i(53548);
            let n = (0, r.createContext)(null),
                s = () => (0, r.useContext)(n);
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var r = i(88800),
                n = i(17392),
                s = i(24792),
                a = i(24767),
                o = i(37438),
                l = i.n(o);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: o, placement: d = 'top', children: u } = e;
                    return (0, r.jsxs)(s.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, r.jsx)(s.Z, {
                                className: l().root,
                                'data-test-id': n.S7.TOOLTIP_WITH_TITLE,
                                children: (0, r.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, r.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, r.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => l });
            var r = i(53548),
                n = i(18755),
                s = i(58217),
                a = i(72288),
                o = i(85587);
            let l = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: l, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: _ },
                    } = (0, a.g)(),
                    m = (0, s.l)({ entity: c && !c.isOpened ? null : t, entityType: o.n.TRACK, callback: i, onReject: l, preventDefaultWhenSafe: !1 }),
                    p = (0, n.c)(() => (null == c ? void 0 : c.onClose())),
                    h = _.isOpened && u.type === o.Z.REJECT && u.entityType === o.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, r.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && h && p();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, h, p]),
                    (0, r.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && m();
                    }, [m, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, n.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), _.open());
                            return;
                        }
                        m(e);
                    })
                );
            };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => o });
            var r = i(88800),
                n = i(84961),
                s = i(42729),
                a = i(5048);
            let o = (0, n.PA)((e) => {
                let { album: t, closeToast: i, withLink: n } = e,
                    o = (0, a.b)(t.type);
                return (0, r.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: n,
                });
            });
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
        98904: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => f });
            var r = i(88800),
                n = i(65724),
                s = i(84961),
                a = i(50987),
                o = i(30282),
                l = i(94144),
                c = i(51072),
                d = i(3150);
            let u = (e) => {
                let { formatMessage: t, language: i, tld: r, year: n } = e;
                return {
                    year: n,
                    yandexMusic: { id: d.j.YANDEX, title: t({ id: 'footer.yandex-music' }), url: (0, c.D)(d.j.YANDEX, r, i) },
                    yandexProjects: { id: d.j.YANDEX_PROJECTS, title: t({ id: 'footer.yandex-project' }), url: (0, c.D)(d.j.YANDEX_PROJECTS, r, i) },
                };
            };
            var _ = i(62293),
                m = i(99839);
            let p = (e) => e(new Date(), (0, m.m)());
            var h = i(51611),
                g = i(72288),
                x = i(11006),
                v = i.n(x),
                A = i(17392),
                k = i(24767),
                C = i(91292);
            let b = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('div', {
                        className: (0, n.$)(v().copyrights, t),
                        'data-test-id': A.S7.FOOTER_COPYRIGHTS,
                        children: [
                            (0, r.jsxs)(k.t, {
                                variant: 'span',
                                type: 'text',
                                size: 's',
                                weight: 'medium',
                                className: v().text,
                                children: [
                                    '\xa9 ',
                                    i.year,
                                    ' \xa0',
                                    (0, r.jsx)(C.N, {
                                        target: '_blank',
                                        href: i.yandexMusic.url,
                                        className: (0, n.$)(v().copyrightLink, v().yandexMusicLink),
                                        'data-test-id': A.S7.FOOTER_YANDEX_MUSIC_LINK,
                                        children: i.yandexMusic.title,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(k.t, { variant: 'span', type: 'text', size: 's', weight: 'medium', children: ' • ' }),
                            (0, r.jsx)(C.N, {
                                target: '_blank',
                                href: i.yandexProjects.url,
                                className: v().copyrightLink,
                                'data-test-id': A.S7.FOOTER_YANDEX_PROJECT_LINK,
                                children: i.yandexProjects.title,
                            }),
                        ],
                    });
                },
                N = (e) => {
                    let { disclaimer: t, links: i } = e;
                    return (0, r.jsxs)('div', {
                        className: v().links,
                        children: [
                            (0, r.jsx)('ol', {
                                className: v().list,
                                'data-test-id': A.S7.FOOTER_LINKS_LIST,
                                children: i.map((e) => {
                                    let { id: t, title: i, url: n } = e;
                                    return (0, r.jsx)(
                                        'li',
                                        {
                                            className: v().item,
                                            children: (0, r.jsx)(C.N, { target: '_blank', href: n, className: v().link, 'data-test-id': A.S7.FOOTER_LINK, children: i }),
                                        },
                                        t,
                                    );
                                }),
                            }),
                            (0, r.jsx)(k.t, {
                                variant: 'span',
                                type: 'text',
                                size: 'm',
                                weight: 'medium',
                                className: v().explicitText,
                                tabIndex: 0,
                                dangerouslySetInnerHTML: { __html: t },
                                'data-test-id': A.S7.FOOTER_DISCLAIMER_TEXT,
                            }),
                        ],
                    });
                },
                T = (e) => {
                    let { className: t, data: i } = e;
                    return (0, r.jsxs)('footer', {
                        className: (0, n.$)(v().root, v().important, t),
                        'data-test-id': A.S7.FOOTER,
                        children: [(0, r.jsx)(N, { links: i.links, disclaimer: i.disclaimer }), (0, r.jsx)(b, { data: i.copyrights })],
                    });
                };
            (0, s.PA)((e) => {
                let { className: t } = e,
                    { location: i } = (0, g.g)(),
                    { formatDate: n, formatMessage: s } = (0, a.A)(),
                    { language: o } = (0, h.h)(),
                    l = u({ formatMessage: s, language: o, tld: i.tld, year: p(n) });
                return (0, r.jsx)(b, { className: t, data: l });
            });
            let f = (0, s.PA)((e) => {
                var t;
                let { className: i } = e,
                    { experiments: s, location: m, user: x } = (0, g.g)(),
                    { formatDate: A, formatMessage: k } = (0, a.A)(),
                    { isEnabled: C } = null != (t = (0, l.P)()) ? t : {},
                    { language: b } = (0, h.h)(),
                    N = ((e) => {
                        let { checkExperiment: t, formatMessage: i, isWebApplication: r, language: n, tld: s, userRegion: a, year: o } = e;
                        return {
                            links: ((e) => {
                                let { formatMessage: t, isWebApplication: i, tld: r, language: n, userRegion: s } = e,
                                    a = { id: d.j.COPYRIGHT_HOLDER, title: t({ id: 'footer.links-copyright-holders' }), url: (0, c.D)(d.j.COPYRIGHT_HOLDER, r, n) },
                                    o = { id: d.j.PRIVACY_POLICY, title: t({ id: 'footer.links-privacy-policy' }), url: (0, c.D)(d.j.PRIVACY_POLICY, r, n) },
                                    l = { id: d.j.AGREEMENT, title: t({ id: 'footer.links-terms' }), url: (0, c.D)(d.j.AGREEMENT, r, n) },
                                    u = {
                                        id: d.j.RECOMMENDATION_RULES,
                                        title: t({ id: 'footer.links-recommendation-rules' }),
                                        url: (0, c.D)(d.j.RECOMMENDATION_RULES, r, n),
                                    },
                                    _ = { id: d.j.HELP, title: t({ id: 'footer.links-help' }), url: (0, c.D)(d.j.HELP, r, n) },
                                    m = [a, l, u];
                                return (i && 'ru' === s && m.push(o), m.push(_), m);
                            })({ formatMessage: i, isWebApplication: r, language: n, tld: s, userRegion: a }),
                            disclaimer: (0, _.v)({
                                checkExperiment: t,
                                getDisclaimerContent: () => i({ id: 'footer.disclaimer-content' }),
                                getExplicitContent: () => i({ id: 'footer.explicit-content' }),
                                userRegion: a,
                            }),
                            copyrights: u({ formatMessage: i, language: n, tld: s, year: o }),
                        };
                    })({
                        checkExperiment: (e, t) => s.checkExperiment(e, t),
                        formatMessage: k,
                        isWebApplication: o.$3,
                        tld: m.tld,
                        language: b,
                        userRegion: x.account.data.userSessionRegionIso,
                        year: p(A),
                    });
                return (0, r.jsx)(T, { className: (0, n.$)({ [v().root_withOffsetForDeeplink]: C }, i), data: N });
            });
        },
        98939: (e, t, i) => {
            'use strict';
            i.d(t, { dZ: () => h, Nh: () => g, xW: () => d });
            var r = i(9519),
                n = i(98331),
                s = i(95958),
                a = i(33580),
                o = i(16992),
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
                    r = e instanceof Headers ? e.entries() : Object.entries((0, a.u4)(e) ? e : {}),
                    n = 'request' === t ? s.VT : s.J9;
                for (let [e, t] of r) {
                    let r = e.toLowerCase(),
                        s = d.includes('request.headers.'.concat(r)) || d.includes('response.headers.'.concat(r)) ? 'SECRET' : t;
                    c(i, ''.concat(n, '.').concat(r), s);
                }
                return i;
            }
            function _(e) {
                return (0, a.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function p(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class h {
                logError(e, t, i, r) {
                    var n, s, a;
                    let o = _(i.cause),
                        l = _(o.request),
                        c = _(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (n = l.method) ? n : c.method,
                            url: m(l.url) || m(l.requestUrl) || m(c.url),
                            headers: null != (s = l.headers) ? s : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (a = l.json) ? a : c.json,
                        },
                        response: void 0 === o.response ? void 0 : _(o.response),
                        error: i,
                        retryCount: r,
                    });
                }
                log(e) {
                    var t, i;
                    let { level: r, status: a, request: l, error: d } = e,
                        h = m(l.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(h),
                        x = (function (e, t, i) {
                            let { request: r, response: n, retryCount: a } = e,
                                o = {};
                            if (
                                (c(o, s.uU, r.method),
                                c(o, s.U_, t),
                                c(o, s.NU, (null == i ? void 0 : i.search) ? i.search.slice(1) : void 0),
                                c(o, 'http.request.body', r.body),
                                c(o, 'http.request.retries', a),
                                Object.assign(o, u(r.headers, 'request')),
                                n)
                            ) {
                                let e = _(n.timings);
                                (c(o, s.z9, p(n)), c(o, s.n4, _(e.phases).total), Object.assign(o, u(n.headers, 'response')));
                            }
                            return o;
                        })(e, h, g),
                        v = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        A = (0, n.n)({
                            component: 'Resource',
                            status: a,
                            method: v,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (i = null == g ? void 0 : g.pathname) ? i : 'unknown',
                        });
                    if (!d) return void this.logger[r](A, x);
                    let [k, C] = (0, o.$)(A, d),
                        b = { ...x, ...C };
                    (c(b, 'exception.data', d.data), this.logger[r](k, b));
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
                            let t = _(e),
                                i = p(t);
                            if (void 0 !== i && i >= 200 && i <= 299) {
                                let i = _(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: i.method, url: e.url, headers: i.headers, body: i.body }, response: t });
                            }
                            return e;
                        }),
                        (0, r._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99839: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => r });
            let r = () => ({ year: 'numeric' });
        },
        99890: (e, t, i) => {
            'use strict';
            i.d(t, { C8: () => s, UC: () => a, dM: () => o, uV: () => l });
            var r = i(89916),
                n = i(98939);
            let s = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                a = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof r.m5) || !(0, n.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, n.Nh)(e.cause)) return;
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
                4262, 5926, 3776, 3089, 3418, 692, 1191, 4119, 9249, 5442, 6706, 4771, 4487, 3075, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 1223,
                3881, 5086, 5200, 1424, 3317, 5847, 2591, 467, 6820, 219, 5314, 763, 2670, 7358,
            ],
            () => e((e.s = 34088)),
        ),
            (_N_E = e.O()));
    },
]);

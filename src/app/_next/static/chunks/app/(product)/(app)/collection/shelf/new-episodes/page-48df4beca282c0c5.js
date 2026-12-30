(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5646],
    {
        108: (e, t, s) => {
            'use strict';
            s.d(t, { $: () => n });
            var i = s(50987),
                r = s(64485);
            let n = (e, t) => {
                let { formatMessage: s } = (0, i.A)();
                if (e)
                    switch (t) {
                        case r._.AUDIOBOOK:
                            return s({ id: 'non-music.shelf-unsubscribe' });
                        case r._.FAIRY_TALE:
                            return s({ id: 'interface-actions.do-not-like' });
                        default:
                            return s({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case r._.AUDIOBOOK:
                        return s({ id: 'non-music.shelf-subscribe' });
                    case r._.FAIRY_TALE:
                        return s({ id: 'interface-actions.like' });
                    default:
                        return s({ id: 'interface-actions.subscribe' });
                }
            };
        },
        4364: (e, t, s) => {
            'use strict';
            s.d(t, { CollectionShelfNewEpisodesPage: () => D });
            var i = s(88800),
                r = s(84961),
                n = s(53548),
                a = s(58390),
                o = s(17392),
                l = s(18755),
                c = s(72113),
                d = s(97674),
                u = s(14847),
                p = s(69630),
                m = s(46422),
                h = s(44230),
                _ = s(37670),
                g = s(72288),
                x = s(98904),
                v = s(60266),
                b = s(93317),
                f = s(65724),
                S = s(74648),
                A = s(18593),
                k = s(31006),
                N = s(19696),
                T = s(24767),
                E = s(76843),
                j = s(4370),
                C = s(78940),
                I = s(98644),
                y = s(93015),
                L = s(81013),
                w = s.n(L);
            let O = (0, r.PA)(() => {
                let {
                        sonataState: e,
                        collection: {
                            shelf: { newEpisodes: t },
                        },
                    } = (0, g.g)(),
                    s = (0, C.Z)(j.Z.nonMusic.href),
                    r = (0, n.useMemo)(() => {
                        var s;
                        return null == (s = t.tracks)
                            ? void 0
                            : s.map((s, r) =>
                                  (0, i.jsx)(
                                      E.K,
                                      {
                                          track: s,
                                          playContextParams: {
                                              contextData: { type: A.K.Album, meta: { id: s.entityId }, from: t.typeForFrom || '' },
                                              queueParams: { index: r, entityId: s.id },
                                              loadContextMeta: !0,
                                              entitiesData: e.unloadedEntitiesDataFromModels,
                                          },
                                          withPodcastName: !0,
                                      },
                                      s.entityId,
                                  ),
                              );
                    }, [t.tracks, t.typeForFrom, e.unloadedEntitiesDataFromModels]),
                    a = (0, n.useMemo)(
                        () =>
                            t.isEmpty
                                ? (0, i.jsx)(S.A, { id: 'error-messages.empty-shelf-new-episodes-title-no-tracks' })
                                : (0, i.jsx)(S.A, { id: 'error-messages.empty-shelf-new-episodes-title' }),
                        [t.isEmpty],
                    );
                return (t.isNeededToLoad && (0, n.use)(t.getData()), t.isLoading)
                    ? (0, i.jsx)(y.D, { variant: I.X.PLAYLIST, isActive: !0 })
                    : (0, i.jsxs)('div', {
                          className: (0, f.$)(w().root, { [w().root_emptyList]: t.isEmpty }),
                          children: [
                              r,
                              (0, i.jsxs)('div', {
                                  className: w().wrapper,
                                  children: [
                                      (0, i.jsx)('div', { className: w().iconBackground, children: (0, i.jsx)(N.t, { variant: 'like', size: 'l' }) }),
                                      (0, i.jsx)(d.t, { className: w().title, variant: 'h3', size: 'xs', children: a }),
                                      !t.isEmpty &&
                                          (0, i.jsx)(T.t, {
                                              type: 'controls',
                                              variant: 'span',
                                              size: 'l',
                                              weight: 'normal',
                                              children: (0, i.jsx)(S.A, { id: 'error-messages.empty-shelf-new-episodes-text' }),
                                          }),
                                      (0, i.jsx)(k.t, {
                                          onClick: s,
                                          className: w().button,
                                          role: 'link',
                                          color: 'secondary',
                                          size: 's',
                                          radius: 'xxxl',
                                          children: (0, i.jsx)(T.t, {
                                              type: 'controls',
                                              variant: 'span',
                                              size: 'm',
                                              children: (0, i.jsx)(S.A, { id: 'error-messages.empty-shelf-liked-page-link' }),
                                          }),
                                      }),
                                  ],
                              }),
                          ],
                      });
            });
            var R = s(43470),
                P = s.n(R);
            let D = (0, r.PA)(() => {
                let {
                        collection: {
                            shelf: { newEpisodes: e },
                        },
                    } = (0, g.g)(),
                    { contentScrollRef: t, setContentScrollRef: s } = (0, h.g)(),
                    r = (0, m.W)(),
                    f = (0, a.useRouter)(),
                    S = (0, l.c)(() => {
                        var t;
                        (null == (t = e.playlist) ? void 0 : t.uuid) && f.replace(e.playlist.url);
                    });
                return ((0, n.useEffect)(() => {
                    e.isResolved && e.withPlaylist && S();
                }, [e.isResolved, e.withPlaylist, S]),
                (0, n.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                (0, _.J)(e.isResolved),
                e.isRejected)
                    ? (0, i.jsx)(u.SomethingWentWrong, {})
                    : (0, i.jsxs)(p.h, {
                          scrollElement: t,
                          outerTitle: e.title,
                          children: [
                              (0, i.jsx)(b.Y, {
                                  variant: b.V.TEXT,
                                  withForwardControl: !1,
                                  withBackwardControl: r.canBack,
                                  children: (0, i.jsx)(d.t, { variant: 'h2', weight: 'bold', size: 'xl', lineClamp: 1, children: e.title }),
                              }),
                              (0, i.jsxs)(c.N, {
                                  ref: s,
                                  containerClassName: P().scrollableContainer,
                                  className: P().root,
                                  'data-test-id': o.Xk.collection.COLLECTION_SHELF_NEW_EPISODES_PAGE,
                                  children: [(0, i.jsx)(O, {}), (0, i.jsx)(v.A, { children: (0, i.jsx)(x.w, { className: P().footer }) })],
                              }),
                          ],
                      });
            });
        },
        4795: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => n });
            var i = s(72288),
                r = s(97956);
            let n = () => {
                var e, t;
                let {
                    user: s,
                    settings: { browserInfo: n },
                    experiments: a,
                } = (0, i.g)();
                return (
                    !(null == n ? void 0 : n.isTouch) &&
                    s.isAuthorized &&
                    !s.hasPlus &&
                    (null == (t = a.getExperiment(r.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, s) => {
            'use strict';
            s.d(t, { b: () => n });
            var i = s(64485),
                r = s(15077);
            let n = (e) => {
                switch (e) {
                    case i._.PODCAST:
                        return r.c.PODCAST;
                    case i._.AUDIOBOOK:
                        return r.c.AUDIOBOOK;
                    case i._.FAIRY_TALE:
                        return r.c.FAIRY_TALE;
                    default:
                        return r.c.ALBUM;
                }
            };
        },
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => m });
            var i = s(88800),
                r = s(74648),
                n = s(58390),
                a = s(17392),
                o = s(18755),
                l = s(31006),
                c = s(24767),
                d = s(99890),
                u = s(4086),
                p = s(41928);
            let m = (e) => {
                let { size: t = 'm', variant: s = 'default', color: m = 'primary', withRipple: h = !0, buttonText: _, isBlock: g, key: x, className: v } = e,
                    b = (0, n.useRouter)(),
                    f = (0, p.N)().get(u.QG),
                    S = (0, o.c)(() => {
                        f.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), b.push(f.authorizationUrl));
                    });
                return (0, i.jsx)(
                    l.t,
                    {
                        onClick: S,
                        className: v,
                        isBlock: g,
                        color: m,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': a.S7.UNAUTHORIZED_BUTTON,
                        children: _ || (0, i.jsx)(c.t, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(r.A, { id: 'authorization.enter-button' }) }),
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
        13946: (e, t, s) => {
            'use strict';
            s.d(t, { i: () => F });
            var i = s(88800),
                r = s(65724),
                n = s(84961),
                a = s(53548),
                o = s(65840),
                l = s(24792),
                c = s(24548),
                d = s(18755),
                u = s(72288),
                p = s(35994);
            let m = (e, t) => {
                let { withLink: s, separator: i } = t,
                    r = s && !e.various ? (0, p.R)(e.id) : null;
                return { artist: e, name: e.name, separator: i, link: r };
            };
            var h = s(21010),
                _ = s.n(h),
                g = s(17392),
                x = s(24767),
                v = s(91292),
                b = s(50987),
                f = s(80822),
                S = s(7600),
                A = s(78940),
                k = s(55693),
                N = s(58217);
            let T = (0, n.PA)((e) => {
                    let { item: t, linkClassName: s, captionClassName: r, captionSize: n = 'm', allArtistsTitle: a, withCustomTooltip: o, hoverSettings: c } = e,
                        {
                            name: p,
                            link: m,
                            title: h,
                            ariaLabel: _,
                            tooltipText: T,
                            isTooltipEnabled: E,
                            handleNavigate: j,
                        } = ((e) => {
                            var t, s;
                            let { item: i, allArtistsTitle: r, withCustomTooltip: n } = e,
                                { formatMessage: a } = (0, b.A)(),
                                o = ((e, t) => {
                                    let { item: s, allArtistsTitle: i, withCustomTooltip: r } = e,
                                        n = i || s.name;
                                    return {
                                        ...s,
                                        title: r ? void 0 : n,
                                        ariaLabel: s.link ? t({ id: 'entity-names.artist-name' }, { artistName: s.name }) : void 0,
                                        tooltipText: n,
                                        isTooltipEnabled: !i && r,
                                    };
                                })({ item: i, allArtistsTitle: r, withCustomTooltip: n }, a),
                                {
                                    track: l,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                p = (0, A.Z)(null != (s = null == (t = o.link) ? void 0 : t.href) ? s : o.artist.url),
                                { sendNavigateSearchFeedback: m } = (0, k.z)(),
                                h = (0, S.S)(),
                                _ = (0, d.c)((e) => {
                                    (c && l.isOpened && l.close(), p(e));
                                }),
                                g = ((e) => {
                                    let { artist: t, callback: s } = e,
                                        { currentTrackInfo: i, fullscreenPlayer: r, fullscreenVideoPlayer: n } = (0, u.g)(),
                                        { modal: a } = i;
                                    return (0, N.l)({
                                        entity: t,
                                        callback: s,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), a.isOpened && (i.reset(), a.close()), r.isOpened && r.close());
                                        },
                                        onAfterHandled: () => {
                                            n.modal.isOpened && n.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: o.artist, callback: _ }),
                                x = (0, d.c)((e) => {
                                    (h({ to: f.AppScreen.ArtistScreen }), null == m || m(), g(e));
                                });
                            return { ...o, handleNavigate: x };
                        })({ item: t, allArtistsTitle: a, withCustomTooltip: o });
                    return m
                        ? (0, i.jsx)(v.N, {
                              ...m,
                              'aria-label': _,
                              className: s,
                              onClick: j,
                              title: h,
                              'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, i.jsx)(l.m, {
                                  enabled: E,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: T,
                                  hoverSettings: c,
                                  children: (0, i.jsx)(x.t, { variant: 'span', type: 'entity', size: n, weight: 'medium', className: r, children: p }),
                              }),
                          })
                        : (0, i.jsx)(l.m, {
                              enabled: E,
                              offsetOptions: 4,
                              placement: 'top',
                              text: T,
                              hoverSettings: c,
                              children: (0, i.jsx)(x.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: n,
                                  weight: 'medium',
                                  className: r,
                                  title: h,
                                  'data-test-id': g.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: p,
                              }),
                          });
                }),
                E = (e) => {
                    let { group: t, linkClassName: s, captionClassName: r, captionSize: n, allArtistsTitle: o, withCustomTooltip: l, hoverSettings: c } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, i.jsx)(T, {
                                item: t.primary,
                                linkClassName: s,
                                captionClassName: r,
                                captionSize: n,
                                allArtistsTitle: o,
                                withCustomTooltip: l,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, i.jsxs)(
                                    a.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, i.jsx)(T, {
                                                item: e,
                                                linkClassName: s,
                                                captionClassName: r,
                                                captionSize: n,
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
            var j = s(74648),
                C = s(59583);
            let I = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: s, handleOnSpoilerClick: n } = e;
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        ' ',
                        (0, i.jsx)(C.N, {
                            role: 'button',
                            href: '',
                            className: (0, r.$)(_().spoiler, s),
                            onClick: n,
                            rel: 'nofollow',
                            'data-test-id': g.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, i.jsx)(j.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var y = s(61013),
                L = s(87819),
                w = s(40634),
                O = s(48468),
                R = s.n(O);
            let P = (0, n.PA)((e) => {
                    let { label: t, artists: s, forwardRef: r } = e;
                    return (0, i.jsxs)(l.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, L.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, i.jsx)('div', { ref: r, children: t }),
                            (0, i.jsx)(l.Z, { className: R().tooltipContent, children: s.map((e) => (0, i.jsx)(w.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                D = (0, a.forwardRef)((e, t) => (0, i.jsx)(P, { forwardRef: t, ...e }));
            var M = s(42551),
                W = s(70396),
                B = s.n(W);
            let U = (0, n.PA)((e) => {
                    let { label: t, artists: s } = e,
                        { formatMessage: n } = (0, b.A)();
                    return (0, i.jsx)(M.W1, {
                        isMobile: !0,
                        className: (0, r.$)(B().root, B().important),
                        label: t,
                        ariaLabel: n({ id: 'interface-actions.context-menu-artists' }),
                        children: s.map((e) => (0, i.jsx)(w.V, { artist: e }, e.id)),
                    });
                }),
                z = (0, n.PA)((e) => {
                    let { artists: t = [], label: s, labelRef: r } = e,
                        [n, l] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        p = (0, d.c)(() => {
                            let e = r.current;
                            e && l(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        m = (0, o.L)(() =>
                            (0, y.A)(() => {
                                p();
                            }, 100),
                        );
                    if (
                        ((0, a.useEffect)(
                            () => (
                                window.addEventListener('resize', m),
                                p(),
                                () => {
                                    window.removeEventListener('resize', m);
                                }
                            ),
                            [m, p],
                        ),
                        (0, a.useEffect)(() => {
                            p();
                        }, [t, p]),
                        0 !== t.length)
                    )
                        return (n || c) && (!c || 1 !== t.length) ? (c ? (0, i.jsx)(U, { artists: t, label: s }) : (0, i.jsx)(D, { artists: t, label: s })) : s;
                }),
                F = (0, n.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: s,
                            spoilerClassName: n,
                            linkClassName: p,
                            captionClassName: h,
                            captionSize: g,
                            variant: x = 'breakAll',
                            spoilerComponent: v,
                            ...b
                        } = e,
                        f = ((e) => {
                            var t, s, i;
                            let { separator: r, visibleArtistsCount: n, withLink: o, withComposer: l, artistIdWithoutLink: c, withContextMenu: p } = e,
                                h = null != (t = e.artists) ? t : [],
                                _ = null == (s = e.withAllArtistsTitle) || s,
                                g = null == (i = e.withCustomTooltip) || i,
                                x = (0, a.useRef)(null),
                                [v, b] = (0, a.useState)(!1),
                                {
                                    settings: { isMobile: f },
                                } = (0, u.g)(),
                                S = ((!f || 1 === h.length) && p) || !p,
                                A = ((e, t) => {
                                    var s, i, r;
                                    let n = null == (s = null == t ? void 0 : t.withComposer) || s,
                                        a = null == (i = null == t ? void 0 : t.withLink) || i,
                                        o = null != (r = null == t ? void 0 : t.separator) ? r : ', ',
                                        l = e
                                            .flatMap((e) => {
                                                var t;
                                                let s = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...s];
                                            })
                                            .join(o),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: s, withComposer: i } = t;
                                            return {
                                                visibleArtists: (s ? e.slice(0, s) : e).filter((e) => i || !e.isComposer),
                                                hiddenArtistsCount: s && s < e.length ? e.length - s : 0,
                                            };
                                        })(e, { withComposer: n, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, s) =>
                                            ((e, t) => {
                                                var s;
                                                let { withLink: i, separator: r, isFirst: n } = t;
                                                return {
                                                    primary: m(e, { withLink: i, separator: n ? void 0 : r }),
                                                    decomposed: (null != (s = e.decomposed) ? s : []).map((e) => {
                                                        let t = r ? e.separator : '';
                                                        return m(e, { withLink: i, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: a && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: o, isFirst: 0 === s }),
                                        ),
                                        allArtistsTitle: l,
                                        hiddenArtistsCount: d,
                                    };
                                })(h, { separator: r, visibleArtistsCount: v ? void 0 : n, withComposer: l, withLink: !!S && o, artistIdWithoutLink: c }),
                                k = _ ? A.allArtistsTitle : '',
                                N = (0, d.c)((e) => {
                                    (b(!0), e.preventDefault());
                                });
                            return {
                                artists: h,
                                groups: A.groups,
                                hiddenArtistsCount: A.hiddenArtistsCount,
                                allArtistsTitle: k,
                                withCustomTooltip: g,
                                withContextMenu: p,
                                labelRef: x,
                                handleOnSpoilerClick: N,
                                isTooltipEnabled: !!k && g && !p && !f,
                                title: !k || g || p ? void 0 : k,
                            };
                        })(b),
                        S = (0, o.L)(() =>
                            f.hiddenArtistsCount <= 0
                                ? null
                                : (0, a.isValidElement)(v)
                                  ? v
                                  : (0, i.jsx)(I, { spoilerClassName: n, spoilerArtistsCount: f.hiddenArtistsCount, handleOnSpoilerClick: f.handleOnSpoilerClick }),
                        ),
                        A = (0, i.jsx)(l.m, {
                            referenceRef: f.labelRef,
                            enabled: f.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: f.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, i.jsxs)('div', {
                                style: s ? { WebkitLineClamp: s } : void 0,
                                className: (0, r.$)(_().root, _()['root_variant_'.concat(x)], { [_().root_clamp]: s && s > 0, [_().ellipsis]: !s }, t),
                                title: f.title,
                                children: [
                                    f.groups.map((e) =>
                                        (0, i.jsx)(
                                            E,
                                            {
                                                group: e,
                                                linkClassName: p,
                                                captionClassName: h,
                                                captionSize: g,
                                                allArtistsTitle: f.allArtistsTitle,
                                                withCustomTooltip: f.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    S,
                                ],
                            }),
                        });
                    return f.withContextMenu ? (0, i.jsx)(z, { labelRef: f.labelRef, artists: f.artists, label: A }) : A;
                });
        },
        14847: (e, t, s) => {
            'use strict';
            s.d(t, { SomethingWentWrong: () => y });
            var i = s(88800),
                r = s(65724),
                n = s(84961),
                a = s(53548),
                o = s(74648);
            s(30282);
            var l = s(80822),
                c = s(78126),
                d = s(17533),
                u = s(37848),
                p = s(31006),
                m = s(19696),
                h = s(97674),
                _ = s(24767),
                g = s(44230),
                x = s(4370),
                v = s(72288),
                b = s(97956),
                f = s(16689),
                S = s(74402),
                A = s(78940);
            let k = { src: '/_next/static/media/unstable-music-screen.a86467db.webp' };
            var N = s(96856),
                T = s.n(N);
            let E = (0, n.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: n } = e,
                    { slam: a } = (0, v.g)(),
                    { contentRef: l } = (0, g.g)(),
                    c = (0, A.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, r.$)(T().root, t),
                    children: [
                        s &&
                            (0, i.jsx)(f.L, {
                                withBackwardFallback: '/',
                                className: (0, r.$)(T().navigation, { [T().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: n,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, r.$)(T().content, { [T().content_shrink]: !s }),
                            children: [
                                (0, i.jsx)(S._, { className: T().image, src: k.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, i.jsx)(h.t, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(_.t, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                a.hasDownloadedTracks &&
                                    (0, i.jsx)(p.t, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(_.t, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var j = s(9184),
                C = s.n(j);
            let I = (0, n.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: n } = e,
                        u = (0, a.useContext)(v.P),
                        { contentRef: S } = (0, g.g)(),
                        A = null == u ? void 0 : u.experiments.checkExperiment(b.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let k = (0, d.I)(),
                        N = (0, a.useCallback)(() => {
                            (k({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [k]);
                    return A
                        ? (0, i.jsx)(E, { className: t, withBackwardControl: s, onBack: n })
                        : (0, i.jsxs)('div', {
                              className: (0, r.$)(C().root, t),
                              children: [
                                  s &&
                                      (0, i.jsx)(f.L, {
                                          withBackwardFallback: '/',
                                          className: (0, r.$)(C().navigation, { [C().navigation_desktop]: !S }),
                                          withForwardControl: !1,
                                          onBackwardClick: n,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, r.$)(C().content, { [C().content_shrink]: !s }),
                                      children: [
                                          (0, i.jsx)(m.t, { className: C().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.t, {
                                              className: (0, r.$)(C().title, C().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(_.t, {
                                              className: (0, r.$)(C().text, C().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(p.t, {
                                              onClick: N,
                                              className: C().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(_.t, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                y = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(I, { ...e }),
                    });
            y.displayName = 'SomethingWentWrong';
        },
        15526: (e) => {
            e.exports = { descriptionTextItem: 'DescriptionTextsDisclaimer_descriptionTextItem__XtzRU' };
        },
        17332: (e) => {
            e.exports = { explicitMark: 'ExplicitMarkIcon_explicitMark__0BPeQ' };
        },
        18278: (e, t, s) => {
            'use strict';
            s.d(t, { C: () => c });
            var i = s(88800),
                r = s(53548),
                n = s(17392),
                a = s(24767),
                o = s(15526),
                l = s.n(o);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: s } = e,
                    [o, c] = (0, r.useState)(null);
                if (
                    ((0, r.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    o)
                )
                    return o.map((e, t) =>
                        (0, i.jsx)(
                            a.t,
                            {
                                className: l().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': n.S7.DESCRIPTION_TEXT,
                                children: e,
                            },
                            ''.concat(s, '-descpription-text-').concat(t),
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
        24548: (e, t, s) => {
            'use strict';
            s.d(t, { V: () => i });
            let i = { delay: { open: 1e3, close: 0 } };
        },
        35994: (e, t, s) => {
            'use strict';
            s.d(t, { R: () => r });
            var i = s(67174);
            let r = (e) => (0, i.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, s) => {
            'use strict';
            s.d(t, { J: () => n });
            var i = s(53548);
            s(30282);
            var r = s(58390);
            let n = (e) => {
                let t = (0, r.usePathname)(),
                    [s, n] = (0, i.useState)(!1);
                ((0, i.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, i.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !s && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), n(!0));
                    }, [e, s, t]));
            };
        },
        40634: (e, t, s) => {
            'use strict';
            s.d(t, { V: () => b });
            var i = s(88800),
                r = s(65724),
                n = s(84961),
                a = s(53548),
                o = s(80822),
                l = s(7600),
                c = s(17392),
                d = s(18755),
                u = s(74402),
                p = s(42551),
                m = s(15757),
                h = s(24767),
                _ = s(78940),
                g = s(72288),
                x = s(80932),
                v = s.n(x);
            let b = (0, n.PA)((e) => {
                let { artist: t, className: s } = e,
                    { fullscreenPlayer: n } = (0, g.g)(),
                    x = (0, _.Z)(t.url),
                    f = (0, l.S)(),
                    S = (0, a.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, i.jsx)(b, { artist: t, className: s }, t.id)), e), []))
                        );
                    }, [t, s]),
                    A = (0, d.c)((e) => {
                        (n.isOpened && n.close(), f({ to: o.AppScreen.ArtistScreen }), x(e));
                    });
                return (0, i.jsxs)(i.Fragment, {
                    children: [
                        (0, i.jsxs)(p.Dr, {
                            className: (0, r.$)(v().root, s),
                            onClick: A,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, i.jsx)(m.t, {
                                    radius: 'round',
                                    className: v().cover,
                                    children: (0, i.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: v().image }),
                                }),
                                (0, i.jsx)(h.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        S,
                    ],
                });
            });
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
        43470: (e) => {
            e.exports = {
                root: 'CollectionShelfNewEpisodesPage_root__HTWkS',
                scrollableContainer: 'CollectionShelfNewEpisodesPage_scrollableContainer__xGZcJ',
                footer: 'CollectionShelfNewEpisodesPage_footer__0i466',
            };
        },
        44988: (e, t, s) => {
            'use strict';
            s.d(t, { U: () => d });
            var i = s(88800),
                r = s(84961),
                n = s(17392),
                a = s(19696),
                o = s(42551),
                l = s(108),
                c = s(72288);
            let d = (0, r.PA)((e) => {
                let { isLiked: t, onClick: s, className: r, iconClassName: d, albumType: u, disabled: p } = e,
                    { user: m } = (0, c.g)(),
                    h = t ? 'liked' : 'like',
                    _ = (0, l.$)(t, u);
                return (0, i.jsx)(o.Dr, {
                    className: r,
                    onClick: s,
                    icon: (0, i.jsx)(a.t, { className: d, variant: h, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: p || !m.isAuthorized,
                    'data-test-id': n.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: _,
                });
            });
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        52150: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => i });
            let i = (0, s(53548).createContext)({ pageAlbumId: void 0 });
        },
        56446: (e, t, s) => {
            'use strict';
            s.d(t, { k: () => u });
            var i = s(88800),
                r = s(53548),
                n = s(50987),
                a = s(17392),
                o = s(31006),
                l = s(19696),
                c = s(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: s,
                            size: r,
                            radius: d,
                            iconSize: u,
                            disabled: p,
                            onClick: m,
                            iconClassName: h,
                            className: _,
                            forwardRef: g,
                            style: x,
                            children: v,
                        } = e,
                        { formatMessage: b } = (0, n.A)(),
                        f = b({ id: 'trailer.button-aria-label' });
                    return (0, i.jsx)(o.t, {
                        className: _,
                        color: 'secondary',
                        radius: d,
                        size: r,
                        variant: t,
                        withRipple: s,
                        flexIcon: !0,
                        'aria-label': f,
                        onClick: m,
                        ref: g,
                        icon: (0, i.jsx)(l.t, { variant: 'trailer', size: u, className: h }),
                        disabled: p,
                        'data-intersection-property-id': c.N,
                        style: x,
                        'data-test-id': a.S7.TRAILER_BUTTON,
                        children: v,
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, i.jsx)(d, { forwardRef: t, ...e }));
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => x });
            var i = s(88800),
                r = s(84961),
                n = s(58390),
                a = s(65724),
                o = s(74648),
                l = s(17392),
                c = s(97674),
                d = s(24767),
                u = s(7628),
                p = s(42674),
                m = s.n(p);
            let h = (0, r.PA)(() =>
                (0, i.jsxs)('div', {
                    className: m().root,
                    'data-test-id': l.e8.login.LOGIN_WIDGET,
                    children: [
                        (0, i.jsx)(c.t, {
                            className: (0, a.$)(m().title, m().important),
                            variant: 'h3',
                            size: 'xs',
                            'data-test-id': l.e8.login.LOGIN_TITLE,
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(d.t, {
                            className: (0, a.$)(m().text, m().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            'data-test-id': l.e8.login.LOGIN_TEXT,
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(u.H, { size: 'l', className: m().button }),
                    ],
                }),
            );
            var _ = s(4370),
                g = s(72288);
            let x = (0, r.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: r } = (0, g.g)();
                return r.isAuthorized ? t : (s && (0, n.redirect)(_.Z.main.href), (0, i.jsx)(h, {}));
            });
        },
        57934: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => h });
            var i = s(53548),
                r = s(80822),
                n = s(78299),
                a = s(97342),
                o = s(98708),
                l = s(64179),
                c = s(21646),
                d = s(58779),
                u = s(98427);
            let p = {
                    [u.b.HOME]: r.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: r.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: r.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: r.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: r.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: r.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: r.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: r.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: r.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: r.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: r.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: r.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: r.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: r.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: r.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: r.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: r.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: r.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: r.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: r.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: r.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: r.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                m = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                h = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, o.s)()) ? void 0 : e.evgenInstance,
                        { hash: s } = (0, l.g)(),
                        { screen: d, block: u, object: h, tab: _ } = (0, c.j)(),
                        g = null == d ? void 0 : d.pageIdForFrom,
                        x = null == d ? void 0 : d.pageId,
                        { tabId: v, tabPos: b, isTabSelectedByDefault: f } = null != _ ? _ : {},
                        { blockId: S, blockType: A, blockPosX: k, blockPosY: N, objectsCount: T } = null != u ? u : {},
                        { objectType: E, objectId: j, objectPosX: C, objectPosY: I } = null != h ? h : {},
                        y = null == d ? void 0 : d.skeletonId;
                    return (0, i.useCallback)(
                        (e, i) => {
                            if (t && void 0 !== s && g)
                                if (m.some((e) => e === g)) {
                                    if (void 0 === A || void 0 === S || void 0 === E || void 0 === j) return;
                                    let e = p[g];
                                    if (!e) return;
                                    let i = {
                                        hash: s,
                                        pageId: e,
                                        tabId: v,
                                        tabPos: b,
                                        entityType: A,
                                        entityId: S,
                                        entityPosX: k,
                                        entityPosY: N,
                                        isTabSelectedByDefault: f,
                                        objectsCount: T,
                                        objectType: E,
                                        objectId: j,
                                        objectPosX: C,
                                        objectPosY: I,
                                        from: e,
                                        to: r.AppScreen.TrailerScreen,
                                    };
                                    if ((y && (i.skeletonId = y), Object.values(i).some((e) => void 0 === e))) return;
                                    (0, n.QS)(t, i);
                                } else {
                                    if (!x) return;
                                    let n = { hash: s, pageId: x, mainObjectType: e, mainObjectId: i, from: x, to: r.AppScreen.TrailerScreen };
                                    if (Object.values(n).some((e) => void 0 === e)) return;
                                    (0, a.Mu)(t, n);
                                }
                        },
                        [S, k, N, A, s, f, t, j, C, I, E, T, g, x, y, v, b],
                    );
                });
        },
        69630: (e, t, s) => {
            'use strict';
            s.d(t, { h: () => u });
            var i = s(88800),
                r = s(61013),
                n = s(84961),
                a = s(53548),
                o = s(5332),
                l = s(72288),
                c = s(63807);
            let d = (e) => {
                    let { element: t, scrollTop: s, isMobile: i } = e,
                        r = 0.6 * t.clientHeight;
                    return s + (i ? 60 : 76) >= t.offsetTop + r;
                },
                u = (0, n.PA)((e) => {
                    let { children: t, scrollElement: s, outerTitle: n = '', headerElement: u, headerThreshold: p, shouldHideHeader: m } = e,
                        [h, _] = (0, a.useState)(n),
                        [g, x] = (0, a.useState)(null),
                        [v, b] = (0, a.useState)(null),
                        [f, S] = (0, a.useState)(null),
                        [A, k] = (0, a.useState)(!1),
                        [N, T] = (0, a.useState)(!1),
                        [E, j] = (0, a.useState)(!1),
                        [C, I] = (0, a.useState)(!1),
                        {
                            settings: { isMobile: y },
                        } = (0, l.g)();
                    (0, a.useLayoutEffect)(() => {
                        _(n);
                    }, [n]);
                    let L = (0, a.useCallback)(() => {
                        let e = null != p ? p : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let i = (e) => {
                            (j(e > t),
                                m && I(e > 30),
                                (null == g ? void 0 : g.current) && k(d({ element: null == g ? void 0 : g.current, scrollTop: e, isMobile: y })),
                                (null == v ? void 0 : v.current) && T(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: y })));
                        };
                        y ? i(window.scrollY) : s && i(s.scrollTop);
                    }, [p, u, y, m, g, v, s]);
                    (0, a.useEffect)(() => {
                        y ? 0 === window.scrollY && j(!1) : (s && 0 !== s.scrollTop) || j(!1);
                    }, [s, null == s ? void 0 : s.scrollTop, y]);
                    let w = (0, a.useMemo)(() => (y ? { onScroll: (0, r.A)(L, 200) } : { onScroll: (0, r.A)(L, 200), elementRef: s }), [L, s, y]);
                    (0, o.L)(w);
                    let O = (0, a.useMemo)(
                        () => ({
                            title: h,
                            setTitle: _,
                            titleElement: g,
                            scrollElement: y ? null : s,
                            setTitleElement: x,
                            childElement: v,
                            setChildElement: b,
                            child: f,
                            setChild: S,
                            isScrolledChild: N,
                            isScrolledTitle: A,
                            isScrolling: E,
                            isHeaderHidden: C,
                        }),
                        [h, A, g, s, E, y, f, v, N, C],
                    );
                    return (0, i.jsx)(c.B.Provider, { value: O, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        81013: (e) => {
            e.exports = {
                title: 'CollectionShelfNewEpisodes_title__y_SoT',
                root: 'CollectionShelfNewEpisodes_root__VojSS',
                root_emptyList: 'CollectionShelfNewEpisodes_root_emptyList__jsjSW',
                wrapper: 'CollectionShelfNewEpisodes_wrapper__Z2EOe',
                iconBackground: 'CollectionShelfNewEpisodes_iconBackground__K4Xui',
                button: 'CollectionShelfNewEpisodes_button__3DALk',
            };
        },
        87762: (e, t, s) => {
            'use strict';
            s.d(t, { T: () => n });
            var i = s(53548),
                r = s(52150);
            function n() {
                return (0, i.useContext)(r.H);
            }
        },
        90224: (e, t, s) => {
            'use strict';
            s.d(t, { N: () => _ });
            var i = s(88800),
                r = s(65724),
                n = s(84961),
                a = s(53548),
                o = s(50987),
                l = s(17392),
                c = s(19696),
                d = s(62837),
                u = s(72288),
                p = s(94398),
                m = s(17332),
                h = s.n(m);
            let _ = (0, n.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: s, trackId: n, containerClassName: m, variant: _,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: g = 'xxxs',
                    ...x
                } = e,
                    { formatMessage: v } = (0, o.A)(),
                    {
                        settings: { isMobile: b },
                    } = (0, u.g)(),
                    [f, S] = (0, a.useState)(null);
                (0, a.useEffect)(() => {
                    s && s().then(S);
                }, [s, n]);
                let {
                    iconVariant: A,
                    descriptionText: k,
                    isTooltipEnabled: N,
                    ariaLabel: T,
                } = ((e, t) => {
                    let { variant: s, descriptionTexts: i, isMobile: r } = e,
                        n = (null == i ? void 0 : i.join('\n')) || '';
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
                        })(s),
                        descriptionText: n,
                        isTooltipEnabled: !!(null == i ? void 0 : i.length) && !r,
                        ariaLabel: n.length > 0 ? n : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: _, descriptionTexts: f, isMobile: b }, v);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = _ === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${g})`, height: `var(--ym-icon-size-${g})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, i.jsx)(p.k, {
                    description: k,
                    placement: 'bottom-start',
                    enabled: N,
                    children: (0, i.jsx)('span', {
                        className: m,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, i.jsxs)('svg', {
                                      className: (0, r.$)(h().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': T,
                                      style: iconStyle,
                                      ...x,
                                      'data-test-id': l.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, i.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, i.jsx)('text', {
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
                                : (0, i.jsx)(c.t, {
                                      className: (0, r.$)(h().explicitMark, t),
                                      'aria-label': T,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : A,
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
        92966: (e, t, s) => {
            'use strict';
            s.d(t, { K: () => _ });
            var i = s(88800),
                r = s(50987),
                n = s(18755),
                a = s(87762),
                o = s(29595),
                l = s(74965),
                c = s(72288),
                d = s(66943),
                u = s(96706),
                p = s(53548),
                m = s(19388),
                h = s(96295);
            let _ = (e) => {
                let {
                        user: t,
                        paywall: s,
                        albumCPA: { isPlusCPAEnabled: _ },
                    } = (0, c.g)(),
                    { formatMessage: g } = (0, r.A)(),
                    { notify: x } = (0, l.l)(),
                    v = (() => {
                        let { notify: e } = (0, l.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [s, a] = (0, p.useState)(!1),
                            { formatMessage: _ } = (0, r.A)();
                        return (0, n.c)(async (r) => {
                            let { album: n, withLink: l = !0, withNotification: c = !0 } = r;
                            if (s) return;
                            let p = { ...(0, u.HO)(n), url: n.url, isLiked: !n.isLiked };
                            a(!0);
                            let g = await n.toggleLike();
                            if ((a(!1), !c)) return;
                            let x = t.isOpened;
                            g === m.f.OK
                                ? e((0, i.jsx)(h.T, { withLink: l, album: p }), { containerId: x ? o.u.FULLSCREEN_INFO : o.u.INFO })
                                : e((0, i.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: x ? o.u.FULLSCREEN_ERROR : o.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: b } = (0, a.T)();
                return (0, n.c)(async () => {
                    if (e)
                        return _({ pageAlbumId: b, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void s.openModal()
                            : t.isAuthorized
                              ? v({ album: e })
                              : void x((0, i.jsx)(d.h, { error: g({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o.u.ERROR });
                });
            };
        },
        94398: (e, t, s) => {
            'use strict';
            s.d(t, { k: () => d });
            var i = s(88800),
                r = s(17392),
                n = s(24792),
                a = s(24767),
                o = s(37438),
                l = s.n(o);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: s, title: o, placement: d = 'top', children: u } = e;
                    return (0, i.jsxs)(n.m, {
                        enabled: s,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, i.jsx)(n.Z, {
                                className: l().root,
                                'data-test-id': r.S7.TOOLTIP_WITH_TITLE,
                                children: (0, i.jsxs)('div', {
                                    className: l().text,
                                    children: [
                                        o && (0, i.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: o }),
                                        (0, i.jsx)(a.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: l().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        96295: (e, t, s) => {
            'use strict';
            s.d(t, { T: () => o });
            var i = s(88800),
                r = s(84961),
                n = s(42729),
                a = s(5048);
            let o = (0, r.PA)((e) => {
                let { album: t, closeToast: s, withLink: r } = e,
                    o = (0, a.b)(t.type);
                return (0, i.jsx)(n.O, {
                    closeToast: s,
                    entityVariant: o,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: r,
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
        97299: (e, t, s) => {
            (Promise.resolve().then(s.bind(s, 57328)), Promise.resolve().then(s.bind(s, 4364)));
        },
        98939: (e, t, s) => {
            'use strict';
            s.d(t, { dZ: () => _, Nh: () => g, xW: () => d });
            var i = s(9519),
                r = s(98331),
                n = s(95958),
                a = s(33580),
                o = s(16992),
                l = s(69629);
            function c(e, t, s) {
                let i = (function (e) {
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
                })(s);
                void 0 !== i && (e[t] = i);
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
                let s = {},
                    i = e instanceof Headers ? e.entries() : Object.entries((0, a.u4)(e) ? e : {}),
                    r = 'request' === t ? n.VT : n.J9;
                for (let [e, t] of i) {
                    let i = e.toLowerCase(),
                        n = d.includes('request.headers.'.concat(i)) || d.includes('response.headers.'.concat(i)) ? 'SECRET' : t;
                    c(s, ''.concat(r, '.').concat(i), n);
                }
                return s;
            }
            function p(e) {
                return (0, a.u4)(e) ? e : {};
            }
            function m(e) {
                return e instanceof URL ? e.href : 'string' == typeof e ? e : void 0;
            }
            function h(e) {
                return 'number' == typeof e.statusCode && 0 !== e.statusCode ? e.statusCode : 'number' == typeof e.status ? e.status : void 0;
            }
            class _ {
                logError(e, t, s, i) {
                    var r, n, a;
                    let o = p(s.cause),
                        l = p(o.request),
                        c = p(o.options);
                    this.log({
                        level: t,
                        status: e,
                        request: {
                            method: null != (r = l.method) ? r : c.method,
                            url: m(l.url) || m(l.requestUrl) || m(c.url),
                            headers: null != (n = l.headers) ? n : c.headers,
                            body: 'function' == typeof l.json ? void 0 : null != (a = l.json) ? a : c.json,
                        },
                        response: void 0 === o.response ? void 0 : p(o.response),
                        error: s,
                        retryCount: i,
                    });
                }
                log(e) {
                    var t, s;
                    let { level: i, status: a, request: l, error: d } = e,
                        _ = m(l.url),
                        g = (function (e) {
                            try {
                                return e ? new URL(e) : void 0;
                            } catch (e) {
                                return;
                            }
                        })(_),
                        x = (function (e, t, s) {
                            let { request: i, response: r, retryCount: a } = e,
                                o = {};
                            if (
                                (c(o, n.uU, i.method),
                                c(o, n.U_, t),
                                c(o, n.NU, (null == s ? void 0 : s.search) ? s.search.slice(1) : void 0),
                                c(o, 'http.request.body', i.body),
                                c(o, 'http.request.retries', a),
                                Object.assign(o, u(i.headers, 'request')),
                                r)
                            ) {
                                let e = p(r.timings);
                                (c(o, n.z9, h(r)), c(o, n.n4, p(e.phases).total), Object.assign(o, u(r.headers, 'response')));
                            }
                            return o;
                        })(e, _, g),
                        v = 'string' == typeof l.method && l.method ? l.method : 'unknown',
                        b = (0, r.n)({
                            component: 'Resource',
                            status: a,
                            method: v,
                            host: null != (t = null == g ? void 0 : g.origin) ? t : 'unknown',
                            path: null != (s = null == g ? void 0 : g.pathname) ? s : 'unknown',
                        });
                    if (!d) return void this.logger[i](b, x);
                    let [f, S] = (0, o.$)(b, d),
                        A = { ...x, ...S };
                    (c(A, 'exception.data', d.data), this.logger[i](f, A));
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            this.log({ level: 'info', status: 'start', request: { method: e.method, url: e.url || e.requestUrl, headers: e.headers, body: e.json } });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            this.logError('retry', 'warn', e, t);
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            let t = p(e),
                                s = h(t);
                            if (void 0 !== s && s >= 200 && s <= 299) {
                                let s = p(t.request);
                                this.log({ level: 'info', status: 'end', request: { method: s.method, url: e.url, headers: s.headers, body: s.body }, response: t });
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => (this.logError('fail', 'error', e), e)),
                        (this.logger = e));
                }
            }
            let g = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => n, UC: () => a, dM: () => o, uV: () => l });
            var i = s(89916),
                r = s(98939);
            let n = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                a = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof i.m5) || !(0, r.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, r.Nh)(e.cause)) return;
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
                4262, 692, 5926, 3776, 3089, 3418, 1191, 4119, 1296, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 2837, 9638, 3387, 5200, 1424,
                3317, 5847, 2591, 467, 3563, 763, 2670, 7358,
            ],
            () => e((e.s = 97299)),
        ),
            (_N_E = e.O()));
    },
]);

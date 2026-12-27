(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3737],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => s });
            var a = i(50987),
                r = i(64485);
            let s = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                if (e)
                    switch (t) {
                        case r._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case r._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case r._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        3099: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'Chart_root__ODed_',
                position: 'Chart_position__7UNY9',
                position_disliked: 'Chart_position_disliked__HzjC7',
                position_disabled: 'Chart_position_disabled__poZzD',
                progress: 'Chart_progress__sGj4s',
                progress_up: 'Chart_progress_up__y083c',
                progress_same: 'Chart_progress_same__Cnbdb',
                progress_down: 'Chart_progress_down__lv_ae',
                progress_crown: 'Chart_progress_crown__o__Zm',
                progress_new: 'Chart_progress_new__7DobI',
                progress_disliked: 'Chart_progress_disliked__maVAk',
                progress_disabled: 'Chart_progress_disabled__JoFqG',
                positionShimmer: 'Chart_positionShimmer__6Abak',
            };
        },
        3986: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 21064)), Promise.resolve().then(i.bind(i, 30049)));
        },
        4683: (e) => {
            e.exports = {
                playButtonCell: 'TrackChart_playButtonCell__cvY7u',
                controlsBarCell: 'TrackChart_controlsBarCell__Xd5pn',
                chartCell: 'TrackChart_chartCell__33_al',
            };
        },
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            var a = i(72288),
                r = i(97956);
            let s = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: s },
                    experiments: n,
                } = (0, a.g)();
                return (
                    !(null == s ? void 0 : s.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = n.getExperiment(r.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var a = i(64485),
                r = i(15077);
            let s = (e) => {
                switch (e) {
                    case a._.PODCAST:
                        return r.c.PODCAST;
                    case a._.AUDIOBOOK:
                        return r.c.AUDIOBOOK;
                    case a._.FAIRY_TALE:
                        return r.c.FAIRY_TALE;
                    default:
                        return r.c.ALBUM;
                }
            };
        },
        6668: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => s });
            var a = i(53548),
                r = i(18755);
            let s = () => {
                let e = (0, a.useRef)(new Map());
                return (
                    (0, a.useLayoutEffect)(
                        () => (
                            e.current.size > 0 && e.current.clear(),
                            () => {
                                e.current.clear();
                            }
                        ),
                        [],
                    ),
                    (0, r.c)((t, i) => (e.current.has(t) ? e.current.get(t) : (e.current.set(t, i), i)))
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
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => F });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(65840),
                o = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let _ = (e, t) => {
                let { withLink: i, separator: a } = t,
                    r = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: a, link: r };
            };
            var p = i(21010),
                h = i.n(p),
                C = i(17392),
                v = i(24767),
                x = i(91292),
                g = i(50987),
                k = i(80822),
                A = i(7600),
                b = i(78940),
                T = i(55693),
                N = i(58217);
            let S = (0, s.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: r, captionSize: s = 'm', allArtistsTitle: n, withCustomTooltip: l, hoverSettings: c } = e,
                        {
                            name: m,
                            link: _,
                            title: p,
                            ariaLabel: h,
                            tooltipText: S,
                            isTooltipEnabled: I,
                            handleNavigate: f,
                        } = ((e) => {
                            var t, i;
                            let { item: a, allArtistsTitle: r, withCustomTooltip: s } = e,
                                { formatMessage: n } = (0, g.A)(),
                                l = ((e, t) => {
                                    let { item: i, allArtistsTitle: a, withCustomTooltip: r } = e,
                                        s = a || i.name;
                                    return {
                                        ...i,
                                        title: r ? void 0 : s,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: s,
                                        isTooltipEnabled: !a && r,
                                    };
                                })({ item: a, allArtistsTitle: r, withCustomTooltip: s }, n),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, b.Z)(null != (i = null == (t = l.link) ? void 0 : t.href) ? i : l.artist.url),
                                { sendNavigateSearchFeedback: _ } = (0, T.z)(),
                                p = (0, A.S)(),
                                h = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), m(e));
                                }),
                                C = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: a, fullscreenPlayer: r, fullscreenVideoPlayer: s } = (0, u.g)(),
                                        { modal: n } = a;
                                    return (0, N.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), n.isOpened && (a.reset(), n.close()), r.isOpened && r.close());
                                        },
                                        onAfterHandled: () => {
                                            s.modal.isOpened && s.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: l.artist, callback: h }),
                                v = (0, d.c)((e) => {
                                    (p({ to: k.AppScreen.ArtistScreen }), null == _ || _(), C(e));
                                });
                            return { ...l, handleNavigate: v };
                        })({ item: t, allArtistsTitle: n, withCustomTooltip: l });
                    return _
                        ? (0, a.jsx)(x.N, {
                              ..._,
                              'aria-label': h,
                              className: i,
                              onClick: f,
                              title: p,
                              'data-test-id': C.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, a.jsx)(o.m, {
                                  enabled: I,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: S,
                                  hoverSettings: c,
                                  children: (0, a.jsx)(v.t, { variant: 'span', type: 'entity', size: s, weight: 'medium', className: r, children: m }),
                              }),
                          })
                        : (0, a.jsx)(o.m, {
                              enabled: I,
                              offsetOptions: 4,
                              placement: 'top',
                              text: S,
                              hoverSettings: c,
                              children: (0, a.jsx)(v.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: s,
                                  weight: 'medium',
                                  className: r,
                                  title: p,
                                  'data-test-id': C.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                I = (e) => {
                    let { group: t, linkClassName: i, captionClassName: r, captionSize: s, allArtistsTitle: l, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, a.jsx)(S, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: r,
                                captionSize: s,
                                allArtistsTitle: l,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, a.jsxs)(
                                    n.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, a.jsx)(S, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: r,
                                                captionSize: s,
                                                allArtistsTitle: l,
                                                withCustomTooltip: o,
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
            var f = i(74648),
                j = i(59583);
            let L = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: s } = e;
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        ' ',
                        (0, a.jsx)(j.N, {
                            role: 'button',
                            href: '',
                            className: (0, r.$)(h().spoiler, i),
                            onClick: s,
                            rel: 'nofollow',
                            'data-test-id': C.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, a.jsx)(f.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var w = i(61013),
                y = i(87819),
                O = i(40634),
                E = i(48468),
                R = i.n(E);
            let P = (0, s.PA)((e) => {
                    let { label: t, artists: i, forwardRef: r } = e;
                    return (0, a.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, y.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, a.jsx)('div', { ref: r, children: t }),
                            (0, a.jsx)(o.Z, { className: R().tooltipContent, children: i.map((e) => (0, a.jsx)(O.V, { artist: e, className: R().artistItem }, e.id)) }),
                        ],
                    });
                }),
                M = (0, n.forwardRef)((e, t) => (0, a.jsx)(P, { forwardRef: t, ...e }));
            var D = i(42551),
                B = i(70396),
                z = i.n(B);
            let U = (0, s.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: s } = (0, g.A)();
                    return (0, a.jsx)(D.W1, {
                        isMobile: !0,
                        className: (0, r.$)(z().root, z().important),
                        label: t,
                        ariaLabel: s({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, a.jsx)(O.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, s.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: r } = e,
                        [s, o] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = r.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        _ = (0, l.L)(() =>
                            (0, w.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, n.useEffect)(
                            () => (
                                window.addEventListener('resize', _),
                                m(),
                                () => {
                                    window.removeEventListener('resize', _);
                                }
                            ),
                            [_, m],
                        ),
                        (0, n.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (s || c) && (!c || 1 !== t.length) ? (c ? (0, a.jsx)(U, { artists: t, label: i }) : (0, a.jsx)(M, { artists: t, label: i })) : i;
                }),
                F = (0, s.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: s,
                            linkClassName: m,
                            captionClassName: p,
                            captionSize: C,
                            variant: v = 'breakAll',
                            spoilerComponent: x,
                            ...g
                        } = e,
                        k = ((e) => {
                            var t, i, a;
                            let { separator: r, visibleArtistsCount: s, withLink: l, withComposer: o, artistIdWithoutLink: c, withContextMenu: m } = e,
                                p = null != (t = e.artists) ? t : [],
                                h = null == (i = e.withAllArtistsTitle) || i,
                                C = null == (a = e.withCustomTooltip) || a,
                                v = (0, n.useRef)(null),
                                [x, g] = (0, n.useState)(!1),
                                {
                                    settings: { isMobile: k },
                                } = (0, u.g)(),
                                A = ((!k || 1 === p.length) && m) || !m,
                                b = ((e, t) => {
                                    var i, a, r;
                                    let s = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        n = null == (a = null == t ? void 0 : t.withLink) || a,
                                        l = null != (r = null == t ? void 0 : t.separator) ? r : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(l),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: a } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => a || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: s, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: a, separator: r, isFirst: s } = t;
                                                return {
                                                    primary: _(e, { withLink: a, separator: s ? void 0 : r }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = r ? e.separator : '';
                                                        return _(e, { withLink: a, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: n && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: l, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(p, { separator: r, visibleArtistsCount: x ? void 0 : s, withComposer: o, withLink: !!A && l, artistIdWithoutLink: c }),
                                T = h ? b.allArtistsTitle : '',
                                N = (0, d.c)((e) => {
                                    (g(!0), e.preventDefault());
                                });
                            return {
                                artists: p,
                                groups: b.groups,
                                hiddenArtistsCount: b.hiddenArtistsCount,
                                allArtistsTitle: T,
                                withCustomTooltip: C,
                                withContextMenu: m,
                                labelRef: v,
                                handleOnSpoilerClick: N,
                                isTooltipEnabled: !!T && C && !m && !k,
                                title: !T || C || m ? void 0 : T,
                            };
                        })(g),
                        A = (0, l.L)(() =>
                            k.hiddenArtistsCount <= 0
                                ? null
                                : (0, n.isValidElement)(x)
                                  ? x
                                  : (0, a.jsx)(L, { spoilerClassName: s, spoilerArtistsCount: k.hiddenArtistsCount, handleOnSpoilerClick: k.handleOnSpoilerClick }),
                        ),
                        b = (0, a.jsx)(o.m, {
                            referenceRef: k.labelRef,
                            enabled: k.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: k.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, a.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, r.$)(h().root, h()['root_variant_'.concat(v)], { [h().root_clamp]: i && i > 0, [h().ellipsis]: !i }, t),
                                title: k.title,
                                children: [
                                    k.groups.map((e) =>
                                        (0, a.jsx)(
                                            I,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: p,
                                                captionSize: C,
                                                allArtistsTitle: k.allArtistsTitle,
                                                withCustomTooltip: k.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    A,
                                ],
                            }),
                        });
                    return k.withContextMenu ? (0, a.jsx)(W, { labelRef: k.labelRef, artists: k.artists, label: b }) : b;
                });
        },
        15232: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => S });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(58390),
                c = i(17392),
                d = i(65840),
                u = i(24792),
                m = i(24767),
                _ = i(13946),
                p = i(55693),
                h = i(72288),
                C = i(24548),
                v = i(85587),
                x = i(90224),
                g = i(91292),
                k = i(7608),
                A = i(6667),
                b = i(85463),
                T = i(65462),
                N = i.n(T);
            let S = (0, s.PA)((e) => {
                let {
                        className: t,
                        titleContainerClassName: i,
                        track: s,
                        albumArtists: T,
                        withExplicitMark: S,
                        withSecondaryColor: I,
                        captionSize: f = 'm',
                        explicitSize: j = 'xxxs',
                        withAllArtistsTitle: L,
                        textClassName: w,
                        artistsClassName: y,
                        ignoreDislikedStyles: O,
                        withCustomTooltip: E = !0,
                        hasLineClamp: R = !0,
                        withSavingQueryParams: P,
                        beforeTitle: M,
                        withArtistLink: D,
                        variant: B,
                        withTrackLink: z,
                        afterTitle: U,
                        withContextMenuArtists: W,
                    } = e,
                    { formatMessage: F } = (0, l.A)(),
                    { sendNavigateSearchFeedback: $ } = (0, p.z)(),
                    {
                        settings: { isMobile: K },
                        slam: Y,
                    } = (0, h.g)(),
                    H = (0, A.$)({ withCustomTooltip: E }),
                    V = (0, o.useSearchParams)(),
                    G = (0, k.B)(s, {
                        isMobile: K,
                        isOfflineModeEnabled: Y.isOfflineModeEnabled,
                        albumArtists: T,
                        withTrackLink: z,
                        withArtistLink: D,
                        variant: B,
                        withExplicitMark: S,
                        query: P ? Object.fromEntries(V) : void 0,
                    }),
                    {
                        displayTitle: q,
                        ariaLabel: X,
                        tooltipText: Z,
                        titleAttribute: J,
                        versionTitleAttribute: Q,
                        isTooltipEnabled: ee,
                    } = ((e, t, i, a) => {
                        var r, s;
                        let { canEnableCustomTooltip: n, isMobile: l } = i,
                            o = ((e, t) => (e.shouldShowRemovedTitle ? t({ id: 'track-title.error-not-found' }) : e.title))(t, a),
                            c = t.shouldShowRemovedTitle ? o : ''.concat(o, ' ').concat(null != (r = t.version) ? r : ''),
                            d = a({ id: 'entity-names.track-name' }, { trackName: e.title });
                        return {
                            displayTitle: o,
                            ariaLabel: ''.concat(d, ' ').concat(null != (s = e.version) ? s : ''),
                            tooltipText: c,
                            isTooltipEnabled: n && !l,
                            titleAttribute: !n && (t.shouldShowRemovedTitle || t.link) ? c : void 0,
                            versionTitleAttribute: n ? void 0 : t.version,
                        };
                    })(s, G, { canEnableCustomTooltip: H, isMobile: K }, F),
                    et = (0, b.O)({ track: s, onNavigate: $, withSavingQueryParams: P, entityType: v.n.TRACK }),
                    ei = (0, n.useCallback)(
                        (e) =>
                            (0, a.jsx)(u.m, {
                                enabled: ee,
                                offsetOptions: 4,
                                placement: 'top',
                                text: Z,
                                hoverSettings: C.V,
                                children: (0, a.jsx)(m.t, {
                                    className: (0, r.$)(N().text, N().title),
                                    type: 'entity',
                                    size: f,
                                    weight: 'medium',
                                    variant: 'span',
                                    ...e,
                                    children: q,
                                }),
                            }),
                        [f, q, Z, ee],
                    ),
                    ea = (0, d.L)(() =>
                        G.shouldShowRemovedTitle
                            ? (0, a.jsx)(u.m, {
                                  enabled: ee,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: Z,
                                  hoverSettings: C.V,
                                  children: (0, a.jsx)(m.t, {
                                      className: (0, r.$)(N().text, N().title),
                                      type: 'entity',
                                      size: f,
                                      weight: 'medium',
                                      variant: 'span',
                                      title: J,
                                      children: q,
                                  }),
                              })
                            : G.link
                              ? (0, a.jsx)(g.N, {
                                    onClick: et,
                                    className: N().albumLink,
                                    href: G.link.href,
                                    'aria-label': X,
                                    title: J,
                                    'data-test-id': c.Kq.track.TRACK_TITLE,
                                    children: ei(),
                                })
                              : ei({ 'data-test-id': c.Kq.track.TRACK_TITLE }),
                    ),
                    er = (0, n.useMemo)(() => +!!R, [R]);
                return (0, a.jsx)('div', {
                    className: (0, r.$)(
                        N().root,
                        { [N().root_disabled]: !s.isAvailableForInteraction, [N().root_disliked]: s.isDisliked && !O, [N().root_withSecondaryColor]: I },
                        t,
                    ),
                    children: (0, a.jsxs)('div', {
                        className: N().metaContainer,
                        children: [
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(N().titleContainer, { [N().titleContainer_withVersion]: s.version }, i),
                                children: [
                                    (0, a.jsxs)(m.t, {
                                        className: (0, r.$)(N().text, w),
                                        type: 'entity',
                                        size: f,
                                        weight: 'medium',
                                        variant: 'div',
                                        lineClamp: 1,
                                        children: [
                                            M,
                                            ea,
                                            G.version &&
                                                (0, a.jsxs)(m.t, {
                                                    className: (0, r.$)(N().text, N().version),
                                                    type: 'entity',
                                                    size: f,
                                                    weight: 'medium',
                                                    variant: 'span',
                                                    title: Q,
                                                    'data-test-id': c.Kq.track.TRACK_VERSION,
                                                    children: ['\xa0', G.version],
                                                }),
                                        ],
                                    }),
                                    G.explicitMark &&
                                        (0, a.jsx)(x.N, {
                                            containerClassName: N().explicitMarkContainer,
                                            getDescriptionTexts: s.getDescriptionTexts,
                                            size: j,
                                            variant: G.explicitMark,
                                            className: N().explicitMark,
                                            trackId: s.id,
                                        }),
                                    U,
                                ],
                            }),
                            G.artists.length > 0 &&
                                (0, a.jsx)(_.i, {
                                    className: (0, r.$)(N().text, { [N().artists]: R }, y, w),
                                    withAllArtistsTitle: L,
                                    linkClassName: (0, r.$)(N().text, N().link),
                                    captionClassName: (0, r.$)(N().text, N().artistCaption),
                                    artists: G.artists,
                                    withLink: G.withArtistLink,
                                    lineClamp: er,
                                    captionSize: f,
                                    withContextMenu: W,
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
            var a = i(88800),
                r = i(53548),
                s = i(17392),
                n = i(24767),
                l = i(15526),
                o = i.n(l);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [l, c] = (0, r.useState)(null);
                if (
                    ((0, r.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    l)
                )
                    return l.map((e, t) =>
                        (0, a.jsx)(
                            n.t,
                            {
                                className: o().descriptionTextItem,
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
        21064: (e, t, i) => {
            'use strict';
            i.d(t, { ChartTracksPage: () => D });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(80822),
                c = i(94394),
                d = i(37848),
                u = i(31266),
                m = i(17392),
                _ = i(18593),
                p = i(1952),
                h = i(97674),
                C = i(14847),
                v = i(69630),
                x = i(52309),
                g = i(64284),
                k = i(98427),
                A = i(84384),
                b = i(46422),
                T = i(44230),
                N = i(37670),
                S = i(6668),
                I = i(34961),
                f = i(53892),
                j = i(72288),
                L = i(98904),
                w = i(60266),
                y = i(93317),
                O = i(79418),
                E = i(76541),
                R = i(21341),
                P = i(26658),
                M = i.n(P);
            let D = (0, s.PA)(() => {
                let { formatMessage: e } = (0, l.A)(),
                    { tracksSubPage: t } = (0, I.s)(f.n.CHART),
                    {
                        settings: { isMobile: i },
                    } = (0, j.g)(),
                    s = (0, b.W)(),
                    { contentScrollRef: P, setContentScrollRef: D } = (0, T.g)(),
                    B = (0, S.w)(),
                    { from: z } = (0, A.f)({ pageId: k.b.CHART });
                (0, N.J)(t.isResolved);
                let U = t.isLoading || !t.playlistMeta,
                    W = U ? E.H : t.items.length,
                    F = (0, n.useCallback)(
                        (e) => {
                            let i = t.items[e],
                                r = t.playlistMeta;
                            return i && r && !U
                                ? (0, a.jsx)(c.B, {
                                      objectType: o.DomainObjectType.Track,
                                      objectId: i.id,
                                      objectPosX: 1,
                                      objectPosY: e + 1,
                                      children: (0, a.jsx)(x.Q, {
                                          track: i,
                                          playContextParams: B(e, {
                                              contextData: { type: _.K.Playlist, meta: { id: ''.concat(r.uid, ':').concat(r.kind) }, from: z },
                                              queueParams: { index: e, entityId: i.id },
                                              loadContextMeta: !0,
                                          }),
                                      }),
                                  })
                                : (0, a.jsx)(R.r, { isActive: !0, className: M().shimmerItem });
                        },
                        [z, B, U, t.items, t.playlistMeta],
                    ),
                    $ = (0, n.useMemo)(() => ({ Footer: () => (0, a.jsx)(w.A, { children: (0, a.jsx)(L.w, { className: M().footer }) }) }), []),
                    K = (0, n.useMemo)(
                        () =>
                            t.title
                                ? (0, a.jsx)(h.t, { id: 'collection-artists-header', variant: 'h1', weight: 'bold', size: 'xl', lineClamp: 1, children: t.title })
                                : (0, a.jsx)(p.W, { className: M().shimmerTitle, radius: 'l' }),
                        [t.title],
                    );
                return (t.isNeededToLoad && (0, n.use)(t.getTracks()), t.isRejected)
                    ? (0, a.jsx)(C.SomethingWentWrong, {})
                    : (0, a.jsx)(d.a, {
                          shouldTrackIncomingDeeplink: !0,
                          pageId: o.AppScreen.PlaylistListScreen,
                          pageIdForFrom: k.b.CHART,
                          children: (0, a.jsx)(v.h, {
                              scrollElement: P,
                              ...(t.title && { outerTitle: t.title }),
                              children: (0, a.jsxs)('div', {
                                  className: M().root,
                                  'data-test-id': m.Xk.chart.CHART_PAGE,
                                  children: [
                                      (0, a.jsx)(y.Y, { variant: y.V.TEXT, withForwardControl: !1, withBackwardControl: s.canBack, children: K }),
                                      (0, a.jsx)(u.F, {
                                          blockId: g.U.TRACK_LIST,
                                          blockType: g.U.TRACK_LIST,
                                          blockPosX: 1,
                                          blockPosY: 1,
                                          objectsCount: t.items.length,
                                          children: (0, a.jsx)(O.$, {
                                              className: (0, r.$)(M().scrollContainer, M().important),
                                              listClassName: M().content,
                                              customComponents: $,
                                              totalCount: W,
                                              initialItemCount: W,
                                              itemContentCallback: F,
                                              debounceDurationInMs: 300,
                                              handleRef: D,
                                              context: { listAriaLabel: e({ id: 'entity-names.chart-tracks-list' }) },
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
        21341: (e, t, i) => {
            'use strict';
            i.d(t, { r: () => p });
            var a = i(88800),
                r = i(65724),
                s = i(19696),
                n = i(1952),
                l = i(3099),
                o = i.n(l);
            let c = (e) => {
                let { isActive: t, className: i } = e;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(o().root, i),
                    children: [
                        (0, a.jsx)(n.W, { isActive: t, className: (0, r.$)(o().position, o().positionShimmer), radius: 'l' }),
                        (0, a.jsx)(s.t, { 'aria-hidden': !0, variant: 'chartSame', size: 'xxs', className: (0, r.$)(o().progress, o().progress_same) }),
                    ],
                });
            };
            var d = i(98644),
                u = i(93015),
                m = i(26658),
                _ = i.n(m);
            let p = (e) => {
                let { isActive: t, className: i } = e;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(_().chartTrackShimmer, i),
                    children: [
                        (0, a.jsx)(c, { isActive: t, className: _().chartCell }),
                        (0, a.jsx)(u.D, { isActive: t, className: _().trackShimmer, variant: d.X.PLAYLIST }),
                    ],
                });
            };
        },
        24548: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            let a = { delay: { open: 1e3, close: 0 } };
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
        30049: (e, t, i) => {
            'use strict';
            i.d(t, { ChartTracksPageSuspenseLoader: () => k });
            var a = i(88800),
                r = i(65724),
                s = i(53548),
                n = i(50987),
                l = i(1952),
                o = i(69630),
                c = i(46422),
                d = i(44230),
                u = i(72288),
                m = i(98904),
                _ = i(60266),
                p = i(93317),
                h = i(79418),
                C = i(76541),
                v = i(21341),
                x = i(26658),
                g = i.n(x);
            let k = () => {
                let { formatMessage: e } = (0, n.A)(),
                    {
                        settings: { isMobile: t },
                    } = (0, u.g)(),
                    i = (0, c.W)(),
                    { contentScrollRef: x, setContentScrollRef: k } = (0, d.g)(),
                    A = (0, s.useCallback)(() => (0, a.jsx)(v.r, { isActive: !0, className: g().shimmerItem }), []),
                    b = (0, s.useMemo)(() => ({ Footer: () => (0, a.jsx)(_.A, { children: (0, a.jsx)(m.w, { className: g().footer }) }) }), []);
                return (0, a.jsx)(o.h, {
                    scrollElement: x,
                    children: (0, a.jsxs)('div', {
                        className: g().root,
                        children: [
                            (0, a.jsx)(p.Y, {
                                variant: p.V.TEXT,
                                withForwardControl: !1,
                                withBackwardControl: i.canBack,
                                children: (0, a.jsx)(l.W, { className: g().shimmerTitle, radius: 'l' }),
                            }),
                            (0, a.jsx)(h.$, {
                                className: (0, r.$)(g().scrollContainer, g().important),
                                listClassName: g().content,
                                customComponents: b,
                                totalCount: C.H,
                                initialItemCount: C.H,
                                itemContentCallback: A,
                                debounceDurationInMs: 300,
                                handleRef: k,
                                context: { listAriaLabel: e({ id: 'entity-names.chart-tracks-list' }) },
                                isMobileLayout: t,
                                useWindowScroll: t,
                            }),
                        ],
                    }),
                });
            };
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => r });
            var a = i(67174);
            let r = (e) => (0, a.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => s });
            var a = i(53548);
            i(30282);
            var r = i(58390);
            let s = (e) => {
                let t = (0, r.usePathname)(),
                    [i, s] = (0, a.useState)(!1);
                ((0, a.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, a.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), s(!0));
                    }, [e, i, t]));
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => g });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(80822),
                o = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                _ = i(15757),
                p = i(24767),
                h = i(78940),
                C = i(72288),
                v = i(80932),
                x = i.n(v);
            let g = (0, s.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: s } = (0, C.g)(),
                    v = (0, h.Z)(t.url),
                    k = (0, o.S)(),
                    A = (0, n.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, a.jsx)(g, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    b = (0, d.c)((e) => {
                        (s.isOpened && s.close(), k({ to: l.AppScreen.ArtistScreen }), v(e));
                    });
                return (0, a.jsxs)(a.Fragment, {
                    children: [
                        (0, a.jsxs)(m.Dr, {
                            className: (0, r.$)(x().root, i),
                            onClick: b,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, a.jsx)(_.t, {
                                    radius: 'round',
                                    className: x().cover,
                                    children: (0, a.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: x().image }),
                                }),
                                (0, a.jsx)(p.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        A,
                    ],
                });
            });
        },
        41867: (e) => {
            e.exports = { downloadingProgress: 'TrackDownloadControl_downloadingProgress__wNg2W', progress: 'TrackDownloadControl_progress__K_OhO' };
        },
        43443: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => p });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(88333),
                d = i(19696),
                u = i(24767),
                m = i(3099),
                _ = i.n(m);
            let p = (0, s.PA)((e) => {
                let {
                        progress: t,
                        withIcon: i,
                        withCrownIcon: s,
                        position: m,
                        weight: p = 'normal',
                        isDisliked: h,
                        isDisabled: C,
                        className: v,
                        positionClassName: x,
                    } = e,
                    { formatMessage: g } = (0, l.A)(),
                    k = t || i,
                    A = (0, n.useMemo)(() => {
                        if (s) return 'crown';
                        switch (t) {
                            case c._.UP:
                                return 'chartUp';
                            case c._.DOWN:
                                return 'chartDown';
                            case c._.NEW:
                                return 'chartNew';
                            default:
                                return 'chartSame';
                        }
                    }, [t, s]),
                    b = (0, n.useMemo)(() => {
                        switch (t) {
                            case c._.UP:
                                return g({ id: 'entity-names.chart-up' });
                            case c._.DOWN:
                                return g({ id: 'entity-names.chart-down' });
                            case c._.NEW:
                                return g({ id: 'entity-names.chart-new' });
                            default:
                                return g({ id: 'entity-names.chart-same' });
                        }
                    }, [g, t]),
                    T = s ? 'crown' : t;
                return (0, a.jsxs)('div', {
                    className: (0, r.$)(_().root, v),
                    'data-test-id': o.OA.chart.CHART_PROGRESS,
                    children: [
                        (0, a.jsx)(u.t, {
                            variant: 'div',
                            weight: p,
                            type: 'entity',
                            size: 'm',
                            className: (0, r.$)(_().position, x, { [_().position_disliked]: h, [_().position_disabled]: C }),
                            'data-test-id': o.OA.chart.CHART_PROGRESS_POSITION,
                            children: m,
                        }),
                        k &&
                            (0, a.jsx)(d.t, {
                                variant: A,
                                size: 'xxs',
                                'aria-label': b,
                                className: (0, r.$)(_().progress, _()['progress_'.concat(T)], { [_().progress_disliked]: h, [_().progress_disabled]: C }),
                                'data-test-id': o.OA.chart.CHART_PROGRESS_ICON,
                            }),
                    ],
                });
            });
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var a = i(88800),
                r = i(84961),
                s = i(17392),
                n = i(19696),
                l = i(42551),
                o = i(108),
                c = i(72288);
            let d = (0, r.PA)((e) => {
                let { isLiked: t, onClick: i, className: r, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: _ } = (0, c.g)(),
                    p = t ? 'liked' : 'like',
                    h = (0, o.$)(t, u);
                return (0, a.jsx)(l.Dr, {
                    className: r,
                    onClick: i,
                    icon: (0, a.jsx)(n.t, { className: d, variant: p, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !_.isAuthorized,
                    'data-test-id': s.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
                    children: h,
                });
            });
        },
        47580: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = (e) => e.map((e) => e.name).join(', ');
        },
        48468: (e) => {
            e.exports = {
                tooltipContent: 'SeparatedArtistsWithContextMenuDesktop_tooltipContent___PtDD',
                artistItem: 'SeparatedArtistsWithContextMenuDesktop_artistItem__Ggo_W',
            };
        },
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => a });
            let a = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        52309: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => C });
            var a = i(88800),
                r = i(84961),
                s = i(53548),
                n = i(17392),
                l = i(43443),
                o = i(39079),
                c = i(72288),
                d = i(39267),
                u = i(73805),
                m = i(15232),
                _ = i(56712),
                p = i(4683),
                h = i.n(p);
            let C = (0, r.PA)((e) => {
                var t, i;
                let { track: r, playContextParams: p } = e,
                    C = (0, o.D)({ playContextParams: p, entityId: r.entityId }),
                    {
                        settings: { isMobile: v },
                    } = (0, c.g)(),
                    x = (0, s.useCallback)(
                        (e) =>
                            (0, a.jsx)(d.q, {
                                hasContentRestrictionModalAccess: r.isAvailable && r.isRestrictedByContentSettings,
                                isAvailable: r.isAvailableForInteraction,
                                isDisliked: r.isDisliked,
                                coverUri: r.coverUri,
                                title: r.title,
                                className: h().playButtonCell,
                                radius: 'xs',
                                ...e,
                            }),
                        [r],
                    );
                return (0, a.jsx)(_.C, {
                    track: r,
                    meta: (0, a.jsx)(m.j, { withArtistLink: !v, track: r }),
                    beforeBlock: (0, a.jsx)(l.t, {
                        withIcon: !0,
                        className: h().chartCell,
                        progress: null == (t = r.chart) ? void 0 : t.progress,
                        position: null == (i = r.chart) ? void 0 : i.position,
                        isDisliked: r.isDisliked,
                        isDisabled: !r.isAvailableForInteraction,
                    }),
                    playButtonCellRender: x,
                    controls: (0, a.jsx)(u.Q, { track: r, className: h().controlsBarCell }),
                    ...C,
                    'data-test-id': n.Kq.track.TRACK_CHART,
                });
            });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var a = i(88800),
                r = i(53548),
                s = i(50987),
                n = i(17392),
                l = i(31006),
                o = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: r,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: _,
                            iconClassName: p,
                            className: h,
                            forwardRef: C,
                            style: v,
                            children: x,
                        } = e,
                        { formatMessage: g } = (0, s.A)(),
                        k = g({ id: 'trailer.button-aria-label' });
                    return (0, a.jsx)(l.t, {
                        className: h,
                        color: 'secondary',
                        radius: d,
                        size: r,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': k,
                        onClick: _,
                        ref: C,
                        icon: (0, a.jsx)(o.t, { variant: 'trailer', size: u, className: p }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: v,
                        'data-test-id': n.S7.TRAILER_BUTTON,
                        children: x,
                    });
                },
                u = (0, r.forwardRef)((e, t) => (0, a.jsx)(d, { forwardRef: t, ...e }));
        },
        56712: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => T });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(84807),
                o = i(52104),
                c = i(18755),
                d = i(70471),
                u = i(5407),
                m = i(9618),
                _ = i(4795),
                p = i(55693),
                h = i(27277),
                C = i(72288),
                v = i(8990),
                x = i(50987),
                g = i(47580),
                k = i(95993),
                A = i(27157),
                b = i.n(A);
            let T = (0, s.PA)((e) => {
                var t;
                let {
                        className: i,
                        track: s,
                        meta: A,
                        beforeBlock: T,
                        controls: N,
                        playButtonCellRender: S,
                        withLightning: I,
                        isPlaying: f,
                        isCurrent: j,
                        togglePlay: L,
                        restartPlay: w,
                        onPlayClick: y,
                        playButtonIconSize: O,
                        skipFreemiumCloseListeningPaywall: E = !1,
                        ...R
                    } = e,
                    { shouldShowBuySubscriptionModal: P, showBuySubscriptionModal: M } = (0, m.q)(),
                    {
                        track: D,
                        fullscreenPlayer: B,
                        settings: { isMobile: z },
                        album: U,
                        albumCPA: { isPlusCPAPlayerBarEnabled: W },
                        paywall: { modal: F },
                    } = (0, C.g)(),
                    $ = (0, l.D)(),
                    K = (0, o.g)(),
                    Y = (0, u.P)(),
                    H = ((e) => {
                        let { track: t, withLightning: i } = e,
                            { formatMessage: a } = (0, x.A)();
                        return ((e, t, i) => {
                            var a;
                            let { withLightning: r, isAvailable: s = e.isAvailable } = t,
                                n = (0, g.j)(null != (a = e.artists) ? a : []);
                            return s
                                ? [n, e.title, e.version, r && i({ id: 'entity-names.popular-among-users' })].filter(Boolean).join(' ')
                                : ''
                                      .concat(i({ id: 'extra-explicit.play-unavailable' }), ' ')
                                      .concat(n, ' ')
                                      .concat(e.title);
                        })(t, { withLightning: i, isAvailable: t.isAvailableForInteraction }, a);
                    })({ withLightning: I, track: s }),
                    V = ((e) => {
                        let { sonataState: t } = (0, C.g)(),
                            i = t.status === h.MT.LOADING_MEDIA_SOURCE || t.status === h.MT.BUFFERING;
                        if (e && t.entityMeta) {
                            let a = t.entityMeta.entityId;
                            return i && a === e;
                        }
                        return i;
                    })(s.entityId),
                    G = W(U.id, null == (t = U.meta) ? void 0 : t.isNonMusic),
                    q = s.isAvailable && P && !G,
                    X = (0, _.N)(),
                    Z = s.isAvailable && X && !G && !E,
                    J = (0, k.w)({ track: s, callback: L, isCurrent: j }),
                    Q = (0, c.c)(() => {
                        D.open({ trackId: s.id, albumId: s.albumId });
                    }),
                    ee = (0, k.w)({ track: s, callback: Q }),
                    { sendPlaySearchFeedback: et } = (0, p.z)(),
                    [ei, ea] = (0, n.useState)(!1),
                    er = (0, c.c)(() => {
                        if (!Y()) {
                            if (q) return void M();
                            if (Z) return void F.open();
                            (ei || f || (ea(!0), null == et || et()), J(), f || K(), null == y || y(!f));
                        }
                    }),
                    es = (0, c.c)(() => {
                        if (f) return void w();
                        er();
                    }),
                    en = (0, c.c)((e) => {
                        if (!s.isAvailable && !s.hasModalAccess) {
                            (P && s.isAvailableOnlyForPlus && M(), X && s.isAvailableOnlyForPlus && F.open());
                            return;
                        }
                        if (q) return void M();
                        let t = !z && (2 === e.detail || (1 === e.detail && s.hasTrackLink && !B.isOpened));
                        return Z && !t
                            ? void F.open()
                            : ((0, d.P)(e, b().ripple), z)
                              ? void er()
                              : 2 === e.detail
                                ? void es()
                                : void (1 === e.detail && s.hasTrackLink && !B.isOpened && (ee(), Z && F.open()));
                    }),
                    el = null == S ? void 0 : S({ onPlayButtonClick: er, isPlaying: f, isCurrent: j, isLoading: V, playButtonIconSize: O });
                return (0, a.jsxs)(v.C, {
                    ref: $,
                    'aria-label': H,
                    // for PulseSync: BEGIN publish the track ID on the native track DOM element for addons
                    'data-pulsesync-track-id': s.id,
                    // for PulseSync: END publish the track ID on the native track DOM element for addons
                    onClick: en,
                    className: (0, r.$)(b().root, { [b().root_disabled]: !s.isAvailableForInteraction, [b().root_current]: j && z }, i),
                    ...R,
                    children: [T, el, A, N],
                });
            });
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => p });
            var a = i(53548),
                r = i(80822),
                s = i(78299),
                n = i(97342),
                l = i(98708),
                o = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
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
                _ = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                p = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, l.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, o.g)(),
                        { screen: d, block: u, object: p, tab: h } = (0, c.j)(),
                        C = null == d ? void 0 : d.pageIdForFrom,
                        v = null == d ? void 0 : d.pageId,
                        { tabId: x, tabPos: g, isTabSelectedByDefault: k } = null != h ? h : {},
                        { blockId: A, blockType: b, blockPosX: T, blockPosY: N, objectsCount: S } = null != u ? u : {},
                        { objectType: I, objectId: f, objectPosX: j, objectPosY: L } = null != p ? p : {},
                        w = null == d ? void 0 : d.skeletonId;
                    return (0, a.useCallback)(
                        (e, a) => {
                            if (t && void 0 !== i && C)
                                if (_.some((e) => e === C)) {
                                    if (void 0 === b || void 0 === A || void 0 === I || void 0 === f) return;
                                    let e = m[C];
                                    if (!e) return;
                                    let a = {
                                        hash: i,
                                        pageId: e,
                                        tabId: x,
                                        tabPos: g,
                                        entityType: b,
                                        entityId: A,
                                        entityPosX: T,
                                        entityPosY: N,
                                        isTabSelectedByDefault: k,
                                        objectsCount: S,
                                        objectType: I,
                                        objectId: f,
                                        objectPosX: j,
                                        objectPosY: L,
                                        from: e,
                                        to: r.AppScreen.TrailerScreen,
                                    };
                                    if ((w && (a.skeletonId = w), Object.values(a).some((e) => void 0 === e))) return;
                                    (0, s.QS)(t, a);
                                } else {
                                    if (!v) return;
                                    let s = { hash: i, pageId: v, mainObjectType: e, mainObjectId: a, from: v, to: r.AppScreen.TrailerScreen };
                                    if (Object.values(s).some((e) => void 0 === e)) return;
                                    (0, n.Mu)(t, s);
                                }
                        },
                        [A, T, N, b, i, k, t, f, j, L, I, S, C, v, w, x, g],
                    );
                });
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var a = i(88800),
                r = i(61013),
                s = i(84961),
                n = i(53548),
                l = i(5332),
                o = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: a } = e,
                        r = 0.6 * t.clientHeight;
                    return i + (a ? 60 : 76) >= t.offsetTop + r;
                },
                u = (0, s.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: s = '', headerElement: u, headerThreshold: m, shouldHideHeader: _ } = e,
                        [p, h] = (0, n.useState)(s),
                        [C, v] = (0, n.useState)(null),
                        [x, g] = (0, n.useState)(null),
                        [k, A] = (0, n.useState)(null),
                        [b, T] = (0, n.useState)(!1),
                        [N, S] = (0, n.useState)(!1),
                        [I, f] = (0, n.useState)(!1),
                        [j, L] = (0, n.useState)(!1),
                        {
                            settings: { isMobile: w },
                        } = (0, o.g)();
                    (0, n.useLayoutEffect)(() => {
                        h(s);
                    }, [s]);
                    let y = (0, n.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let a = (e) => {
                            (f(e > t),
                                _ && L(e > 30),
                                (null == C ? void 0 : C.current) && T(d({ element: null == C ? void 0 : C.current, scrollTop: e, isMobile: w })),
                                (null == x ? void 0 : x.current) && S(d({ element: null == x ? void 0 : x.current, scrollTop: e, isMobile: w })));
                        };
                        w ? a(window.scrollY) : i && a(i.scrollTop);
                    }, [m, u, w, _, C, x, i]);
                    (0, n.useEffect)(() => {
                        w ? 0 === window.scrollY && f(!1) : (i && 0 !== i.scrollTop) || f(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, w]);
                    let O = (0, n.useMemo)(() => (w ? { onScroll: (0, r.A)(y, 200) } : { onScroll: (0, r.A)(y, 200), elementRef: i }), [y, i, w]);
                    (0, l.L)(O);
                    let E = (0, n.useMemo)(
                        () => ({
                            title: p,
                            setTitle: h,
                            titleElement: C,
                            scrollElement: w ? null : i,
                            setTitleElement: v,
                            childElement: x,
                            setChildElement: g,
                            child: k,
                            setChild: A,
                            isScrolledChild: N,
                            isScrolledTitle: b,
                            isScrolling: I,
                            isHeaderHidden: j,
                        }),
                        [p, b, C, i, I, w, k, x, N, j],
                    );
                    return (0, a.jsx)(c.B.Provider, { value: E, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        73805: (e, t, i) => {
            'use strict';
            i.d(t, { Q: () => R });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(80822),
                c = i(17392),
                d = i(18755),
                u = i(19696),
                m = i(24792),
                _ = i(24767),
                p = i(42174),
                h = i(31006);
            let C = (e) => {
                let { className: t, variant: i = 'text', onClick: r, iconClassName: s, iconSize: o, size: d = 's', ariaLabel: m } = e,
                    { formatMessage: _ } = (0, l.A)(),
                    p = null != m ? m : _({ id: 'play-queue.delete-from-queue' }),
                    C = (0, n.useCallback)(
                        (e) => {
                            (null == r || r(), e.stopPropagation());
                        },
                        [r],
                    );
                return (0, a.jsx)(h.t, {
                    className: t,
                    withRipple: !1,
                    variant: i,
                    size: d,
                    radius: 'round',
                    'aria-label': p,
                    onClick: C,
                    icon: (0, a.jsx)(u.t, { size: o, className: s, variant: 'bucket' }),
                    'data-test-id': c.OA.track.REMOVE_BUTTON,
                });
            };
            var v = i(5407),
                x = i(57934),
                g = i(55693),
                k = i(72288),
                A = i(49738),
                b = i(56446),
                T = i(64546),
                N = i(29831),
                S = i(30123),
                I = i(54965),
                f = i(11534),
                j = i(82092),
                L = i.n(j),
                w = i(79262),
                y = i(41867),
                O = i.n(y);
            let E = (0, s.PA)((e) => {
                    let { track: t } = e,
                        { formatMessage: i } = (0, l.A)();
                    return t.isDownloaded
                        ? (0, a.jsx)(u.t, {
                              size: 'xxs',
                              variant: 'downloaded',
                              'aria-label': i({ id: 'offline.track-downloaded' }),
                              'data-test-id': c.Kq.track.DOWNLOADED_TRACK_ICON,
                          })
                        : t.isDownloading
                          ? (0, a.jsx)(w.A, { value: t.downloadingProgress, size: 16, className: O().downloadingProgress, progressBarClassName: O().progress })
                          : null;
                }),
                R = (0, s.PA)((e) => {
                    var t;
                    let {
                            className: i,
                            track: s,
                            withLightning: h,
                            ignoreDislikedStyles: j,
                            onLikeClick: w,
                            onContextMenuLike: y,
                            onContextMenuDislike: O,
                            utmLink: R,
                            withSecondaryColor: P,
                            handleRemove: M,
                            withTrailer: D = !0,
                            likeIconSize: B = 'xxs',
                            removeButtonAriaLabel: z,
                            hideControls: U,
                        } = e,
                        { user: W, trailer: F } = (0, k.g)(),
                        { formatMessage: $ } = (0, l.A)(),
                        { sendLikeSearchFeedback: K } = (0, g.z)(),
                        [Y, H] = (0, n.useState)(!1),
                        [V, G] = (0, n.useState)(!1),
                        q = (0, v.P)(),
                        X = (0, p.K)(s),
                        {
                            duration: Z,
                            lightning: J,
                            ugc: Q,
                        } = ((e, t, i) => {
                            var a;
                            let { withLightning: r, isUGC: s } = t,
                                n = ((e) =>
                                    'number' != typeof e
                                        ? null
                                        : ((e) => {
                                              let t = Math.round((e || 0) / S.k7);
                                              return (0, I.E)(t);
                                          })(e))(e.durationMs);
                            return {
                                duration: null !== n ? { text: n, ariaLabel: (0, N.j)(Math.round((null != (a = e.durationMs) ? a : 0) / 1e3), i) } : null,
                                lightning: r ? { label: i({ id: 'entity-names.popular-among-users' }) } : null,
                                ugc: s ? { label: i({ id: 'ugc.track-description' }) } : null,
                            };
                        })(s, { withLightning: h, isUGC: s.isUGC }, $),
                        ee = (0, x.F)(),
                        et = W.hasPlus,
                        ei = !s.isRemoved && s.isAvailableForInteraction && !U,
                        ea = (0, d.c)(async () => {
                            (Y || s.isLiked || (H(!0), null == K || K()), await X(), null == w || w(s.isLiked));
                        }),
                        er = (0, d.c)((e) => {
                            e.stopPropagation();
                        }),
                        es = (0, d.c)((e) => {
                            if ((e.stopPropagation(), q())) return void e.preventDefault();
                            (F.openTrackTrailer(s.id), ee(o.DomainObjectType.Track, s.id));
                        }),
                        en = (0, n.useMemo)(() => {
                            if (ei)
                                return (0, a.jsx)('div', {
                                    onClick: er,
                                    children: (0, a.jsx)(f._, {
                                        track: s,
                                        open: V,
                                        onOpenChange: G,
                                        placement: 'bottom',
                                        icon: (0, a.jsx)(u.t, { size: 'xs', variant: 'more' }),
                                        size: 'xs',
                                        utmLink: R,
                                        className: (0, r.$)(L().contextMenu, { [L().contextMenu_visible]: V }),
                                        handleRemove: M,
                                        withTrailer: D,
                                        onLikeAccepted: y,
                                        onDislikeAccepted: O,
                                        'data-test-id': c.Kq.track.TRACK_CONTEXT_MENU_BUTTON,
                                    }),
                                });
                        }, [er, M, V, ei, D, s, R, y, O]);
                    return (0, a.jsxs)('div', {
                        className: (0, r.$)(L().root, L().controls, i, {
                            [L().controls_dislikedControls]: s.isDisliked,
                            [L().controls_dislikedColors]: s.isDisliked && !j,
                            [L().controls_disabled]: !s.isAvailableForInteraction,
                            [L().root_withSecondaryColor]: P,
                        }),
                        children: [
                            J && (0, a.jsx)(u.t, { 'aria-label': J.label, size: 'xxs', className: L().lightning, variant: 'lightning' }),
                            Q &&
                                (0, a.jsxs)(m.m, {
                                    placement: 'bottom',
                                    offsetOptions: 8,
                                    children: [
                                        (0, a.jsx)(u.t, {
                                            'aria-label': Q.label,
                                            size: 'xxs',
                                            className: L().ugcIcon,
                                            variant: 'eye_crossed',
                                            'data-test-id': c.Kq.track.UGC_TRACK_ICON,
                                        }),
                                        (0, a.jsx)(m.Z, { children: Q.label }),
                                    ],
                                }),
                            et && (0, a.jsx)('div', { className: (0, r.$)(L().item, L().downloadIcon), children: (0, a.jsx)(E, { track: s }) }),
                            M && !U && (0, a.jsx)(C, { size: 'xs', iconSize: 'xxs', className: (0, r.$)(L().item, L().removeButton), onClick: M, ariaLabel: z }),
                            ei &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(A.c, {
                                        size: 'xs',
                                        iconSize: B,
                                        className: (0, r.$)(L().item, L().likeIcon),
                                        isLiked: s.isLiked,
                                        onClick: ea,
                                        disabled: !W.isAuthorized,
                                    }),
                                }),
                            (null == (t = s.trailer) ? void 0 : t.isAvailable) &&
                                s.isAvailableForInteraction &&
                                (0, a.jsx)(T.WithOffline, {
                                    fallback: (0, a.jsx)(b.k, {
                                        className: (0, r.$)(L().item, L().trailerIcon),
                                        iconSize: 'xs',
                                        variant: 'text',
                                        onClick: es,
                                        withRipple: !1,
                                    }),
                                }),
                            (0, a.jsxs)('div', {
                                className: (0, r.$)(L().item, L().contextMenuWrapper),
                                children: [
                                    null !== Z &&
                                        (0, a.jsx)(_.t, {
                                            variant: 'span',
                                            className: (0, r.$)(L().duration, { [L().duration_hidden]: V && ei }),
                                            type: 'entity',
                                            size: 'm',
                                            weight: 'medium',
                                            'aria-label': Z.ariaLabel,
                                            role: 'text',
                                            'data-test-id': c.Kq.track.TRACK_DURATION,
                                            children: (0, a.jsx)('span', { 'aria-hidden': 'true', children: Z.text }),
                                        }),
                                    en,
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
            var a = i(53548),
                r = i(52150);
            function s() {
                return (0, a.useContext)(r.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => h });
            var a = i(88800),
                r = i(65724),
                s = i(84961),
                n = i(53548),
                l = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                _ = i(17332),
                p = i.n(_);
            let h = (0, s.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: s, containerClassName: _, variant: h,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: C = 'xxxs',
                    ...v
                } = e,
                    { formatMessage: x } = (0, l.A)(),
                    {
                        settings: { isMobile: g },
                    } = (0, u.g)(),
                    [k, A] = (0, n.useState)(null);
                (0, n.useEffect)(() => {
                    i && i().then(A);
                }, [i, s]);
                let {
                    iconVariant: b,
                    descriptionText: T,
                    isTooltipEnabled: N,
                    ariaLabel: S,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: a, isMobile: r } = e,
                        s = (null == a ? void 0 : a.join('\n')) || '';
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
                        isTooltipEnabled: !!(null == a ? void 0 : a.length) && !r,
                        ariaLabel: s.length > 0 ? s : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: h, descriptionTexts: k, isMobile: g }, x);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = h === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${C})`, height: `var(--ym-icon-size-${C})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, a.jsx)(m.k, {
                    description: T,
                    placement: 'bottom-start',
                    enabled: N,
                    children: (0, a.jsx)('span', {
                        className: _,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, a.jsxs)('svg', {
                                      className: (0, r.$)(p().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': S,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, a.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, a.jsx)('text', {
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
                                : (0, a.jsx)(c.t, {
                                      className: (0, r.$)(p().explicitMark, t),
                                      'aria-label': S,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : b,
                                      size: resolvedIcon ? resolvedIcon.size : C,
                                      style: iconStyle,
                                      ...v,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => h });
            var a = i(88800),
                r = i(50987),
                s = i(18755),
                n = i(87762),
                l = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                _ = i(19388),
                p = i(96295);
            let h = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: h },
                    } = (0, c.g)(),
                    { formatMessage: C } = (0, r.A)(),
                    { notify: v } = (0, o.l)(),
                    x = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, n] = (0, m.useState)(!1),
                            { formatMessage: h } = (0, r.A)();
                        return (0, s.c)(async (r) => {
                            let { album: s, withLink: o = !0, withNotification: c = !0 } = r;
                            if (i) return;
                            let m = { ...(0, u.HO)(s), url: s.url, isLiked: !s.isLiked };
                            n(!0);
                            let C = await s.toggleLike();
                            if ((n(!1), !c)) return;
                            let v = t.isOpened;
                            C === _.f.OK
                                ? e((0, a.jsx)(p.T, { withLink: o, album: m }), { containerId: v ? l.u.FULLSCREEN_INFO : l.u.INFO })
                                : e((0, a.jsx)(d.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: v ? l.u.FULLSCREEN_ERROR : l.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: g } = (0, n.T)();
                return (0, s.c)(async () => {
                    if (e)
                        return h({ pageAlbumId: g, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? x({ album: e })
                              : void v((0, a.jsx)(d.h, { error: C({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l.u.ERROR });
                });
            };
        },
        93015: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => h });
            var a = i(88800),
                r = i(98644),
                s = i(65724),
                n = i(53548),
                l = i(50987),
                o = i(1952),
                c = i(13797),
                d = i.n(c);
            let u = (e) => {
                let { isActive: t, className: i } = e,
                    { formatMessage: r } = (0, l.A)(),
                    c = (0, n.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                return (0, a.jsxs)('div', {
                    'aria-label': c,
                    'aria-live': t ? 'polite' : 'off',
                    'aria-busy': t,
                    className: (0, s.$)(d().root, i),
                    children: [
                        (0, a.jsxs)('div', {
                            className: d().infoContainer,
                            children: [
                                (0, a.jsx)('div', { className: d().coverContainer, children: (0, a.jsx)(o.W, { isActive: t, className: d().cover, radius: 'round' }) }),
                                (0, a.jsx)('div', { className: d().textContainer, children: (0, a.jsx)(o.W, { isActive: t, className: d().title, radius: 'l' }) }),
                            ],
                        }),
                        (0, a.jsx)(o.W, { isActive: t, className: d().action, radius: 'l' }),
                    ],
                });
            };
            var m = i(26835),
                _ = i.n(m);
            let p = (e) => {
                    let { isActive: t, className: i } = e,
                        { formatMessage: r } = (0, l.A)(),
                        c = (0, n.useMemo)(() => r({ id: 'loading-messages.entity-is-loading' }, { entityName: r({ id: 'entity-names.track' }) }), [r]);
                    return (0, a.jsxs)('div', {
                        'aria-label': c,
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        className: (0, s.$)(_().root, i),
                        children: [
                            (0, a.jsxs)('div', {
                                className: _().infoContainer,
                                children: [
                                    (0, a.jsx)(o.W, { isActive: t, className: _().cover, radius: 's' }),
                                    (0, a.jsx)('div', { className: _().textContainer, children: (0, a.jsx)(o.W, { isActive: t, className: _().title, radius: 'l' }) }),
                                ],
                            }),
                            (0, a.jsx)(o.W, { isActive: t, className: _().action, radius: 'l' }),
                        ],
                    });
                },
                h = (e) => {
                    let { isActive: t, variant: i, className: s } = e;
                    switch (i) {
                        case r.X.PLAYLIST:
                            return (0, a.jsx)(p, { isActive: t, className: s });
                        case r.X.ALBUM:
                            return (0, a.jsx)(u, { isActive: t, className: s });
                    }
                };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var a = i(88800),
                r = i(17392),
                s = i(24792),
                n = i(24767),
                l = i(37438),
                o = i.n(l);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: l, placement: d = 'top', children: u } = e;
                    return (0, a.jsxs)(s.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, a.jsx)(s.Z, {
                                className: o().root,
                                'data-test-id': r.S7.TOOLTIP_WITH_TITLE,
                                children: (0, a.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        l && (0, a.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: l }),
                                        (0, a.jsx)(n.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        95993: (e, t, i) => {
            'use strict';
            i.d(t, { w: () => o });
            var a = i(53548),
                r = i(18755),
                s = i(58217),
                n = i(72288),
                l = i(85587);
            let o = (e) => {
                let { track: t, callback: i, disclaimerRejectHandler: o, trackModal: c, isCurrent: d = !1 } = e,
                    {
                        disclaimerModalState: u,
                        modals: { disclaimerModal: m },
                    } = (0, n.g)(),
                    _ = (0, s.l)({ entity: c && !c.isOpened ? null : t, entityType: l.n.TRACK, callback: i, onReject: o, preventDefaultWhenSafe: !1 }),
                    p = (0, r.c)(() => (null == c ? void 0 : c.onClose())),
                    h = m.isOpened && u.type === l.Z.REJECT && u.entityType === l.n.TRACK && u.entityId === (null == t ? void 0 : t.id);
                return (
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && (null == t ? void 0 : t.isLegalRejected) && h && p();
                    }, [null == c ? void 0 : c.isOpened, null == t ? void 0 : t.isLegalRejected, h, p]),
                    (0, a.useEffect)(() => {
                        (null == c ? void 0 : c.isOpened) && _();
                    }, [_, null == c ? void 0 : c.isOpened, t, null == t ? void 0 : t.id, null == t ? void 0 : t.isLegalRejected, null == t ? void 0 : t.isUnsafeLegal]),
                    (0, r.c)((e) => {
                        if (t && !t.isLegalRejected && t.isRestrictedByContentSettings && !d) {
                            (null == e || e.preventDefault(), u.setContentRestriction(t.restrictedContentMark), m.open());
                            return;
                        }
                        _(e);
                    })
                );
            };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => l });
            var a = i(88800),
                r = i(84961),
                s = i(42729),
                n = i(5048);
            let l = (0, r.PA)((e) => {
                let { album: t, closeToast: i, withLink: r } = e,
                    l = (0, n.b)(t.type);
                return (0, a.jsx)(s.O, {
                    closeToast: i,
                    entityVariant: l,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: r,
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5926, 3089, 3418, 692, 1191, 3776, 4119, 7611, 6706, 4771, 4487, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 1924, 9306, 4273, 5200,
                1424, 3317, 5847, 2591, 467, 4147, 763, 2670, 7358,
            ],
            () => e((e.s = 3986)),
        ),
            (_N_E = e.O()));
    },
]);

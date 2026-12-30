(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1528],
    {
        108: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => r });
            var l = i(50987),
                a = i(64485);
            let r = (e, t) => {
                let { formatMessage: i } = (0, l.A)();
                if (e)
                    switch (t) {
                        case a._.AUDIOBOOK:
                            return i({ id: 'non-music.shelf-unsubscribe' });
                        case a._.FAIRY_TALE:
                            return i({ id: 'interface-actions.do-not-like' });
                        default:
                            return i({ id: 'interface-actions.subscribed' });
                    }
                switch (t) {
                    case a._.AUDIOBOOK:
                        return i({ id: 'non-music.shelf-subscribe' });
                    case a._.FAIRY_TALE:
                        return i({ id: 'interface-actions.like' });
                    default:
                        return i({ id: 'interface-actions.subscribe' });
                }
            };
        },
        2955: (e) => {
            e.exports = {
                header: 'CollectionShelfRecentlyPlayed_header__Nx7Cc',
                shelfColumn: 'CollectionShelfRecentlyPlayed_shelfColumn__9xHhf',
                important: 'CollectionShelfRecentlyPlayed_important__HS0GM',
            };
        },
        4795: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => r });
            var l = i(72288),
                a = i(97956);
            let r = () => {
                var e, t;
                let {
                    user: i,
                    settings: { browserInfo: r },
                    experiments: s,
                } = (0, l.g)();
                return (
                    !(null == r ? void 0 : r.isTouch) &&
                    i.isAuthorized &&
                    !i.hasPlus &&
                    (null == (t = s.getExperiment(a.z.WebNextDesktopWebFreemium)) || null == (e = t.value) ? void 0 : e.closeListening) === 'on'
                );
            };
        },
        5048: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => r });
            var l = i(64485),
                a = i(15077);
            let r = (e) => {
                switch (e) {
                    case l._.PODCAST:
                        return a.c.PODCAST;
                    case l._.AUDIOBOOK:
                        return a.c.AUDIOBOOK;
                    case l._.FAIRY_TALE:
                        return a.c.FAIRY_TALE;
                    default:
                        return a.c.ALBUM;
                }
            };
        },
        13946: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => z });
            var l = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                n = i(65840),
                o = i(24792),
                c = i(24548),
                d = i(18755),
                u = i(72288),
                m = i(35994);
            let p = (e, t) => {
                let { withLink: i, separator: l } = t,
                    a = i && !e.various ? (0, m.R)(e.id) : null;
                return { artist: e, name: e.name, separator: l, link: a };
            };
            var h = i(21010),
                _ = i.n(h),
                v = i(17392),
                g = i(24767),
                A = i(91292),
                S = i(50987),
                b = i(80822),
                C = i(7600),
                f = i(78940),
                I = i(55693),
                x = i(58217);
            let T = (0, r.PA)((e) => {
                    let { item: t, linkClassName: i, captionClassName: a, captionSize: r = 'm', allArtistsTitle: s, withCustomTooltip: n, hoverSettings: c } = e,
                        {
                            name: m,
                            link: p,
                            title: h,
                            ariaLabel: _,
                            tooltipText: T,
                            isTooltipEnabled: L,
                            handleNavigate: E,
                        } = ((e) => {
                            var t, i;
                            let { item: l, allArtistsTitle: a, withCustomTooltip: r } = e,
                                { formatMessage: s } = (0, S.A)(),
                                n = ((e, t) => {
                                    let { item: i, allArtistsTitle: l, withCustomTooltip: a } = e,
                                        r = l || i.name;
                                    return {
                                        ...i,
                                        title: a ? void 0 : r,
                                        ariaLabel: i.link ? t({ id: 'entity-names.artist-name' }, { artistName: i.name }) : void 0,
                                        tooltipText: r,
                                        isTooltipEnabled: !l && a,
                                    };
                                })({ item: l, allArtistsTitle: a, withCustomTooltip: r }, s),
                                {
                                    track: o,
                                    settings: { isMobile: c },
                                } = (0, u.g)(),
                                m = (0, f.Z)(null != (i = null == (t = n.link) ? void 0 : t.href) ? i : n.artist.url),
                                { sendNavigateSearchFeedback: p } = (0, I.z)(),
                                h = (0, C.S)(),
                                _ = (0, d.c)((e) => {
                                    (c && o.isOpened && o.close(), m(e));
                                }),
                                v = ((e) => {
                                    let { artist: t, callback: i } = e,
                                        { currentTrackInfo: l, fullscreenPlayer: a, fullscreenVideoPlayer: r } = (0, u.g)(),
                                        { modal: s } = l;
                                    return (0, x.l)({
                                        entity: t,
                                        callback: i,
                                        onBeforeHandle: (e) => {
                                            (null == e || e.stopPropagation(), s.isOpened && (l.reset(), s.close()), a.isOpened && a.close());
                                        },
                                        onAfterHandled: () => {
                                            r.modal.isOpened && r.closeAndReset();
                                        },
                                        preventDefaultWhenSafe: !0,
                                    });
                                })({ artist: n.artist, callback: _ }),
                                g = (0, d.c)((e) => {
                                    (h({ to: b.AppScreen.ArtistScreen }), null == p || p(), v(e));
                                });
                            return { ...n, handleNavigate: g };
                        })({ item: t, allArtistsTitle: s, withCustomTooltip: n });
                    return p
                        ? (0, l.jsx)(A.N, {
                              ...p,
                              'aria-label': _,
                              className: i,
                              onClick: E,
                              title: h,
                              'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                              children: (0, l.jsx)(o.m, {
                                  enabled: L,
                                  offsetOptions: 4,
                                  placement: 'top',
                                  text: T,
                                  hoverSettings: c,
                                  children: (0, l.jsx)(g.t, { variant: 'span', type: 'entity', size: r, weight: 'medium', className: a, children: m }),
                              }),
                          })
                        : (0, l.jsx)(o.m, {
                              enabled: L,
                              offsetOptions: 4,
                              placement: 'top',
                              text: T,
                              hoverSettings: c,
                              children: (0, l.jsx)(g.t, {
                                  variant: 'span',
                                  type: 'entity',
                                  size: r,
                                  weight: 'medium',
                                  className: a,
                                  title: h,
                                  'data-test-id': v.OA.artists.SEPARATED_ARTIST_TITLE,
                                  children: m,
                              }),
                          });
                }),
                L = (e) => {
                    let { group: t, linkClassName: i, captionClassName: a, captionSize: r, allArtistsTitle: n, withCustomTooltip: o, hoverSettings: c } = e;
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            t.primary.separator,
                            (0, l.jsx)(T, {
                                item: t.primary,
                                linkClassName: i,
                                captionClassName: a,
                                captionSize: r,
                                allArtistsTitle: n,
                                withCustomTooltip: o,
                                hoverSettings: c,
                            }),
                            t.decomposed.map((e) =>
                                (0, l.jsxs)(
                                    s.Fragment,
                                    {
                                        children: [
                                            e.separator,
                                            (0, l.jsx)(T, {
                                                item: e,
                                                linkClassName: i,
                                                captionClassName: a,
                                                captionSize: r,
                                                allArtistsTitle: n,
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
            var E = i(74648),
                N = i(59583);
            let k = (e) => {
                let { spoilerArtistsCount: t, spoilerClassName: i, handleOnSpoilerClick: r } = e;
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        ' ',
                        (0, l.jsx)(N.N, {
                            role: 'button',
                            href: '',
                            className: (0, a.$)(_().spoiler, i),
                            onClick: r,
                            rel: 'nofollow',
                            'data-test-id': v.OA.artists.SEPARATED_ARTISTS_SPOILER,
                            children: (0, l.jsx)(E.A, { id: 'entity-names.number-of-more-artists', values: { counter: t } }),
                        }),
                    ],
                });
            };
            var O = i(61013),
                P = i(87819),
                R = i(40634),
                j = i(48468),
                y = i.n(j);
            let D = (0, r.PA)((e) => {
                    let { label: t, artists: i, forwardRef: a } = e;
                    return (0, l.jsxs)(o.m, {
                        enableAriaDescribedby: !1,
                        isFocusEnabled: !1,
                        placement: 'top',
                        hoverSettings: { delay: 200, handleClose: (0, P.iB)({ blockPointerEvents: !0 }) },
                        children: [
                            (0, l.jsx)('div', { ref: a, children: t }),
                            (0, l.jsx)(o.Z, { className: y().tooltipContent, children: i.map((e) => (0, l.jsx)(R.V, { artist: e, className: y().artistItem }, e.id)) }),
                        ],
                    });
                }),
                w = (0, s.forwardRef)((e, t) => (0, l.jsx)(D, { forwardRef: t, ...e }));
            var B = i(42551),
                M = i(70396),
                U = i.n(M);
            let F = (0, r.PA)((e) => {
                    let { label: t, artists: i } = e,
                        { formatMessage: r } = (0, S.A)();
                    return (0, l.jsx)(B.W1, {
                        isMobile: !0,
                        className: (0, a.$)(U().root, U().important),
                        label: t,
                        ariaLabel: r({ id: 'interface-actions.context-menu-artists' }),
                        children: i.map((e) => (0, l.jsx)(R.V, { artist: e }, e.id)),
                    });
                }),
                W = (0, r.PA)((e) => {
                    let { artists: t = [], label: i, labelRef: a } = e,
                        [r, o] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: c },
                        } = (0, u.g)(),
                        m = (0, d.c)(() => {
                            let e = a.current;
                            e && o(e.scrollHeight > e.clientHeight || e.scrollWidth > e.clientWidth);
                        }),
                        p = (0, n.L)(() =>
                            (0, O.A)(() => {
                                m();
                            }, 100),
                        );
                    if (
                        ((0, s.useEffect)(
                            () => (
                                window.addEventListener('resize', p),
                                m(),
                                () => {
                                    window.removeEventListener('resize', p);
                                }
                            ),
                            [p, m],
                        ),
                        (0, s.useEffect)(() => {
                            m();
                        }, [t, m]),
                        0 !== t.length)
                    )
                        return (r || c) && (!c || 1 !== t.length) ? (c ? (0, l.jsx)(F, { artists: t, label: i }) : (0, l.jsx)(w, { artists: t, label: i })) : i;
                }),
                z = (0, r.PA)((e) => {
                    let {
                            className: t,
                            lineClamp: i,
                            spoilerClassName: r,
                            linkClassName: m,
                            captionClassName: h,
                            captionSize: v,
                            variant: g = 'breakAll',
                            spoilerComponent: A,
                            ...S
                        } = e,
                        b = ((e) => {
                            var t, i, l;
                            let { separator: a, visibleArtistsCount: r, withLink: n, withComposer: o, artistIdWithoutLink: c, withContextMenu: m } = e,
                                h = null != (t = e.artists) ? t : [],
                                _ = null == (i = e.withAllArtistsTitle) || i,
                                v = null == (l = e.withCustomTooltip) || l,
                                g = (0, s.useRef)(null),
                                [A, S] = (0, s.useState)(!1),
                                {
                                    settings: { isMobile: b },
                                } = (0, u.g)(),
                                C = ((!b || 1 === h.length) && m) || !m,
                                f = ((e, t) => {
                                    var i, l, a;
                                    let r = null == (i = null == t ? void 0 : t.withComposer) || i,
                                        s = null == (l = null == t ? void 0 : t.withLink) || l,
                                        n = null != (a = null == t ? void 0 : t.separator) ? a : ', ',
                                        o = e
                                            .flatMap((e) => {
                                                var t;
                                                let i = (null != (t = e.decomposed) ? t : []).map((e) => e.name);
                                                return [e.name, ...i];
                                            })
                                            .join(n),
                                        { visibleArtists: c, hiddenArtistsCount: d } = ((e, t) => {
                                            let { visibleArtistsCount: i, withComposer: l } = t;
                                            return {
                                                visibleArtists: (i ? e.slice(0, i) : e).filter((e) => l || !e.isComposer),
                                                hiddenArtistsCount: i && i < e.length ? e.length - i : 0,
                                            };
                                        })(e, { withComposer: r, visibleArtistsCount: null == t ? void 0 : t.visibleArtistsCount });
                                    return {
                                        groups: c.map((e, i) =>
                                            ((e, t) => {
                                                var i;
                                                let { withLink: l, separator: a, isFirst: r } = t;
                                                return {
                                                    primary: p(e, { withLink: l, separator: r ? void 0 : a }),
                                                    decomposed: (null != (i = e.decomposed) ? i : []).map((e) => {
                                                        let t = a ? e.separator : '';
                                                        return p(e, { withLink: l, separator: t });
                                                    }),
                                                };
                                            })(e, { withLink: s && e.id !== (null == t ? void 0 : t.artistIdWithoutLink), separator: n, isFirst: 0 === i }),
                                        ),
                                        allArtistsTitle: o,
                                        hiddenArtistsCount: d,
                                    };
                                })(h, { separator: a, visibleArtistsCount: A ? void 0 : r, withComposer: o, withLink: !!C && n, artistIdWithoutLink: c }),
                                I = _ ? f.allArtistsTitle : '',
                                x = (0, d.c)((e) => {
                                    (S(!0), e.preventDefault());
                                });
                            return {
                                artists: h,
                                groups: f.groups,
                                hiddenArtistsCount: f.hiddenArtistsCount,
                                allArtistsTitle: I,
                                withCustomTooltip: v,
                                withContextMenu: m,
                                labelRef: g,
                                handleOnSpoilerClick: x,
                                isTooltipEnabled: !!I && v && !m && !b,
                                title: !I || v || m ? void 0 : I,
                            };
                        })(S),
                        C = (0, n.L)(() =>
                            b.hiddenArtistsCount <= 0
                                ? null
                                : (0, s.isValidElement)(A)
                                  ? A
                                  : (0, l.jsx)(k, { spoilerClassName: r, spoilerArtistsCount: b.hiddenArtistsCount, handleOnSpoilerClick: b.handleOnSpoilerClick }),
                        ),
                        f = (0, l.jsx)(o.m, {
                            referenceRef: b.labelRef,
                            enabled: b.isTooltipEnabled,
                            offsetOptions: 4,
                            placement: 'top',
                            text: b.allArtistsTitle,
                            hoverSettings: c.V,
                            children: (0, l.jsxs)('div', {
                                style: i ? { WebkitLineClamp: i } : void 0,
                                className: (0, a.$)(_().root, _()['root_variant_'.concat(g)], { [_().root_clamp]: i && i > 0, [_().ellipsis]: !i }, t),
                                title: b.title,
                                children: [
                                    b.groups.map((e) =>
                                        (0, l.jsx)(
                                            L,
                                            {
                                                group: e,
                                                linkClassName: m,
                                                captionClassName: h,
                                                captionSize: v,
                                                allArtistsTitle: b.allArtistsTitle,
                                                withCustomTooltip: b.withCustomTooltip,
                                                hoverSettings: c.V,
                                            },
                                            e.primary.artist.key,
                                        ),
                                    ),
                                    C,
                                ],
                            }),
                        });
                    return b.withContextMenu ? (0, l.jsx)(W, { labelRef: b.labelRef, artists: b.artists, label: f }) : f;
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
            var l = i(88800),
                a = i(53548),
                r = i(17392),
                s = i(24767),
                n = i(15526),
                o = i.n(n);
            let c = (e) => {
                let { getDescriptionTexts: t, entityId: i } = e,
                    [n, c] = (0, a.useState)(null);
                if (
                    ((0, a.useEffect)(() => {
                        t && t().then(c);
                    }, [t]),
                    n)
                )
                    return n.map((e, t) =>
                        (0, l.jsx)(
                            s.t,
                            {
                                className: o().descriptionTextItem,
                                variant: 'div',
                                type: 'text',
                                size: 'm',
                                weight: 'normal',
                                'data-test-id': r.S7.DESCRIPTION_TEXT,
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
            i.d(t, { V: () => l });
            let l = { delay: { open: 1e3, close: 0 } };
        },
        29008: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => s, r: () => n });
            var l = i(53548),
                a = i(50987),
                r = i(64485),
                s = (function (e) {
                    return ((e.PIN = 'pin'), e);
                })({});
            let n = (e, t) => {
                let { formatMessage: i } = (0, a.A)();
                return (0, l.useMemo)(() => {
                    switch (e) {
                        case r._.SINGLE:
                            return i({ id: 'entity-names.single' });
                        case r._.PODCAST:
                            return i({ id: 'entity-names.podcast' });
                        case r._.AUDIOBOOK:
                            if ('pin' === t) return i({ id: 'entity-names.book' });
                            return i({ id: 'entity-names.audio' });
                        case r._.FAIRY_TALE:
                            return i({ id: 'entity-names.fairy-tale' });
                        default:
                            return i({ id: 'entity-names.album' });
                    }
                }, [e, i, t]);
            };
        },
        33699: (e, t, i) => {
            'use strict';
            i.d(t, { CollectionShelfPage: () => B });
            var l = i(88800),
                a = i(84961),
                r = i(53548),
                s = i(50987),
                n = i(74648),
                o = i(80822),
                c = i(37848),
                d = i(17392),
                u = i(72113),
                m = i(97674),
                p = i(14847),
                h = i(69630),
                _ = i(46422),
                v = i(44230),
                g = i(37670),
                A = i(72288),
                S = i(98904),
                b = i(60266),
                C = i(93317),
                f = i(51059),
                I = i(65724),
                x = i(65840),
                T = i(76843),
                L = i(4370),
                E = i(98644),
                N = i(67984),
                k = i(93015),
                O = i(94092),
                P = i(36623),
                R = i(2955),
                j = i.n(R);
            let y = (0, a.PA)((e) => {
                var t;
                let { className: i, itemsCount: a, headerClassName: s } = e,
                    {
                        sonataState: n,
                        collection: {
                            shelf: { recentlyPlayed: o },
                        },
                    } = (0, A.g)(),
                    c = (0, x.L)(() => {
                        var e;
                        return null == (e = o.entities)
                            ? void 0
                            : e.map((e, t) => {
                                  let i = (0, O.T)(e, o.typeForFrom);
                                  return (0, l.jsx)(
                                      T.K,
                                      {
                                          track: e.track,
                                          playContextParams: {
                                              contextData: i,
                                              queueParams: { index: t, entityId: e.track.id },
                                              loadContextMeta: !1,
                                              entitiesData: n.unloadedEntitiesDataFromModels,
                                          },
                                          withPodcastName: !0,
                                      },
                                      e.track.id,
                                  );
                              });
                    });
                return (o.isNeededToLoad && (0, r.use)(o.getData()), !o.isLoading && (null == (t = o.entities) ? void 0 : t.length))
                    ? (0, l.jsx)(N.$, {
                          blockHeaderClassName: (0, I.$)(j().header, s),
                          className: i,
                          carouselItemClassName: (0, I.$)(j().shelfColumn, j().important),
                          shimmer: (0, l.jsx)(k.D, { variant: E.X.PLAYLIST, isActive: !0 }),
                          isShimmerVisible: o.isLoading,
                          isShimmerActive: !0,
                          maxColumnsCount: N.D.ONE,
                          blockHeaderTitle: o.title,
                          itemsCountPerColumn: null != a ? a : 0,
                          viewAllActionLink: L.Z.collectionShelfRecentlyPlayed.href,
                          'data-test-id': d.Xk.collection.COLLECTION_SHELF_PAGE_RECENTLY_PLAYED_BLOCK,
                          children: c,
                      })
                    : (0, l.jsx)(P.E, { className: i });
            });
            var D = i(38446),
                w = i.n(D);
            let B = (0, a.PA)(() => {
                let {
                        collection: { shelf: e },
                    } = (0, A.g)(),
                    { contentScrollRef: t, setContentScrollRef: i } = (0, v.g)(),
                    { formatMessage: a } = (0, s.A)(),
                    I = (0, _.W)();
                return ((0, r.useEffect)(
                    () => () => {
                        e.reset();
                    },
                    [e],
                ),
                (0, g.J)(e.isResolved),
                e.isRejected)
                    ? (0, l.jsx)(p.SomethingWentWrong, {})
                    : (0, l.jsx)(c.a, {
                          pageId: o.AppScreen.MyShelfScreen,
                          shouldTrackIncomingDeeplink: !1,
                          children: (0, l.jsxs)(h.h, {
                              scrollElement: t,
                              outerTitle: a({ id: 'page.shelf' }),
                              children: [
                                  (0, l.jsx)(C.Y, {
                                      variant: C.V.TEXT,
                                      withForwardControl: !1,
                                      withBackwardControl: I.canBack,
                                      children: (0, l.jsx)(m.t, {
                                          variant: 'h2',
                                          weight: 'bold',
                                          size: 'xl',
                                          lineClamp: 1,
                                          children: (0, l.jsx)(n.A, { id: 'page.shelf' }),
                                      }),
                                  }),
                                  (0, l.jsx)(u.N, {
                                      ref: i,
                                      containerClassName: w().scrollableContainer,
                                      className: w().root,
                                      'data-test-id': d.Xk.collection.COLLECTION_SHELF_PAGE,
                                      children: (0, l.jsxs)('div', {
                                          className: w().content,
                                          children: [
                                              e.hasRecentlyPlayed && (0, l.jsx)(y, { className: w().block, headerClassName: w().blockHeader, itemsCount: 5 }),
                                              e.hasLiked &&
                                                  (0, l.jsx)(f.m, {
                                                      className: w().block,
                                                      headerClassName: w().blockHeader,
                                                      itemsCount: 5,
                                                      blockPosY: e.hasRecentlyPlayed ? 2 : 1,
                                                  }),
                                              (0, l.jsx)(b.A, { children: (0, l.jsx)(S.w, { className: w().footer }) }),
                                          ],
                                      }),
                                  }),
                              ],
                          }),
                      });
            });
        },
        35994: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => a });
            var l = i(67174);
            let a = (e) => (0, l.u)('/artist/:artistId', { params: { artistId: e } });
        },
        37438: (e) => {
            e.exports = { root: 'TooltipWithTitle_root__7jLY3', text: 'TooltipWithTitle_text__ElBtq', description: 'TooltipWithTitle_description__HsGcR' };
        },
        37670: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => r });
            var l = i(53548);
            i(30282);
            var a = i(58390);
            let r = (e) => {
                let t = (0, a.usePathname)(),
                    [i, r] = (0, l.useState)(!1);
                ((0, l.useEffect)(() => {
                    (window.Ya.Rum.spa.makeSpaSubPage(t), window.Ya.Rum.spa.startDataLoading(t));
                }),
                    (0, l.useEffect)(() => {
                        window.Ya.Rum.spa.getLastSpaSubPage(t) && e && !i && (window.Ya.Rum.spa.finishDataLoading(t), window.Ya.Rum.spa.startDataRendering(t), r(!0));
                    }, [e, i, t]));
            };
        },
        38446: (e) => {
            e.exports = {
                root: 'CollectionShelfPage_root__S0__c',
                scrollableContainer: 'CollectionShelfPage_scrollableContainer__9f317',
                content: 'CollectionShelfPage_content__AG3r8',
                block: 'CollectionShelfPage_block__34jyy',
                blockHeader: 'CollectionShelfPage_blockHeader__Qjoln',
                footer: 'CollectionShelfPage_footer__pgWKV',
            };
        },
        40634: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => S });
            var l = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                n = i(80822),
                o = i(7600),
                c = i(17392),
                d = i(18755),
                u = i(74402),
                m = i(42551),
                p = i(15757),
                h = i(24767),
                _ = i(78940),
                v = i(72288),
                g = i(80932),
                A = i.n(g);
            let S = (0, r.PA)((e) => {
                let { artist: t, className: i } = e,
                    { fullscreenPlayer: r } = (0, v.g)(),
                    g = (0, _.Z)(t.url),
                    b = (0, o.S)(),
                    C = (0, s.useMemo)(() => {
                        var e;
                        return (
                            'decomposed' in t &&
                            (null == (e = t.decomposed) ? void 0 : e.reduce((e, t) => (e.push((0, l.jsx)(S, { artist: t, className: i }, t.id)), e), []))
                        );
                    }, [t, i]),
                    f = (0, d.c)((e) => {
                        (r.isOpened && r.close(), b({ to: n.AppScreen.ArtistScreen }), g(e));
                    });
                return (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsxs)(m.Dr, {
                            className: (0, a.$)(A().root, i),
                            onClick: f,
                            'data-test-id': c.OA.artists.ARTIST_ITEM,
                            children: [
                                (0, l.jsx)(p.t, {
                                    radius: 'round',
                                    className: A().cover,
                                    children: (0, l.jsx)(u._, { withAvatarReplace: !0, src: t.coverUri, size: 100, fit: 'contain', className: A().image }),
                                }),
                                (0, l.jsx)(h.t, { variant: 'span', size: 'm', weight: 'medium', lineClamp: 1, children: t.name }),
                            ],
                        }),
                        C,
                    ],
                });
            });
        },
        44988: (e, t, i) => {
            'use strict';
            i.d(t, { U: () => d });
            var l = i(88800),
                a = i(84961),
                r = i(17392),
                s = i(19696),
                n = i(42551),
                o = i(108),
                c = i(72288);
            let d = (0, a.PA)((e) => {
                let { isLiked: t, onClick: i, className: a, iconClassName: d, albumType: u, disabled: m } = e,
                    { user: p } = (0, c.g)(),
                    h = t ? 'liked' : 'like',
                    _ = (0, o.$)(t, u);
                return (0, l.jsx)(n.Dr, {
                    className: a,
                    onClick: i,
                    icon: (0, l.jsx)(s.t, { className: d, variant: h, size: 'xxs' }),
                    'aria-pressed': t,
                    disabled: m || !p.isAuthorized,
                    'data-test-id': r.S7.CONTEXT_MENU_SUBSCRIBE_BUTTON,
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
        52150: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => l });
            let l = (0, i(53548).createContext)({ pageAlbumId: void 0 });
        },
        56446: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => u });
            var l = i(88800),
                a = i(53548),
                r = i(50987),
                s = i(17392),
                n = i(31006),
                o = i(19696),
                c = i(39318);
            let d = (e) => {
                    let {
                            variant: t,
                            withRipple: i,
                            size: a,
                            radius: d,
                            iconSize: u,
                            disabled: m,
                            onClick: p,
                            iconClassName: h,
                            className: _,
                            forwardRef: v,
                            style: g,
                            children: A,
                        } = e,
                        { formatMessage: S } = (0, r.A)(),
                        b = S({ id: 'trailer.button-aria-label' });
                    return (0, l.jsx)(n.t, {
                        className: _,
                        color: 'secondary',
                        radius: d,
                        size: a,
                        variant: t,
                        withRipple: i,
                        flexIcon: !0,
                        'aria-label': b,
                        onClick: p,
                        ref: v,
                        icon: (0, l.jsx)(o.t, { variant: 'trailer', size: u, className: h }),
                        disabled: m,
                        'data-intersection-property-id': c.N,
                        style: g,
                        'data-test-id': s.S7.TRAILER_BUTTON,
                        children: A,
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, l.jsx)(d, { forwardRef: t, ...e }));
        },
        57934: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => h });
            var l = i(53548),
                a = i(80822),
                r = i(78299),
                s = i(97342),
                n = i(98708),
                o = i(64179),
                c = i(21646),
                d = i(58779),
                u = i(98427);
            let m = {
                    [u.b.HOME]: a.LandingBlockPageID.MainScreen,
                    [u.b.SIDEBAR]: a.LandingBlockPageID.Sidebar,
                    [u.b.NON_MUSIC]: a.LandingBlockPageID.NonmusicLandingScreen,
                    [u.b.OWN_COLLECTION]: a.LandingBlockPageID.CollectionLandingScreen,
                    [u.b.LANDING]: a.LandingBlockPageID.DynamicScreen,
                    [u.b.OWN_ARTISTS]: a.LandingBlockPageID.CollectionArtistsScreen,
                    [u.b.SEARCH]: a.LandingBlockPageID.SearchScreen,
                    [u.b.ARTIST]: a.LandingBlockPageID.ArtistScreen,
                    [u.b.CONCERTS]: a.LandingBlockPageID.ConcertsLandingScreen,
                    [u.b.CONCERT]: a.LandingBlockPageID.ConcertScreen,
                    [u.b.CONCERT_LOCATION_SELECTOR]: a.LandingBlockPageID.ConcertLocationSelector,
                    [u.b.ALBUM]: a.LandingBlockPageID.AlbumScreen,
                    [u.b.PLAYLIST]: a.LandingBlockPageID.PlaylistScreen,
                    [u.b.PROMOLANDING_ALBUM]: a.LandingBlockPageID.PromolandingAlbumScreen,
                    [u.b.WAVE_LANDING_SCREEN]: a.LandingBlockPageID.WaveLandingScreen,
                    [u.b.FACT_SCREEN]: a.LandingBlockPageID.FactScreen,
                    [u.b.LUMEN_FACT_SCREEN]: a.LandingBlockPageID.LumenFactScreen,
                    [u.b.COLLECTION_VIBE_ROOMS]: a.LandingBlockPageID.MultivibeScreen,
                    [u.b.MULTIVIBE_SENDING_INVITATION_SCREEN]: a.LandingBlockPageID.MultivibeSendingInvitationScreen,
                    [u.b.MULTIVIBE_ACTION_SCREEN]: a.LandingBlockPageID.MultivibeActionScreen,
                    [u.b.MULTIVIBE_LIMIT_SCREEN]: a.LandingBlockPageID.MultivibeLimitScreen,
                    [u.b.MULTIVIBE_UNIFIED_SCREEN]: a.LandingBlockPageID.MultivibeUnifiedScreen,
                },
                p = [u.b.HOME, u.b.OWN_COLLECTION, u.b.LANDING, u.b.SEARCH],
                h = (0, d.n)({ event: 'LandingBlock.Navigated/Screen.Navigated', kind: 'hook', requiredScopes: ['screen'] }, () => {
                    var e;
                    let t = null == (e = (0, n.s)()) ? void 0 : e.evgenInstance,
                        { hash: i } = (0, o.g)(),
                        { screen: d, block: u, object: h, tab: _ } = (0, c.j)(),
                        v = null == d ? void 0 : d.pageIdForFrom,
                        g = null == d ? void 0 : d.pageId,
                        { tabId: A, tabPos: S, isTabSelectedByDefault: b } = null != _ ? _ : {},
                        { blockId: C, blockType: f, blockPosX: I, blockPosY: x, objectsCount: T } = null != u ? u : {},
                        { objectType: L, objectId: E, objectPosX: N, objectPosY: k } = null != h ? h : {},
                        O = null == d ? void 0 : d.skeletonId;
                    return (0, l.useCallback)(
                        (e, l) => {
                            if (t && void 0 !== i && v)
                                if (p.some((e) => e === v)) {
                                    if (void 0 === f || void 0 === C || void 0 === L || void 0 === E) return;
                                    let e = m[v];
                                    if (!e) return;
                                    let l = {
                                        hash: i,
                                        pageId: e,
                                        tabId: A,
                                        tabPos: S,
                                        entityType: f,
                                        entityId: C,
                                        entityPosX: I,
                                        entityPosY: x,
                                        isTabSelectedByDefault: b,
                                        objectsCount: T,
                                        objectType: L,
                                        objectId: E,
                                        objectPosX: N,
                                        objectPosY: k,
                                        from: e,
                                        to: a.AppScreen.TrailerScreen,
                                    };
                                    if ((O && (l.skeletonId = O), Object.values(l).some((e) => void 0 === e))) return;
                                    (0, r.QS)(t, l);
                                } else {
                                    if (!g) return;
                                    let r = { hash: i, pageId: g, mainObjectType: e, mainObjectId: l, from: g, to: a.AppScreen.TrailerScreen };
                                    if (Object.values(r).some((e) => void 0 === e)) return;
                                    (0, s.Mu)(t, r);
                                }
                        },
                        [C, I, x, f, i, b, t, E, N, k, L, T, v, g, O, A, S],
                    );
                });
        },
        60757: (e, t, i) => {
            'use strict';
            i.d(t, { c: () => a });
            var l = i(58217);
            let a = (e) => {
                let { album: t, callback: i, shouldHistoryBack: a } = e;
                return (0, l.l)({ entity: t, callback: i, modalBehavior: void 0 === a ? void 0 : { shouldHistoryBack: a }, preventDefaultWhenSafe: !0 });
            };
        },
        69630: (e, t, i) => {
            'use strict';
            i.d(t, { h: () => u });
            var l = i(88800),
                a = i(61013),
                r = i(84961),
                s = i(53548),
                n = i(5332),
                o = i(72288),
                c = i(63807);
            let d = (e) => {
                    let { element: t, scrollTop: i, isMobile: l } = e,
                        a = 0.6 * t.clientHeight;
                    return i + (l ? 60 : 76) >= t.offsetTop + a;
                },
                u = (0, r.PA)((e) => {
                    let { children: t, scrollElement: i, outerTitle: r = '', headerElement: u, headerThreshold: m, shouldHideHeader: p } = e,
                        [h, _] = (0, s.useState)(r),
                        [v, g] = (0, s.useState)(null),
                        [A, S] = (0, s.useState)(null),
                        [b, C] = (0, s.useState)(null),
                        [f, I] = (0, s.useState)(!1),
                        [x, T] = (0, s.useState)(!1),
                        [L, E] = (0, s.useState)(!1),
                        [N, k] = (0, s.useState)(!1),
                        {
                            settings: { isMobile: O },
                        } = (0, o.g)();
                    (0, s.useLayoutEffect)(() => {
                        _(r);
                    }, [r]);
                    let P = (0, s.useCallback)(() => {
                        let e = null != m ? m : 10,
                            t = u ? Number(u.offsetTop) - e : e;
                        t < 0 && (t = 0);
                        let l = (e) => {
                            (E(e > t),
                                p && k(e > 30),
                                (null == v ? void 0 : v.current) && I(d({ element: null == v ? void 0 : v.current, scrollTop: e, isMobile: O })),
                                (null == A ? void 0 : A.current) && T(d({ element: null == A ? void 0 : A.current, scrollTop: e, isMobile: O })));
                        };
                        O ? l(window.scrollY) : i && l(i.scrollTop);
                    }, [m, u, O, p, v, A, i]);
                    (0, s.useEffect)(() => {
                        O ? 0 === window.scrollY && E(!1) : (i && 0 !== i.scrollTop) || E(!1);
                    }, [i, null == i ? void 0 : i.scrollTop, O]);
                    let R = (0, s.useMemo)(() => (O ? { onScroll: (0, a.A)(P, 200) } : { onScroll: (0, a.A)(P, 200), elementRef: i }), [P, i, O]);
                    (0, n.L)(R);
                    let j = (0, s.useMemo)(
                        () => ({
                            title: h,
                            setTitle: _,
                            titleElement: v,
                            scrollElement: O ? null : i,
                            setTitleElement: g,
                            childElement: A,
                            setChildElement: S,
                            child: b,
                            setChild: C,
                            isScrolledChild: x,
                            isScrolledTitle: f,
                            isScrolling: L,
                            isHeaderHidden: N,
                        }),
                        [h, f, v, i, L, O, b, A, x, N],
                    );
                    return (0, l.jsx)(c.B.Provider, { value: j, children: t });
                });
        },
        70396: (e) => {
            e.exports = { root: 'SeparatedArtistsWithContextMenuMobile_root__4BiJL', important: 'SeparatedArtistsWithContextMenuMobile_important__fSF1h' };
        },
        80932: (e) => {
            e.exports = { root: 'ArtistItem_root__Q_mgJ', image: 'ArtistItem_image__5rKWF', cover: 'ArtistItem_cover__FTvHo' };
        },
        87762: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var l = i(53548),
                a = i(52150);
            function r() {
                return (0, l.useContext)(a.H);
            }
        },
        90224: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => _ });
            var l = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(53548),
                n = i(50987),
                o = i(17392),
                c = i(19696),
                d = i(62837),
                u = i(72288),
                m = i(94398),
                p = i(17332),
                h = i.n(p);
            let _ = (0, r.PA)((e) => {
                let {
                    className: t, getDescriptionTexts: i, trackId: r, containerClassName: p, variant: _,
                    // for PulseSync: BEGIN accept custom native disclaimer icons
                    iconVariant: iconOverride,
                    // for PulseSync: END accept custom native disclaimer icons
                    size: v = 'xxxs',
                    ...g
                } = e,
                    { formatMessage: A } = (0, n.A)(),
                    {
                        settings: { isMobile: S },
                    } = (0, u.g)(),
                    [b, C] = (0, s.useState)(null);
                (0, s.useEffect)(() => {
                    i && i().then(C);
                }, [i, r]);
                let {
                    iconVariant: f,
                    descriptionText: I,
                    isTooltipEnabled: x,
                    ariaLabel: T,
                } = ((e, t) => {
                    let { variant: i, descriptionTexts: l, isMobile: a } = e,
                        r = (null == l ? void 0 : l.join('\n')) || '';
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
                        descriptionText: r,
                        isTooltipEnabled: !!(null == l ? void 0 : l.length) && !a,
                        ariaLabel: r.length > 0 ? r : t({ id: 'extra-explicit.explicit-mark' }),
                    };
                })({ variant: _, descriptionTexts: b, isMobile: S }, A);
                // for PulseSync: BEGIN resolve native disclaimer icon overrides
                const substituted = _ === d.JU.SUBSTITUTED;
                const resolvedIcon = iconOverride && !substituted ? c.resolveIcon(iconOverride) : undefined;
                const iconStyle = substituted || iconOverride ? { width: `var(--ym-icon-size-${v})`, height: `var(--ym-icon-size-${v})` } : undefined;
                // for PulseSync: END resolve native disclaimer icon overrides
                return (0, l.jsx)(m.k, {
                    description: I,
                    placement: 'bottom-start',
                    enabled: x,
                    children: (0, l.jsx)('span', {
                        className: p,
                        children:
                            // for PulseSync: BEGIN render substituted-track badges and custom native disclaimer icons
                            substituted
                                ? (0, l.jsxs)('svg', {
                                      className: (0, a.$)(h().explicitMark, t),
                                      viewBox: '0 0 16 16',
                                      role: 'img',
                                      'aria-label': T,
                                      style: iconStyle,
                                      ...g,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                      children: [
                                          (0, l.jsx)('circle', { cx: '8', cy: '8', r: '5.5', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5' }),
                                          (0, l.jsx)('text', {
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
                                : (0, l.jsx)(c.t, {
                                      className: (0, a.$)(h().explicitMark, t),
                                      'aria-label': T,
                                      variant: iconOverride ? (resolvedIcon?.variant ?? 'exclamation') : f,
                                      size: resolvedIcon ? resolvedIcon.size : v,
                                      style: iconStyle,
                                      ...g,
                                      'data-test-id': o.S7.EXPLICIT_MARK_ICON,
                                  }),
                            // for PulseSync: END render substituted-track badges and custom native disclaimer icons
                    }),
                });
            });
        },
        92543: (e, t, i) => {
            (Promise.resolve().then(i.bind(i, 57328)), Promise.resolve().then(i.bind(i, 33699)));
        },
        92966: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => _ });
            var l = i(88800),
                a = i(50987),
                r = i(18755),
                s = i(87762),
                n = i(29595),
                o = i(74965),
                c = i(72288),
                d = i(66943),
                u = i(96706),
                m = i(53548),
                p = i(19388),
                h = i(96295);
            let _ = (e) => {
                let {
                        user: t,
                        paywall: i,
                        albumCPA: { isPlusCPAEnabled: _ },
                    } = (0, c.g)(),
                    { formatMessage: v } = (0, a.A)(),
                    { notify: g } = (0, o.l)(),
                    A = (() => {
                        let { notify: e } = (0, o.l)(),
                            { fullscreenPlayer: t } = (0, c.g)(),
                            [i, s] = (0, m.useState)(!1),
                            { formatMessage: _ } = (0, a.A)();
                        return (0, r.c)(async (a) => {
                            let { album: r, withLink: o = !0, withNotification: c = !0 } = a;
                            if (i) return;
                            let m = { ...(0, u.HO)(r), url: r.url, isLiked: !r.isLiked };
                            s(!0);
                            let v = await r.toggleLike();
                            if ((s(!1), !c)) return;
                            let g = t.isOpened;
                            v === p.f.OK
                                ? e((0, l.jsx)(h.T, { withLink: o, album: m }), { containerId: g ? n.u.FULLSCREEN_INFO : n.u.INFO })
                                : e((0, l.jsx)(d.h, { error: _({ id: 'error-messages.error-during-action' }) }), { containerId: g ? n.u.FULLSCREEN_ERROR : n.u.ERROR });
                        });
                    })(),
                    { pageAlbumId: S } = (0, s.T)();
                return (0, r.c)(async () => {
                    if (e)
                        return _({ pageAlbumId: S, albumId: e.id, isNonMusic: e.isNonMusic })
                            ? void i.openModal()
                            : t.isAuthorized
                              ? A({ album: e })
                              : void g((0, l.jsx)(d.h, { error: v({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: n.u.ERROR });
                });
            };
        },
        94092: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => r });
            var l = i(18593),
                a = i(36174);
            let r = (e, t) => {
                var i, r;
                return e.type === a.U.ALBUM
                    ? { type: l.K.Album, meta: { id: (null == (r = e.album) ? void 0 : r.id) || 0 }, from: t || '' }
                    : { type: l.K.Playlist, meta: { id: (null == (i = e.playlist) ? void 0 : i.id) || '' }, from: t || '' };
            };
        },
        94398: (e, t, i) => {
            'use strict';
            i.d(t, { k: () => d });
            var l = i(88800),
                a = i(17392),
                r = i(24792),
                s = i(24767),
                n = i(37438),
                o = i.n(n);
            let c = { padding: 8 },
                d = (e) => {
                    let { description: t, enabled: i, title: n, placement: d = 'top', children: u } = e;
                    return (0, l.jsxs)(r.m, {
                        enabled: i,
                        offsetOptions: 4,
                        shiftOptions: c,
                        flipOptions: c,
                        placement: d,
                        children: [
                            u,
                            (0, l.jsx)(r.Z, {
                                className: o().root,
                                'data-test-id': a.S7.TOOLTIP_WITH_TITLE,
                                children: (0, l.jsxs)('div', {
                                    className: o().text,
                                    children: [
                                        n && (0, l.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'bold', children: n }),
                                        (0, l.jsx)(s.t, { variant: 'span', type: 'text', size: 's', weight: 'normal', className: o().description, children: t }),
                                    ],
                                }),
                            }),
                        ],
                    });
                };
        },
        96295: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => n });
            var l = i(88800),
                a = i(84961),
                r = i(42729),
                s = i(5048);
            let n = (0, a.PA)((e) => {
                let { album: t, closeToast: i, withLink: a } = e,
                    n = (0, s.b)(t.type);
                return (0, l.jsx)(r.O, {
                    closeToast: i,
                    entityVariant: n,
                    coverUri: t.coverUri,
                    entityUrl: t.url,
                    collectionUrl: '/collection',
                    entityTitle: t.title,
                    isLiked: t.isLiked,
                    withLink: a,
                });
            });
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 692, 3089, 3418, 5926, 3776, 1191, 4119, 3375, 3730, 6706, 4771, 4786, 6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 5232, 2837, 9638, 4883, 5200,
                1424, 3317, 5847, 2591, 467, 3563, 2233, 763, 2670, 7358,
            ],
            () => e((e.s = 92543)),
        ),
            (_N_E = e.O()));
    },
]);

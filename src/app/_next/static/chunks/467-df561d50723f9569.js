(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [467],
    {
        1883: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => c });
            var a = i(88800),
                s = i(74648),
                l = i(24767),
                n = i(59304),
                r = i(81261),
                o = i.n(r);
            let c = () =>
                (0, a.jsx)(n.$, {
                    message: (0, a.jsx)(l.t, {
                        className: o().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, a.jsx)(s.A, { id: 'playlist-errors.failed-add-track-to-playlist' }),
                    }),
                });
        },
        3895: (e) => {
            e.exports = {
                message: 'PlaylistNotification_message__nEykK',
                text: 'PlaylistNotification_text__kTfi1',
                title: 'PlaylistNotification_title__Q5IKF',
                link: 'PlaylistNotification_link__HezVx',
                playlistTitle: 'PlaylistNotification_playlistTitle__HweEg',
                image: 'PlaylistNotification_image__QvYVD',
            };
        },
        4370: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s });
            var a = i(67174);
            let s = {
                main: (0, a.u)('/'),
                chart: (0, a.u)('/chart'),
                chartPodcasts: (0, a.u)('/chart/podcasts'),
                collection: (0, a.u)('/collection'),
                collectionAlbums: (0, a.u)('/collection/albums'),
                collectionArtists: (0, a.u)('/collection/artists'),
                collectionClips: (0, a.u)('/collection/clips'),
                collectionDislikes: (0, a.u)('/collection/dislikes'),
                collectionKids: (0, a.u)('/collection/kids'),
                collectionKidsAlbums: (0, a.u)('/collection/kids/albums'),
                collectionKidsPlaylists: (0, a.u)('/collection/kids/playlists'),
                collectionKidsTracks: (0, a.u)('/collection/kids/tracks'),
                collectionNonMusic: (0, a.u)('/collection/non-music'),
                collectionNonMusicLiked: (0, a.u)('/collection/non-music/liked'),
                collectionVibeRooms: (0, a.u)('/collection/multivibes'),
                collectionVibes: (0, a.u)('/collection/vibes'),
                collectionPlaylists: (0, a.u)('/collection/playlists'),
                collectionPlaylistsCreated: (0, a.u)('/collection/playlists/created'),
                collectionPlaylistsLiked: (0, a.u)('/collection/playlists/liked'),
                collectionShelf: (0, a.u)('/collection/shelf'),
                collectionShelfLiked: (0, a.u)('/collection/shelf/liked'),
                collectionShelfNewEpisodes: (0, a.u)('/collection/shelf/new-episodes'),
                collectionShelfRecentlyPlayed: (0, a.u)('/collection/shelf/recently-played'),
                concerts: (0, a.u)('/concerts'),
                kids: (0, a.u)('/kids'),
                mixes: (0, a.u)('/mixes'),
                musicHistory: (0, a.u)('/music-history'),
                muzmarket: (0, a.u)('/muzmarket'),
                mymusic: (0, a.u)('/mymusic'),
                mymusicDownloadsTracks: (0, a.u)('/mymusic/downloads/tracks'),
                multivibe: (0, a.u)('/multivibe'),
                nonMusic: (0, a.u)('/non-music'),
                pay: (0, a.u)('/pay'),
                userSlides: (0, a.u)('/slides/user'),
                search: (0, a.u)('/search'),
                searchHistory: (0, a.u)('/search/history'),
                settings: (0, a.u)('/settings'),
                video: (0, a.u)('/video'),
            };
        },
        5279: (e, t, i) => {
            'use strict';
            i.d(t, { R: () => E });
            var a = i(88800),
                s = i(18755),
                l = i(67318),
                n = i(62518),
                r = i(63476),
                o = i(1883),
                c = i(84961),
                d = i(53548),
                u = i(74648),
                m = i(24767),
                _ = i(72288),
                v = i(59304),
                y = i(15077),
                p = i(81877),
                x = i(91292),
                A = i(3895),
                T = i.n(A);
            let C = (0, c.PA)((e) => {
                let { entityTitle: t, entityVariant: i, entityCoverUri: l, playlist: n, closeToast: r } = e,
                    { fullscreenPlayer: o } = (0, _.g)(),
                    c = (0, s.c)(() => {
                        o.isOpened && o.close();
                    }),
                    A = (0, d.useMemo)(() => {
                        let e,
                            s = {
                                trackName: (0, a.jsxs)(m.t, {
                                    className: T().title,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    lineClamp: 1,
                                    children: ['\xa0', t, '\xa0'],
                                }),
                                playlistName: (0, a.jsx)(x.N, {
                                    className: T().link,
                                    href: n.url,
                                    onClick: c,
                                    children: (0, a.jsxs)(m.t, {
                                        className: T().playlistTitle,
                                        variant: 'div',
                                        type: 'controls',
                                        size: 'm',
                                        lineClamp: 1,
                                        children: ['\xa0', n.title, '\xa0'],
                                    }),
                                }),
                            };
                        switch (i) {
                            case y.c.PODCAST_EPISODE:
                                e = (0, a.jsx)(u.A, { id: 'notifications-info.added-podcast-episode-to-playlist', values: s });
                                break;
                            case y.c.AUDIOBOOK_EPISODE:
                                e = (0, a.jsx)(u.A, { id: 'notifications-info.added-audiobook-episode-to-playlist', values: s });
                                break;
                            default:
                                e = (0, a.jsx)(u.A, { id: 'notifications-info.added-track-to-playlist', values: s });
                        }
                        return (0, a.jsx)(m.t, { className: T().message, variant: 'div', type: 'controls', size: 'm', lineClamp: 1, children: e });
                    }, [t, i, c, n.title, n.url]);
                return (0, a.jsx)(v.$, {
                    closeToast: r,
                    message: A,
                    cover: (0, a.jsx)(p.B, { className: T().image, src: l, withAvatarReplace: !0, size: 100, fit: 'cover', alt: t }),
                    coverRadius: 's',
                });
            });
            var k = i(28661),
                h = i(29595),
                I = i(74965);
            let E = () => {
                let { notify: e } = (0, I.l)(),
                    { playlist: t, fullscreenPlayer: i } = (0, _.g)(),
                    c = (0, s.c)((s) => {
                        var l, n;
                        let { withSuccessNotification: r, withPageRefresh: o, playlist: c, track: d } = s;
                        if (r) {
                            let t = (0, k.e)(d.type);
                            e((0, a.jsx)(C, { entityTitle: d.title, entityVariant: t, entityCoverUri: null != (n = d.coverUri) ? n : '', playlist: c }), {
                                containerId: i.isOpened ? h.u.FULLSCREEN_INFO : h.u.INFO,
                            });
                        }
                        o && c.uuid === (null == (l = t.meta) ? void 0 : l.uuid) && t.refresh();
                    }),
                    d = (0, s.c)((t) => {
                        let { withFailNotification: s } = t;
                        s && e((0, a.jsx)(o.p, {}), { containerId: i.isOpened ? h.u.FULLSCREEN_ERROR : h.u.ERROR });
                    });
                return (0, s.c)(async (e) => {
                    var t;
                    let { playlist: i, track: a, withSuccessNotification: s = !0, withFailNotification: o = !0, withPageRefresh: u = !0 } = e,
                        // for PulseSync: BEGIN choose the playlist insertion position from the append-to-end preference
                        append = typeof window !== 'undefined' && window.nativeSettings?.get('modSettings.playlist.addTracksToEndFromContextMenu') === !0,
                        position = append
                            ? Number(i.tracksCount ?? i.trackCount ?? i.meta?.tracksCount ?? i.meta?.trackCount ?? (Array.isArray(i.tracks) ? i.tracks.length : 0)) || 0
                            : 0,
                        // for PulseSync: END choose the playlist insertion position from the append-to-end preference
                        m = await i.changePlaylist(
                            // for PulseSync: BEGIN insert the track at the configured playlist position
                            (0, n.M)({ operation: r.y.INSERT, position, tracks: [{ id: a.id, albumId: null == (t = a.mainAlbum) ? void 0 : t.id }] }),
                            // for PulseSync: END insert the track at the configured playlist position
                        );
                    return (m === l.Y.OK ? c({ withSuccessNotification: s, withPageRefresh: u, playlist: i, track: a }) : d({ withFailNotification: o }), m);
                });
            };
        },
        6667: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => s });
            var a = i(72288);
            function s(e) {
                let { withCustomTooltip: t } = e,
                    {
                        settings: { isMobile: i, browserInfo: s },
                    } = (0, a.g)();
                return ((e) => {
                    let { withCustomTooltip: t, isMobile: i, browserInfo: a } = e;
                    return !((null == a ? void 0 : a.name) === 'Safari' || i) && t;
                })({ withCustomTooltip: t, isMobile: i, browserInfo: s });
            }
        },
        7608: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => o });
            var a = i(62837),
                s = i(34126),
                l = i(98644),
                n = i(17387),
                r = i(69553);
            let o = (e, t) => {
                var i;
                let { isMobile: o, isOfflineModeEnabled: c, albumArtists: d, withTrackLink: u, withArtistLink: m, variant: _, withExplicitMark: v, query: y } = t,
                    p = (0, r.q)(e, { withLink: u, isMobile: o, isOfflineModeEnabled: c, query: y }),
                    x = (0, n.s)(null == (i = e.artists) ? void 0 : i.slice(), d),
                    A = (0, s.X)(e.trackSource, { withLink: m, isMobile: _ === l.X.ALBUM && o }),
                    T = (null == v || v) && e.disclaimers ? (0, a.DQ)(e.disclaimers) : null;
                return { ...p, artists: x, withArtistLink: A, explicitMark: T };
            };
        },
        8990: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => c });
            var a = i(88800),
                s = i(65724),
                l = i(53548),
                n = i(68870),
                r = i.n(n);
            let o = (e) => {
                    let { className: t, children: i, forwardRef: l, onClick: n, ...o } = e;
                    return (0, a.jsx)('div', { ref: l, onClick: n, className: (0, s.$)(r().root, t), ...o, children: i });
                },
                c = (0, l.forwardRef)((e, t) => (0, a.jsx)(o, { forwardRef: t, ...e }));
        },
        11325: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'PlayButtonWithCover_root__s6Orw',
                coverImage: 'PlayButtonWithCover_coverImage__DhS1R',
                cover: 'PlayButtonWithCover_cover__5__Ms',
                playingAnimation: 'PlayButtonWithCover_playingAnimation__HWuOW',
                control: 'PlayButtonWithCover_control__iZy3t',
                playButton: 'PlayButtonWithCover_playButton__rV9pQ',
                playButton_loading: 'PlayButtonWithCover_playButton_loading__bqydK',
                'applying-setting': 'PlayButtonWithCover_applying-setting__ZvViA',
                root_current: 'PlayButtonWithCover_root_current__2QYEm',
                root_playing: 'PlayButtonWithCover_root_playing__tAgph',
                root_disabled: 'PlayButtonWithCover_root_disabled__EHoIx',
                root_withModalAccess: 'PlayButtonWithCover_root_withModalAccess__vTl65',
                root_disliked: 'PlayButtonWithCover_root_disliked__FoWzV',
                spinner: 'PlayButtonWithCover_spinner__ryn04',
                playButtonIcon: 'PlayButtonWithCover_playButtonIcon__DRjkN',
            };
        },
        11534: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => eS });
            var a = i(88800),
                s = i(65724),
                l = i(96706),
                n = i(84961),
                r = i(53548),
                o = i(50987),
                c = i(74648),
                d = i(80822),
                u = i(31266),
                m = i(94394),
                _ = i(17392),
                v = i(40700),
                y = i(18755),
                p = i(19696),
                x = i(42551),
                A = i(92966),
                T = i(44318),
                C = i(38501),
                k = i(48749),
                h = i(22505),
                I = i(79546),
                E = i(17055),
                N = i(67317),
                O = i(29595),
                b = i(74965),
                f = i(9630),
                S = i(72288),
                g = i(66943),
                j = i(99698),
                P = i(42174),
                L = i(26401),
                D = i(21646),
                R = i(18593),
                M = i(93039),
                U = i(12241),
                w = i(20584),
                K = i(98427),
                B = i(5407),
                z = i(64284),
                F = i(9618),
                Y = i(55693),
                q = i(95210),
                V = i(47964),
                W = i(46936),
                H = i(97956),
                X = i(98953),
                G = i(32721),
                $ = i(18130),
                Q = i(56117),
                Z = i(93091),
                J = i(34979),
                ee = i(74064),
                et = i(44988);
            let ei = (0, n.PA)((e) => {
                let { isFinished: t, onClick: i, className: s } = e,
                    { user: l } = (0, S.g)(),
                    n = (0, r.useMemo)(
                        () => (t ? (0, a.jsx)(c.A, { id: 'interface-actions.mark-non-listened' }) : (0, a.jsx)(c.A, { id: 'interface-actions.mark-listened' })),
                        [t],
                    );
                return (0, a.jsx)(x.Dr, {
                    className: s,
                    onClick: i,
                    icon: (0, a.jsx)(p.t, { variant: 'check', size: 'xxs' }),
                    disabled: !l.isAuthorized,
                    'data-test-id': _.S7.CONTEXT_MENU_MARK_LISTENED_BUTTON,
                    children: n,
                });
            });
            var ea = i(81066),
                es = i(18278),
                el = i(12079),
                en = i(80629);
            let er = (0, n.PA)((e) => {
                let { track: t } = e,
                    {
                        modals: { ugcTrackEditModal: i },
                    } = (0, S.g)(),
                    s = (0, r.useCallback)(() => {
                        i.open(t);
                    }, [t, i]);
                return (0, a.jsx)(x.Dr, {
                    onClick: s,
                    icon: (0, a.jsx)(p.t, { variant: 'edit', size: 'xxs' }),
                    'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_UGC_EDIT_BUTTON,
                    children: (0, a.jsx)(c.A, { id: 'interface-actions.edit' }),
                });
            });
            var eo = i(33139),
                ec = i(33145),
                ed = i(31633),
                eu = i.n(ed),
                em = i(44349),
                e_ = i(99305),
                ev = i(58977),
                ey = i(4086),
                ep = i(41928),
                ex = i(71978),
                eA = i(79262),
                eT = i(68447),
                eC = i.n(eT);
            let ek = (0, n.PA)((e) => {
                let { track: t } = e,
                    i = (0, ex.j)(),
                    s = (0, ep.N)().get(ey.vg),
                    l = (0, f.e)(),
                    n = (0, y.c)(() => {
                        var e, a, n, r;
                        if (t.isDownloaded) {
                            null == (a = i.tracksController) || a.deleteTrack(t.entityId);
                            let e = null == l ? void 0 : l.state.queueState,
                                r =
                                    null == e
                                        ? void 0
                                        : e.order.value.find((i) => {
                                              var a;
                                              return String(null == (a = e.entityList.value[i]) ? void 0 : a.entity.data.meta.id) === t.id;
                                          });
                            (void 0 !== r &&
                                (null == e || null == (n = e.entityList.value[r]) ? void 0 : n.entity.data.type) === em.R.DownloadedMusic &&
                                (null == l || l.remove({ entityIds: [t.id] })),
                                s.count(e_.x.TRACK_DELETE, ev.l));
                            return;
                        }
                        if (t.isDownloading) {
                            null == (r = i.tracksController) || r.stopDownload(t.entityId);
                            return;
                        }
                        (null == (e = i.tracksController) || e.download(t.entityId), s.count(e_.x.TRACK_DOWNLOAD, ev.l));
                    }),
                    o = (0, r.useMemo)(
                        () =>
                            t.isDownloaded
                                ? (0, a.jsx)(c.A, { id: 'offline.delete-from-device' })
                                : t.isDownloading
                                  ? (0, a.jsx)(c.A, { id: 'offline.stop-downloading' })
                                  : (0, a.jsx)(c.A, { id: 'offline.download' }),
                        [t.isDownloaded, t.isDownloading],
                    ),
                    d = (0, r.useMemo)(
                        () =>
                            t.isDownloaded
                                ? (0, a.jsx)(p.t, { variant: 'upload', size: 'xxs' })
                                : t.isDownloading
                                  ? (0, a.jsx)(eA.A, {
                                        value: t.downloadingProgress,
                                        size: 20,
                                        withCancelIcon: !0,
                                        className: eC().downloadingProgress,
                                        progressBarClassName: eC().progress,
                                        cancelIconClassName: eC().cancelIcon,
                                    })
                                  : (0, a.jsx)(p.t, { variant: 'download', size: 'xxs' }),
                        [t.downloadingProgress, t.isDownloaded, t.isDownloading],
                    );
                return (0, a.jsx)(x.Dr, { onClick: n, icon: d, className: eC().root, 'data-test-id': _.S7.CONTEXT_MENU_DOWNLOAD_BUTTON, children: o });
            });
            // for PulseSync: BEGIN download-to-file action in the track context menu
            const downloadTrackToFile = (0, n.PA)(({ track }) => {
                const download = (0, r.useCallback)(() => {
                    if (!track?.id) return;
                    const artists = (track.artists ?? []).map((artist) => artist.name).filter(Boolean).join(', ');
                    const name = [artists, track.title].filter(Boolean).join(' — ');
                    window.musicDesktop?.pulsesync.downloads.track?.(track.id, name);
                }, [track]);
                return (0, a.jsx)(x.Dr, {
                    onClick: download,
                    icon: (0, a.jsx)(p.t, { variant: 'download', size: 'xxs' }),
                    className: eC().root,
                    'data-test-id': 'PULSESYNC_TRACK_CONTEXT_MENU_DOWNLOAD_TO_FILE_BUTTON',
                    children: 'Скачать в файл',
                });
            });
            // for PulseSync: END download-to-file action in the track context menu
            var eh = i(24767),
                eI = i(67699),
                eE = i.n(eI);
            let eN = (0, n.PA)((e) => {
                let { track: t } = e,
                    {
                        settings: { isMobile: i },
                    } = (0, S.g)();
                return t.isUGC && i
                    ? (0, a.jsxs)('div', {
                          className: eE().ugcLabel,
                          children: [
                              (0, a.jsx)(p.t, { variant: 'eye_crossed', size: 'xxs' }),
                              (0, a.jsx)(eh.t, { variant: 'span', size: 's', children: (0, a.jsx)(c.A, { id: 'ugc.track-description' }) }),
                          ],
                      })
                    : null;
            });
            var eO = i(7600),
                eb = i(15425);
            // for PulseSync: BEGIN imports for native addon context menu items
            var pulseSyncMenuJsx = a,
                pulseSyncMenuItems = x,
                pulseSyncMenuIcons = p;
            // for PulseSync: END imports for native addon context menu items
            // for PulseSync: BEGIN refresh the track menu when native addon slots change
            const PulseSyncTrackMenuItems = (0, n.PA)(({ inject, items }) => {
                const [, refresh] = (0, r.useReducer)((revision) => revision + 1, 0);
                // for PulseSync: BEGIN refresh track-menu lyrics availability when LRCLIB state changes
                const withLyrics = typeof items === 'function';
                (0, r.useEffect)(() => {
                    const onNativeSlotChange = (event) => {
                        if (event.detail === 'trackContextMenu' || event.detail === 'listeningTrackContextMenu') refresh();
                    };
                    document.addEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                    const unsubscribe = withLyrics
                        ? window.musicDesktop?.pulsesync?.settings?.onChange?.((key) => {
                              if (key === 'modSettings' || key === 'modSettings.lrclib' || (typeof key === 'string' && key.startsWith('modSettings.lrclib.'))) refresh();
                          })
                        : undefined;
                    refresh();
                    return () => {
                        document.removeEventListener('pulsesync:native-slot-change', onNativeSlotChange);
                        unsubscribe?.();
                    };
                }, [withLyrics]);
                // for PulseSync: END refresh track-menu lyrics availability when LRCLIB state changes
                return inject(withLyrics ? items() : items);
            });
            const pulseSyncRenderMenuItems = (inject, items) => (0, pulseSyncMenuJsx.jsx)(PulseSyncTrackMenuItems, { inject, items });
            // for PulseSync: END refresh the track menu when native addon slots change
            let ef = (0, n.PA)((e) => {
                    var t, i;
                    let { track: s, utmLink: l } = e,
                        {
                            trailer: n,
                            albumCPA: { isPlusCPAPlayerBarEnabled: r },
                        } = (0, S.g)(),
                        { shouldShowBuySubscriptionModal: o, showBuySubscriptionModal: c } = (0, F.q)(),
                        u = (0, B.P)(),
                        m = (0, eO.S)(),
                        _ = r(null == (t = s.mainAlbum) ? void 0 : t.id, null == (i = s.mainAlbum) ? void 0 : i.isNonMusic),
                        v = (0, y.c)(() => {
                            if (o && !_) return void c();
                            u() || (n.setUtmLink(l), n.openTrackTrailer(s.entityId), m({ to: d.AppScreen.TrailerScreen }));
                        });
                    return (0, a.jsx)(eb.N, { onClick: v });
                }),
                eS = (0, n.PA)((e) => {
                    var t, i, n, ed, em, e_, ev, ey, ep, ex, eA, eT, eC, eh, eI, eE, eO, eb, eS, eg;
                    let {
                            track: ej,
                            onOpenChange: eP,
                            open: eL,
                            placement: eD,
                            isFullscreenMobile: eR = !1,
                            icon: eM,
                            size: eU,
                            utmLink: ew,
                            handleRemove: eK,
                            withTrailer: eB = !0,
                            onLikeAccepted: ez,
                            onDislikeAccepted: eF,
                            ...eY
                        } = e,
                        { shouldShowBuySubscriptionModal: eq, showBuySubscriptionModal: eV } = (0, F.q)(),
                        eW = (0, f.e)(),
                        {
                            settings: eH,
                            currentTrackInfo: eX,
                            experiments: eG,
                            fullscreenPlayer: e$,
                            sonataState: { entityMeta: eQ, isVibeContext: eZ },
                            trackComplaint: eJ,
                            trackLyrics: e0,
                            album: e8,
                            track: e1,
                            user: e7,
                            slam: e5,
                            albumCPA: { isPlusCPAPlayerBarEnabled: e6 },
                        } = (0, S.g)(),
                        { formatMessage: e4 } = (0, o.A)(),
                        { sendLikeSearchFeedback: e9 } = (0, Y.z)(),
                        [e2, e3] = (0, r.useState)(!1),
                        { modal: te } = eJ,
                        { modal: tt } = e0,
                        { modal: ti } = eX,
                        ta = (function (e) {
                            var t, i;
                            let { album: a, playlist: s, artist: l, track: n } = (0, S.g)(),
                                { sourceContextData: o } = (0, r.useContext)(U.l),
                                { screen: c } = (0, D.j)(),
                                d = null == c ? void 0 : c.pageIdForFrom;
                            return (0, r.useMemo)(() => {
                                var t, i, r, c;
                                let u = null == o ? void 0 : o.sourceContextType,
                                    m =
                                        null != u
                                            ? u
                                            : (function (e) {
                                                  switch (e) {
                                                      case K.b.SEARCH:
                                                          return w.h.SEARCH;
                                                      case K.b.DOWNLOADS_TRACKS:
                                                          return w.h.DOWNLOADED_TRACKS;
                                                      case K.b.HISTORY:
                                                          return w.h.MUSIC_HISTORY;
                                                      default:
                                                          return w.h.BASED_ON_ENTITY_BY_DEFAULT;
                                                  }
                                              })(d),
                                    _ = !!(null == o || null == (t = o.meta) ? void 0 : t.id);
                                if (o && (o.type !== R.K.Various || _)) return o;
                                let v = n.isOpened ? n.albumId : null;
                                return v
                                    ? (0, M.t)({ contextType: R.K.Album, contextId: v, entityContextType: m })
                                    : (null == (i = s.meta) ? void 0 : i.uid) && (null == (r = s.meta) ? void 0 : r.kind)
                                      ? (0, M.t)({
                                            contextType: R.K.Playlist,
                                            contextId: ''.concat(s.meta.uid, ':').concat(s.meta.kind),
                                            playlistUid: s.meta.uid,
                                            playlistKind: s.meta.kind,
                                            filter: s.filters.activeFilter,
                                            entityContextType: m,
                                        })
                                      : a.id
                                        ? (0, M.t)({ contextType: R.K.Album, contextId: a.id, entityContextType: m })
                                        : l.id
                                          ? (0, M.t)({ contextType: R.K.Artist, contextId: l.id, entityContextType: m })
                                          : (null == e ? void 0 : e.albumId)
                                            ? (0, M.t)({ contextType: R.K.Album, contextId: e.albumId, entityContextType: m })
                                            : (0, M.t)({ contextType: R.K.Various, contextId: null != (c = null == e ? void 0 : e.id) ? c : '', entityContextType: m });
                            }, [
                                o,
                                d,
                                n.isOpened,
                                n.albumId,
                                a.id,
                                null == (t = s.meta) ? void 0 : t.uid,
                                null == (i = s.meta) ? void 0 : i.kind,
                                s.filters.activeFilter,
                                l.id,
                                null == e ? void 0 : e.albumId,
                                null == e ? void 0 : e.id,
                            ]);
                        })(ej),
                        ts = (0, L.i)(ej, I.N.NEXT, ta),
                        tl = (0, L.i)(ej, I.N.LAST, ta),
                        tn = (0, P.K)(ej, { onLikeAccepted: ez }),
                        tr = (0, A.K)(ej.mainAlbum),
                        to = ((e) => {
                            let {
                                    user: t,
                                    fullscreenPlayer: i,
                                    sonataState: { entityMeta: s },
                                    album: l,
                                } = (0, S.g)(),
                                { notify: n } = (0, b.l)(),
                                { formatMessage: r } = (0, o.A)(),
                                c = (0, f.e)();
                            return (0, y.c)(async () => {
                                if (!e) return;
                                let o = i.isOpened ? O.u.FULLSCREEN_ERROR : O.u.ERROR;
                                if (!t.isAuthorized)
                                    return void n((0, a.jsx)(g.h, { error: r({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: o });
                                let d = e.streamProgress,
                                    u = (null == s ? void 0 : s.id) === e.id && (null == s ? void 0 : s.albumId) === e.albumId;
                                if ((await e.setListeningFinishedStatus()) !== N.T.OK)
                                    n((0, a.jsx)(g.h, { error: r({ id: 'error-messages.error-during-action' }) }), { containerId: o });
                                else {
                                    var m, _;
                                    let t = !(null == d ? void 0 : d.hasEverFinished),
                                        i = null == c ? void 0 : c.state.queueState.entityList.value,
                                        a =
                                            null == i
                                                ? void 0
                                                : i.find((t) => {
                                                      let { entity: i } = t;
                                                      if ((0, E.b)(i)) {
                                                          var a, s;
                                                          let t = i.data.meta;
                                                          return t.realId === e.id && (null == (s = t.albums) || null == (a = s[0]) ? void 0 : a.id) === e.albumId;
                                                      }
                                                      return !1;
                                                  });
                                    (a && (a.entity.everFinished = !!t),
                                        u &&
                                            (null == s ? void 0 : s.streamProgress) &&
                                            (null == (m = s.streamProgress) ? void 0 : m.hasEverFinished) !== t &&
                                            (s.streamProgress.updateEverFinished(t), t && s.streamProgress.updateEndPositionSec(0)),
                                        (null == (_ = l.meta) ? void 0 : _.listeningFinished) &&
                                            !t &&
                                            (l.markTracksFinished({ withoutTracks: [e.id] }), l.setAlbumUnfinished(), l.setAllTracksUnfinished(!1)),
                                        null == d || d.updateEverFinished(t),
                                        l.meta && t && l.checkAllAlbumTrackFinished());
                                }
                            });
                        })(ej),
                        tc = ''.concat(z.U.TRACK, '-').concat(ej.id),
                        td = eR || eH.isMobile,
                        tu = (0, j.m)(ej, eF),
                        tm = '/album/:albumId/track/:trackId';
                    ej.albumId || (tm = '/track/:trackId');
                    let { shareLink: t_, pathname: tv } = (0, $.b)(tm, { params: { albumId: null != (eS = ej.albumId) ? eS : '', trackId: ej.id } }),
                        ty = ej.isUGC ? W.D.UGC_TRACK : W.D.TRACK,
                        tp = (0, k.A)({ entityVariant: ty, urlParams: { id: ej.id } }),
                        tx = ((e) => {
                            var t;
                            let { formatMessage: i } = (0, o.A)();
                            return i(
                                (null == e ? void 0 : e.type) === en.S.AUDIOBOOK
                                    ? { id: 'track-modal.audiobook-title' }
                                    : (null == e ? void 0 : e.isTrackPodcast) || (null == e || null == (t = e.mainAlbum) ? void 0 : t.isPodcast)
                                      ? { id: 'track-modal.podcast-title' }
                                      : { id: 'track-modal.title' },
                            );
                        })(ej),
                        tA = (0, T.C)(),
                        tT = !!(null == (t = ej.mainAlbum) ? void 0 : t.isNonMusic),
                        tC = (null == eQ ? void 0 : eQ.id) === ej.id && (null == eQ ? void 0 : eQ.albumId) === (null == (i = ej.mainAlbum) ? void 0 : i.id),
                        tk =
                            (null == e8 || null == (n = e8.meta) ? void 0 : n.listeningFinished) ||
                            (tC && (null == eQ || null == (ed = eQ.streamProgress) ? void 0 : ed.hasEverFinished)) ||
                            (null == (em = ej.streamProgress) ? void 0 : em.hasEverFinished),
                        th = e7.hasPlus && ej.isAvailableForDownload,
                        tI = eG.checkExperiment(H.z.WebEditorsFeatures, 'on'),
                        tE = e7.isAuthorized && eG.checkExperiment(H.z.WebNextTrackComplaintForm, 'on') && ej.isTrackMusic,
                        tN = !!(0, v.S)(null == eW ? void 0 : eW.state.currentContext.value),
                        { canRemoveTrackFromPlaylist: tO, removeTrackFromPlaylist: tb } = (0, el.s)(),
                        tf = (0, B.P)(),
                        tS = e6(null == (e_ = ej.mainAlbum) ? void 0 : e_.id, null == (ev = ej.mainAlbum) ? void 0 : ev.isNonMusic),
                        { isPlaying: tg, togglePlay: tj } = (0, V.B)({
                            seeds: null != (eg = null == ej ? void 0 : ej.seeds) ? eg : [],
                            pageIdForFrom: K.b.RADIO,
                            blockIdForFrom: tc,
                            parentContextId: (null == (ey = ej.mainAlbum) ? void 0 : ey.id) ? ''.concat(ej.mainAlbum.id, ':').concat(ej.id) : ej.entityId,
                        }),
                        tP = (0, y.c)(async () => {
                            (e2 || ej.isLiked || (e3(!0), null == e9 || e9()), await tn());
                        }),
                        tL = (0, y.c)(() => {
                            if (eq && e7.isAuthorized) return void eV();
                            !tf() && (tg || tj());
                        }),
                        tD = (0, y.c)(() => {
                            var e;
                            (eX.setTrack({ id: ej.id, albumId: (null == (e = ej.mainAlbum) ? void 0 : e.id) || null, isUGC: ej.isUGC || null }),
                                e1.isOpened && e1.close(),
                                ti.open());
                        }),
                        tR = (0, y.c)(() => {
                            ej.clipIds && tA((0, l.HO)(ej.clipIds));
                        }),
                        tM = (0, y.c)(() => {
                            if (eq && e7.isAuthorized) return void eV();
                            (e0.setTrack(ej), e1.isOpened && e1.close(), tt.open());
                        }),
                        tU = (0, y.c)(() => {
                            if (eq && e7.isAuthorized) return void eV();
                            e$.isSyncLyricsMode ? e$.hideSyncLyrics() : e$.showSyncLyrics();
                        }),
                        tw = (0, y.c)(() => {
                            (null == eK || eK(), null == eP || eP(!1));
                        }),
                        tK = (0, y.c)(() => {
                            (eJ.setTrackId(ej.id), e1.isOpened && e1.close(), te.open(), null == eP || eP(!1));
                        }),
                        // for PulseSync: BEGIN include LRCLIB results in track-menu lyrics availability
                        pulseSyncTrackMenu = (inject, renderItems) =>
                            pulseSyncRenderMenuItems(inject, () => {
                                // for PulseSync: BEGIN read the LRCLIB plain-text lyrics preference
                                const pulseSyncLrclibEnabled = window.nativeSettings?.get?.('modSettings.lrclib.useText') !== !1;
                                // for PulseSync: END read the LRCLIB plain-text lyrics preference
                                const pulseSyncHasCachedLyrics = tC && e$.syncLyrics.hasLyricsForTrack(ej.id);
                                return renderItems({
                                    withSyncLyricsItem:
                                        (ej.isSyncLyricsAvailable || ej.isSyncLyricsAvailableWithOfflineFeature || ej.hasSyncLyrics || pulseSyncHasCachedLyrics) &&
                                        e$.isOpened &&
                                        td,
                                    withLyricsItem: (ej.isLyricsAvailable || pulseSyncLrclibEnabled) && !e$.isOpened,
                                    withTrailerItem: (null == (ep = ej.trailer) ? void 0 : ep.isAvailable) && !e$.isOpened && eB,
                                });
                            });
                        // for PulseSync: END include LRCLIB results in track-menu lyrics availability
                    (0, q.N)(eL);
                    let tW = !tT,
                        tH = ej.isNonUserGenerated && !tT && !eG.checkExperiment(H.z.WebNextProductWithoutRecommendation, 'on'),
                        tX = !tT,
                        tG = tT && tr,
                        t$ = ej.isNonUserGenerated && (ej.albums.length || ej.mainAlbum),
                        tQ =
                            ej.isNonUserGenerated &&
                            !!(null == (ex = ej.artists) ? void 0 : ex.length) &&
                            ((null == (eA = ej.mainAlbum) ? void 0 : eA.isAudiobook) ||
                                (null == (eT = ej.mainAlbum) ? void 0 : eT.isAlbum) ||
                                ej.isTrackAudiobook ||
                                ej.isTrackMusic),
                        tZ = !tN && eQ,
                        tJ = e$.isPlayQueueMode && eK && !eZ,
                        t0 = (0, C.d)() && ej.isNonUserGenerated && (null == (eC = ej.clipIds) ? void 0 : eC.length),
                        t8 = {
                            variant: X.Y.TRACK,
                            id: ej.id,
                            title: ej.title,
                            path: tv,
                            trackArtistName: null == (eh = ej.mainArtist) ? void 0 : eh.name,
                            trackArtistId: null == (eI = ej.mainArtist) ? void 0 : eI.id,
                            trackAlbumId: ej.albumId,
                        };
                    // for PulseSync: BEGIN track context and native addon menu item rendering
                    const pulseSyncInjectTrackMenuItems = (items) => {
                        const inject = window.pulsesyncApi?.injectNativeSlotItems;
                        if (!inject) return items;
                        const [id, albumIdFromTrack] = String(ej.id ?? '').split(':', 2);
                        if (!id) return items;
                        const albumId = String(ej.albums?.[0]?.id ?? ej.albumId ?? ej.mainAlbum?.id ?? albumIdFromTrack ?? '').trim();
                        const tools = {
                            eventDetail: {
                                id,
                                url: albumId
                                    ? `/album/${encodeURIComponent(albumId)}/track/${encodeURIComponent(id)}`
                                    : `/track/${encodeURIComponent(id)}`,
                                ...(albumId ? { albumId } : {}),
                                ...(ej.title ? { title: String(ej.title) } : {}),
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
                                            eP?.(!1);
                                        },
                                        children: label,
                                        'data-pulsesync-addon-menu-item': '',
                                    },
                                    key,
                                );
                            },
                        };
                        const addonItems = inject('trackContextMenu', items, tools) ?? items;
                        return ej.isNonUserGenerated && ej.isAvailable && !e5.isOfflineModeEnabled
                            ? (inject('listeningTrackContextMenu', addonItems, tools) ?? addonItems)
                            : addonItems;
                    };
                    // for PulseSync: END track context and native addon menu item rendering
                    return ej.isRestrictedByContentSettings
                        ? null
                        : e5.isOfflineModeEnabled
                          ? (0, a.jsxs)(x.W1, {
                                isMobile: td,
                                placement: eD,
                                offsetOptions: 10,
                                open: eL,
                                onOpenChange: eP,
                                icon: eM,
                                size: eU,
                                containerDataTestId: _.Kq.track.TRACK_CONTEXT_MENU,
                                ariaLabel: e4({ id: 'interface-actions.context-menu' }),
                                variant: 'text',
                                ...eY,
                                // for PulseSync: BEGIN inject native addon items into the compact track context menu
                                children: pulseSyncRenderMenuItems(pulseSyncInjectTrackMenuItems, [
                                    th && (0, a.jsx)(ek, { track: ej }),
                                    ej.isNonUserGenerated && (0, a.jsx)(ee.H, { shareLink: t_, entityMeta: t8 }),
                                ]),
                                // for PulseSync: END inject native addon items into the compact track context menu
                            })
                          : (0, a.jsxs)(x.W1, {
                                isMobile: td,
                                placement: eD,
                                offsetOptions: 10,
                                open: eL,
                                onOpenChange: eP,
                                icon: eM,
                                size: eU,
                                containerDataTestId: _.Kq.track.TRACK_CONTEXT_MENU,
                                ariaLabel: e4({ id: 'interface-actions.context-menu' }),
                                variant: 'text',
                                ...eY,
                                // for PulseSync: BEGIN inject native addon items into the track context menu
                                children: pulseSyncTrackMenu(pulseSyncInjectTrackMenuItems, ({ withSyncLyricsItem: tY, withLyricsItem: tq, withTrailerItem: tV }) => [
                                    (0, a.jsx)(eN, { track: ej }),
                                    td && (0, a.jsx)(es.C, { getDescriptionTexts: ej.getDescriptionTexts, entityId: ej.id }),
                                    tI && (0, a.jsx)(h.d, { entityVariant: ty, adminUrl: tp }),
                                    tT && (0, a.jsx)(ei, { onClick: to, isFinished: tk }),
                                    tW && (0, a.jsx)(Z.T, { onClick: tP, isLiked: ej.isLiked, disabled: !e7.isAuthorized }),
                                    tV &&
                                        (0, a.jsx)(u.F, {
                                            blockType: d.EntityTypes.Menu,
                                            blockId: d.EntityTypes.Menu,
                                            blockPosX: 1,
                                            blockPosY: 1,
                                            objectsCount: 1,
                                            children: (0, a.jsx)(m.B, {
                                                objectType: d.DomainObjectType.Track,
                                                objectId: ej.id,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, a.jsx)(ef, { track: ej, utmLink: ew }),
                                            }),
                                        }),
                                    tH && (0, a.jsx)(ea.C, { onClick: tL, variant: G.I.TRACK, disabled: !ej.isAvailable || (tS && td), onOpenMenuChange: eP }),
                                    t0 &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tR,
                                            icon: (0, a.jsx)(p.t, { variant: 'clip', size: 'xxs' }),
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_CLIP_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'non-music.navigate-to-clip' }),
                                        }),
                                    th && (0, a.jsx)(ek, { track: ej }),
                                    // for PulseSync: BEGIN insert the download-to-file track menu action
                                    th && (0, a.jsx)(downloadTrackToFile, { track: ej }),
                                    // for PulseSync: END insert the download-to-file track menu action
                                    tZ &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: ts,
                                            icon: (0, a.jsx)(p.t, { variant: 'playNext', size: 'xxs' }),
                                            disabled: !e7.isAuthorized,
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_PLAY_NEXT_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'play-queue.play-next' }),
                                        }),
                                    tZ &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tl,
                                            icon: (0, a.jsx)(p.t, { variant: 'playLast', size: 'xxs' }),
                                            disabled: !e7.isAuthorized,
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_PLAY_LAST_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'play-queue.play-last' }),
                                        }),
                                    tY &&
                                        !e$.isSyncLyricsMode &&
                                        (0, a.jsx)(x.Dr, {
                                            className: (0, s.$)({ [eu().syncLyrics]: eR }),
                                            onClick: tU,
                                            icon: (0, a.jsx)(p.t, { variant: 'syncLyrics', size: 'xxs' }),
                                            disabled: !e7.isAuthorized,
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_SHOW_SYNC_LYRICS_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'interface-actions.open-sync-lyrics' }),
                                        }),
                                    tY &&
                                        e$.isSyncLyricsMode &&
                                        (0, a.jsx)(x.Dr, {
                                            className: (0, s.$)({ [eu().syncLyrics]: eR }),
                                            onClick: tU,
                                            icon: (0, a.jsx)(p.t, { variant: 'syncLyrics', size: 'xxs' }),
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_HIDE_SYNC_LYRICS_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'interface-actions.hide-sync-lyrics' }),
                                        }),
                                    tJ &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tw,
                                            icon: (0, a.jsx)(p.t, { variant: 'bucket', size: 'xxs' }),
                                            children: (0, a.jsx)(c.A, { id: 'play-queue.delete-from-queue' }),
                                        }),
                                    tX && (0, a.jsx)(Q.D, { onClick: tu, isDisliked: ej.isDisliked }),
                                    ej.isAddToPlaylistAvailable && (0, a.jsx)(ec.$, { track: ej }),
                                    tq &&
                                        (0, a.jsx)(x.Dr, {
                                            disabled: !e7.isAuthorized,
                                            onClick: tM,
                                            icon: (0, a.jsx)(p.t, { variant: 'lyrics', size: 'xxs' }),
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_LYRICS_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'interface-actions.open-lyrics' }),
                                        }),
                                    ej.isNonUserGenerated && (0, a.jsx)(ee.H, { shareLink: t_, entityMeta: t8 }),
                                    t$ &&
                                        (null == (eE = ej.mainAlbum) ? void 0 : eE.url) &&
                                        (0, a.jsx)(J.f, { albumUrl: ej.mainAlbum.url, albumType: ej.mainAlbum.type, trackType: ej.type }),
                                    tQ && ej.artists[0] && (0, a.jsx)(eo.o, { artists: ej.artists }),
                                    tG &&
                                        (0, a.jsx)(et.U, {
                                            onClick: tr,
                                            isLiked: null == (eO = ej.mainAlbum) ? void 0 : eO.isLiked,
                                            albumType: null == (eb = ej.mainAlbum) ? void 0 : eb.type,
                                        }),
                                    ej.isUGC && (0, a.jsx)(er, { track: ej }),
                                    td &&
                                        tO &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tb,
                                            icon: (0, a.jsx)(p.t, { variant: 'bucket', size: 'xxs' }),
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_REMOVE_TRACK_FROM_PLAYLIST_BUTTON,
                                            children: (0, a.jsx)(c.A, { id: 'playlist-actions.remove-from-playlist' }),
                                        }),
                                    !td &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tD,
                                            icon: (0, a.jsx)(p.t, { variant: 'info', size: 'xxs' }),
                                            'data-test-id': _.Kq.track.TRACK_CONTEXT_MENU_ABOUT_TRACK_BUTTON,
                                            children: tx,
                                        }),
                                    tE &&
                                        (0, a.jsx)(x.Dr, {
                                            onClick: tK,
                                            icon: (0, a.jsx)(p.t, { variant: 'complain', size: 'xxs' }),
                                            children: (0, a.jsx)(c.A, { id: 'interface-actions.report-problem' }),
                                        }),
                                ]),
                                // for PulseSync: END inject native addon items into the track context menu
                            });
                });
        },
        12079: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => v });
            var a = i(88800),
                s = i(53548),
                l = i(50987),
                n = i(67318),
                r = i(62518),
                o = i(54915),
                c = i(63476),
                d = i(29595),
                u = i(74965),
                m = i(72288),
                _ = i(66943);
            let v = () => {
                let { playlist: e, trackIndex: t } = (0, s.useContext)(o.x) || {},
                    { notify: i } = (0, u.l)(),
                    { playlist: v } = (0, m.g)(),
                    { formatMessage: y } = (0, l.A)(),
                    p = (0, s.useCallback)(async () => {
                        let s = !1;
                        if (
                            (e &&
                                'number' == typeof t &&
                                (await e.changePlaylist((0, r.M)({ operation: c.y.DELETE, startPosition: t, endPosition: t + 1 }))) === n.Y.OK &&
                                (s = !0),
                            s)
                        ) {
                            if (e && 'number' == typeof t) {
                                var l;
                                e.uuid === (null == (l = v.meta) ? void 0 : l.uuid) && (v.removeTracksFromItems(t, 1), v.search.setFocus());
                            }
                        } else i((0, a.jsx)(_.h, { error: y({ id: 'playlist-errors.failed-to-remove-track' }) }), { containerId: d.u.ERROR });
                    }, [e, t, v, i, y]);
                return { canRemoveTrackFromPlaylist: !!(null == e ? void 0 : e.canUserChange), removeTrackFromPlaylist: p };
            };
        },
        12241: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            let a = (0, i(53548).createContext)({ sourceContextData: null });
        },
        14357: (e) => {
            e.exports = {
                searchSection: 'PlaylistSelectionMenuContent_searchSection__OHi2V',
                searchField: 'PlaylistSelectionMenuContent_searchField__Vaytx',
                searchIcon: 'PlaylistSelectionMenuContent_searchIcon__fB_D2',
                menuItems: 'PlaylistSelectionMenuContent_menuItems__jk4uG',
                createPlaylistButton: 'PlaylistSelectionMenuContent_createPlaylistButton__sAIGn',
                menuDivider: 'PlaylistSelectionMenuContent_menuDivider__QeEUe',
            };
        },
        16717: (e, t, i) => {
            'use strict';
            i.d(t, { J: () => n });
            var a = i(4370),
                s = i(34303),
                l = i(67174);
            let n = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                    { href: i } = (0, l.u)(a.Z.video.href, { query: { [s.K.IDS]: e.join(','), [s.K.ACTIVE_INDEX]: String(t) } });
                return i;
            };
        },
        17055: (e, t, i) => {
            'use strict';
            i.d(t, { b: () => s });
            var a = i(44349);
            function s(e) {
                return (null == e ? void 0 : e.data.type) === a.R.Music;
            }
        },
        17387: (e, t, i) => {
            'use strict';
            i.d(t, { s: () => s });
            var a = i(51235);
            let s = (e, t) => {
                var i, s, l;
                if (!e) return [];
                if (null == (s = e[0]) || null == (i = s.decomposed) ? void 0 : i.length) return e;
                let n = null != (l = null == t ? void 0 : t.map((e) => e.id).sort()) ? l : [],
                    r = e.map((e) => e.id).sort();
                return (0, a.A)(n, r) ? [] : e.filter((e) => !e.various);
            };
        },
        18610: (e, t, i) => {
            'use strict';
            i.d(t, { p: () => s });
            var a = i(53548);
            let s = () =>
                (0, a.useCallback)((e) => {
                    {
                        let t = window.history.state;
                        window.history.pushState(t, '', e);
                    }
                }, []);
        },
        20584: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { h: () => a }),
                (function (e) {
                    ((e.BASED_ON_ENTITY_BY_DEFAULT = 'BASED_ON_ENTITY_BY_DEFAULT'),
                        (e.USER_TRACKS = 'USER_TRACKS'),
                        (e.DOWNLOADED_TRACKS = 'DOWNLOADED_TRACKS'),
                        (e.SEARCH = 'SEARCH'),
                        (e.MUSIC_HISTORY = 'MUSIC_HISTORY'),
                        (e.MUSIC_HISTORY_SEARCH = 'MUSIC_HISTORY_SEARCH'),
                        (e.ARTIST_MY_COLLECTION = 'ARTIST_MY_COLLECTION'),
                        (e.ARTIST_FAMILIAR_FROM_WAVE = 'ARTIST_FAMILIAR_FROM_WAVE'));
                })(a || (a = {})));
        },
        26401: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => _ });
            var a = i(88800),
                s = i(18755),
                l = i(27277),
                n = i(29595),
                r = i(74965),
                o = i(9630),
                c = i(72288),
                d = i(87528),
                u = i(28661),
                m = i(79546);
            function _(e, t, i) {
                let { notify: _ } = (0, r.l)(),
                    { fullscreenPlayer: v } = (0, c.g)(),
                    y = (0, o.e)(),
                    p = (0, u.e)(null == e ? void 0 : e.type);
                return (0, s.c)(() => {
                    if (!e) return;
                    let s = t === m.N.LAST || t === m.N.NEXT,
                        r = s ? i : void 0,
                        o = s ? void 0 : i;
                    switch (t) {
                        case m.N.LAST:
                            null == y || y.injectLast({ entitiesData: [{ type: l.z4.Unloaded, meta: { id: e.entityId } }], sourceContextData: r });
                            break;
                        case m.N.NEXT:
                            null == y || y.injectNext({ entitiesData: [{ type: l.z4.Unloaded, meta: { id: e.entityId } }], sourceContextData: r });
                            break;
                        case m.N.REMOVE:
                            o && (null == y || y.removeAndLoadEntities({ positions: o }));
                            break;
                        case m.N.HIDE:
                            (null == o ? void 0 : o.length) && (null == y || y.hide({ positions: o }));
                    }
                    let c = v.isOpened ? n.u.FULLSCREEN_INFO : n.u.INFO;
                    _((0, a.jsx)(d.l, { entityVariant: p, variant: t, entityTitle: e.title, coverUri: e.coverUri }), { containerId: c });
                });
            }
        },
        28661: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => l });
            var a = i(80629),
                s = i(15077);
            let l = (e) => {
                switch (e) {
                    case a.S.PODCAST:
                        return s.c.PODCAST_EPISODE;
                    case a.S.AUDIOBOOK:
                        return s.c.AUDIOBOOK_EPISODE;
                    default:
                        return s.c.TRACK;
                }
            };
        },
        29831: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => s });
            var a = i(48987);
            let s = (e, t) => {
                let { seconds: i, hours: s, minutes: l } = (0, a.e)(e);
                return t({ id: 'time.hours-minutes-seconds' }, { hours: s, minutes: l, seconds: i });
            };
        },
        31633: (e) => {
            e.exports = { syncLyrics: 'TrackContextMenu_syncLyrics___CDVn' };
        },
        33139: (e, t, i) => {
            'use strict';
            i.d(t, { o: () => A });
            var a = i(88800),
                s = i(84961),
                l = i(50987),
                n = i(17392),
                r = i(19696),
                o = i(42551),
                c = i(59927),
                d = i(40634),
                u = i(72288),
                m = i(74648),
                _ = i(18755),
                v = i(78940),
                y = i(31633),
                p = i.n(y);
            let x = (0, s.PA)((e) => {
                    let { className: t, artist: i, ...s } = e,
                        { fullscreenPlayer: l } = (0, u.g)(),
                        n = (0, v.Z)(i.url),
                        c = (0, _.c)((e) => {
                            (n(e), l.close());
                        });
                    return (0, a.jsx)(o.Dr, {
                        className: t,
                        onClick: c,
                        icon: (0, a.jsx)(r.t, { className: p().navigateToAlbumIcon, variant: 'artist', size: 'xxs' }),
                        ...s,
                        children: (0, a.jsx)(m.A, { id: 'interface-actions.navigate-to-artist' }),
                    });
                }),
                A = (0, s.PA)((e) => {
                    let { className: t, artists: i } = e,
                        {
                            settings: { isMobile: s },
                        } = (0, u.g)(),
                        { formatMessage: m } = (0, l.A)();
                    return 1 === (0, c.A)(null != i ? i : []) && i[0]
                        ? (0, a.jsx)(x, { className: t, artist: i[0], 'data-test-id': n.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_ARTIST })
                        : (0, a.jsx)(o.W1, {
                              isMobile: s,
                              icon: (0, a.jsx)(r.t, { variant: 'artist', size: 'xxs' }),
                              label: m({ id: 'interface-actions.navigate-to-artists' }),
                              ariaLabel: m({ id: 'interface-actions.navigate-to-artists' }),
                              className: t,
                              'data-test-id': n.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_ARTIST,
                              children: i.map((e) => (0, a.jsx)(d.V, { artist: e }, e.id)),
                          });
                });
        },
        33145: (e, t, i) => {
            'use strict';
            i.d(t, { $: () => ee });
            var a = i(88800),
                s = i(84961),
                l = i(53548),
                n = i(50987),
                r = i(17392),
                o = i(92998),
                c = i(72288),
                d = i(58390),
                u = i(91927),
                m = i(18755),
                _ = i(67318),
                v = i(1883),
                y = i(29595),
                p = i(74965),
                x = i(67174),
                A = i(5279),
                T = i(74648),
                C = i(56949),
                k = i(19696),
                h = i(42551),
                I = i(42174),
                E = i(72354),
                N = i.n(E);
            let O = (0, s.PA)((e) => {
                let { track: t } = e,
                    { formatMessage: i } = (0, n.A)(),
                    s = (0, I.K)(t);
                return (0, a.jsxs)(h.Dr, {
                    className: N().root,
                    onClick: s,
                    'data-test-id': r.Kq.track.TRACK_SUBMENU_LIKE_PLAYLIST_BUTTON,
                    children: [
                        (0, a.jsx)(T.A, { id: 'entity-names.liked-playlist' }),
                        t.isLiked &&
                            (0, a.jsx)(k.t, {
                                className: N().icon,
                                size: 'xxs',
                                variant: 'check',
                                'aria-label': i({ id: 'entity-names.track-in-playlist' }),
                                'data-test-id': r.Kq.track.TRACK_SUBMENU_IN_PLAYLIST_ICON,
                            }),
                    ],
                });
            });
            var b = i(24767),
                f = i(62518),
                S = i(63476),
                g = i(59304),
                j = i(81261),
                P = i.n(j);
            let L = () =>
                (0, a.jsx)(g.$, {
                    message: (0, a.jsx)(b.t, {
                        className: P().message,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        children: (0, a.jsx)(T.A, { id: 'playlist-errors.failed-to-remove-track' }),
                    }),
                });
            var D = i(15077),
                R = i(81877),
                M = i(91292),
                U = i(3895),
                w = i.n(U);
            let K = (0, s.PA)((e) => {
                let { entityTitle: t, entityVariant: i, entityCoverUri: s, playlist: n, closeToast: r } = e,
                    { fullscreenPlayer: o } = (0, c.g)(),
                    d = (0, m.c)(() => {
                        o.isOpened && o.close();
                    }),
                    u = (0, l.useMemo)(() => {
                        let e,
                            s = {
                                trackName: (0, a.jsxs)(b.t, {
                                    className: w().title,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    lineClamp: 1,
                                    children: ['\xa0', t, '\xa0'],
                                }),
                                playlistName: (0, a.jsx)(M.N, {
                                    className: w().link,
                                    href: n.url,
                                    onClick: d,
                                    children: (0, a.jsxs)(b.t, {
                                        className: w().playlistTitle,
                                        variant: 'div',
                                        type: 'controls',
                                        size: 'm',
                                        lineClamp: 1,
                                        children: ['\xa0', n.title, '\xa0'],
                                    }),
                                }),
                            };
                        switch (i) {
                            case D.c.PODCAST_EPISODE:
                                e = (0, a.jsx)(T.A, { id: 'notifications-info.removed-podcast-episode-from-playlist', values: s });
                                break;
                            case D.c.AUDIOBOOK_EPISODE:
                                e = (0, a.jsx)(T.A, { id: 'notifications-info.removed-audiobook-episode-from-playlist', values: s });
                                break;
                            default:
                                e = (0, a.jsx)(T.A, { id: 'notifications-info.removed-track-from-playlist', values: s });
                        }
                        return (0, a.jsx)(b.t, { className: w().message, variant: 'div', type: 'controls', size: 'm', lineClamp: 1, children: e });
                    }, [t, i, d, n.title, n.url]);
                return (0, a.jsx)(g.$, {
                    closeToast: r,
                    message: u,
                    cover: (0, a.jsx)(R.B, { className: w().image, src: s, withAvatarReplace: !0, size: 100, fit: 'cover', alt: t }),
                    coverRadius: 's',
                });
            });
            var B = i(28661),
                z = i(68340),
                F = i.n(z);
            let Y = (0, s.PA)((e) => {
                let { playlist: t, track: i } = e,
                    { formatMessage: s } = (0, n.A)(),
                    l = (0, A.R)(),
                    o = (() => {
                        let { notify: e } = (0, p.l)(),
                            { playlist: t, fullscreenPlayer: i } = (0, c.g)(),
                            s = (0, m.c)((s) => {
                                var l, n;
                                let { withSuccessNotification: r, withPageRefresh: o, playlist: c, track: d } = s;
                                if (r && d && c) {
                                    let t = (0, B.e)(d.type);
                                    e((0, a.jsx)(K, { entityTitle: d.title, entityVariant: t, entityCoverUri: null != (n = d.coverUri) ? n : '', playlist: c }), {
                                        containerId: i.isOpened ? y.u.FULLSCREEN_INFO : y.u.INFO,
                                    });
                                }
                                o && (null == c ? void 0 : c.uuid) === (null == (l = t.meta) ? void 0 : l.uuid) && t.refresh();
                            }),
                            l = (0, m.c)((t) => {
                                let { withFailNotification: s } = t;
                                s && e((0, a.jsx)(L, {}), { containerId: i.isOpened ? y.u.FULLSCREEN_ERROR : y.u.ERROR });
                            });
                        return (0, m.c)(async (e) => {
                            let { playlist: t, track: i, trackIndex: a, withSuccessNotification: n = !0, withFailNotification: r = !0, withPageRefresh: o = !0 } = e,
                                c = await t.changePlaylist((0, f.M)({ operation: S.y.DELETE, startPosition: a, endPosition: a + 1 }));
                            return (c === _.Y.OK ? s({ withSuccessNotification: n, withPageRefresh: o, playlist: t, track: i }) : l({ withFailNotification: r }), c);
                        });
                    })(),
                    { isTrackInPlaylist: d, trackIndexInPlaylist: u } = ((e, t) => {
                        var i, a;
                        let s = -1;
                        return (
                            (null == (i = e.tracks) ? void 0 : i.length) &&
                                (s =
                                    null == (a = e.tracks)
                                        ? void 0
                                        : a.findIndex((e) => (e.albumId ? String(e.id) === t.id && e.albumId === t.albumId : String(e.id) === t.id))),
                            { isTrackInPlaylist: s > -1, trackIndexInPlaylist: s }
                        );
                    })(t, i),
                    v = (0, m.c)(() => {
                        d ? o({ playlist: t, track: i, trackIndex: u }) : l({ playlist: t, track: i });
                    });
                return (0, a.jsxs)(h.Dr, {
                    className: F().root,
                    onClick: v,
                    'data-test-id': r.Kq.track.TRACK_SUBMENU_ITEM,
                    children: [
                        (0, a.jsx)(b.t, { variant: 'div', size: 'm', lineClamp: 1, children: t.title }),
                        d &&
                            (0, a.jsx)(k.t, {
                                className: F().icon,
                                size: 'xxs',
                                variant: 'check',
                                'aria-label': s({ id: 'entity-names.track-in-playlist' }),
                                'data-test-id': r.Kq.track.TRACK_SUBMENU_IN_PLAYLIST_ICON,
                            }),
                    ],
                });
            });
            var q = i(1952),
                V = i(46054),
                W = i.n(V);
            let H = (e) => {
                    let { forwardRef: t, className: i, ...s } = e;
                    return (0, a.jsx)(h.Dr, { className: i, ref: t, ...s, children: (0, a.jsx)(q.W, { isActive: !0, className: W().shimmer }) });
                },
                X = (0, l.forwardRef)((e, t) => {
                    let { ...i } = e;
                    return (0, a.jsx)(H, { ...i, forwardRef: t });
                });
            var G = i(39344),
                $ = i.n(G);
            let Q = (0, s.PA)((e) => {
                let { track: t, searchQuery: i } = e,
                    {
                        playlists: s,
                        showLikes: o,
                        isLoading: d,
                        isEmpty: u,
                        scrollContainerRef: _,
                        virtualizer: v,
                    } = ((e) => {
                        var t, i;
                        let { track: a, searchQuery: s } = e,
                            { contextMenuTrackPlaylists: r } = (0, c.g)(),
                            { formatMessage: o } = (0, n.A)(),
                            d = r.getFilteredPlaylists(s),
                            u = o({ id: 'entity-names.liked-playlist' }).toLowerCase().includes(s.trim().toLowerCase()),
                            m = r.playlistsLoadingState.isResolved && !a.isTrackNonMusic && u,
                            _ = (0, l.useRef)(null),
                            v = (0, C.Te)({
                                count: d.length,
                                getScrollElement: () => _.current,
                                estimateSize: () => 36,
                                getItemKey: (e) => {
                                    var t, i;
                                    return null != (i = null == (t = d[e]) ? void 0 : t.uuid) ? i : e;
                                },
                                paddingStart: 36 * !!m,
                                overscan: 2,
                            }),
                            y = null != (i = null == (t = v.getVirtualItems()[0]) ? void 0 : t.index) ? i : 0;
                        return (
                            (0, l.useEffect)(() => {
                                v.scrollToOffset(0);
                            }, [s, v]),
                            (0, l.useEffect)(() => {
                                r.fetchPlaylistTracks(y, s);
                            }, [r, y, d.length, s]),
                            {
                                playlists: d,
                                showLikes: m,
                                isLoading: r.isPlaylistsLoading,
                                isEmpty: !r.isPlaylistsLoading && !d.length && !m,
                                scrollContainerRef: _,
                                virtualizer: v,
                            }
                        );
                    })({ track: t, searchQuery: i }),
                    y = (0, m.c)((e) => {
                        e.stopPropagation();
                    }),
                    p = Array.from({ length: 10 }, (e, t) => (0, a.jsx)(X, {}, t));
                return (0, a.jsxs)('div', {
                    ref: _,
                    className: $().listPlaylist,
                    onTouchMoveCapture: y,
                    children: [
                        (0, a.jsxs)('div', {
                            className: $().virtualPlaylistList,
                            style: { height: v.getTotalSize() },
                            children: [
                                o && (0, a.jsx)(O, { track: t }),
                                v.getVirtualItems().map((e) =>
                                    (0, a.jsx)(
                                        'div',
                                        {
                                            ref: v.measureElement,
                                            className: $().virtualPlaylistItem,
                                            'data-index': e.index,
                                            style: { transform: 'translate3d(0, '.concat(e.start, 'px, 0)') },
                                            children: ((e) => {
                                                let i = s[e];
                                                return (null == i ? void 0 : i.tracksLoadingState.isResolved)
                                                    ? (0, a.jsx)(Y, { track: t, playlist: i })
                                                    : (0, a.jsx)(X, {});
                                            })(e.index),
                                        },
                                        e.key,
                                    ),
                                ),
                            ],
                        }),
                        d && p,
                        u &&
                            (0, a.jsx)('div', {
                                className: $().emptyState,
                                'data-test-id': r.Kq.track.TRACK_SUBMENU_EMPTY_STATE,
                                children: (0, a.jsx)(T.A, { id: 'search-results.not-found-title' }),
                            }),
                    ],
                });
            });
            var Z = i(48416),
                J = i.n(Z);
            let ee = (0, s.PA)((e) => {
                let { track: t } = e,
                    {
                        user: i,
                        contextMenuTrackPlaylists: s,
                        settings: { isMobile: T },
                    } = (0, c.g)(),
                    { formatMessage: C } = (0, n.A)(),
                    k = ((e) => {
                        let { createPlaylist: t, fullscreenPlayer: i } = (0, c.g)(),
                            { notify: s } = (0, p.l)(),
                            l = (0, d.useRouter)(),
                            { formatMessage: r } = (0, n.A)(),
                            o = (0, A.R)(),
                            T = (0, m.c)(async (e) => {
                                var i;
                                if (
                                    (await t.create({ title: r({ id: 'entity-names.new-playlist' }), visibility: u.L.PUBLIC }),
                                    !(null == t || null == (i = t.meta) ? void 0 : i.uuid))
                                )
                                    return null;
                                if ((await o({ playlist: t.meta, track: e, withPageRefresh: !1, withFailNotification: !1, withSuccessNotification: !1 })) === _.Y.OK) {
                                    let { href: e } = (0, x.u)('/playlists/:playlistUuid', { params: { playlistUuid: t.meta.uuid } });
                                    return (t.reset(), e);
                                }
                                return null;
                            });
                        return (0, m.c)(async () => {
                            let t = await T(e);
                            t ? (i.isOpened && i.close(), l.push(t)) : s((0, a.jsx)(v.p, {}), { containerId: i.isOpened ? y.u.FULLSCREEN_ERROR : y.u.ERROR });
                        });
                    })(t),
                    h = (0, l.useCallback)((e) => (0, a.jsx)(Q, { track: t, searchQuery: e }), [t]);
                return (0, a.jsx)(o.a, {
                    isMobile: T,
                    onShow: s.loadPlaylistsWithoutTracks,
                    label: C({ id: 'playlist-actions.add-track-to-playlist' }),
                    disabled: !i.isAuthorized,
                    listClassName: J().menuContent,
                    onCreatePlaylist: k,
                    renderPlaylists: h,
                    searchInputDataTestId: r.Kq.track.TRACK_SUBMENU_SEARCH_INPUT,
                    resetSearchButtonDataTestId: r.Kq.track.TRACK_SUBMENU_SEARCH_RESET_BUTTON,
                    createPlaylistButtonDataTestId: r.Kq.track.TRACK_SUBMENU_ADD_PLAYLIST_BUTTON,
                    containerDataTestId: r.Kq.track.TRACK_SUBMENU,
                    'data-test-id': r.Kq.track.TRACK_CONTEXT_MENU_ADD_TO_PLAYLIST_BUTTON,
                });
            });
        },
        34126: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => s });
            var a = i(70565);
            let s = (e, t) => {
                var i, s;
                let l = null == (i = null == t ? void 0 : t.withLink) || i,
                    n = null != (s = null == t ? void 0 : t.isMobile) && s,
                    { isNonUserGenerated: r } = (0, a.I)(e);
                return l && !n && r;
            };
        },
        34303: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => a });
            var a = (function (e) {
                return (
                    (e.TAB = 'tab'),
                    (e.URL = 'url'),
                    (e.ACTIVE_TAB = 'activeTab'),
                    (e.BLOCK = 'block'),
                    (e.IDS = 'ids'),
                    (e.ACTIVE_INDEX = 'activeIndex'),
                    (e.SORT = 'sort'),
                    (e.OPEN_TRAILER = 'openTrailer'),
                    (e.DEEPLINK = 'deeplink'),
                    (e.SEEDS = 'seeds'),
                    (e.STATION_ID = 'stationId'),
                    (e.OPEN_PLAYER = 'openPlayer'),
                    (e.SCREEN = 'screen'),
                    (e.CLID = 'clid'),
                    (e.UTM_SOURCE = 'utm_source'),
                    (e.YCLID = 'yclid'),
                    (e.UTM_CAMPAIGN = 'utm_campaign'),
                    (e.UTM_MEDIUM = 'utm_medium'),
                    (e.REF_ID = 'ref_id'),
                    (e.LUMEN_AWAKE_PARAM = 'shouldAwakeLumen'),
                    (e.BEST_PLAY = 'bestPlay'),
                    (e.TEXT = 'text'),
                    e
                );
            })({});
        },
        34945: (e, t, i) => {
            'use strict';
            i.d(t, { P: () => o });
            var a = i(88800),
                s = i(65724),
                l = i(17392),
                n = i(97811),
                r = i.n(n);
            let o = (e) => {
                let { className: t, stopAnimation: i } = e;
                return (0, a.jsx)('div', { className: (0, s.$)(r().root, { [r().root_stopAnimation]: i }, t), 'data-test-id': l.S7.PLAYING_ANIMATION });
            };
        },
        34979: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => y });
            var a = i(88800),
                s = i(84961),
                l = i(53548),
                n = i(74648),
                r = i(17392),
                o = i(64485),
                c = i(80629),
                d = i(18755),
                u = i(19696),
                m = i(42551),
                _ = i(78940),
                v = i(72288);
            let y = (0, s.PA)((e) => {
                let { className: t, albumType: i, albumUrl: s, trackType: y } = e,
                    { fullscreenPlayer: p } = (0, v.g)(),
                    x = (0, _.Z)(s),
                    A = (0, l.useMemo)(() => {
                        switch (i) {
                            case o._.AUDIOBOOK:
                                return (0, a.jsx)(n.A, { id: 'non-music.navigate-to-book-album' });
                            case o._.ALBUM:
                            case o._.SINGLE:
                                return (0, a.jsx)(n.A, { id: 'interface-actions.navigate-to-album' });
                            case o._.PODCAST:
                                return (0, a.jsx)(n.A, { id: 'non-music.navigate-to-podcast-album' });
                            default:
                                return null;
                        }
                    }, [i]),
                    T = (0, l.useMemo)(() => {
                        switch (y) {
                            case c.S.AUDIOBOOK:
                                return (0, a.jsx)(n.A, { id: 'non-music.navigate-to-book-album' });
                            case c.S.TRACK:
                            case c.S.MUSIC:
                                return (0, a.jsx)(n.A, { id: 'interface-actions.navigate-to-album' });
                            case c.S.PODCAST:
                                return (0, a.jsx)(n.A, { id: 'non-music.navigate-to-podcast-album' });
                            default:
                                return null;
                        }
                    }, [y]),
                    C = (0, d.c)(() => {
                        (x(), p.close());
                    }),
                    k = (0, l.useMemo)(
                        () =>
                            i ? ([o._.ALBUM, o._.SINGLE].includes(i) ? 'album' : 'podcasts') : y ? ([c.S.TRACK, c.S.MUSIC].includes(y) ? 'album' : 'podcasts') : 'album',
                        [i, y],
                    );
                return A || T
                    ? (0, a.jsx)(m.Dr, {
                          className: t,
                          onClick: C,
                          icon: (0, a.jsx)(u.t, { variant: k, size: 'xxs' }),
                          'data-test-id': r.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_ALBUM,
                          children: A || T,
                      })
                    : null;
            });
        },
        36702: (e) => {
            e.exports = {
                root: 'DownloadingProgress_root__2Wsc5',
                cancelIcon: 'DownloadingProgress_cancelIcon__Eq2uD',
                progressBar: 'DownloadingProgress_progressBar__ajbBU',
            };
        },
        38501: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => s });
            var a = i(72288);
            let s = () => {
                let {
                    settings: { isMobile: e },
                } = (0, a.g)();
                return !e;
            };
        },
        39267: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => A });
            var a = i(88800),
                s = i(65724),
                l = i(84961),
                n = i(53548),
                r = i(50987),
                o = i(17392),
                c = i(15757),
                d = i(81038),
                u = i(72288),
                m = i(81877),
                _ = i(16704),
                v = i(34945),
                y = i(11325),
                p = i.n(y);
            let x = (0, l.PA)((e) => {
                    let {
                            className: t,
                            isAvailable: i,
                            isCoverAvailable: l = i,
                            hasContentRestrictionModalAccess: n,
                            isDisliked: y,
                            coverUri: x,
                            title: A,
                            onPlayButtonClick: T,
                            isPlaying: C,
                            isCurrent: k,
                            radius: h,
                            isPlayButtonLoading: I,
                            isLoading: E,
                            shouldShowControl: N = !0,
                            ariaDescribedBy: O,
                            ignoreDislikedStyles: b,
                            entityCoverStyle: f,
                            forwardRef: S,
                            playButtonIconSize: g = 'xs',
                            alt: j,
                            withLoadingIndicator: P,
                            coverClassName: L,
                            entityCoverClassName: D,
                            controlClassName: R,
                            fallbackIconSize: M = 'xs',
                        } = e,
                        { formatMessage: U } = (0, r.A)(),
                        {
                            settings: { isMobile: w },
                        } = (0, u.g)();
                    return (0, a.jsx)('div', {
                        className: (0, s.$)(p().root, t, {
                            [p().root_disabled]: !i,
                            [p().root_withModalAccess]: n,
                            [p().root_current]: k,
                            [p().root_disliked]: y && !b,
                            [p().root_playing]: C,
                        }),
                        'data-test-id': o.S7.PLAY_BUTTON_WITH_COVER,
                        children: (0, a.jsxs)(c.t, {
                            className: (0, s.$)(p().cover, L),
                            radius: h,
                            children: [
                                (0, a.jsx)(m.B, {
                                    className: (0, s.$)(p().coverImage, D),
                                    src: x,
                                    size: 100,
                                    alt: null != j ? j : U({ id: 'entity-names.track-name' }, { trackName: A }),
                                    fit: 'cover',
                                    withAvatarReplace: !0,
                                    isAvailable: l,
                                    fallbackIconSize: M,
                                    style: f,
                                    withLoadingIndicator: P,
                                }),
                                N &&
                                    (0, a.jsxs)('div', {
                                        className: (0, s.$)(p().control, R),
                                        children: [
                                            !E && (0, a.jsx)(v.P, { stopAnimation: !C, className: p().playingAnimation }),
                                            E && w && (0, a.jsx)(d.y, { size: 'xs', className: p().spinner }),
                                            !w &&
                                                (0, a.jsx)(_.D, {
                                                    ref: S,
                                                    variant: 'filled',
                                                    className: (0, s.$)(p().playButton, { [p().playButton_loading]: I }),
                                                    iconClassName: p().playButtonIcon,
                                                    isPlaying: C,
                                                    onClick: T,
                                                    iconSize: g,
                                                    ariaDescribedBy: O,
                                                    disabled: !i && !n,
                                                }),
                                        ],
                                    }),
                            ],
                        }),
                    });
                }),
                A = (0, n.forwardRef)((e, t) => (0, a.jsx)(x, { forwardRef: t, ...e }));
        },
        39344: (e) => {
            e.exports = {
                listPlaylist: 'ContextMenuPlaylistsList_listPlaylist__0oWLm',
                emptyState: 'ContextMenuPlaylistsList_emptyState__7kG0V',
                virtualPlaylistList: 'ContextMenuPlaylistsList_virtualPlaylistList__E1x7J',
                virtualPlaylistItem: 'ContextMenuPlaylistsList_virtualPlaylistItem__9w8Re',
            };
        },
        40700: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => s });
            var a = i(18593);
            function s(e) {
                return (null == e ? void 0 : e.data.type) === a.K.Generative;
            }
        },
        41925: (e, t, i) => {
            'use strict';
            (i.d(t, { C: () => s }), i(30282));
            var a = i(18755);
            let s = (e) => {
                let { onCmdCtrlClick: t, onClick: i } = e;
                return (0, a.c)((e) => {
                    (null != e && e.metaKey) || (null != e && e.ctrlKey) || (null != e && e.shiftKey) || null == i || i(e);
                });
            };
        },
        42174: (e, t, i) => {
            'use strict';
            i.d(t, { K: () => x });
            var a = i(88800),
                s = i(50987),
                l = i(18755),
                n = i(29595),
                r = i(74965),
                o = i(72288),
                c = i(66943),
                d = i(96706),
                u = i(53548),
                m = i(188),
                _ = i(19388),
                v = i(41747),
                y = i(9630),
                p = i(65654);
            let x = function (e) {
                let { withSuccessNotification: t = !0, onLikeAccepted: i } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { user: x, fullscreenPlayer: A } = (0, o.g)(),
                    { notify: T } = (0, r.l)(),
                    { formatMessage: C } = (0, s.A)(),
                    k = (() => {
                        let { notify: e } = (0, r.l)(),
                            [t, i] = (0, u.useState)(!1),
                            { formatMessage: n } = (0, s.A)(),
                            o = (0, y.e)();
                        return (0, l.c)(async (s) => {
                            let {
                                track: l,
                                withLink: r = !0,
                                infoContainerId: u,
                                errorContainerId: y,
                                withNotification: x = !0,
                                withSuccessNotification: A = !0,
                                playbackId: T,
                                onLikeAccepted: C,
                            } = s;
                            if (t) return;
                            let k = { ...(0, d.HO)(l), isLiked: !l.isLiked };
                            i(!0);
                            let h = l.toggleLike();
                            null == C || C(k.isLiked);
                            let I = await h;
                            if ((i(!1), I === _.f.OK)) {
                                let e = k.isLiked ? v.O.LIKE : v.O.UNLIKE,
                                    t = null == o ? void 0 : o.getState(T);
                                if (t && (0, m.i)(null == t ? void 0 : t.currentContext.value)) {
                                    let i = t.queueState.entityList.value.find((e) => {
                                        let { entity: t } = e;
                                        return t.data.meta.id === k.id;
                                    });
                                    i && t.currentContext.value.sendFeedback({ type: e, entity: i.entity });
                                }
                            }
                            x &&
                                (I === _.f.OK
                                    ? A && e((0, a.jsx)(p.T, { withLink: r, track: k }), { containerId: u })
                                    : e((0, a.jsx)(c.h, { error: n({ id: 'error-messages.error-during-action' }) }), { containerId: y }));
                        });
                    })();
                return (0, l.c)(async () => {
                    if (!e) return;
                    let s = A.isOpened ? n.u.FULLSCREEN_INFO : n.u.INFO,
                        l = A.isOpened ? n.u.FULLSCREEN_ERROR : n.u.ERROR;
                    return x.isAuthorized
                        ? k({ track: e, errorContainerId: l, infoContainerId: s, withSuccessNotification: t, onLikeAccepted: i })
                        : void T((0, a.jsx)(c.h, { error: C({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: l });
                });
            };
        },
        43522: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => a });
            let a = () => new URL(window.location.href).searchParams;
        },
        44318: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => r });
            var a = i(18755),
                s = i(72288),
                l = i(18610),
                n = i(16717);
            let r = () => {
                let { fullscreenVideoPlayer: e } = (0, s.g)(),
                    t = (0, l.p)();
                return (0, a.c)(function (i) {
                    let a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                    (e.setIds(i), e.setClipIndex(a), t((0, n.J)(i, a)), e.modal.open());
                });
            };
        },
        44349: (e, t, i) => {
            'use strict';
            var a;
            (i.d(t, { R: () => a }),
                (function (e) {
                    ((e.Music = 'music'),
                        (e.MusicV2 = 'musicV2'),
                        (e.DownloadedMusic = 'downloadedMusic'),
                        (e.VibeTrack = 'vibeTrack'),
                        (e.Generative = 'generative'),
                        (e.Unknown = 'unknown'),
                        (e.SmartPreview = 'smartPreview'),
                        (e.Clip = 'clip'),
                        (e.Radio = 'fm_radio'));
                })(a || (a = {})));
        },
        46054: (e) => {
            e.exports = { shimmer: 'ContextMenuPlaylistItemShimmer_shimmer__bQ2Yb' };
        },
        48416: (e) => {
            e.exports = { menuContent: 'ContextSubMenuAddToPlaylist_menuContent__XMico' };
        },
        48987: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => a });
            let a = (e) => {
                let t = Math.round(e);
                return { hours: Math.floor(t / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
            };
        },
        54272: (e) => {
            e.exports = {
                message: 'NotificationDislike_message__R2jfZ',
                text: 'NotificationDislike_text__xmrnn',
                cover: 'NotificationDislike_cover__bvqFM',
                image: 'NotificationDislike_image__h0_EO',
            };
        },
        54915: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => a });
            let a = (0, i(53548).createContext)(null);
        },
        54965: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => s });
            let a = (e, t) => (t > 0 ? Math.floor(e / t) : 0),
                s = (e, t) => {
                    let i = a(e, 3600),
                        s = a(e - 3600 * i, 60),
                        l = e - 3600 * i - 60 * s,
                        n = a(t || e, 3600) > 0,
                        r = [s, l];
                    return (n && r.unshift(i), r.map((e) => String(e).padStart(2, '0')).join(':'));
                };
        },
        56117: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => d });
            var a = i(88800),
                s = i(84961),
                l = i(74648),
                n = i(17392),
                r = i(19696),
                o = i(42551),
                c = i(72288);
            let d = (0, s.PA)((e) => {
                let { isDisliked: t, onClick: i, disabled: s, className: d } = e,
                    { user: u } = (0, c.g)();
                return (0, a.jsx)(o.Dr, {
                    onClick: i,
                    className: d,
                    icon: (0, a.jsx)(r.t, { variant: t ? 'disliked' : 'dislike', size: 'xxs' }),
                    role: 'menuitemcheckbox',
                    'aria-checked': t,
                    disabled: s || !u.isAuthorized,
                    'data-test-id': n.S7.CONTEXT_MENU_DISLIKE_BUTTON,
                    children: (0, a.jsx)(l.A, { id: 'interface-actions.do-not-like' }),
                });
            });
        },
        58977: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => a });
            let a = 'offline';
        },
        59927: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            let a = (e) =>
                e.reduce(
                    (e, t) =>
                        e +
                        1 +
                        ((e) => {
                            var t;
                            return null != (t = null == e ? void 0 : e.length) ? t : 0;
                        })(t.decomposed),
                    0,
                );
        },
        62518: (e, t, i) => {
            'use strict';
            i.d(t, { M: () => s });
            var a = i(33580);
            let s = (e) => {
                let { operation: t, position: i, startPosition: s, endPosition: l, tracks: n } = e,
                    r = ((e) =>
                        Object.keys(e)
                            .filter((t) => void 0 !== e[t])
                            .reduce((t, i) => ((t[i] = e[i]), t), {}))({ op: t, at: i, from: s, to: l, tracks: n });
                return (0, a.Gr)([r]);
            };
        },
        63476: (e, t, i) => {
            'use strict';
            i.d(t, { y: () => a });
            var a = (function (e) {
                return ((e.INSERT = 'insert'), (e.DELETE = 'delete'), (e.MOVE = 'move'), e);
            })({});
        },
        63584: (e) => {
            e.exports = {
                entityTitle: 'NotificationPlayQueue_entityTitle__XCIsa',
                entityLink: 'NotificationPlayQueue_entityLink__O7tHL',
                text: 'NotificationPlayQueue_text___1DWX',
                image: 'NotificationPlayQueue_image__SLXsp',
            };
        },
        63698: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var a = i(67174);
            let s = (e, t, i) =>
                (0, a.u)(t ? '/album/:albumId/track/:trackId' : '/track/:trackId', { params: t ? { albumId: t, trackId: e } : { trackId: e }, query: i });
        },
        65462: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                artistCaption: 'Meta_artistCaption__JESZi',
                link: 'Meta_link__IFDBA',
                albumTitle: 'Meta_albumTitle__mHeOs',
                root: 'Meta_root__R8n1h',
                root_withSecondaryColor: 'Meta_root_withSecondaryColor___uENY',
                root_disabled: 'Meta_root_disabled__Dpx_M',
                albumLink: 'Meta_albumLink__gASh6',
                artists: 'Meta_artists__VnR52',
                explicitMark: 'Meta_explicitMark__ocnCV',
                title: 'Meta_title__GGBnH',
                titleContainer: 'Meta_titleContainer__gDuXr',
                version: 'Meta_version__c2sHU',
                root_disliked: 'Meta_root_disliked__DrZ7_',
                text: 'Meta_text__Y5uYH',
                explicitMarkContainer: 'Meta_explicitMarkContainer__BxMQg',
                metaContainer: 'Meta_metaContainer__7i2dp',
                titleContainer_withVersion: 'Meta_titleContainer_withVersion__n7MdY',
            };
        },
        65654: (e, t, i) => {
            'use strict';
            i.d(t, { T: () => c });
            var a = i(88800),
                s = i(84961),
                l = i(42729),
                n = i(28661),
                r = i(80629),
                o = i(4370);
            let c = (0, s.PA)((e) => {
                let { track: t, closeToast: i, withLink: s } = e,
                    c = ((e) => {
                        switch (e) {
                            case r.S.PODCAST:
                            case r.S.AUDIOBOOK:
                                return o.Z.collectionShelfLiked.href;
                            default:
                                return o.Z.collection.href;
                        }
                    })(t.type),
                    d = (0, n.e)(t.type);
                return (0, a.jsx)(l.O, {
                    closeToast: i,
                    entityVariant: d,
                    entityTitle: t.title,
                    collectionUrl: c,
                    coverUri: t.coverUri,
                    isLiked: t.isLiked,
                    withLink: s,
                });
            });
        },
        67318: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => a });
            var a = (function (e) {
                return ((e.OK = 'ok'), (e.ERROR = 'error'), (e.RELOAD = 'reload'), e);
            })({});
        },
        67699: (e) => {
            e.exports = { ugcLabel: 'TrackContextMenuHeader_ugcLabel__k7hmv' };
        },
        68340: (e) => {
            e.exports = { root: 'ContextMenuPlaylistItem_root__WU_1g', icon: 'ContextMenuPlaylistItem_icon__U79vo' };
        },
        68447: (e) => {
            e.exports = {
                cancelIcon: 'TrackContextMenuDownloadItem_cancelIcon__0YF_e',
                root: 'TrackContextMenuDownloadItem_root__BALdW',
                downloadingProgress: 'TrackContextMenuDownloadItem_downloadingProgress__Xmtgm',
                progress: 'TrackContextMenuDownloadItem_progress__FMBws',
            };
        },
        68870: (e) => {
            e.exports = { root: 'HorizontalCardContainer_root__YoAAP' };
        },
        69553: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => l });
            var a = i(78686),
                s = i(63698);
            let l = (e, t) => {
                let { withLink: i, isMobile: l, isOfflineModeEnabled: n, query: r } = t,
                    o = e.isRemoved,
                    c = !e.isRemoved && e.version ? e.version : void 0,
                    d = !e.isRemoved && (null == i || i) && (0, a.t)(e, { isMobile: l, isOfflineModeEnabled: n }) ? (0, s.l)(e.id, e.albumId, r) : null;
                return { title: e.title, shouldShowRemovedTitle: o, version: c, link: d };
            };
        },
        70565: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => s });
            var a = i(5836);
            let s = (e) => {
                let t = e === a.J.UGC,
                    i = e === a.J.OWN,
                    s = e === a.J.OWN_REPLACED_TO_UGC;
                return { isUGC: t, isOwn: i, isOwnReplacedToUGC: s, isNonUserGenerated: !t && !s };
            };
        },
        71978: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => l });
            var a = i(4086),
                s = i(41928);
            function l() {
                return (0, s.N)().get(a.y$);
            }
        },
        72354: (e) => {
            e.exports = { root: 'ContextMenuLikedPlaylistItem_root__tIpwX', icon: 'ContextMenuLikedPlaylistItem_icon__mVLMw' };
        },
        78686: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => s });
            var a = i(70565);
            let s = (e, t) => {
                let { isMobile: i, isOfflineModeEnabled: s } = t,
                    { isNonUserGenerated: l } = (0, a.I)(e.trackSource);
                return e.isAvailable && l && !i && !s;
            };
        },
        79262: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => d });
            var a = i(88800),
                s = i(65724),
                l = i(50987),
                n = i(50524),
                r = i(19696),
                o = i(36702),
                c = i.n(o);
            let d = (e) => {
                let { value: t, size: i, strokeWidth: o, withCancelIcon: d, className: u, progressBarClassName: m, cancelIconClassName: _ } = e,
                    { formatMessage: v } = (0, l.A)();
                return (0, a.jsxs)('div', {
                    className: (0, s.$)(c().root, u),
                    children: [
                        (0, a.jsx)(n.q, {
                            value: t,
                            size: i,
                            strokeWidth: o,
                            max: 100,
                            withRoundStroke: !0,
                            className: c().progressBar,
                            progressCircleClassName: m,
                            'aria-valuetext': v({ id: 'offline.download-progress' }),
                        }),
                        d && (0, a.jsx)(r.t, { variant: 'close', size: 'xxxs', className: (0, s.$)(c().cancelIcon, _) }),
                    ],
                });
            };
        },
        79546: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => a });
            var a = (function (e) {
                return ((e.NEXT = 'NEXT'), (e.LAST = 'LAST'), (e.REMOVE = 'REMOVE'), (e.HIDE = 'HIDE'), e);
            })({});
        },
        81261: (e) => {
            e.exports = { message: 'FailedPlaylistNotification_message__wxrzi' };
        },
        85463: (e, t, i) => {
            'use strict';
            i.d(t, { O: () => c });
            var a = i(18755),
                s = i(58217),
                l = i(41925),
                n = i(72288),
                r = i(43522),
                o = i(18610);
            let c = (e) => {
                let { track: t, withSavingQueryParams: i, entityType: c, onNavigate: d } = e,
                    { fullscreenPlayer: u, album: m, track: _ } = (0, n.g)(),
                    v = m.id === t.albumId,
                    y = (0, o.p)(),
                    p = (0, a.c)((e) => {
                        if ((null == d || d(), v)) {
                            null == e || e.preventDefault();
                            let a = (0, r.j)();
                            (i && a ? y(t.getUrl(Object.fromEntries(a))) : y(t.url), _.open({ trackId: t.id, albumId: t.albumId }));
                        }
                        ((!v || u.isOpened) && (null == e || e.stopPropagation()), u.isOpened && u.close());
                    }),
                    x = (0, a.c)((e) => {
                        (null == d || d(), null == e || e.stopPropagation());
                    }),
                    A = { entity: t, entityType: c },
                    T = (0, s.l)({ ...A, callback: p }),
                    C = (0, s.l)({ ...A, callback: x });
                return (0, l.C)({ onClick: T, onCmdCtrlClick: C });
            };
        },
        87528: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => v });
            var a = i(88800),
                s = i(53548),
                l = i(74648),
                n = i(17392),
                r = i(24767),
                o = i(59304),
                c = i(15077),
                d = i(81877),
                u = i(79546),
                m = i(63584),
                _ = i.n(m);
            let v = (e) => {
                let { closeToast: t, entityVariant: i, entityTitle: m, coverUri: v, variant: y } = e,
                    p = (0, s.useMemo)(
                        () => (0, a.jsxs)(r.t, { className: _().entityTitle, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: ['\xa0', m, '\xa0'] }),
                        [m],
                    ),
                    x = (0, s.useMemo)(() => {
                        switch (y) {
                            case u.N.NEXT:
                                return ((e, t) => {
                                    switch (e) {
                                        case c.c.TRACK:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.track-will-be-played-next', values: { title: t } });
                                        case c.c.PODCAST_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.podcast-episode-will-be-played-next', values: { title: t } });
                                        case c.c.AUDIOBOOK_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.audiobook-episode-will-be-played-next', values: { title: t } });
                                        case c.c.ALBUM:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.album-will-be-played-next', values: { title: t } });
                                        case c.c.PLAYLIST:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.playlist-will-be-played-next', values: { title: t } });
                                    }
                                })(i, p);
                            case u.N.LAST:
                                return ((e, t) => {
                                    switch (e) {
                                        case c.c.TRACK:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.track-will-be-played-last', values: { title: t } });
                                        case c.c.PODCAST_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.podcast-episode-will-be-played-last', values: { title: t } });
                                        case c.c.AUDIOBOOK_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.audiobook-episode-will-be-played-last', values: { title: t } });
                                        case c.c.ALBUM:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.album-will-be-played-last', values: { title: t } });
                                        case c.c.PLAYLIST:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.playlist-will-be-played-last', values: { title: t } });
                                    }
                                })(i, p);
                            case u.N.HIDE:
                            case u.N.REMOVE:
                                return ((e, t) => {
                                    switch (e) {
                                        case c.c.TRACK:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.track-will-be-removed', values: { title: t } });
                                        case c.c.PODCAST_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.podcast-episode-will-be-removed', values: { title: t } });
                                        case c.c.AUDIOBOOK_EPISODE:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.audiobook-episode-will-be-removed', values: { title: t } });
                                        case c.c.ALBUM:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.album-will-be-removed', values: { title: t } });
                                        case c.c.PLAYLIST:
                                            return (0, a.jsx)(l.A, { id: 'play-queue.playlist-will-be-removed', values: { title: t } });
                                    }
                                })(i, p);
                        }
                    }, [y, i, p]);
                return (0, a.jsx)(o.$, {
                    message: (0, a.jsx)(r.t, {
                        className: _().text,
                        variant: 'div',
                        type: 'controls',
                        size: 'm',
                        'data-test-id': n.OA.track.PLAY_QUEUE_NOTIFICATION_TEXT,
                        children: x,
                    }),
                    cover: (0, a.jsx)(d.B, { className: _().image, src: v, size: 100, fit: 'cover', alt: m, withAvatarReplace: !0 }),
                    closeToast: t,
                    coverRadius: 's',
                });
            };
        },
        92998: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => x });
            var a = i(88800),
                s = i(65840),
                l = i(19696),
                n = i(42551),
                r = i(53548),
                o = i(18755),
                c = i(50987),
                d = i(74648),
                u = i(14902),
                m = i(71899),
                _ = i(24767),
                v = i(14357),
                y = i.n(v);
            let p = (e) => {
                    let {
                            autoFocusSearch: t,
                            isMobile: i,
                            onCreatePlaylist: v,
                            searchInputDataTestId: p,
                            resetSearchButtonDataTestId: x,
                            createPlaylistButtonDataTestId: A,
                            renderPlaylists: T,
                        } = e,
                        { formatMessage: C } = (0, c.A)(),
                        [k, h] = (0, r.useState)(''),
                        I = (0, o.c)((e) => {
                            e.stopPropagation();
                        }),
                        E = (0, s.L)(() => {
                            if (!i) return { className: y().menuItems, role: 'menu', 'aria-label': C({ id: 'search-results.playlist' }) };
                        });
                    return (0, a.jsxs)(a.Fragment, {
                        children: [
                            (0, a.jsx)('div', {
                                className: y().searchSection,
                                onKeyDown: I,
                                children: (0, a.jsx)(m.D, {
                                    autoFocus: t,
                                    shouldPreventAutoFocusScroll: !0,
                                    className: y().searchField,
                                    initialValue: k,
                                    correctedValue: null,
                                    placeholder: C({ id: 'search.playlist-placeholder' }),
                                    onChange: h,
                                    resetButtonAriaLabel: C({ id: 'interface-actions.reset-search-input' }),
                                    searchIconProps: { className: y().searchIcon },
                                    resetButtonProps: { 'data-test-id': x },
                                    innerInputProps: { 'aria-label': C({ id: 'search.playlist-placeholder' }), 'data-test-id': p },
                                }),
                            }),
                            (0, a.jsxs)('div', {
                                ...E,
                                children: [
                                    (0, a.jsx)(n.Dr, {
                                        tabIndex: 0,
                                        onClick: v,
                                        icon: (0, a.jsx)(l.t, { variant: 'add', size: 'xxs' }),
                                        className: y().createPlaylistButton,
                                        'data-test-id': A,
                                        children: (0, a.jsx)(_.t, {
                                            variant: 'div',
                                            size: 'm',
                                            lineClamp: 1,
                                            children: (0, a.jsx)(d.A, { id: 'playlist-actions.create-playlist' }),
                                        }),
                                    }),
                                    (0, a.jsx)(u.t, { className: y().menuDivider }),
                                    T(k),
                                ],
                            }),
                        ],
                    });
                },
                x = (e) => {
                    let { label: t, isMobile: i, className: c, listClassName: d, disabled: u, onShow: m, containerDataTestId: _, 'data-test-id': v, ...y } = e,
                        { autoFocusSearch: x, menuProps: A } = (() => {
                            let [e, t] = (0, r.useState)(!1),
                                [i, a] = (0, r.useState)(!1),
                                s = (0, o.c)((e) => {
                                    (t(e), e || a(!1));
                                }),
                                l = (0, o.c)((s) => {
                                    (e && i) || (s.preventDefault(), s.stopPropagation(), a(!0), t(!0));
                                });
                            return {
                                autoFocusSearch: i,
                                menuProps: {
                                    open: e,
                                    onOpenChange: s,
                                    onKeyDownCapture: (0, o.c)((e) => {
                                        ['ArrowRight', 'Enter', ' '].includes(e.key) && l(e);
                                    }),
                                    onClickCapture: (0, o.c)((e) => {
                                        0 === e.detail && l(e);
                                    }),
                                },
                            };
                        })(),
                        T = (0, s.L)(() => {
                            if (!i) return { menuRole: 'dialog', submenuProps: { 'aria-label': t, 'aria-orientation': void 0 } };
                        });
                    return (0, a.jsx)(n.W1, {
                        ...A,
                        ...T,
                        offsetOptions: 3,
                        isMobile: i,
                        className: c,
                        listClassName: d,
                        label: t,
                        ariaLabel: t,
                        icon: (0, a.jsx)(l.t, { variant: 'addToPlaylist', size: 'xxs' }),
                        disabled: u,
                        onShow: m,
                        containerDataTestId: _,
                        'data-test-id': v,
                        children: (0, a.jsx)(p, { ...y, autoFocusSearch: x, isMobile: i }),
                    });
                };
        },
        93039: (e, t, i) => {
            'use strict';
            i.d(t, { t: () => l });
            var a = i(20584),
                s = i(18593);
            function l(e) {
                var t;
                let i = null != (t = e.entityContextType) ? t : a.h.BASED_ON_ENTITY_BY_DEFAULT;
                switch (e.contextType) {
                    case s.K.Playlist: {
                        let t = void 0 !== e.playlistUid && void 0 !== e.playlistKind;
                        return {
                            type: s.K.Playlist,
                            from: '',
                            meta: { id: String(e.contextId), ...(t && { uid: e.playlistUid, kind: e.playlistKind }) },
                            sourceContextType: i,
                            filter: e.filter,
                        };
                    }
                    case s.K.Album:
                        return { type: s.K.Album, from: '', meta: { id: e.contextId }, sourceContextType: i };
                    case s.K.Artist:
                        return { type: s.K.Artist, from: '', meta: { id: e.contextId }, sourceContextType: i };
                    default:
                        return { type: s.K.Various, from: '', meta: { id: e.contextId }, sourceContextType: i };
                }
            }
        },
        97811: (e) => {
            e.exports = {
                root: 'PlayingAnimation_root__YrWz7',
                'bubble-out': 'PlayingAnimation_bubble-out__k2fBS',
                root_stopAnimation: 'PlayingAnimation_root_stopAnimation__qOw_g',
            };
        },
        98644: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => a });
            var a = (function (e) {
                return ((e.PLAYLIST = 'playlist'), (e.ALBUM = 'album'), e);
            })({});
        },
        99305: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => a });
            var a = (function (e) {
                return (
                    (e.TRACKS_COUNT = 'tracksCount'),
                    (e.TRACK_DOWNLOAD = 'trackDownload'),
                    (e.TRACK_DELETE = 'trackDelete'),
                    (e.MY_FAVORITES_PLAYLIST_DOWNLOAD = 'myFavoritesPlaylistDownload'),
                    (e.MY_FAVORITES_PLAYLIST_DELETE = 'myFavoritesPlaylistDelete'),
                    e
                );
            })({});
        },
        99698: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => f });
            var a = i(88800),
                s = i(96706),
                l = i(53548),
                n = i(50987),
                r = i(188),
                o = i(19388),
                c = i(41747),
                d = i(18755),
                u = i(27277),
                m = i(29595),
                _ = i(74965),
                v = i(9630),
                y = i(72288),
                p = i(66943),
                x = i(65724),
                A = i(15757),
                T = i(12737),
                C = i(24767),
                k = i(59304),
                h = i(15077),
                I = i(81877),
                E = i(54272),
                N = i.n(E);
            let O = (e) => {
                let t,
                    { coverUri: i, title: s, isDisliked: l, closeToast: r, className: o, entityVariant: c } = e,
                    { formatMessage: d } = (0, n.A)();
                if (l)
                    switch (c) {
                        case h.c.PODCAST_EPISODE:
                            t = d({ id: 'notifications-info.podcast-episode-unavailable-in-recommendations' });
                            break;
                        case h.c.AUDIOBOOK_EPISODE:
                            t = d({ id: 'notifications-info.audiobook-episode-unavailable-in-recommendations' });
                            break;
                        default:
                            t = d({ id: 'notifications-info.track-unavailable-in-recommendations' });
                    }
                else
                    switch (c) {
                        case h.c.PODCAST_EPISODE:
                            t = d({ id: 'notifications-info.podcast-episode-available-in-recommendations' });
                            break;
                        case h.c.AUDIOBOOK_EPISODE:
                            t = d({ id: 'notifications-info.audiobook-episode-available-in-recommendations' });
                            break;
                        default:
                            t = d({ id: 'notifications-info.track-available-in-recommendations' });
                    }
                return (0, a.jsx)(k.$, {
                    className: (0, x.$)(N().root, o),
                    closeToast: r,
                    message: (0, a.jsxs)('div', {
                        className: N().message,
                        children: [
                            (0, a.jsx)(T.t, { children: (0, a.jsx)('p', { role: 'alert', 'aria-label': t }) }),
                            (0, a.jsx)(A.t, {
                                className: N().cover,
                                radius: 's',
                                children: (0, a.jsx)(I.B, { className: N().image, src: i, alt: s, size: 100, fit: 'cover', withAvatarReplace: !0 }),
                            }),
                            (0, a.jsx)(C.t, { className: N().text, variant: 'div', type: 'controls', size: 'm', 'aria-hidden': !0, children: t }),
                        ],
                    }),
                });
            };
            var b = i(28661);
            let f = (e, t) => {
                let { user: i, fullscreenPlayer: x } = (0, y.g)(),
                    A = (0, v.e)(),
                    { notify: T } = (0, _.l)(),
                    [C, k] = (0, l.useState)(!1),
                    { formatMessage: h } = (0, n.A)(),
                    I = (0, b.e)(null == e ? void 0 : e.type);
                return (0, d.c)(async () => {
                    if (e) {
                        let d = x.isOpened ? m.u.FULLSCREEN_INFO : m.u.INFO,
                            _ = x.isOpened ? m.u.FULLSCREEN_ERROR : m.u.ERROR;
                        if (!i.isAuthorized) return void T((0, a.jsx)(p.h, { error: h({ id: 'authorization-messages.need-to-authorizate' }) }), { containerId: _ });
                        if (C) return;
                        let v = { ...(0, s.HO)(e), isDisliked: !e.isDisliked };
                        k(!0);
                        let y = e.toggleDislike();
                        null == t || t(v.isDisliked);
                        let E = await y;
                        if ((k(!1), E === o.f.OK)) {
                            var l, n;
                            T((0, a.jsx)(O, { coverUri: v.coverUri, isDisliked: v.isDisliked, title: v.title, entityVariant: I }), { containerId: d });
                            let e = v.isDisliked ? c.O.DISLIKE : c.O.UNDISLIKE;
                            if (A && (0, r.i)(A.state.currentContext.value)) {
                                let t = A.state.currentContext.value,
                                    i = A.state.queueState.entityList.value.find((e) => {
                                        let { entity: t } = e;
                                        return t.data.meta.id === v.id;
                                    });
                                i &&
                                    (await t.sendFeedback({ type: e, entity: i.entity }),
                                    e === c.O.DISLIKE &&
                                        A.state.currentContext.value === t &&
                                        (null == (n = A.state.queueState.currentEntity.value) ? void 0 : n.entity) === i.entity &&
                                        A.moveForward(void 0, u.So.DISLIKE_MOVE_FORWARD));
                            } else
                                v.isDisliked &&
                                    v.id === (null == A || null == (l = A.state.queueState.currentEntity.value) ? void 0 : l.entity.data.meta.id) &&
                                    (null == A || A.moveForward());
                        } else T((0, a.jsx)(p.h, { error: h({ id: 'error-messages.error-during-action' }) }), { containerId: _ });
                    }
                });
            };
        },
    },
]);

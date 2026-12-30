(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2591],
    {
        188: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => n });
            var s = i(18593);
            function n(e) {
                return (null == e ? void 0 : e.data.type) === s.K.Vibe;
            }
        },
        8962: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => a });
            var s = i(51235),
                n = i(80989);
            let a = (e, t) => (0, s.A)((0, n.f)(e), (0, n.f)(t));
        },
        9618: (e, t, i) => {
            'use strict';
            i.d(t, { q: () => a });
            var s = i(53548),
                n = i(72288);
            let a = () => {
                var e;
                let {
                        modals: { buySubscriptionModal: t },
                        user: i,
                        settings: a,
                        familyInvite: r,
                        freeAccess: l,
                    } = (0, n.g)(),
                    o = null == (e = a.browserInfo) ? void 0 : e.isTouch,
                    c = r.modal.isOpened;
                return (0, s.useMemo)(
                    () => ({
                        showBuySubscriptionModal: t.open,
                        hideBuySubscriptionModal: t.close,
                        shouldShowBuySubscriptionModal: (l.isFreeWebUser || !i.isAuthorized) && !!o && !c,
                    }),
                    [t.close, t.open, l.isFreeWebUser, o, i.isAuthorized, c],
                );
            };
        },
        12876: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => x });
            var s = i(88800),
                n = i(65724),
                a = i(53548),
                r = i(50987),
                l = i(17392),
                o = i(31006),
                c = i(19696),
                u = i(23299),
                d = i(84172),
                p = i.n(d);
            let y = { mainAxis: 10 },
                v = { isEnabled: !0, width: 20, height: 8, tipRadius: 2, className: p().arrow },
                x = (e) => {
                    let {
                            contentElement: t,
                            buttons: i,
                            className: d,
                            popoverContentClassName: x,
                            renderChildren: b,
                            renderChildrenText: f,
                            isOpened: A,
                            onOpenChange: m,
                            arrowProps: g,
                            offsetOptions: T,
                            isNested: E,
                            isEnabled: _ = !0,
                            contentDataTestId: C,
                            ...h
                        } = e,
                        [S, I] = (0, a.useState)(!1),
                        N = (0, a.useId)(),
                        O = null != m ? m : I,
                        [Y, M] = (0, a.useState)(!0),
                        { formatMessage: R } = (0, r.A)(),
                        j = (0, a.useCallback)(() => {
                            (M(!0), O(!1));
                        }, [M, O]),
                        L = (0, a.useCallback)((e) => {
                            e.stopPropagation();
                        }, []),
                        U = (0, a.useCallback)(
                            (e) => (t) => {
                                var i;
                                (t.stopPropagation(), M(null != (i = null == e ? void 0 : e(t)) && i), O(!1));
                            },
                            [M, O],
                        ),
                        w = (0, a.useMemo)(() => ({ ...v, ...g }), [g]),
                        k = (0, a.useMemo)(
                            () =>
                                i.map((e) => {
                                    let t = {
                                        className: (0, n.$)(p().button, e.props.className),
                                        onClick: U(e.props.onClick),
                                        'data-test-id': l.S7.POPOVER_WITH_ACTIONS_ACTION_BUTTON,
                                    };
                                    return (0, a.cloneElement)(e, t);
                                }),
                            [i, U],
                        ),
                        P = (0, a.useMemo)(() => {
                            let e = { isPopoverEnabled: _ };
                            return (_ && (e.popoverText = f), b(e));
                        }, [b, _, f]);
                    return _
                        ? (0, s.jsxs)(u.n, {
                              open: null != A ? A : S,
                              onOpenChange: O,
                              arrowProps: w,
                              offsetOptions: T || y,
                              isNested: E,
                              returnFocus: Y,
                              ...h,
                              children: [
                                  P,
                                  (0, s.jsx)(u.t, {
                                      'aria-labelledby': N,
                                      className: (0, n.$)(p().popoverContent, x),
                                      onClick: L,
                                      'data-test-id': C,
                                      children: (0, s.jsxs)('div', {
                                          className: (0, n.$)(p().root, d),
                                          children: [
                                              !E &&
                                                  (0, s.jsx)(o.t, {
                                                      className: p().closeButton,
                                                      color: 'primary',
                                                      variant: 'text',
                                                      radius: 'round',
                                                      size: 'xxs',
                                                      onClick: j,
                                                      icon: (0, s.jsx)(c.t, { variant: 'close', size: 'xs' }),
                                                      'aria-label': R({ id: 'interface-actions.close' }),
                                                      'data-test-id': l.S7.POPOVER_WITH_ACTIONS_CLOSE_BUTTON,
                                                  }),
                                              (0, s.jsxs)('div', {
                                                  className: p().content,
                                                  'data-test-id': l.S7.POPOVER_WITH_ACTIONS_TEXT,
                                                  children: [(0, s.jsx)('div', { id: N, children: t }), (0, s.jsx)('div', { className: p().buttons, children: k })],
                                              }),
                                          ],
                                      }),
                                  }),
                              ],
                          })
                        : P;
                };
        },
        15425: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => o });
            var s = i(88800),
                n = i(74648),
                a = i(17392),
                r = i(19696),
                l = i(42551);
            let o = (e) => {
                let { onClick: t, className: i, disabled: o } = e;
                return (0, s.jsx)(l.Dr, {
                    className: i,
                    onClick: t,
                    icon: (0, s.jsx)(r.t, { variant: 'trailer', size: 'xxs' }),
                    disabled: o,
                    'data-test-id': a.S7.CONTEXT_MENU_TRAILER_BUTTON,
                    children: (0, s.jsx)(n.A, { id: 'entity-names.trailer' }),
                });
            };
        },
        15979: (e) => {
            e.exports = {
                message: 'EditorsFeaturesNotification_message__Q__9v',
                text: 'EditorsFeaturesNotification_text__b79yA',
                title: 'EditorsFeaturesNotification_title__BuJZ_',
                link: 'EditorsFeaturesNotification_link__deYjx',
                playlistTitle: 'EditorsFeaturesNotification_playlistTitle__Hv7bZ',
                image: 'EditorsFeaturesNotification_image__AidPK',
            };
        },
        18130: (e, t, i) => {
            'use strict';
            (i.d(t, { b: () => c }), i(30282));
            var s = i(33580),
                n = i(4086),
                a = i(41928),
                r = i(72131),
                l = (function (e) {
                    return ((e.SOURCE = 'utm_source'), (e.MEDIUM = 'utm_medium'), e);
                })(l || {});
            let o = { utm_source: 'desktop', utm_medium: 'copy_link' },
                c = function (e) {
                    for (var t = arguments.length, i = Array(t > 1 ? t - 1 : 0), l = 1; l < t; l++) i[l - 1] = arguments[l];
                    let [c] = i,
                        { params: u } = null != c ? c : {},
                        d = { ...o, ...(null == c ? void 0 : c.query) },
                        p = (0, a.N)().get(n.V4),
                        y = (0, r._)(p.webHost),
                        { href: v } = (0, s.no)(String(e), { params: u, query: d, options: { host: 'https://'.concat(y) } }),
                        { href: x } = (0, s.no)(String(e), { params: u, query: d });
                    return { shareLink: v, pathname: x };
                };
        },
        22505: (e, t, i) => {
            'use strict';
            i.d(t, { d: () => P });
            var s = i(88800),
                n = i(84961),
                a = i(50987),
                r = i(30282),
                l = i(17392),
                o = i(42551),
                c = i(72288),
                u = i(46936),
                d = i(53548),
                p = i(29595),
                y = i(74965),
                v = i(27506),
                x = i(74648),
                b = i(24767),
                f = i(59304),
                A = i(52424),
                m = i.n(A);
            let g = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(f.$, {
                        message: (0, s.jsx)(b.t, {
                            className: m().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, s.jsx)(x.A, { id: 'playlist-errors.failed-part-tracks-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                },
                T = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(f.$, {
                        message: (0, s.jsx)(b.t, {
                            className: m().message,
                            variant: 'div',
                            type: 'controls',
                            size: 'm',
                            children: (0, s.jsx)(x.A, { id: 'playlist-errors.failed-download-xlsx' }),
                        }),
                        closeToast: t,
                    });
                };
            var E = i(15979),
                _ = i.n(E);
            let C = (e) => {
                    let { closeToast: t } = e;
                    return (0, s.jsx)(f.$, {
                        message: (0, s.jsx)(b.t, {
                            variant: 'div',
                            size: 'm',
                            className: _().text,
                            children: (0, s.jsx)(x.A, { id: 'notifications-info.xlsx-success' }),
                        }),
                        closeToast: t,
                        coverRadius: 's',
                    });
                },
                h = () =>
                    (0, s.jsx)(f.$, {
                        message: (0, s.jsx)(b.t, {
                            variant: 'div',
                            size: 'm',
                            className: _().text,
                            children: (0, s.jsx)(x.A, { id: 'notifications-info.xlsx-loading' }),
                        }),
                        coverRadius: 's',
                    }),
                S = function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 40,
                        { fullscreenPlayer: t, playlist: i } = (0, c.g)(),
                        { notify: n, dismiss: a } = (0, y.l)(),
                        r = (0, d.useRef)(null),
                        l = t.isOpened ? p.u.FULLSCREEN_INFO : p.u.INFO;
                    return (0, d.useCallback)(async () => {
                        ((r.current = n((0, s.jsx)(h, {}), { containerId: l, autoClose: !1 })),
                            await i.editorFeature.getAllPlaylistItems({ batchSize: e }),
                            (await i.editorFeature.exportToExcel()) === v.F.OK
                                ? i.areAllTracksUploaded
                                    ? n((0, s.jsx)(C, {}), { containerId: l })
                                    : n((0, s.jsx)(g, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 })
                                : n((0, s.jsx)(T, {}), { containerId: t.isOpened ? p.u.FULLSCREEN_ERROR : p.u.ERROR, autoClose: !1 }),
                            a({ notificationId: r.current, forceClose: !0 }));
                    }, [e, a, t.isOpened, l, n, i.areAllTracksUploaded, i.editorFeature]);
                };
            var I = i(65724),
                N = i(19696),
                O = i(74406),
                Y = i.n(O);
            let M = (e) => {
                    let { text: t, onClick: i, isDisabled: n, className: a, isActive: r, 'aria-label': l } = e;
                    return (0, s.jsxs)(o.Dr, {
                        className: (0, I.$)(a, Y().menuItem),
                        onClick: i,
                        disabled: n,
                        isSubMenu: !0,
                        children: [
                            (0, s.jsx)(b.t, { variant: 'div', size: 'm', lineClamp: 1, children: t }),
                            r && (0, s.jsx)(N.t, { className: Y().icon, size: 'xxxs', variant: 'check', 'aria-label': l }),
                        ],
                    });
                },
                R = (0, n.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowDuplicate: t, shouldShowDuplicate: i } = e,
                        { formatMessage: n } = (0, a.A)();
                    return (0, s.jsx)(M, {
                        'aria-label': n({ id: 'entity-names.editor-feature-is-show' }),
                        text: n({ id: 'interface-actions.show-duplicates' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                j = (0, n.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowGenre: t, shouldShowGenre: i } = e,
                        { formatMessage: n } = (0, a.A)();
                    return (0, s.jsx)(M, {
                        'aria-label': n({ id: 'entity-names.editor-feature-is-show' }),
                        text: n({ id: 'interface-actions.show-genres' }),
                        onClick: t,
                        isActive: i,
                    });
                }),
                L = (0, n.PA)(() => {
                    let {
                            playlist: { editorFeature: e },
                        } = (0, c.g)(),
                        { toggleShouldShowMajor: t, shouldShowMajor: i } = e,
                        { formatMessage: n } = (0, a.A)();
                    return (0, s.jsx)(M, {
                        'aria-label': n({ id: 'entity-names.editor-feature-is-show' }),
                        text: n({ id: 'interface-actions.show-majors' }),
                        onClick: t,
                        isActive: i,
                    });
                });
            var U = i(58390),
                w = i(18755);
            let k = (0, n.PA)((e) => {
                    let { adminUrl: t } = e;
                    (0, U.useRouter)();
                    let i = (0, w.c)(() => {
                        window.open(t, '_blank');
                    });
                    return (0, s.jsx)(o.Dr, {
                        onClick: i,
                        isSubMenu: !0,
                        children: (0, s.jsx)(b.t, { variant: 'div', size: 'm', lineClamp: 1, children: (0, s.jsx)(x.A, { id: 'interface-actions.navigate-to-admin' }) }),
                    });
                }),
                P = (0, n.PA)((e) => {
                    let { entityVariant: t, adminUrl: i, withPlaylistPageFeatures: n, className: d, isDisabled: p } = e,
                        {
                            settings: { isMobile: y },
                        } = (0, c.g)(),
                        { formatMessage: v } = (0, a.A)();
                    S();
                    let x = t === u.D.PLAYLIST && n,
                        b = t === u.D.PLAYLIST && n,
                        f = t === u.D.PLAYLIST && n,
                        A = t === u.D.PLAYLIST && n;
                    return (0, s.jsxs)(o.W1, {
                        label: v({ id: 'interface-actions.editorial-tools' }),
                        menuClassName: d,
                        offsetOptions: 3,
                        isMobile: y,
                        disabled: p,
                        'data-test-id': l.OA.playlist.CONTEXT_MENU_EDITOR_FEATURES_BUTTON,
                        children: [i && (0, s.jsx)(k, { adminUrl: i }), x && (0, s.jsx)(L, {}), b && (0, s.jsx)(j, {}), f && (0, s.jsx)(R, {}), A && !r.NN && 0],
                    });
                });
        },
        32721: (e, t, i) => {
            'use strict';
            i.d(t, { I: () => s });
            var s = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.ARTIST = 'artist'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.GENRE = 'genre'),
                    (e.ACTIVITY = 'activity'),
                    (e.MOOD = 'mood'),
                    (e.MICRO_GENRE = 'micro-genre'),
                    e
                );
            })({});
        },
        39079: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => l });
            var s = i(18755),
                n = i(27277),
                a = i(72288),
                r = i(9630);
            let l = (e) => {
                let { playContextParams: t, entityId: i, playbackId: l, sonataState: o } = e,
                    c = (0, r.e)(),
                    { sonataState: u } = (0, a.g)(),
                    d = o || u,
                    p = !1,
                    y = !1,
                    { contextData: v } = t,
                    {
                        type: x,
                        meta: { id: b },
                    } = v,
                    f = d.contextId === String(b) && x === d.contextType;
                if (i) {
                    var A;
                    p = i === (null == (A = d.entityMeta) ? void 0 : A.idWithContext);
                } else p = f;
                return (
                    (y = p && d.status === n.MT.PLAYING),
                    {
                        isPlaying: y,
                        isCurrent: p,
                        togglePlay: (0, s.c)(() => {
                            var e;
                            if (!c) return Promise.resolve();
                            let s = null == (e = d.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== i && i === s ? c.togglePause(l) : c.playContext(t, l);
                        }),
                        restartPlay: (0, s.c)(() => {
                            null == c || c.setProgress(0, l);
                        }),
                    }
                );
            };
        },
        39318: (e, t, i) => {
            'use strict';
            i.d(t, { N: () => s });
            let s = 'onboarding-tooltip';
        },
        46936: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => s });
            var s = (function (e) {
                return ((e.ALBUM = 'album'), (e.ARTIST = 'artist'), (e.PLAYLIST = 'playlist'), (e.TRACK = 'track'), (e.UGC_TRACK = 'ugc_track'), e);
            })({});
        },
        47964: (e, t, i) => {
            'use strict';
            i.d(t, { B: () => g });
            var s = i(88800),
                n = i(53548),
                a = i(50987),
                r = i(188),
                l = i(18593),
                o = i(80989),
                c = i(18755),
                u = i(27277),
                d = i(66943),
                p = i(84384),
                y = i(29595),
                v = i(74965),
                x = i(72288),
                b = i(90420);
            let f = 'radio';
            var A = i(8962),
                m = i(9630);
            let g = (e) => {
                var t, i;
                let { seeds: g = [b.M1], pageIdForFrom: T, blockIdForFrom: E, onPlayInterrupted: _, onContextPlayback: C, parentContextId: h } = e,
                    { from: S } = (0, p.f)(
                        ((e, t) =>
                            !t || (null == e ? void 0 : e.includes(f)) || t.includes(f)
                                ? { pageId: e, blockId: t }
                                : { pageId: e, blockId: ''.concat(t, '-').concat(f) })(T, E),
                    ),
                    { formatMessage: I } = (0, a.A)(),
                    N = (0, m.e)(),
                    { notify: O } = (0, v.l)(),
                    { sonataState: Y, vibe: M, fullscreenPlayer: R, user: j, freeAccess: L } = (0, x.g)(),
                    [U, w] = (0, n.useState)(null),
                    k = (0, c.c)(() => (R.isOpened ? y.u.FULLSCREEN_ERROR : y.u.ERROR));
                ((0, n.useEffect)(() => {
                    let e =
                        null == N
                            ? void 0
                            : N.state.currentContext.onChange(() => {
                                  (0, r.i)(N.state.currentContext.value) ? w(N.state.currentContext.value) : w(null);
                              });
                    return () => {
                        null == e || e();
                    };
                }, [N]),
                    (0, n.useEffect)(() => {
                        let e =
                            null == U
                                ? void 0
                                : U.observableActiveSession.onChange(() => {
                                      var e, t;
                                      (null == U || null == (e = U.observableActiveSession.value) ? void 0 : e.wave) &&
                                          M.setVibe(null == U || null == (t = U.observableActiveSession.value) ? void 0 : t.wave);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [U, M]));
                let P = (0, c.c)(async (e) => {
                        try {
                            let t = [...e];
                            await (null == N
                                ? void 0
                                : N.playContext({
                                      contextData: {
                                          type: l.K.Vibe,
                                          meta: { id: (0, o.f)(t) },
                                          seeds: t,
                                          from: S,
                                          includeTracksInResponse: !0,
                                          interactive: !0,
                                          parentContextId: h,
                                      },
                                      loadContextMeta: !0,
                                  }));
                        } catch (e) {
                            O((0, s.jsx)(d.h, { error: I({ id: 'vibe-errors.start-vibe' }) }), { containerId: k() });
                        }
                    }),
                    z = (0, c.c)(async (e) => {
                        if (N && U)
                            try {
                                await U.setSettings({ seeds: [...e], queueState: N.state.queueState, interactive: !0, from: S });
                            } catch (e) {
                                O((0, s.jsx)(d.h, { error: I({ id: 'vibe-errors.apply-vibe-setting' }) }), { containerId: k() });
                            }
                    }),
                    D = (0, c.c)(async (e) => {
                        if (N)
                            try {
                                await N.restartContext({ playAfterRestart: e });
                            } catch (e) {
                                O((0, s.jsx)(d.h, { error: I({ id: 'error-messages.something-went-wrong' }) }), { containerId: k() });
                            }
                    }),
                    K = !!U,
                    J = K && (0, A._)(null != (i = null == (t = M.meta) ? void 0 : t.seeds) ? i : [], g),
                    W = J && Y.status === u.MT.PLAYING,
                    B = J && Y.status === u.MT.PAUSED;
                (0, n.useEffect)(() => {
                    W && M.setIsApplying(!1);
                }, [W, M]);
                let F = (0, c.c)(async () => {
                        if (!W && (L.isFreeWebUser || !j.isAuthorized)) {
                            null == _ || _();
                            return;
                        }
                        M.setIsApplying(!0);
                        let e = P(g);
                        (J || null == C || C(e), await e, M.setIsApplying(!1));
                    }),
                    q = (0, c.c)(async (e, t) => {
                        var i;
                        M.setIsApplying(!0);
                        let s = [];
                        if (M.meta && Array.isArray(null == (i = M.meta) ? void 0 : i.seeds))
                            if (M.meta.seeds.includes(e)) s = M.meta.seeds.filter((t) => t !== e);
                            else if (t) s = [e, ...M.meta.seeds.filter((e) => e.includes('setting'))];
                            else {
                                let t = e.split(':')[0];
                                s = t
                                    ? ['settingDiversity', 'settingMoodEnergy', 'settingLanguage'].includes(t)
                                        ? [...M.meta.seeds.filter((e) => !e.startsWith(''.concat(t, ':'))), e]
                                        : [...M.meta.seeds, e]
                                    : [...M.meta.seeds];
                            }
                        else s = [e];
                        (U ? (await z(s), await D(!0)) : await P(s), M.setIsApplying(!1));
                    });
                return {
                    isVibeContext: K,
                    isPlaying: W,
                    isPaused: B,
                    isCurrent: J,
                    togglePlay: F,
                    resetContext: (0, c.c)(async function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [b.M1];
                        (M.setIsApplying(!0), U ? (await z(e), await D(!0)) : await P(e), M.setIsApplying(!1));
                    }),
                    applySetting: q,
                    // for PulseSync: BEGIN play native wave seeds through the authorized playback flow
                    playSeeds: (0, c.c)(async (e) => {
                        let t = Array.isArray(e) && e.length > 0 ? e : g;
                        if (L.isFreeWebUser || !j.isAuthorized) {
                            null == _ || _();
                            return;
                        }
                        (M.setIsApplying(!0), U ? (await z(t), await D(!0)) : await P(t), M.setIsApplying(!1));
                    }),
                    // for PulseSync: END play native wave seeds through the authorized playback flow
                };
            };
        },
        48749: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => a });
            var s = i(60208),
                n = i(46936);
            let a = (e) => {
                let t,
                    { entityVariant: i, urlParams: a } = e,
                    r = (0, s.D)();
                if (
                    a.id &&
                    (t =
                        'production' === r
                            ? ((e) => {
                                  switch (e) {
                                      case n.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case n.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case n.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case n.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case n.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i)
                            : ((e) => {
                                  switch (e) {
                                      case n.D.ALBUM:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLJkvqJ0/LJkvqJ1WMQ06nJD=';
                                      case n.D.PLAYLIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3OfLKyfnKA0pl92nJI3YKOfLKyfnKA0YzSwqTyiow91nJD9BzyxWzgcozD9BzgcozD=';
                                      case n.D.ARTIST:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgLKW0nKA0C2SlqTymqRyxCGccMN==';
                                      case n.D.TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3McMKpgqUWuL2f/qUWuL2gWMQ06nJD=';
                                      case n.D.UGC_TRACK:
                                          return 'nUE0pUZ6Yl9vLKAyYz11p2ywYaSuYayuozEyrP10MJSgYaW1Y2SxoJyhY3IaLl92nJI3YKElLJAeC3ElLJAeFJD9Bzyx';
                                  }
                              })(i))
                )
                    return ((e, t) => {
                        let i = ''.concat(e);
                        for (let [e, s] of Object.entries(t)) i.includes(':'.concat(e)) && ((i = i.replace(':'.concat(e), s.toString())), delete t[e]);
                        return ''.concat(i).concat(
                            ((e) => {
                                let t = Object.entries(e)
                                    .map((e) => {
                                        let [t, i] = e;
                                        return ''.concat(t, '=').concat(encodeURIComponent(i));
                                    })
                                    .join('&');
                                return t ? '?'.concat(t) : '';
                            })(t),
                        );
                    })(
                        atob(
                            t.replace(/[A-Za-z]/g, function (e) {
                                return String.fromCharCode(e.charCodeAt(0) + ('M' >= e.toUpperCase() ? 13 : -13));
                            }),
                        ),
                        a,
                    );
            };
        },
        49343: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => p });
            var s = i(88800),
                n = i(53548),
                a = i(74648),
                r = i(19696),
                l = i(24767),
                o = i(59304),
                c = i(57585),
                u = i.n(c);
            let d = {
                    track: (0, s.jsx)(a.A, { id: 'notifications-info.track-link' }),
                    artist: (0, s.jsx)(a.A, { id: 'notifications-info.artist-link' }),
                    album: (0, s.jsx)(a.A, { id: 'notifications-info.album-link' }),
                    playlist: (0, s.jsx)(a.A, { id: 'notifications-info.playlist-link' }),
                    clip: (0, s.jsx)(a.A, { id: 'notifications-info.clip-link' }),
                    label: (0, s.jsx)(a.A, { id: 'notifications-info.label-link' }),
                    concert: (0, s.jsx)(a.A, { id: 'notifications-info.concert-link' }),
                },
                p = (e) => {
                    let { entityVariant: t, entityTitle: i, closeToast: c } = e,
                        p = (0, n.useMemo)(
                            () =>
                                (0, s.jsxs)(l.t, {
                                    className: u().message,
                                    variant: 'div',
                                    type: 'controls',
                                    size: 'm',
                                    children: [
                                        d[t],
                                        '\xa0',
                                        (0, s.jsx)(l.t, { className: u().title, variant: 'span', type: 'controls', size: 'm', lineClamp: 1, children: i }),
                                        '\xa0',
                                        (0, s.jsx)(a.A, { id: 'notifications-info.copied' }),
                                    ],
                                }),
                            [t, i],
                        );
                    return (0, s.jsx)(o.$, {
                        closeToast: c,
                        cover: (0, s.jsx)(r.t, { className: u().icon, size: 'xs', variant: 'chain' }),
                        message: p,
                        coverRadius: 's',
                    });
                };
        },
        52424: (e) => {
            e.exports = { message: 'EditorsFeaturesFailedNotification_message__EIgMe' };
        },
        52726: (e, t, i) => {
            'use strict';
            i.d(t, { S: () => y });
            var s = i(88800),
                n = i(53548),
                a = i(50987),
                r = i(17392),
                l = i(64485),
                o = i(31006),
                c = i(24767),
                u = i(72288),
                d = i(32721),
                p = i(12876);
            let y = (e) => {
                let { textVariant: t, vibeTextVariant: i, albumTextVariant: y, buttonText: v, customButtons: x, onOpenMenuChange: b, ...f } = e,
                    A = (0, n.useId)(),
                    { formatMessage: m } = (0, a.A)(),
                    {
                        paywall: { modal: g },
                    } = (0, u.g)(),
                    T = m({ id: 'payment.try-button' }),
                    E = (0, n.useMemo)(() => {
                        switch (i) {
                            case d.I.ALBUM:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-album' }, { br: '\n', nbsp: ' ' });
                            case d.I.ARTIST:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-artist' }, { br: '\n', nbsp: ' ' });
                            case d.I.PLAYLIST:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-playlist' }, { br: '\n', nbsp: ' ' });
                            case d.I.TRACK:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-track' }, { br: '\n', nbsp: ' ' });
                            case d.I.GENRE:
                            case d.I.MICRO_GENRE:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-genre' }, { br: '\n', nbsp: ' ' });
                            case d.I.MOOD:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-mood' }, { br: '\n', nbsp: ' ' });
                            case d.I.ACTIVITY:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe-by-activity' }, { br: '\n', nbsp: ' ' });
                            default:
                                return m({ id: 'onboarding.try-plus-to-listen-vibe' }, { br: '\n', nbsp: ' ' });
                        }
                    }, [i, m]),
                    _ = (0, n.useMemo)(() => {
                        switch (y) {
                            case l._.SINGLE:
                                return m({ id: 'entity-names.single-available-with-plus' });
                            case l._.PODCAST:
                                return m({ id: 'non-music.podcast-available-with-plus' });
                            case l._.AUDIOBOOK:
                                return m({ id: 'non-music.book-available-with-plus' });
                            case l._.FAIRY_TALE:
                                return m({ id: 'non-music.fairy-tale-available-with-plus' });
                            default:
                                return m({ id: 'entity-names.album-available-with-plus' });
                        }
                    }, [y, m]),
                    C = (0, n.useMemo)(() => {
                        switch (t) {
                            case 'fullTracks':
                                return m({ id: 'onboarding.try-plus-to-listen-full' }, { br: '\n', nbsp: ' ' });
                            case 'highQuality':
                                return m({ id: 'onboarding.try-plus-to-enable-high-quality' }, { br: '\n', nbsp: ' ' });
                            case 'sync-lyrics':
                                return m({ id: 'onboarding.try-plus-to-view-sync-lyrics' }, { br: '\n' });
                            case 'collectionFreemium':
                                return m({ id: 'onboarding.try-plus-to-open-collection' }, { nbsp: ' ' });
                            case 'vibe':
                                return E;
                            case 'album':
                                return _;
                            default:
                                return '';
                        }
                    }, [t, m, E, _]),
                    h = (0, n.useCallback)(() => {
                        (g.open(), null == b || b(!1));
                    }, [g, b]),
                    S = (0, n.useMemo)(
                        () => [
                            (0, s.jsx)(
                                o.t,
                                { color: 'plus', size: 'xxs', radius: 'xxxl', onClick: h, children: (0, s.jsx)(c.t, { variant: 'div', size: 'm', children: v || T }) },
                                A,
                            ),
                        ],
                        [A, h, v, T],
                    );
                return (0, s.jsx)(p.z, {
                    contentElement: (0, s.jsx)(c.t, { variant: 'div', size: 'l', weight: 'bold', children: C }),
                    renderChildrenText: C,
                    buttons: null != x ? x : S,
                    contentDataTestId: r.S7.BUY_PLUS_POPOVER,
                    ...f,
                });
            };
        },
        57585: (e) => {
            e.exports = { message: 'NotificationCopy_message__zVlYi', icon: 'NotificationCopy_icon__FTmM9', title: 'NotificationCopy_title__UEiU0' };
        },
        58217: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => d });
            var s = i(53548),
                n = i(54020),
                a = i(18755),
                r = i(4086),
                l = i(41928),
                o = i(72288),
                c = i(85587),
                u = i(15253);
            let d = (e) => {
                let {
                        entity: t,
                        entityType: i,
                        getStorageKey: d,
                        callback: p,
                        onAfterHandled: y,
                        onBeforeHandle: v,
                        onReject: x,
                        modalBehavior: b,
                        preventDefaultWhenSafe: f,
                    } = e,
                    {
                        disclaimerModalState: A,
                        modals: { disclaimerModal: m },
                    } = (0, o.g)(),
                    g = (0, s.useRef)(String((0, n.A)())),
                    T = (0, s.useRef)(!1),
                    E = (0, s.useRef)(!1),
                    _ = (0, s.useRef)(0),
                    C = (0, s.useRef)(!0),
                    h = (0, l.N)().get(r.U2),
                    S = null == t ? void 0 : t.getDisclaimerEntityRef(i),
                    I = (0, a.c)((e) => {
                        (f && (null == e || e.preventDefault()), p && p(e), y && y());
                    });
                (0, s.useEffect)(() => {
                    A.isUnsafeDisclaimerConfirmed && A.id === g.current && !T.current && (I(), (T.current = !0));
                }, [A.id, A.isUnsafeDisclaimerConfirmed, I]);
                let N = null == t ? void 0 : t.resolvedModalData,
                    O =
                        A.id === g.current &&
                        A.entityType === (null == S ? void 0 : S.entityType) &&
                        A.entityId === (null == S ? void 0 : S.entityId) &&
                        A.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, s.useEffect)(() => {
                        O && N && A.setModalData(N);
                    }, [A, O, N]),
                    (0, s.useEffect)(
                        () => (
                            (C.current = !0),
                            () => {
                                ((C.current = !1), (_.current += 1), (E.current = !1));
                            }
                        ),
                        [
                            t,
                            null == S ? void 0 : S.entityType,
                            null == S ? void 0 : S.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, a.c)(async (e) => {
                        if (E.current) return;
                        ((E.current = !0), (_.current += 1));
                        let s = _.current;
                        try {
                            if ((null == v || v(e), t)) {
                                var n, a, r;
                                let l = t.getDisclaimerEntityRef(i),
                                    o = null != (n = null == d ? void 0 : d(t, l)) ? n : ''.concat(l.entityType, '_').concat(l.entityId),
                                    p = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = h.get(u.c.ExEx);
                                    if (null == t ? void 0 : t.includes(o)) return void I(e);
                                }
                                if (p) {
                                    null == e || e.preventDefault();
                                    let i = await t.getModalDisclaimerData();
                                    if (_.current !== s || !C.current) return;
                                    (A.setType(t.isUnsafeLegal ? c.Z.UNSAFE : c.Z.REJECT),
                                        A.setDisclaimerRejectHandler(null != x ? x : null),
                                        A.setId(g.current),
                                        A.setEntityKey(o),
                                        A.setCurrentEntityRef(l.entityType, l.entityId),
                                        A.setShouldHistoryBack(!!(null == b ? void 0 : b.shouldHistoryBack)),
                                        A.setShouldCloseModalOnOutsidePress(null == (a = null == b ? void 0 : b.closeOnOutside) || a),
                                        A.setShouldCloseModalOnEscape(null == (r = null == b ? void 0 : b.closeOnEscape) || r),
                                        A.setModalData(null != i ? i : null),
                                        (T.current = !1),
                                        m.open());
                                    return;
                                }
                                (f && (null == e || e.preventDefault()), I(e));
                                return;
                            }
                            (f && (null == e || e.preventDefault()), I(e));
                        } finally {
                            _.current === s && (E.current = !1);
                        }
                    })
                );
            };
        },
        64546: (e, t, i) => {
            'use strict';
            i.d(t, { WithOffline: () => o });
            var s = i(84961),
                n = i(4086),
                a = i(41928),
                r = i(70787),
                l = i(72288);
            let o = (0, s.PA)((e) => {
                let { fallback: t, children: i } = e,
                    s = (0, a.N)(),
                    { slam: o } = (0, l.g)(),
                    c = s.get(n.U2);
                return (0, r.g)(c) || o.isOfflineModeEnabled ? i : t;
            });
        },
        70787: (e, t, i) => {
            'use strict';
            i.d(t, { g: () => n });
            var s = i(15253);
            let n = (e) => {
                let t = e.get(s.c.OfflineMode);
                return 'boolean' == typeof t && t;
            };
        },
        72131: (e, t, i) => {
            'use strict';
            i.d(t, { _: () => r });
            var s = i(10285),
                n = i(42668),
                a = i(72288);
            let r = (e) => {
                let { location: t } = (0, a.g)();
                return (0, s.r)(e, t.tld, n.B);
            };
        },
        74064: (e, t, i) => {
            'use strict';
            i.d(t, { H: () => b });
            var s = i(88800),
                n = i(50987),
                a = i(74648),
                r = i(17392),
                l = i(18755),
                o = i(19696),
                c = i(42551),
                u = i(29595),
                d = i(74965),
                p = i(72288),
                y = i(98953),
                v = i(64546),
                x = i(49343);
            let b = (e) => {
                let { shareLink: t, entityMeta: i, disabled: b, className: f, iconClassName: A, menuClassName: m, withSubmenu: g = !0, withNotification: T = !0 } = e,
                    { settings: E, shareIframe: _, fullscreenPlayer: C, fullscreenVideoPlayer: h } = (0, p.g)(),
                    { formatMessage: S } = (0, n.A)(),
                    { notify: I } = (0, d.l)(),
                    N = (0, l.c)(async () => {
                        if ((await window.navigator.clipboard.writeText(t), T)) {
                            let e = C.isOpened || (!E.isMobile && h.modal.isOpened);
                            I((0, s.jsx)(x.D, { entityVariant: i.variant, entityTitle: i.title }), { containerId: e ? u.u.FULLSCREEN_INFO : u.u.INFO });
                        }
                    }),
                    O = (0, l.c)(() => {
                        i.id && _.openModal(i);
                    }),
                    Y = i.id && i.variant !== y.Y.ARTIST && i.variant !== y.Y.CLIP;
                return g
                    ? (0, s.jsxs)(c.W1, {
                          offsetOptions: 3,
                          isMobile: E.isMobile,
                          className: f,
                          menuClassName: m,
                          label: S({ id: 'interface-actions.share' }),
                          icon: (0, s.jsx)(o.t, { className: A, variant: 'share', size: 'xxs' }),
                          disabled: b,
                          submenuProps: { 'data-test-id': r.S7.CONTEXT_MENU_SHARE },
                          'data-test-id': r.S7.CONTEXT_MENU_SHARE_BUTTON,
                          children: [
                              (0, s.jsx)(c.Dr, {
                                  onClick: N,
                                  icon: (0, s.jsx)(o.t, { variant: 'chain', size: 'xxs' }),
                                  'data-test-id': r.S7.CONTEXT_MENU_SHARE_COPY_LINK_BUTTON,
                                  children: (0, s.jsx)(a.A, { id: 'interface-actions.copy-link' }),
                              }),
                              Y &&
                                  (0, s.jsx)(v.WithOffline, {
                                      fallback: (0, s.jsx)(c.Dr, {
                                          onClick: O,
                                          icon: (0, s.jsx)(o.t, { variant: 'code', size: 'xxs' }),
                                          'data-test-id': r.S7.CONTEXT_MENU_SHARE_IFRAME_BUTTON,
                                          children: (0, s.jsx)(a.A, { id: 'interface-actions.copy-iframe' }),
                                      }),
                                  }),
                          ],
                      })
                    : (0, s.jsx)(c.Dr, {
                          className: f,
                          onClick: N,
                          icon: (0, s.jsx)(o.t, { className: A, variant: 'share', size: 'xxs' }),
                          disabled: b,
                          'data-test-id': r.S7.CONTEXT_MENU_SHARE_BUTTON,
                          children: (0, s.jsx)(a.A, { id: 'interface-actions.share' }),
                      });
            };
        },
        74406: (e) => {
            e.exports = { menuItem: 'ContextMenuWithCheckItem_menuItem__x6QcI', icon: 'ContextMenuWithCheckItem_icon__GowgV' };
        },
        80989: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => s });
            let s = (e) => String([...e].sort());
        },
        81066: (e, t, i) => {
            'use strict';
            i.d(t, { C: () => v });
            var s = i(88800),
                n = i(84961),
                a = i(53548),
                r = i(74648),
                l = i(17392),
                o = i(19696),
                c = i(42551),
                u = i(12737),
                d = i(72288),
                p = i(52726);
            let y = {
                    album: (0, s.jsx)(r.A, { id: 'vibe-actions.vibe-by-album' }),
                    artist: (0, s.jsx)(r.A, { id: 'vibe-actions.vibe-by-artist' }),
                    playlist: (0, s.jsx)(r.A, { id: 'vibe-actions.vibe-by-playlist' }),
                    track: (0, s.jsx)(r.A, { id: 'vibe-actions.vibe-by-track' }),
                },
                v = (0, n.PA)((e) => {
                    let { variant: t, className: i, onClick: n, disabled: r, onOpenMenuChange: v } = e,
                        {
                            settings: { isMobile: x },
                            user: b,
                            freeAccess: f,
                        } = (0, d.g)(),
                        A = f.isVibeStartRestricted && !x,
                        m = (0, a.useCallback)(
                            (e) => {
                                let { isPopoverEnabled: a, popoverText: d } = e;
                                return (0, s.jsxs)(c.Dr, {
                                    onClick: n,
                                    disabled: r || a || !b.isAuthorized,
                                    className: i,
                                    icon: (0, s.jsx)(o.t, { variant: 'vibe', size: 'xxs' }),
                                    'data-test-id': l.S7.CONTEXT_MENU_VIBE_BUTTON,
                                    children: [y[t], ' ', (0, s.jsx)(u.t, { children: d })],
                                });
                            },
                            [n, r, i, t, b.isAuthorized],
                        );
                    return (0, s.jsx)(p.S, {
                        isNested: !0,
                        isEnabled: A,
                        placement: 'right',
                        textVariant: 'vibe',
                        vibeTextVariant: t,
                        renderChildren: m,
                        onOpenMenuChange: v,
                    });
                });
        },
        84172: (e) => {
            e.exports = {
                root: 'PopoverWithActions_root__g2_xV',
                arrow: 'PopoverWithActions_arrow__LOVdU',
                popoverContent: 'PopoverWithActions_popoverContent__uPXzG',
                content: 'PopoverWithActions_content__FwBlK',
                closeButton: 'PopoverWithActions_closeButton__c5mHz',
                buttons: 'PopoverWithActions_buttons__kiIc3',
                button: 'PopoverWithActions_button__XDFYY',
            };
        },
        85587: (e, t, i) => {
            'use strict';
            i.d(t, { Z: () => s, n: () => n });
            var s = (function (e) {
                    return ((e.CONTENT_RESTRICTION = 'CONTENT_RESTRICTION'), (e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                n = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        90420: (e, t, i) => {
            'use strict';
            i.d(t, { M1: () => s, N7: () => l, UM: () => n, q7: () => r, yx: () => a });
            let s = 'user:onyourwave',
                n = ['activity'],
                a = 'diversity:reshuffle',
                r = 'multivibe',
                l = 'user';
        },
        98953: (e, t, i) => {
            'use strict';
            i.d(t, { Y: () => s });
            var s = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.ARTIST = 'artist'),
                    (e.PLAYLIST = 'playlist'),
                    (e.TRACK = 'track'),
                    (e.CLIP = 'clip'),
                    (e.LABEL = 'label'),
                    (e.CONCERT = 'concert'),
                    e
                );
            })({});
        },
    },
]);

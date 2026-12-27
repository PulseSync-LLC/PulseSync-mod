(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2837, 4273],
    {
        662: (e, t, s) => {
            'use strict';
            s.d(t, { BL: () => u, Gv: () => d, L5: () => c });
            var i = s(53548),
                n = typeof window > 'u',
                o = !n,
                { innerWidth: r = 0, innerHeight: l = 0 } = n ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function d(e, t) {
                let s = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, s);
                    });
                }, t);
                return s;
            }
            function u(e, t, s) {
                let [{ freezeOnceVisible: u, preflightCheck: h, ...p }, m = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, s],
                    [f, g] = (0, i.useState)({}),
                    v = (0, i.useRef)(new Set()),
                    b = (0, i.useMemo)(
                        () =>
                            m || n
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && b) {
                                          if (v.current.has(t)) return;
                                          (g((s) => ({ ...s, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (v.current.add(t), b.unobserve(e.target)));
                                      }
                                  }, p),
                        [m],
                    );
                return (
                    o &&
                        (0, i.useLayoutEffect)(
                            () => (
                                b &&
                                    !m &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                h &&
                                                (t = (function (e) {
                                                    let { top: t, right: s, bottom: i, left: n } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (i >= 0 && i <= l)) && ((n >= 0 && n <= r) || (s >= 0 && s <= r));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                g((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || b.observe(e.current);
                                        }
                                    }),
                                () => {
                                    b && b.disconnect();
                                }
                            ),
                            [m, b, e.length],
                        ),
                    f
                );
            }
        },
        1952: (e, t, s) => {
            'use strict';
            s.d(t, { W: () => r });
            var i = s(12540),
                n = s(88800),
                o = {
                    root: '_root_7jbnn_1',
                    root_active: '_root_active_7jbnn_12',
                    'gradient-horizontal': '_gradient-horizontal_7jbnn_1',
                    root_radius_xs: '_root_radius_xs_7jbnn_20',
                    root_radius_s: '_root_radius_s_7jbnn_23',
                    root_radius_m: '_root_radius_m_7jbnn_26',
                    root_radius_l: '_root_radius_l_7jbnn_29',
                    root_radius_xl: '_root_radius_xl_7jbnn_32',
                    root_radius_xxl: '_root_radius_xxl_7jbnn_35',
                    root_radius_xxxl: '_root_radius_xxxl_7jbnn_38',
                    root_radius_round: '_root_radius_round_7jbnn_41',
                };
            function r(e) {
                let { isActive: t, className: s, radius: r = 'm', width: l, height: a, children: c, ...d } = e,
                    u = {};
                return (
                    void 0 !== l && (u.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (u.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, n.jsx)('div', {
                        className: (0, i.t)(o.root, o['root_radius_'.concat(r)], { [o.root_active]: t }, s),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, s) => {
            'use strict';
            var i, n;
            (s.d(t, { n: () => n, o: () => i }),
                (function (e) {
                    ((e.ARTIST = 'artist'),
                        (e.ALBUM = 'album'),
                        (e.TRACK = 'track'),
                        (e.PLAYLIST = 'playlist'),
                        (e.USER = 'user'),
                        (e.VIDEO = 'video'),
                        (e.CLIP = 'clip'),
                        (e.PODCAST = 'podcast'),
                        (e.PODCAST_EPISODE = 'podcast_episode'),
                        (e.WAVE = 'wave'),
                        (e.GENRE = 'genre'),
                        (e.SEARCH_PAGE = 'search-page'));
                })(i || (i = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(n || (n = {})));
        },
        5836: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { J: () => i }),
                (function (e) {
                    ((e.OWN = 'OWN'), (e.UGC = 'UGC'), (e.OWN_REPLACED_TO_UGC = 'OWN_REPLACED_TO_UGC'), (e.EXTERNAL = 'EXTERNAL'));
                })(i || (i = {})));
        },
        7600: (e, t, s) => {
            'use strict';
            s.d(t, { S: () => a });
            var i = s(53548),
                n = s(58779),
                o = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, r.w)(),
                    s = (0, i.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        s &&
                        s.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        10889: (e, t, s) => {
            'use strict';
            s.d(t, { C: () => o });
            var i = s(25005),
                n = s(53548),
                o = ({ isEnabled: e = !0, onClick: t, shouldStartFromUnscale: s }) => {
                    let { state: o, toggleFalse: r, toggleTrue: l } = (0, i.e)(!1),
                        { state: a, toggleFalse: c, toggleTrue: d } = (0, i.e)(!1),
                        u = (0, n.useCallback)(
                            (i) => {
                                (t?.(i), e && (s ? d() : l()), i.stopPropagation(), i.preventDefault());
                            },
                            [e, t, s, l, d],
                        );
                    return {
                        handleAnimationEnd: (0, n.useCallback)(() => {
                            (r(), c());
                        }, [r, c]),
                        handleClick: u,
                        scaleAnimation: o,
                        unscaleAnimation: a,
                    };
                };
        },
        14567: (e, t) => {
            (e.exports = function (e, t, i, n) {
                return JSON.stringify(e, s(t, n), i);
            }).getSerialize = s;
            function s(e, t) {
                var s = [],
                    i = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return s[0] === t ? '[Circular ~]' : '[Circular ~.' + i.slice(0, s.indexOf(t)).join('.') + ']';
                        }),
                    function (n, o) {
                        if (s.length > 0) {
                            var r = s.indexOf(this);
                            (~r ? s.splice(r + 1) : s.push(this), ~r ? i.splice(r, 1 / 0, n) : i.push(n), ~s.indexOf(o) && (o = t.call(this, n, o)));
                        } else s.push(o);
                        return null == e ? o : e.call(this, n, o);
                    }
                );
            }
        },
        14902: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => r });
            var i = s(12540),
                n = s(88800),
                o = { root: '_root_1g2z9_1', horizontal: '_horizontal_1g2z9_7', hasLabel: '_hasLabel_1g2z9_10', vertical: '_vertical_1g2z9_14' },
                r = ({ className: e, orientation: t = 'horizontal', children: s, ...r }) => {
                    let l = s && (0, n.jsx)('span', { children: s });
                    return (0, n.jsx)('div', {
                        className: (0, i.t)(o.root, { [o[t]]: t, [o.hasLabel]: l }, e),
                        ...r,
                        role: 'separator',
                        'aria-orientation': t,
                        children: l,
                    });
                };
        },
        14965: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, t = {}) {
                    let { code: s = 'E_INTERNAL', data: n = {}, ...o } = t,
                        r = e || 'Internal error';
                    (super(r, o), (this.message = r), (this.code = s), (this.data = n), (this.stack = Error(r).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        17533: (e, t, s) => {
            'use strict';
            s.d(t, { I: () => u });
            var i = s(53548),
                n = s(97342),
                o = s(58779),
                r = s(21450),
                l = s(98504),
                a = s(64179),
                c = s(21646),
                d = s(61647);
            let u = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(r.I),
                    { hash: t } = (0, a.g)(),
                    { screen: s, tab: o } = (0, c.j)();
                return (0, d.c)((i) => {
                    e &&
                        s &&
                        void 0 !== t &&
                        (0, n.rw)(e, {
                            ...i,
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            skeletonId: s.skeletonId,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            ...(o ?? l.Ve),
                        });
                });
            });
        },
        19388: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { f: () => i }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(i || (i = {})));
        },
        23877: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { Q: () => n, c: () => i }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(i || (i = {})));
            let n = { [i.ERROR]: 'error', [i.WARNING]: 'warn', [i.INFO]: 'info', [i.DEBUG]: 'debug', [i.TRACE]: 'trace' };
        },
        24792: (e, t, s) => {
            'use strict';
            s.d(t, { Z: () => p, m: () => f });
            var i = s(12540),
                n = s(24767),
                o = s(53548),
                r = s(98742),
                l = s(88800),
                a = s(87819),
                c = s(85364),
                d = s(12485),
                u = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                h = (e) => {
                    let { className: t, children: s, arrow: r, rootNode: c, forwardRef: d, text: h, ...p } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, i.t)(u.root, t),
                            ref: d,
                            ...p,
                            children: [
                                (0, o.isValidElement)(r) && r,
                                (0, l.jsx)(n.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: u.text, children: null != s ? s : h }),
                            ],
                        }),
                    });
                },
                p = (0, o.forwardRef)((e, t) => (0, l.jsx)(h, { forwardRef: t, ...e })),
                m = { delay: { open: 200, close: 0 } },
                f = (e) => {
                    let { enableAriaDescribedby: t = !1, text: s, children: i, referenceRef: n, ...u } = e,
                        [h, f] = Array.isArray(i) ? i : [i],
                        g = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: s = 'top',
                                    open: i,
                                    onOpenChange: n,
                                    isHoverEnabled: r = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: h,
                                    flipOptions: p = {},
                                    shiftOptions: f = {},
                                    hoverSettings: g = m,
                                    enabled: v = !0,
                                    arrowProps: b,
                                } = e,
                                [_, I] = (0, o.useState)(t),
                                E = (0, o.useRef)(null),
                                y = null != i ? i : _,
                                O = null != n ? n : I,
                                S = (0, a.we)({
                                    placement: s,
                                    open: y,
                                    onOpenChange: O,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, d.cY)(h), (0, d.UU)({ crossAxis: s.includes('-'), ...p }), (0, d.BN)(f), (0, d.UE)({ element: E }), (0, d.jD)()],
                                }),
                                x = S.context,
                                C = (0, a.Mk)(x, { move: !1, enabled: r && v, ...g }),
                                w = (0, a.iQ)(x, { enabled: u && v }),
                                k = (0, a.s9)(x),
                                A = (0, a.It)(x, { role: 'tooltip' }),
                                T = (0, a.bv)([C, w, k, A]),
                                R = (0, o.useMemo)(() => {
                                    if (b) return (0, l.jsx)(a.ie, { ref: E, context: S.context, ...b });
                                }, [b, S.context]);
                            return (0, o.useMemo)(() => {
                                var e;
                                return { open: y, setOpen: O, arrow: R, referenceHidden: null == (e = S.middlewareData.hide) ? void 0 : e.referenceHidden, ...T, ...S };
                            }, [y, O, R, T, S]);
                        })(u),
                        v = (0, o.useId)(),
                        b = (0, o.useId)(),
                        _ = (0, o.useId)(),
                        I = (0, a.SV)([g.refs.setReference, n]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, o.cloneElement)(h, { ref: I, ...(t ? { 'aria-describedby': v } : {}), ...g.getReferenceProps(), ...(0, r.OZ)(u), key: b }),
                            g.context.open
                                ? (0, o.cloneElement)(null != f ? f : (0, l.jsx)(p, {}), {
                                      ref: g.refs.setFloating,
                                      style: { ...g.floatingStyles, visibility: g.referenceHidden ? 'hidden' : 'visible' },
                                      text: s,
                                      arrow: g.arrow,
                                      ...(t ? { id: v } : {}),
                                      ...g.getFloatingProps(),
                                      key: _,
                                  })
                                : null,
                        ],
                    });
                };
        },
        31266: (e, t, s) => {
            'use strict';
            s.d(t, { F: () => d });
            var i = s(88800),
                n = s(53548),
                o = s(58779),
                r = s(68573),
                l = s(86722),
                a = s(51360);
            let c = (e, t, s) => {
                    let i = e.createBlockViewSession(),
                        n = !1;
                    return { claimLoadedSession: () => (n ? null : ((n = !0), i)), client: e, identity: t, loadedSession: i, screenSession: s };
                },
                d = (0, o.B)(
                    { kind: 'provider', requiredProps: ['blockId', 'blockType', 'blockPosX', 'blockPosY', 'objectsCount'], scope: 'block' },
                    ({ blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: o, blockType: d, children: u, objectsCount: h }) => {
                        let p = (0, a.N)(),
                            m = (0, n.useContext)(r.k)?.session,
                            f = [e, d, s, o].join(':'),
                            [g, v] = (0, n.useState)(() => c(p, f, m));
                        (g.client !== p || g.identity !== f || g.screenSession !== m) && v(c(p, f, m));
                        let b = (0, n.useMemo)(
                            () => ({
                                claimLoadedSession: g.claimLoadedSession,
                                loadedSession: g.loadedSession,
                                scope: { blockId: e, blockIdForFrom: t, blockPosX: s, blockPosY: o, blockType: d, objectsCount: h },
                            }),
                            [e, t, s, o, d, h, g.claimLoadedSession, g.loadedSession],
                        );
                        return (0, i.jsx)(l.p, { value: b, children: u });
                    },
                );
        },
        37848: (e, t, s) => {
            'use strict';
            s.d(t, { a: () => p });
            var i = s(88800),
                n = s(53548),
                o = s(68573),
                r = s(58779),
                l = s(51360),
                a = s(80822),
                c = s(97342),
                d = s(64179);
            let u = new WeakMap();
            class h {
                screenViewUuid;
                queue;
                consumers = new Set();
                loadedTabs = new Set();
                opened = !1;
                pendingOpen = !1;
                closed = !1;
                pendingClose = null;
                constructor(e, t) {
                    this.screenViewUuid = e;
                    let s =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                s = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                i = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                s();
                                            } finally {
                                                ((t = !1), e.length > 0 && i());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (s(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), i());
                                },
                            };
                        })();
                    (u.set(t, s), (this.queue = s));
                }
                open(e, t) {
                    ((this.pendingClose = null),
                        this.opened ||
                            this.pendingOpen ||
                            ((this.pendingOpen = !0),
                            this.queue.open(() => {
                                try {
                                    (t(), (this.opened = !0));
                                } finally {
                                    this.pendingOpen = !1;
                                }
                            })),
                        this.consumers.add(e));
                }
                close(e, t) {
                    (this.consumers.delete(e), this.closed || this.pendingClose?.scheduled || ((this.pendingClose = { send: t, scheduled: !1 }), this.scheduleClose()));
                }
                release(e) {
                    (this.consumers.delete(e), this.scheduleClose());
                }
                loadTab(e, t) {
                    this.loadedTabs.has(e) || (t(), this.loadedTabs.add(e));
                }
                scheduleClose() {
                    let e = this.pendingClose;
                    !e ||
                        e.scheduled ||
                        this.consumers.size > 0 ||
                        ((e.scheduled = !0),
                        this.queue.defer(() => {
                            this.pendingClose !== e || this.consumers.size > 0 || ((this.pendingClose = null), e.send(), (this.closed = !0));
                        }));
                }
            }
            let p = (0, r.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...s }) => {
                    let r = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            s,
                        ),
                        [p, m] = (0, n.useState)(() => {
                            let e = new h(r.createScreenSession().screenViewUuid, r);
                            return { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: s, to: i }) => {
                            let { hash: o } = (0, d.g)(),
                                r = (0, n.useRef)(void 0);
                            (0, n.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === r.current) {
                                    let { href: e, search: t } = window.location;
                                    r.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let n = r.current;
                                n &&
                                    s &&
                                    o &&
                                    ((r.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: i,
                                        hash: o,
                                        deepLink: n,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, o, s, i]);
                        })({ client: r, enabled: t, isScreenReady: u, to: s.pageId }),
                        p.client !== r || p.input.pageId !== s.pageId || p.input.skeletonId !== s.skeletonId)
                    ) {
                        let t = new h(r.createScreenSession().screenViewUuid, r),
                            n = { client: r, input: s, isReady: u, scope: u ? r.createScreenScope(s, t) : null, session: t };
                        return (m(n), (0, i.jsx)(o.k, { value: n, children: e }));
                    }
                    if (
                        p.isReady !== u ||
                        p.input.mainObjectType !== s.mainObjectType ||
                        p.input.mainObjectId !== s.mainObjectId ||
                        p.input.displayReasonId !== s.displayReasonId ||
                        p.input.pageIdForFrom !== s.pageIdForFrom ||
                        p.input.pagePlacement !== s.pagePlacement ||
                        p.input.pageStyle !== s.pageStyle
                    ) {
                        let t = { ...p, input: s, isReady: u, scope: u ? r.createScreenScope(s, p.session) : null };
                        return (m(t), (0, i.jsx)(o.k, { value: t, children: e }));
                    }
                    return (0, i.jsx)(o.k, { value: p, children: e });
                },
            );
        },
        41747: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { O: () => i }),
                (function (e) {
                    ((e.RADIO_STARTED = 'radioStarted'),
                        (e.TRACK_STARTED = 'trackStarted'),
                        (e.TRACK_FINISHED = 'trackFinished'),
                        (e.SKIP = 'skip'),
                        (e.SKIP_FAILED = 'skipFailed'),
                        (e.LIKE = 'like'),
                        (e.DISLIKE = 'dislike'),
                        (e.AD = 'ad'),
                        (e.JINGLE = 'jingle'),
                        (e.UNLIKE = 'unlike'),
                        (e.UNDISLIKE = 'undislike'),
                        (e.COMBINED_QUEUE_STARTED = 'combinedQueueStarted'),
                        (e.PLAYABLE_ITEM_STARTED = 'playableItemStarted'),
                        (e.PLAYABLE_ITEM_FINISHED = 'playableItemFinished'),
                        (e.PLAYABLE_ITEM_SKIP = 'playableItemSkip'),
                        (e.PLAYABLE_ITEM_LIKE = 'playableItemLike'),
                        (e.PLAYABLE_ITEM_DISLIKE = 'playableItemDislike'),
                        (e.PLAYABLE_ITEM_UNLIKE = 'playableItemUnlike'),
                        (e.PLAYABLE_ITEM_UNDISLIKE = 'playableItemUndislike'));
                })(i || (i = {})));
        },
        44084: (e, t, s) => {
            'use strict';
            s.d(t, { r: () => o });
            var i = s(23877),
                n = s(74021);
            class o extends n.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= i.c.INFO && this.logToConsole(i.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= i.c.DEBUG && this.logToConsole(i.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= i.c.TRACE && this.logToConsole(i.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= i.c.WARNING && this.logToConsole(i.c.WARNING, e, t), this.sendToErrorBooster(i.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= i.c.ERROR && this.logToConsole(i.c.ERROR, e, t), this.sendToErrorBooster(i.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(i.c.INFO, e, t);
                }
                logToConsole(e, t, s) {
                    if (this.disableLogToConsole) return;
                    let n = i.Q[e];
                    console[n](...this.formatMessage(e, t, s));
                }
                sendToErrorBooster(e, t, s) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: s ? this.obfuscateData({ ...this.additionalData, ...s }) : {} } });
                }
            }
        },
        46640: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => a });
            var i = s(53548),
                n = s(58779),
                o = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, n.n)({ event: 'LandingBlock.ActionPerformed', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, r.w)(),
                    s = (0, i.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object && s && s.actionPerformed({ ...e, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        50524: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => l });
            var i = s(12540),
                n = s(53548),
                o = s(88800),
                r = {
                    wrapper: '_wrapper_y8x8a_1',
                    fullCircle: '_fullCircle_y8x8a_5',
                    progressCircle: '_progressCircle_y8x8a_10',
                    progressCircle_withRoundStroke: '_progressCircle_withRoundStroke_y8x8a_15',
                },
                l = (e) => {
                    let {
                            className: t,
                            value: s,
                            max: l = 100,
                            size: a = 14,
                            strokeWidth: c = 2,
                            withRoundStroke: d,
                            'aria-valuetext': u,
                            'aria-busy': h,
                            progressCircleClassName: p,
                            fullCircleClassName: m,
                            ...f
                        } = e,
                        g = (a - c) / 2,
                        v = g + c / 2,
                        b = 2 * Math.PI * g,
                        _ = 0.25 * b,
                        I = (0, n.useMemo)(() => {
                            let e = Math.max(Math.min(s, l), 0) / l;
                            return ''.concat(e * b, ' ').concat((1 - e) * b);
                        }, [l, s, b]);
                    return (0, o.jsx)('div', {
                        'aria-busy': h,
                        className: t,
                        'aria-valuetext': u,
                        role: 'progressbar',
                        'aria-valuemin': 0,
                        'aria-valuemax': l,
                        'aria-valuenow': s,
                        'data-test-id': f['data-test-id'],
                        children: (0, o.jsxs)('svg', {
                            className: r.wrapper,
                            width: a,
                            height: a,
                            viewBox: '0 0 '.concat(a, ' ').concat(a),
                            children: [
                                (0, o.jsx)('circle', { className: (0, i.t)(r.fullCircle, m), r: g, strokeWidth: c, cx: v, cy: v, role: 'presentation' }),
                                (0, o.jsx)('circle', {
                                    className: (0, i.t)(r.progressCircle, { [r.progressCircle_withRoundStroke]: d }, p),
                                    r: g,
                                    strokeWidth: c,
                                    cx: v,
                                    cy: v,
                                    strokeDashoffset: _,
                                    strokeDasharray: I,
                                    role: 'presentation',
                                }),
                            ],
                        }),
                    });
                };
        },
        52104: (e, t, s) => {
            'use strict';
            s.d(t, { g: () => a });
            var i = s(53548),
                n = s(58779),
                o = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, o.N)(),
                    t = (0, r.w)(),
                    s = (0, i.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    s?.started();
                });
            });
        },
        56949: (e, t, s) => {
            'use strict';
            s.d(t, { Te: () => O, XW: () => S });
            var i = s(53548),
                n = s(53405);
            function o(e, t, s) {
                let i,
                    n = s.initialDeps ?? [];
                function o() {
                    var o, r, l, a;
                    let c, d;
                    s.key && (null == (o = s.debug) ? void 0 : o.call(s)) && (c = Date.now());
                    let u = e();
                    if (!(u.length !== n.length || u.some((e, t) => n[t] !== e))) return i;
                    if (
                        ((n = u),
                        s.key && (null == (r = s.debug) ? void 0 : r.call(s)) && (d = Date.now()),
                        (i = t(...u)),
                        s.key && (null == (l = s.debug) ? void 0 : l.call(s)))
                    ) {
                        let e = Math.round((Date.now() - c) * 100) / 100,
                            t = Math.round((Date.now() - d) * 100) / 100,
                            i = t / 16,
                            n = (e, t) => {
                                for (e = String(e); e.length < t;) e = ' ' + e;
                                return e;
                            };
                        console.info(
                            `%c⏱ ${n(t, 5)} /${n(e, 5)} ms`,
                            `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * i, 120))}deg 100% 31%);`,
                            null == s ? void 0 : s.key,
                        );
                    }
                    return (null == (a = null == s ? void 0 : s.onChange) || a.call(s, i), i);
                }
                return (
                    (o.updateDeps = (e) => {
                        n = e;
                    }),
                    o
                );
            }
            function r(e, t) {
                if (void 0 !== e) return e;
                throw Error(`Unexpected undefined${t ? `: ${t}` : ''}`);
            }
            let l = (e, t, s) => {
                    let i;
                    return function (...n) {
                        (e.clearTimeout(i), (i = e.setTimeout(() => t.apply(this, n), s)));
                    };
                },
                a = (e) => e,
                c = (e) => {
                    let t = Math.max(e.startIndex - e.overscan, 0),
                        s = Math.min(e.endIndex + e.overscan, e.count - 1),
                        i = [];
                    for (let e = t; e <= s; e++) i.push(e);
                    return i;
                },
                d = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let i = e.targetWindow;
                    if (!i) return;
                    let n = (e) => {
                        let { width: s, height: i } = e;
                        t({ width: Math.round(s), height: Math.round(i) });
                    };
                    if ((n(s.getBoundingClientRect()), !i.ResizeObserver)) return () => {};
                    let o = new i.ResizeObserver((t) => {
                        let i = () => {
                            let e = t[0];
                            if (null == e ? void 0 : e.borderBoxSize) {
                                let t = e.borderBoxSize[0];
                                if (t) return void n({ width: t.inlineSize, height: t.blockSize });
                            }
                            n(s.getBoundingClientRect());
                        };
                        e.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(i) : i();
                    });
                    return (
                        o.observe(s, { box: 'border-box' }),
                        () => {
                            o.unobserve(s);
                        }
                    );
                },
                u = { passive: !0 },
                h = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let i = () => {
                        t({ width: s.innerWidth, height: s.innerHeight });
                    };
                    return (
                        i(),
                        s.addEventListener('resize', i, u),
                        () => {
                            s.removeEventListener('resize', i);
                        }
                    );
                },
                p = 'undefined' == typeof window || 'onscrollend' in window,
                m = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let i = e.targetWindow;
                    if (!i) return;
                    let n = 0,
                        o =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      i,
                                      () => {
                                          t(n, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (i) => () => {
                            let { horizontal: r, isRtl: l } = e.options;
                            ((n = r ? s.scrollLeft * ((l && -1) || 1) : s.scrollTop), o(), t(n, i));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), s.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && p;
                    return (
                        d && s.addEventListener('scrollend', c, u),
                        () => {
                            (s.removeEventListener('scroll', a), d && s.removeEventListener('scrollend', c));
                        }
                    );
                },
                f = (e, t) => {
                    let s = e.scrollElement;
                    if (!s) return;
                    let i = e.targetWindow;
                    if (!i) return;
                    let n = 0,
                        o =
                            e.options.useScrollendEvent && p
                                ? () => void 0
                                : l(
                                      i,
                                      () => {
                                          t(n, !1);
                                      },
                                      e.options.isScrollingResetDelay,
                                  ),
                        r = (i) => () => {
                            ((n = s[e.options.horizontal ? 'scrollX' : 'scrollY']), o(), t(n, i));
                        },
                        a = r(!0),
                        c = r(!1);
                    (c(), s.addEventListener('scroll', a, u));
                    let d = e.options.useScrollendEvent && p;
                    return (
                        d && s.addEventListener('scrollend', c, u),
                        () => {
                            (s.removeEventListener('scroll', a), d && s.removeEventListener('scrollend', c));
                        }
                    );
                },
                g = (e, t, s) => {
                    if (null == t ? void 0 : t.borderBoxSize) {
                        let e = t.borderBoxSize[0];
                        if (e) return Math.round(e[s.options.horizontal ? 'inlineSize' : 'blockSize']);
                    }
                    return Math.round(e.getBoundingClientRect()[s.options.horizontal ? 'width' : 'height']);
                },
                v = (e, { adjustments: t = 0, behavior: s }, i) => {
                    var n, o;
                    null == (o = null == (n = i.scrollElement) ? void 0 : n.scrollTo) || o.call(n, { [i.options.horizontal ? 'left' : 'top']: e + t, behavior: s });
                },
                b = (e, { adjustments: t = 0, behavior: s }, i) => {
                    var n, o;
                    null == (o = null == (n = i.scrollElement) ? void 0 : n.scrollTo) || o.call(n, { [i.options.horizontal ? 'left' : 'top']: e + t, behavior: s });
                };
            class _ {
                constructor(e) {
                    ((this.unsubs = []),
                        (this.scrollElement = null),
                        (this.targetWindow = null),
                        (this.isScrolling = !1),
                        (this.scrollToIndexTimeoutId = null),
                        (this.measurementsCache = []),
                        (this.itemSizeCache = new Map()),
                        (this.pendingMeasuredCacheIndexes = []),
                        (this.scrollRect = null),
                        (this.scrollOffset = null),
                        (this.scrollDirection = null),
                        (this.scrollAdjustments = 0),
                        (this.elementsCache = new Map()),
                        (this.observer = (() => {
                            let e = null,
                                t = () =>
                                    e ||
                                    (this.targetWindow && this.targetWindow.ResizeObserver
                                        ? (e = new this.targetWindow.ResizeObserver((e) => {
                                              e.forEach((e) => {
                                                  let t = () => {
                                                      this._measureElement(e.target, e);
                                                  };
                                                  this.options.useAnimationFrameWithResizeObserver ? requestAnimationFrame(t) : t();
                                              });
                                          }))
                                        : null);
                            return {
                                disconnect: () => {
                                    var s;
                                    (null == (s = t()) || s.disconnect(), (e = null));
                                },
                                observe: (e) => {
                                    var s;
                                    return null == (s = t()) ? void 0 : s.observe(e, { box: 'border-box' });
                                },
                                unobserve: (e) => {
                                    var s;
                                    return null == (s = t()) ? void 0 : s.unobserve(e);
                                },
                            };
                        })()),
                        (this.range = null),
                        (this.setOptions = (e) => {
                            (Object.entries(e).forEach(([t, s]) => {
                                void 0 === s && delete e[t];
                            }),
                                (this.options = {
                                    debug: !1,
                                    initialOffset: 0,
                                    overscan: 1,
                                    paddingStart: 0,
                                    paddingEnd: 0,
                                    scrollPaddingStart: 0,
                                    scrollPaddingEnd: 0,
                                    horizontal: !1,
                                    getItemKey: a,
                                    rangeExtractor: c,
                                    onChange: () => {},
                                    measureElement: g,
                                    initialRect: { width: 0, height: 0 },
                                    scrollMargin: 0,
                                    gap: 0,
                                    indexAttribute: 'data-index',
                                    initialMeasurementsCache: [],
                                    lanes: 1,
                                    isScrollingResetDelay: 150,
                                    enabled: !0,
                                    isRtl: !1,
                                    useScrollendEvent: !1,
                                    useAnimationFrameWithResizeObserver: !1,
                                    ...e,
                                }));
                        }),
                        (this.notify = (e) => {
                            var t, s;
                            null == (s = (t = this.options).onChange) || s.call(t, this, e);
                        }),
                        (this.maybeNotify = o(
                            () => (this.calculateRange(), [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null]),
                            (e) => {
                                this.notify(e);
                            },
                            {
                                key: !1,
                                debug: () => this.options.debug,
                                initialDeps: [this.isScrolling, this.range ? this.range.startIndex : null, this.range ? this.range.endIndex : null],
                            },
                        )),
                        (this.cleanup = () => {
                            (this.unsubs.filter(Boolean).forEach((e) => e()),
                                (this.unsubs = []),
                                this.observer.disconnect(),
                                (this.scrollElement = null),
                                (this.targetWindow = null));
                        }),
                        (this._didMount = () => () => {
                            this.cleanup();
                        }),
                        (this._willUpdate = () => {
                            var e;
                            let t = this.options.enabled ? this.options.getScrollElement() : null;
                            if (this.scrollElement !== t) {
                                if ((this.cleanup(), !t)) return void this.maybeNotify();
                                ((this.scrollElement = t),
                                    this.scrollElement && 'ownerDocument' in this.scrollElement
                                        ? (this.targetWindow = this.scrollElement.ownerDocument.defaultView)
                                        : (this.targetWindow = (null == (e = this.scrollElement) ? void 0 : e.window) ?? null),
                                    this.elementsCache.forEach((e) => {
                                        this.observer.observe(e);
                                    }),
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: void 0, behavior: void 0 }),
                                    this.unsubs.push(
                                        this.options.observeElementRect(this, (e) => {
                                            ((this.scrollRect = e), this.maybeNotify());
                                        }),
                                    ),
                                    this.unsubs.push(
                                        this.options.observeElementOffset(this, (e, t) => {
                                            ((this.scrollAdjustments = 0),
                                                (this.scrollDirection = t ? (this.getScrollOffset() < e ? 'forward' : 'backward') : null),
                                                (this.scrollOffset = e),
                                                (this.isScrolling = t),
                                                this.maybeNotify());
                                        }),
                                    ));
                            }
                        }),
                        (this.getSize = () =>
                            this.options.enabled
                                ? ((this.scrollRect = this.scrollRect ?? this.options.initialRect), this.scrollRect[this.options.horizontal ? 'width' : 'height'])
                                : ((this.scrollRect = null), 0)),
                        (this.getScrollOffset = () =>
                            this.options.enabled
                                ? ((this.scrollOffset =
                                      this.scrollOffset ?? ('function' == typeof this.options.initialOffset ? this.options.initialOffset() : this.options.initialOffset)),
                                  this.scrollOffset)
                                : ((this.scrollOffset = null), 0)),
                        (this.getFurthestMeasurement = (e, t) => {
                            let s = new Map(),
                                i = new Map();
                            for (let n = t - 1; n >= 0; n--) {
                                let t = e[n];
                                if (s.has(t.lane)) continue;
                                let o = i.get(t.lane);
                                if ((null == o || t.end > o.end ? i.set(t.lane, t) : t.end < o.end && s.set(t.lane, !0), s.size === this.options.lanes)) break;
                            }
                            return i.size === this.options.lanes
                                ? Array.from(i.values()).sort((e, t) => (e.end === t.end ? e.index - t.index : e.end - t.end))[0]
                                : void 0;
                        }),
                        (this.getMeasurementOptions = o(
                            () => [this.options.count, this.options.paddingStart, this.options.scrollMargin, this.options.getItemKey, this.options.enabled],
                            (e, t, s, i, n) => ((this.pendingMeasuredCacheIndexes = []), { count: e, paddingStart: t, scrollMargin: s, getItemKey: i, enabled: n }),
                            { key: !1 },
                        )),
                        (this.getMeasurements = o(
                            () => [this.getMeasurementOptions(), this.itemSizeCache],
                            ({ count: e, paddingStart: t, scrollMargin: s, getItemKey: i, enabled: n }, o) => {
                                if (!n) return ((this.measurementsCache = []), this.itemSizeCache.clear(), []);
                                0 === this.measurementsCache.length &&
                                    ((this.measurementsCache = this.options.initialMeasurementsCache),
                                    this.measurementsCache.forEach((e) => {
                                        this.itemSizeCache.set(e.key, e.size);
                                    }));
                                let r = this.pendingMeasuredCacheIndexes.length > 0 ? Math.min(...this.pendingMeasuredCacheIndexes) : 0;
                                this.pendingMeasuredCacheIndexes = [];
                                let l = this.measurementsCache.slice(0, r);
                                for (let n = r; n < e; n++) {
                                    let e = i(n),
                                        r = 1 === this.options.lanes ? l[n - 1] : this.getFurthestMeasurement(l, n),
                                        a = r ? r.end + this.options.gap : t + s,
                                        c = o.get(e),
                                        d = 'number' == typeof c ? c : this.options.estimateSize(n),
                                        u = a + d,
                                        h = r ? r.lane : n % this.options.lanes;
                                    l[n] = { index: n, start: a, size: d, end: u, key: e, lane: h };
                                }
                                return ((this.measurementsCache = l), l);
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.calculateRange = o(
                            () => [this.getMeasurements(), this.getSize(), this.getScrollOffset(), this.options.lanes],
                            (e, t, s, i) =>
                                (this.range =
                                    e.length > 0 && t > 0
                                        ? (function ({ measurements: e, outerSize: t, scrollOffset: s, lanes: i }) {
                                              let n = e.length - 1,
                                                  o = I(0, n, (t) => e[t].start, s),
                                                  r = o;
                                              if (1 === i) for (; r < n && e[r].end < s + t;) r++;
                                              else if (i > 1) {
                                                  let l = Array(i).fill(0);
                                                  for (; r < n && l.some((e) => e < s + t);) {
                                                      let t = e[r];
                                                      ((l[t.lane] = t.end), r++);
                                                  }
                                                  let a = Array(i).fill(s + t);
                                                  for (; o > 0 && a.some((e) => e >= s);) {
                                                      let t = e[o];
                                                      ((a[t.lane] = t.start), o--);
                                                  }
                                                  ((o = Math.max(0, o - (o % i))), (r = Math.min(n, r + (i - 1 - (r % i)))));
                                              }
                                              return { startIndex: o, endIndex: r };
                                          })({ measurements: e, outerSize: t, scrollOffset: s, lanes: i })
                                        : null),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualIndexes = o(
                            () => {
                                let e = null,
                                    t = null,
                                    s = this.calculateRange();
                                return (
                                    s && ((e = s.startIndex), (t = s.endIndex)),
                                    this.maybeNotify.updateDeps([this.isScrolling, e, t]),
                                    [this.options.rangeExtractor, this.options.overscan, this.options.count, e, t]
                                );
                            },
                            (e, t, s, i, n) => (null === i || null === n ? [] : e({ startIndex: i, endIndex: n, overscan: t, count: s })),
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.indexFromElement = (e) => {
                            let t = this.options.indexAttribute,
                                s = e.getAttribute(t);
                            return s ? parseInt(s, 10) : (console.warn(`Missing attribute name '${t}={index}' on measured element.`), -1);
                        }),
                        (this._measureElement = (e, t) => {
                            let s = this.indexFromElement(e),
                                i = this.measurementsCache[s];
                            if (!i) return;
                            let n = i.key,
                                o = this.elementsCache.get(n);
                            (o !== e && (o && this.observer.unobserve(o), this.observer.observe(e), this.elementsCache.set(n, e)),
                                e.isConnected && this.resizeItem(s, this.options.measureElement(e, t, this)));
                        }),
                        (this.resizeItem = (e, t) => {
                            let s = this.measurementsCache[e];
                            if (!s) return;
                            let i = t - (this.itemSizeCache.get(s.key) ?? s.size);
                            0 !== i &&
                                ((void 0 !== this.shouldAdjustScrollPositionOnItemSizeChange
                                    ? this.shouldAdjustScrollPositionOnItemSizeChange(s, i, this)
                                    : s.start < this.getScrollOffset() + this.scrollAdjustments) &&
                                    this._scrollToOffset(this.getScrollOffset(), { adjustments: (this.scrollAdjustments += i), behavior: void 0 }),
                                this.pendingMeasuredCacheIndexes.push(s.index),
                                (this.itemSizeCache = new Map(this.itemSizeCache.set(s.key, t))),
                                this.notify(!1));
                        }),
                        (this.measureElement = (e) => {
                            if (!e)
                                return void this.elementsCache.forEach((e, t) => {
                                    e.isConnected || (this.observer.unobserve(e), this.elementsCache.delete(t));
                                });
                            this._measureElement(e, void 0);
                        }),
                        (this.getVirtualItems = o(
                            () => [this.getVirtualIndexes(), this.getMeasurements()],
                            (e, t) => {
                                let s = [];
                                for (let i = 0, n = e.length; i < n; i++) {
                                    let n = t[e[i]];
                                    s.push(n);
                                }
                                return s;
                            },
                            { key: !1, debug: () => this.options.debug },
                        )),
                        (this.getVirtualItemForOffset = (e) => {
                            let t = this.getMeasurements();
                            if (0 !== t.length) return r(t[I(0, t.length - 1, (e) => r(t[e]).start, e)]);
                        }),
                        (this.getOffsetForAlignment = (e, t, s = 0) => {
                            let i = this.getSize(),
                                n = this.getScrollOffset();
                            ('auto' === t && (t = e >= n + i ? 'end' : 'start'), 'center' === t ? (e += (s - i) / 2) : 'end' === t && (e -= i));
                            let o = this.options.horizontal ? 'scrollWidth' : 'scrollHeight';
                            return Math.max(
                                Math.min(
                                    (this.scrollElement
                                        ? 'document' in this.scrollElement
                                            ? this.scrollElement.document.documentElement[o]
                                            : this.scrollElement[o]
                                        : 0) - i,
                                    e,
                                ),
                                0,
                            );
                        }),
                        (this.getOffsetForIndex = (e, t = 'auto') => {
                            e = Math.max(0, Math.min(e, this.options.count - 1));
                            let s = this.measurementsCache[e];
                            if (!s) return;
                            let i = this.getSize(),
                                n = this.getScrollOffset();
                            if ('auto' === t)
                                if (s.end >= n + i - this.options.scrollPaddingEnd) t = 'end';
                                else {
                                    if (!(s.start <= n + this.options.scrollPaddingStart)) return [n, t];
                                    t = 'start';
                                }
                            let o = 'end' === t ? s.end + this.options.scrollPaddingEnd : s.start - this.options.scrollPaddingStart;
                            return [this.getOffsetForAlignment(o, t, s.size), t];
                        }),
                        (this.isDynamicMode = () => this.elementsCache.size > 0),
                        (this.cancelScrollToIndex = () => {
                            null !== this.scrollToIndexTimeoutId &&
                                this.targetWindow &&
                                (this.targetWindow.clearTimeout(this.scrollToIndexTimeoutId), (this.scrollToIndexTimeoutId = null));
                        }),
                        (this.scrollToOffset = (e, { align: t = 'start', behavior: s } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === s && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getOffsetForAlignment(e, t), { adjustments: void 0, behavior: s }));
                        }),
                        (this.scrollToIndex = (e, { align: t = 'auto', behavior: s } = {}) => {
                            ((e = Math.max(0, Math.min(e, this.options.count - 1))),
                                this.cancelScrollToIndex(),
                                'smooth' === s && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'));
                            let i = this.getOffsetForIndex(e, t);
                            if (!i) return;
                            let [n, o] = i;
                            (this._scrollToOffset(n, { adjustments: void 0, behavior: s }),
                                'smooth' !== s &&
                                    this.isDynamicMode() &&
                                    this.targetWindow &&
                                    (this.scrollToIndexTimeoutId = this.targetWindow.setTimeout(() => {
                                        if (((this.scrollToIndexTimeoutId = null), this.elementsCache.has(this.options.getItemKey(e)))) {
                                            let [t] = r(this.getOffsetForIndex(e, o));
                                            1 > Math.abs(t - this.getScrollOffset()) || this.scrollToIndex(e, { align: o, behavior: s });
                                        } else this.scrollToIndex(e, { align: o, behavior: s });
                                    })));
                        }),
                        (this.scrollBy = (e, { behavior: t } = {}) => {
                            (this.cancelScrollToIndex(),
                                'smooth' === t && this.isDynamicMode() && console.warn('The `smooth` scroll behavior is not fully supported with dynamic size.'),
                                this._scrollToOffset(this.getScrollOffset() + e, { adjustments: void 0, behavior: t }));
                        }),
                        (this.getTotalSize = () => {
                            var e;
                            let t,
                                s = this.getMeasurements();
                            if (0 === s.length) t = this.options.paddingStart;
                            else if (1 === this.options.lanes) t = (null == (e = s[s.length - 1]) ? void 0 : e.end) ?? 0;
                            else {
                                let e = Array(this.options.lanes).fill(null),
                                    i = s.length - 1;
                                for (; i > 0 && e.some((e) => null === e);) {
                                    let t = s[i];
                                    (null === e[t.lane] && (e[t.lane] = t.end), i--);
                                }
                                t = Math.max(...e.filter((e) => null !== e));
                            }
                            return Math.max(t - this.options.scrollMargin + this.options.paddingEnd, 0);
                        }),
                        (this._scrollToOffset = (e, { adjustments: t, behavior: s }) => {
                            this.options.scrollToFn(e, { behavior: s, adjustments: t }, this);
                        }),
                        (this.measure = () => {
                            ((this.itemSizeCache = new Map()), this.notify(!1));
                        }),
                        this.setOptions(e));
                }
            }
            let I = (e, t, s, i) => {
                    for (; e <= t;) {
                        let n = ((e + t) / 2) | 0,
                            o = s(n);
                        if (o < i) e = n + 1;
                        else {
                            if (!(o > i)) return n;
                            t = n - 1;
                        }
                    }
                    return e > 0 ? e - 1 : 0;
                },
                E = 'undefined' != typeof document ? i.useLayoutEffect : i.useEffect;
            function y(e) {
                let t = i.useReducer(() => ({}), {})[1],
                    s = {
                        ...e,
                        onChange: (s, i) => {
                            var o;
                            (i ? (0, n.flushSync)(t) : t(), null == (o = e.onChange) || o.call(e, s, i));
                        },
                    },
                    [o] = i.useState(() => new _(s));
                return (o.setOptions(s), E(() => o._didMount(), []), E(() => o._willUpdate()), o);
            }
            function O(e) {
                return y({ observeElementRect: d, observeElementOffset: m, scrollToFn: b, ...e });
            }
            function S(e) {
                return y({
                    getScrollElement: () => ('undefined' != typeof document ? window : null),
                    observeElementRect: h,
                    observeElementOffset: f,
                    scrollToFn: v,
                    initialOffset: () => ('undefined' != typeof document ? window.scrollY : 0),
                    ...e,
                });
            }
        },
        62837: (e, t, s) => {
            'use strict';
            s.d(t, { AS: () => h, Yw: () => i, JU: () => n, DQ: () => f, Ve: () => g, X1: () => d });
            var i,
                n,
                o = s(43297),
                r = (function () {
                    function e(e) {
                        ((this.observableValue = (0, o.vP)(e)), (this.prevValueByListener = new Map()));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'value', {
                            get: function () {
                                return this.observableValue.value;
                            },
                            set: function (e) {
                                this.observableValue.value = e;
                            },
                            enumerable: !1,
                            configurable: !0,
                        }),
                        (e.prototype.onChange = function (e, t) {
                            var s = this;
                            void 0 === t && (t = { skipFirstChange: !1 });
                            var i = !0;
                            return (
                                this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                                this.observableValue.subscribe(function (n) {
                                    if (n !== s.prevValueByListener.get(e)) {
                                        if (t.skipFirstChange && i) {
                                            i = !1;
                                            return;
                                        }
                                        (s.prevValueByListener.set(e, n), e(n));
                                    }
                                })
                            );
                        }),
                        e
                    );
                })();
            !(function () {
                function e(e) {
                    ((this.observableValue = (0, o.EW)(e)), (this.prevValueByListener = new Map()));
                }
                (Object.defineProperty(e.prototype, 'value', {
                    get: function () {
                        return this.observableValue.value;
                    },
                    enumerable: !1,
                    configurable: !0,
                }),
                    (e.prototype.onChange = function (e, t) {
                        var s = this;
                        void 0 === t && (t = { skipFirstChange: !1 });
                        var i = !0;
                        return (
                            this.prevValueByListener.has(e) || this.prevValueByListener.set(e, void 0),
                            this.observableValue.subscribe(function (n) {
                                if (n !== s.prevValueByListener.get(e)) {
                                    if (t.skipFirstChange && i) {
                                        i = !1;
                                        return;
                                    }
                                    (s.prevValueByListener.set(e, n), e(n));
                                }
                            })
                        );
                    }));
            })();
            var l = s(14965);
            class a extends l.t {
                name = 'DisclaimerDictionaryLoadError';
                constructor(e) {
                    (super('Failed to load disclaimer dictionary', { code: 'E_DISCLAIMER_DICTIONARY_LOAD', cause: e, data: { valueType: typeof e } }),
                        Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c extends l.t {
                name = 'DisclaimerNotFoundError';
                disclaimerId;
                retryAttempted;
                constructor(e, t) {
                    (super(`Disclaimer with id "${e}" not found${t ? ' after retry' : ''}`, {
                        code: 'E_DISCLAIMER_NOT_FOUND',
                        data: { disclaimerId: e, retryAttempted: t },
                    }),
                        (this.disclaimerId = e),
                        (this.retryAttempted = t),
                        Object.setPrototypeOf(this, c.prototype));
                }
            }
            // for PulseSync: BEGIN register substituted-track badge variants
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.MODAL = 'modal'),
                    (e.FOREIGN_AGENT = 'foreignAgent'),
                    (e.INFORMATIONAL = 'informational'),
                    (e.AGE_18 = 'age18'),
                    (e.EXPLICIT = 'explicit'),
                    (e.DESCRIPTION_TEXT = 'descriptionText'),
                    (e.AGE_12_ICON = 'age12Icon'),
                    (e.AGE_16_ICON = 'age16Icon'),
                    (e.AGE_18_ICON = 'age18Icon'),
                    (e.EXPLICIT_ICON = 'explicitIcon'),
                    (e.EXCLAMATION_ICON = 'exclamationIcon'),
                    (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                // for PulseSync: END substituted-track enum extension
            })(i || (i = {}));
            // for PulseSync: END register substituted-track badge variants
            let d = (e) => {
                    let t = [];
                    for (let s of e) {
                        let [e, i] = s.split(':');
                        e && i && t.push({ type: e, id: i });
                    }
                    return t;
                },
                u = (e, t) => d(e).filter((e) => e.type === t);
            class h {
                items;
                isLoading;
                error;
                dataSource;
                itemsObservable;
                isLoadingObservable;
                errorObservable;
                loadingPromise;
                isDestroyed;
                constructor(e) {
                    ((this.dataSource = e.dataSource),
                        (this.itemsObservable = new r(null)),
                        (this.isLoadingObservable = new r(!1)),
                        (this.errorObservable = new r(null)),
                        (this.loadingPromise = null),
                        (this.isDestroyed = !1),
                        (this.items = this.itemsObservable),
                        (this.isLoading = this.isLoadingObservable),
                        (this.error = this.errorObservable));
                }
                async load() {
                    if (this.isDestroyed) return;
                    if (this.loadingPromise) return void (await this.loadingPromise);
                    ((this.isLoadingObservable.value = !0), (this.errorObservable.value = null));
                    let e = this.dataSource
                        .loadAll()
                        .then((e) => {
                            this.isDestroyed || ((this.itemsObservable.value = e), (this.isLoadingObservable.value = !1));
                        })
                        .catch((e) => {
                            let t = e instanceof Error ? e : new a(e);
                            throw (!1 === this.isDestroyed && ((this.errorObservable.value = t), (this.isLoadingObservable.value = !1)), t);
                        })
                        .finally(() => {
                            this.loadingPromise = null;
                        });
                    ((this.loadingPromise = e), await e);
                }
                async getById(e) {
                    let t = this.findItemById(e);
                    return t || (await this.load(), this.findItemById(e));
                }
                async getByIdOrThrow(e) {
                    let t = await this.getById(e);
                    if (void 0 !== t) return t;
                    throw new c(e, !0);
                }
                async resolveByType(e, t) {
                    let s = u(e, t);
                    return (await Promise.all(s.map(async (e) => await this.getById(e.id)))).filter((e) => void 0 !== e);
                }
                async resolveAll(e) {
                    let t = d(e),
                        s = await Promise.all(
                            t.map(async (e) => {
                                let t = await this.getById(e.id);
                                return void 0 === t ? null : { disclaimerItem: t, disclaimerType: e.type };
                            }),
                        ),
                        i = {};
                    for (let e of s)
                        if (e) {
                            let t = i[e.disclaimerType] ?? [];
                            (t.push(e.disclaimerItem), (i[e.disclaimerType] = t));
                        }
                    return i;
                }
                destroy() {
                    ((this.isDestroyed = !0),
                        (this.loadingPromise = null),
                        (this.itemsObservable.value = null),
                        (this.isLoadingObservable.value = !1),
                        (this.errorObservable.value = null));
                }
                findItemById(e) {
                    let t = this.itemsObservable.value;
                    if (null !== t) return t.find((t) => t.id === e);
                }
            }
            // for PulseSync: BEGIN register substituted-track badge labels
            !(function (e) {
                // for PulseSync: BEGIN substituted-track enum extension
                ((e.E = 'e'), (e.AGE_12 = '12+'), (e.AGE_16 = '16+'), (e.AGE_18 = '18+'), (e.EXCLAMATION = '!'), (e.SUBSTITUTED = 'substituted'));
                // for PulseSync: END substituted-track enum extension
            })(n || (n = {}));
            // for PulseSync: END register substituted-track badge labels
            let p = new Map([
                    [i.EXPLICIT_ICON, n.E],
                    [i.AGE_18_ICON, n.AGE_18],
                    [i.AGE_16_ICON, n.AGE_16],
                    [i.AGE_12_ICON, n.AGE_12],
                    [i.EXCLAMATION_ICON, n.EXCLAMATION],
                    // for PulseSync: BEGIN map the substituted-track icon to its label
                    [i.SUBSTITUTED_ICON, n.SUBSTITUTED],
                    // for PulseSync: END map the substituted-track icon to its label
                ]),
                // for PulseSync: BEGIN map substituted-track badge labels
                m = [i.EXPLICIT_ICON, i.AGE_18_ICON, i.AGE_16_ICON, i.AGE_12_ICON, i.SUBSTITUTED_ICON, i.EXCLAMATION_ICON],
                // for PulseSync: END map substituted-track badge labels
                f = (e) => {
                    let t = ((e, t) => {
                        for (let s of t) {
                            let t = u(e, s)[0];
                            if (t) return t;
                        }
                        return null;
                    })(e, m);
                    if (null === t) return null;
                    let s = p.get(t.type);
                    return void 0 !== s ? s : null;
                },
                g = (e, t) => u(e, t).length > 0;
        },
        64485: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { _: () => i }),
                (function (e) {
                    ((e.UNKNOWN = 'unknown'),
                        (e.ALBUM = 'album'),
                        (e.SINGLE = 'single'),
                        (e.COMPILATION = 'compilation'),
                        (e.PODCAST = 'podcast'),
                        (e.PRACTICE = 'practice'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.VIDEO_SINGLE = 'video-single'),
                        (e.VIDEO_ALBUM = 'video-album'),
                        (e.RADIO = 'radio'),
                        (e.ASMR = 'asmr'),
                        (e.NOISE = 'noise'),
                        (e.SOUNDSCAPE = 'soundscape'));
                })(i || (i = {})));
        },
        67317: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { T: () => i }),
                (function (e) {
                    ((e.OK = 'ok'), (e.ERROR = 'error'));
                })(i || (i = {})));
        },
        71899: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => u });
            var i = s(12540),
                n = s(88623),
                o = s(19696),
                r = s(31006),
                l = s(53548),
                a = s(88800),
                c = s(11689),
                d = {
                    searchIcon: '_searchIcon_4sht9_1',
                    searchIcon_disabled: '_searchIcon_disabled_4sht9_7',
                    searchContainer: '_searchContainer_4sht9_16',
                    searchInput: '_searchInput_4sht9_20',
                    reset: '_reset_4sht9_24',
                    reset_show: '_reset_show_4sht9_33',
                },
                u = (e) => {
                    let {
                            onChange: t,
                            placeholder: s,
                            initialValue: u = '',
                            correctedValue: h,
                            size: p = 'xxxs',
                            resetButtonAriaLabel: m = '',
                            disabled: f,
                            autoFocus: g,
                            shouldPreventAutoFocusScroll: v,
                            withResetButton: b = !0,
                            onResetClick: _,
                            className: I,
                            innerInputProps: E,
                            searchIconProps: y,
                            resetButtonProps: O,
                        } = e,
                        [S, x] = (0, l.useState)(u),
                        [C, w] = (0, l.useState)(!!u),
                        k = (0, l.useRef)(null),
                        A = (0, l.useMemo)(() => (0, c.A)(t, 500), [t]);
                    (0, l.useEffect)(() => {
                        var e;
                        g && (null == (e = k.current) || e.focus({ preventScroll: v }));
                    }, [g, v]);
                    let T = (0, l.useCallback)(
                            (e) => {
                                let s = e.length > 0;
                                (x(e), A(e), s ? (A(e), w(!0)) : (t(e), w(!1)));
                            },
                            [A, t],
                        ),
                        R = (0, l.useCallback)(
                            (e) => {
                                T(e.target.value);
                            },
                            [T],
                        );
                    (0, l.useEffect)(() => {
                        var e;
                        h && (T(h), null == (e = k.current) || e.focus());
                    }, [T, h]);
                    let L = (0, l.useCallback)(() => {
                            var e;
                            (x(''), t(''), w(!1), null == _ || _(), null == (e = k.current) || e.focus());
                        }, [t, _]),
                        N = (0, l.useMemo)(() => {
                            let { className: e, ...t } = null != y ? y : {};
                            return (0, a.jsx)(o.t, { variant: 'search', className: (0, i.t)(d.searchIcon, { [d.searchIcon_disabled]: f }, e), size: 'xs', ...t });
                        }, [f, y]),
                        j = (0, l.useMemo)(
                            () =>
                                (0, a.jsx)(r.t, {
                                    radius: 'round',
                                    className: (0, i.t)(d.reset, { [d.reset_show]: C }),
                                    'aria-label': m,
                                    size: p,
                                    disabled: f,
                                    onClick: L,
                                    icon: (0, a.jsx)(o.t, { size: 'xxs', variant: 'close', color: 'gray' }),
                                    ...O,
                                }),
                            [C, m, p, f, L, O],
                        ),
                        { actionsClassName: M, className: P, containerClassName: D, inputClassName: z, ...B } = null != E ? E : {};
                    return (0, a.jsx)(n.t, {
                        ref: k,
                        type: 'search',
                        icon: N,
                        actions: b ? j : void 0,
                        onChange: R,
                        value: S,
                        size: p,
                        disabled: f,
                        placeholder: s,
                        ...B,
                        actionsClassName: M,
                        containerClassName: (0, i.t)(d.searchContainer, I, D),
                        inputClassName: (0, i.t)(d.searchInput, P, z),
                    });
                };
        },
        74021: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => a });
            var i = s(14567),
                n = s(243),
                o = s(4199),
                r = s(33396);
            let l = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: s }) {
                    ((this.maxLogLevel = t), (this.secureFields = s), (this.additionalData = e));
                }
                formatMessage(e, t, s = {}, n) {
                    let o,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, r.A)({ ...this.additionalData, ...s });
                    return (Object.keys(a).length && (o = this.obfuscateData(a)), n) ? `${l} ${i(o)}` : [l, o];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, n.A)(e, t) && (0, o.A)(e, t, l());
                    return e;
                }
            }
        },
        74304: (e, t, s) => {
            'use strict';
            s.d(t, { w: () => d });
            var i = s(53548),
                n = s(86722),
                o = s(32395),
                r = s(63930),
                l = s(68573),
                a = s(6244),
                c = s(98504);
            let d = () => {
                let e = (0, i.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    s = (0, i.useContext)(a.F) ?? c.Ve,
                    d = (0, i.useContext)(o.S),
                    u = (0, i.useContext)(n.p),
                    h = (0, i.useContext)(r.l),
                    p = (0, i.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: h?.scope ?? null, screen: t, tab: s } : null), [u, d, h, t, s]);
                return (0, i.useMemo)(() => (u && p ? { block: u, object: h, snapshot: p } : null), [u, h, p]);
            };
        },
        77451: (e, t, s) => {
            'use strict';
            s.d(t, { Jt: () => o, TF: () => l, hZ: () => r });
            var i = function () {
                return (i =
                    Object.assign ||
                    function (e) {
                        for (var t, s = 1, i = arguments.length; s < i; s++)
                            for (var n in (t = arguments[s])) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                        return e;
                    }).apply(this, arguments);
            };
            function n(e, t) {
                if (!t) return '';
                var s = '; ' + e;
                return !0 === t ? s : s + '=' + t;
            }
            function o(e) {
                return (function (e) {
                    for (var t = {}, s = e ? e.split('; ') : [], i = 0; i < s.length; i++) {
                        var n = s[i].split('='),
                            o = n.slice(1).join('=');
                        '"' === o[0] && (o = o.slice(1, -1));
                        try {
                            t[decodeURIComponent(n[0])] = o.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
                        } catch (e) {}
                    }
                    return t;
                })(document.cookie)[e];
            }
            function r(e, t, s) {
                var o;
                document.cookie =
                    ((o = i({ path: '/' }, s)),
                    encodeURIComponent(e)
                        .replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent)
                        .replace(/\(/g, '%28')
                        .replace(/\)/g, '%29') +
                        '=' +
                        encodeURIComponent(t).replace(/%(2[346BF]|3[AC-F]|40|5[BDE]|60|7[BCD])/g, decodeURIComponent) +
                        (function (e) {
                            if ('number' == typeof e.expires) {
                                var t = new Date();
                                (t.setMilliseconds(t.getMilliseconds() + 864e5 * e.expires), (e.expires = t));
                            }
                            return (
                                n('Expires', e.expires ? e.expires.toUTCString() : '') +
                                n('Domain', e.domain) +
                                n('Path', e.path) +
                                n('Secure', e.secure) +
                                n('SameSite', e.sameSite)
                            );
                        })(o));
            }
            function l(e, t) {
                r(e, '', i(i({}, t), { expires: -1 }));
            }
        },
        78126: (e, t, s) => {
            'use strict';
            s.d(t, { u: () => h });
            var i = s(53548),
                n = s(97342),
                o = s(58779),
                r = s(21450),
                l = s(98504),
                a = s(68573),
                c = s(64179),
                d = s(21646),
                u = s(61647);
            let h = (0, o.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, i.useContext)(r.I),
                    { hash: t } = (0, c.g)(),
                    { screen: s, tab: o } = (0, d.j)(),
                    h = (0, i.useContext)(a.k)?.session,
                    { current: p } = (0, i.useRef)(Symbol()),
                    m = !!s,
                    f = (i) => {
                        if (!e || !h || !s?.pageId || void 0 === t || !m) return !1;
                        let r = {
                            hash: t,
                            pageId: s.pageId,
                            pageStyle: s.pageStyle,
                            pagePlacement: s.pagePlacement,
                            mainObjectType: s.mainObjectType,
                            mainObjectId: s.mainObjectId,
                            skeletonId: s.skeletonId,
                            viewUuid: s.screenViewUuid,
                            ...(o ?? l.Ve),
                        };
                        return (i ? h.open(p, () => (0, n.Fn)(e, r)) : h.close(p, () => (0, n.PO)(e, r)), !0);
                    },
                    [g, v] = (0, i.useState)(() => ({ session: h, send: f, opened: !1 })),
                    b = g;
                (g.session !== h && v((b = { session: h, send: f, opened: !1 })),
                    (0, i.useInsertionEffect)(() => {
                        m && void 0 !== t && (b.send = f);
                    }, [b, t, m, f]));
                let _ = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, i.useEffect)(
                    () => (
                        _(b, !0),
                        () => {
                            (b.opened && _(b, !1), b.session?.release(p));
                        }
                    ),
                    [p, b, _],
                ),
                    (0, i.useEffect)(() => {
                        _(b, !0);
                    }, [b, t, m, _]));
            });
        },
        78299: (e, t, s) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: s = n.PageStyles.Fullscreen,
                        pagePlacement: o = n.PagePlacements.Fullscreen,
                        skeletonId: r = '',
                        mainObjectType: l = n.DomainObjectType.NonApplicable,
                        mainObjectId: a = '',
                        tabId: c = '',
                        tabPos: d = 0,
                        isTabSelectedByDefault: u = !1,
                        entityPosX: h = 1,
                        entityPosY: p = 1,
                        objectsCount: m = 0,
                        displayReasonId: f = '',
                        filterKey: g = '',
                        filterValue: v = '',
                        filterPos: b = 0,
                        loadedViewUuid: _ = '',
                    } = t,
                    I = (0, i.makeMetaParams)(3),
                    E = {
                        ...t,
                        pageStyle: s,
                        pagePlacement: o,
                        skeletonId: r,
                        mainObjectType: l,
                        mainObjectId: a,
                        tabId: c,
                        tabPos: d,
                        isTabSelectedByDefault: u,
                        entityPosX: h,
                        entityPosY: p,
                        objectsCount: m,
                        displayReasonId: f,
                        filterKey: g,
                        filterValue: v,
                        filterPos: b,
                        loadedViewUuid: _,
                        _meta: I,
                    };
                e.trackEvent('LandingBlock.Loaded', E);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: s = n.PageStyles.Fullscreen,
                            pagePlacement: o = n.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: m = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: b = '',
                            filterValue: _ = '',
                            filterPos: I = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: s,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: m,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: b,
                            filterValue: _,
                            filterPos: I,
                            loadedViewUuid: E,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Showed', O);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: s = n.PageStyles.Fullscreen,
                            pagePlacement: o = n.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: m = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: b = '',
                            filterValue: _ = '',
                            filterPos: I = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: s,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: m,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: b,
                            filterValue: _,
                            filterPos: I,
                            loadedViewUuid: E,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Hidden', O);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: s = 0,
                            objectPosY: o = 0,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: h = 1,
                            entityPosY: p = 1,
                            objectsCount: m = 0,
                            displayReasonId: f = '',
                            filterKey: g = '',
                            filterValue: v = '',
                            filterPos: b = 0,
                            deepLink: _ = '',
                        } = t,
                        I = (0, i.makeMetaParams)(1),
                        E = {
                            ...t,
                            objectPosX: s,
                            objectPosY: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: h,
                            entityPosY: p,
                            objectsCount: m,
                            displayReasonId: f,
                            filterKey: g,
                            filterValue: v,
                            filterPos: b,
                            deepLink: _,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.Navigated', E);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: s = n.PageStyles.Fullscreen,
                            pagePlacement: o = n.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: m = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: b = '',
                            filterValue: _ = '',
                            filterPos: I = 0,
                            loadedViewUuid: E = '',
                            deepLink: y = '',
                        } = t,
                        O = (0, i.makeMetaParams)(3),
                        S = {
                            ...t,
                            pageStyle: s,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: m,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: b,
                            filterValue: _,
                            filterPos: I,
                            loadedViewUuid: E,
                            deepLink: y,
                            _meta: O,
                        };
                    e.trackEvent('LandingBlock.Navigated', S);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: s = 0,
                            objectPosY: o = 0,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            tabId: c = '',
                            tabPos: d = 0,
                            isTabSelectedByDefault: u = !1,
                            entityPosX: h = 1,
                            entityPosY: p = 1,
                            objectsCount: m = 0,
                            displayReasonId: f = '',
                            filterKey: g = '',
                            filterValue: v = '',
                            filterPos: b = 0,
                        } = t,
                        _ = (0, i.makeMetaParams)(1),
                        I = {
                            ...t,
                            objectPosX: s,
                            objectPosY: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            tabId: c,
                            tabPos: d,
                            isTabSelectedByDefault: u,
                            entityPosX: h,
                            entityPosY: p,
                            objectsCount: m,
                            displayReasonId: f,
                            filterKey: g,
                            filterValue: v,
                            filterPos: b,
                            _meta: _,
                        };
                    e.trackEvent('LandingBlock.Started', I);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: s = n.PageStyles.Fullscreen,
                            pagePlacement: o = n.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: l = n.DomainObjectType.NonApplicable,
                            mainObjectId: a = '',
                            objectPosX: c = 0,
                            objectPosY: d = 0,
                            tabId: u = '',
                            tabPos: h = 0,
                            isTabSelectedByDefault: p = !1,
                            entityPosX: m = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: v = '',
                            filterKey: b = '',
                            filterValue: _ = '',
                            filterPos: I = 0,
                            loadedViewUuid: E = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        O = {
                            ...t,
                            pageStyle: s,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: l,
                            mainObjectId: a,
                            objectPosX: c,
                            objectPosY: d,
                            tabId: u,
                            tabPos: h,
                            isTabSelectedByDefault: p,
                            entityPosX: m,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: v,
                            filterKey: b,
                            filterValue: _,
                            filterPos: I,
                            loadedViewUuid: E,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', O);
                }));
            let i = s(69194),
                n = s(80822);
        },
        80629: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { S: () => i }),
                (function (e) {
                    ((e.TRACK = 'track'),
                        (e.MUSIC = 'music'),
                        (e.SOUNDSCAPE = 'soundscape'),
                        (e.NOISE = 'noise'),
                        (e.PODCAST = 'podcast-episode'),
                        (e.PRACTICE = 'practice'),
                        (e.COMMENT = 'comment'),
                        (e.ARTICLE = 'article'),
                        (e.ASMR = 'asmr'),
                        (e.RADIO = 'radio'),
                        (e.SHOW = 'show'),
                        (e.LECTURE = 'lecture'),
                        (e.FAIRY_TALE = 'fairy-tale'),
                        (e.AUDIOBOOK = 'audiobook'),
                        (e.POETRY = 'poetry'));
                })(i || (i = {})));
        },
        81038: (e, t, s) => {
            'use strict';
            s.d(t, { y: () => r });
            var i = s(12540),
                n = s(88800),
                o = {
                    root: '_root_ltfos_1',
                    rotate: '_rotate_ltfos_1',
                    root_size_xxxs: '_root_size_xxxs_ltfos_6',
                    root_size_xxs: '_root_size_xxs_ltfos_9',
                    root_size_xs: '_root_size_xs_ltfos_12',
                    root_size_s: '_root_size_s_ltfos_15',
                    root_size_m: '_root_size_m_ltfos_18',
                    root_size_l: '_root_size_l_ltfos_21',
                    root_size_xl: '_root_size_xl_ltfos_24',
                    root_size_xxl: '_root_size_xxl_ltfos_27',
                    gradient: '_gradient_ltfos_39',
                },
                r = (e) => {
                    let { className: t, thicknessSizeRatio: s = 0.1, paddingSizeRatio: r = 0.08, size: l, ...a } = e,
                        c = 100 * s,
                        d = 50 - c / 2 - 100 * r,
                        u = ((3 * Math.PI) / 2) * d;
                    return (0, n.jsxs)('svg', {
                        viewBox: '0 0 '.concat(100, ' ').concat(100),
                        className: (0, i.t)(o.root, o['root_size_'.concat(l)], t),
                        'aria-hidden': !0,
                        ...a,
                        children: [
                            (0, n.jsx)('defs', {
                                children: (0, n.jsx)('mask', {
                                    id: 'mask',
                                    maskContentUnits: 'userSpaceOnUse',
                                    children: (0, n.jsx)('circle', {
                                        cx: 50,
                                        cy: 50,
                                        r: d,
                                        stroke: 'white',
                                        strokeLinecap: 'round',
                                        strokeWidth: c,
                                        strokeDasharray: u,
                                        fill: 'none',
                                    }),
                                }),
                            }),
                            (0, n.jsx)('foreignObject', {
                                x: '0',
                                y: '0',
                                width: 100,
                                height: 100,
                                mask: 'url(#mask)',
                                children: (0, n.jsx)('div', { className: o.gradient }),
                            }),
                        ],
                    });
                };
        },
        84807: (e, t, s) => {
            'use strict';
            s.d(t, { D: () => a });
            var i = s(53548),
                n = s(58779),
                o = s(51360),
                r = s(74304),
                l = s(61647);
            let a = (0, n.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: s = 1e3, enabled: n = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    d = (0, o.N)(),
                    u = (0, r.w)(),
                    h = u?.object,
                    p = u?.block.claimLoadedSession,
                    m = !!u,
                    f = (0, l.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? d.createBlockReporter(u.snapshot) : null)),
                    g = (0, i.useRef)(t),
                    v = (0, i.useRef)(a),
                    [b, _] = (0, i.useState)(null),
                    I = (0, l.c)((e) => _(e));
                ((g.current = t), (v.current = a));
                let E = !!t;
                return (
                    (0, i.useEffect)(() => {
                        if (!n || !b || !h || 'string' != typeof h.scope.objectId || !p || !m || (!E && !b.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            i = null,
                            o = null,
                            r = () => {
                                o && (clearTimeout(o), (o = null));
                                let e = t?.hide();
                                (h.activeViewSession === t && (h.activeViewSession = null), (t = null), e && (i?.hidden({ viewUuid: e }), v.current?.(!1)), (i = null));
                            },
                            l = (
                                g.current ??
                                ((e, t, s) => {
                                    let i = s.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!i) throw Error('IntersectionObserver is not available');
                                    return new i(e, t);
                                })
                            )(
                                (n) => {
                                    e ||
                                        n.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void r();
                                            o ||
                                                t?.isVisible ||
                                                (o = setTimeout(() => {
                                                    o = null;
                                                    let e = f(h, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? h.viewSession), (h.activeViewSession = t));
                                                    let s = t.show();
                                                    s && ((i = e), e.showed({ viewUuid: s }), v.current?.(!0));
                                                }, s));
                                        });
                                },
                                { threshold: c },
                                b,
                            );
                        return (
                            l.observe(b),
                            () => {
                                ((e = !0), r(), l.unobserve(b), l.disconnect());
                            }
                        );
                    }, [b, p, h, s, n, E, c, m, f]),
                    I
                );
            });
        },
        88333: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { _: () => i }),
                (function (e) {
                    ((e.UP = 'up'), (e.DOWN = 'down'), (e.SAME = 'same'), (e.NEW = 'new'));
                })(i || (i = {})));
        },
        88542: (e, t, s) => {
            'use strict';
            s.d(t, { d: () => n });
            var i = s(53548),
                n = () => {
                    let [e, t] = (0, i.useState)(null);
                    return [
                        e,
                        (0, i.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
        88623: (e, t, s) => {
            'use strict';
            s.d(t, { t: () => c });
            var i = s(12540),
                n = s(70767),
                o = s(53548),
                r = s(88800),
                l = {
                    root: '_root_ab87p_2',
                    root_disabled: '_root_disabled_ab87p_18',
                    root_size_xxxs: '_root_size_xxxs_ab87p_29',
                    root_size_xxs: '_root_size_xxs_ab87p_32',
                    input: '_input_ab87p_35',
                    root_variant_secondary: '_root_variant_secondary_ab87p_57',
                    textShadowing: '_textShadowing_ab87p_60',
                    actions: '_actions_ab87p_69',
                },
                a = ({
                    containerClassName: e,
                    inputClassName: t,
                    actionsClassName: s,
                    icon: a = null,
                    actions: c = null,
                    disabled: d,
                    forwardRef: u,
                    value: h,
                    size: p = 'xxxs',
                    variant: m = 'primary',
                    ...f
                }) => {
                    let g = (0, n.y)(u, null),
                        v = (0, o.useCallback)(() => {
                            g.current?.focus();
                        }, [g]);
                    return (0, r.jsxs)('div', {
                        className: (0, i.t)(l.root, { [l.root_disabled]: d, [l[`root_size_${p}`]]: p, [l[`root_variant_${m}`]]: m }, e),
                        onClick: v,
                        children: [
                            a,
                            (0, r.jsx)('input', { className: (0, i.t)(l.input, t, { [l.textShadowing]: f.readOnly }), ref: g, value: h, disabled: d, ...f }),
                            (0, r.jsx)('div', { className: (0, i.t)(l.actions, s), children: c }),
                        ],
                    });
                },
                c = (0, o.forwardRef)((e, t) => (0, r.jsx)(a, { forwardRef: t, ...e }));
        },
        91927: (e, t, s) => {
            'use strict';
            var i;
            (s.d(t, { L: () => i }),
                (function (e) {
                    ((e.PUBLIC = 'public'), (e.PRIVATE = 'private'));
                })(i || (i = {})));
        },
        94394: (e, t, s) => {
            'use strict';
            s.d(t, { B: () => c });
            var i = s(88800),
                n = s(53548),
                o = s(58779),
                r = s(86722),
                l = s(63930),
                a = s(51360);
            let c = (0, o.B)(
                { kind: 'provider', requiredProps: ['objectType', 'objectId', 'objectPosX', 'objectPosY'], pendingProps: ['objectId'], scope: 'object' },
                ({ children: e, objectId: t, objectPosX: s, objectPosY: o, objectType: c }) => {
                    let d = (0, a.N)(),
                        u = (0, n.useContext)(r.p)?.loadedSession,
                        h = [c, t, s, o].join(':'),
                        [p, m] = (0, n.useState)(() => ({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() }));
                    (p.client !== d || p.identity !== h || p.blockSession !== u) &&
                        m({ client: d, identity: h, blockSession: u, viewSession: d.createBlockViewSession() });
                    let f = (0, n.useMemo)(
                        () => ({ activeViewSession: null, scope: { objectId: t, objectPosX: s, objectPosY: o, objectType: c }, viewSession: p.viewSession }),
                        [t, s, o, c, p.viewSession],
                    );
                    return (0, i.jsx)(l.l, { value: f, children: e });
                },
            );
        },
        98708: (e, t, s) => {
            'use strict';
            s.d(t, { s: () => o });
            var i = s(53548),
                n = s(21450);
            let o = () => {
                let e = (0, i.useContext)(n.I);
                return (0, i.useMemo)(() => (e ? { evgenInstance: e } : null), [e]);
            };
        },
    },
]);

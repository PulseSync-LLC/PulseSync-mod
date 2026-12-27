(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7762],
    {
        662: (e, t, n) => {
            'use strict';
            n.d(t, { BL: () => u, Gv: () => d, L5: () => c });
            var o = n(53548),
                r = typeof window > 'u',
                s = !r,
                { innerWidth: i = 0, innerHeight: l = 0 } = r ? {} : window,
                a = { threshold: 0, preflightCheck: !0 };
            function c(e, t = 'data-intersection-property-id') {
                return e?.getAttribute?.(t) ?? e.attributes[0];
            }
            function d(e, t) {
                let n = new IntersectionObserver((t) => {
                    t.forEach((t) => {
                        e(t, n);
                    });
                }, t);
                return n;
            }
            function u(e, t, n) {
                let [{ freezeOnceVisible: u, preflightCheck: _, ...p }, h = !1] = 'boolean' == typeof t || void 0 === t ? [a, t] : [{ ...a, ...t }, n],
                    [f, m] = (0, o.useState)({}),
                    g = (0, o.useRef)(new Set()),
                    b = (0, o.useMemo)(
                        () =>
                            h || r
                                ? null
                                : d((e) => {
                                      let t = c(e.target);
                                      if (t && b) {
                                          if (g.current.has(t)) return;
                                          (m((n) => ({ ...n, [t]: { isIntersecting: e.isIntersecting } })),
                                              u && e.isIntersecting && (g.current.add(t), b.unobserve(e.target)));
                                      }
                                  }, p),
                        [h],
                    );
                return (
                    s &&
                        (0, o.useLayoutEffect)(
                            () => (
                                b &&
                                    !h &&
                                    e.forEach((e) => {
                                        if (e.current) {
                                            let t = !1;
                                            if (
                                                _ &&
                                                (t = (function (e) {
                                                    let { top: t, right: n, bottom: o, left: r } = e.getBoundingClientRect();
                                                    return ((t >= 0 && t <= l) || (o >= 0 && o <= l)) && ((r >= 0 && r <= i) || (n >= 0 && n <= i));
                                                })(e.current))
                                            ) {
                                                let t = c(e.current);
                                                m((e) => ({ ...e, [t]: { isIntersecting: !0 } }));
                                            }
                                            t || b.observe(e.current);
                                        }
                                    }),
                                () => {
                                    b && b.disconnect();
                                }
                            ),
                            [h, b, e.length],
                        ),
                    f
                );
            }
        },
        1952: (e, t, n) => {
            'use strict';
            n.d(t, { W: () => i });
            var o = n(12540),
                r = n(88800),
                s = {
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
            function i(e) {
                let { isActive: t, className: n, radius: i = 'm', width: l, height: a, children: c, ...d } = e,
                    u = {};
                return (
                    void 0 !== l && (u.width = 'string' == typeof l ? l : ''.concat(l, 'px')),
                    void 0 !== a && (u.height = 'string' == typeof a ? a : ''.concat(a, 'px')),
                    (0, r.jsx)('div', {
                        className: (0, o.t)(s.root, s['root_radius_'.concat(i)], { [s.root_active]: t }, n),
                        'aria-live': t ? 'polite' : 'off',
                        'aria-busy': t,
                        ...d,
                        style: u,
                        children: c,
                    })
                );
            }
        },
        2111: (e, t, n) => {
            'use strict';
            var o, r;
            (n.d(t, { n: () => r, o: () => o }),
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
                })(o || (o = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(r || (r = {})));
        },
        6801: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { M: () => o }),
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
                        (e.EXCLAMATION_ICON = 'exclamationIcon'),
                        (e.SUBSTITUTED_ICON = 'substitutedIcon'));
                    // for PulseSync: END substituted-track enum extension
                })(o || (o = {})));
        },
        7600: (e, t, n) => {
            'use strict';
            n.d(t, { S: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Navigated', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)((e) => {
                    t?.object &&
                        n &&
                        n.navigated({ ...e, from: e.from ?? t.snapshot.screen.pageId, viewUuid: (t.object.activeViewSession ?? t.object.viewSession).start() });
                });
            });
        },
        14567: (e, t) => {
            (e.exports = function (e, t, o, r) {
                return JSON.stringify(e, n(t, r), o);
            }).getSerialize = n;
            function n(e, t) {
                var n = [],
                    o = [];
                return (
                    null == t &&
                        (t = function (e, t) {
                            return n[0] === t ? '[Circular ~]' : '[Circular ~.' + o.slice(0, n.indexOf(t)).join('.') + ']';
                        }),
                    function (r, s) {
                        if (n.length > 0) {
                            var i = n.indexOf(this);
                            (~i ? n.splice(i + 1) : n.push(this), ~i ? o.splice(i, 1 / 0, r) : o.push(r), ~n.indexOf(s) && (s = t.call(this, r, s)));
                        } else n.push(s);
                        return null == e ? s : e.call(this, r, s);
                    }
                );
            }
        },
        17533: (e, t, n) => {
            'use strict';
            n.d(t, { I: () => u });
            var o = n(53548),
                r = n(97342),
                s = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(64179),
                c = n(21646),
                d = n(61647);
            let u = (0, s.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, o.useContext)(i.I),
                    { hash: t } = (0, a.g)(),
                    { screen: n, tab: s } = (0, c.j)();
                return (0, d.c)((o) => {
                    e &&
                        n &&
                        void 0 !== t &&
                        (0, r.rw)(e, {
                            ...o,
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            skeletonId: n.skeletonId,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            ...(s ?? l.Ve),
                        });
                });
            });
        },
        23877: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { Q: () => r, c: () => o }),
                (function (e) {
                    ((e[(e.ERROR = 10)] = 'ERROR'),
                        (e[(e.WARNING = 20)] = 'WARNING'),
                        (e[(e.INFO = 30)] = 'INFO'),
                        (e[(e.DEBUG = 40)] = 'DEBUG'),
                        (e[(e.TRACE = 50)] = 'TRACE'));
                })(o || (o = {})));
            let r = { [o.ERROR]: 'error', [o.WARNING]: 'warn', [o.INFO]: 'info', [o.DEBUG]: 'debug', [o.TRACE]: 'trace' };
        },
        24792: (e, t, n) => {
            'use strict';
            n.d(t, { Z: () => p, m: () => f });
            var o = n(12540),
                r = n(24767),
                s = n(53548),
                i = n(98742),
                l = n(88800),
                a = n(87819),
                c = n(85364),
                d = n(12485),
                u = { root: '_root_1tv58_2', text: '_text_1tv58_14' },
                _ = (e) => {
                    let { className: t, children: n, arrow: i, rootNode: c, forwardRef: d, text: _, ...p } = e;
                    return (0, l.jsx)(a.XF, {
                        root: c,
                        children: (0, l.jsxs)('div', {
                            className: (0, o.t)(u.root, t),
                            ref: d,
                            ...p,
                            children: [
                                (0, s.isValidElement)(i) && i,
                                (0, l.jsx)(r.t, { variant: 'div', type: 'text', size: 's', weight: 'medium', className: u.text, children: null != n ? n : _ }),
                            ],
                        }),
                    });
                },
                p = (0, s.forwardRef)((e, t) => (0, l.jsx)(_, { forwardRef: t, ...e })),
                h = { delay: { open: 200, close: 0 } },
                f = (e) => {
                    let { enableAriaDescribedby: t = !1, text: n, children: o, referenceRef: r, ...u } = e,
                        [_, f] = Array.isArray(o) ? o : [o],
                        m = (function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: n = 'top',
                                    open: o,
                                    onOpenChange: r,
                                    isHoverEnabled: i = !0,
                                    isFocusEnabled: u = !0,
                                    offsetOptions: _,
                                    flipOptions: p = {},
                                    shiftOptions: f = {},
                                    hoverSettings: m = h,
                                    enabled: g = !0,
                                    arrowProps: b,
                                } = e,
                                [v, j] = (0, s.useState)(t),
                                I = (0, s.useRef)(null),
                                x = null != o ? o : v,
                                C = null != r ? r : j,
                                y = (0, a.we)({
                                    placement: n,
                                    open: x,
                                    onOpenChange: C,
                                    whileElementsMounted: c.ll,
                                    middleware: [(0, d.cY)(_), (0, d.UU)({ crossAxis: n.includes('-'), ...p }), (0, d.BN)(f), (0, d.UE)({ element: I }), (0, d.jD)()],
                                }),
                                O = y.context,
                                w = (0, a.Mk)(O, { move: !1, enabled: i && g, ...m }),
                                E = (0, a.iQ)(O, { enabled: u && g }),
                                R = (0, a.s9)(O),
                                N = (0, a.It)(O, { role: 'tooltip' }),
                                S = (0, a.bv)([w, E, R, N]),
                                k = (0, s.useMemo)(() => {
                                    if (b) return (0, l.jsx)(a.ie, { ref: I, context: y.context, ...b });
                                }, [b, y.context]);
                            return (0, s.useMemo)(() => {
                                var e;
                                return { open: x, setOpen: C, arrow: k, referenceHidden: null == (e = y.middlewareData.hide) ? void 0 : e.referenceHidden, ...S, ...y };
                            }, [x, C, k, S, y]);
                        })(u),
                        g = (0, s.useId)(),
                        b = (0, s.useId)(),
                        v = (0, s.useId)(),
                        j = (0, a.SV)([m.refs.setReference, r]);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [
                            (0, s.cloneElement)(_, { ref: j, ...(t ? { 'aria-describedby': g } : {}), ...m.getReferenceProps(), ...(0, i.OZ)(u), key: b }),
                            m.context.open
                                ? (0, s.cloneElement)(null != f ? f : (0, l.jsx)(p, {}), {
                                      ref: m.refs.setFloating,
                                      style: { ...m.floatingStyles, visibility: m.referenceHidden ? 'hidden' : 'visible' },
                                      text: n,
                                      arrow: m.arrow,
                                      ...(t ? { id: g } : {}),
                                      ...m.getFloatingProps(),
                                      key: v,
                                  })
                                : null,
                        ],
                    });
                };
        },
        37322: (e, t, n) => {
            'use strict';
            n.d(t, { t: () => l });
            var o = n(12540),
                r = n(24767),
                s = n(88800),
                i = { root: '_root_bjogd_1' },
                l = ({ children: e, className: t, size: n = 's', ...l }) =>
                    (0, s.jsx)(r.t, { variant: 'div', type: 'text', size: n, lineClamp: 1, className: (0, o.t)(i.root, t), ...l, children: e });
        },
        37848: (e, t, n) => {
            'use strict';
            n.d(t, { a: () => p });
            var o = n(88800),
                r = n(53548),
                s = n(68573),
                i = n(58779),
                l = n(51360),
                a = n(80822),
                c = n(97342),
                d = n(64179);
            let u = new WeakMap();
            class _ {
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
                    let n =
                        u.get(t) ??
                        (() => {
                            let e = [],
                                t = !1,
                                n = () => {
                                    for (; e.length > 0;) e.shift()?.();
                                },
                                o = () => {
                                    t ||
                                        ((t = !0),
                                        queueMicrotask(() => {
                                            try {
                                                n();
                                            } finally {
                                                ((t = !1), e.length > 0 && o());
                                            }
                                        }));
                                };
                            return {
                                open: (e) => {
                                    (n(), e());
                                },
                                defer: (t) => {
                                    (e.push(t), o());
                                },
                            };
                        })();
                    (u.set(t, n), (this.queue = n));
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
            let p = (0, i.B)(
                { kind: 'provider', requiredProps: ['pageId'], pendingProps: ['mainObjectType', 'mainObjectId'], scope: 'screen' },
                ({ children: e, shouldTrackIncomingDeeplink: t, ...n }) => {
                    let i = (0, l.N)(),
                        u = ((e) =>
                            (!Object.hasOwn(e, 'mainObjectType') || void 0 !== e.mainObjectType) &&
                            ('string' == typeof e.mainObjectId ||
                                (!Object.hasOwn(e, 'mainObjectId') && (!Object.hasOwn(e, 'mainObjectType') || e.mainObjectType === a.DomainObjectType.NonApplicable))))(
                            n,
                        ),
                        [p, h] = (0, r.useState)(() => {
                            let e = new _(i.createScreenSession().screenViewUuid, i);
                            return { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, e) : null, session: e };
                        });
                    if (
                        ((({ client: e, enabled: t, isScreenReady: n, to: o }) => {
                            let { hash: s } = (0, d.g)(),
                                i = (0, r.useRef)(void 0);
                            (0, r.useEffect)(() => {
                                if (!t || 'undefined' == typeof window) return;
                                if (void 0 === i.current) {
                                    let { href: e, search: t } = window.location;
                                    i.current = Array.from(new URLSearchParams(t)).some(([e, t]) => ('ref_id' === e || e.startsWith('utm_')) && '' !== t.trim())
                                        ? e
                                        : null;
                                }
                                let r = i.current;
                                r &&
                                    n &&
                                    s &&
                                    ((i.current = null),
                                    (0, c.ID)(e, {
                                        pageId: a.AppScreen.Link,
                                        from: a.AppScreen.Link,
                                        to: o,
                                        hash: s,
                                        deepLink: r,
                                        entityType: a.EntityTypes.Deeplink,
                                        entityId: a.EntityTypes.Deeplink,
                                    }));
                            }, [e, t, s, n, o]);
                        })({ client: i, enabled: t, isScreenReady: u, to: n.pageId }),
                        p.client !== i || p.input.pageId !== n.pageId || p.input.skeletonId !== n.skeletonId)
                    ) {
                        let t = new _(i.createScreenSession().screenViewUuid, i),
                            r = { client: i, input: n, isReady: u, scope: u ? i.createScreenScope(n, t) : null, session: t };
                        return (h(r), (0, o.jsx)(s.k, { value: r, children: e }));
                    }
                    if (
                        p.isReady !== u ||
                        p.input.mainObjectType !== n.mainObjectType ||
                        p.input.mainObjectId !== n.mainObjectId ||
                        p.input.displayReasonId !== n.displayReasonId ||
                        p.input.pageIdForFrom !== n.pageIdForFrom ||
                        p.input.pagePlacement !== n.pagePlacement ||
                        p.input.pageStyle !== n.pageStyle
                    ) {
                        let t = { ...p, input: n, isReady: u, scope: u ? i.createScreenScope(n, p.session) : null };
                        return (h(t), (0, o.jsx)(s.k, { value: t, children: e }));
                    }
                    return (0, o.jsx)(s.k, { value: p, children: e });
                },
            );
        },
        44084: (e, t, n) => {
            'use strict';
            n.d(t, { r: () => s });
            var o = n(23877),
                r = n(74021);
            class s extends r.q {
                disableLogToConsole;
                constructor(e) {
                    (super(e), (this.disableLogToConsole = e.disableLogToConsole));
                }
                info(e, t) {
                    this.maxLogLevel >= o.c.INFO && this.logToConsole(o.c.INFO, e, t);
                }
                debug(e, t) {
                    this.maxLogLevel >= o.c.DEBUG && this.logToConsole(o.c.DEBUG, e, t);
                }
                trace(e, t) {
                    this.maxLogLevel >= o.c.TRACE && this.logToConsole(o.c.TRACE, e, t);
                }
                warn(e, t) {
                    (this.maxLogLevel >= o.c.WARNING && this.logToConsole(o.c.WARNING, e, t), this.sendToErrorBooster(o.c.WARNING, e, t));
                }
                error(e, t) {
                    (this.maxLogLevel >= o.c.ERROR && this.logToConsole(o.c.ERROR, e, t), this.sendToErrorBooster(o.c.ERROR, e, t));
                }
                log(e, t) {
                    this.logToConsole(o.c.INFO, e, t);
                }
                logToConsole(e, t, n) {
                    if (this.disableLogToConsole) return;
                    let r = o.Q[e];
                    console[r](...this.formatMessage(e, t, n));
                }
                sendToErrorBooster(e, t, n) {
                    window.Ya.Rum.logError({ message: t, level: e, additional: { data: n ? this.obfuscateData({ ...this.additionalData, ...n }) : {} } });
                }
            }
        },
        52104: (e, t, n) => {
            'use strict';
            n.d(t, { g: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Started', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, () => {
                let e = (0, s.N)(),
                    t = (0, i.w)(),
                    n = (0, o.useMemo)(() => (t ? e.createBlockReporter(t.snapshot) : null), [e, t]);
                return (0, l.c)(() => {
                    n?.started();
                });
            });
        },
        53470: (e, t, n) => {
            'use strict';
            var o;
            (n.d(t, { $: () => o }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(o || (o = {})));
        },
        71142: (e, t, n) => {
            'use strict';
            n.d(t, { M: () => _, h: () => p });
            var o = n(12540),
                r = n(24767),
                s = n(12737),
                i = n(37322),
                l = n(53548),
                a = n(88800),
                c = {
                    root: '_root_1pv49_5',
                    top: '_top_1pv49_17',
                    bottom: '_bottom_1pv49_18',
                    bottom_left: '_bottom_left_1pv49_50',
                    bottom_right: '_bottom_right_1pv49_50',
                    label: '_label_1pv49_63',
                    controls: '_controls_1pv49_70',
                    controls_radius_default: '_controls_radius_default_1pv49_88',
                    controls_radius_round: '_controls_radius_round_1pv49_91',
                    controls_visible: '_controls_visible_1pv49_94',
                },
                d = {
                    root: '_root_yr9j2_5',
                    titleContainer: '_titleContainer_yr9j2_11',
                    wrapper: '_wrapper_yr9j2_16',
                    content: '_content_yr9j2_22',
                    content_left: '_content_left_yr9j2_30',
                    description: '_description_yr9j2_34',
                    content_center: '_content_center_yr9j2_37',
                    content_right: '_content_right_yr9j2_44',
                    title: '_title_yr9j2_11',
                    content_linesCount_1: '_content_linesCount_1_yr9j2_57',
                    content_linesCount_2: '_content_linesCount_2_yr9j2_60',
                    content_linesCount_3: '_content_linesCount_3_yr9j2_63',
                    content_linesCount_4: '_content_linesCount_4_yr9j2_66',
                },
                u = (e) => {
                    let {
                        forwardRef: t,
                        view: n,
                        className: i,
                        textPosition: l = 'left',
                        contentLinesCount: c = 2,
                        title: u,
                        description: _,
                        explicitMarkComponent: p,
                        chart: h,
                        children: f,
                        srTitle: m,
                        wrapperClassName: g,
                        ...b
                    } = e;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(d.root, i),
                        ref: t,
                        ...b,
                        children: [
                            (0, a.jsx)(s.t, { children: null != m ? m : u }),
                            (0, a.jsx)('div', { className: d.viewContainer, children: n }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(d.wrapper, g),
                                children: [
                                    h,
                                    (0, a.jsxs)('div', {
                                        className: (0, o.t)(d.content, d['content_'.concat(l)], d['content_linesCount_'.concat(c)]),
                                        children: [
                                            u &&
                                                (0, a.jsxs)('div', {
                                                    className: d.titleContainer,
                                                    children: [
                                                        (0, a.jsx)(r.t, {
                                                            className: d.title,
                                                            variant: 'div',
                                                            type: 'entity',
                                                            size: 's',
                                                            weight: 'medium',
                                                            lineClamp: 2,
                                                            children: u,
                                                        }),
                                                        p,
                                                    ],
                                                }),
                                            _,
                                            f,
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                },
                _ = (0, l.forwardRef)((e, t) => (0, a.jsx)(u, { forwardRef: t, ...e })),
                p = (e) => {
                    let {
                            className: t,
                            playControl: n,
                            likeControl: r,
                            menuControl: s,
                            pinControl: l,
                            trailerControl: d,
                            isVisible: u,
                            radius: _ = 'default',
                            bottomContainerClassName: p,
                            labelText: h,
                        } = e,
                        f = d || n,
                        m = s || r;
                    return (0, a.jsxs)('div', {
                        className: (0, o.t)(c.root, c.controls, { [c.controls_visible]: u }, c['controls_radius_'.concat(_)], t),
                        children: [
                            (0, a.jsx)('div', { className: c.top, children: l }),
                            (0, a.jsxs)('div', {
                                className: (0, o.t)(c.bottom, p),
                                children: [
                                    f && (0, a.jsxs)('div', { className: c.bottom_left, children: [d, n] }),
                                    m && (0, a.jsxs)('div', { className: c.bottom_right, children: [s, r] }),
                                ],
                            }),
                            !!h && (0, a.jsx)(i.t, { className: c.label, children: h }),
                        ],
                    });
                };
        },
        74021: (e, t, n) => {
            'use strict';
            n.d(t, { q: () => a });
            var o = n(14567),
                r = n(243),
                s = n(4199),
                i = n(33396);
            let l = () => 'SECRET';
            class a {
                maxLogLevel;
                secureFields;
                additionalData;
                constructor({ additionalData: e, maxLogLevel: t, secureFields: n }) {
                    ((this.maxLogLevel = t), (this.secureFields = n), (this.additionalData = e));
                }
                formatMessage(e, t, n = {}, r) {
                    let s,
                        l = String(t instanceof Error && t.stack ? t.stack : t),
                        a = (0, i.A)({ ...this.additionalData, ...n });
                    return (Object.keys(a).length && (s = this.obfuscateData(a)), r) ? `${l} ${o(s)}` : [l, s];
                }
                obfuscateData(e) {
                    if (this.secureFields?.length) for (let t of this.secureFields) void 0 !== (0, r.A)(e, t) && (0, s.A)(e, t, l());
                    return e;
                }
            }
        },
        74304: (e, t, n) => {
            'use strict';
            n.d(t, { w: () => d });
            var o = n(53548),
                r = n(86722),
                s = n(32395),
                i = n(63930),
                l = n(68573),
                a = n(6244),
                c = n(98504);
            let d = () => {
                let e = (0, o.useContext)(l.k),
                    t = e?.isReady ? e.scope : null,
                    n = (0, o.useContext)(a.F) ?? c.Ve,
                    d = (0, o.useContext)(s.S),
                    u = (0, o.useContext)(r.p),
                    _ = (0, o.useContext)(i.l),
                    p = (0, o.useMemo)(() => (t && u ? { block: u.scope, filter: d, object: _?.scope ?? null, screen: t, tab: n } : null), [u, d, _, t, n]);
                return (0, o.useMemo)(() => (u && p ? { block: u, object: _, snapshot: p } : null), [u, _, p]);
            };
        },
        78126: (e, t, n) => {
            'use strict';
            n.d(t, { u: () => _ });
            var o = n(53548),
                r = n(97342),
                s = n(58779),
                i = n(21450),
                l = n(98504),
                a = n(68573),
                c = n(64179),
                d = n(21646),
                u = n(61647);
            let _ = (0, s.n)({ event: 'Screen.Opened/Closed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, o.useContext)(i.I),
                    { hash: t } = (0, c.g)(),
                    { screen: n, tab: s } = (0, d.j)(),
                    _ = (0, o.useContext)(a.k)?.session,
                    { current: p } = (0, o.useRef)(Symbol()),
                    h = !!n,
                    f = (o) => {
                        if (!e || !_ || !n?.pageId || void 0 === t || !h) return !1;
                        let i = {
                            hash: t,
                            pageId: n.pageId,
                            pageStyle: n.pageStyle,
                            pagePlacement: n.pagePlacement,
                            mainObjectType: n.mainObjectType,
                            mainObjectId: n.mainObjectId,
                            skeletonId: n.skeletonId,
                            viewUuid: n.screenViewUuid,
                            ...(s ?? l.Ve),
                        };
                        return (o ? _.open(p, () => (0, r.Fn)(e, i)) : _.close(p, () => (0, r.PO)(e, i)), !0);
                    },
                    [m, g] = (0, o.useState)(() => ({ session: _, send: f, opened: !1 })),
                    b = m;
                (m.session !== _ && g((b = { session: _, send: f, opened: !1 })),
                    (0, o.useInsertionEffect)(() => {
                        h && void 0 !== t && (b.send = f);
                    }, [b, t, h, f]));
                let v = (0, u.c)((e, t) => {
                    e.send(t) && (e.opened = t);
                });
                ((0, o.useEffect)(
                    () => (
                        v(b, !0),
                        () => {
                            (b.opened && v(b, !1), b.session?.release(p));
                        }
                    ),
                    [p, b, v],
                ),
                    (0, o.useEffect)(() => {
                        v(b, !0);
                    }, [b, t, h, v]));
            });
        },
        84807: (e, t, n) => {
            'use strict';
            n.d(t, { D: () => a });
            var o = n(53548),
                r = n(58779),
                s = n(51360),
                i = n(74304),
                l = n(61647);
            let a = (0, r.n)({ event: 'LandingBlock.Showed/Hidden', kind: 'hook', requiredScopes: ['screen', 'block', 'object'] }, (e = {}) => {
                let { createObserver: t, delayMs: n = 1e3, enabled: r = !0, onVisibilityChange: a, threshold: c = 0.8 } = e,
                    d = (0, s.N)(),
                    u = (0, i.w)(),
                    _ = u?.object,
                    p = u?.block.claimLoadedSession,
                    h = !!u,
                    f = (0, l.c)((e, t) => (u && u.object === e && u.block.claimLoadedSession === t ? d.createBlockReporter(u.snapshot) : null)),
                    m = (0, o.useRef)(t),
                    g = (0, o.useRef)(a),
                    [b, v] = (0, o.useState)(null),
                    j = (0, l.c)((e) => v(e));
                ((m.current = t), (g.current = a));
                let I = !!t;
                return (
                    (0, o.useEffect)(() => {
                        if (!r || !b || !_ || 'string' != typeof _.scope.objectId || !p || !h || (!I && !b.ownerDocument.defaultView?.IntersectionObserver)) return;
                        let e = !1,
                            t = null,
                            o = null,
                            s = null,
                            i = () => {
                                s && (clearTimeout(s), (s = null));
                                let e = t?.hide();
                                (_.activeViewSession === t && (_.activeViewSession = null), (t = null), e && (o?.hidden({ viewUuid: e }), g.current?.(!1)), (o = null));
                            },
                            l = (
                                m.current ??
                                ((e, t, n) => {
                                    let o = n.ownerDocument.defaultView?.IntersectionObserver;
                                    if (!o) throw Error('IntersectionObserver is not available');
                                    return new o(e, t);
                                })
                            )(
                                (r) => {
                                    e ||
                                        r.forEach((e) => {
                                            if (!(e.isIntersecting && e.intersectionRatio >= c)) return void i();
                                            s ||
                                                t?.isVisible ||
                                                (s = setTimeout(() => {
                                                    s = null;
                                                    let e = f(_, p);
                                                    if (!e) return;
                                                    ((t ??= p() ?? _.viewSession), (_.activeViewSession = t));
                                                    let n = t.show();
                                                    n && ((o = e), e.showed({ viewUuid: n }), g.current?.(!0));
                                                }, n));
                                        });
                                },
                                { threshold: c },
                                b,
                            );
                        return (
                            l.observe(b),
                            () => {
                                ((e = !0), i(), l.unobserve(b), l.disconnect());
                            }
                        );
                    }, [b, p, _, n, r, I, c, h, f]),
                    j
                );
            });
        },
        88542: (e, t, n) => {
            'use strict';
            n.d(t, { d: () => r });
            var o = n(53548),
                r = () => {
                    let [e, t] = (0, o.useState)(null);
                    return [
                        e,
                        (0, o.useCallback)((e) => {
                            t((t) => (t === e ? t : e));
                        }, []),
                    ];
                };
        },
    },
]);

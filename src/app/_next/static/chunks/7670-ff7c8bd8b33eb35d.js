'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [7670],
    {
        1344: (e, t, r) => {
            r.d(t, { Z: () => o });
            let l = [
                    { queryKey: 'utm_campaign', resultKey: 'utmCampaign' },
                    { queryKey: 'utm_medium', resultKey: 'utmMedium' },
                    { queryKey: 'utm_source', resultKey: 'utmSource' },
                    { queryKey: 'utm_term', resultKey: 'utmTerm' },
                    { queryKey: 'yclid', resultKey: 'yclid' },
                ],
                o = (e) =>
                    l.reduce((t, r) => {
                        let { queryKey: l, resultKey: o } = r;
                        return ('string' == typeof e[l] && (t[o] = e[l]), t);
                    }, {});
        },
        9630: (e, t, r) => {
            r.d(t, { G: () => o, e: () => n });
            var l = r(53548);
            let o = (0, l.createContext)(null);
            function n() {
                return (0, l.useContext)(o);
            }
        },
        15947: (e, t, r) => {
            r.d(t, { U: () => a });
            var l = r(35412),
                o = r(28166),
                n = r(97261);
            let i = [l.cy.HTTP, l.cy.HTTPS, l.cy.MAILTO, l.cy.TEL, o.Lz],
                a = (e, t, r) => {
                    let a;
                    try {
                        a = new URL(t);
                    } catch (e) {
                        return null;
                    }
                    let s = (0, l.Rj)(e, { allowedProtocols: new Set([...i, a.protocol]), baseUrl: a.href });
                    return s.isAllowed
                        ? s.url.protocol === o.Lz
                            ? { type: n.I.DEEPLINK, href: e }
                            : '_blank' !== r && ((e, t) => e.protocol === t.protocol && e.hostname === t.hostname && e.port === t.port)(s.url, a)
                              ? { type: n.I.INTERNAL, href: e }
                              : { type: n.I.EXTERNAL, href: e }
                        : null;
                };
        },
        16704: (e, t, r) => {
            r.d(t, { D: () => p });
            var l = r(88800),
                o = r(84961),
                n = r(53548),
                i = r(50987),
                a = r(4638),
                s = r(17392),
                u = r(29993),
                d = r(96817),
                c = r(52300);
            let _ = (0, o.PA)((e) => {
                    let {
                            iconSize: t,
                            className: r,
                            size: o,
                            variant: n = 'default',
                            isPlaying: _ = !1,
                            onClick: p,
                            iconClassName: f,
                            disabled: T,
                            color: I,
                            buttonVariant: S = 'text',
                            children: y,
                            radius: A = 'round',
                            withHover: E,
                            withRipple: R = !1,
                            ariaDescribedBy: m,
                            forwardRef: v,
                            tabIndex: L,
                            ariaHidden: C,
                            shouldSendAnalyticsOnPlayClick: O,
                        } = e,
                        N = (0, a.g)(),
                        { formatMessage: g } = (0, i.A)(),
                        b = ''.concat(_ ? 'pause' : 'play').concat('filled' === n ? '_filled' : ''),
                        D = _ ? s.S7.PAUSE_BUTTON : s.S7.PLAY_BUTTON,
                        P = g(_ ? { id: 'player-actions.pause' } : { id: 'player-actions.play' }),
                        x = (0, u.c)((e) => {
                            (e.stopPropagation(), e.preventDefault(), null == p || p(e), O && !_ && N());
                        });
                    return (0, l.jsx)(d.$, {
                        className: r,
                        variant: S,
                        color: I,
                        radius: A,
                        size: o,
                        flexIcon: !0,
                        withRipple: R,
                        'aria-label': P,
                        onClick: x,
                        icon: (0, l.jsx)(c.I, { variant: b, size: t, className: f }),
                        disabled: T,
                        withHover: E,
                        'aria-describedby': m,
                        ref: v,
                        tabIndex: L,
                        'aria-hidden': C,
                        'data-test-id': D,
                        children: y,
                    });
                }),
                p = (0, n.forwardRef)((e, t) => (0, l.jsx)(_, { forwardRef: t, ...e }));
        },
        17610: (e, t, r) => {
            r.d(t, { ZI: () => _, m_: () => c });
            var l,
                o = r(87819),
                n = r(68211),
                i = r(53548),
                a = {
                    5881: (e, t, r) => {
                        function l() {
                            for (var e, t, r = 0, l = ''; r < arguments.length;)
                                (e = arguments[r++]) &&
                                    (t = (function e(t) {
                                        var r,
                                            l,
                                            o = '';
                                        if ('string' == typeof t || 'number' == typeof t) o += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (r = 0; r < t.length; r++) t[r] && (l = e(t[r])) && (o && (o += ' '), (o += l));
                                            else for (r in t) t[r] && (o && (o += ' '), (o += r));
                                        return o;
                                    })(e)) &&
                                    (l && (l += ' '), (l += t));
                            return l;
                        }
                        (r.r(t), r.d(t, { clsx: () => l, default: () => o }));
                        let o = l;
                    },
                    4295: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => l }));
                        let l = { root: 'QhR4J536RmNHBB5bZYwF', text: 'Fqg1VWCJUfasVVxqICeO' };
                    },
                    1246: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => l }));
                        let l = {
                            root_controls_xxs: 'tRaaBpDMg9Qu8v6gKjtn',
                            root_entity_xxs: 'M9zvtlcpLUVn6DKdcHhj',
                            root_text_xxs: 'ln0PYYwDmFnfYxCDJsFU',
                            root_controls_xs: 'n5AeWEsJC3_AYXcbK4Lt',
                            root_entity_xs: '__hrMKGmNbw54T54IUyh',
                            root_text_xs: 'SehSa7OyRpC2nzYTVb2Q',
                            root_controls_s: '_oBLf5gprWsKjCw4Ce58',
                            root_entity_s: 'mxSPe5xpZnie9gpIqacd',
                            root_text_s: 'Ai2iRN9elHpk_u5splD6',
                            root_controls_m: 'tk7ahHRDYXJMMB879KUA',
                            root_entity_m: 'Z_WIr2W8JU4MPQek3hgR',
                            root_text_m: 'g3qWNP6xl__7qxNmtrvd',
                            root_controls_l: 'grvxapJE3vGArOKDWf6n',
                            root_entity_l: 'Esj5A1UeSi4xV4tZ839D',
                            root_text_l: 'V3WU123oO65AxsprotU9',
                            root_weight_normal: 'ZYV27jeWd30QDXu4GhaH',
                            root_weight_medium: '_3_Mxw7Si7j2g4kWjlpR',
                            root_weight_bold: 'Vi7Rd0SZWqD17F0872TB',
                        };
                    },
                    61: (e, t, r) => {
                        (r.r(t), r.d(t, { default: () => l }));
                        let l = {
                            root: '_MWOVuZRvUQdXKTMcOPx',
                            root_clamp: 'LezmJlldtbHWqU7l1950',
                            root_clamp_oneline: 'oyQL2RSmoNbNQf3Vc6YI',
                            root_clamp_multiline: 'jMyoZB5J9iZbzJmWOrF0',
                        };
                    },
                    9097: (e, t) => {
                        var r = Symbol.for('react.transitional.element');
                        function l(e, t, l) {
                            var o = null;
                            if ((void 0 !== l && (o = '' + l), void 0 !== t.key && (o = '' + t.key), 'key' in t))
                                for (var n in ((l = {}), t)) 'key' !== n && (l[n] = t[n]);
                            else l = t;
                            return { $$typeof: r, type: e, key: o, ref: void 0 !== (t = l.ref) ? t : null, props: l };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = l), (t.jsxs = l));
                    },
                    4377: (e, t, r) => {
                        e.exports = r(9097);
                    },
                    853: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Tooltip = void 0));
                        let l = r(4377),
                            o = r(810),
                            n = r(1964),
                            i = r(2660),
                            a = r(3343),
                            s = r(1229);
                        t.Tooltip = (e) => {
                            let { enableAriaDescribedby: t = !1, text: r, children: u, referenceRef: d, ...c } = e,
                                [_, p] = Array.isArray(u) ? u : [u],
                                f = (0, s.useTooltip)(c),
                                T = (0, o.useId)(),
                                I = (0, o.useId)(),
                                S = (0, o.useId)(),
                                y = (0, n.useMergeRefs)([f.refs.setReference, d]);
                            return (0, l.jsxs)(l.Fragment, {
                                children: [
                                    (0, o.cloneElement)(_, {
                                        ref: y,
                                        ...(t ? { 'aria-describedby': T } : {}),
                                        ...f.getReferenceProps(),
                                        ...(0, i.getDataAttrFromProps)(c),
                                        key: I,
                                    }),
                                    f.context.open
                                        ? (0, o.cloneElement)(null != p ? p : (0, l.jsx)(a.TooltipContent, {}), {
                                              ref: f.refs.setFloating,
                                              style: { ...f.floatingStyles, visibility: f.referenceHidden ? 'hidden' : 'visible' },
                                              text: r,
                                              arrow: f.arrow,
                                              ...(t ? { id: T } : {}),
                                              ...f.getFloatingProps(),
                                              key: S,
                                          })
                                        : null,
                                ],
                            });
                        };
                    },
                    3343: function (e, t, r) {
                        var l =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.TooltipContent = t.TooltipContentComponent = void 0));
                        let o = r(4377),
                            n = r(5881),
                            i = r(810),
                            a = r(1964),
                            s = r(3412),
                            u = l(r(4295));
                        ((t.TooltipContentComponent = (e) => {
                            let { className: t, children: r, arrow: l, rootNode: d, forwardRef: c, text: _, ...p } = e;
                            return (0, o.jsx)(a.FloatingPortal, {
                                root: d,
                                children: (0, o.jsxs)('div', {
                                    className: (0, n.clsx)(u.default.root, t),
                                    ref: c,
                                    ...p,
                                    children: [
                                        (0, i.isValidElement)(l) && l,
                                        (0, o.jsx)(s.Caption, {
                                            variant: 'div',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            className: u.default.text,
                                            children: null != r ? r : _,
                                        }),
                                    ],
                                }),
                            });
                        }),
                            (t.TooltipContent = (0, i.forwardRef)((e, r) => (0, o.jsx)(t.TooltipContentComponent, { forwardRef: r, ...e }))));
                    },
                    1229: (e, t, r) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useTooltip = void 0));
                        let l = r(4377),
                            o = r(810),
                            n = r(1964),
                            i = { delay: { open: 200, close: 0 } };
                        t.useTooltip = function (e) {
                            let {
                                    initialOpen: t = !1,
                                    placement: r = 'top',
                                    open: a,
                                    onOpenChange: s,
                                    isHoverEnabled: u = !0,
                                    isFocusEnabled: d = !0,
                                    offsetOptions: c,
                                    flipOptions: _ = {},
                                    shiftOptions: p = {},
                                    hoverSettings: f = i,
                                    enabled: T = !0,
                                    arrowProps: I,
                                } = e,
                                [S, y] = (0, o.useState)(t),
                                A = (0, o.useRef)(null),
                                E = null != a ? a : S,
                                R = null != s ? s : y,
                                m = (0, n.useFloating)({
                                    placement: r,
                                    open: E,
                                    onOpenChange: R,
                                    whileElementsMounted: n.autoUpdate,
                                    middleware: [
                                        (0, n.offset)(c),
                                        (0, n.flip)({ crossAxis: r.includes('-'), ..._ }),
                                        (0, n.shift)(p),
                                        (0, n.arrow)({ element: A }),
                                        (0, n.hide)(),
                                    ],
                                }),
                                v = m.context,
                                L = (0, n.useHover)(v, { move: !1, enabled: u && T, ...f }),
                                C = (0, n.useFocus)(v, { enabled: d && T }),
                                O = (0, n.useDismiss)(v),
                                N = (0, n.useRole)(v, { role: 'tooltip' }),
                                g = (0, n.useInteractions)([L, C, O, N]),
                                b = (0, o.useMemo)(() => {
                                    if (I) return (0, l.jsx)(n.FloatingArrow, { ref: A, context: m.context, ...I });
                                }, [I, m.context]);
                            return (0, o.useMemo)(() => {
                                var e;
                                return { open: E, setOpen: R, arrow: b, referenceHidden: null == (e = m.middlewareData.hide) ? void 0 : e.referenceHidden, ...g, ...m };
                            }, [E, R, b, g, m]);
                        };
                    },
                    3412: function (e, t, r) {
                        var l =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Caption = t.CaptionComponent = void 0));
                        let o = r(4377),
                            n = r(5881),
                            i = r(810),
                            a = r(5987),
                            s = l(r(1246));
                        ((t.CaptionComponent = (e) => {
                            let { forwardRef: t, variant: r, type: l = 'text', size: i = 's', className: u, children: d, weight: c = 'medium', ..._ } = e;
                            return (0, o.jsx)(a.Typography, {
                                variant: r,
                                ref: t,
                                className: (0, n.clsx)(s.default.root, s.default['root_'.concat(l, '_').concat(i)], s.default['root_weight_'.concat(c)], u),
                                ..._,
                                children: d,
                            });
                        }),
                            (t.Caption = (0, i.forwardRef)((e, r) => (0, o.jsx)(t.CaptionComponent, { forwardRef: r, ...e }))));
                    },
                    5987: function (e, t, r) {
                        var l =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.Typography = t.TypographyComponent = void 0));
                        let o = r(4377),
                            n = r(5881),
                            i = r(810),
                            a = l(r(61));
                        function s(e) {
                            let { forwardRef: t, style: r, className: l, children: i, variant: s, lineClamp: u, ...d } = e,
                                c = u && 'string' == typeof i ? i : void 0;
                            return (0, o.jsx)(s, {
                                style: { ...r, WebkitLineClamp: u },
                                ref: t,
                                title: c,
                                className: (0, n.clsx)(
                                    a.default.root,
                                    { [a.default.root_clamp]: u && u > 0, [a.default.root_clamp_oneline]: u && 1 === u, [a.default.root_clamp_multiline]: u && u > 1 },
                                    l,
                                ),
                                ...d,
                                children: i,
                            });
                        }
                        ((t.TypographyComponent = s), (t.Typography = (0, i.forwardRef)((e, t) => (0, o.jsx)(s, { forwardRef: t, ...e }))));
                    },
                    1964: (e) => {
                        e.exports = o;
                    },
                    2660: (e) => {
                        e.exports = n;
                    },
                    810: (e) => {
                        e.exports = l || (l = r.t(i, 2));
                    },
                },
                s = {};
            function u(e) {
                var t = s[e];
                if (void 0 !== t) return t.exports;
                var r = (s[e] = { exports: {} });
                return (a[e].call(r.exports, r, r.exports, u), r.exports);
            }
            ((u.d = (e, t) => {
                for (var r in t) u.o(t, r) && !u.o(e, r) && Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
            }),
                (u.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (u.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var d = {};
            (() => {
                (Object.defineProperty(d, 'X$', { value: !0 }), (d._v = d.u = void 0));
                var e = u(853);
                Object.defineProperty(d, 'u', {
                    enumerable: !0,
                    get: function () {
                        return e.Tooltip;
                    },
                });
                var t = u(3343);
                Object.defineProperty(d, '_v', {
                    enumerable: !0,
                    get: function () {
                        return t.TooltipContent;
                    },
                });
            })();
            var c = d.u,
                _ = d._v;
            d.X$;
        },
        28166: (e, t, r) => {
            r.d(t, { Lz: () => l, ov: () => o });
            let l = ''.concat('yandexmusic', ':'),
                o = ''.concat(l, '//');
        },
        39079: (e, t, r) => {
            r.d(t, { D: () => a });
            var l = r(29993),
                o = r(7123),
                n = r(72288),
                i = r(9630);
            let a = (e) => {
                let { playContextParams: t, entityId: r, playbackId: a, sonataState: s } = e,
                    u = (0, i.e)(),
                    { sonataState: d } = (0, n.g)(),
                    c = s || d,
                    _ = !1,
                    p = !1,
                    { contextData: f } = t,
                    {
                        type: T,
                        meta: { id: I },
                    } = f,
                    S = c.contextId === String(I) && T === c.contextType;
                if (r) {
                    var y;
                    _ = r === (null == (y = c.entityMeta) ? void 0 : y.idWithContext);
                } else _ = S;
                return (
                    (p = _ && c.status === o.MT.PLAYING),
                    {
                        isPlaying: p,
                        isCurrent: _,
                        togglePlay: (0, l.c)(() => {
                            var e;
                            if (!u) return Promise.resolve();
                            let l = null == (e = c.entityMeta) ? void 0 : e.idWithContext;
                            return void 0 !== r && r === l ? u.togglePause(a) : u.playContext(t, a);
                        }),
                        restartPlay: (0, l.c)(() => {
                            null == u || u.setProgress(0, a);
                        }),
                    }
                );
            };
        },
        55693: (e, t, r) => {
            r.d(t, { z: () => i });
            var l = r(53548),
                o = r(63765),
                n = r(91087);
            let i = () => {
                let { sendSearchFeedback: e, id: t, type: r, blockPosition: i, position: a } = (0, l.useContext)(n.N) || {};
                if (void 0 === t || void 0 === r || void 0 === i || void 0 === a) return {};
                let s = null == e ? void 0 : e.bind(null, { feedbackType: o.n.LIKE, id: t, type: r, blockPosition: i, position: a });
                return {
                    sendLikeSearchFeedback: s,
                    sendNavigateSearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: o.n.NAVIGATE, id: t, type: r, blockPosition: i, position: a }),
                    sendPlaySearchFeedback: null == e ? void 0 : e.bind(null, { feedbackType: o.n.PLAY, id: t, type: r, blockPosition: i, position: a }),
                };
            };
        },
        58217: (e, t, r) => {
            r.d(t, { l: () => c });
            var l = r(53548),
                o = r(54020),
                n = r(29993),
                i = r(4086),
                a = r(41928),
                s = r(72288),
                u = r(85587),
                d = r(15253);
            let c = (e) => {
                let {
                        entity: t,
                        entityType: r,
                        getStorageKey: c,
                        callback: _,
                        onAfterHandled: p,
                        onBeforeHandle: f,
                        onReject: T,
                        modalBehavior: I,
                        preventDefaultWhenSafe: S,
                    } = e,
                    {
                        disclaimerModalState: y,
                        modals: { disclaimerModal: A },
                    } = (0, s.g)(),
                    E = (0, l.useRef)(String((0, o.A)())),
                    R = (0, l.useRef)(!1),
                    m = (0, l.useRef)(!1),
                    v = (0, l.useRef)(0),
                    L = (0, l.useRef)(!0),
                    C = (0, a.N)().get(i.U2),
                    O = null == t ? void 0 : t.getDisclaimerEntityRef(r),
                    N = (0, n.c)((e) => {
                        (S && (null == e || e.preventDefault()), _ && _(e), p && p());
                    });
                (0, l.useEffect)(() => {
                    y.isUnsafeDisclaimerConfirmed && y.id === E.current && !R.current && (N(), (R.current = !0));
                }, [y.id, y.isUnsafeDisclaimerConfirmed, N]);
                let g = null == t ? void 0 : t.resolvedModalData,
                    b =
                        y.id === E.current &&
                        y.entityType === (null == O ? void 0 : O.entityType) &&
                        y.entityId === (null == O ? void 0 : O.entityId) &&
                        y.isNeededToLoad &&
                        !!(null == t ? void 0 : t.isLegalRejected);
                return (
                    (0, l.useEffect)(() => {
                        b && g && y.setModalData(g);
                    }, [y, b, g]),
                    (0, l.useEffect)(
                        () => (
                            (L.current = !0),
                            () => {
                                ((L.current = !1), (v.current += 1), (m.current = !1));
                            }
                        ),
                        [
                            t,
                            null == O ? void 0 : O.entityType,
                            null == O ? void 0 : O.entityId,
                            null == t ? void 0 : t.isLegalRejected,
                            null == t ? void 0 : t.isUnsafeLegal,
                        ],
                    ),
                    (0, n.c)(async (e) => {
                        if (m.current) return;
                        ((m.current = !0), (v.current += 1));
                        let l = v.current;
                        try {
                            if ((null == f || f(e), t)) {
                                var o, n, i;
                                let a = t.getDisclaimerEntityRef(r),
                                    s = null != (o = null == c ? void 0 : c(t, a)) ? o : ''.concat(a.entityType, '_').concat(a.entityId),
                                    _ = t.isLegalRejected || t.isUnsafeLegal;
                                if (t.isUnsafeLegal) {
                                    let t = C.get(d.c.ExEx);
                                    if (null == t ? void 0 : t.includes(s)) return void N(e);
                                }
                                if (_) {
                                    (null == e || e.preventDefault(),
                                        y.setType(t.isUnsafeLegal ? u.Z.UNSAFE : u.Z.REJECT),
                                        y.setDisclaimerRejectHandler(null != T ? T : null),
                                        y.setId(E.current),
                                        y.setEntityKey(s),
                                        y.setCurrentEntityRef(a.entityType, a.entityId),
                                        y.setShouldHistoryBack(!!(null == I ? void 0 : I.shouldHistoryBack)),
                                        y.setShouldCloseModalOnOutsidePress(null == (n = null == I ? void 0 : I.closeOnOutside) || n),
                                        y.setShouldCloseModalOnEscape(null == (i = null == I ? void 0 : I.closeOnEscape) || i));
                                    let r = await t.getModalDisclaimerData();
                                    if (v.current !== l || !L.current) return;
                                    (y.setModalData(null != r ? r : null), (R.current = !1), A.open());
                                    return;
                                }
                                (S && (null == e || e.preventDefault()), N(e));
                                return;
                            }
                            (S && (null == e || e.preventDefault()), N(e));
                        } finally {
                            v.current === l && (m.current = !1);
                        }
                    })
                );
            };
        },
        63765: (e, t, r) => {
            var l, o;
            (r.d(t, { n: () => o, o: () => l }),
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
                })(l || (l = {})),
                (function (e) {
                    ((e.PLAY = 'play'), (e.FRIDGE = 'fridge'), (e.NAVIGATE = 'navigate'), (e.LIKE = 'like'));
                })(o || (o = {})));
        },
        64284: (e, t, r) => {
            r.d(t, { U: () => l });
            var l = (function (e) {
                return (
                    (e.TRACK = 'track'),
                    (e.TRACK_LIST = 'track_list'),
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.RUP = 'rup'),
                    (e.MAIN = 'main'),
                    (e.RADIO = 'radio'),
                    (e.DISCOGRAPHY = 'discography'),
                    (e.CAROUSEL = 'carousel'),
                    (e.ALBUMS = 'albums'),
                    (e.COMPILATIONS = 'compilations'),
                    (e.PLAYLISTS = 'playlists'),
                    (e.ARTISTS = 'artists'),
                    (e.CLIPS = 'clips'),
                    (e.BLOCK = 'block'),
                    (e.DISCOVERY = 'discovery'),
                    (e.SIMILAR = 'similar'),
                    (e.SEARCH = 'search'),
                    (e.HISTORY = 'history'),
                    (e.DEFAULT = 'default'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.FILTERED = 'filtered'),
                    (e.SUGGESTED = 'suggested'),
                    (e.TRAILER = 'trailer'),
                    (e.DONATY = 'donaty'),
                    (e.BEST_RESULTS = 'best_results'),
                    (e.OPEN_BEST_RESULTS = 'open_best_results'),
                    (e.WHEEL = 'wheel'),
                    (e.Q2V = 'q2v'),
                    (e.VIBE_CONTEXT_MENU = 'context_share'),
                    (e.SHARED_VIBE = 'shared_wave'),
                    (e.WAVE_FOR_TWO = 'wave_for_two'),
                    (e.LIKED_WAVES = 'liked_waves'),
                    (e.BUY_SUBSCRIPTION_BUTTON = 'buy_subscription_button'),
                    e
                );
            })({});
        },
        78940: (e, t, r) => {
            (r.d(t, { Z: () => s }), r(30282));
            var l = r(58390),
                o = r(29993),
                n = r(67174),
                i = r(15947),
                a = r(97261);
            let s = (e) => {
                let t = (0, l.useRouter)(),
                    { href: r, target: s } = (0, n.u)(e);
                return (0, o.c)((e) => {
                    let l = (0, i.U)(r, window.location.href, s);
                    if (!l) {
                        null == e || e.preventDefault();
                        return;
                    }
                    (null != e && e.metaKey) ||
                        (null != e && e.ctrlKey) ||
                        (null != e && e.shiftKey) ||
                        (l.type === a.I.EXTERNAL || l.type === a.I.DEEPLINK
                            ? ((e) => {
                                  let { target: t, rel: r } = (0, n.u)(e, { options: { isExternalLink: !0 } });
                                  window.open(e, t, r);
                              })(l.href)
                            : t.push(l.href));
                });
            };
        },
        79070: (e, t, r) => {
            r.d(t, { L: () => o });
            var l = {};
            (Object.defineProperty(l, '__esModule', { value: !0 }), (l.useReturnValue = void 0), (l.useReturnValue = (e) => e()), l.__esModule);
            var o = l.useReturnValue;
        },
        84384: (e, t, r) => {
            r.d(t, { f: () => c });
            var l = r(53548);
            r(30282);
            var o = r(58096),
                n = r(58390),
                i = r(64284),
                a = r(18593),
                s = r(98427),
                u = r(1344);
            let d = [i.U.TRAILER],
                c = (e) => {
                    let t = ((e) => {
                            let t = null == e ? void 0 : e.pageId,
                                r = null == e ? void 0 : e.blockId,
                                n = null == e ? void 0 : e.pageEntityId,
                                { screen: i, block: a } = (0, o.j)(),
                                s = null == i ? void 0 : i.pageIdForFrom,
                                u = null == i ? void 0 : i.mainObjectId,
                                d = null == a ? void 0 : a.blockId;
                            return (0, l.useMemo)(() => ({ pageId: null != t ? t : s, blockId: null != r ? r : d, pageEntityId: null != n ? n : u }), [r, d, t, n, s, u]);
                        })(e),
                        r = ((e) => {
                            let { pageId: t, blockId: r } = e;
                            return (0, l.useMemo)(() => {
                                let e = ['desktop'];
                                return (t && e.push(t.toLowerCase()), r && e.push(r.toLowerCase()), e.push('default'), e.join('-'));
                            }, [r, t]);
                        })(t),
                        i = ((e) => {
                            let { pageId: t, blockId: r, pageEntityId: o, contextType: i, contextId: c, utmForPageIds: _ } = e,
                                p = (0, n.useSearchParams)();
                            return (0, l.useMemo)(
                                () =>
                                    ((e) => {
                                        let { searchParams: t, pageId: r, pageEntityId: l, utmForPageIds: o, contextId: n, contextType: i, blockId: c } = e,
                                            _ = t && Object.fromEntries(t),
                                            p = ((e) => {
                                                switch (e) {
                                                    case s.b.ALBUM:
                                                    case s.b.PROMOLANDING_ALBUM:
                                                    case s.b.AUDIOBOOK:
                                                    case s.b.PODCAST:
                                                        return a.K.Album;
                                                    case s.b.ARTIST:
                                                    case s.b.ARTIST_TRACKS:
                                                    case s.b.ARTIST_ALBUMS:
                                                    case s.b.ARTIST_DISCOGRAPHY:
                                                        return a.K.Artist;
                                                    case s.b.PLAYLIST:
                                                        return a.K.Playlist;
                                                    default:
                                                        return null;
                                                }
                                            })(r);
                                        return !p || !_ || !l || d.includes(c)
                                            ? null
                                            : (Array.isArray(o) ? o.map((e) => String(e)).includes(String(l)) : !!n && p === i && String(n) === String(l)) && _
                                              ? (0, u.Z)(_)
                                              : null;
                                    })({ searchParams: p, pageId: t, pageEntityId: o, utmForPageIds: _, contextId: c, contextType: i, blockId: r }),
                                [p, t, o, c, i, r, _],
                            );
                        })({
                            ...t,
                            contextType: null == e ? void 0 : e.contextType,
                            contextId: null == e ? void 0 : e.contextId,
                            utmForPageIds: null == e ? void 0 : e.utmForPageIds,
                        });
                    return (0, l.useMemo)(() => ({ from: r, utmLink: i || void 0 }), [r, i]);
                };
        },
        85587: (e, t, r) => {
            r.d(t, { Z: () => l, n: () => o });
            var l = (function (e) {
                    return ((e.REJECT = 'REJECT'), (e.UNSAFE = 'UNSAFE'), e);
                })({}),
                o = (function (e) {
                    return ((e.ALBUM = 'album'), (e.PODCAST = 'podcast'), (e.AUDIOBOOK = 'audiobook'), (e.ARTIST = 'artist'), (e.TRACK = 'track'), (e.CLIP = 'clip'), e);
                })({});
        },
        91087: (e, t, r) => {
            r.d(t, { N: () => l });
            let l = (0, r(53548).createContext)(null);
        },
        97261: (e, t, r) => {
            r.d(t, { I: () => l });
            var l = (function (e) {
                return ((e.INTERNAL = 'internal'), (e.EXTERNAL = 'external'), (e.DEEPLINK = 'deeplink'), e);
            })({});
        },
        98427: (e, t, r) => {
            r.d(t, { b: () => l });
            var l = (function (e) {
                return (
                    (e.ALBUM = 'album'),
                    (e.PLAYLIST = 'playlist'),
                    (e.ARTIST = 'artist'),
                    (e.ARTIST_TRACKS = 'artist_tracks'),
                    (e.ARTIST_SIMILAR = 'artist_similar'),
                    (e.ARTIST_ALBUMS = 'artist_albums'),
                    (e.ARTIST_DISCOGRAPHY = 'artist_discography'),
                    (e.ARTIST_COMPILATIONS = 'artist_compilations'),
                    (e.ARTIST_CONCERTS = 'artist_concerts_screen'),
                    (e.ARTIST_CLIPS = 'artist_clips'),
                    (e.CHART = 'chart'),
                    (e.CHART_PODCASTS = 'chart_podcasts'),
                    (e.CHART_PODCASTS_CATEGORY = 'chart_podcasts_category'),
                    (e.HOME = 'home'),
                    (e.SEARCH = 'search'),
                    (e.SIDEBAR = 'sidebar'),
                    (e.OWN_COLLECTION = 'own_collection'),
                    (e.OWN_ALBUMS = 'own_albums'),
                    (e.OWN_DISLIKES = 'own_dislikes'),
                    (e.OWN_PODCASTS = 'own_podcasts'),
                    (e.OWN_ARTISTS = 'own_artists'),
                    (e.OWN_PLAYLISTS = 'own_playlists'),
                    (e.OWN_TRACKS = 'own_tracks'),
                    (e.OWN_CLIPS = 'own_clips'),
                    (e.RADIO = 'radio'),
                    (e.GENRE = 'genre'),
                    (e.GENRE_ALBUMS = 'genre_albums'),
                    (e.GENRE_ARTISTS = 'genre_artists'),
                    (e.GENRE_PLAYLISTS = 'genre_playlists'),
                    (e.TAG = 'tag'),
                    (e.POST = 'post'),
                    (e.HISTORY = 'history'),
                    (e.FAMILIAR_YOU = 'familiar_you'),
                    (e.PODCAST = 'podcast'),
                    (e.AUDIOBOOK = 'audiobook'),
                    (e.NON_MUSIC = 'non_music'),
                    (e.NON_MUSIC_CATEGORY_PLAYLISTS = 'non_music_category_playlists'),
                    (e.NON_MUSIC_ALBUMS = 'non_music_albums'),
                    (e.LANDING = 'landing'),
                    (e.ENTITIES = 'entities'),
                    (e.TRAILER = 'trailer'),
                    (e.TRACK = 'track'),
                    (e.TRACK_SCREEN = 'track_screen'),
                    (e.PLAYER = 'player'),
                    (e.KIDS = 'kids'),
                    (e.KIDS_EDITORIAL_PLAYLISTS = 'kids_editorial_playlists'),
                    (e.KIDS_EDITORIAL_ALBUMS = 'kids_editorial_albums'),
                    (e.DOWNLOADS_TRACKS = 'downloads_tracks'),
                    (e.TRAILER_OF_THE_YEAR = 'trailer_of_the_year'),
                    (e.COLLECTION_KIDS = 'collection_kids'),
                    (e.COLLECTION_KIDS_ALBUMS = 'collection_kids_albums'),
                    (e.COLLECTION_KIDS_PLAYLISTS = 'collection_kids_playlists'),
                    (e.COLLECTION_KIDS_TRACKS = 'collection_kids_tracks'),
                    (e.COLLECTION_VIBE_ROOMS = 'multivibe_screen'),
                    (e.VIDEO_PLAYER = 'video_player'),
                    (e.LABEL = 'label'),
                    (e.LABEL_ALBUMS = 'label_albums'),
                    (e.LABEL_ARTISTS = 'label_artists'),
                    (e.PAYWALL = 'paywall'),
                    (e.CONCERTS = 'concerts'),
                    (e.CONCERT_LOCATION_SELECTOR = 'concert_location_selector'),
                    (e.PROMOLANDING_ALBUM = 'promolanding_album'),
                    (e.CONCERT = 'concert_screen'),
                    (e.PAGE_NOT_FOUND_SCREEN = 'page_not_found_screen'),
                    (e.SLIDES_SCREEN = 'slides_screen'),
                    (e.WAVE_LANDING_SCREEN = 'wave_landing_screen'),
                    (e.FACT_SCREEN = 'fact_screen'),
                    (e.LUMEN_FACT_SCREEN = 'lumen_fact_screen'),
                    (e.LUMEN_AWAKENING_SCREEN = 'lumen_awakening_screen'),
                    (e.MULTIVIBE_SENDING_INVITATION_SCREEN = 'multivibe_sending_invitation_screen'),
                    (e.MULTIVIBE_ACTION_SCREEN = 'multivibe_action_screen'),
                    (e.MULTIVIBE_LIMIT_SCREEN = 'multivibe_limit_screen'),
                    (e.MULTIVIBE_UNIFIED_SCREEN = 'multivibe_unified_screen'),
                    e
                );
            })({});
        },
    },
]);

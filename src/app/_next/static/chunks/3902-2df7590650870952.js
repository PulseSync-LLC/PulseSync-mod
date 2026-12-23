(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3902],
    {
        554: (e, t, i) => {
            'use strict';
            i.d(t, { m: () => n });
            let n = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(t, ':').concat(i);
            };
        },
        989: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => a });
            let n = new Set(Object.values(i(22983).y)),
                a = (e) => {
                    let t = null == e ? void 0 : e.toLowerCase();
                    return ((e) => 'string' == typeof e && n.has(e))(t) ? t : void 0;
                };
        },
        3349: (e, t, i) => {
            'use strict';
            t.JT = function (e, t) {
                let i = (0, n.makeMetaParams)(2),
                    a = { ...t, _meta: i };
                e.trackEvent('AppSettings.Changed', a);
            };
            let n = i(92420);
        },
        6215: (e, t, i) => {
            'use strict';
            i.d(t, { E: () => a });
            var n = i(42078);
            let a = (e) => ''.concat(n._.ARTIST_ITEM).concat(e);
        },
        7147: (e) => {
            e.exports = {
                artists: 'VibePlayerbarMeta_artists__2laQI',
                artists_hidden: 'VibePlayerbarMeta_artists_hidden__cvI_7',
                generativeTitle: 'VibePlayerbarMeta_generativeTitle__ksCD6',
                slider: 'VibePlayerbarMeta_slider__pyonb',
                artists_visibleOnCompact: 'VibePlayerbarMeta_artists_visibleOnCompact__KXJ2j',
                generativeIcon: 'VibePlayerbarMeta_generativeIcon__Taac7',
            };
        },
        7227: (e, t, i) => {
            'use strict';
            i.d(t, { l: () => s });
            var n = i(40753),
                a = i(989),
                r = i(93512);
            let s = (e, t) => (0, n.wg)({ title: e.name, seeds: e.seeds, description: e.description, type: (0, a.a)(e.type), agent: (0, r.K)(t) });
        },
        8413: (e, t, i) => {
            'use strict';
            i.d(t, { a: () => a });
            var n = i(61691);
            let a = (e) => e === n._.PODCAST || e === n._.AUDIOBOOK || e === n._.FAIRY_TALE;
        },
        12799: (e) => {
            e.exports = {
                root: 'WordsCardPopoverDesktop_root__vm3hv',
                item: 'WordsCardPopoverDesktop_item__eZPj9',
                actionItem: 'WordsCardPopoverDesktop_actionItem__l25qD',
                actionItem_active: 'WordsCardPopoverDesktop_actionItem_active__BORi3',
                divider: 'WordsCardPopoverDesktop_divider__Vy2GN',
                sourceItem: 'WordsCardPopoverDesktop_sourceItem__fUPoo',
                sourceItem_withoutIcon: 'WordsCardPopoverDesktop_sourceItem_withoutIcon__earG1',
                sourceIcon: 'WordsCardPopoverDesktop_sourceIcon__QSr8h',
            };
        },
        15028: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => n });
            let n = i(53548).createContext(null);
        },
        15461: (e) => {
            e.exports = {
                root: 'VibeResetButton_root__ju8pE',
                root_visible: 'VibeResetButton_root_visible__OHA1w',
                'fade-in': 'VibeResetButton_fade-in__4Dgxq',
                root_q2v: 'VibeResetButton_root_q2v__K9GdD',
                root_withEntryPointButton: 'VibeResetButton_root_withEntryPointButton__kqOH1',
                container: 'VibeResetButton_container__JO2j1',
                icon: 'VibeResetButton_icon__2FkgG',
                button: 'VibeResetButton_button__i8Cvy',
                button_q2v: 'VibeResetButton_button_q2v__NX6iG',
                context: 'VibeResetButton_context__hsTlv',
                context_q2v: 'VibeResetButton_context_q2v__OVhK6',
            };
        },
        16967: (e, t, i) => {
            'use strict';
            i.d(t, { A: () => m });
            var n = i(21970),
                a = i(62571),
                r = i(45628);
            function s(e, t) {
                return e
                    .replace(RegExp('(^|\\s)' + t + '(?:\\s|$)', 'g'), '$1')
                    .replace(/\s+/g, ' ')
                    .replace(/^\s*|\s*$/g, '');
            }
            var o = i(53548),
                l = i(62791),
                c = i(51374),
                d = function (e, t) {
                    return (
                        e &&
                        t &&
                        t.split(' ').forEach(function (t) {
                            e.classList
                                ? e.classList.remove(t)
                                : 'string' == typeof e.className
                                  ? (e.className = s(e.className, t))
                                  : e.setAttribute('class', s((e.className && e.className.baseVal) || '', t));
                        })
                    );
                },
                u = (function (e) {
                    function t() {
                        for (var t, i = arguments.length, n = Array(i), a = 0; a < i; a++) n[a] = arguments[a];
                        return (
                            ((t = e.call.apply(e, [this].concat(n)) || this).appliedClasses = { appear: {}, enter: {}, exit: {} }),
                            (t.onEnter = function (e, i) {
                                var n = t.resolveArguments(e, i),
                                    a = n[0],
                                    r = n[1];
                                (t.removeClasses(a, 'exit'), t.addClass(a, r ? 'appear' : 'enter', 'base'), t.props.onEnter && t.props.onEnter(e, i));
                            }),
                            (t.onEntering = function (e, i) {
                                var n = t.resolveArguments(e, i),
                                    a = n[0],
                                    r = n[1];
                                (t.addClass(a, r ? 'appear' : 'enter', 'active'), t.props.onEntering && t.props.onEntering(e, i));
                            }),
                            (t.onEntered = function (e, i) {
                                var n = t.resolveArguments(e, i),
                                    a = n[0],
                                    r = n[1] ? 'appear' : 'enter';
                                (t.removeClasses(a, r), t.addClass(a, r, 'done'), t.props.onEntered && t.props.onEntered(e, i));
                            }),
                            (t.onExit = function (e) {
                                var i = t.resolveArguments(e)[0];
                                (t.removeClasses(i, 'appear'), t.removeClasses(i, 'enter'), t.addClass(i, 'exit', 'base'), t.props.onExit && t.props.onExit(e));
                            }),
                            (t.onExiting = function (e) {
                                var i = t.resolveArguments(e)[0];
                                (t.addClass(i, 'exit', 'active'), t.props.onExiting && t.props.onExiting(e));
                            }),
                            (t.onExited = function (e) {
                                var i = t.resolveArguments(e)[0];
                                (t.removeClasses(i, 'exit'), t.addClass(i, 'exit', 'done'), t.props.onExited && t.props.onExited(e));
                            }),
                            (t.resolveArguments = function (e, i) {
                                return t.props.nodeRef ? [t.props.nodeRef.current, e] : [e, i];
                            }),
                            (t.getClassNames = function (e) {
                                var i = t.props.classNames,
                                    n = 'string' == typeof i,
                                    a = n && i ? i + '-' : '',
                                    r = n ? '' + a + e : i[e],
                                    s = n ? r + '-active' : i[e + 'Active'],
                                    o = n ? r + '-done' : i[e + 'Done'];
                                return { baseClassName: r, activeClassName: s, doneClassName: o };
                            }),
                            t
                        );
                    }
                    (0, r.A)(t, e);
                    var i = t.prototype;
                    return (
                        (i.addClass = function (e, t, i) {
                            var n,
                                a = this.getClassNames(t)[i + 'ClassName'],
                                r = this.getClassNames('enter').doneClassName;
                            ('appear' === t && 'done' === i && r && (a += ' ' + r),
                                'active' === i && e && (0, c.F)(e),
                                a &&
                                    ((this.appliedClasses[t][i] = a),
                                    (n = a),
                                    e &&
                                        n &&
                                        n.split(' ').forEach(function (t) {
                                            e.classList
                                                ? e.classList.add(t)
                                                : (e.classList
                                                      ? t && e.classList.contains(t)
                                                      : -1 !== (' ' + (e.className.baseVal || e.className) + ' ').indexOf(' ' + t + ' ')) ||
                                                  ('string' == typeof e.className
                                                      ? (e.className = e.className + ' ' + t)
                                                      : e.setAttribute('class', ((e.className && e.className.baseVal) || '') + ' ' + t));
                                        })));
                        }),
                        (i.removeClasses = function (e, t) {
                            var i = this.appliedClasses[t],
                                n = i.base,
                                a = i.active,
                                r = i.done;
                            ((this.appliedClasses[t] = {}), n && d(e, n), a && d(e, a), r && d(e, r));
                        }),
                        (i.render = function () {
                            var e = this.props,
                                t = (e.classNames, (0, a.A)(e, ['classNames']));
                            return o.createElement(
                                l.Ay,
                                (0, n.A)({}, t, {
                                    onEnter: this.onEnter,
                                    onEntered: this.onEntered,
                                    onEntering: this.onEntering,
                                    onExit: this.onExit,
                                    onExiting: this.onExiting,
                                    onExited: this.onExited,
                                }),
                            );
                        }),
                        t
                    );
                })(o.Component);
            ((u.defaultProps = { classNames: '' }), (u.propTypes = {}));
            let m = u;
        },
        17114: (e) => {
            e.exports = { root: 'WordsBigCardPanelTextShimmer_root__2ZH7z', item: 'WordsBigCardPanelTextShimmer_item__rrFNo' };
        },
        18243: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => a });
            var n = i(42078);
            let a = (e) => {
                let { uid: t, kind: i } = e;
                return ''.concat(n._.PLAYLIST_ITEM).concat(t, '_').concat(i);
            };
        },
        21970: (e, t, i) => {
            'use strict';
            function n() {
                return (n = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            i.d(t, { A: () => n });
        },
        22136: (e) => {
            e.exports = { root: 'WordsBigCardPanelLumen_root__xuEFd', image: 'WordsBigCardPanelLumen_image__j1sDJ' };
        },
        22696: (e) => {
            e.exports = { timecode: 'VibePlayerbarTimecodeWithTooltip_timecode__GbXTA', timecode_visible: 'VibePlayerbarTimecodeWithTooltip_timecode_visible__5dcu_' };
        },
        22722: (e, t, i) => {
            'use strict';
            // for PulseSync: BEGIN share listening room text with remote-control indicators
            const pulseSyncControlStatus = i(9958930);
            // for PulseSync: END share listening room text with remote-control indicators
            i.d(t, { MainPage: () => rs });
            var n,
                a,
                r,
                s,
                o,
                l,
                c,
                d,
                u = i(88800),
                m = i(65724),
                _ = i(84961),
                p = i(53548),
                b = i.t(p, 2),
                v = i(50987),
                h = i(30282),
                g = i(58390),
                x = i(7356),
                f = i(65338),
                A = i(19996),
                C = i(17392),
                y = i(46312),
                T = i(29993),
                E = i(50408),
                j = i(79070),
                k = i(96817),
                N = i(90688),
                P = i(66719),
                I = i(17610),
                S = i(29504),
                B = i(25772),
                w = i(99279),
                O = i(74648),
                M = i(58096),
                R = i(8840),
                L = i(6087);
            let V = (0, p.lazy)(async () =>
                    Promise.all([i.e(385), i.e(9171)])
                        .then(i.bind(i, 89171))
                        .then((e) => ({ default: e.VibeFallbackAnimation })),
                ),
                W = (0, p.lazy)(async () =>
                    Promise.all([i.e(385), i.e(9380), i.e(4683), i.e(617), i.e(4449), i.e(7404)])
                        .then(i.bind(i, 47404))
                        .then((e) => ({ default: e.VibeAnimation })),
                ),
                D = L.default.default(
                    () =>
                        Promise.all([i.e(385), i.e(9562)])
                            .then(i.bind(i, 69562))
                            .then((e) => ({ default: e.VibeWidgetFallbackAnimation })),
                    { ssr: !1 },
                ),
                F = L.default.default(
                    () =>
                        Promise.all([i.e(385), i.e(9380), i.e(4683), i.e(4449), i.e(2179)])
                            .then(i.bind(i, 2179))
                            .then((e) => ({ default: e.VibeWidgetAnimation })),
                    { ssr: !1 },
                );
            var U = i(86462),
                z = i(4086),
                H = i(41928),
                K = i(47964),
                Y = i(72288),
                X = i(97956),
                G = i(74773),
                q = i(91051),
                $ = i(7628),
                Z = i(52300),
                J = i(60208),
                Q = i(46422),
                ee = i(53961),
                et = i.n(ee);
            let ei = !0,
                en = (0, _.PA)((e) => {
                    let { isPlaying: t, onClick: i, ariaDisabled: n, className: a } = e,
                        { vibe: r } = (0, Y.g)(),
                        { formatMessage: s } = (0, v.A)(),
                        o = (0, Q.W)(),
                        l = (0, J.D)(),
                        c = t ? 'pauseVibe' : 'playVibe',
                        d = t ? C.e8.vibe.MY_VIBE_PAUSE_BUTTON : C.e8.vibe.MY_VIBE_PLAY_BUTTON,
                        _ = (0, p.useMemo)(() => (t ? s({ id: 'vibe-actions.aria-label-pause' }) : s({ id: 'vibe-actions.aria-label-play' })), [s, t]),
                        b = (0, p.useCallback)(
                            (e) => {
                                (r.isApplying || null == i || i(), e.stopPropagation(), e.preventDefault());
                            },
                            [i, r.isApplying],
                        );
                    return (
                        (0, p.useEffect)(() => {
                            if ('production' === l && 1 === o.length && ei) {
                                var e, t;
                                let i = Math.round(performance.now());
                                (null == (t = window.Ya) || null == (e = t.Rum) || e.sendTimeMark('my-vibe-button-loading-time', i), (ei = !1));
                            }
                        }, []),
                        (0, u.jsx)(k.$, {
                            className: (0, m.$)(et().root, { [et().root_isVibeLoading]: r.isApplying }, a),
                            withRipple: !1,
                            withHover: !1,
                            onClick: b,
                            variant: 'text',
                            'aria-disabled': r.isApplying || n,
                            'aria-label': _,
                            icon: (0, u.jsx)(Z.I, { size: 's', className: et().icon, variant: c }),
                            'data-test-id': d,
                            children: (0, u.jsx)(O.A, { id: 'entity-names.my-vibe' }),
                        })
                    );
                });
            en.displayName = 'PlayButton';
            var ea = i(78429),
                er = i.n(ea),
                es = {
                    4490: (e, t, i) => {
                        (i.r(t), i.d(t, { DOWN: () => o, LEFT: () => a, RIGHT: () => r, UP: () => s, useSwipeable: () => _ }));
                        var n = i(810);
                        let a = 'Left',
                            r = 'Right',
                            s = 'Up',
                            o = 'Down',
                            l = {
                                delta: 10,
                                preventScrollOnSwipe: !1,
                                rotationAngle: 0,
                                trackMouse: !1,
                                trackTouch: !0,
                                swipeDuration: 1 / 0,
                                touchEventOptions: { passive: !0 },
                            },
                            c = { first: !0, initial: [0, 0], start: 0, swiping: !1, xy: [0, 0] },
                            d = 'mousemove',
                            u = 'mouseup';
                        function m(e, t) {
                            if (0 === t) return e;
                            let i = (Math.PI / 180) * t;
                            return [e[0] * Math.cos(i) + e[1] * Math.sin(i), e[1] * Math.cos(i) - e[0] * Math.sin(i)];
                        }
                        function _(e) {
                            var t, i, _;
                            let p,
                                { trackMouse: b } = e,
                                v = n.useRef(Object.assign({}, c)),
                                h = n.useRef(Object.assign({}, l)),
                                g = n.useRef(Object.assign({}, h.current));
                            for (p in ((g.current = Object.assign({}, h.current)), (h.current = Object.assign(Object.assign({}, l), e)), l))
                                void 0 === h.current[p] && (h.current[p] = l[p]);
                            let [x, f] = n.useMemo(
                                () =>
                                    (function (e, t) {
                                        let i = (t) => {
                                                let i = 'touches' in t;
                                                (i && t.touches.length > 1) ||
                                                    e((e, a) => {
                                                        a.trackMouse && !i && (document.addEventListener(d, n), document.addEventListener(u, p));
                                                        let { clientX: r, clientY: s } = i ? t.touches[0] : t,
                                                            o = m([r, s], a.rotationAngle);
                                                        return (
                                                            a.onTouchStartOrOnMouseDown && a.onTouchStartOrOnMouseDown({ event: t }),
                                                            Object.assign(Object.assign(Object.assign({}, e), c), { initial: o.slice(), xy: o, start: t.timeStamp || 0 })
                                                        );
                                                    });
                                            },
                                            n = (t) => {
                                                e((e, i) => {
                                                    var n, c, d, u;
                                                    let _ = 'touches' in t;
                                                    if (_ && t.touches.length > 1) return e;
                                                    if (t.timeStamp - e.start > i.swipeDuration) return e.swiping ? Object.assign(Object.assign({}, e), { swiping: !1 }) : e;
                                                    let { clientX: p, clientY: b } = _ ? t.touches[0] : t,
                                                        [v, h] = m([p, b], i.rotationAngle),
                                                        g = v - e.xy[0],
                                                        x = h - e.xy[1],
                                                        f = Math.abs(g),
                                                        A = Math.abs(x),
                                                        C = (t.timeStamp || 0) - e.start,
                                                        y = Math.sqrt(f * f + A * A) / (C || 1),
                                                        T = [g / (C || 1), x / (C || 1)],
                                                        E = ((n = f), (c = A), (d = g), (u = x), n > c ? (d > 0 ? r : a) : u > 0 ? o : s),
                                                        j = 'number' == typeof i.delta ? i.delta : i.delta[E.toLowerCase()] || l.delta;
                                                    if (f < j && A < j && !e.swiping) return e;
                                                    let k = {
                                                        absX: f,
                                                        absY: A,
                                                        deltaX: g,
                                                        deltaY: x,
                                                        dir: E,
                                                        event: t,
                                                        first: e.first,
                                                        initial: e.initial,
                                                        velocity: y,
                                                        vxvy: T,
                                                    };
                                                    (k.first && i.onSwipeStart && i.onSwipeStart(k), i.onSwiping && i.onSwiping(k));
                                                    let N = !1;
                                                    return (
                                                        (i.onSwiping || i.onSwiped || i['onSwiped'.concat(E)]) && (N = !0),
                                                        N && i.preventScrollOnSwipe && i.trackTouch && t.cancelable && t.preventDefault(),
                                                        Object.assign(Object.assign({}, e), { first: !1, eventData: k, swiping: !0 })
                                                    );
                                                });
                                            },
                                            _ = (t) => {
                                                e((e, i) => {
                                                    let n;
                                                    if (e.swiping && e.eventData) {
                                                        if (t.timeStamp - e.start < i.swipeDuration) {
                                                            ((n = Object.assign(Object.assign({}, e.eventData), { event: t })), i.onSwiped && i.onSwiped(n));
                                                            let a = i['onSwiped'.concat(n.dir)];
                                                            a && a(n);
                                                        }
                                                    } else i.onTap && i.onTap({ event: t });
                                                    return (
                                                        i.onTouchEndOrOnMouseUp && i.onTouchEndOrOnMouseUp({ event: t }),
                                                        Object.assign(Object.assign(Object.assign({}, e), c), { eventData: n })
                                                    );
                                                });
                                            },
                                            p = (e) => {
                                                (document.removeEventListener(d, n), document.removeEventListener(u, p), _(e));
                                            },
                                            b = (e, t) => {
                                                let a = () => {};
                                                if (e && e.addEventListener) {
                                                    let r = Object.assign(Object.assign({}, l.touchEventOptions), t.touchEventOptions),
                                                        s = [
                                                            ['touchstart', i, r],
                                                            ['touchmove', n, Object.assign(Object.assign({}, r), t.preventScrollOnSwipe ? { passive: !1 } : {})],
                                                            ['touchend', _, r],
                                                        ];
                                                    (s.forEach((t) => {
                                                        let [i, n, a] = t;
                                                        return e.addEventListener(i, n, a);
                                                    }),
                                                        (a = () =>
                                                            s.forEach((t) => {
                                                                let [i, n] = t;
                                                                return e.removeEventListener(i, n);
                                                            })));
                                                }
                                                return a;
                                            },
                                            v = {
                                                ref: (t) => {
                                                    null !== t &&
                                                        e((e, i) => {
                                                            if (e.el === t) return e;
                                                            let n = {};
                                                            return (
                                                                e.el && e.el !== t && e.cleanUpTouch && (e.cleanUpTouch(), (n.cleanUpTouch = void 0)),
                                                                i.trackTouch && t && (n.cleanUpTouch = b(t, i)),
                                                                Object.assign(Object.assign(Object.assign({}, e), { el: t }), n)
                                                            );
                                                        });
                                                },
                                            };
                                        return (t.trackMouse && (v.onMouseDown = i), [v, b]);
                                    })((e) => (v.current = e(v.current, h.current)), { trackMouse: b }),
                                [b],
                            );
                            return (
                                (t = v.current),
                                (i = h.current),
                                (_ = g.current),
                                (v.current =
                                    i.trackTouch && t.el
                                        ? t.cleanUpTouch
                                            ? i.preventScrollOnSwipe !== _.preventScrollOnSwipe || i.touchEventOptions.passive !== _.touchEventOptions.passive
                                                ? (t.cleanUpTouch(), Object.assign(Object.assign({}, t), { cleanUpTouch: f(t.el, i) }))
                                                : t
                                            : Object.assign(Object.assign({}, t), { cleanUpTouch: f(t.el, i) })
                                        : (t.cleanUpTouch && t.cleanUpTouch(), Object.assign(Object.assign({}, t), { cleanUpTouch: void 0 }))),
                                x
                            );
                        }
                    },
                    792: (e, t, i) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useCallbackRef = void 0));
                        let n = i(810);
                        t.useCallbackRef = function (e) {
                            let t = (0, n.useRef)({
                                stableFn: function () {
                                    for (var e = arguments.length, i = Array(e), n = 0; n < e; n++) i[n] = arguments[n];
                                    return t.current.callback(...i);
                                },
                                callback: e,
                            });
                            return (
                                (0, n.useInsertionEffect)(() => {
                                    t.current.callback = e;
                                }),
                                t.current.stableFn
                            );
                        };
                    },
                    2458: (e, t, i) => {
                        var n;
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useComponentSwipeable = t.SwipeablePlacement = void 0));
                        let a = i(4490),
                            r = i(792);
                        !(function (e) {
                            ((e.TOP = 'top'), (e.BOTTOM = 'bottom'), (e.RIGHT = 'right'), (e.LEFT = 'left'));
                        })(n || (t.SwipeablePlacement = n = {}));
                        let s = (e) => {
                                let { ref: t, deltaY: i, deltaX: a, placement: r } = e;
                                requestAnimationFrame(() => {
                                    t.current &&
                                        ((t.current.style.willChange = 'transform'),
                                        (t.current.style.transform =
                                            r === n.TOP || r === n.BOTTOM ? 'translateY('.concat(i || 0, 'px)') : 'translateX('.concat(a || 0, 'px)')));
                                });
                            },
                            o = (e) => {
                                requestAnimationFrame(() => {
                                    e.current && ((e.current.style.transition = 'none'), (e.current.style.willChange = ''), (e.current.style.transform = ''));
                                });
                            };
                        t.useComponentSwipeable = (e) => {
                            let { ref: t, swipeableProps: i = {}, onClose: l, disableSwipe: c, placement: d, threshold: u } = e,
                                m = (0, r.useCallbackRef)(() => {
                                    l && (o(t), l());
                                }),
                                _ = (0, r.useCallbackRef)((e) => {
                                    c ||
                                        ((e) => {
                                            let { ref: t, deltaY: i, deltaX: a, placement: r } = e;
                                            switch (r) {
                                                case n.TOP:
                                                    i <= 0 && s({ ref: t, deltaY: i, deltaX: a, placement: r });
                                                    break;
                                                case n.RIGHT:
                                                    a >= 0 && s({ ref: t, deltaY: i, deltaX: a, placement: r });
                                                    break;
                                                case n.LEFT:
                                                    a <= 0 && s({ ref: t, deltaY: i, deltaX: a, placement: r });
                                                    break;
                                                default:
                                                    i >= 0 && s({ ref: t, deltaY: i, deltaX: a, placement: r });
                                            }
                                        })({ ref: t, deltaY: e.deltaY, deltaX: e.deltaX, placement: d });
                                }),
                                p = (0, r.useCallbackRef)((e) => {
                                    !c &&
                                        (((e) => {
                                            let { ref: t, deltaY: i, deltaX: a, placement: r, threshold: s = 25 } = e;
                                            if (!t.current) return !1;
                                            let o = (s / 100) * (r === n.TOP || r === n.BOTTOM ? t.current.offsetHeight : t.current.offsetWidth);
                                            switch (r) {
                                                case n.TOP:
                                                    return i < 0 && Math.abs(i) >= o;
                                                case n.RIGHT:
                                                    return a > 0 && a >= o;
                                                case n.LEFT:
                                                    return a < 0 && Math.abs(a) >= o;
                                                default:
                                                    return i > 0 && i >= o;
                                            }
                                        })({ ref: t, deltaY: e.deltaY, deltaX: e.deltaX, placement: d, threshold: u })
                                            ? l && (o(t), l())
                                            : o(t));
                                });
                            return { handlers: (0, a.useSwipeable)({ onSwiped: p, onSwiping: _, trackMouse: !0, trackTouch: !0, ...i }), onCloseCallback: m };
                        };
                    },
                    810: (e) => {
                        e.exports = b;
                    },
                },
                eo = {};
            function el(e) {
                var t = eo[e];
                if (void 0 !== t) return t.exports;
                var i = (eo[e] = { exports: {} });
                return (es[e](i, i.exports, el), i.exports);
            }
            ((el.d = (e, t) => {
                for (var i in t) el.o(t, i) && !el.o(e, i) && Object.defineProperty(e, i, { enumerable: !0, get: t[i] });
            }),
                (el.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (el.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var ec = {};
            ((() => {
                (Object.defineProperty(ec, '__esModule', { value: !0 }), (ec.usePopoverSwipeable = void 0));
                let e = el(810),
                    t = el(2458);
                ec.usePopoverSwipeable = (i) => {
                    let { ref: n, swipeableProps: a = {}, onClose: r, disableSwipe: s, placement: o, threshold: l } = i,
                        c = (0, e.useMemo)(() => {
                            switch (o) {
                                case 'top':
                                case 'top-end':
                                case 'top-start':
                                    return t.SwipeablePlacement.TOP;
                                case 'right':
                                case 'right-end':
                                case 'right-start':
                                    return t.SwipeablePlacement.RIGHT;
                                case 'left':
                                case 'left-end':
                                case 'left-start':
                                    return t.SwipeablePlacement.LEFT;
                                default:
                                    return t.SwipeablePlacement.BOTTOM;
                            }
                        }, [o]);
                    return (0, t.useComponentSwipeable)({ ref: n, swipeableProps: a, onClose: r, disableSwipe: s, placement: c, threshold: l });
                };
            })(),
                ec.__esModule);
            var ed = ec.usePopoverSwipeable,
                eu = i(78275),
                em = i(52073),
                e_ = i(34712),
                ep = i(44230),
                eb = i(90420);
            let ev = function () {
                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
                    [t, i] = (0, p.useState)(e),
                    { contentRef: n } = (0, ep.g)();
                return (
                    (0, p.useEffect)(() => {
                        let e = new ResizeObserver((e) => {
                            let [n] = e || [];
                            n && n.contentRect.height !== t && i(n.contentRect.height);
                        });
                        return (
                            n && e.observe(n),
                            () => {
                                e.disconnect();
                            }
                        );
                    }, [t, n]),
                    { contentHeight: t }
                );
            };
            var eh = i(16462),
                eg = i(24337),
                ex = i.n(eg);
            let ef = (0, _.PA)(() => {
                var e, t, i, n;
                let { formatMessage: a } = (0, v.A)(),
                    {
                        vibe: r,
                        settings: { isMobile: s },
                        vibeSettings: o,
                    } = (0, Y.g)(),
                    { screen: l, block: c } = (0, M.j)(),
                    d = null == l ? void 0 : l.pageIdForFrom,
                    { blockIdForFrom: m } = null != c ? c : {},
                    _ = (0, p.useRef)(null),
                    b = (0, p.useRef)(null),
                    h = (0, p.useRef)(null),
                    { resetContext: g } = (0, K.B)({ seeds: null != (n = null == (e = r.meta) ? void 0 : e.seeds) ? n : [], pageIdForFrom: d, blockIdForFrom: m }),
                    { contentRef: x } = (0, ep.g)(),
                    { contentHeight: f } = ev(0),
                    { state: A, setState: y, toggleFalse: E } = (0, eu.e)(!1);
                (0, p.useEffect)(
                    () => () => {
                        o.reset();
                    },
                    [o],
                );
                let j = (0, p.useMemo)(
                        () => (s ? { height: '88vh', transitionProperty: 'opacity' } : x ? { insetInlineEnd: 7, insetBlockStart: x.offsetTop + 7, height: f - 16 } : {}),
                        [f, x, s],
                    ),
                    N = !!(r.isApplying || r.isMyVibe),
                    P = (0, T.c)((e) => {
                        if (!r.isApplying) {
                            var t;
                            (_.current && (0, em.P)(e, ex().ripple, _.current), g(), null == (t = b.current) || t.focus());
                        }
                    }),
                    B = (0, p.useMemo)(() => {
                        var e, t;
                        if (
                            ((e) =>
                                !!e &&
                                e.some((e) => {
                                    let [t] = (null == e ? void 0 : e.split(':')) || [];
                                    return e === eb.M1 || (t && eb.UM.includes(t));
                                }))(null == (e = r.meta) ? void 0 : e.seeds)
                        )
                            return (null == (t = r.meta) ? void 0 : t.context)
                                ? (0, u.jsx)(k.$, {
                                      className: ex().toggleSettingsButton,
                                      size: 'm',
                                      radius: 'round',
                                      icon: (0, u.jsx)(Z.I, { variant: 'filter', size: 'xs' }),
                                      'aria-label': a({ id: 'vibe-actions.aria-label-settings' }),
                                      'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_BUTTON,
                                  })
                                : (0, u.jsx)(k.$, {
                                      className: ex().toggleSettingsButton,
                                      size: 'default',
                                      radius: 'xxxl',
                                      icon: (0, u.jsx)(Z.I, { variant: 'filter', size: 'xxs' }),
                                      'aria-label': a({ id: 'vibe-actions.aria-label-settings' }),
                                      'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_BUTTON,
                                      children: (0, u.jsx)(S.HL, {
                                          variant: 'span',
                                          type: 'controls',
                                          size: 'm',
                                          weight: 'medium',
                                          children: (0, u.jsx)(O.A, { id: 'interface-actions.configure-my-vibe' }),
                                      }),
                                  });
                    }, [a, null == (t = r.meta) ? void 0 : t.context, null == (i = r.meta) ? void 0 : i.seeds]),
                    { handlers: w } = ed({ ref: h, onClose: E, placement: 'bottom', disableSwipe: !s, swipeableProps: { preventScrollOnSwipe: !0 } });
                return (0, u.jsxs)(e_.AM, {
                    placement: s ? 'bottom' : 'right',
                    isMobile: s,
                    strategy: 'fixed',
                    transform: !1,
                    portalNode: x,
                    positionElement: x,
                    disableFloatingStyles: !s,
                    open: A,
                    onOpenChange: y,
                    style: j,
                    overlayClassName: ex().overlay,
                    popoverContentRef: h,
                    children: [
                        B,
                        (0, u.jsx)(e_.hl, {
                            className: ex().popover,
                            ref: h,
                            'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_BLOCK,
                            children: (0, u.jsxs)('div', {
                                className: ex().root,
                                children: [
                                    s && (0, u.jsx)('div', { ref: w.ref, onMouseDown: w.onMouseDown, className: ex().swipeableArea }),
                                    (0, u.jsxs)('div', {
                                        className: ex().header,
                                        children: [
                                            (0, u.jsx)(S.DZ, {
                                                variant: 'h3',
                                                size: 's',
                                                weight: 'bold',
                                                'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_TITLE,
                                                children: (0, u.jsx)(O.A, { id: 'interface-actions.my-vibe-settings' }),
                                            }),
                                            (0, u.jsxs)('div', {
                                                className: ex().actions,
                                                children: [
                                                    (0, u.jsx)(I.m_, {
                                                        offsetOptions: 4,
                                                        placement: 'left',
                                                        text: a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                        children: (0, u.jsx)(k.$, {
                                                            variant: 'outline',
                                                            radius: 'round',
                                                            size: 'xxxs',
                                                            icon: (0, u.jsx)(Z.I, { variant: 'reset', size: 'xxxs' }),
                                                            onClick: P,
                                                            disabled: !!r.isMyVibe,
                                                            'aria-hidden': !!r.isMyVibe,
                                                            'aria-disabled': N,
                                                            'aria-label': a({ id: 'interface-actions.reset-my-vibe-settings' }),
                                                            ref: _,
                                                            'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_RESET_BUTTON,
                                                        }),
                                                    }),
                                                    (0, u.jsx)(k.$, {
                                                        radius: 'round',
                                                        color: 'secondary',
                                                        size: 'xxs',
                                                        icon: (0, u.jsx)(Z.I, { variant: 'close', size: 'xxs' }),
                                                        onClick: E,
                                                        'aria-label': a({ id: 'interface-actions.close-my-vibe-settings' }),
                                                        ref: b,
                                                        'data-test-id': C.Kq.vibeSettings.VIBE_SETTINGS_CLOSE_BUTTON,
                                                    }),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, u.jsx)(eh.C, {}),
                                ],
                            }),
                        }),
                    ],
                });
            });
            var eA = i(16112),
                eC = i(56862),
                ey = i(51363),
                eT = i.n(ey);
            let eE = (0, _.PA)((e) => {
                    var t;
                    let { context: i, onResetClick: n, className: a } = e,
                        {
                            vibe: r,
                            settings: { isMobile: s },
                            experiments: o,
                        } = (0, Y.g)(),
                        { formatMessage: l } = (0, v.A)(),
                        c = (0, eA.A)(r.meta),
                        d = i && !s,
                        _ = (0, j.L)(() => {
                            var e;
                            return o.checkExperiment(X.z.WebNextVibeDescription, 'on') && (null == (e = r.meta) ? void 0 : e.isMix)
                                ? l({ id: 'vibe-actions.vibe-context' }, { type: r.meta.type, name: i })
                                : i;
                        });
                    return (0, u.jsxs)('div', {
                        className: (0, m.$)(eT().root, a),
                        children: [
                            d &&
                                (0, u.jsx)(eC.O, {
                                    size: 'm',
                                    iconSize: 'xs',
                                    withScaleAnimation: !1,
                                    isPinned: null == (t = r.meta) ? void 0 : t.isPinned,
                                    onClick: c,
                                    className: eT().pinButton,
                                }),
                            (0, u.jsx)(ef, {}),
                            i &&
                                (0, u.jsxs)('div', {
                                    className: (0, m.$)(eT().context),
                                    'data-test-id': C.e8.vibe.VIBE_CONTEXT,
                                    children: [
                                        (0, u.jsx)(S.HL, { variant: 'span', type: 'controls', size: 'm', weight: 'medium', lineClamp: 1, children: _ }),
                                        (0, u.jsx)(k.$, {
                                            className: eT().resetButton,
                                            variant: 'text',
                                            radius: 'round',
                                            withRipple: !1,
                                            icon: (0, u.jsx)(Z.I, { variant: 'close', size: 'xxs' }),
                                            onClick: n,
                                            'aria-label': ''.concat(l({ id: 'vibe-actions.reset-settings' }), ' ').concat(_),
                                            'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                        }),
                                    ],
                                }),
                        ],
                    });
                }),
                ej = 'vibe-block',
                ek = 'vibe-block-controls',
                eN = (0, _.PA)((e) => {
                    var t, i, n, a;
                    let { className: r } = e,
                        s = (0, g.useRouter)(),
                        { vibe: o, experiments: l, user: c, freeAccess: d } = (0, Y.g)(),
                        _ = (0, p.useRef)(null),
                        [b, v] = (0, E.d)(),
                        { screen: h, block: x } = (0, M.j)(),
                        f = null == h ? void 0 : h.pageIdForFrom,
                        { blockIdForFrom: A } = null != x ? x : {},
                        {
                            openPaymentWidgetModal: y,
                            isShimmerActive: T,
                            isShimmerVisible: j,
                            mainText: k,
                            mainTextA11y: N,
                            additionText: P,
                        } = (0, U.D)({ storeName: 'music', isEnabled: d.isVibeStartRestricted, offerElement: { element: b, intersectionPropertyId: ek } }),
                        { isIntersecting: I } = null != (n = (0, R.BL)([_], { preflightCheck: !1 }, !_.current)[ej]) ? n : {},
                        B = (0, H.N)().get(z.QG),
                        {
                            isVibeContext: w,
                            isPlaying: L,
                            togglePlay: D,
                            resetContext: F,
                            // for PulseSync: BEGIN access native wave playback by seed
                            playSeeds: pulseSyncPlaySeeds,
                            // for PulseSync: END access native wave playback by seed
                        } = (0, K.B)({ seeds: null != (a = null == (t = o.meta) ? void 0 : t.seeds) ? a : [], pageIdForFrom: f, blockIdForFrom: A }),
                        Z = l.checkExperiment(X.z.WebNextDisableVibeSettings, 'on') || d.isVibeStartRestricted || !c.isAuthorized,
                        J = (0, p.useCallback)(() => {
                            w ? F() : o.vibeResetLoadingState !== G.G.PENDING && o.vibeReset();
                        }, [w, o, F]),
                        Q = (0, p.useCallback)(() => {
                            if (!c.isAuthorized) {
                                if (!B.authorizationUrl) return;
                                s.push(B.authorizationUrl);
                                return;
                            }
                            d.isVibeStartRestricted && y();
                        }, [c.isAuthorized, B.authorizationUrl, s, d.isVibeStartRestricted, y]),
                        ee = (0, p.useCallback)(
                            (e) => {
                                (e.stopPropagation(), e.preventDefault(), Q());
                            },
                            [Q],
                        ),
                        et = (0, p.useCallback)(() => {
                            if (d.isVibeStartRestricted || !c.isAuthorized) return void Q();
                            D();
                        }, [d.isVibeStartRestricted, c.isAuthorized, D, Q]),
                        ei = (0, p.useMemo)(
                            () =>
                                l.checkExperiment(X.z.WebNextShaderFallbackEnabled, 'on')
                                    ? (0, u.jsx)(V, { className: er().vibeAnimation })
                                    : (0, u.jsx)(W, { isIntersecting: I, className: er().vibeAnimation }),
                            [l, I],
                        ),
                        ea = (0, p.useMemo)(() => (0, u.jsx)($.H, { size: 'l', className: er().button }), []);
                    return (
                        (
                        // for PulseSync WebHost: BEGIN expose native wave playback by seed to the addon API
                        (0, p.useEffect)(() => {
                            if (!window.pulsesyncApi) return;
                            let e = function () {
                                let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                                    t = Array.isArray(null == e ? void 0 : e.seeds) ? e.seeds : 'string' == typeof (null == e ? void 0 : e.seed) ? [e.seed] : [],
                                    i = t.filter((e) => 'string' == typeof e && e.length > 0);
                                if (i.length > 0) {
                                    if (d.isVibeStartRestricted || !c.isAuthorized) return void Q();
                                    pulseSyncPlaySeeds(i);
                                    return;
                                }
                                et();
                            };
                            return (
                                (window.pulsesyncApi.playVibeNative = e),
                                () => {
                                    window.pulsesyncApi && window.pulsesyncApi.playVibeNative === e && delete window.pulsesyncApi.playVibeNative;
                                }
                            );
                        }, [d.isVibeStartRestricted, c.isAuthorized, et, Q, pulseSyncPlaySeeds]),
                        // for PulseSync WebHost: END expose native wave playback by seed to the addon API
                        (0, p.useEffect)(
                            () => () => {
                                o.reset();
                            },
                            [o],
                        ),
                        c.isAuthorized && o.isNeededToLoad && (0, p.use)(o.getLastVibe()),
                        (0, u.jsxs)('div', {
                            className: (0, m.$)(er().root, { [er().root_freemium]: d.isVibeStartRestricted || !c.isAuthorized }, r),
                            ref: _,
                            'data-intersection-property-id': ej,
                            'data-test-id': C.e8.vibe.VIBE_BLOCK,
                            children: [
                                ei,
                                (0, u.jsxs)('div', {
                                    className: er().controls,
                                    onClick: ee,
                                    ref: v,
                                    'data-intersection-property-id': ek,
                                    children: [
                                        (0, u.jsx)(en, {
                                            className: er().playButton,
                                            isPlaying: L,
                                            ariaDisabled: d.isVibeStartRestricted || !c.isAuthorized,
                                            onClick: et,
                                        }),
                                        !Z && (0, u.jsx)(eE, { className: er().settingsButton, context: null == (i = o.meta) ? void 0 : i.context, onResetClick: J }),
                                        (d.isVibeStartRestricted || !c.isAuthorized) &&
                                            (0, u.jsx)(S.HL, {
                                                className: er().subscriptionText,
                                                variant: 'div',
                                                size: 'l',
                                                'data-test-id': C.e8.vibe.MY_VIBE_SUBSCRIPTION_TEXT,
                                                children: (0, u.jsx)(O.A, { id: 'vibe-freemium.available-in-plus', values: { br: (0, u.jsx)('br', {}) } }),
                                            }),
                                        !c.isAuthorized && ea,
                                        c.isAuthorized &&
                                            d.isVibeStartRestricted &&
                                            (0, u.jsx)(q.b, {
                                                isShimmerActive: T,
                                                isShimmerVisible: j,
                                                onClick: y,
                                                mainText: k,
                                                ariaLabel: N,
                                                additionText: P,
                                                className: er().button,
                                                'data-test-id': C.e8.vibe.MY_VIBE_SUBSCRIPTION_BUTTON,
                                            }),
                                    ],
                                }),
                            ],
                        }))
                    );
                });
            eN.displayName = 'VibeBlock';
            var eP = i(20129),
                eI = i(53301),
                eS = i(67858),
                eB = i(69630),
                ew = i(44318),
                eO = i(38501),
                eM = i(2946),
                eR = i(44450),
                eL = i(26e3),
                eV = i(40210),
                eW = i(64284),
                eD = i(86535),
                eF = i(98427),
                eU = i(37670),
                ez = i(83210),
                eH = i(78940),
                eK = i(8655),
                eY = i(69704),
                eX = i(34303),
                eG = i(43522),
                eq = i(86790),
                e$ = i(60266),
                eZ = i(66522),
                eJ = i.n(eZ),
                eQ = i(23248),
                e0 = i(67618),
                e1 = i(45149),
                e2 = i(83295),
                e8 = i(65453);
            !(function (e) {
                ((e.EVERY_SHOW = 'every_show'), (e.ONCE_PER_SESSION = 'once_per_session'));
            })(n || (n = {}));
            var e5 = i(35948),
                e9 = i(92867);
            !(function (e) {
                ((e.ONCE = 'once'), (e.LOOP = 'loop'));
            })(a || (a = {}));
            var e6 = i(35402);
            let e4 = (e) => {
                let { animation: t, className: i, onStart: n } = e,
                    [r, s] = (0, p.useState)(null),
                    [o, l] = (0, p.useState)(!1),
                    [c, d] = (0, p.useState)(!1);
                return ((0, p.useEffect)(() => {
                    if (!r) return;
                    let e = !1,
                        i = !1,
                        s = () => {
                            e || ((e = !0), r.play());
                        },
                        o = () => {
                            e && !i && ((i = !0), n());
                        },
                        c = () => l(!0),
                        u = () => {
                            t.repeatMode !== a.LOOP && d(!0);
                        };
                    return (
                        r.addEventListener('load', s),
                        r.addEventListener('render', o),
                        r.addEventListener('complete', u),
                        r.addEventListener('loadError', c),
                        r.addEventListener('renderError', c),
                        r.isLoaded && s(),
                        () => {
                            (r.removeEventListener('load', s),
                                r.removeEventListener('render', o),
                                r.removeEventListener('complete', u),
                                r.removeEventListener('loadError', c),
                                r.removeEventListener('renderError', c));
                        }
                    );
                }, [t.repeatMode, r, n]),
                o || c)
                    ? null
                    : (0, u.jsx)(e6.j, { src: t.url, loop: t.repeatMode === a.LOOP, autoplay: !1, dotLottieRefCallback: s, className: i });
            };
            var e7 = i(78991),
                e3 = i.n(e7);
            let te = (e) => {
                var t, i;
                let { content: a, isVisible: r } = e,
                    { formatMessage: s } = (0, v.A)(),
                    o = (0, e0.S)(),
                    l = a.action.weblink,
                    c = a.cover.animation,
                    d = null == (t = a.label) ? void 0 : t.text,
                    m = null == (i = a.label) ? void 0 : i.color,
                    _ = (0, eH.Z)(l),
                    {
                        buttonRef: b,
                        isAnimationActive: h,
                        handleAnimationStart: g,
                    } = ((e, t) => {
                        let { entryPoint: i } = (0, Y.g)().main,
                            a = (0, p.useRef)(null),
                            [r, s] = (0, p.useState)(!1),
                            [o, l] = (0, p.useState)(!1),
                            [c, d] = (0, p.useState)(null),
                            u = (0, e9.U)(e5.x),
                            m = null == e ? void 0 : e.url,
                            _ = (null == e ? void 0 : e.launchPolicy) === n.ONCE_PER_SESSION;
                        ((0, p.useEffect)(() => {
                            let e = a.current;
                            if (!e) return;
                            if ('undefined' == typeof IntersectionObserver) return void s(!0);
                            let t = new IntersectionObserver((e) => {
                                let [t] = e;
                                return s(!!(null == t ? void 0 : t.isIntersecting));
                            });
                            return (t.observe(e), () => t.disconnect());
                        }, []),
                            (0, p.useEffect)(() => {
                                let e = () => l(!document.hidden);
                                return (e(), document.addEventListener('visibilitychange', e), () => document.removeEventListener('visibilitychange', e));
                            }, []));
                        let b = !!(m && t && r && o && !u);
                        (0, p.useEffect)(() => {
                            if (!b || !m) return void d(null);
                            d(_ && i.checkIsAnimationPlayed(m) ? null : m);
                        }, [m, b, i, _]);
                        let v = (0, T.c)(() => {
                            m && _ && i.markAnimationPlayed(m);
                        });
                        return { buttonRef: a, isAnimationActive: !!(e && c === m), handleAnimationStart: v };
                    })(c, r),
                    f = (0, e1.D)({ enabled: r }),
                    A = (0, e2.S)([b, f]),
                    y = c && h,
                    E = (0, T.c)((e) => {
                        (o({ to: x.AppScreen.SlidesScreen }), 0 !== e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.preventDefault(), _(e)));
                    });
                return (0, u.jsxs)(e8.N, {
                    ref: A,
                    href: l,
                    onClick: E,
                    className: e3().root,
                    'aria-label': d || s({ id: 'interface-actions.more-details' }),
                    'data-test-id': C.Kq.mainPageEntryPoint.MAIN_PAGE_ENTRY_POINT_BUTTON,
                    children: [
                        d &&
                            (0, u.jsx)(S.HL, {
                                className: e3().caption,
                                lineClamp: 3,
                                size: 'm',
                                variant: 'span',
                                weight: 'bold',
                                style: m ? { color: m } : void 0,
                                children: d,
                            }),
                        (0, u.jsxs)('div', {
                            className: e3().imageContainer,
                            children: [
                                (0, u.jsx)('div', {
                                    className: e3().imageContent,
                                    children: (0, u.jsx)(N._V, { className: e3().image, fit: 'cover', src: a.cover.image.url, withAvatarReplace: !0 }),
                                }),
                                y && (0, u.jsx)(e4, { animation: c, className: e3().animation, onStart: g }, c.url),
                            ],
                        }),
                    ],
                });
            };
            var tt = i(67174),
                ti = i(93135),
                tn = i.n(ti);
            let ta = (e) => {
                    let { href: t, imageSrc: i, children: n, className: a } = e,
                        r = (0, eH.Z)(t);
                    return (0, u.jsxs)(e8.N, {
                        onClick: r,
                        className: (0, m.$)(tn().root, a),
                        children: [
                            (0, u.jsx)(S.HL, { className: tn().caption, lineClamp: 3, size: 'm', variant: 'span', weight: 'bold', children: n }),
                            (0, u.jsx)('div', {
                                className: tn().imageContainer,
                                children: (0, u.jsx)(N._V, { className: tn().image, fit: 'cover', src: i, withAvatarReplace: !0 }),
                            }),
                        ],
                    });
                },
                tr = (0, tt.u)('/slides/special/:campaignId', { params: { campaignId: 'summer_2026' } }).href,
                ts = (0, _.PA)(() => {
                    let { main: e, words: t } = (0, Y.g)(),
                        { content: i, withEntryPointContent: n } = e.entryPoint,
                        a = n ? i : null;
                    if (a) {
                        var r, s;
                        let e = null != (s = null == (r = a.label) ? void 0 : r.text) ? s : '';
                        return (0, u.jsx)(A.F, {
                            blockId: e,
                            blockType: x.EntityTypes.WaveScreenEntryPoint,
                            blockPosX: 1,
                            blockPosY: 1,
                            objectsCount: 0,
                            children: (0, u.jsx)(eQ.B, {
                                objectType: x.DomainObjectType.Link,
                                objectId: '',
                                objectPosX: 1,
                                objectPosY: 1,
                                children: (0, u.jsx)(te, { content: a, isVisible: !t.bigCardPanel.isOpened }),
                            }),
                        });
                    }
                    return (0, u.jsx)(ta, {
                        href: tr,
                        imageSrc: 'avatars.mds.yandex.net/get-music-misc/70850/img.6a7d54bea0c2131932ceea77/orig',
                        children: (0, u.jsx)(O.A, { id: 'page.summer_2026_title' }),
                    });
                });
            var to = i(15816),
                tl = i(57496),
                tc = i(4638),
                td = i(94854),
                tu = i(59717),
                tm = i(86200),
                t_ = i(8641),
                tp = i(37173),
                tb = i(5407),
                tv = i(91467),
                th = i(51318),
                tg = i(17071),
                tx = i(38860),
                tf = i(9630),
                tA = i(33355),
                tC = i(52726),
                ty = i(35262),
                tT = i(49738),
                tE = i(63955),
                tj = i(16704),
                tk = i(5915),
                tN = i(24437),
                tP = i(29008),
                tI = i(91292),
                tS = i(92633),
                tB = i.n(tS);
            let tw = 'https://avatars.mds.yandex.net/get-music-misc/29541/img.698c9ec84f02b819695579e7/orig',
                tO = (0, _.PA)((e) => {
                    let { album: t, className: i, playButton: n } = e,
                        {
                            sonataState: a,
                            fullscreenPlayer: r,
                            settings: { isMobile: s },
                        } = (0, Y.g)(),
                        { formatMessage: o } = (0, v.A)(),
                        l = (0, tf.e)(),
                        c = (0, td.D)(),
                        d = (0, e0.S)(),
                        _ = (0, tP.r)(null == t ? void 0 : t.type),
                        p = (null == t ? void 0 : t.title) ? ''.concat(_, ' ').concat(t.title) : _,
                        b = a.entityMeta,
                        h = (0, T.c)((e) => {
                            (e.stopPropagation(),
                                (0, em.P)(e, tB().ripple),
                                null == l || l.moveForward(),
                                c({ actionType: x.ActionType.Skip, userInteractionType: x.UserInteractionType.Tap }));
                        }),
                        g = (0, T.c)((e) => {
                            (e.stopPropagation(),
                                (0, em.P)(e, tB().ripple),
                                null == l || l.moveBackward(),
                                c({ actionType: x.ActionType.Backskip, userInteractionType: x.UserInteractionType.Tap }));
                        }),
                        f = (0, T.c)(() => {
                            a.isGenerativeContext || (r.showFullscreenPlayerModal(), d({ to: x.AppScreen.PlayerScreen }));
                        }),
                        A = (0, j.L)(() => {
                            if (b) return a.isGenerativeContext ? b.coverUri || tw : (null == t ? void 0 : t.coverUri) || tw;
                        }),
                        y = (0, T.c)(() => {
                            d({ to: x.AppScreen.AlbumScreen });
                        }),
                        E = (0, j.L)(() => {
                            var e, i, r, o;
                            return A
                                ? !s && (null == t ? void 0 : t.url)
                                    ? (0, u.jsx)(tI.N, {
                                          className: tB().link,
                                          href: t.url,
                                          'aria-label': p,
                                          onClick: y,
                                          children: (0, u.jsx)(
                                              N._V,
                                              {
                                                  src: A,
                                                  className: (0, m.$)(tB().cover, {
                                                      [tB().cover_hiddenOnCompactPause]: !!n,
                                                      [tB().cover_generative]: a.isGenerativeContext,
                                                  }),
                                                  fit: 'cover',
                                                  size: 400,
                                                  withAvatarReplace: !0,
                                                  alt: p,
                                                  'aria-hidden': !0,
                                              },
                                              null != (o = null == (e = a.entityMeta) ? void 0 : e.idWithContext) ? o : 'default',
                                          ),
                                      })
                                    : (0, u.jsx)(
                                          N._V,
                                          {
                                              src: A,
                                              className: (0, m.$)(tB().cover, { [tB().cover_hiddenOnCompactPause]: !!n, [tB().cover_generative]: a.isGenerativeContext }),
                                              onClick: f,
                                              fit: 'cover',
                                              size: 400,
                                              withAvatarReplace: !0,
                                              alt: p,
                                              'aria-hidden': !0,
                                          },
                                          null != (r = null == (i = a.entityMeta) ? void 0 : i.idWithContext) ? r : 'default',
                                      )
                                : null;
                        });
                    return (0, u.jsxs)('div', {
                        className: (0, m.$)(tB().root, i),
                        'aria-label': a.isGenerativeContext ? void 0 : p,
                        children: [
                            !a.isGenerativeContext &&
                                s &&
                                (0, u.jsx)(k.$, {
                                    className: (0, m.$)(tB().button, tB().button_backward),
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canMoveBackward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': o({ id: 'player-actions.previous-track' }),
                                    icon: (0, u.jsx)(Z.I, { variant: 'previous', size: 'xs' }),
                                    onClick: g,
                                    'data-test-id': C.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                }),
                            (0, u.jsxs)('div', {
                                className: tB().coverContainer,
                                'data-test-id': C.e8.player.VIBE_ALBUM_COVER,
                                children: [E, n && (0, u.jsx)('div', { className: tB().playButtonContainer, children: n })],
                            }),
                            !a.isGenerativeContext &&
                                s &&
                                (0, u.jsx)(k.$, {
                                    className: (0, m.$)(tB().button, tB().button_forward),
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !a.canMoveForward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': o({ id: 'player-actions.next-track' }),
                                    icon: (0, u.jsx)(Z.I, { variant: 'next', size: 'xs' }),
                                    onClick: h,
                                    'data-test-id': C.Kq.sonata.NEXT_TRACK_BUTTON,
                                }),
                        ],
                    });
                });
            var tM = i(28692),
                tR = i(19934),
                tL = i(7023),
                tV = i(27397),
                tW = i(36361),
                tD = i(33139),
                tF = i(33145),
                tU = i(9618),
                tz = i(98953),
                tH = i(32721),
                tK = i(18130),
                tY = i(34979);
            let tX = (0, _.PA)((e) => {
                let { className: t, trackId: i, albumId: n } = e,
                    { track: a } = (0, Y.g)(),
                    r = (0, T.c)(() => {
                        a.open({ trackId: i, albumId: n });
                    });
                return (0, u.jsx)(tR.Dr, {
                    className: t,
                    onClick: r,
                    icon: (0, u.jsx)(Z.I, { variant: 'note', size: 'xxs' }),
                    'data-test-id': C.Kq.track.TRACK_CONTEXT_MENU_NAVIGATE_TO_TRACK,
                    children: (0, u.jsx)(O.A, { id: 'interface-actions.navigate-to-track' }),
                });
            });
            var tG = i(74064),
                tq = i(81066),
                t$ = i(39185),
                tZ = i(96046),
                tJ = i.n(tZ);
            let tQ = (0, _.PA)((e) => {
                var t, i, n;
                let { className: a } = e,
                    r = (0, tf.e)(),
                    { formatMessage: s } = (0, v.A)(),
                    o = null != (t = null == r ? void 0 : r.state.playerState.speed.value) ? t : 1,
                    l = null != (i = t$.f_[o]) ? i : 0,
                    [c, d] = (0, p.useState)(l),
                    _ = null != (n = t$.pp[c]) ? n : 1,
                    b = (0, T.c)(() => {
                        var e;
                        let t = (c + 1) % t$.pp.length;
                        (d(t), null == r || r.setSpeed(Number(null != (e = t$.pp[t]) ? e : 1)));
                    });
                return (
                    (0, p.useEffect)(() => {
                        let e =
                            null == r
                                ? void 0
                                : r.state.playerState.speed.onChange(() => {
                                      var e;
                                      let t = r.state.playerState.speed.value;
                                      d(null != (e = t$.f_[t]) ? e : 0);
                                  });
                        return () => {
                            null == e || e();
                        };
                    }, [r]),
                    (0, u.jsxs)(tR.Dr, {
                        className: (0, m.$)(tJ().root, a),
                        onClick: b,
                        'aria-label': s({ id: 'interface-actions.speed' }, { speed: _ }),
                        isSubMenu: !0,
                        'data-test-id': C.S7.CONTEXT_MENU_SPEED_BUTTON,
                        children: [(0, u.jsx)(O.A, { id: 'player-actions.video-speed' }), (0, u.jsx)(Z.I, { variant: (0, t$.CU)(_, !1), size: 'l', className: tJ().icon })],
                    })
                );
            });
            var t0 = i(60492),
                t1 = i.n(t0);
            let t2 = (0, _.PA)((e) => {
                let { onCloseMenu: t } = e,
                    { user: i, sonataState: n, fullscreenPlayer: a } = (0, Y.g)(),
                    { formatMessage: r } = (0, v.A)(),
                    s = (0, e0.S)(),
                    o = null !== n.entityMeta,
                    l = !i.isAuthorized,
                    c = (0, T.c)(() => {
                        (a.showPlayQueue(), s({ to: x.AppScreen.PlayerScreen }), t());
                    }),
                    d = (0, p.useCallback)(
                        (e) => {
                            let { isPopoverEnabled: t } = e;
                            return (0, u.jsx)(tR.Dr, {
                                'aria-label': r({ id: 'interface-actions.open-play-queue' }),
                                onClick: c,
                                disabled: !o || t,
                                icon: (0, u.jsx)(Z.I, { variant: 'playQueue', size: 'xxs' }),
                                'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_PLAY_QUEUE_ITEM,
                                children: (0, u.jsx)(O.A, { id: 'interface-actions.open-play-queue' }),
                            });
                        },
                        [r, o, c],
                    );
                return (0, u.jsx)(tE.Z, { isNested: !0, isEnabled: l, placement: 'right', textVariant: 'openQueue', renderChildren: d });
            });
            var t8 = i(51147),
                t5 = i.n(t8);
            let t9 = (0, _.PA)((e) => {
                var t, i, n, a, r, s, o, l;
                let { buttonClassName: c } = e,
                    { sonataState: d, advert: _, fullscreenPlayer: p, quality: b, vibe: h, user: g, experiments: f } = (0, Y.g)(),
                    { formatMessage: A } = (0, v.A)(),
                    y = (0, tW.e)(),
                    E = (0, tV.A)(),
                    N = (0, eA.A)(h.meta),
                    { state: P, setState: I, toggleFalse: S } = (0, eu.e)(!1),
                    B = (0, e0.S)(),
                    w = (0, td.D)(),
                    M = d.entityMeta,
                    R = (0, T.c)((e) => {
                        I(e);
                    }),
                    L = (0, T.c)(() => {
                        (b.modal.open(), S());
                    }),
                    V = (0, T.c)(() => {
                        (p.showSyncLyrics(), B({ to: x.AppScreen.PlayerScreen }), S());
                    }),
                    W = (0, T.c)(() => {
                        (y(d), w({ actionType: x.ActionType.ChangeShuffle, userInteractionType: x.UserInteractionType.Tap }));
                    }),
                    D = (0, T.c)(() => {
                        (E(d), w({ actionType: x.ActionType.ChangeRepeatSettings, userInteractionType: x.UserInteractionType.Tap }));
                    }),
                    F = (0, T.c)(() => {
                        (N(), S());
                    }),
                    U = (0, T.c)((e) => {
                        ((0, em.P)(e, t1().ripple), L());
                    }),
                    z = (0, tb.P)(),
                    { shouldShowBuySubscriptionModal: H, showBuySubscriptionModal: G } = (0, tU.q)(),
                    { isPlaying: q, togglePlay: $ } = (0, K.B)({
                        seeds: null != (s = null == M ? void 0 : M.seeds) ? s : [],
                        pageIdForFrom: eF.b.RADIO,
                        blockIdForFrom: ''.concat(eW.U.TRACK, '-').concat(null == M ? void 0 : M.id),
                        parentContextId: (null == M || null == (t = M.mainAlbum) ? void 0 : t.id)
                            ? ''.concat(null == M ? void 0 : M.mainAlbum.id, ':').concat(null == M ? void 0 : M.id)
                            : null == M
                              ? void 0
                              : M.entityId,
                    }),
                    J = (0, T.c)(() => {
                        if (H && g.isAuthorized) return void G();
                        !z() && (q || $());
                    }),
                    Q = d.repeatMode === tM.pM.ONE ? 'repeat_one' : 'repeat',
                    ee = d.repeatMode !== tM.pM.NONE,
                    et = d.shuffle,
                    ei = p.isSyncLyricsMode,
                    en = !!(null == (i = h.meta) ? void 0 : i.isPinned),
                    ea = f.checkExperiment(X.z.WebNextWaveLikesAndShares, 'on') && (null == (n = h.meta) ? void 0 : n.isLikeEnabled),
                    er = !!(h.isMyVibe || h.isShuffleVibe || ea),
                    es = f.checkExperiment(X.z.WebNextProductWithoutRecommendation, 'on'),
                    eo = !es && !!h.meta && d.isVibeContext && !er,
                    el = d.canSpeed && ((null == M ? void 0 : M.isNonMusic) || (null == M || null == (a = M.mainAlbum) ? void 0 : a.isNonMusic)),
                    ec = !es && (null == M ? void 0 : M.isNonUserGenerated) && !(null == (r = M.mainAlbum) ? void 0 : r.isNonMusic),
                    ed = (null == M ? void 0 : M.albumId) ? '/album/:albumId/track/:trackId' : '/track/:trackId',
                    { shareLink: e_, pathname: ep } = (0, tK.b)(ed, {
                        params: { albumId: null != (o = null == M ? void 0 : M.albumId) ? o : '', trackId: null != (l = null == M ? void 0 : M.id) ? l : '' },
                    }),
                    eb = (0, j.L)(() => {
                        var e, t;
                        if (M)
                            return {
                                variant: tz.Y.TRACK,
                                id: M.id,
                                title: M.title,
                                path: ep,
                                trackArtistName: null == (e = M.mainArtist) ? void 0 : e.name,
                                trackArtistId: null == (t = M.mainArtist) ? void 0 : t.id,
                                trackAlbumId: M.albumId,
                            };
                    }),
                    // for PulseSync: BEGIN track download filename and desktop download action
                    pulseSyncTrackDownloadName = (0, j.L)(() => {
                        let e = (M?.artists || [])
                            .map((e) => e.name)
                            .filter(Boolean)
                            .join(', ');
                        return [e, M?.title].filter(Boolean).join(' — ');
                    }),
                    pulseSyncDownloadTrackToFile = (0, T.c)(() => {
                        (M?.id && window.musicDesktop?.pulsesync.downloads.track?.(M.id, pulseSyncTrackDownloadName), S());
                    }),
                    // for PulseSync: END track download filename and desktop download action
                    ev = ''.concat(A({ id: 'interface-actions.open-sync-lyrics' }), ' ').concat(A({ id: 'warning-messages.can-break-accessibility' })),
                    eh = (0, j.L)(() => {
                        let e = [];
                        return (el && e.push((0, u.jsx)(tQ, {}, 'speed')), e.length > 0 && e.push((0, u.jsx)('div', { className: t5().divider }, 'speed-divider')), e);
                    }),
                    eg = (0, j.L)(() => {
                        let e = [];
                        return (
                            eo &&
                                e.push(
                                    (0, u.jsx)(
                                        tR.Dr,
                                        {
                                            onClick: F,
                                            icon: (0, u.jsx)(Z.I, { variant: en ? 'pin_filled' : 'pin', size: 'xxs' }),
                                            'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_PIN_ITEM,
                                            children: en
                                                ? (0, u.jsx)(O.A, { id: 'interface-actions.unpin-my-vibe' })
                                                : (0, u.jsx)(O.A, { id: 'interface-actions.pin-my-vibe' }),
                                        },
                                        'pin',
                                    ),
                                ),
                            ec && e.push((0, u.jsx)(tq.C, { variant: tH.I.TRACK, onClick: J, disabled: !g.isAuthorized, onOpenMenuChange: R }, 'vibe')),
                            e.length > 0 && e.push((0, u.jsx)('div', { className: t5().divider }, 'top-divider')),
                            e
                        );
                    }),
                    ex = (0, j.L)(() => {
                        let e = [];
                        if (M) {
                            var t, i, n, a, r;
                            // for PulseSync: BEGIN download-to-file action in the wave track menu
                            (e.push(
                                (0, u.jsx)(
                                    tR.Dr,
                                    {
                                        onClick: pulseSyncDownloadTrackToFile,
                                        disabled: !M.id,
                                        icon: (0, u.jsx)(Z.I, { variant: 'download', size: 'xxs' }),
                                        children: 'Скачать в файл',
                                    },
                                    'download-to-file',
                                ),
                            ),
                                e.push((0, u.jsx)(tF.$, { track: M }, 'add-to-playlist')),
                                eb && M.isNonUserGenerated && e.push((0, u.jsx)(tG.H, { shareLink: e_, entityMeta: eb }, 'share')),
                                M.isNonUserGenerated &&
                                    M.isTrackMusic &&
                                    (null == (t = M.mainAlbum) ? void 0 : t.id) &&
                                    e.push((0, u.jsx)(tX, { trackId: M.id, albumId: M.mainAlbum.id }, 'navigate-to-track')),
                                M.isNonUserGenerated &&
                                    (M.albums.length || M.mainAlbum) &&
                                    (null == (i = M.mainAlbum) ? void 0 : i.url) &&
                                    e.push((0, u.jsx)(tY.f, { albumUrl: M.mainAlbum.url, albumType: M.mainAlbum.type, trackType: M.type }, 'navigate-to-album')),
                                M.isNonUserGenerated &&
                                    (null == (n = M.artists) ? void 0 : n.length) &&
                                    ((null == (a = M.mainAlbum) ? void 0 : a.isAudiobook) ||
                                        (null == (r = M.mainAlbum) ? void 0 : r.isAlbum) ||
                                        M.isTrackAudiobook ||
                                        M.isTrackMusic) &&
                                    e.push((0, u.jsx)(tD.o, { artists: M.artists }, 'navigate-to-artist')));
                            // for PulseSync: END download-to-file action in the wave track menu
                        }
                        return (e.length > 0 && e.unshift((0, u.jsx)('div', { className: t5().divider }, 'bottom-divider')), e);
                    });
                return d.isGenerativeContext
                    ? (0, u.jsx)(k.$, {
                          className: c,
                          radius: 'round',
                          size: 'xxxs',
                          variant: 'text',
                          withRipple: !1,
                          onClick: U,
                          'aria-label': A({ id: 'player-actions.audio-quality' }),
                          icon: (0, u.jsx)(Z.I, { variant: 'settings', size: 'xs' }),
                      })
                    : (0, u.jsxs)(tR.W1, {
                          placement: 'top',
                          offsetOptions: 10,
                          open: P,
                          onOpenChange: R,
                          variant: 'text',
                          icon: (0, u.jsx)(Z.I, { variant: 'more', size: 'xs' }),
                          radius: 'xxxl',
                          className: c,
                          ariaLabel: A({ id: 'interface-actions.context-menu' }),
                          containerDataTestId: C.e8.player.VIBE_CONTEXT_MENU,
                          'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_BUTTON,
                          children: [
                              eg,
                              eh,
                              d.canShuffle &&
                                  (0, u.jsx)(tR.Dr, {
                                      'aria-label': A({ id: 'player-actions.shuffle' }),
                                      onClick: W,
                                      icon: (0, u.jsx)(Z.I, { variant: 'shuffle', size: 'xxs' }),
                                      className: (0, m.$)({ [t5().item_active]: et }),
                                      isSubMenu: !0,
                                      'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_SHUFFLE_ITEM,
                                      children: (0, u.jsx)(O.A, { id: 'player-actions.mix' }),
                                  }),
                              d.canChangeRepeatMode &&
                                  (0, u.jsx)(tR.Dr, {
                                      'aria-label': (0, tL.z)(d.repeatMode, A),
                                      onClick: D,
                                      icon: (0, u.jsx)(Z.I, { variant: Q, size: 'xxs' }),
                                      className: (0, m.$)({ [t5().item_active]: ee }),
                                      isSubMenu: !0,
                                      'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_REPEAT_ITEM,
                                      children: (0, u.jsx)(O.A, { id: 'player-actions.repeat-action' }),
                                  }),
                              !d.isGenerativeContext &&
                                  !_.isAdvertShown &&
                                  // for PulseSync: BEGIN include fallback results in wave synchronized lyrics availability
                                  ((null == M ? void 0 : M.isSyncLyricsAvailable) ||
                                      (null == M ? void 0 : M.isSyncLyricsAvailableWithOfflineFeature) ||
                                      (null == M ? void 0 : M.hasSyncLyrics) ||
                                      ((null == M ? void 0 : M.id) && p.syncLyrics.hasLyricsForTrack(M.id))) &&
                                  // for PulseSync: END include fallback results in wave synchronized lyrics availability
                                  (0, u.jsx)(tR.Dr, {
                                      'aria-label': ev,
                                      onClick: V,
                                      icon: (0, u.jsx)(Z.I, { variant: 'syncLyrics', size: 'xxs' }),
                                      className: (0, m.$)({ [t5().item_active]: ei }),
                                      'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_SYNC_LYRICS_ITEM,
                                      children: (0, u.jsx)(O.A, { id: 'interface-actions.open-lyrics' }),
                                  }),
                              !d.isGenerativeContext && !_.isAdvertShown && (0, u.jsx)(t2, { onCloseMenu: S }),
                              (0, u.jsx)(tR.Dr, {
                                  onClick: L,
                                  icon: (0, u.jsx)(Z.I, { variant: 'settings', size: 'xxs' }),
                                  'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_AUDIO_QUALITY_ITEM,
                                  children: (0, u.jsx)(O.A, { id: 'player-actions.audio-quality' }),
                              }),
                              ex,
                          ],
                      });
            });
            var t6 = i(55482),
                t4 = i(54112),
                t7 = i(54152),
                t3 = i(97361),
                ie = i(7147),
                it = i.n(ie),
                ii = i(54965),
                ia = i(90224),
                ir = i(73171),
                is = {
                    5881: (e, t, i) => {
                        function n() {
                            for (var e, t, i = 0, n = ''; i < arguments.length;)
                                (e = arguments[i++]) &&
                                    (t = (function e(t) {
                                        var i,
                                            n,
                                            a = '';
                                        if ('string' == typeof t || 'number' == typeof t) a += t;
                                        else if ('object' == typeof t)
                                            if (Array.isArray(t)) for (i = 0; i < t.length; i++) t[i] && (n = e(t[i])) && (a && (a += ' '), (a += n));
                                            else for (i in t) t[i] && (a && (a += ' '), (a += i));
                                        return a;
                                    })(e)) &&
                                    (n && (n += ' '), (n += t));
                            return n;
                        }
                        (i.r(t), i.d(t, { clsx: () => n, default: () => a }));
                        let a = n;
                    },
                    973: (e, t, i) => {
                        (i.r(t), i.d(t, { default: () => n }));
                        let n = {
                            root: 'MoGQRtOtKDQCJc5HZNLw',
                            marquee: 'eYOrGFuz5P6VSNQ_IgdM',
                            content: 'eY9nVaCYr1nX7vFMBaaD',
                            content_static: 'NuV8xfAyyQwIpvv3W2Gy',
                            measure: 'CapcUKn78Iu2s1O6joam',
                        };
                    },
                    1269: (e, t, i) => {
                        Object.defineProperty(t, '__esModule', { value: !0 });
                        var n = i(810),
                            a = (function (e) {
                                return e && 'object' == typeof e && 'default' in e ? e : { default: e };
                            })(n);
                        (!(function (e) {
                            if (!e) return;
                            let t = document.createElement('style');
                            (t.setAttribute('type', 'text/css'), (t.innerHTML = e), document.head.appendChild(t));
                        })(
                            '.rfm-marquee-container {\n  overflow-x: hidden;\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  width: var(--width);\n  transform: var(--transform);\n}\n.rfm-marquee-container:hover div {\n  animation-play-state: var(--pause-on-hover);\n}\n.rfm-marquee-container:active div {\n  animation-play-state: var(--pause-on-click);\n}\n\n.rfm-overlay {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n}\n.rfm-overlay::before, .rfm-overlay::after {\n  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));\n  content: "";\n  height: 100%;\n  position: absolute;\n  width: var(--gradient-width);\n  z-index: 2;\n  pointer-events: none;\n  touch-action: none;\n}\n.rfm-overlay::after {\n  right: 0;\n  top: 0;\n  transform: rotateZ(180deg);\n}\n.rfm-overlay::before {\n  left: 0;\n  top: 0;\n}\n\n.rfm-marquee {\n  flex: 0 0 auto;\n  min-width: var(--min-width);\n  z-index: 1;\n  display: flex;\n  flex-direction: row;\n  align-items: center;\n  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);\n  animation-play-state: var(--play);\n  animation-delay: var(--delay);\n  animation-direction: var(--direction);\n}\n@keyframes scroll {\n  0% {\n    transform: translateX(0%);\n  }\n  100% {\n    transform: translateX(-100%);\n  }\n}\n\n.rfm-initial-child-container {\n  flex: 0 0 auto;\n  display: flex;\n  min-width: auto;\n  flex-direction: row;\n  align-items: center;\n}\n\n.rfm-child {\n  transform: var(--transform);\n}',
                        ),
                            (t.default = n.forwardRef(function (e, t) {
                                let {
                                        style: i = {},
                                        className: r = '',
                                        autoFill: s = !1,
                                        play: o = !0,
                                        pauseOnHover: l = !1,
                                        pauseOnClick: c = !1,
                                        direction: d = 'left',
                                        speed: u = 50,
                                        delay: m = 0,
                                        loop: _ = 0,
                                        gradient: p = !1,
                                        gradientColor: b = 'white',
                                        gradientWidth: v = 200,
                                        onFinish: h,
                                        onCycleComplete: g,
                                        onMount: x,
                                        children: f,
                                    } = e,
                                    [A, C] = n.useState(0),
                                    [y, T] = n.useState(0),
                                    [E, j] = n.useState(1),
                                    [k, N] = n.useState(!1),
                                    P = n.useRef(null),
                                    I = t || P,
                                    S = n.useRef(null),
                                    B = n.useCallback(() => {
                                        if (S.current && I.current) {
                                            let e = I.current.getBoundingClientRect(),
                                                t = S.current.getBoundingClientRect(),
                                                i = e.width,
                                                n = t.width;
                                            (('up' === d || 'down' === d) && ((i = e.height), (n = t.height)),
                                                s && i && n ? j(n < i ? Math.ceil(i / n) : 1) : j(1),
                                                C(i),
                                                T(n));
                                        }
                                    }, [s, I, d]);
                                (n.useEffect(() => {
                                    if (k && (B(), S.current && I.current)) {
                                        let e = new ResizeObserver(() => B());
                                        return (
                                            e.observe(I.current),
                                            e.observe(S.current),
                                            () => {
                                                e && e.disconnect();
                                            }
                                        );
                                    }
                                }, [B, I, k]),
                                    n.useEffect(() => {
                                        B();
                                    }, [B, f]),
                                    n.useEffect(() => {
                                        N(!0);
                                    }, []),
                                    n.useEffect(() => {
                                        'function' == typeof x && x();
                                    }, []));
                                let w = n.useMemo(() => (s ? (y * E) / u : y < A ? A / u : y / u), [s, A, y, E, u]),
                                    O = n.useMemo(
                                        () =>
                                            Object.assign(Object.assign({}, i), {
                                                '--pause-on-hover': !o || l ? 'paused' : 'running',
                                                '--pause-on-click': !o || (l && !c) || c ? 'paused' : 'running',
                                                '--width': 'up' === d || 'down' === d ? '100vh' : '100%',
                                                '--transform': 'up' === d ? 'rotate(-90deg)' : 'down' === d ? 'rotate(90deg)' : 'none',
                                            }),
                                        [i, o, l, c, d],
                                    ),
                                    M = n.useMemo(() => ({ '--gradient-color': b, '--gradient-width': 'number' == typeof v ? ''.concat(v, 'px') : v }), [b, v]),
                                    R = n.useMemo(
                                        () => ({
                                            '--play': o ? 'running' : 'paused',
                                            '--direction': 'left' === d ? 'normal' : 'reverse',
                                            '--duration': ''.concat(w, 's'),
                                            '--delay': ''.concat(m, 's'),
                                            '--iteration-count': _ ? ''.concat(_) : 'infinite',
                                            '--min-width': s ? 'auto' : '100%',
                                        }),
                                        [o, d, w, m, _, s],
                                    ),
                                    L = n.useMemo(() => ({ '--transform': 'up' === d ? 'rotate(90deg)' : 'down' === d ? 'rotate(-90deg)' : 'none' }), [d]),
                                    V = n.useCallback(
                                        (e) =>
                                            [...Array(Number.isFinite(e) && e >= 0 ? e : 0)].map((e, t) =>
                                                a.default.createElement(
                                                    n.Fragment,
                                                    { key: t },
                                                    n.Children.map(f, (e) => a.default.createElement('div', { style: L, className: 'rfm-child' }, e)),
                                                ),
                                            ),
                                        [L, f],
                                    );
                                return k
                                    ? a.default.createElement(
                                          'div',
                                          { ref: I, style: O, className: 'rfm-marquee-container ' + r },
                                          p && a.default.createElement('div', { style: M, className: 'rfm-overlay' }),
                                          a.default.createElement(
                                              'div',
                                              { className: 'rfm-marquee', style: R, onAnimationIteration: g, onAnimationEnd: h },
                                              a.default.createElement(
                                                  'div',
                                                  { className: 'rfm-initial-child-container', ref: S },
                                                  n.Children.map(f, (e) => a.default.createElement('div', { style: L, className: 'rfm-child' }, e)),
                                              ),
                                              V(E - 1),
                                          ),
                                          a.default.createElement('div', { className: 'rfm-marquee', style: R }, V(E)),
                                      )
                                    : null;
                            })));
                    },
                    9097: (e, t) => {
                        var i = Symbol.for('react.transitional.element');
                        function n(e, t, n) {
                            var a = null;
                            if ((void 0 !== n && (a = '' + n), void 0 !== t.key && (a = '' + t.key), 'key' in t)) for (var r in ((n = {}), t)) 'key' !== r && (n[r] = t[r]);
                            else n = t;
                            return { $$typeof: i, type: e, key: a, ref: void 0 !== (t = n.ref) ? t : null, props: n };
                        }
                        ((t.Fragment = Symbol.for('react.fragment')), (t.jsx = n), (t.jsxs = n));
                    },
                    4377: (e, t, i) => {
                        e.exports = i(9097);
                    },
                    7497: (e, t) => {
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.useReturnValue = void 0), (t.useReturnValue = (e) => e()));
                    },
                    7956: function (e, t, i) {
                        var n =
                            (this && this.__importDefault) ||
                            function (e) {
                                return e && e.__esModule ? e : { default: e };
                            };
                        (Object.defineProperty(t, '__esModule', { value: !0 }), (t.OverflowMarquee = void 0));
                        let a = i(4377),
                            r = i(5881),
                            s = i(810),
                            o = n(i(1269)),
                            l = i(7497),
                            c = n(i(973));
                        t.OverflowMarquee = (e) => {
                            let {
                                    children: t,
                                    className: i,
                                    contentClassName: n,
                                    scrollingClassName: d,
                                    speed: u = 50,
                                    delay: m = 0,
                                    pauseOnHover: _ = !0,
                                    pauseOnClick: p = !1,
                                    loop: b = 0,
                                    direction: v = 'left',
                                    autoFill: h = !1,
                                    gradient: g = !1,
                                    gradientColor: x,
                                    gradientWidth: f,
                                    gap: A = 12,
                                    ...C
                                } = e,
                                y = (0, s.useRef)(null),
                                T = (0, s.useRef)(null),
                                [E, j] = (0, s.useState)(!1),
                                [k, N] = (0, s.useState)(!1);
                            ((0, s.useEffect)(() => {
                                let e = window.matchMedia('(prefers-reduced-motion: reduce)'),
                                    t = () => {
                                        N(e.matches);
                                    };
                                return (
                                    t(),
                                    e.addEventListener('change', t),
                                    () => {
                                        e.removeEventListener('change', t);
                                    }
                                );
                            }, []),
                                (0, s.useEffect)(() => {
                                    let e = y.current,
                                        t = T.current;
                                    if (null === e || null === t) return;
                                    let i = () => {
                                        let i = e.clientWidth,
                                            n = t.scrollWidth;
                                        if (0 === i || 0 === n) return void j(!1);
                                        j(n > i);
                                    };
                                    if ((i(), 'undefined' == typeof ResizeObserver)) return;
                                    let n = new ResizeObserver(i);
                                    return (
                                        n.observe(e),
                                        n.observe(t),
                                        () => {
                                            n.disconnect();
                                        }
                                    );
                                }, []));
                            let P = E && !k,
                                I = P && void 0 !== A ? { marginInlineEnd: ''.concat(A, 'px') } : void 0,
                                S = (0, l.useReturnValue)(() =>
                                    P
                                        ? (0, a.jsx)(o.default, {
                                              className: c.default.marquee,
                                              play: P,
                                              speed: u,
                                              delay: m / 1e3,
                                              loop: b,
                                              direction: v,
                                              autoFill: h,
                                              pauseOnHover: _,
                                              pauseOnClick: p,
                                              gradient: g,
                                              gradientColor: x,
                                              gradientWidth: f,
                                              children: (0, a.jsx)('div', { className: (0, r.clsx)(c.default.content, n), style: I, children: t }),
                                          })
                                        : (0, a.jsx)('div', { className: (0, r.clsx)(c.default.content, c.default.content_static, n), style: I, children: t }),
                                );
                            return (0, a.jsxs)('div', {
                                ref: y,
                                className: (0, r.clsx)(c.default.root, i, P && d),
                                ...C,
                                children: [(0, a.jsx)('div', { ref: T, className: (0, r.clsx)(c.default.measure, c.default.content, n), 'aria-hidden': !0, children: t }), S],
                            });
                        };
                    },
                    810: (e) => {
                        e.exports = b;
                    },
                },
                io = {};
            function il(e) {
                var t = io[e];
                if (void 0 !== t) return t.exports;
                var i = (io[e] = { exports: {} });
                return (is[e].call(i.exports, i, i.exports, il), i.exports);
            }
            ((il.d = (e, t) => {
                for (var i in t) il.o(t, i) && !il.o(e, i) && Object.defineProperty(e, i, { enumerable: !0, get: t[i] });
            }),
                (il.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
                (il.r = (e) => {
                    ('undefined' != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
                        Object.defineProperty(e, '__esModule', { value: !0 }));
                }));
            var ic = {};
            (() => {
                (Object.defineProperty(ic, 'X', { value: !0 }), (ic.W = void 0));
                var e = il(7956);
                Object.defineProperty(ic, 'W', {
                    enumerable: !0,
                    get: function () {
                        return e.OverflowMarquee;
                    },
                });
            })();
            var id = ic.W;
            ic.X;
            var iu = i(50681),
                im = i.n(iu);
            let i_ = {
                    minFontSize: 14,
                    maxFontSize: 20,
                    lineHeight: 1,
                    maxLines: 3,
                    styleVariants: [
                        { fontSize: 20, lineHeight: 1 },
                        { fontSize: 16, lineHeight: 1 },
                        { fontSize: 15, lineHeight: 16 / 15 },
                        { fontSize: 14, lineHeight: 16 / 14 },
                    ],
                },
                ip = (0, _.PA)((e) => {
                    let { children: t, className: i } = e,
                        { experiments: n } = (0, Y.g)(),
                        [a, r] = (0, E.d)(),
                        s = n.checkExperiment(X.z.WebNextMainPlayerTitle, 'on');
                    return ((0, ir.mf)(a, i_), s)
                        ? (0, u.jsx)('div', {
                              ref: r,
                              className: i,
                              'data-test-id': C.e8.player.VIBE_PLAYERBAR_TRACK_NAME,
                              children: (0, u.jsx)(S.HL, {
                                  variant: 'span',
                                  className: (0, m.$)(im().trackNameText, im().trackNameText_multiline),
                                  lineClamp: 3,
                                  children: t,
                              }),
                          })
                        : (0, u.jsx)(id, {
                              className: i,
                              scrollingClassName: im().scrollingTrackName,
                              contentClassName: im().trackNameText,
                              pauseOnHover: !1,
                              speed: 35,
                              gap: 32,
                              'data-test-id': C.e8.player.VIBE_PLAYERBAR_TRACK_NAME,
                              children: t,
                          });
                });
            var ib = i(79396),
                iv = i.n(ib);
            let ih = (0, _.PA)((e) => {
                var t, i;
                let {
                        progress: n,
                        isChangingTimecode: a,
                        shouldShowArtists: r,
                        shouldKeepMobileSpacingOnPause: s,
                        onMouseEnter: o,
                        onMouseLeave: l,
                        children: c,
                        slider: d,
                        overlay: _,
                        tooltip: p,
                        isOverlayVisible: b = !1,
                        ref: v,
                        centerDataTestId: h,
                        'data-test-id': g,
                    } = e,
                    { experiments: x, sonataState: f } = (0, Y.g)(),
                    A = f.entityMeta,
                    C = {
                        '--track-progress': ''.concat(n, '%'),
                        '--progress-transition-duration': a
                            ? '0s'
                            : ((e) => {
                                  if ('default' !== e && void 0 !== e) return 'on1' === e ? '150ms' : '0ms';
                              })(null == (t = x.getExperiment(X.z.WebNextMainPlayerAnimation)) ? void 0 : t.group),
                        '--progress-transition': a ? 'none' : void 0,
                    };
                return (0, u.jsxs)('div', {
                    ref: v,
                    className: iv().root,
                    style: C,
                    'data-test-id': g,
                    children: [
                        (0, u.jsxs)('div', {
                            className: (0, m.$)(iv().center, {
                                [iv().center_withExplicitMark]: null == A ? void 0 : A.explicitDisclaimer,
                                [iv().center_withoutExplicitMark]: !(null == A ? void 0 : A.explicitDisclaimer),
                                [iv().center_spacious]: !s,
                                [iv().center_playing]: f.isPlaying,
                                [iv().center_withTimecode]: b,
                                [iv().center_active]: !f.isGenerativeContext,
                            }),
                            onMouseEnter: o,
                            onMouseLeave: l,
                            'data-test-id': h,
                            children: [
                                (0, u.jsx)(
                                    ip,
                                    { className: iv().trackName, children: c },
                                    ''.concat(null != (i = null == A ? void 0 : A.idWithContext) ? i : 'default', '-').concat(r),
                                ),
                                (null == A ? void 0 : A.explicitDisclaimer) &&
                                    (0, u.jsx)(ia.N, {
                                        containerClassName: iv().explicitMarkContainer,
                                        getDescriptionTexts: A.getDescriptionTexts,
                                        size: 'xxxs',
                                        variant: A.explicitDisclaimer,
                                        className: iv().explicitMark,
                                        trackId: A.id,
                                    }),
                                _,
                                !f.isGenerativeContext && d,
                            ],
                        }),
                        p,
                    ],
                });
            });
            var ig = i(55842),
                ix = i.n(ig);
            let iA = (0, _.PA)((e) => {
                let { position: t, duration: i, isVisible: n, children: a, ...r } = e,
                    { sonataState: s } = (0, Y.g)(),
                    o = !!i && !s.isGenerativeContext && n,
                    l = (0, ii.E)(Math.round(t), Math.round(i)),
                    c = (0, ii.E)(Math.round(i), Math.round(i)),
                    d = (0, j.L)(() =>
                        s.isGenerativeContext
                            ? null
                            : (0, u.jsx)('span', {
                                  className: (0, m.$)(ix().timecode, { [ix().timecode_visible]: o }),
                                  'aria-hidden': !0,
                                  'data-test-id': C.e8.player.VIBE_PLAYERBAR_TIMECODE,
                                  children: ''.concat(l, ' / ').concat(c),
                              }),
                    );
                return (0, u.jsx)(ih, { ...r, isOverlayVisible: o, centerDataTestId: C.e8.player.VIBE_PLAYERBAR_TIMECODE_SLIDER, overlay: d, children: a });
            });
            var iC = i(27723),
                iy = i(761),
                iT = i(22696),
                iE = i.n(iT);
            let ij = (0, _.PA)((e) => {
                    let { position: t, duration: i, progress: n, isVisible: a, children: r, ...s } = e,
                        { sonataState: o } = (0, Y.g)(),
                        { ref: l, width: c } = (0, iy.i)(),
                        d = !!(o.entityMeta && i) && !o.isGenerativeContext,
                        _ = (0, j.L)(() =>
                            d
                                ? (0, u.jsx)(iC.u, {
                                      progress: n,
                                      position: t,
                                      duration: i,
                                      progressElementWidth: c,
                                      className: (0, m.$)(iE().timecode, { [iE().timecode_visible]: a }),
                                      'data-test-id': C.e8.player.VIBE_PLAYERBAR_TIMECODE,
                                  })
                                : null,
                        );
                    return (0, u.jsx)(ih, { ...s, ref: l, progress: n, tooltip: _, 'data-test-id': C.e8.player.VIBE_PLAYERBAR_TIMECODE_SLIDER, children: r });
                }),
                ik = (0, _.PA)((e) => {
                    var t, i;
                    let { shouldShowArtists: n, shouldShowArtistsWithTrackTitle: a, shouldKeepMobileSpacingOnPause: r } = e,
                        {
                            experiments: s,
                            sonataState: o,
                            advert: l,
                            settings: { isMobile: c },
                        } = (0, Y.g)(),
                        { formatMessage: d } = (0, v.A)(),
                        _ = (0, tf.e)(),
                        b = o.entityMeta,
                        h = null != (t = o.position) ? t : 0,
                        g = null != (i = o.duration) ? i : 0,
                        [x, f] = (0, p.useState)(null),
                        A = (0, p.useRef)(!1),
                        { state: y, toggleTrue: E, toggleFalse: k } = (0, eu.e)(!1),
                        N = A.current && null != x ? x : h,
                        P = g > 0 ? (Math.min(N, g) / g) * 100 : 0,
                        I = (0, t3.P)(N),
                        S = (0, t3.P)(g),
                        B = (0, p.useMemo)(
                            () =>
                                (0, t6.A)(() => {
                                    k();
                                }, 1e3),
                            [k],
                        ),
                        w = (0, T.c)((e, t) => {
                            l.isAdvertShown || ((A.current = !t), c && (E(), B.cancel(), B()), t ? null == _ || _.setProgress(e) : f(e));
                        }),
                        O = (0, j.L)(() => {
                            if (o.isGenerativeContext)
                                return (null == b ? void 0 : b.title)
                                    ? (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (0, u.jsx)('span', {
                                                  className: it().generativeIcon,
                                                  children: (0, u.jsx)(Z.I, {
                                                      size: 'xs',
                                                      variant: 'infinity',
                                                      'data-test-id': C.e8.player.VIBE_PLAYERBAR_NEUROMUSIC_ICON,
                                                  }),
                                              }),
                                              (0, u.jsx)('span', { className: it().generativeTitle, children: b.title }),
                                          ],
                                      })
                                    : (0, u.jsx)(Z.I, { size: 'xs', variant: 'infinity', 'data-test-id': C.e8.player.VIBE_PLAYERBAR_NEUROMUSIC_ICON });
                            let e = [],
                                t = [];
                            return (
                                b && (e.push((0, t7.X)(b.artists)), e.push('—')),
                                (null == b ? void 0 : b.title) && t.push(b.title),
                                !(null == b ? void 0 : b.isRemoved) && (null == b ? void 0 : b.version) && t.push('('.concat(b.version, ')')),
                                (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        e.length > 0 &&
                                            (n || a) &&
                                            (0, u.jsx)('span', {
                                                className: (0, m.$)(it().artists, { [it().artists_hidden]: !n, [it().artists_visibleOnCompact]: a }),
                                                children: e.join(' '),
                                            }),
                                        t.join(' '),
                                    ],
                                })
                            );
                        }),
                        M = (0, u.jsx)(t4.A, {
                            className: it().slider,
                            'aria-label': d({ id: 'player-actions.timecode-control' }),
                            'aria-valuetext': ''.concat(I, ' / ').concat(S),
                            disabled: !b || l.isAdvertShown,
                            onChange: w,
                            onFocus: E,
                            onBlur: k,
                            maxValue: Math.round(g),
                            mode: 'deferred',
                            value: Math.round(N),
                            showThumbVariant: 'never',
                            trackSize: 's',
                            thumbSize: 's',
                        }),
                        R = s.checkExperiment(X.z.WebNextPlayerTimecodeTooltip, 'on') ? ij : iA;
                    return (0, u.jsx)(R, {
                        position: N,
                        duration: g,
                        progress: P,
                        isVisible: y,
                        isChangingTimecode: A.current,
                        shouldShowArtists: n,
                        shouldKeepMobileSpacingOnPause: r,
                        onMouseEnter: E,
                        onMouseLeave: k,
                        slider: M,
                        children: O,
                    });
                });
            var iN = i(19376),
                iP = i(12670),
                iI = i(95147),
                iS = i.n(iI);
            // for PulseSync: BEGIN Yandex Station device picker and live wave-setting subscription
            const pulseSyncNormalizeStationText = (e) =>
                    String(e ?? '')
                        .trim()
                        .toLowerCase()
                        .replace(/\s+/g, ' '),
                pulseSyncStationNamesMatch = (e, t) => {
                    const a = pulseSyncNormalizeStationText(e),
                        i = pulseSyncNormalizeStationText(t);
                    return !!a && !!i && (a.includes(i) || i.includes(a));
                },
                pulseSyncFindLocalStation = (e, t, a) => {
                    const i = pulseSyncNormalizeStationText(e?.configuration?.glagolDeviceId);
                    if (i) {
                        const e = t.find((e) => !a.has(e) && pulseSyncNormalizeStationText(e?.deviceId) === i);
                        if (e) return e;
                    }
                    const n = pulseSyncNormalizeStationText(e?.configuration?.platform);
                    return n
                        ? (t.find((t) => !a.has(t) && pulseSyncNormalizeStationText(t?.platform) === n && pulseSyncStationNamesMatch(e?.name, t?.name ?? t?.instanceName)) ??
                              null)
                        : null;
                },
                pulseSyncBuildCastDeviceRows = (e = [], t = []) => {
                    const a = new Set();
                    return e.map((e) => {
                        const i = pulseSyncFindLocalStation(e, t, a);
                        return (
                            i && a.add(i),
                            {
                                accountSpeaker: e,
                                localSpeaker: i ?? void 0,
                                canUseLocal: !!i,
                            }
                        );
                    });
                },
                pulseSyncGetCastDevicePlatform = (e) =>
                    pulseSyncNormalizeStationText(
                        e?.accountSpeaker?.configuration?.platform ??
                            e?.accountSpeaker?.configuration?.quasarInfo?.platform ??
                            e?.localSpeaker?.platform ??
                            e?.localSpeaker?.txt?.platform,
                    ),
                pulseSyncGetCastDeviceIconKind = (e) => {
                    if (e?.isThisDevice) return 'computer';
                    const t = pulseSyncGetCastDevicePlatform(e);
                    const a = {
                        yandexstation: 'station',
                        yandexstation_2: 'station',
                        yandexmidi: 'station2',
                        yandexmini: 'mini',
                        yandexmini_2: 'mini',
                        yandexmicro: 'mini',
                        yandexmodule: 'module',
                        yandexmodule_2: 'module',
                        yandex_tv: 'tv',
                        saturn: 'chiron',
                        cucumber: 'cucumber',
                        bergamot: 'mini',
                        plum: 'mini',
                        orion: 'station',
                        monet: 'tv',
                        magritte: 'tv',
                        goya: 'tv',
                    };
                    if (a[t]) return a[t];
                    if (/computer|desktop|windows|win32|darwin|mac|linux|electron/.test(t)) return 'computer';
                    if (/chiron/.test(t)) return 'chiron';
                    if (/cucumber/.test(t)) return 'cucumber';
                    if (/mini/.test(t)) return 'mini';
                    if (/station[_-]?2|station2|yandexstation[_-]?2|yandex_station[_-]?2/.test(t)) return 'station2';
                    return 'station';
                },
                pulseSyncCastDeviceIconPath = {
                    computer:
                        'm14.6,5c1.1024,0 2.01,-0.0016 2.7373,0.0772 0.7461,0.0808 1.4215,0.2556 2.0147,0.6865 0.3394,0.2466 0.6381,0.5453 0.8847,0.8848 0.431,0.5931 0.6057,1.2686 0.6866,2.0146 0.0787,0.7273 0.0771,1.6349 0.0771,2.7373v0.1992c0,1.1024 0.0016,2.01 -0.0771,2.7373 -0.0809,0.7461 -0.2556,1.4215 -0.6866,2.0147 -0.1727,0.2377 -0.3718,0.4545 -0.5918,0.6484h3.3555v2h-22v-2h3.3555c-0.2199,-0.1939 -0.419,-0.4107 -0.5918,-0.6484 -0.4309,-0.5932 -0.6057,-1.2686 -0.6865,-2.0147 -0.0787,-0.7273 -0.0772,-1.6349 -0.0772,-2.7373v-0.1992c0,-1.1024 -0.0016,-2.01 0.0772,-2.7373 0.0808,-0.7461 0.2556,-1.4215 0.6865,-2.0146 0.2466,-0.3394 0.5453,-0.6381 0.8848,-0.8848 0.5932,-0.4309 1.2686,-0.6057 2.0146,-0.6865 0.7273,-0.0787 1.6349,-0.0772 2.7373,-0.0772h5.1992zM9.4008,7c-1.1472,0 -1.9278,0.001 -2.5225,0.0654 -0.5758,0.0624 -0.8583,0.1744 -1.0537,0.3164 -0.1697,0.1233 -0.3191,0.2727 -0.4424,0.4424 -0.142,0.1954 -0.254,0.4779 -0.3164,1.0537 -0.0644,0.5946 -0.0654,1.3754 -0.0654,2.5225v0.1992c0,1.1471 0.001,1.9278 0.0654,2.5225 0.0624,0.5758 0.1744,0.8583 0.3164,1.0537 0.1233,0.1697 0.2727,0.3191 0.4424,0.4424 0.1954,0.1419 0.4779,0.254 1.0537,0.3164 0.5947,0.0644 1.3753,0.0654 2.5225,0.0654h5.1992c1.1472,0 1.9278,-0.001 2.5225,-0.0654 0.5758,-0.0624 0.8583,-0.1745 1.0537,-0.3164 0.1697,-0.1234 0.3191,-0.2727 0.4424,-0.4424 0.1419,-0.1954 0.254,-0.4779 0.3164,-1.0537 0.0644,-0.5947 0.0654,-1.3754 0.0654,-2.5225v-0.1992c0,-1.1471 -0.001,-1.9278 -0.0654,-2.5225 -0.0624,-0.5758 -0.1745,-0.8583 -0.3164,-1.0537 -0.1233,-0.1697 -0.2727,-0.3191 -0.4424,-0.4424 -0.1954,-0.142 -0.4779,-0.254 -1.0537,-0.3164 -0.5947,-0.0644 -1.3753,-0.0654 -2.5225,-0.0654h-5.1992z',
                    module: 'M15.16 3.75L1 11.3l7.84 4.25L23 8l-7.84-4.25zM1 12.95v3.3l7.84 4.25L23 12.95v-3.3L8.84 17.2l-2.6-1.41V17L3.44 15.5v-1.22L1 12.95z',
                    tv: 'M19.6 6.4v7.2H4.4V6.4h15.2zM2 4h2.4h15.2H22v2.4v7.2V16h-2.4H4.4H2v-2.4v-7.2V4zm5 16.2h10v-2.4H7v2.4z',
                    hub: 'M12 5.13l6.6 4.4v9.07h-4.35v-6.1h-4.5v6.1H5.4V9.53l6.6-4.4zM9.75 21H5.4H3v-2.4V8.25l9-6l9 6V18.6V21h-2.4h-4.35h-4.5z',
                    station:
                        'm16.454,3.4996c0,1.23 -1.9942,2.2271 -4.4542,2.2271 -2.46,0 -4.4542,-0.9971 -4.4542,-2.2271s1.9942,-2.2271 4.4542,-2.2271c2.46,0 4.4542,0.9971 4.4542,2.2271zM18.7659,18.3616c0.2514,-0.4236 0.2331,-1.0072 0.2331,-2.236v-10.066c0,-0.1388 -0.0361,-0.2752 -0.1048,-0.3958s-0.1675,-0.2213 -0.2868,-0.2921c-0.1194,-0.0708 -0.2551,-0.1094 -0.3939,-0.112 -0.1387,-0.0025 -0.2758,0.0311 -0.3976,0.0975l-0.0704,0.0384c-3.0073,1.6403 -4.3768,2.4605 -5.7462,2.4605 -1.3695,0 -2.739,-0.8202 -5.7463,-2.4605l-0.0704,-0.0384c-0.1218,-0.0665 -0.2589,-0.1001 -0.3976,-0.0975 -0.1388,0.0025 -0.2745,0.0411 -0.3938,0.112 -0.1193,0.0708 -0.2182,0.1715 -0.2869,0.2921 -0.0687,0.1206 -0.1048,0.257 -0.1048,0.3958v10.066c0,1.229 -0.0183,1.8126 0.2331,2.2361 0.2514,0.4235 0.7725,0.6869 1.8514,1.2754 2.5725,1.4032 3.7439,2.1048 4.9153,2.1047 1.1712,0 2.3425,-0.7015 4.9142,-2.1043 1.0795,-0.5888 1.6008,-0.8523 1.8523,-1.2759z',
                    station2:
                        'm8.4897,3.8078c-0.4164,0.1864 -0.7401,0.3313 -0.9898,0.4862 -0.5817,0.3609 -0.0566,0.6464 0.2313,0.7626 3.6409,1.4686 5.111,2.0123 6.4594,1.7962 0.7603,-0.1218 1.4819,-0.4853 2.5322,-1.0608 0.6573,-0.3602 0.9884,-0.5985 0.1269,-1.0421 -0.312,-0.1607 -0.7566,-0.3262 -1.3895,-0.5574 -4.3376,-1.5844 -4.807,-1.3701 -6.4444,-0.6224 -0.1744,0.0796 -0.3623,0.1644 -0.5261,0.2377h-0zM16.7201,20.8098c1.8489,-0.8276 2.2799,-1.0205 2.2799,-3.2928v-10.022c0,-0.1382 -0.0473,-0.274 -0.1373,-0.3941s-0.2195,-0.2203 -0.3759,-0.2908c-0.1564,-0.0705 -0.3343,-0.1089 -0.5161,-0.1115 -0.1819,-0.0025 -0.3614,0.031 -0.5211,0.0971l-0.0923,0.0382c-1.502,0.842 -2.3794,1.3667 -3.3171,1.5181 -1.4591,0.2356 -3.0642,-0.433 -7.3956,-2.2173l-0.0923,-0.0382c-0.1597,-0.0662 -0.3392,-0.0996 -0.5211,-0.0971 -0.1819,0.0025 -0.3597,0.0409 -0.5161,0.1115 -0.1564,0.0705 -0.2859,0.1708 -0.3759,0.2909 -0.09,0.1201 -0.1373,0.2559 -0.1373,0.3941v10.022c0,0.1362 -0.0005,0.2648 -0.001,0.3863 -0.0085,2.0629 -0.0087,2.1084 2.7328,3.1098 5.5921,2.0427 6.1973,1.7663 8.3082,0.8024 0.0732,-0.0334 0.1483,-0.0677 0.2254,-0.1027 0.1597,-0.0725 0.3105,-0.14 0.4529,-0.2038z',
                    chiron: 'm8.4,3h-0.0557c-1.0775,-0 -1.9665,-0 -2.6817,0.0774 -0.7461,0.0808 -1.4206,0.2555 -2.0138,0.6865 -0.3396,0.2467 -0.6382,0.5454 -0.8849,0.8849 -0.431,0.5932 -0.6057,1.2677 -0.6865,2.0138 -0.0775,0.7151 -0.0775,1.6041 -0.0774,2.6817v1.3114c-0,1.0775 -0,1.9665 0.0774,2.6817 0.0808,0.7461 0.2555,1.4206 0.6865,2.0137 0.2467,0.3396 0.5454,0.6383 0.8849,0.885 0.4135,0.3004 0.8665,0.4763 1.3557,0.5826 0.0183,1.4667 0.1098,2.3134 0.5684,2.9447 0.185,0.2546 0.409,0.4786 0.6637,0.6637 0.7886,0.5729 1.9135,0.5729 4.1634,0.5729h3.2c2.2498,0 3.3748,0 4.1634,-0.5729 0.2546,-0.1851 0.4786,-0.4091 0.6637,-0.6637 0.4586,-0.6313 0.5501,-1.478 0.5683,-2.9447 0.4893,-0.1063 0.9423,-0.2822 1.3557,-0.5826 0.3396,-0.2467 0.6383,-0.5454 0.885,-0.885 0.4309,-0.5931 0.6056,-1.2676 0.6865,-2.0137 0.0774,-0.7152 0.0774,-1.6042 0.0774,-2.6817v-1.3114c0,-1.0775 0,-1.9665 -0.0774,-2.6817 -0.0809,-0.7461 -0.2556,-1.4206 -0.6865,-2.0138 -0.2467,-0.3396 -0.5454,-0.6382 -0.885,-0.8849 -0.5931,-0.431 -1.2676,-0.6057 -2.0137,-0.6865 -0.7152,-0.0775 -1.6042,-0.0775 -2.6817,-0.0774h-7.2557zM15.665,15c1.1118,-0.0001 1.8736,-0.0026 2.4569,-0.0658 0.576,-0.0624 0.8583,-0.1742 1.0537,-0.3162 0.1698,-0.1233 0.3191,-0.2726 0.4424,-0.4424 0.142,-0.1954 0.2538,-0.4777 0.3162,-1.0537 0.0644,-0.5946 0.0658,-1.3747 0.0658,-2.5219v-1.2c0,-1.1472 -0.0014,-1.9273 -0.0658,-2.5219 -0.0624,-0.576 -0.1742,-0.8582 -0.3162,-1.0536 -0.1233,-0.1698 -0.2726,-0.3191 -0.4424,-0.4425 -0.1954,-0.142 -0.4777,-0.2538 -1.0537,-0.3162 -0.5946,-0.0644 -1.3747,-0.0658 -2.5219,-0.0658h-7.2c-1.1472,0 -1.9273,0.0014 -2.5219,0.0658 -0.576,0.0624 -0.8582,0.1742 -1.0536,0.3162 -0.1698,0.1234 -0.3191,0.2727 -0.4425,0.4425 -0.142,0.1954 -0.2538,0.4777 -0.3162,1.0536 -0.0644,0.5947 -0.0658,1.3747 -0.0658,2.5219v1.2c0,1.1472 0.0014,1.9273 0.0658,2.5219 0.0624,0.576 0.1742,0.8583 0.3162,1.0537 0.1234,0.1698 0.2727,0.3191 0.4425,0.4424 0.1954,0.142 0.4777,0.2538 1.0536,0.3162 0.5834,0.0632 1.3452,0.0657 2.457,0.0658h7.33z',
                    cucumber:
                        'm8.2522,6.6265 l2.4062,1.2031c0.8445,0.4223 1.8387,0.4223 2.6832,0l2.4062,-1.2031c0.5159,-0.258 0.5159,-0.9942 0,-1.2522l-2.4062,-1.2031c-0.8445,-0.4223 -1.8387,-0.4223 -2.6832,0l-2.4062,1.2031c-0.5159,0.258 -0.5159,0.9942 0,1.2522zM12,10.2496c-1.4143,0 -3.3087,-0.7801 -5.6832,-2.3403 -0.1386,-0.0911 -0.3009,-0.1396 -0.4668,-0.1396 -0.4694,0 -0.85,0.3806 -0.85,0.85v6.6321c0,0.8018 0.3845,1.5549 1.0339,2.025 2.5073,1.8153 4.4961,2.7229 5.9661,2.7229s3.4587,-0.9076 5.9661,-2.7229c0.6494,-0.4701 1.0339,-1.2232 1.0339,-2.025v-6.632c0,-0.1659 -0.0485,-0.3282 -0.1396,-0.4668 -0.2578,-0.3923 -0.7849,-0.5014 -1.1772,-0.2436 -2.3745,1.5602 -4.2689,2.3403 -5.6832,2.3403z',
                    mini: 'm17.939,8.0749c0,1.64 -2.659,2.9695 -5.939,2.9695 -3.2799,0 -5.9389,-1.3295 -5.9389,-2.9695s2.6589,-2.9695 5.9389,-2.9695c3.28,0 5.939,1.3295 5.939,2.9695zM19.8807,11.0635c0.0781,0.1264 0.1194,0.272 0.1194,0.4206v4.3451c0,2.2093 -3.5817,4 -7.9999,4 -4.4183,0 -8.0001,-1.7908 -8.0001,-4v-4.3451c-0.0002,-0.1486 0.0411,-0.2944 0.1191,-0.4208 0.0781,-0.1265 0.1898,-0.2287 0.3227,-0.2952s0.2817,-0.0946 0.4298,-0.0813c0.148,0.0134 0.2894,0.0678 0.4082,0.1571 2.005,1.2692 4.3492,1.8975 6.7203,1.8011 2.371,0.0964 4.7151,-0.5319 6.7201,-1.8011 0.1189,-0.0891 0.2602,-0.1433 0.4081,-0.1566 0.148,-0.0133 0.2967,0.0148 0.4296,0.0813 0.1329,0.0664 0.2446,0.1686 0.3227,0.2949z',
                },
                pulseSyncRenderCastDeviceIcon = (e, t = '') =>
                    (0, u.jsx)('span', {
                        className: 'PulseSync_castPopoverItemIcon'.concat(t ? ' '.concat(t) : ''),
                        'aria-hidden': !0,
                        children: (0, u.jsx)('svg', {
                            width: '32',
                            height: '32',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            children: (0, u.jsx)('path', {
                                d: pulseSyncCastDeviceIconPath[pulseSyncGetCastDeviceIconKind(e)] ?? pulseSyncCastDeviceIconPath.station,
                                fill: 'currentColor',
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                            }),
                        }),
                    }),
                pulseSyncGetActiveCastDeviceRow = (e, t) => (t ? e.find((e) => !e.isThisDevice && e.accountSpeaker?.id === t) : null),
                pulseSyncSelectYandexStationSpeaker = (e) =>
                    window.pulseSyncYandexStationCast?.activate
                        ? window.pulseSyncYandexStationCast.activate(e)
                        : window.musicDesktop?.pulsesync.station.selectSpeaker?.(e),
                pulseSyncIsYandexStationCastEnabled = () => {
                    try {
                        return window.__pulseSyncYandexStationCastEnabled ?? window.ENABLE_YANDEX_STATION_CAST?.() ?? !0;
                    } catch (e) {
                        return !0;
                    }
                },
                pulseSyncApplyYandexStationState = (e, t) => {
                    const a = Array.isArray(e?.accountSpeakers) ? e.accountSpeakers : [],
                        i = Array.isArray(e?.localSpeakers) ? e.localSpeakers : [];
                    t.setActiveSpeakerId(e?.activeSpeaker?.accountSpeaker?.id ?? window.pulseSyncYandexStationCast?.activeSpeakerId ?? null);
                    t.setDeviceRows([
                        {
                            isThisDevice: !0,
                        },
                        ...pulseSyncBuildCastDeviceRows(a, i),
                    ]);
                    t.setDevicesLoaded(Boolean(e?.firstFlowCompleted));
                    t.setDevicesLoading(Boolean(e?.refreshing));
                },
                pulseSyncGetCastPopoverShift = (e) => {
                    const t = e?.getBoundingClientRect?.();
                    if (!t) return 0;
                    const a = 320,
                        i = 12,
                        n = window.innerWidth || document.documentElement?.clientWidth || a,
                        r = t.left + t.width / 2,
                        l = r - a / 2,
                        s = r + a / 2;
                    if (l < i) return i - l;
                    if (s > n - i) return n - i - s;
                    return 0;
                },
                pulseSyncWaveCastControl = (0, _.PA)((e) => {
                    let { buttonClassName: castButtonClassName, disabled: castDisabled } = e,
                        { formatMessage: castFormatMessage } = (0, v.A)(),
                        [castPopoverOpen, setCastPopoverOpen] = (0, p.useState)(!1),
                        [castPopoverMounted, setCastPopoverMounted] = (0, p.useState)(!1),
                        [castPopoverShift, setCastPopoverShift] = (0, p.useState)(0),
                        [castDeviceRows, setCastDeviceRows] = (0, p.useState)([]),
                        [castActiveSpeakerId, setCastActiveSpeakerId] = (0, p.useState)(window.pulseSyncYandexStationCast?.activeSpeakerId ?? null),
                        [castConnectingSpeakerId, setCastConnectingSpeakerId] = (0, p.useState)(null),
                        [castConnectionErrorSpeakerId, setCastConnectionErrorSpeakerId] = (0, p.useState)(null),
                        [castDevicesLoading, setCastDevicesLoading] = (0, p.useState)(!1),
                        [castDevicesLoaded, setCastDevicesLoaded] = (0, p.useState)(!1),
                        [castHoveredDeviceKey, setCastHoveredDeviceKey] = (0, p.useState)(null),
                        [castEnabled, setCastEnabled] = (0, p.useState)(pulseSyncIsYandexStationCastEnabled()),
                        castSelectionRef = (0, p.useRef)(0),
                        castRootRef = (0, p.useRef)(null),
                        castCloseTimerRef = (0, p.useRef)(null),
                        loadCastDevices = (0, p.useCallback)(async () => {
                            if (!castEnabled) {
                                setCastDeviceRows([]);
                                setCastDevicesLoaded(!1);
                                setCastDevicesLoading(!1);
                                return;
                            }
                            try {
                                setCastDevicesLoading(!0);
                                const castState = await (window.musicDesktop?.pulsesync.station.getState?.() ?? Promise.resolve(null));
                                pulseSyncApplyYandexStationState(castState, {
                                    setActiveSpeakerId: setCastActiveSpeakerId,
                                    setDeviceRows: setCastDeviceRows,
                                    setDevicesLoaded: setCastDevicesLoaded,
                                    setDevicesLoading: setCastDevicesLoading,
                                });
                            } catch (castError) {
                                console.warn('Failed to load Yandex Station cast devices', castError);
                                setCastDeviceRows([]);
                                setCastDevicesLoaded(!1);
                                setCastDevicesLoading(!1);
                            }
                        }, [castEnabled]),
                        closeCastPopover = (0, p.useCallback)(() => {
                            setCastPopoverOpen(!1);
                            clearTimeout(castCloseTimerRef.current);
                            castCloseTimerRef.current = setTimeout(() => {
                                setCastPopoverMounted(!1);
                                setCastHoveredDeviceKey(null);
                            }, 160);
                        }, []),
                        recalcCastPopoverShift = (0, p.useCallback)(() => {
                            setCastPopoverShift(pulseSyncGetCastPopoverShift(castRootRef.current));
                        }, []),
                        openCastPopover = (0, p.useCallback)(() => {
                            clearTimeout(castCloseTimerRef.current);
                            setCastPopoverMounted(!0);
                            requestAnimationFrame(() => {
                                recalcCastPopoverShift();
                                setCastPopoverOpen(!0);
                            });
                        }, [recalcCastPopoverShift]),
                        toggleCastPopover = (0, p.useCallback)(() => {
                            castPopoverOpen ? closeCastPopover() : openCastPopover();
                        }, [castPopoverOpen, closeCastPopover, openCastPopover]);
                    (0, p.useEffect)(() => {
                        void loadCastDevices();
                    }, [loadCastDevices]);
                    (0, p.useEffect)(() => {
                        const castStateHandler = (castState) => {
                            pulseSyncApplyYandexStationState(castState, {
                                setActiveSpeakerId: setCastActiveSpeakerId,
                                setDeviceRows: setCastDeviceRows,
                                setDevicesLoaded: setCastDevicesLoaded,
                                setDevicesLoading: setCastDevicesLoading,
                            });
                        };
                        const unsubscribeCastState = window.musicDesktop?.pulsesync.station.onState?.(castStateHandler);
                        return () => {
                            'function' == typeof unsubscribeCastState && unsubscribeCastState();
                        };
                    }, []);
                    (0, p.useEffect)(() => {
                        const castChangeHandler = (event) => {
                            setCastActiveSpeakerId(event.detail?.activeSpeakerId ?? null);
                        };
                        window.addEventListener('pulse-sync-yandex-station-cast-change', castChangeHandler);
                        return () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-change', castChangeHandler);
                        };
                    }, []);
                    (0, p.useEffect)(() => {
                        const castSettingHandler = (event) => {
                            const nextCastEnabled = event.detail?.enabled ?? pulseSyncIsYandexStationCastEnabled();
                            setCastEnabled(nextCastEnabled);
                            if (!nextCastEnabled) {
                                castSelectionRef.current += 1;
                                setCastConnectingSpeakerId(null);
                                setCastConnectionErrorSpeakerId(null);
                                closeCastPopover();
                                setCastDeviceRows([]);
                                setCastActiveSpeakerId(null);
                                setCastDevicesLoaded(!1);
                                setCastDevicesLoading(!1);
                            }
                        };
                        window.addEventListener('pulse-sync-yandex-station-cast-setting-change', castSettingHandler);
                        return () => {
                            window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', castSettingHandler);
                        };
                    }, [closeCastPopover]);
                    (0, p.useEffect)(() => () => clearTimeout(castCloseTimerRef.current), []);
                    (0, p.useEffect)(() => {
                        if (!castPopoverMounted) return;
                        const outsidePointerHandler = (event) => {
                            castRootRef.current?.contains?.(event.target) || closeCastPopover();
                        };
                        document.addEventListener('pointerdown', outsidePointerHandler, !0);
                        return () => {
                            document.removeEventListener('pointerdown', outsidePointerHandler, !0);
                        };
                    }, [castPopoverMounted, closeCastPopover]);
                    (0, p.useEffect)(() => {
                        if (!castPopoverMounted) return;
                        const resizeCastHandler = () => recalcCastPopoverShift();
                        recalcCastPopoverShift();
                        window.addEventListener('resize', resizeCastHandler);
                        return () => {
                            window.removeEventListener('resize', resizeCastHandler);
                        };
                    }, [castPopoverMounted, recalcCastPopoverShift]);
                    return castDisabled || !castEnabled
                        ? null
                        : (0, u.jsxs)('div', {
                              ref: castRootRef,
                              style: {
                                  position: 'relative',
                                  display: 'flex',
                                  alignItems: 'center',
                              },
                              children: [
                                  (0, u.jsx)(k.$, {
                                      className: castButtonClassName,
                                      radius: 'round',
                                      size: 'xxxs',
                                      variant: 'text',
                                      withRipple: !1,
                                      'aria-label': castFormatMessage({
                                          id: 'player-actions.cast',
                                      }),
                                      icon: castActiveSpeakerId
                                          ? pulseSyncRenderCastDeviceIcon(
                                                pulseSyncGetActiveCastDeviceRow(castDeviceRows, castActiveSpeakerId),
                                                'PulseSync_castPlayerButtonIcon',
                                            )
                                          : (0, u.jsx)(Z.I, {
                                                variant: 'cast',
                                                size: 'xs',
                                            }),
                                      onClick: toggleCastPopover,
                                      style: castActiveSpeakerId
                                          ? {
                                                color: 'var(--ym-controls-color-primary-text-hovered)',
                                            }
                                          : void 0,
                                  }),
                                  castPopoverMounted &&
                                      (0, u.jsx)('div', {
                                          className: 'PulseSync_castPopover',
                                          style: {
                                              opacity: castPopoverOpen ? 1 : 0,
                                              transform: 'translateX('.concat(castPopoverShift, 'px) ').concat(castPopoverOpen ? 'translateY(0)' : 'translateY(10px)'),
                                              pointerEvents: castPopoverOpen ? 'auto' : 'none',
                                          },
                                          children: !castDevicesLoaded
                                              ? (0, u.jsx)('div', {
                                                    className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_shimmer',
                                                    children: 'Поиск устройств...',
                                                })
                                              : (0, u.jsxs)('div', {
                                                    className: 'PulseSync_castPopoverContent',
                                                    children: [
                                                        (0, u.jsx)(
                                                            'div',
                                                            {
                                                                className: 'PulseSync_castPopoverStatus PulseSync_castPopoverStatus_refreshing'.concat(
                                                                    castDevicesLoading ? ' PulseSync_castPopoverStatus_visible' : '',
                                                                ),
                                                                children: 'Обновляем список устройств...',
                                                            },
                                                            'cast-refreshing',
                                                        ),
                                                        castDeviceRows.length
                                                            ? castDeviceRows.map((castRow) => {
                                                                  const isUnavailable = !castRow.isThisDevice && !castRow.canUseLocal,
                                                                      castRoomName = castRow.isThisDevice
                                                                          ? void 0
                                                                          : (castRow.accountSpeaker?.roomName ?? castRow.accountSpeaker?.householdName),
                                                                      castSpeakerId = castRow.accountSpeaker?.id,
                                                                      selectionTarget = castRow.isThisDevice ? 'pulse-sync-this-device' : castSpeakerId,
                                                                      isConnecting =
                                                                          castConnectingSpeakerId === selectionTarget &&
                                                                          (castRow.isThisDevice || castActiveSpeakerId !== castSpeakerId),
                                                                      hasConnectionError =
                                                                          castConnectionErrorSpeakerId === selectionTarget &&
                                                                          (castRow.isThisDevice
                                                                              ? !!castActiveSpeakerId
                                                                              : castActiveSpeakerId !== castSpeakerId),
                                                                      isDisabled = isUnavailable || !!castConnectingSpeakerId,
                                                                      isConnected =
                                                                          (castRow.isThisDevice && !castActiveSpeakerId) ||
                                                                          (!castRow.isThisDevice && castActiveSpeakerId === castSpeakerId),
                                                                      castStatusText = castRow.isThisDevice
                                                                          ? isConnecting
                                                                              ? 'Отключение...'
                                                                              : hasConnectionError
                                                                                ? 'Не удалось отключить колонку'
                                                                                : castActiveSpeakerId
                                                                                  ? 'Отключить колонку'
                                                                                  : 'Сейчас выбрано'
                                                                          : isConnecting
                                                                            ? 'Подключение...'
                                                                            : hasConnectionError
                                                                              ? 'Ошибка подключения'
                                                                              : castActiveSpeakerId === castSpeakerId
                                                                                ? 'Подключено'
                                                                                : castRow.canUseLocal
                                                                                  ? 'В сети'
                                                                                  : 'Вне локальной сети',
                                                                      castRowKey = castRow.isThisDevice
                                                                          ? 'pulse-sync-this-device'
                                                                          : (castRow.accountSpeaker?.id ?? castRow.accountSpeaker?.name ?? castRow.localSpeaker?.deviceId);
                                                                  return (0, u.jsxs)(
                                                                      'button',
                                                                      {
                                                                          type: 'button',
                                                                          className: 'PulseSync_castPopoverItem'.concat(
                                                                              isConnected || (!isDisabled && castHoveredDeviceKey === castRowKey)
                                                                                  ? ' PulseSync_castPopoverItem_active'
                                                                                  : '',
                                                                          ),
                                                                          disabled: isDisabled,
                                                                          onClick: isDisabled
                                                                              ? void 0
                                                                              : async () => {
                                                                                    if (!selectionTarget || !pulseSyncIsYandexStationCastEnabled()) return;
                                                                                    const selectionId = ++castSelectionRef.current;
                                                                                    setCastConnectingSpeakerId(selectionTarget);
                                                                                    setCastConnectionErrorSpeakerId(null);
                                                                                    try {
                                                                                        const result = castRow.isThisDevice
                                                                                            ? await (window.pulseSyncYandexStationCast?.clear
                                                                                                  ? window.pulseSyncYandexStationCast.clear()
                                                                                                  : window.musicDesktop?.pulsesync.station.clearSpeaker?.())
                                                                                            : await pulseSyncSelectYandexStationSpeaker(selectionTarget);
                                                                                        if (
                                                                                            selectionId !== castSelectionRef.current ||
                                                                                            result?.code === 'STATION_SELECTION_SUPERSEDED'
                                                                                        )
                                                                                            return;
                                                                                        if (!result?.ok) {
                                                                                            setCastConnectionErrorSpeakerId(selectionTarget);
                                                                                            console.warn('Failed to select Yandex Station cast output', result);
                                                                                            return;
                                                                                        }
                                                                                        setCastActiveSpeakerId(castRow.isThisDevice ? null : selectionTarget);
                                                                                        closeCastPopover();
                                                                                    } catch (error) {
                                                                                        if (selectionId !== castSelectionRef.current) return;
                                                                                        setCastConnectionErrorSpeakerId(selectionTarget);
                                                                                        console.warn('Failed to select Yandex Station cast output', error);
                                                                                    } finally {
                                                                                        if (selectionId === castSelectionRef.current) setCastConnectingSpeakerId(null);
                                                                                    }
                                                                                },
                                                                          onMouseEnter: isDisabled ? void 0 : () => setCastHoveredDeviceKey(castRowKey),
                                                                          onMouseLeave: isDisabled ? void 0 : () => setCastHoveredDeviceKey(null),
                                                                          children: [
                                                                              pulseSyncRenderCastDeviceIcon(castRow),
                                                                              (0, u.jsx)('div', {
                                                                                  style: {
                                                                                      display: 'flex',
                                                                                      alignItems: 'flex-start',
                                                                                      flexDirection: 'column',
                                                                                      minWidth: 0,
                                                                                      flex: '1 1 auto',
                                                                                  },
                                                                                  children: [
                                                                                      (0, u.jsx)('span', {
                                                                                          style: {
                                                                                              display: 'flex',
                                                                                              gap: '5px',
                                                                                              alignItems: 'baseline',
                                                                                              minWidth: 0,
                                                                                              maxWidth: '100%',
                                                                                          },
                                                                                          children: [
                                                                                              (0, u.jsx)('span', {
                                                                                                  className: 'PulseSync_castPopoverItemTitle',
                                                                                                  children: castRow.isThisDevice
                                                                                                      ? 'Это устройство'
                                                                                                      : (castRow.accountSpeaker?.name ??
                                                                                                        castRow.accountSpeaker?.id ??
                                                                                                        'Yandex Station'),
                                                                                              }),
                                                                                              castRoomName &&
                                                                                                  (0, u.jsx)('span', {
                                                                                                      className:
                                                                                                          'PulseSync_castPopoverItemMeta PulseSync_castPopoverItemRoom',
                                                                                                      children: (0, u.jsx)('span', {
                                                                                                          className: 'PulseSync_castPopoverItemRoomText',
                                                                                                          children: castRoomName,
                                                                                                      }),
                                                                                                  }),
                                                                                          ],
                                                                                      }),
                                                                                      (0, u.jsx)('span', {
                                                                                          className: 'PulseSync_castPopoverItemMeta'
                                                                                              .concat(isConnecting ? ' PulseSync_castPopoverItemMeta_shimmer' : '')
                                                                                              .concat(hasConnectionError ? ' PulseSync_castPopoverItemMeta_error' : ''),
                                                                                          children: castStatusText,
                                                                                      }),
                                                                                  ],
                                                                              }),
                                                                              isConnected &&
                                                                                  (0, u.jsx)('span', {
                                                                                      children: '✓',
                                                                                  }),
                                                                          ],
                                                                      },
                                                                      castRowKey,
                                                                  );
                                                              })
                                                            : (0, u.jsx)('div', {
                                                                  className: 'PulseSync_castPopoverStatus',
                                                                  children: 'Устройства не найдены',
                                                              }),
                                                    ],
                                                }),
                                      }),
                              ],
                          });
                });
            const pulseSyncWaveButton = k,
                pulseSyncWaveIcon = Z;
            function usePulseSyncWaveSetting(key, defaultValue) {
                const [value, setValue] = (0, p.useState)(() => {
                    try {
                        return (
                            (key === 'modSettings.vibeAnimationEnhancement.improvedWaveLayout' ? window.IMPROVED_WAVE_LAYOUT?.() : undefined) ??
                            window.nativeSettings?.get?.(key) ??
                            defaultValue
                        );
                    } catch {
                        return defaultValue;
                    }
                });
                (0, p.useEffect)(() => {
                    const unsubscribe = window.musicDesktop?.pulsesync.settings.onChange?.((settingKey, settingValue) => {
                        if (settingKey === key) setValue(defaultValue ? settingValue !== false : !!settingValue);
                    });
                    return () => {
                        if (typeof unsubscribe === 'function') unsubscribe();
                    };
                }, [key, defaultValue]);
                return value;
            }
            // for PulseSync: END Yandex Station device picker and live wave-setting subscription
            let iB = (0, _.PA)(() => {
                    var e, t;
                    // for PulseSync: BEGIN access experiments for the yellow wave play button preference
                    let { vibe: i, sonataState: n, advert: a, freePlayerAccess: r, freeAccess: s, experiments: pulseSyncExperiments } = (0, Y.g)(),
                        // for PulseSync: END access experiments for the yellow wave play button preference
                        { openIntroModalFromPlay: o } = (0, tA.e)(),
                        { formatMessage: l } = (0, v.A)(),
                        c = (0, tf.e)(),
                        d = (0, tb.P)(),
                        _ = (0, tc.g)(),
                        b = (0, tv.r)(),
                        h = (0, td.D)(),
                        { screen: g } = (0, M.j)(),
                        f = null == g ? void 0 : g.pageIdForFrom,
                        // for PulseSync: BEGIN repeat and shuffle hooks plus the improved wave-layout preference
                        shuffleSetter = (0, tW.e)(),
                        repeatSetter = (0, tV.A)(),
                        pulseSyncImprovedWaveLayoutEnabled = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.improvedWaveLayout', true);
                    // for PulseSync: END repeat and shuffle hooks plus the improved wave-layout preference
                    (0, iN.e)();
                    let { togglePlay: A } = (0, K.B)({
                            seeds: null != (t = null == (e = i.meta) ? void 0 : e.seeds) ? t : [],
                            pageIdForFrom: f,
                            blockIdForFrom: ''.concat(x.EntityTypes.MyWave, '-').concat(eW.U.RADIO),
                            onPlayInterrupted: () => r.showRestrictionModal(tp.W.Interrupted),
                        }),
                        y = n.entityMeta,
                        // for PulseSync: BEGIN wave shuffle and repeat actions with player telemetry
                        pulseSyncShuffleClick = (0, T.c)((event) => {
                            event.stopPropagation();
                            shuffleSetter(n);
                            h({ actionType: x.ActionType.ChangeShuffle });
                        }),
                        pulseSyncRepeatClick = (0, T.c)((event) => {
                            event.stopPropagation();
                            repeatSetter(n);
                            h({ actionType: x.ActionType.ChangeRepeatSettings });
                        }),
                        // for PulseSync: END wave shuffle and repeat actions with player telemetry
                        E = (0, T.c)((e) => {
                            (e.stopPropagation(), null == c || c.moveForward(), h({ actionType: x.ActionType.Skip, userInteractionType: x.UserInteractionType.Tap }));
                        }),
                        N = (0, T.c)((e) => {
                            (e.stopPropagation(), null == c || c.moveBackward(), h({ actionType: x.ActionType.Backskip, userInteractionType: x.UserInteractionType.Tap }));
                        }),
                        P = (0, T.c)(() => {
                            if (a.isAdvertShown) {
                                var e;
                                null == b || null == (e = b.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            if (!o())
                                if (y)
                                    (null == c || c.togglePause(),
                                        h({ actionType: n.isPlaying ? x.ActionType.Pause : x.ActionType.Play, userInteractionType: x.UserInteractionType.Tap }));
                                else {
                                    if (s.isVibeStartRestricted) return void r.showRestrictionModal(tp.W.Interrupted);
                                    (A(), n.isPlaying || _());
                                }
                        }),
                        I = (0, T.c)(() => {
                            d() || P();
                        }),
                        S = (0, T.c)((e) => {
                            e || r.hideRestrictionModal();
                        }),
                        // for PulseSync: BEGIN read the yellow wave play button experiment override
                        pulseSyncYellowButtonEnabled = pulseSyncExperiments.checkExperiment(X.z.WebNextPlayerBarYellowButton, 'on'),
                        // for PulseSync: END read the yellow wave play button experiment override
                        B = (0, p.useCallback)(
                            () =>
                                (0, u.jsx)(tj.D, {
                                    // for PulseSync: BEGIN apply the yellow wave play button class
                                    className: (0, m.$)(iS().playButton, {
                                        [iS().playButton_playing]: n.isPlaying,
                                        [iS().playButton_withYellowPlayButton]: pulseSyncYellowButtonEnabled,
                                    }),
                                    // for PulseSync: END apply the yellow wave play button class
                                    isPlaying: n.isPlaying,
                                    iconClassName: iS().playButtonIcon,
                                    color: 'secondary',
                                    onClick: I,
                                }),
                            // for PulseSync: BEGIN refresh the wave play button when its color preference changes
                            [I, n.isPlaying, pulseSyncYellowButtonEnabled],
                            // for PulseSync: END refresh the wave play button when its color preference changes
                        ),
                        w = (0, j.L)(() => {
                            let e = y ? 'fullTracks' : 'vibe';
                            return r.shownRestrictionModal === iP.h.PlayerAuthorization
                                ? (0, u.jsx)(tE.Z, { isOpened: !0, placement: 'top', textVariant: e, transform: !1, onOpenChange: S, renderChildren: B })
                                : r.shownRestrictionModal === iP.h.PlayerSubscription
                                  ? (0, u.jsx)(tC.S, { isOpened: !0, placement: 'top', textVariant: e, transform: !1, onOpenChange: S, renderChildren: B })
                                  : B();
                        });
                    return (0, u.jsxs)('div', {
                        className: iS().root,
                        children: [
                            // for PulseSync: BEGIN shuffle button in the improved wave layout
                            pulseSyncImprovedWaveLayoutEnabled &&
                                !n.isGenerativeContext &&
                                (n.canShuffle || n.canChangeRepeatMode) &&
                                (0, u.jsx)(k.$, {
                                    className: iS().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !n.canShuffle,
                                    'aria-hidden': !n.canShuffle,
                                    withRipple: false,
                                    'aria-label': l({ id: 'player-actions.shuffle' }),
                                    icon: (0, u.jsx)(Z.I, { variant: 'shuffle', size: 'xs' }),
                                    onClick: pulseSyncShuffleClick,
                                    style: n.shuffle ? { color: 'var(--ym-controls-color-primary-text-hovered)' } : undefined,
                                }),
                            // for PulseSync: END shuffle button in the improved wave layout
                            !n.isGenerativeContext &&
                                (0, u.jsx)(k.$, {
                                    className: iS().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !n.canMoveBackward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': l({ id: 'player-actions.previous-track' }),
                                    icon: (0, u.jsx)(Z.I, { variant: 'previous', size: 'xs' }),
                                    onClick: N,
                                    'data-test-id': C.Kq.sonata.PREVIOUS_TRACK_BUTTON,
                                }),
                            w,
                            !n.isGenerativeContext &&
                                (0, u.jsx)(k.$, {
                                    className: iS().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !n.canMoveForward,
                                    focusableWhenDisabled: !0,
                                    withRipple: !1,
                                    'aria-label': l({ id: 'player-actions.next-track' }),
                                    icon: (0, u.jsx)(Z.I, { variant: 'next', size: 'xs' }),
                                    onClick: E,
                                    'data-test-id': C.Kq.sonata.NEXT_TRACK_BUTTON,
                                }),
                            // for PulseSync: BEGIN repeat button in the improved wave layout
                            pulseSyncImprovedWaveLayoutEnabled &&
                                !n.isGenerativeContext &&
                                (n.canShuffle || n.canChangeRepeatMode) &&
                                (0, u.jsx)(k.$, {
                                    className: iS().skipButton,
                                    variant: 'text',
                                    radius: 'round',
                                    disabled: !n.canChangeRepeatMode,
                                    'aria-hidden': !n.canChangeRepeatMode,
                                    withRipple: false,
                                    'aria-label': (0, tL.z)(n.repeatMode, l),
                                    icon: (0, u.jsx)(Z.I, { variant: n.repeatMode === tM.pM.ONE ? 'repeat_one' : 'repeat', size: 'xs' }),
                                    onClick: pulseSyncRepeatClick,
                                    style: n.repeatMode !== tM.pM.NONE ? { color: 'var(--ym-controls-color-primary-text-hovered)' } : undefined,
                                }),
                            // for PulseSync: END repeat button in the improved wave layout
                        ],
                    });
                }),
                iw = (0, _.PA)((e) => {
                    var t, i;
                    // for PulseSync: BEGIN refresh Wave Cast controls when the setting changes
                    const [, refreshCastControl] = (0, p.useReducer)((revision) => revision + 1, 0);
                    (0, p.useEffect)(() => {
                        window.addEventListener('pulse-sync-yandex-station-cast-setting-change', refreshCastControl);
                        return () => window.removeEventListener('pulse-sync-yandex-station-cast-setting-change', refreshCastControl);
                    }, [refreshCastControl]);
                    // for PulseSync: END refresh Wave Cast controls when the setting changes

                    let { albumCoverClassName: n, className: a, presentation: r } = e,
                        {
                            vibe: s,
                            sonataState: o,
                            advert: l,
                            fullscreenPlayer: c,
                            settings: { isMobile: d },
                            freePlayerAccess: _,
                            freeAccess: b,
                            user: h,
                        } = (0, Y.g)(),
                        { openIntroModalFromPlay: g } = (0, tA.e)(),
                        { formatMessage: f } = (0, v.A)(),
                        A = (0, tx.z)(),
                        y = (0, t_.d)(),
                        { isLiked: E, handleLike: k, isDisliked: N, handleDislike: P } = (0, tk.f)(),
                        I = (0, tf.e)(),
                        // for PulseSync: BEGIN read the improved wave-layout preference
                        pulseSyncImprovedWaveLayoutEnabled = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.improvedWaveLayout', true),
                        // for PulseSync: END read the improved wave-layout preference
                        S = (0, tb.P)(),
                        B = (0, tc.g)(),
                        w = (0, tv.r)(),
                        O = (0, td.D)(),
                        { screen: R } = (0, M.j)(),
                        L = null == R ? void 0 : R.pageIdForFrom,
                        { togglePlay: V } = (0, K.B)({
                            seeds: null != (i = null == (t = s.meta) ? void 0 : t.seeds) ? i : [],
                            pageIdForFrom: L,
                            blockIdForFrom: ''.concat(x.EntityTypes.MyWave, '-').concat(eW.U.RADIO),
                            onPlayInterrupted: () => _.showRestrictionModal(tp.W.Interrupted),
                        }),
                        W = o.entityMeta,
                        D = null == W ? void 0 : W.mainAlbum,
                        { playButtonVariant: F, shouldKeepMobileSpacingOnPause: U } = r,
                        z = 'inline' !== F,
                        H = !o.isPlaying && !W,
                        X = (0, T.c)(() => {
                            if (o.entityMeta) {
                                if (c.isOpened) return void c.close();
                                c.open();
                            }
                        });
                    // for PulseSync: BEGIN open and restore fallback synchronized lyrics from wave controls
                    const screenNavigation = (0, e0.S)(),
                        pulseSyncWaveSyncLyricsAvailable =
                            !!(null == W ? void 0 : W.isSyncLyricsAvailable) ||
                            !!(null == W ? void 0 : W.isSyncLyricsAvailableWithOfflineFeature) ||
                            !!(null == W ? void 0 : W.hasSyncLyrics) ||
                            (!!(null == W ? void 0 : W.id) &&
                                'function' == typeof (null == c.syncLyrics ? void 0 : c.syncLyrics.hasLyricsForTrack) &&
                                c.syncLyrics.hasLyricsForTrack(W.id)),
                        pulseSyncOpenWaveSyncLyrics = (0, T.c)(() => {
                            (c.showSyncLyrics(),
                                screenNavigation({
                                    to: x.AppScreen.PlayerScreen,
                                }));
                        }),
                        pulseSyncWaveSyncLyricsLabel = ''
                            .concat(
                                f({
                                    id: 'interface-actions.open-sync-lyrics',
                                }),
                                ' ',
                            )
                            .concat(
                                f({
                                    id: 'warning-messages.can-break-accessibility',
                                }),
                            );
                    (0, p.useEffect)(() => {
                        const trackId = null == W ? void 0 : W.id;
                        const nativeAvailable =
                            (null == W ? void 0 : W.isSyncLyricsAvailable) ||
                            (null == W ? void 0 : W.isSyncLyricsAvailableWithOfflineFeature) ||
                            (null == W ? void 0 : W.hasSyncLyrics);
                        let lrclibEnabled = !0;
                        try {
                            lrclibEnabled = window.nativeSettings?.get('modSettings.lrclib.useText') !== !1;
                        } catch (_error) {}
                        if (
                            trackId &&
                            !(null == W ? void 0 : W.isNonMusic) &&
                            c.syncLyrics.currentTrackId !== trackId &&
                            (nativeAvailable || lrclibEnabled || W.trackSource === 'UGC')
                        ) {
                            c.syncLyrics.getData(trackId);
                        }
                        c.syncLyrics.prefetchNextTrack(I);
                    }, [
                        null == W ? void 0 : W.id,
                        null == W ? void 0 : W.isSyncLyricsAvailable,
                        null == W ? void 0 : W.isSyncLyricsAvailableWithOfflineFeature,
                        null == W ? void 0 : W.hasSyncLyrics,
                        null == W ? void 0 : W.isNonMusic,
                        null == W ? void 0 : W.trackSource,
                        c.syncLyrics.currentTrackId,
                        c.syncLyrics,
                        I,
                    ]);
                    (0, p.useEffect)(() => {
                        const trackId = null == W ? void 0 : W.id;
                        if (!trackId || String(c.syncLyrics.currentTrackId) !== String(trackId) || c.syncLyrics.isLoadingForTrack(trackId)) return;
                        if (c.syncLyrics.isRejected || c.syncLyrics.hasInvalidLyrics) {
                            c.autoHideSyncLyrics(trackId);
                            return;
                        }
                        if (trackId && c.syncLyrics.hasLyricsForTrack(trackId)) c.restoreSyncLyricsForTrack(trackId);
                    }, [
                        null == W ? void 0 : W.id,
                        c.syncLyrics.currentTrackId,
                        c.syncLyrics.lines,
                        c.syncLyrics.isLoading,
                        c.syncLyrics.isRejected,
                        c.syncLyrics.hasInvalidLyrics,
                        c.syncLyrics.isResolved,
                        c.syncLyrics,
                        c.autoHideSyncLyrics,
                        c.restoreSyncLyricsForTrack,
                    ]);
                    // for PulseSync: END open and restore fallback synchronized lyrics from wave controls
                    (0, p.useEffect)(() => {
                        if (!o.isGenerativeContext)
                            return (
                                null == A || A.addShortcutsListener(tg.M.MAIN, th.l.TOGGLE_FULLSCREEN_PLAYER, X),
                                null == A || A.addShortcutsListener(tg.M.MAIN, th.l.LIKE, k),
                                null == A || A.addShortcutsListener(tg.M.MAIN, th.l.DISLIKE, P),
                                () => {
                                    (null == A || A.removeShortcutsListener(tg.M.MAIN, th.l.TOGGLE_FULLSCREEN_PLAYER),
                                        null == A || A.removeShortcutsListener(tg.M.MAIN, th.l.LIKE),
                                        null == A || A.removeShortcutsListener(tg.M.MAIN, th.l.DISLIKE));
                                }
                            );
                    }, [P, k, A, o.isGenerativeContext, o.entityMeta, X]);
                    let G = (0, T.c)(async (e, t) => {
                            (t && (0, em.P)(t, t1().ripple), await y(o, e));
                        }),
                        pulseSyncMigration_W_24 = (0, T.c)((e) => {
                            ((0, em.P)(e, t1().ripple), P());
                        }),
                        $ = (0, T.c)((e) => {
                            (e && !d && (0, em.P)(e, t1().ripple), k());
                        }),
                        Z = (0, T.c)(() => {
                            if (l.isAdvertShown) {
                                var e;
                                null == w || null == (e = w.audioAdvertPlayback) || e.togglePause();
                                return;
                            }
                            if (!g())
                                if (W)
                                    (null == I || I.togglePause(),
                                        O({ actionType: o.isPlaying ? x.ActionType.Pause : x.ActionType.Play, userInteractionType: x.UserInteractionType.Tap }));
                                else {
                                    if (b.isVibeStartRestricted) return;
                                    (V(), o.isPlaying || B());
                                }
                        }),
                        J = (0, T.c)((e) => {
                            ('cover' !== F && (0, em.P)(e, t1().ripple), S() || Z());
                        });
                    (0, p.useEffect)(
                        () => (
                            null == A || A.addShortcutsListener(tg.M.MAIN, th.l.TOGGLE_PLAY, Z),
                            () => {
                                null == A || A.removeShortcutsListener(tg.M.MAIN, th.l.TOGGLE_PLAY);
                            }
                        ),
                        [Z, A],
                    );
                    let Q = (0, p.useCallback)(
                            () =>
                                (0, u.jsx)(tj.D, {
                                    className: (0, m.$)({
                                        [t1().button]: 'cover' !== F,
                                        [t1().button_play]: 'cover' !== F && !o.isPlaying,
                                        [t1().button_standalone]: 'standalone' === F,
                                        [t1().playButton]: 'cover' === F,
                                    }),
                                    isPlaying: o.isPlaying,
                                    iconSize: !z && U ? 'xs' : void 0,
                                    iconClassName: (0, m.$)({ [t1().standalonePlayButtonIcon]: z, [t1().playButtonIcon]: 'cover' === F }),
                                    color: 'secondary',
                                    onClick: J,
                                }),
                            [J, o.isPlaying, F, z, U],
                        ),
                        ee = (0, j.L)(() => {
                            let e = !W && !h.hasPlus && b.isFreePlaybackDisabled;
                            return e
                                ? h.isAuthorized
                                    ? (0, u.jsx)(tC.S, { isEnabled: b.isVibeStartRestricted, placement: 'top', textVariant: 'vibe', renderChildren: Q })
                                    : (0, u.jsx)(tE.Z, { isEnabled: e, placement: 'top', textVariant: 'vibe', renderChildren: Q })
                                : Q();
                        }),
                        et = (0, j.L)(() =>
                            d
                                ? null
                                : (0, u.jsx)(tm.r, {
                                      className: t1().changeVolume,
                                      buttonClassName: t1().button,
                                      verticalSliderClassName: t1().verticalSlider,
                                      variant: tu.q.VERTICAL,
                                      sonataVolume: o.volume,
                                      onVolumeClick: G,
                                  }),
                        );
                    return (0, u.jsxs)('section', {
                        role: 'region',
                        'aria-label': f({ id: 'a11y-regions.player' }),
                        className: (0, m.$)(t1().root, a),
                        'data-test-id': C.e8.player.VIBE_PLAYERBAR,
                        children: [
                            (0, u.jsx)(tO, { album: D, className: n, playButton: z ? ee : void 0 }),
                            (0, u.jsxs)('div', {
                                // for PulseSync: BEGIN apply the custom wave grid only when layout improvements are enabled
                                className: (0, m.$)(t1().progress, {
                                    [t1().progress_visible]: !H,
                                    PulseSync_waveProgress_improved: pulseSyncImprovedWaveLayoutEnabled,
                                }),
                                // for PulseSync: END apply the custom wave grid only when layout improvements are enabled
                                children: [
                                    // for PulseSync: BEGIN left control group and fullscreen button beside centered wave progress
                                    (0, u.jsxs)('div', {
                                        className: 'PulseSync_waveSideControls PulseSync_waveSideControls_left',
                                        children: [
                                            pulseSyncImprovedWaveLayoutEnabled &&
                                                (0, u.jsx)(pulseSyncWaveButton.$, {
                                                    className: t1().button,
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    variant: 'text',
                                                    disabled: !W || o.isGenerativeContext || l.isAdvertShown,
                                                    withRipple: false,
                                                    'aria-label': f({
                                                        id: 'player-actions.fullscreen-button',
                                                    }),
                                                    icon: (0, u.jsx)(pulseSyncWaveIcon.I, {
                                                        variant: 'fullscreen',
                                                        size: 'xs',
                                                    }),
                                                    onClick: X,
                                                }),
                                            et,
                                            d && !z && ee,
                                            !d &&
                                                (0, u.jsx)(ty._, {
                                                    className: t1().button,
                                                    disabled: !W || l.isAdvertShown,
                                                    isDisliked: N,
                                                    onClick: pulseSyncMigration_W_24,
                                                    iconSize: 'xs',
                                                }),
                                        ],
                                    }),
                                    // for PulseSync: END left control group and fullscreen button beside centered wave progress
                                    r.shouldShowTrackInfo &&
                                        (0, u.jsx)(ik, {
                                            shouldShowArtists: r.shouldShowArtists,
                                            shouldShowArtistsWithTrackTitle: r.shouldShowArtistsWithTrackTitle,
                                            shouldKeepMobileSpacingOnPause: U,
                                        }),
                                    // for PulseSync: BEGIN right control group beside centered wave progress
                                    (0, u.jsxs)('div', {
                                        className: 'PulseSync_waveSideControls PulseSync_waveSideControls_right',
                                        children: [
                                            r.shouldShowTrackInfo &&
                                                (0, u.jsx)(tT.c, {
                                                    className: (0, m.$)(t1().button, {
                                                        [t1().likeButton_mobilePaused]: 'cover' === F,
                                                    }),
                                                    disabled: !W || l.isAdvertShown,
                                                    isLiked: E,
                                                    onClick: $,
                                                    iconSize: 'xs',
                                                }),
                                            // for PulseSync: BEGIN Yandex Station cast and synchronized lyrics buttons in wave controls
                                            (0, u.jsx)(pulseSyncWaveCastControl, {
                                                buttonClassName: t1().button,
                                                disabled: l.isAdvertShown,
                                            }),
                                            pulseSyncImprovedWaveLayoutEnabled &&
                                                !pulseSyncIsYandexStationCastEnabled() &&
                                                !(null == W ? void 0 : W.isNonMusic) &&
                                                !l.isAdvertShown &&
                                                (0, u.jsx)(pulseSyncWaveButton.$, {
                                                    className: t1().button,
                                                    radius: 'round',
                                                    size: 'xxxs',
                                                    variant: 'text',
                                                    disabled: !pulseSyncWaveSyncLyricsAvailable || o.isGenerativeContext,
                                                    'aria-hidden': !pulseSyncWaveSyncLyricsAvailable,
                                                    withRipple: !1,
                                                    'aria-label': pulseSyncWaveSyncLyricsLabel,
                                                    icon: (0, u.jsx)(pulseSyncWaveIcon.I, {
                                                        variant: 'syncLyrics',
                                                        size: 'xs',
                                                    }),
                                                    onClick: pulseSyncOpenWaveSyncLyrics,
                                                }),
                                            // for PulseSync: END Yandex Station cast and synchronized lyrics buttons in wave controls
                                            !d &&
                                                // for PulseSync: BEGIN place the wave context menu in the right control group
                                                (0, u.jsx)(t9, {
                                                    buttonClassName: (0, m.$)(t1().button, t1().important),
                                                    'data-test-id': C.e8.player.VIBE_CONTEXT_MENU_BUTTON,
                                                }),
                                            // for PulseSync: END place the wave context menu in the right control group
                                        ],
                                    }),
                                    // for PulseSync: END right control group beside centered wave progress
                                    (0, u.jsx)(tN.e, {}),
                                ],
                            }),
                            !d && (0, u.jsx)(iB, {}),
                        ],
                    });
                }),
                iO = { minFontSize: 24, maxFontSize: 64, maxLines: 2, lineHeight: 0.9 },
                iM = { minFontSize: 48, maxFontSize: 104, maxLines: 4, lineHeight: 0.9 },
                iR = { minFontSize: 48, maxFontSize: 104, maxLines: void 0, lineHeight: 1.1 },
                iL = {
                    minFontSize: 14,
                    maxFontSize: 20,
                    lineHeight: 1,
                    styleVariants: [
                        { fontSize: 20, lineHeight: 1 },
                        { fontSize: 16, lineHeight: 1 },
                        { fontSize: 14, lineHeight: 16 / 14 },
                    ],
                };
            var iV = i(98017),
                iW = i.n(iV);
            let iD = (0, _.PA)((e) => {
                var t;
                let { artist: i, withLink: n, onClick: a, featCoverUri: r } = e,
                    { formatMessage: s } = (0, v.A)(),
                    o = (0, e0.S)(),
                    l = null != r ? r : null == (t = i.cutoutCover) ? void 0 : t.uri,
                    c = s({ id: 'entity-names.artist-name' }, { artistName: i.name }),
                    d = (0, T.c)(() => {
                        o({ to: x.AppScreen.ArtistScreen });
                    }),
                    m = (0, u.jsx)(N._V, {
                        className: iW().cover,
                        fit: 'contain',
                        src: l,
                        size: 'orig',
                        withAvatarReplace: !0,
                        alt: c,
                        'aria-hidden': !0,
                        withLoadingIndicator: !1,
                    });
                return n
                    ? (0, u.jsx)(tI.N, { className: iW().root, href: i.url, onClick: d, 'aria-hidden': !0, 'data-test-id': C.e8.vibe.VIBE_ARTIST_COVER, children: m })
                    : (0, u.jsx)('div', { className: iW().root, onClick: a, 'aria-hidden': !0, 'data-test-id': C.e8.vibe.VIBE_ARTIST_COVER, children: m });
            });
            var iF = i(18896),
                iU = i(58495),
                iz = i(20584),
                iH = i(18593),
                iK = i(76794),
                iY = i(51724),
                iX = i(15461),
                iG = i.n(iX),
                iq = i(53845),
                i$ = i.n(iq);
            let iZ = (0, _.PA)((e) => {
                let { context: t, isResetAvailable: i, isHidden: n, onReset: a, children: r, contextControl: s, onOpenChange: o, className: l } = e,
                    {
                        vibe: c,
                        sonataState: d,
                        settings: { isMobile: _ },
                        main: b,
                    } = (0, Y.g)(),
                    { formatMessage: h } = (0, v.A)(),
                    g = (0, tx.z)(),
                    [x, f] = (0, p.useState)(!1),
                    [A, y] = (0, E.d)(),
                    N = !!t && !n,
                    P = x && N && !s && !!r,
                    I = P || !!s,
                    B = c.isMyVibe && d.isVibeContext;
                ((0, ir.mf)(s ? null : A, iL),
                    (0, p.useEffect)(() => {
                        N || f(!1);
                    }, [N]),
                    (0, p.useEffect)(() => {
                        if (I) return (null == g || g.disable(), () => (null == g ? void 0 : g.enable()));
                    }, [I, g]));
                let w = (0, T.c)(() => {
                        (f(!1), a());
                    }),
                    O = (0, T.c)((e) => {
                        (f(e), null == o || o(e));
                    }),
                    M = (0, j.L)(() =>
                        t
                            ? r
                                ? (0, u.jsx)(tR.W1, {
                                      label: (0, u.jsxs)('span', {
                                          className: i$().label,
                                          children: [
                                              (0, u.jsx)(S.HL, { variant: 'span', className: iG().context, lineClamp: 2, children: t }),
                                              (0, u.jsx)(Z.I, {
                                                  variant: 'arrowDown',
                                                  size: 'xxs',
                                                  className: (0, m.$)(i$().arrow, { [i$().arrow_open]: P }),
                                                  'aria-hidden': !0,
                                              }),
                                          ],
                                      }),
                                      className: i$().trigger,
                                      wrapperClassName: (0, m.$)(i$().triggerContainer, { [i$().triggerContainer_hidden]: !!s }),
                                      menuClassName: (0, m.$)(i$().menu, { [i$().menu_touch]: _ }),
                                      radius: 'xxxl',
                                      icon: null,
                                      open: P,
                                      onOpenChange: O,
                                      isMobile: !1,
                                      returnFocus: !s,
                                      offsetOptions: 4,
                                      ariaLabel: ''.concat(t, ': ').concat(h({ id: 'interface-actions.context-menu' })),
                                      tabIndex: n ? -1 : void 0,
                                      containerDataTestId: C.e8.vibe.VIBE_PAGE_CONTEXT_MENU,
                                      'data-test-id': C.e8.vibe.VIBE_PAGE_CONTEXT_MENU_BUTTON,
                                      children: !s && r,
                                  })
                                : (0, u.jsx)('div', {
                                      className: B ? iG().container : i$().staticContext,
                                      children: (0, u.jsx)(S.HL, {
                                          variant: 'span',
                                          className: iG().context,
                                          lineClamp: 2,
                                          'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_STATIC_TEXT,
                                          children: t,
                                      }),
                                  })
                            : null,
                    );
                return (0, u.jsxs)('div', {
                    ref: y,
                    className: (0, m.$)(iG().root, i$().root, l, { [iG().root_visible]: N, [iG().root_withEntryPointButton]: b.withEntryPointButton }),
                    'aria-hidden': !N,
                    inert: !N,
                    'data-test-id': C.e8.vibe.VIBE_PAGE_CONTEXT_BLOCK,
                    children: [
                        t && s && (0, u.jsx)('div', { className: (0, m.$)(i$().staticContext, iG().context), children: s }),
                        M,
                        t &&
                            i &&
                            (0, u.jsx)(k.$, {
                                className: (0, m.$)(iG().button, i$().resetButton),
                                radius: 'round',
                                onClick: w,
                                'aria-label': h({ id: 'interface-actions.reset-context' }, { context: t }),
                                tabIndex: n ? -1 : void 0,
                                'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                children: (0, u.jsx)(Z.I, { variant: 'close', size: 'xs', 'aria-hidden': !0, 'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_BUTTON_ICON }),
                            }),
                    ],
                });
            });
            var iJ = i(70134),
                iQ = i(38035),
                i0 = i(79390),
                i1 = i(25555),
                i2 = i(93091),
                i8 = i(27817),
                i5 = i(64546),
                i9 = i(6215),
                i6 = i(54243),
                i4 = i(64247);
            let i7 = (0, _.PA)((e) => {
                let { artist: t, className: i, iconClassName: n, likeActiveClassName: a } = e,
                    {
                        user: r,
                        library: s,
                        pinsCollection: o,
                        settings: { isMobile: l },
                    } = (0, Y.g)(),
                    { shareLink: c, pathname: d } = (0, tK.b)('/artist/:artistId', { params: { artistId: t.id } }),
                    _ = s.isArtistLiked(t.id),
                    p = (0, i1.I)({
                        action: async () => (await s.toggleArtistLike({ entityId: t.id, userId: r.account.data.uid })) === i0.f.OK,
                        notification: (0, u.jsx)(i6.T, { artist: { ...t, url: d, isLiked: !_ } }),
                    }),
                    b = (0, i9.E)(t.id),
                    v = o.isPinned(b),
                    h = (0, i1.I)({
                        action: async () => !!(await o.toggleArtistPin({ id: t.id }, b)),
                        notification: (0, u.jsx)(i4.l, { artist: { ...t, url: d, isPinned: !v } }),
                    });
                return (0, u.jsxs)(u.Fragment, {
                    children: [
                        !l && (0, u.jsx)(i5.WithOffline, { fallback: (0, u.jsx)(i8.L, { className: i, iconClassName: n, onClick: h, isPinned: v }) }),
                        (0, u.jsx)(i5.WithOffline, {
                            fallback: (0, u.jsx)(i2.T, {
                                className: (0, m.$)(i, _ && a),
                                iconClassName: n,
                                onClick: p,
                                isLiked: _,
                                disabled: !r.isAuthorized || !t.isAvailable,
                            }),
                        }),
                        (0, u.jsx)(tG.H, {
                            withNotification: !l,
                            className: i,
                            iconClassName: n,
                            shareLink: c,
                            entityMeta: { variant: tz.Y.ARTIST, id: t.id, title: t.name, path: d },
                            withSubmenu: !1,
                        }),
                    ],
                });
            });
            var i3 = i(60385),
                ne = i(554),
                nt = i(18243),
                ni = i(99007),
                nn = i(30832),
                na = i(6322);
            let nr = (0, _.PA)((e) => {
                var t;
                let { playlist: i, className: n, iconClassName: a, likeActiveClassName: r, shareMenuClassName: s, ownerName: o } = e,
                    {
                        user: l,
                        library: c,
                        pinsCollection: d,
                        settings: { isMobile: _ },
                    } = (0, Y.g)(),
                    p = i.uuid ? '/playlists/:playlistUuid' : '/users/:userId/playlists/:kind',
                    b = { playlistUuid: null != (t = i.uuid) ? t : '', userId: i.uid, kind: i.kind },
                    { shareLink: v, pathname: h } = (0, tK.b)(p, { params: b }),
                    { href: g } = (0, tt.u)(p, { params: b }),
                    x = i.kind === ni.j.LIKE,
                    f = l.isAuthorized && i.uid === l.account.data.uid,
                    A = (i.visibility === i3.L.PUBLIC || x) && i.isAvailable,
                    C = c.isPlaylistLiked((0, ne.m)(i)),
                    y = (0, i1.I)({
                        action: async () => (await c.togglePlaylistLike({ entityId: (0, ne.m)(i), userId: l.account.data.uid, ownerId: i.uid, kindId: i.kind })) === i0.f.OK,
                        notification: (0, u.jsx)(nn.T, { playlist: { ...i, url: g, isLiked: !C } }),
                    }),
                    T = (0, nt.f)(i),
                    E = d.isPinned(T),
                    j = (0, i1.I)({
                        action: async () => !!(await d.togglePlaylistPin({ uid: i.uid, kind: i.kind }, T)),
                        notification: (0, u.jsx)(na.l, { playlist: { ...i, url: g, isPinned: !E } }),
                    });
                return (0, u.jsxs)(u.Fragment, {
                    children: [
                        !_ && (0, u.jsx)(i8.L, { className: n, iconClassName: a, onClick: j, isPinned: E }),
                        !f && !x && (0, u.jsx)(i2.T, { className: (0, m.$)(n, C && r), iconClassName: a, onClick: y, isLiked: C, disabled: !l.isAuthorized }),
                        (0, u.jsx)(tG.H, {
                            withNotification: !_,
                            withSubmenu: !_,
                            className: n,
                            iconClassName: a,
                            shareLink: v,
                            menuClassName: s,
                            disabled: !A,
                            entityMeta: { variant: tz.Y.PLAYLIST, playlistOwnerName: o, playlistOwnerUid: i.uid, id: i.kind, title: i.title, path: h },
                        }),
                    ],
                });
            });
            var ns = i(65654);
            let no = (0, _.PA)((e) => {
                var t;
                let { track: i, className: n, iconClassName: a, likeActiveClassName: r, shareMenuClassName: s, artistName: o, artistId: l } = e,
                    {
                        user: c,
                        library: d,
                        settings: { isMobile: _ },
                    } = (0, Y.g)(),
                    p = i.albumId ? '/album/:albumId/track/:trackId' : '/track/:trackId',
                    { shareLink: b, pathname: v } = (0, tK.b)(p, { params: { albumId: null != (t = i.albumId) ? t : '', trackId: i.id } }),
                    h = d.isTrackLiked(i.id),
                    g = (0, i1.I)({
                        action: async () => (await d.toggleTrackLike({ entityId: i.id, userId: c.account.data.uid, albumId: i.albumId })) === i0.f.OK,
                        notification: (0, u.jsx)(ns.T, { track: { ...i, isLiked: !h } }),
                    });
                return (0, u.jsxs)(u.Fragment, {
                    children: [
                        (0, u.jsx)(i5.WithOffline, {
                            fallback: (0, u.jsx)(i2.T, { className: (0, m.$)(n, h && r), iconClassName: a, onClick: g, isLiked: h, disabled: !c.isAuthorized }),
                        }),
                        i.isNonUserGenerated &&
                            (0, u.jsx)(tG.H, {
                                withNotification: !_,
                                withSubmenu: !_,
                                className: n,
                                iconClassName: a,
                                shareLink: b,
                                menuClassName: s,
                                entityMeta: { variant: tz.Y.TRACK, trackArtistName: o, trackArtistId: l, id: i.id, title: i.title, path: v, trackAlbumId: i.albumId },
                            }),
                    ],
                });
            });
            var nl = i(2147),
                nc = i(21869);
            let nd = (0, _.PA)((e) => {
                    let { target: t, vibe: i } = e,
                        n = (0, nl.K)(i);
                    if (i)
                        return (0, u.jsxs)(u.Fragment, {
                            children: [
                                (0, u.jsx)(nc.S, {
                                    vibe: i,
                                    onLikeClick: n,
                                    className: i$().menuItem,
                                    likeActiveClassName: i$().menuItem_active,
                                    iconClassName: i$().menuItemIcon,
                                }),
                                (0, u.jsx)(iJ.u, { vibe: i, className: i$().menuItem, iconClassName: i$().menuItemIcon }),
                            ],
                        });
                    switch (t.type) {
                        case iH.K.Album:
                            return (0, u.jsx)(iQ.z, {
                                className: i$().menuItem,
                                likeActiveClassName: i$().menuItem_active,
                                iconClassName: i$().menuItemIcon,
                                shareMenuClassName: i$().shareMenu,
                                album: t.data,
                                artistName: t.data.artistName,
                                artistId: t.data.artistId,
                            });
                        case iH.K.Artist:
                            return (0, u.jsx)(i7, {
                                className: i$().menuItem,
                                likeActiveClassName: i$().menuItem_active,
                                iconClassName: i$().menuItemIcon,
                                artist: t.data,
                            });
                        case iH.K.Playlist:
                            return (0, u.jsx)(nr, {
                                className: i$().menuItem,
                                likeActiveClassName: i$().menuItem_active,
                                iconClassName: i$().menuItemIcon,
                                shareMenuClassName: i$().shareMenu,
                                playlist: t.data,
                                ownerName: t.data.ownerName,
                            });
                        case iH.K.Various:
                            return (0, u.jsx)(no, {
                                className: i$().menuItem,
                                likeActiveClassName: i$().menuItem_active,
                                iconClassName: i$().menuItemIcon,
                                shareMenuClassName: i$().shareMenu,
                                track: t.data,
                                artistName: t.data.artistName,
                                artistId: t.data.artistId,
                            });
                    }
                }),
                nu = (0, _.PA)((e) => {
                    var t, i, n, a, r;
                    let { onClick: s, ...o } = e,
                        l = (0, tf.e)(),
                        {
                            vibe: c,
                            sonataState: { contextType: d, contextId: m, entityMeta: _, isVibeContext: b },
                        } = (0, Y.g)(),
                        v = (0, iU.D)(d, m),
                        h = ((e, t) => {
                            var i, n, a, r, s, o, l, c, d, u, m, _, p, b, v, h, g, x, f, A, C;
                            switch (null != t ? t : null == e ? void 0 : e.sourceContextType) {
                                case iz.h.SEARCH:
                                case iz.h.MUSIC_HISTORY:
                                case iz.h.MUSIC_HISTORY_SEARCH:
                                case iz.h.DOWNLOADED_TRACKS:
                                case iz.h.USER_TRACKS:
                                case iz.h.ARTIST_FAMILIAR_FROM_WAVE:
                                case iz.h.ARTIST_MY_COLLECTION:
                                    return;
                            }
                            switch (null == e ? void 0 : e.type) {
                                case iH.K.Album: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: Number(t.id),
                                            title: null != (r = t.title) ? r : '',
                                            type: t.type,
                                            coverUri: t.coverUri,
                                            artistName: null == (n = t.artists) || null == (i = n[0]) ? void 0 : i.name,
                                            artistId: (null == (a = t.artists) ? void 0 : a[0]) ? String(t.artists[0].id) : void 0,
                                        },
                                    };
                                }
                                case iH.K.Artist: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: String(t.id),
                                            name: null == (s = t.artist) ? void 0 : s.name,
                                            coverUri: null == (l = t.artist) || null == (o = l.cover) ? void 0 : o.uri,
                                            isAvailable: !t.artist || (0, iY.f)(t.artist).available,
                                        },
                                    };
                                }
                                case iH.K.Various: {
                                    let { meta: t } = e;
                                    return {
                                        type: e.type,
                                        data: {
                                            id: String(t.id),
                                            albumId: null == (d = t.albums) || null == (c = d[0]) ? void 0 : c.id,
                                            title: null != (p = t.title) ? p : '',
                                            type: t.type,
                                            coverUri: t.coverUri,
                                            isNonUserGenerated: t.trackSource !== iK.J.UGC && t.trackSource !== iK.J.OWN_REPLACED_TO_UGC,
                                            artistName: null == (m = t.artists) || null == (u = m[0]) ? void 0 : u.name,
                                            artistId: (null == (_ = t.artists) ? void 0 : _[0]) ? String(t.artists[0].id) : void 0,
                                        },
                                    };
                                }
                                case iH.K.Playlist: {
                                    let { meta: t } = e,
                                        [i, n] = String(t.id).split(':'),
                                        a = null != (x = t.uid) ? x : Number(i),
                                        r = null != (f = t.kind) ? f : Number(n);
                                    if (!Number.isFinite(a) || !Number.isFinite(r)) return;
                                    return {
                                        type: e.type,
                                        data: {
                                            uid: a,
                                            kind: r,
                                            uuid: null != (A = t.playlistUuid) ? A : t.uuid,
                                            title: t.title,
                                            coverUri: (null == (b = t.cover) ? void 0 : b.uri) || (null == (h = t.cover) || null == (v = h.itemsUri) ? void 0 : v[0]),
                                            visibility: t.visibility,
                                            isAvailable: null == (C = t.available) || C,
                                            ownerName: null == (g = t.owner) ? void 0 : g.name,
                                        },
                                    };
                                }
                                default:
                                    return;
                            }
                        })(
                            d ? (null == l || null == (t = l.state.currentContext.value) ? void 0 : t.data) : void 0,
                            _
                                ? null == l || null == (n = l.state.queueState.currentEntity.value) || null == (i = n.sourceContext)
                                    ? void 0
                                    : i.data.sourceContextType
                                : void 0,
                        ),
                        g = (0, p.useCallback)((e) => (0, u.jsx)(iZ, { ...o, ...e, onReset: s }), [s, o]);
                    return b && (null == (a = c.meta) ? void 0 : a.stationType) === eb.q7
                        ? (0, u.jsx)(iF.w, { vibe: c.meta, context: o.context, className: i$().menuItem, renderContextButton: g }, v)
                        : b && (null == (r = c.meta) ? void 0 : r.isLikeEnabled)
                          ? (0, u.jsx)(A.F, {
                                blockId: eW.U.VIBE_CONTEXT_MENU,
                                blockType: eW.U.VIBE_CONTEXT_MENU,
                                blockPosX: 1,
                                blockPosY: 1,
                                objectsCount: 1,
                                children: (0, u.jsx)(eQ.B, {
                                    objectType: x.DomainObjectType.Wave,
                                    objectId: c.meta.seedsId,
                                    objectPosX: 1,
                                    objectPosY: 1,
                                    children: (0, p.createElement)(iZ, { ...o, key: v, onReset: s }, (0, u.jsx)(nd, { vibe: c.meta })),
                                }),
                            })
                          : (0, p.createElement)(iZ, { ...o, key: v, onReset: s }, h && (0, u.jsx)(nd, { target: h }));
                }),
                nm = (e) => {
                    var t;
                    return null != (t = e.fallbackMaxLines) ? t : e.maxLines;
                };
            var n_ = i(76533),
                np = i.n(n_);
            let nb = (e) => {
                    let { textOptions: t, children: i } = e,
                        { setContainerRef: n, lineClamp: a } = ((e) => {
                            let [t, i] = (0, E.d)(),
                                [n, a] = (0, p.useState)(() => nm(e));
                            return (
                                (0, p.useEffect)(() => {
                                    a(nm(e));
                                }, [e.fallbackMaxLines, e.maxLines]),
                                (0, ir.mf)(t, e, a),
                                { setContainerRef: i, lineClamp: n }
                            );
                        })(t);
                    return (0, u.jsx)('div', {
                        ref: n,
                        className: np().root,
                        'data-test-id': C.e8.vibe.VIBE_DYNAMIC_ARTISTS,
                        children: (0, p.cloneElement)(i, { lineClamp: a }),
                    });
                },
                nv = {
                    src: '/_next/static/media/q2v-glow-w120.1677f964.png',
                    height: 256,
                    width: 400,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAMAAABPT11nAAAAJ1BMVEX/e//qkv/7XPX4vv/0UO/nYPj6UO7sP+beSvr6Ren/VvL8k/nrff8yHG/VAAAADHRSTlMBZCkReHVo/v3OUx1DIc6HAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAHklEQVR4nGNggANmRlYWNiYGBgZGHg52Ti5kESgAAAflAFodTC0aAAAAAElFTkSuQmCC',
                    blurWidth: 8,
                    blurHeight: 5,
                },
                nh = {
                    src: '/_next/static/media/q2v-glow-w160.81b6098e.png',
                    height: 256,
                    width: 480,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAMAAACEE47CAAAAGFBMVEVMaXH/cf30Quf+Tu7ZTvDNZPvhlP/vdPdHyLt4AAAACHRSTlMADLtextdqZIlEHsoAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAAdSURBVHicY2BgYGBgZGRkYGBgY2VhYmJmRGJApQAD1gA1KQvxbwAAAABJRU5ErkJggg==',
                    blurWidth: 8,
                    blurHeight: 4,
                },
                ng = {
                    src: '/_next/static/media/q2v-glow-w200.3dd3deeb.png',
                    height: 256,
                    width: 560,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAECAMAAACEE47CAAAAGFBMVEX/eftMaXH4P+X/T+3UUvTHZ/vflP/lS+7LLK/gAAAACHRSTlMIALNXwM9gvU78oPkAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAAdSURBVHicY2BkZGRkYGBgZGBjZWFnYmJmQDBgUgAFNABFuS+NPAAAAABJRU5ErkJggg==',
                    blurWidth: 8,
                    blurHeight: 4,
                },
                nx = {
                    src: '/_next/static/media/q2v-glow-w240.520a1100.png',
                    height: 256,
                    width: 640,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAMAAACZFr56AAAAIVBMVEX6UfH/Vf/haPn0P+bZjf/6RefTVPX///7NfP79Qub/X/R17Zh8AAAAC3RSTlMtAyrZGzfsB8+eGFOiud8AAAAJcEhZcwAAFiUAABYlAUlSJPAAAAAdSURBVHicY2BkYWJiYGVgZGDnYGNjZubkYoCJAAAEdABTyJLycgAAAABJRU5ErkJggg==',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                nf = {
                    src: '/_next/static/media/q2v-glow-w280.b6e7b279.png',
                    height: 256,
                    width: 720,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAMAAACZFr56AAAAIVBMVEX/Su7kZfryVfLyP+bUUvXZf/v/ZvXjqv/9POLfof/Fb/xpkARsAAAAC3RSTlMvJCrT4R4MBLkx67AUSkUAAAAJcEhZcwAAFiUAABYlAUlSJPAAAAAdSURBVHicY2BnZWRkYmBgY+DkYmFhZuZgYICJAAAE3wBW+41RHAAAAABJRU5ErkJggg==',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                nA = {
                    src: '/_next/static/media/q2v-glow-w320.6a3648a7.png',
                    height: 256,
                    width: 800,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAADCAMAAACZFr56AAAAHlBMVEXAVtzfRsj2TcbFTtj+W8itbuvtQMWsa+uxWOTYQ83r0pUkAAAACnRSTlM6OjG2DjOtobi1kYtftgAAAAlwSFlzAAALEwAACxMBAJqcGAAAAB1JREFUeJxjYGVgYGBkZGJhYOdgZuZkY2NigIkAAAPUAEdB7RkuAAAAAElFTkSuQmCC',
                    blurWidth: 8,
                    blurHeight: 3,
                },
                nC = {
                    src: '/_next/static/media/q2v-glow-w360.fc3c68a3.png',
                    height: 256,
                    width: 880,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAACCAMAAABSSm3fAAAAD1BMVEXkQ8uxYOfFUtv/UsWsg/ZbnY/NAAAABXRSTlNxcHMfH3sDujAAAAAJcEhZcwAACxMAAAsTAQCanBgAAAAZSURBVHicBcEBAQAAAIIgs/5vDlgiUBYVegD3ABpDksaVAAAAAElFTkSuQmCC',
                    blurWidth: 8,
                    blurHeight: 2,
                },
                ny = {
                    src: '/_next/static/media/q2v-glow-w400.265dfc0a.png',
                    height: 256,
                    width: 960,
                    blurDataURL:
                        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAACCAMAAABSSm3fAAAAD1BMVEXjQ8u+VOCtZ+v3UsOsf/DSwDGDAAAABXRSTlNsbWoiImB3+hEAAAAJcEhZcwAACxMAAAsTAQCanBgAAAATSURBVHicY2BhYmRkYGBgZoAxAADtABejooRHAAAAAElFTkSuQmCC',
                    blurWidth: 8,
                    blurHeight: 2,
                },
                nT = (e, t) => ({ '--q2v-glow-image': 'url('.concat(e.src, ')'), '--q2v-glow-aspect-ratio': t }),
                nE = (0, _.PA)((e) => {
                    var t;
                    let { context: i, isResetAvailable: n, isHidden: a, onClick: r, className: s } = e,
                        { vibe: o, sonataState: l, main: c } = (0, Y.g)(),
                        { formatMessage: d } = (0, v.A)(),
                        [_, b] = (0, E.d)(),
                        [h, g] = (0, E.d)(),
                        [x, f] = (0, p.useState)(null);
                    (0, ir.mf)(_, iL);
                    let A = (0, tc.g)(),
                        y = d({ id: 'interface-actions.reset-context' }, { context: i }),
                        N = (0, T.c)(() => {
                            (r(), A());
                        }),
                        P = !!(null == (t = o.meta) ? void 0 : t.isQ2V) && l.isVibeContext;
                    (0, p.useLayoutEffect)(() => {
                        if (!P || !n || null === h) return void f(null);
                        let e = () => {
                            let { width: e } = h.getBoundingClientRect();
                            e > 0 && f(e);
                        };
                        e();
                        let t = new ResizeObserver(e);
                        return (
                            t.observe(h),
                            () => {
                                t.disconnect();
                            }
                        );
                    }, [h, i, P, n]);
                    let I = (0, j.L)(() => {
                            if (x)
                                return ((e) =>
                                    e < 120
                                        ? nT(nv, '200 / 128')
                                        : e < 160
                                          ? nT(nh, '240 / 128')
                                          : e < 200
                                            ? nT(ng, '280 / 128')
                                            : e < 240
                                              ? nT(nx, '320 / 128')
                                              : e < 280
                                                ? nT(nf, '360 / 128')
                                                : e < 320
                                                  ? nT(nA, '400 / 128')
                                                  : e < 360
                                                    ? nT(nC, '440 / 128')
                                                    : nT(ny, '480 / 128'))(x);
                        }),
                        B = (0, j.L)(() =>
                            i
                                ? n
                                    ? (0, u.jsxs)(k.$, {
                                          ref: g,
                                          className: (0, m.$)(iG().button, { [iG().button_q2v]: P }),
                                          radius: 'xxxl',
                                          withHover: !0,
                                          withRipple: !P,
                                          onClick: N,
                                          'aria-label': y,
                                          'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_BUTTON,
                                          children: [
                                              (0, u.jsx)(S.HL, {
                                                  variant: 'span',
                                                  className: (0, m.$)(iG().context, { [iG().context_q2v]: P }),
                                                  lineClamp: 2,
                                                  children: i,
                                              }),
                                              (0, u.jsx)(Z.I, {
                                                  variant: 'close_filled',
                                                  size: 'xs',
                                                  className: iG().icon,
                                                  'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_BUTTON_ICON,
                                              }),
                                          ],
                                      })
                                    : (0, u.jsx)('div', {
                                          className: iG().container,
                                          children: (0, u.jsx)(S.HL, {
                                              variant: 'span',
                                              className: iG().context,
                                              lineClamp: 2,
                                              'data-test-id': C.e8.vibe.RESET_VIBE_CONTEXT_STATIC_TEXT,
                                              children: i,
                                          }),
                                      })
                                : null,
                        );
                    return (0, u.jsx)('div', {
                        className: (0, m.$)(iG().root, s, {
                            [iG().root_visible]: !a,
                            [iG().root_q2v]: P && null !== x,
                            [iG().root_withEntryPointButton]: c.withEntryPointButton,
                        }),
                        style: I,
                        ref: b,
                        'aria-hidden': !!a,
                        inert: !!a,
                        children: B,
                    });
                }),
                nj = L.default.default(() =>
                    Promise.all([i.e(7976), i.e(8872), i.e(1625), i.e(1631)])
                        .then(i.bind(i, 6493))
                        .then((e) => ({ default: e.Wheel })),
                );
            var nk = i(11372),
                nN = i(6900),
                nP = i(59064),
                nI = i.n(nP);
            let nS = (0, _.PA)(() => {
                let {
                        wizard: e,
                        settings: { isMobile: t },
                    } = (0, Y.g)(),
                    { formatMessage: i } = (0, v.A)(),
                    n = (0, T.c)(() => {
                        (e.introModal.close(), e.modal.open());
                    });
                return (0, u.jsxs)(nk.a, {
                    className: (0, m.$)((0, nN.J)(eK.S.Dark), nI().root, { [nI().root_mobile]: t }),
                    headerClassName: nI().header,
                    contentClassName: nI().content,
                    size: 'fitContent',
                    placement: t ? 'default' : 'center',
                    enableSwipe: t,
                    overlayColor: 'full',
                    restoreFocus: !1,
                    labelClose: i({ id: 'interface-actions.close' }),
                    open: e.introModal.isOpened,
                    onOpenChange: e.introModal.onOpenChange,
                    onClose: e.introModal.close,
                    'data-test-id': C.e8.wizard.WIZARD_INTRO_MODAL,
                    children: [
                        (0, u.jsx)(N._V, {
                            src: 'avatars.mds.yandex.net/get-music-misc/70850/img.6a15a60535ffcf283a9da9e0/%%',
                            srcSet: ''.concat('avatars.mds.yandex.net/get-music-misc/70683/img.6a15a60f5d36c3160a7fb52a/%%', ' 2x'),
                            className: nI().image,
                            size: 375,
                            withAvatarReplace: !0,
                            withAspectRatio: !0,
                            fit: 'contain',
                            alt: '',
                            'aria-hidden': !0,
                        }),
                        (0, u.jsxs)('div', {
                            className: nI().text,
                            children: [
                                (0, u.jsx)(S.DZ, { variant: 'h2', size: 'xl', className: nI().title, children: i({ id: 'wizard.title' }) }),
                                (0, u.jsx)(S.HL, { variant: 'span', size: 'm', className: nI().description, children: i({ id: 'wizard.description' }) }),
                            ],
                        }),
                        (0, u.jsx)(k.$, { className: nI().button, color: 'primary', size: 'm', radius: 'xxxl', onClick: n, children: i({ id: 'wizard.buttonText' }) }),
                    ],
                });
            });
            var nB = i(87819),
                nw = i(49176),
                nO = i(7123);
            let nM = (e) => {
                    let { queueState: t, direction: i, batchSize: n } = e,
                        { trackIds: a, currentIndex: r } = t,
                        s = [],
                        o = 0,
                        l = 0;
                    'forward' === i ? ((o = r + 1), (l = Math.min(a.length - 1, o + n - 1))) : (o = Math.max(0, (l = r - 1) - n + 1));
                    for (let e = o; e <= l; e++) {
                        let t = a[e];
                        t && s.push(t);
                    }
                    return s;
                },
                nR = (e) => {
                    let { queueState: t, backwardSize: i, forwardSize: n } = e,
                        a = Math.max(0, t.currentIndex - i),
                        r = Math.min(t.trackIds.length - 1, t.currentIndex + n),
                        s = [];
                    for (let e = a; e <= r; e++) {
                        let i = t.trackIds[e];
                        i && s.push(i);
                    }
                    return s;
                },
                nL = (e) => {
                    let { queueState: t, direction: i, isRequested: n } = e,
                        a = 'forward' === i ? 1 : -1,
                        r = 0;
                    for (let e = t.currentIndex + a; e >= 0 && e < t.trackIds.length; e += a) {
                        let i = t.trackIds[e];
                        if (i && n(i)) r++;
                        else break;
                    }
                    return r <= 3;
                };
            var nV = i(9519),
                nW = i(93609),
                nD = i(74567);
            let nF = 'viewedCards',
                nU = 'viewedBigCards';
            class nz extends nD.F {
                async addViewedIds(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nF], 'readwrite').objectStore(nF);
                        return Promise.all(e.map((e) => i.put({ uid: this.uid, cardId: e }))).then(() => i.index('uid').count(this.uid));
                    })
                        .then((e) => ('number' == typeof e && e > 30 ? this.evictViewedCardsOverLimit() : Promise.resolve()))
                        .catch(nW.A);
                }
                async addViewedBigCards(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nU], 'readwrite').objectStore(nU);
                        return Promise.all(e.flatMap((e) => e.bigCardIds.map((t) => ({ uid: this.uid, cardId: e.cardId, bigCardId: t }))).map((e) => i.put(e))).then(() =>
                            i.index('uid').count(this.uid),
                        );
                    })
                        .then((e) => ('number' == typeof e && e > 30 ? this.evictViewedBigCardsOverLimit() : Promise.resolve()))
                        .catch(nW.A);
                }
                async getViewedIds() {
                    return this.executeTransaction((e) => e.getAllFromIndex(nF, 'uid', this.uid).then((e) => e.map((e) => e.cardId)), { defaultValue: [] }).catch(() => []);
                }
                async getViewedBigCards() {
                    return this.executeTransaction(
                        (e) =>
                            e.getAllFromIndex(nU, 'uid', this.uid).then((e) => {
                                let t = new Map();
                                return (
                                    e.forEach((e) => {
                                        var i;
                                        let n = null != (i = t.get(e.cardId)) ? i : [];
                                        (n.push(e.bigCardId), t.set(e.cardId, n));
                                    }),
                                    Array.from(t.entries()).map((e) => {
                                        let [t, i] = e;
                                        return { cardId: t, bigCardIds: i };
                                    })
                                );
                            }),
                        { defaultValue: [] },
                    ).catch(() => []);
                }
                async clearSentIds(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nF], 'readwrite').objectStore(nF);
                        return Promise.all(e.map((e) => i.delete([this.uid, e]))).then(nW.A);
                    }).catch(nW.A);
                }
                async clearSentBigCards(e) {
                    return this.executeTransaction((t) => {
                        let i = t.transaction([nU], 'readwrite').objectStore(nU);
                        return Promise.all(e.flatMap((e) => e.bigCardIds.map((t) => [this.uid, e.cardId, t])).map((e) => i.delete(e))).then(nW.A);
                    }).catch(nW.A);
                }
                async evictViewedCardsOverLimit() {
                    return this.executeTransaction((e) => {
                        let t = e.transaction([nF], 'readwrite').objectStore(nF).index('uid');
                        return t.count(this.uid).then((e) => {
                            if (e <= 30) return Promise.resolve();
                            let i = e - 30,
                                n = 0,
                                a = (e) =>
                                    !e || n >= i
                                        ? Promise.resolve()
                                        : (n++,
                                          e
                                              .delete()
                                              .then(() => e.continue())
                                              .then(a));
                            return t.openCursor(this.uid).then(a);
                        });
                    }).catch(nW.A);
                }
                async evictViewedBigCardsOverLimit() {
                    return this.executeTransaction((e) => {
                        let t = e.transaction([nU], 'readwrite').objectStore(nU).index('uid');
                        return t.count(this.uid).then((e) => {
                            if (e <= 30) return Promise.resolve();
                            let i = e - 30,
                                n = 0,
                                a = (e) =>
                                    !e || n >= i
                                        ? Promise.resolve()
                                        : (n++,
                                          e
                                              .delete()
                                              .then(() => e.continue())
                                              .then(a));
                            return t.openCursor(this.uid).then(a);
                        });
                    }).catch(nW.A);
                }
                constructor(e) {
                    (super({
                        dbName: 'music_words',
                        dbVersion: 2,
                        onUpgrade: (e) => {
                            (e.objectStoreNames.contains(nF) || e.createObjectStore(nF, { keyPath: ['uid', 'cardId'] }).createIndex('uid', 'uid', { unique: !1 }),
                                e.objectStoreNames.contains(nU) ||
                                    e.createObjectStore(nU, { keyPath: ['uid', 'cardId', 'bigCardId'] }).createIndex('uid', 'uid', { unique: !1 }));
                        },
                    }),
                        (0, nV._)(this, 'uid', void 0),
                        (this.uid = e));
                }
            }
            var nH = i(81438),
                nK = i(48404),
                nY = i(29595),
                nX = i(74965),
                nG = i(66943);
            let nq = (e) => {
                let { card: t, onClose: i } = e,
                    { notify: n } = (0, nX.l)(),
                    [a, r] = (0, p.useState)(null),
                    { formatMessage: s } = (0, v.A)(),
                    o = (0, T.c)((e) => {
                        (r(e), setTimeout(() => r(null), 3e3));
                    }),
                    l = (0, T.c)(async (e, a) => {
                        if (t && !t.isFeedbackPending)
                            try {
                                (await t.sendFeedback(e), i(), a && o(a));
                            } catch (e) {
                                n((0, u.jsx)(nG.h, { error: s({ id: 'error-messages.error-during-action' }) }), { containerId: nY.u.ERROR });
                            }
                    });
                return {
                    handleLike: (0, T.c)(async () => {
                        (null == t ? void 0 : t.isLiked) ? await l(nK.a.NEUTRAL) : await l(nK.a.LIKE, s({ id: 'words.like-feedback' }));
                    }),
                    handleDislike: (0, T.c)(async () => {
                        await l(nK.a.DISLIKE, s({ id: 'words.dislike-feedback' }));
                    }),
                    feedbackMessage: a,
                };
            };
            var n$ = i(69850),
                nZ = i.n(n$);
            function nJ() {
                return (nJ = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let nQ = function (e) {
                return p.createElement(
                    'svg',
                    nJ({ viewBox: '0 0 20 20', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    r ||
                        (r = p.createElement('path', {
                            d: 'M10.0002 0.3125C7.25741 0.3125 4.69896 2.90254 2.43499 6.67723C0.171015 10.4519 -0.760012 14.016 0.707594 16.2922C2.17517 18.5683 5.69374 19.6874 9.99984 19.6875L10.0002 19.6875C14.3063 19.6874 17.8248 18.5683 19.2924 16.2922C20.76 14.016 19.829 10.4519 17.565 6.67723C15.3011 2.90269 12.7429 0.3125 10.0002 0.3125Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function n0() {
                return (n0 = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let n1 = function (e) {
                return p.createElement(
                    'svg',
                    n0({ width: 28, height: 28, viewBox: '0 0 28 28', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    s ||
                        (s = p.createElement('path', {
                            fillRule: 'evenodd',
                            clipRule: 'evenodd',
                            d: 'M9.42032 25.4019C9.14037 21.0934 5.66809 17.6882 1.42578 17.6882V16.5741C5.8511 16.5741 9.43853 12.8687 9.43853 8.29785H10.5171C10.5171 12.8687 14.1045 16.5741 18.5299 16.5741V17.6882C14.2876 17.6882 10.8153 21.0934 10.5353 25.4019H9.42032Z',
                            fill: 'currentColor',
                        })),
                    o ||
                        (o = p.createElement('path', {
                            d: 'M19.8267 3.83H21.4167L23.9567 11H22.7067L22.0467 9.12H19.0267L18.3667 11H17.2967L19.8267 3.83ZM21.6767 8.08L20.5367 4.85L19.3967 8.08H21.6767ZM27.0991 3.83V11H25.8891V3.83H27.0991Z',
                            fill: 'currentColor',
                        })),
                );
            };
            function n2() {
                return (n2 = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let n8 = function (e) {
                return p.createElement(
                    'svg',
                    n2({ viewBox: '0 0 12 12', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                    l || (l = p.createElement('path', { d: 'M6 0C6 3.31 3.31 6 0 6C3.31 6 6 8.69 6 12C6 8.69 8.69 6 12 6C8.69 6 6 3.31 6 0Z', fill: 'currentColor' })),
                );
            };
            function n5() {
                return (n5 = Object.assign
                    ? Object.assign.bind()
                    : function (e) {
                          for (var t = 1; t < arguments.length; t++) {
                              var i = arguments[t];
                              for (var n in i) ({}).hasOwnProperty.call(i, n) && (e[n] = i[n]);
                          }
                          return e;
                      }).apply(null, arguments);
            }
            let n9 = function (e) {
                    return p.createElement(
                        'svg',
                        n5({ width: 28, height: 28, viewBox: '0 0 28 28', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, e),
                        c ||
                            (c = p.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M9.42032 25.4029C9.14037 21.0944 5.66809 17.6891 1.42578 17.6891V16.5751C5.8511 16.5751 9.43853 12.8697 9.43853 8.29883H10.5171C10.5171 12.8697 14.1045 16.5751 18.5299 16.5751V17.6891C14.2876 17.6891 10.8153 21.0944 10.5353 25.4029H9.42032Z',
                                fill: 'currentColor',
                            })),
                        d ||
                            (d = p.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M22.4961 12.0999C22.3406 9.70631 20.4115 7.81449 18.0547 7.81449V7.19557C20.5132 7.19557 22.5062 5.13701 22.5062 2.59766H23.1054C23.1054 5.13701 25.0984 7.19557 27.5569 7.19557V7.81449C25.2001 7.81449 23.2711 9.70631 23.1155 12.0999H22.4961Z',
                                fill: 'currentColor',
                            })),
                    );
                },
                n6 = (0, _.PA)((e) => {
                    let { className: t, dimmed: i, isFact: n } = e,
                        { experiments: a } = (0, Y.g)(),
                        r = a.checkExperiment(X.z.WebNextWaveScreenWordsInWave, 'on_with_onyx'),
                        s = a.checkExperiment(X.z.WebNextWaveScreenWordsInWave, 'on'),
                        o = r && i,
                        l = (0, j.L)(() =>
                            r
                                ? (0, u.jsx)(nQ, { className: (0, m.$)(nZ().icon, nZ().icon_okniks) })
                                : s
                                  ? n && !i
                                      ? (0, u.jsx)(n1, { className: (0, m.$)(nZ().icon, nZ().icon_sparkles) })
                                      : (0, u.jsx)(n9, { className: (0, m.$)(nZ().icon, nZ().icon_sparkles) })
                                  : void 0,
                        );
                    return (0, u.jsxs)('div', {
                        className: (0, m.$)(nZ().root, { [nZ().root_dimmed]: i }, t),
                        'aria-hidden': !0,
                        'data-test-id': C.Kq.words.WORDS_AI_BADGE,
                        children: [
                            (0, u.jsx)(N._V, {
                                src: 'avatars.mds.yandex.net/get-music-misc/2413828/img.69c13075ab25d7410604f669/%%',
                                size: 200,
                                withAvatarReplace: !0,
                                withLoadingIndicator: !1,
                                className: nZ().glow,
                            }),
                            l,
                            o &&
                                (0, u.jsxs)('div', {
                                    className: nZ().sparkles,
                                    children: [
                                        (0, u.jsx)(n8, { className: nZ().sparkle }),
                                        (0, u.jsx)(n8, { className: nZ().sparkle }),
                                        (0, u.jsx)(n8, { className: nZ().sparkle }),
                                        (0, u.jsx)(n8, { className: nZ().sparkle }),
                                    ],
                                }),
                        ],
                    });
                });
            var n4 = i(24190),
                n7 = i.n(n4);
            let n3 = (e) => {
                let { children: t } = e;
                return (0, u.jsx)('div', {
                    className: n7().root,
                    children: (0, u.jsx)(S.HL, { variant: 'span', type: 'text', size: 'l', weight: 'medium', className: n7().text, children: t }),
                });
            };
            var ae = i(67758),
                at = i.n(ae);
            let ai = (e) => {
                    let { url: t, title: i, className: n, ref: a } = e,
                        r = (0, e0.S)(),
                        s = (0, T.c)((e) => {
                            (e.stopPropagation(), r({ to: x.AppScreen.Link, deepLink: t }));
                        }),
                        o = (0, T.c)((e) => {
                            e.stopPropagation();
                        });
                    return (0, u.jsx)(tI.N, {
                        ref: a,
                        href: t,
                        className: n,
                        onClick: s,
                        onKeyDown: o,
                        'data-test-id': C.Kq.words.WORDS_CARD_ACTION,
                        children: (0, u.jsx)(S.HL, { variant: 'span', type: 'text', size: 'l', weight: 'medium', children: i }),
                    });
                },
                an = (e) => {
                    let { url: t, title: i, className: n, analyticObjectId: a } = e,
                        r = (0, e1.D)(),
                        { object: s } = (0, M.j)(),
                        o = (0, u.jsx)(ai, { ref: r, url: t, title: i, className: n });
                    return s ? (0, u.jsx)(eQ.B, { ...s, objectId: null != a ? a : s.objectId, objectPosY: 1, children: o }) : o;
                },
                aa = (e) => {
                    let { actionType: t, onClick: i, children: n, ...a } = e,
                        r = (0, td.D)(),
                        s = (0, T.c)((e) => {
                            (r({ actionType: t, userInteractionType: x.UserInteractionType.Tap }), null == i || i(e));
                        });
                    return (0, u.jsx)(k.$, { onClick: s, ...a, children: n });
                },
                ar = (e) => {
                    let { url: t, className: i, children: n } = e,
                        a = (0, e0.S)(),
                        r = (0, T.c)(() => {
                            a({ to: x.AppScreen.Link, deepLink: t });
                        });
                    return (0, u.jsx)(tI.N, { href: t, className: i, onClick: r, 'data-test-id': C.Kq.words.WORDS_CARD_LINK, children: n });
                };
            var as = i(25871),
                ao = i.n(as);
            let al = (e) => {
                let { className: t } = e;
                return (0, u.jsx)('div', {
                    className: (0, m.$)(ao().root, t),
                    'data-test-id': C.Kq.words.WORDS_CARD_POPOVER_DISCLAIMER,
                    children: (0, u.jsx)(S.HL, {
                        variant: 'div',
                        type: 'text',
                        size: 's',
                        weight: 'medium',
                        className: ao().description,
                        'data-test-id': C.Kq.words.WORDS_CARD_POPOVER_DISCLAIMER_AI_TEXT,
                        children: (0, u.jsx)(O.A, { id: 'words.ai-description' }),
                    }),
                });
            };
            var ac = i(64310),
                ad = i(81933),
                au = i.n(ad);
            let am = (e) => {
                    let { isActive: t } = e;
                    return (0, u.jsxs)('div', {
                        className: au().root,
                        'aria-busy': t,
                        'aria-live': t ? 'polite' : 'off',
                        children: [
                            (0, u.jsxs)('div', {
                                className: au().topGroup,
                                children: [
                                    (0, u.jsx)(ac.n, { isActive: t, className: au().line, textClassName: au().topLinePrimary }),
                                    (0, u.jsx)(ac.n, { isActive: t, className: au().line, textClassName: au().topLineSecondary }),
                                ],
                            }),
                            (0, u.jsx)(ac.n, { isActive: t, className: au().main, textClassName: au().mainLine }),
                            (0, u.jsx)(ac.n, { isActive: t, className: au().bottom, textClassName: au().bottomLine }),
                        ],
                    });
                },
                a_ = (e) => {
                    let { text: t, forwardRef: i } = e,
                        n = (0, e1.D)(),
                        a = (0, e2.S)([n, i]);
                    return (0, u.jsx)(S.HL, { ref: a, variant: 'div', className: at().message, 'data-test-id': C.Kq.words.WORDS_CARD_FULLSCREEN_MESSAGE, children: t });
                },
                ap = (0, p.forwardRef)((e, t) => (0, u.jsx)(a_, { forwardRef: t, ...e })),
                ab = (0, _.PA)((e) => {
                    var t, i;
                    let { card: n, feedbackMessage: a, onLike: r, onDislike: s, onClose: o, onScreenClosed: l } = e,
                        { words: c } = (0, Y.g)(),
                        { formatMessage: d } = (0, v.A)(),
                        _ = null != a ? a : null == (t = c.activeBigCard) ? void 0 : t.text,
                        b = null != (i = c.activeBigCardId) ? i : '',
                        h = (0, p.useRef)(null),
                        g = (0, p.useRef)(null),
                        [f, y] = (0, p.useState)(!1);
                    (0, to.u)();
                    let E = (0, j.L)(() => {
                        var e, t, i;
                        return (null == (t = c.activeBigCard) || null == (e = t.actions) ? void 0 : e.length)
                            ? c.activeBigCard.actions
                            : null != (i = null == n ? void 0 : n.actions)
                              ? i
                              : [];
                    });
                    (0, p.useEffect)(() => () => l(), [l]);
                    let P = (0, T.c)(() => {
                            o();
                        }),
                        I = (0, T.c)((e) => {
                            e.stopPropagation();
                        }),
                        B = (0, T.c)(() => {
                            let e = h.current;
                            if (!e) return void y(!1);
                            y(e.scrollHeight > e.clientHeight);
                        }),
                        w = (0, T.c)((e) => {
                            var t;
                            if (((h.current = e), null == (t = g.current) || t.disconnect(), (g.current = null), !e)) return void y(!1);
                            B();
                            let i = new ResizeObserver(B);
                            (i.observe(e), (g.current = i));
                        }),
                        M = (0, j.L)(() =>
                            c.isShimmerVisible
                                ? (0, u.jsx)('div', { className: at().content, onClick: I, children: (0, u.jsx)(am, { isActive: c.isShimmerActive }) })
                                : (0, u.jsxs)('div', {
                                      className: at().content,
                                      onClick: I,
                                      children: [
                                          (0, u.jsx)('div', {
                                              className: (0, m.$)(at().messageScroll, { [at().messageScroll_scrollable]: f }),
                                              children: (0, u.jsx)(eQ.B, {
                                                  objectType: x.DomainObjectType.BigFact,
                                                  objectId: b,
                                                  objectPosX: 1,
                                                  objectPosY: 1,
                                                  children: (0, u.jsx)(ap, { ref: w, text: _ }),
                                              }),
                                          }),
                                          (0, u.jsxs)('div', {
                                              className: at().actions,
                                              children: [
                                                  (null == n ? void 0 : n.action) &&
                                                      n.action.url &&
                                                      (0, u.jsx)(eQ.B, {
                                                          objectType: x.DomainObjectType.BigFact,
                                                          objectId: b,
                                                          objectPosX: 1,
                                                          objectPosY: 1,
                                                          children: (0, u.jsx)(an, { url: n.action.url, title: n.action.title, className: at().primaryAction }),
                                                      }),
                                                  E.length > 0 &&
                                                      (0, u.jsx)(A.F, {
                                                          blockId: x.EntityTypes.WordsInWave,
                                                          blockType: x.EntityTypes.WordsInWave,
                                                          blockPosX: 1,
                                                          blockPosY: 1,
                                                          objectsCount: E.length,
                                                          children: E.map((e, t) =>
                                                              (0, u.jsx)(
                                                                  eQ.B,
                                                                  {
                                                                      objectType: x.DomainObjectType.Link,
                                                                      objectId: b,
                                                                      objectPosX: t + 1,
                                                                      objectPosY: 1,
                                                                      children: (0, u.jsxs)(ar, {
                                                                          url: e.url,
                                                                          className: (0, m.$)(at().sourceItem, { [at().sourceItem_withoutIcon]: !e.faviconUrl }),
                                                                          children: [
                                                                              e.faviconUrl &&
                                                                                  (0, u.jsx)(N._V, {
                                                                                      src: e.faviconUrl,
                                                                                      fit: 'cover',
                                                                                      'aria-hidden': !0,
                                                                                      className: at().sourceIcon,
                                                                                      'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                                  }),
                                                                              (0, u.jsx)(S.HL, {
                                                                                  variant: 'span',
                                                                                  type: 'text',
                                                                                  size: 'l',
                                                                                  weight: 'medium',
                                                                                  lineClamp: 1,
                                                                                  className: at().actionText,
                                                                                  'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                                  children: e.title,
                                                                              }),
                                                                          ],
                                                                      }),
                                                                  },
                                                                  e.url,
                                                              ),
                                                          ),
                                                      }),
                                              ],
                                          }),
                                          n &&
                                              (0, u.jsx)(A.F, {
                                                  blockId: x.EntityTypes.WordsInWave,
                                                  blockType: x.EntityTypes.WordsInWave,
                                                  blockPosX: 1,
                                                  blockPosY: 1,
                                                  objectsCount: 2,
                                                  children: (0, u.jsx)(eQ.B, {
                                                      objectType: x.DomainObjectType.BigFact,
                                                      objectId: b,
                                                      objectPosX: 1,
                                                      objectPosY: 1,
                                                      children: (0, u.jsxs)('div', {
                                                          className: at().feedback,
                                                          children: [
                                                              (0, u.jsxs)(aa, {
                                                                  actionType: n.isLiked ? x.ActionType.Unlike : x.ActionType.Like,
                                                                  'aria-pressed': n.isLiked,
                                                                  variant: 'text',
                                                                  withRipple: !1,
                                                                  className: (0, m.$)(at().feedbackButton, { [at().feedbackButton_active]: n.isLiked }),
                                                                  onClick: r,
                                                                  'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                                                  children: [
                                                                      (0, u.jsx)(Z.I, {
                                                                          variant: 'thumbUp',
                                                                          size: 'xxs',
                                                                          'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON,
                                                                      }),
                                                                      (0, u.jsx)(S.HL, {
                                                                          variant: 'span',
                                                                          type: 'text',
                                                                          size: 'l',
                                                                          weight: 'medium',
                                                                          'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_TEXT,
                                                                          children: (0, u.jsx)(O.A, { id: 'words.like' }),
                                                                      }),
                                                                  ],
                                                              }),
                                                              (0, u.jsx)('div', { className: at().feedbackDivider }),
                                                              (0, u.jsxs)(aa, {
                                                                  actionType: x.ActionType.Dislike,
                                                                  'aria-pressed': n.isDisliked,
                                                                  variant: 'text',
                                                                  withRipple: !1,
                                                                  className: (0, m.$)(at().feedbackButton, { [at().feedbackButton_active]: n.isDisliked }),
                                                                  onClick: s,
                                                                  'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                                                  children: [
                                                                      (0, u.jsx)(Z.I, {
                                                                          variant: 'thumbDown',
                                                                          size: 'xxs',
                                                                          'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                                      }),
                                                                      (0, u.jsx)(S.HL, {
                                                                          variant: 'span',
                                                                          type: 'text',
                                                                          size: 'l',
                                                                          weight: 'medium',
                                                                          'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_TEXT,
                                                                          children: (0, u.jsx)(O.A, { id: 'words.dislike' }),
                                                                      }),
                                                                  ],
                                                              }),
                                                          ],
                                                      }),
                                                  }),
                                              }),
                                      ],
                                  }),
                        );
                    return (
                        (0, p.useEffect)(() => {
                            B();
                        }, [_, B]),
                        (0, u.jsxs)(u.Fragment, {
                            children: [
                                (0, u.jsx)('div', {
                                    className: at().closeButtonWrapper,
                                    children: (0, u.jsx)(k.$, {
                                        radius: 'round',
                                        color: 'secondary',
                                        size: 'm',
                                        icon: (0, u.jsx)(Z.I, { variant: 'close', size: 'xs' }),
                                        onClick: o,
                                        'aria-label': d({ id: 'interface-actions.close' }),
                                        'data-test-id': C.Kq.words.WORDS_CARD_FULLSCREEN_CLOSE_BUTTON,
                                    }),
                                }),
                                (0, u.jsxs)('div', {
                                    className: at().layout,
                                    children: [
                                        (0, u.jsx)('div', {
                                            className: (0, m.$)(at().contentArea, { [at().contentArea_withMessageScroll]: f }),
                                            onClick: P,
                                            children: M,
                                        }),
                                        (null == n ? void 0 : n.isFact) && (0, u.jsx)(al, { className: at().disclaimer }),
                                    ],
                                }),
                            ],
                        })
                    );
                }),
                av = (0, _.PA)((e) => {
                    let { card: t, feedbackMessage: i, onLike: n, onDislike: a, onClose: r, onScreenClosed: s } = e,
                        {
                            words: o,
                            settings: { isMobile: l },
                        } = (0, Y.g)(),
                        c = (0, T.c)((e) => {
                            (o.bigCardFullscreen.onOpenChange(e), e || r());
                        });
                    return (0, u.jsx)(nk.a, {
                        className: at().root,
                        open: o.bigCardFullscreen.isOpened,
                        onOpenChange: c,
                        onClose: r,
                        size: 'fullscreen',
                        placement: 'center',
                        showHeader: !1,
                        isMobile: l,
                        contentClassName: at().modalContent,
                        'data-test-id': C.Kq.words.WORDS_CARD_FULLSCREEN_MODAL,
                        children: (0, u.jsx)(A.F, {
                            blockId: x.EntityTypes.WordsInWave,
                            blockType: x.EntityTypes.WordsInWave,
                            blockPosX: 1,
                            blockPosY: 1,
                            objectsCount: 1,
                            children: (0, u.jsx)(ab, { card: t, feedbackMessage: i, onLike: n, onDislike: a, onClose: r, onScreenClosed: s }),
                        }),
                    });
                });
            var ah = i(12799),
                ag = i.n(ah);
            let ax = (0, _.PA)((e) => {
                let { card: t, onLike: i, onDislike: n } = e,
                    a = t.actions;
                return (
                    (0, to.u)(),
                    (0, u.jsxs)('div', {
                        className: ag().root,
                        'data-test-id': C.Kq.words.WORDS_CARD_POPOVER_DESKTOP,
                        children: [
                            a &&
                                a.length > 0 &&
                                (0, u.jsxs)(u.Fragment, {
                                    children: [
                                        a.map((e, t) =>
                                            (0, u.jsx)(
                                                A.F,
                                                {
                                                    blockId: x.EntityTypes.WordsInWave,
                                                    blockType: x.EntityTypes.WordsInWave,
                                                    blockPosX: 1,
                                                    blockPosY: 1,
                                                    objectsCount: a.length,
                                                    children: (0, u.jsx)(eQ.B, {
                                                        objectType: x.DomainObjectType.Link,
                                                        objectId: e.url,
                                                        objectPosX: t + 1,
                                                        objectPosY: 1,
                                                        children: (0, u.jsxs)(ar, {
                                                            url: e.url,
                                                            className: (0, m.$)(ag().item, ag().actionItem, ag().sourceItem, {
                                                                [ag().sourceItem_withoutIcon]: !e.faviconUrl,
                                                            }),
                                                            children: [
                                                                e.faviconUrl &&
                                                                    (0, u.jsx)(N._V, {
                                                                        src: e.faviconUrl,
                                                                        fit: 'cover',
                                                                        'aria-hidden': !0,
                                                                        className: ag().sourceIcon,
                                                                        'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                    }),
                                                                (0, u.jsx)(S.HL, {
                                                                    variant: 'span',
                                                                    type: 'text',
                                                                    size: 'l',
                                                                    weight: 'medium',
                                                                    lineClamp: 1,
                                                                    'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                    children: e.title,
                                                                }),
                                                            ],
                                                        }),
                                                    }),
                                                },
                                                e.url,
                                            ),
                                        ),
                                        (0, u.jsx)('div', { className: ag().divider }),
                                    ],
                                }),
                            (0, u.jsxs)(A.F, {
                                blockId: x.EntityTypes.WordsInWave,
                                blockType: x.EntityTypes.WordsInWave,
                                blockPosX: 1,
                                blockPosY: 2,
                                objectsCount: 2,
                                children: [
                                    (0, u.jsx)(eQ.B, {
                                        objectType: x.DomainObjectType.Fact,
                                        objectId: t.id,
                                        objectPosX: 1,
                                        objectPosY: 1,
                                        children: (0, u.jsxs)(aa, {
                                            actionType: t.isLiked ? x.ActionType.Unlike : x.ActionType.Like,
                                            'aria-pressed': t.isLiked,
                                            variant: 'text',
                                            withHover: !1,
                                            className: (0, m.$)(ag().item, ag().actionItem, { [ag().actionItem_active]: t.isLiked }),
                                            onClick: i,
                                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                            children: [
                                                (0, u.jsx)(Z.I, { variant: 'thumbUp', size: 'xs', 'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON }),
                                                (0, u.jsx)(S.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_TEXT,
                                                    children: (0, u.jsx)(O.A, { id: 'words.like' }),
                                                }),
                                            ],
                                        }),
                                    }),
                                    (0, u.jsx)(eQ.B, {
                                        objectType: x.DomainObjectType.Fact,
                                        objectId: t.id,
                                        objectPosX: 1,
                                        objectPosY: 2,
                                        children: (0, u.jsxs)(aa, {
                                            actionType: x.ActionType.Dislike,
                                            'aria-pressed': t.isDisliked,
                                            variant: 'text',
                                            withHover: !1,
                                            className: (0, m.$)(ag().item, ag().actionItem, { [ag().actionItem_active]: t.isDisliked }),
                                            onClick: n,
                                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                            children: [
                                                (0, u.jsx)(Z.I, {
                                                    variant: 'thumbDown',
                                                    size: 'xs',
                                                    'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                }),
                                                (0, u.jsx)(S.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_TEXT,
                                                    children: (0, u.jsx)(O.A, { id: 'words.dislike' }),
                                                }),
                                            ],
                                        }),
                                    }),
                                ],
                            }),
                            t.isFact && (0, u.jsxs)(u.Fragment, { children: [(0, u.jsx)('div', { className: ag().divider }), (0, u.jsx)(al, {})] }),
                        ],
                    })
                );
            });
            var af = i(90437),
                aA = i.n(af);
            let aC = (0, _.PA)((e) => {
                let { card: t, onLike: i, onDislike: n } = e,
                    { formatMessage: a } = (0, v.A)(),
                    r = t.actions;
                (0, to.u)();
                let s = a({ id: 'words.like' }),
                    o = a({ id: 'words.dislike' });
                return (0, u.jsxs)('div', {
                    className: aA().root,
                    'data-test-id': C.Kq.words.WORDS_CARD_POPOVER_MOBILE,
                    children: [
                        (0, u.jsxs)('div', {
                            className: aA().container,
                            children: [
                                (0, u.jsx)(S.DZ, { variant: 'div', size: 'xs', weight: 'bold', lineClamp: 5, className: aA().text, children: t.text }),
                                t.action &&
                                    t.action.url &&
                                    (0, u.jsx)(A.F, {
                                        blockId: x.EntityTypes.WordsInWave,
                                        blockType: x.EntityTypes.WordsInWave,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, u.jsx)(eQ.B, {
                                            objectType: x.DomainObjectType.Link,
                                            objectId: t.action.url,
                                            objectPosX: 1,
                                            objectPosY: 1,
                                            children: (0, u.jsx)(ar, {
                                                url: t.action.url,
                                                className: aA().action,
                                                children: (0, u.jsx)(S.HL, {
                                                    variant: 'span',
                                                    type: 'text',
                                                    size: 'l',
                                                    weight: 'medium',
                                                    lineClamp: 2,
                                                    children: t.action.title,
                                                }),
                                            }),
                                        }),
                                    }),
                                r &&
                                    r.length > 0 &&
                                    (0, u.jsx)('div', {
                                        className: aA().sources,
                                        children: r.map((e, t) =>
                                            (0, u.jsx)(
                                                A.F,
                                                {
                                                    blockId: x.EntityTypes.WordsInWave,
                                                    blockType: x.EntityTypes.WordsInWave,
                                                    blockPosX: 1,
                                                    blockPosY: 2,
                                                    objectsCount: r.length,
                                                    children: (0, u.jsx)(eQ.B, {
                                                        objectType: x.DomainObjectType.Link,
                                                        objectId: e.url,
                                                        objectPosX: t + 1,
                                                        objectPosY: 1,
                                                        children: (0, u.jsxs)(ar, {
                                                            url: e.url,
                                                            className: (0, m.$)(aA().sourceItem, { [aA().sourceItem_withoutIcon]: !e.faviconUrl }),
                                                            children: [
                                                                e.faviconUrl &&
                                                                    (0, u.jsx)(N._V, {
                                                                        src: e.faviconUrl,
                                                                        fit: 'cover',
                                                                        'aria-hidden': !0,
                                                                        className: aA().sourceIcon,
                                                                        'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_ICON,
                                                                    }),
                                                                (0, u.jsx)(S.HL, {
                                                                    variant: 'span',
                                                                    type: 'text',
                                                                    size: 'm',
                                                                    weight: 'medium',
                                                                    lineClamp: 1,
                                                                    'data-test-id': C.Kq.words.WORDS_CARD_LINK_SOURCE_TEXT,
                                                                    children: e.title,
                                                                }),
                                                            ],
                                                        }),
                                                    }),
                                                },
                                                e.url,
                                            ),
                                        ),
                                    }),
                            ],
                        }),
                        (0, u.jsxs)('div', {
                            children: [
                                (0, u.jsxs)('div', {
                                    className: aA().feedbackSection,
                                    children: [
                                        (0, u.jsx)(S.HL, {
                                            variant: 'div',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            className: aA().feedbackQuestion,
                                            children: (0, u.jsx)(O.A, { id: 'words.show-more' }),
                                        }),
                                        (0, u.jsx)('div', {
                                            className: aA().feedbackButtons,
                                            children: (0, u.jsxs)(A.F, {
                                                blockId: x.EntityTypes.WordsInWave,
                                                blockType: x.EntityTypes.WordsInWave,
                                                blockPosX: 1,
                                                blockPosY: 3,
                                                objectsCount: 2,
                                                children: [
                                                    (0, u.jsx)(eQ.B, {
                                                        objectType: x.DomainObjectType.Fact,
                                                        objectId: t.id,
                                                        objectPosX: 1,
                                                        objectPosY: 1,
                                                        children: (0, u.jsx)(aa, {
                                                            actionType: t.isLiked ? x.ActionType.Unlike : x.ActionType.Like,
                                                            variant: 'text',
                                                            color: 'secondary',
                                                            size: 'l',
                                                            radius: 'round',
                                                            withRipple: !1,
                                                            className: (0, m.$)(aA().feedbackButton, { [aA().feedbackButton_active]: t.isLiked }),
                                                            'aria-label': s,
                                                            'aria-pressed': t.isLiked,
                                                            onClick: i,
                                                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                                                            children: (0, u.jsx)(Z.I, {
                                                                variant: 'thumbUp',
                                                                size: 'xs',
                                                                'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP_ICON,
                                                            }),
                                                        }),
                                                    }),
                                                    (0, u.jsx)(eQ.B, {
                                                        objectType: x.DomainObjectType.Fact,
                                                        objectId: t.id,
                                                        objectPosX: 1,
                                                        objectPosY: 2,
                                                        children: (0, u.jsx)(aa, {
                                                            actionType: x.ActionType.Dislike,
                                                            variant: 'text',
                                                            size: 'l',
                                                            radius: 'round',
                                                            withRipple: !1,
                                                            className: (0, m.$)(aA().feedbackButton, { [aA().feedbackButton_active]: t.isDisliked }),
                                                            'aria-label': o,
                                                            'aria-pressed': t.isDisliked,
                                                            onClick: n,
                                                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                                                            children: (0, u.jsx)(Z.I, {
                                                                variant: 'thumbDown',
                                                                size: 'xs',
                                                                'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN_ICON,
                                                            }),
                                                        }),
                                                    }),
                                                ],
                                            }),
                                        }),
                                    ],
                                }),
                                t.isFact && (0, u.jsx)(al, {}),
                            ],
                        }),
                    ],
                });
            });
            var ay = i(75042),
                aT = i.n(ay);
            let aE = (e) => {
                    let { text: t, faceCover: i, className: n } = e,
                        a = (0, e1.D)();
                    return (0, u.jsxs)(S.HL, {
                        ref: a,
                        variant: 'span',
                        type: 'text',
                        size: 'l',
                        weight: 'medium',
                        lineClamp: 3,
                        className: n,
                        'data-test-id': C.Kq.words.WORDS_CARD_TEXT,
                        children: [
                            i &&
                                (0, u.jsx)(N._V, {
                                    src: i,
                                    size: 'orig',
                                    fit: 'contain',
                                    withAvatarReplace: !0,
                                    withFallback: !1,
                                    withLoadingIndicator: !1,
                                    className: aT().lumenAvatar,
                                    'aria-hidden': !0,
                                }),
                            t,
                        ],
                    });
                },
                aj = (0, _.PA)((e) => {
                    var t, i, n, a, r;
                    let { card: s, trackId: o, isLoading: l, className: c } = e,
                        {
                            words: d,
                            settings: { isMobile: _ },
                        } = (0, Y.g)(),
                        { faceCover: b } = (0, nH.x)(),
                        h = (() => {
                            var e;
                            let { words: t } = (0, Y.g)(),
                                i = (0, e0.S)(),
                                [n, a] = (0, p.useState)(),
                                [r, s] = (0, p.useState)(),
                                o = null == (e = t.activeBigCard) ? void 0 : e.id,
                                l = (0, T.c)(() => {
                                    t.bigCardFullscreen.close();
                                }),
                                c = (0, T.c)(() => {
                                    t.bigCardFullscreen.isOpened || (a(void 0), s(void 0));
                                }),
                                d = (0, T.c)((e, n) => {
                                    var r;
                                    let o = Array.from(null != (r = e.bigCardIds) ? r : [])[0];
                                    o && (s(o), a(e), i({ to: x.AppScreen.FactScreen }), t.bigCardFullscreen.open(), t.loadBigCard(o, n, e.id));
                                });
                            ((0, p.useEffect)(() => {
                                t.bigCardFullscreen.isOpened && t.bigCardLoadingState.isRejected && l();
                            }, [l, t.bigCardLoadingState.isRejected, t.bigCardFullscreen.isOpened]),
                                (0, p.useEffect)(() => {
                                    t.bigCardFullscreen.isOpened && t.bigCardLoadingState.isResolved && n && r && o === r && t.markBigCardViewed(n.id, r);
                                }, [o, r, n, t, t.bigCardLoadingState.isResolved, t.bigCardFullscreen.isOpened]));
                            let u = nq({ card: n, onClose: l });
                            return { openedCard: n, open: d, close: l, onScreenClosed: c, feedback: u };
                        })(),
                        g = (0, e0.S)(),
                        A = (0, e1.D)(),
                        [y, E] = (0, p.useState)(!1),
                        [k, N] = (0, p.useState)(void 0),
                        P = (0, p.useRef)(null),
                        I = ((e) => {
                            let { formatMessage: t } = (0, v.A)(),
                                i = (0, p.useMemo)(
                                    () => [
                                        t({ id: 'words.loading-phrase-collecting-interesting' }),
                                        t({ id: 'words.loading-phrase-tuning' }),
                                        t({ id: 'words.loading-phrase-catching' }),
                                        t({ id: 'words.loading-phrase-reading' }),
                                        t({ id: 'words.loading-phrase-studying' }),
                                    ],
                                    [t],
                                ),
                                n = (0, p.useRef)(0),
                                [a, r] = (0, p.useState)(() => {
                                    var t;
                                    if (!e) return null;
                                    let a = Math.floor(Math.random() * i.length);
                                    return ((n.current = a), null != (t = i[a]) ? t : null);
                                }),
                                s = (0, p.useRef)(e),
                                o = (0, p.useRef)(null),
                                l = (0, p.useRef)(e);
                            if (((s.current = e), e && !l.current)) {
                                var c;
                                let e = Math.floor(Math.random() * i.length);
                                ((n.current = e), r(null != (c = i[e]) ? c : null));
                            }
                            return (
                                (l.current = e),
                                (0, p.useEffect)(() => {
                                    if (null !== a && !o.current)
                                        return (
                                            (o.current = setTimeout(() => {
                                                if (((o.current = null), s.current)) {
                                                    var e;
                                                    ((n.current = (n.current + 1) % i.length), r(null != (e = i[n.current]) ? e : i[0]));
                                                    return;
                                                }
                                                r(null);
                                            }, 2500)),
                                            () => {
                                                o.current && (clearTimeout(o.current), (o.current = null));
                                            }
                                        );
                                }, [i, a]),
                                a
                            );
                        })(!!l),
                        B = null !== I,
                        w = !!((null == s ? void 0 : s.isBigCardFullscreenEnabled) || (null == (t = h.openedCard) ? void 0 : t.isBigCardFullscreenEnabled)),
                        O =
                            (null == s ? void 0 : s.withBigCardPanel) ||
                            (null == s ? void 0 : s.isBigCardFullscreenEnabled) ||
                            (null == s ? void 0 : s.withDirectLinkNavigation),
                        {
                            handleLike: M,
                            handleDislike: R,
                            feedbackMessage: L,
                        } = nq({
                            card: s,
                            onClose: (0, T.c)(() => {
                                E(!1);
                            }),
                        }),
                        { feedbackMessage: V } = h.feedback,
                        W = !!(L || V),
                        D = !(s && (!(null == s ? void 0 : s.isDisliked) || W)) && !B,
                        F = !s || (null == s ? void 0 : s.isDisliked) || W || B,
                        U = !l && !B && (!s || s.isDisliked),
                        z = d.isBigCardPanelEnabled ? U : !(null == s ? void 0 : s.withBigCardPanel),
                        H = (null == s ? void 0 : s.isLumenFaceAvatarEnabled) && !!b,
                        K = B ? 'loading' : 'content-'.concat(null == s ? void 0 : s.id),
                        X = (null == s ? void 0 : s.isPersonal) ? x.DomainObjectType.PersonalFact : x.DomainObjectType.Fact,
                        G = (0, T.c)((e) => {
                            (!e || !F) &&
                                ((e && null != s && s.withDirectLinkNavigation) ||
                                    (e && _ && P.current && N(window.innerHeight - P.current.getBoundingClientRect().top + 12),
                                    e && g({ to: x.AppScreen.FactScreen }),
                                    E(e)));
                        }),
                        q = (0, eH.Z)(null != (n = null == s || null == (i = s.action) ? void 0 : i.url) ? n : ''),
                        $ = (0, T.c)(() => {
                            var e;
                            (null == s || null == (e = s.action) ? void 0 : e.url) && (g({ to: x.AppScreen.Link, deepLink: s.action.url }), q());
                        }),
                        Z = (0, T.c)(() => {
                            if (!F && s) {
                                if (s.isInformer && !s.withBigCardPanel) return void $();
                                !d.bigCardPanel.card &&
                                    !d.bigCardFullscreen.isOpened &&
                                    (s.withBigCardPanel
                                        ? (d.bigCardPanel.open(o), d.bigCardPanel.isOpened && d.bigCardPanel.trackId === o && g({ to: x.AppScreen.LumenFactScreen }))
                                        : (null == s ? void 0 : s.isBigCardFullscreenEnabled) && h.open(s, o));
                            }
                        }),
                        J = (0, T.c)((e) => {
                            e.target === e.currentTarget && (e.code === nw.v.SPACE || e.code === nw.v.ENTER) && (e.preventDefault(), Z());
                        }),
                        Q = (0, j.L)(() => {
                            var e, t, i, n;
                            return B
                                ? (0, u.jsx)(n3, { children: I })
                                : W
                                  ? (0, u.jsx)(S.HL, {
                                        variant: 'span',
                                        type: 'text',
                                        size: 'l',
                                        weight: 'medium',
                                        lineClamp: 3,
                                        className: aT().text,
                                        'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_MESSAGE,
                                        children: L || V,
                                    })
                                  : null != s && s.isDisliked
                                    ? void 0
                                    : (0, u.jsxs)(u.Fragment, {
                                          children: [
                                              (null == s ? void 0 : s.text) &&
                                                  (0, u.jsx)(
                                                      eQ.B,
                                                      {
                                                          objectType: null != (e = s.domainObjectType) ? e : X,
                                                          objectId: null != (t = null == s ? void 0 : s.analyticObjectId) ? t : '',
                                                          objectPosX: 1,
                                                          objectPosY: 1,
                                                          children: (0, u.jsx)(aE, { text: s.text, faceCover: H ? b : void 0, className: aT().text }, K),
                                                      },
                                                      null == s ? void 0 : s.id,
                                                  ),
                                              (null == s ? void 0 : s.action) &&
                                                  s.action.url &&
                                                  (0, u.jsx)(
                                                      eQ.B,
                                                      {
                                                          objectType: null != (i = null == s ? void 0 : s.domainObjectType) ? i : x.DomainObjectType.Link,
                                                          objectId: s.action.url,
                                                          objectPosX: 1,
                                                          objectPosY: 2,
                                                          children: (0, u.jsx)(
                                                              an,
                                                              {
                                                                  url: s.action.url,
                                                                  title: s.action.title,
                                                                  className: aT().action,
                                                                  analyticObjectId: null != (n = s.analyticObjectId) ? n : '',
                                                              },
                                                              ''.concat(K, '-action'),
                                                          ),
                                                      },
                                                      s.action.url,
                                                  ),
                                          ],
                                      });
                        }),
                        ee = (0, j.L)(() => {
                            if (_ && k) return { '--words-popover-height': ''.concat(k, 'px') };
                        }),
                        et = _ ? aC : ax,
                        ei = (0, u.jsxs)('div', {
                            ref: d.isBigCardPanelEnabled || s || l ? void 0 : A,
                            className: (0, m.$)(aT().root, { [aT().root_disabled]: F }, c),
                            role: 'button',
                            tabIndex: 0,
                            onClick: O ? Z : void 0,
                            onKeyDown: O ? J : void 0,
                            'data-test-id': C.Kq.words.WORDS_CARD,
                            children: [
                                z &&
                                    (0, u.jsx)(n6, {
                                        className: (0, m.$)(aT().badge, {
                                            [aT().badge_centered]: D,
                                            [aT().badge_centeredSparkles]: D && d.withSparkles,
                                            [aT().badge_loading]: B,
                                        }),
                                        dimmed: D,
                                        isFact: (null == s ? void 0 : s.isFact) && !F,
                                    }),
                                (0, u.jsx)('div', { className: (0, m.$)(aT().content, { [aT().content_hidden]: D }), ref: P, children: Q }),
                            ],
                        });
                    return w
                        ? (0, u.jsxs)(u.Fragment, {
                              children: [
                                  ei,
                                  (0, u.jsx)(
                                      f.a,
                                      {
                                          shouldTrackIncomingDeeplink: !1,
                                          pageId: x.AppScreen.FactScreen,
                                          pageIdForFrom: eF.b.FACT_SCREEN,
                                          mainObjectId: null == (a = h.openedCard) ? void 0 : a.id,
                                          mainObjectType: x.DomainObjectType.Fact,
                                          pageStyle: x.PageStyles.Fullscreen,
                                          pagePlacement: x.PagePlacements.Fullscreen,
                                          children: (0, u.jsx)(av, {
                                              card: h.openedCard,
                                              feedbackMessage: V,
                                              onLike: h.feedback.handleLike,
                                              onDislike: h.feedback.handleDislike,
                                              onClose: h.close,
                                              onScreenClosed: h.onScreenClosed,
                                          }),
                                      },
                                      null == (r = h.openedCard) ? void 0 : r.id,
                                  ),
                              ],
                          })
                        : (null == s ? void 0 : s.withBigCardPanel)
                          ? ei
                          : (0, u.jsxs)(e_.AM, {
                                isMobile: _,
                                placement: _ ? 'bottom' : 'top',
                                open: y,
                                onOpenChange: G,
                                positionElement: _ ? void 0 : P.current,
                                offsetOptions: _ ? void 0 : 12,
                                style: ee,
                                children: [
                                    ei,
                                    (0, u.jsx)(e_.hl, {
                                        className: aT().popoverContent,
                                        children: (0, u.jsx)(f.a, {
                                            shouldTrackIncomingDeeplink: !1,
                                            pageId: x.AppScreen.FactScreen,
                                            pageIdForFrom: eF.b.FACT_SCREEN,
                                            mainObjectId: null == s ? void 0 : s.id,
                                            mainObjectType: x.DomainObjectType.Fact,
                                            pageStyle: _ ? x.PageStyles.Sheet : x.PageStyles.Popup,
                                            pagePlacement: _ ? x.PagePlacements.Bottom : x.PagePlacements.Floating,
                                            children: s && (0, u.jsx)(et, { card: s, onLike: M, onDislike: R }),
                                        }),
                                    }),
                                ],
                            });
                }),
                ak = (0, _.PA)((e) => {
                    var t, i, n, a;
                    let { className: r, trackId: s } = e,
                        { words: o } = (0, Y.g)(),
                        l = (() => {
                            let e = (0, H.N)();
                            return (0, p.useMemo)(() => {
                                let t = e.get(z.WA),
                                    i = null == t ? void 0 : t.getPassportUid();
                                if (!i) return;
                                let n = new nz(String(i));
                                return (n.openDatabase(), n);
                            }, [e]);
                        })();
                    (() => {
                        let e = (0, tf.e)(),
                            { words: t, sonataState: i } = (0, Y.g)();
                        (0, p.useEffect)(() => {
                            if (!e) return;
                            let n = e.state.queueState,
                                a = () => {
                                    let e = n.entityList.value,
                                        t = n.order.value,
                                        i = n.index.value;
                                    return e && null != i
                                        ? ((e, t, i) => ({
                                              trackIds: Array.from({ length: t.length > 0 ? t.length : e.length }, (i, n) => {
                                                  var a, r, s, o, l;
                                                  let c =
                                                      null == (o = e[t.length > 0 && null != (l = t[n]) ? l : n]) ||
                                                      null == (s = o.entity) ||
                                                      null == (r = s.data) ||
                                                      null == (a = r.meta)
                                                          ? void 0
                                                          : a.id;
                                                  return void 0 !== c ? String(c) : void 0;
                                              }),
                                              currentIndex: i,
                                          }))(e, t || [], i)
                                        : null;
                                },
                                r = n.currentEntity.onChange((e) => {
                                    ((e) => {
                                        if (i.isGenerativeContext) return;
                                        let n = a();
                                        if (!n) return;
                                        let r = nR({ queueState: n, backwardSize: 3, forwardSize: 17 });
                                        t.evict(new Set(r));
                                        let s =
                                                e === nO.So.MOVE_FORWARD ||
                                                e === nO.So.DISLIKE_MOVE_FORWARD ||
                                                e === nO.So.AUTO_MOVE_FORWARD ||
                                                e === nO.So.ERROR_MOVE_FORWARD,
                                            o = e === nO.So.MOVE_BACKWARD,
                                            l = [];
                                        (s && nL({ queueState: n, direction: 'forward', isRequested: t.isTrackRequested })
                                            ? (l = nM({ queueState: n, direction: 'forward', batchSize: 17 }))
                                            : o && nL({ queueState: n, direction: 'backward', isRequested: t.isTrackRequested })
                                              ? (l = nM({ queueState: n, direction: 'backward', batchSize: 3 }))
                                              : s || o || (l = r),
                                            l.length > 0 && t.loadCards(l));
                                    })(null == e ? void 0 : e.lastChangeMethod);
                                }),
                                s = n.entityList.onChange(() => {
                                    (() => {
                                        if (i.isGenerativeContext) return;
                                        let e = a();
                                        if (!e) return;
                                        let n = nR({ queueState: e, backwardSize: 3, forwardSize: 17 });
                                        n.length > 0 && t.loadCards(n);
                                    })();
                                });
                            return () => {
                                (null == r || r(), null == s || s());
                            };
                        }, [e, i, t]);
                    })();
                    let c = o.getCardForTrack(s);
                    if (
                        ((0, p.useEffect)(() => {
                            o.setWordsViewedStore(l);
                        }, [o, l]),
                        (0, p.useEffect)(() => {
                            c && o.markCardViewed(c.id);
                        }, [c, o]),
                        !s)
                    )
                        return null;
                    let d = String(s),
                        m = !c && o.isLoading(d),
                        _ = o.isBigCardPanelEnabled ? void 0 : x.DomainObjectType.SleepingAlice,
                        b = (null == c ? void 0 : c.isPersonal) ? x.DomainObjectType.PersonalFact : void 0,
                        v = null != (t = null != b ? b : _) ? t : x.DomainObjectType.Fact,
                        h = null != (i = null == c ? void 0 : c.domainObjectType) ? i : v,
                        g = null != (a = null != (n = null == c ? void 0 : c.analyticObjectId) ? n : _) ? a : '';
                    return (0, u.jsx)(A.F, {
                        blockId: x.EntityTypes.WordsInWave,
                        blockType: x.EntityTypes.WordsInWave,
                        blockPosX: 1,
                        blockPosY: 2,
                        objectsCount: (null == c ? void 0 : c.action) ? 2 : 1,
                        children: (0, u.jsx)(eQ.B, {
                            objectType: h,
                            objectId: g,
                            objectPosX: 1,
                            objectPosY: (null == c ? void 0 : c.action) && c.action.url ? 2 : 1,
                            children: (0, u.jsx)(aj, { card: c, trackId: d, isLoading: m, className: r }),
                        }),
                    });
                });
            var aN = i(16967),
                aP = i(56194),
                aI = i.n(aP),
                aS = i(73170),
                aB = i(40753),
                aw = i(99954),
                aO = i.n(aw);
            let aM = (0, _.PA)((e) => {
                let { className: t } = e,
                    {
                        words: { bigCardPanel: i },
                    } = (0, Y.g)(),
                    { formatMessage: n } = (0, v.A)(),
                    { handleLike: a, handleDislike: r } = (() => {
                        let {
                                words: { bigCardPanel: e },
                            } = (0, Y.g)(),
                            { notify: t } = (0, nX.l)(),
                            { formatMessage: i } = (0, v.A)(),
                            n = (0, T.c)(async (n) => {
                                let a = e.card;
                                if (!(!a || !e.isOpened || e.isFeedbackMessageVisible || a.isFeedbackPending))
                                    try {
                                        (n !== nK.a.NEUTRAL && e.showFeedbackMessage(n), await a.sendFeedback(n, !0));
                                    } catch (n) {
                                        if (!(0, aB._n)(e) || !e.isOpened || e.card !== a) return;
                                        (e.hideFeedbackMessage(),
                                            t((0, u.jsx)(nG.h, { error: i({ id: 'error-messages.error-during-action' }) }), { containerId: nY.u.ERROR }));
                                    }
                            });
                        return {
                            handleLike: (0, T.c)(() => {
                                var t;
                                return n((null == (t = e.card) ? void 0 : t.isLiked) ? nK.a.NEUTRAL : nK.a.LIKE);
                            }),
                            handleDislike: (0, T.c)(() => n(nK.a.DISLIKE)),
                        };
                    })(),
                    { card: s, isFeedbackDisabled: o } = i;
                return (0, u.jsxs)('div', {
                    className: (0, m.$)(aO().root, t),
                    children: [
                        (0, u.jsx)(aa, {
                            actionType: (null == s ? void 0 : s.isLiked) ? x.ActionType.Unlike : x.ActionType.Like,
                            variant: 'text',
                            size: 'm',
                            withRipple: !1,
                            disabled: o,
                            'aria-label': n({ id: 'words.like' }),
                            'aria-pressed': null == s ? void 0 : s.isLiked,
                            className: (0, m.$)(aO().button, { [aO().button_active]: null == s ? void 0 : s.isLiked }),
                            onClick: a,
                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_UP,
                            children: (0, u.jsx)(Z.I, { variant: 'thumbUp', size: 'xxs' }),
                        }),
                        (0, u.jsx)('div', { className: aO().divider, 'aria-hidden': !0 }),
                        (0, u.jsx)(aa, {
                            actionType: x.ActionType.Dislike,
                            variant: 'text',
                            size: 'm',
                            withRipple: !1,
                            disabled: o,
                            'aria-label': n({ id: 'words.dislike' }),
                            'aria-pressed': null == s ? void 0 : s.isDisliked,
                            className: (0, m.$)(aO().button, { [aO().button_active]: null == s ? void 0 : s.isDisliked }),
                            onClick: r,
                            'data-test-id': C.Kq.words.WORDS_CARD_FEEDBACK_BUTTON_THUMBS_DOWN,
                            children: (0, u.jsx)(Z.I, { variant: 'thumbDown', size: 'xxs' }),
                        }),
                    ],
                });
            });
            var aR = i(19994),
                aL = i(22136),
                aV = i.n(aL);
            let aW = (0, _.PA)((e) => {
                let { className: t } = e,
                    { lumen: i } = (0, Y.g)(),
                    { fullCover: n } = (0, nH.x)(),
                    a = i.isNeededToLoad || i.isLoading,
                    r = (0, j.L)(() =>
                        a
                            ? (0, u.jsx)(aR.W, { className: aV().image, radius: 'l', isActive: !0 })
                            : (0, u.jsx)(N._V, { src: n, fit: 'contain', size: 'orig', withAvatarReplace: !0, withLoadingIndicator: !0, className: aV().image }),
                    );
                return (0, u.jsx)('div', { className: (0, m.$)(aV().root, t), 'aria-hidden': !0, children: r });
            });
            var aD = i(71066),
                aF = i.n(aD);
            let aU = (0, _.PA)((e) => {
                let { className: t, objectPosY: i } = e,
                    { words: n } = (0, Y.g)(),
                    { sourceItems: a, bigCard: r } = n.bigCardPanel;
                return (0, u.jsx)(A.F, {
                    blockId: x.EntityTypes.WordsInWave,
                    blockType: x.EntityTypes.WordsInWave,
                    blockPosX: 1,
                    blockPosY: 1,
                    objectsCount: a.length,
                    children: a.map((e, n) => {
                        var a;
                        return (0, u.jsx)(
                            eQ.B,
                            {
                                objectType: x.DomainObjectType.Link,
                                objectId: null != (a = null == r ? void 0 : r.id) ? a : '',
                                objectPosX: n + 1,
                                objectPosY: i,
                                children: (0, u.jsxs)(ar, {
                                    url: e.url,
                                    className: (0, m.$)(aF().root, t),
                                    children: [
                                        e.faviconUrl && (0, u.jsx)(N._V, { src: e.faviconUrl, fit: 'cover', className: aF().icon, 'aria-hidden': !0 }),
                                        (0, u.jsx)(S.HL, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 'm',
                                            weight: 'medium',
                                            lineClamp: 1,
                                            className: aF().title,
                                            children: e.title,
                                        }),
                                    ],
                                }),
                            },
                            e.url,
                        );
                    }),
                });
            });
            var az = i(69515),
                aH = i.n(az);
            let aK = (e) => {
                let { text: t, className: i, isContentVisible: n } = e,
                    {
                        textRef: a,
                        withTopFade: r,
                        withBottomFade: s,
                        updateScrollEdges: o,
                    } = ((e) => {
                        let { text: t, isContentVisible: i } = e,
                            n = (0, p.useRef)(null),
                            [a, r] = (0, p.useState)(!1),
                            [s, o] = (0, p.useState)(!1),
                            l = (0, T.c)(() => {
                                let e = n.current;
                                if (!e) return;
                                let { scrollTop: t, scrollHeight: i, clientHeight: a } = e,
                                    s = a > 0 && i > a + 1;
                                (r(s && t > 1), o(s && t + a < i - 1));
                            });
                        return (
                            (0, p.useLayoutEffect)(() => {
                                l();
                            }, [i, t, l]),
                            (0, p.useEffect)(() => {
                                let e = n.current;
                                if (!e) return;
                                let t = new ResizeObserver(l);
                                return (
                                    t.observe(e),
                                    document.fonts.addEventListener('loadingdone', l),
                                    () => {
                                        (t.disconnect(), document.fonts.removeEventListener('loadingdone', l));
                                    }
                                );
                            }, [l]),
                            { textRef: n, withTopFade: a, withBottomFade: s, updateScrollEdges: l }
                        );
                    })({ text: t, isContentVisible: n }),
                    l = (0, e1.D)({ enabled: n }),
                    c = (0, e2.S)([a, l]);
                return (0, u.jsx)(S.HL, {
                    ref: c,
                    variant: 'div',
                    size: 'l',
                    weight: 'bold',
                    className: (0, m.$)(aH().root, i, { [aH().root_withTopFade]: r, [aH().root_withBottomFade]: s }),
                    tabIndex: 0,
                    onScroll: o,
                    children: t,
                });
            };
            var aY = i(17114),
                aX = i.n(aY);
            let aG = (e) => {
                let { className: t, isActive: i, motionClassName: n } = e;
                return (0, u.jsx)('div', {
                    className: t,
                    'aria-hidden': !0,
                    children: (0, u.jsxs)('div', {
                        className: (0, m.$)(aX().root, n),
                        children: [
                            (0, u.jsx)(aR.W, { className: aX().item, radius: 'l', isActive: i }),
                            (0, u.jsx)(aR.W, { className: aX().item, radius: 'l', isActive: i }),
                            (0, u.jsx)(aR.W, { className: aX().item, radius: 'l', isActive: i }),
                            (0, u.jsx)(aR.W, { className: aX().item, radius: 'l', isActive: i }),
                        ],
                    }),
                });
            };
            var aq = i(37880),
                a$ = i.n(aq);
            let aZ = (0, _.PA)(() => {
                    var e, t, i, n, a, r, s;
                    let {
                            words: o,
                            settings: { isMobile: l },
                        } = (0, Y.g)(),
                        { formatMessage: c } = (0, v.A)(),
                        d = (() => {
                            let {
                                    words: { bigCardPanel: e },
                                } = (0, Y.g)(),
                                { card: t, isOpened: i, submittedFeedback: n, isFeedbackMessageVisible: a } = e;
                            return (
                                (0, p.useEffect)(() => {
                                    if (!i || !a) return;
                                    let r = setTimeout(() => {
                                        e.isOpened && e.isFeedbackMessageVisible && e.card === t && (n === nK.a.DISLIKE ? e.close() : e.hideFeedbackMessage());
                                    }, 3e3);
                                    return () => clearTimeout(r);
                                }, [e, t, a, i, n]),
                                (0, j.L)(() => (n === nK.a.DISLIKE ? (0, u.jsx)(O.A, { id: 'words.dislike-feedback' }) : (0, u.jsx)(O.A, { id: 'words.like-feedback' })))
                            );
                        })(),
                        { card: _, bigCard: b, objectType: h, mainObjectType: g, isContentReady: f, isFeedbackMessageVisible: A, isOpened: C, text: y } = o.bigCardPanel,
                        [T, E] = (0, p.useState)(() => f),
                        N = !T && (o.isShimmerVisible || f),
                        P = T && f && void 0 !== _,
                        I = T && !A,
                        B = P && C && void 0 !== b && o.bigCardLoadingState.isResolved,
                        {
                            contentAreaRef: w,
                            lumenRef: M,
                            cardContentRef: R,
                            isFeedbackLayout: L,
                        } = ((e) => {
                            let { isFeedbackMessageVisible: t, isPanelOpened: i } = e,
                                n = (0, p.useRef)(null),
                                a = (0, p.useRef)(null),
                                r = (0, p.useRef)(null),
                                s = (0, p.useRef)(null),
                                o = (0, p.useRef)(null),
                                [l, c] = (0, p.useState)(t),
                                d = (0, e9.U)('(prefers-reduced-motion: reduce)');
                            return (
                                (0, p.useLayoutEffect)(() => {
                                    var e, u;
                                    let m = n.current,
                                        _ = a.current;
                                    if (!m || !_) return;
                                    if (l !== t) {
                                        let e = r.current;
                                        if (!e || !i) return;
                                        o.current = _.getBoundingClientRect().top;
                                        let n = _.offsetHeight;
                                        if (t) {
                                            let t = e.offsetTop,
                                                i = e.offsetHeight;
                                            (m.style.setProperty('--card-content-top', ''.concat(t, 'px')), m.style.setProperty('--card-content-height', ''.concat(i, 'px')));
                                        }
                                        (m.style.setProperty('--lumen-height', ''.concat(n, 'px')), c(t));
                                        return;
                                    }
                                    let p = o.current;
                                    if (((o.current = null), d)) {
                                        null == (u = s.current) || u.cancel();
                                        return;
                                    }
                                    if (null === p) return;
                                    null == (e = s.current) || e.cancel();
                                    let b = m.getBoundingClientRect().height / m.offsetHeight,
                                        v = (p - _.getBoundingClientRect().top) / b;
                                    if (!Number.isFinite(v) || !v) return;
                                    let h = Number.parseFloat(getComputedStyle(m).getPropertyValue('--words-big-card-panel-motion-duration'));
                                    s.current = _.animate([{ transform: 'translateY('.concat(v, 'px)') }, { transform: 'translateY(0)' }], {
                                        duration: h,
                                        easing: 'ease-out',
                                    });
                                }, [l, t, i, d]),
                                (0, p.useEffect)(
                                    () => () => {
                                        var e;
                                        return null == (e = s.current) ? void 0 : e.cancel();
                                    },
                                    [],
                                ),
                                { contentAreaRef: n, lumenRef: a, cardContentRef: r, isFeedbackLayout: l }
                            );
                        })({ isFeedbackMessageVisible: A, isPanelOpened: C });
                    return (
                        (0, to.u)(),
                        (0, p.useEffect)(() => {
                            C && f && E(!0);
                        }, [f, C]),
                        (0, p.useEffect)(() => {
                            B && o.markBigCardViewed(_.id, b.id);
                        }, [b, _, B, o]),
                        (0, u.jsxs)('div', {
                            className: a$().root,
                            'data-words-panel-dismiss': !0,
                            children: [
                                (0, u.jsx)(aS.q, { children: (0, u.jsx)('div', { role: 'status', 'aria-atomic': 'true', children: A && d }) }),
                                (0, u.jsxs)('div', {
                                    ref: w,
                                    className: (0, m.$)(a$().contentArea, { [a$().contentArea_mobile]: l, [a$().contentArea_feedback]: L }),
                                    'data-words-panel-dismiss': !0,
                                    children: [
                                        (0, u.jsx)('div', {
                                            ref: M,
                                            className: (0, m.$)(a$().lumen, { [a$().lumen_mobile]: l }),
                                            'aria-hidden': !0,
                                            children: (0, u.jsx)(aW, { className: a$().contentMotion }),
                                        }),
                                        (0, u.jsxs)('div', {
                                            className: (0, m.$)(a$().contentStack, { [a$().contentStack_mobile]: l }),
                                            'aria-busy': N,
                                            'data-words-panel-dismiss': !0,
                                            children: [
                                                (0, u.jsx)(aG, {
                                                    className: (0, m.$)(a$().contentLayer, a$().shimmer, { [a$().contentLayer_visible]: N }),
                                                    motionClassName: a$().contentMotion,
                                                    isActive: N,
                                                }),
                                                (0, u.jsxs)('div', {
                                                    ref: R,
                                                    className: (0, m.$)(a$().contentLayer, a$().content, a$().cardContent, { [a$().contentLayer_visible]: T }),
                                                    'aria-hidden': !I,
                                                    inert: !I,
                                                    'data-words-panel-dismiss': !0,
                                                    children: [
                                                        (0, u.jsxs)('div', {
                                                            className: (0, m.$)(a$().textContainer, a$().contentMotion, { [a$().textContainer_hidden]: !I }),
                                                            'data-words-panel-dismiss': !0,
                                                            children: [
                                                                P &&
                                                                    y &&
                                                                    (0, u.jsx)(eQ.B, {
                                                                        objectType: h,
                                                                        objectId: null != (i = null != (t = null == b ? void 0 : b.id) ? t : _.analyticObjectId) ? i : '',
                                                                        objectPosX: 1,
                                                                        objectPosY: 1,
                                                                        children: (0, u.jsx)(
                                                                            aK,
                                                                            { text: y, isContentVisible: C && I },
                                                                            null != (n = null == b ? void 0 : b.id) ? n : _.id,
                                                                        ),
                                                                    }),
                                                                P &&
                                                                    (null == (e = _.action) ? void 0 : e.url) &&
                                                                    (0, u.jsx)(eQ.B, {
                                                                        objectType: null != (a = _.domainObjectType) ? a : x.DomainObjectType.Link,
                                                                        objectId: _.action.url,
                                                                        objectPosX: 1,
                                                                        objectPosY: 2,
                                                                        children: (0, u.jsx)(an, {
                                                                            url: _.action.url,
                                                                            title: _.action.title,
                                                                            className: a$().action,
                                                                            analyticObjectId: null != (r = _.analyticObjectId) ? r : '',
                                                                        }),
                                                                    }),
                                                            ],
                                                        }),
                                                        (0, u.jsx)('div', {
                                                            className: (0, m.$)(a$().feedbackButtons, a$().contentLayer, { [a$().contentLayer_visible]: I }),
                                                            'data-words-panel-dismiss': !0,
                                                            children:
                                                                P &&
                                                                (0, u.jsx)(eQ.B, {
                                                                    objectType: b ? h : g,
                                                                    objectId: null != (s = null == b ? void 0 : b.id) ? s : _.id,
                                                                    objectPosX: 1,
                                                                    objectPosY: 3,
                                                                    children: (0, u.jsx)(aM, { className: a$().contentMotion }),
                                                                }),
                                                        }),
                                                    ],
                                                }),
                                                (0, u.jsx)('div', {
                                                    className: (0, m.$)(a$().contentLayer, a$().content, a$().feedback, { [a$().contentLayer_visible]: A }),
                                                    'aria-hidden': !0,
                                                    'data-words-panel-dismiss': !0,
                                                    children: (0, u.jsx)(S.DZ, {
                                                        variant: 'div',
                                                        size: 'm',
                                                        weight: 'bold',
                                                        className: (0, m.$)(a$().feedbackMessage, a$().contentMotion),
                                                        children: d,
                                                    }),
                                                }),
                                            ],
                                        }),
                                        (0, u.jsx)('div', {
                                            className: (0, m.$)(a$().contentLayer, a$().sources, { [a$().contentLayer_visible]: T, [a$().sources_hidden]: !I }),
                                            'aria-hidden': !I,
                                            inert: !I,
                                            'data-words-panel-dismiss': !0,
                                            children: P && (0, u.jsx)(aU, { objectPosY: 4 }),
                                        }),
                                    ],
                                }),
                                (0, u.jsx)(k.$, {
                                    radius: 'round',
                                    color: 'secondary',
                                    variant: l ? 'text' : 'default',
                                    size: 'm',
                                    icon: (0, u.jsx)(Z.I, { variant: 'arrowDown', size: 'xs', className: (0, m.$)(a$().closeIcon, { [a$().closeIcon_mobile]: l }) }),
                                    onClick: o.bigCardPanel.close,
                                    disabled: !C,
                                    'aria-label': c({ id: 'interface-actions.close' }),
                                    className: (0, m.$)(a$().closeButton, a$().controlsMotion, { [a$().closeButton_mobile]: l }),
                                }),
                                (null == _ ? void 0 : _.isLumen) &&
                                    (0, u.jsx)(S.HL, {
                                        variant: 'div',
                                        type: 'text',
                                        size: 's',
                                        weight: 'medium',
                                        role: 'note',
                                        tabIndex: 0,
                                        className: (0, m.$)(a$().disclaimer, a$().controlsMotion, { [a$().disclaimer_mobile]: l }),
                                        children: (0, u.jsx)(O.A, { id: 'words.lumen-description' }),
                                    }),
                            ],
                        })
                    );
                }),
                aJ = { appear: 500, enter: 500, exit: 300 },
                aQ = {
                    appear: aI().enter,
                    appearActive: aI().enter_active,
                    enter: aI().enter,
                    enterActive: aI().enter_active,
                    exit: aI().exit,
                    exitActive: aI().exit_active,
                },
                a0 = (0, _.PA)((e) => {
                    let { onRestoreFocus: t } = e,
                        {
                            words: { bigCardPanel: i },
                            settings: { isMobile: n },
                        } = (0, Y.g)(),
                        { formatMessage: a } = (0, v.A)(),
                        {
                            ref: r,
                            focusPanel: s,
                            restoreFocus: o,
                            handleFocusCapture: l,
                        } = ((e) => {
                            let { onRestoreFocus: t } = e,
                                {
                                    words: { bigCardPanel: i },
                                } = (0, Y.g)(),
                                n = (0, p.useRef)(null),
                                a = (0, p.useRef)(null),
                                { isOpened: r, isFeedbackMessageVisible: s, isFeedbackDisabled: o } = i,
                                l = (0, T.c)(() => {
                                    var e;
                                    null == (e = n.current) || e.focus({ preventScroll: !0 });
                                }),
                                c = (0, T.c)((e) => {
                                    a.current = e.target;
                                }),
                                d = (0, T.c)(() => {
                                    var e;
                                    (document.activeElement === document.body || (null == (e = n.current) ? void 0 : e.contains(document.activeElement))) && t();
                                });
                            return (
                                (0, p.useEffect)(() => {
                                    let e = a.current;
                                    r &&
                                        (s || o) &&
                                        (null == e ? void 0 : e.closest('[inert], :disabled')) &&
                                        (document.activeElement === document.body || document.activeElement === e) &&
                                        l();
                                }, [l, o, s, r]),
                                { ref: n, focusPanel: l, restoreFocus: d, handleFocusCapture: c }
                            );
                        })({ onRestoreFocus: t }),
                        c = (0, e9.U)('(prefers-reduced-motion: reduce)'),
                        d = (0, T.c)(() => {
                            !i.isOpened && i.trackId && (o(), i.reset());
                        });
                    return (
                        (0, p.useEffect)(() => () => i.reset(), [i]),
                        (0, u.jsx)(aN.A, {
                            in: i.isOpened,
                            nodeRef: r,
                            timeout: c ? 0 : aJ,
                            mountOnEnter: !0,
                            unmountOnExit: !0,
                            appear: !0,
                            classNames: aQ,
                            onEnter: s,
                            onExited: d,
                            children: (0, u.jsx)('div', {
                                ref: r,
                                className: (0, m.$)(aI().root, { [aI().root_mobile]: n }),
                                role: 'region',
                                'aria-label': a({ id: 'a11y-regions.words' }),
                                tabIndex: -1,
                                inert: !i.isOpened,
                                onFocusCapture: l,
                                'data-words-panel-dismiss': !0,
                                children: (0, u.jsx)(f.a, {
                                    shouldTrackIncomingDeeplink: !1,
                                    pageId: x.AppScreen.LumenFactScreen,
                                    pageIdForFrom: eF.b.LUMEN_FACT_SCREEN,
                                    mainObjectType: i.mainObjectType,
                                    mainObjectId: i.cardId,
                                    pageStyle: n ? x.PageStyles.Fullscreen : x.PageStyles.Sheet,
                                    pagePlacement: n ? x.PagePlacements.Fullscreen : x.PagePlacements.Right,
                                    children: (0, u.jsx)(A.F, {
                                        blockId: x.EntityTypes.WordsInWave,
                                        blockType: x.EntityTypes.WordsInWave,
                                        blockPosX: 1,
                                        blockPosY: 1,
                                        objectsCount: 1,
                                        children: (0, u.jsx)(aZ, {}),
                                    }),
                                }),
                            }),
                        })
                    );
                });
            var a1 = i(59927),
                a2 = i(40634),
                a8 = i(82194),
                a5 = i.n(a8);
            let a9 = (0, _.PA)((e) => {
                let { artists: t, open: i, positionElement: n, onOpenChange: a } = e,
                    { formatMessage: r } = (0, v.A)(),
                    {
                        settings: { isMobile: s },
                    } = (0, Y.g)();
                return (0, u.jsxs)(e_.AM, {
                    isMobile: s,
                    placement: s ? 'bottom' : 'top',
                    open: i,
                    onOpenChange: a,
                    positionElement: s ? void 0 : n,
                    transform: s,
                    customRoleProps: { role: 'menu' },
                    children: [
                        null,
                        (0, u.jsx)(e_.hl, {
                            className: a5().root,
                            'aria-label': r({ id: 'interface-actions.context-menu-artists' }),
                            'data-test-id': C.OA.artists.ARTISTS_MENU,
                            children: (0, u.jsx)('div', {
                                className: a5().menuList,
                                children: t.map((e) => (0, u.jsx)(a2.V, { artist: e, className: a5().menuItem }, e.id)),
                            }),
                        }),
                    ],
                });
            });
            var a6 = i(7227),
                a4 = i(34375),
                a7 = i.n(a4),
                a3 = i(13946);
            let re = (0, _.PA)((e) => {
                let {
                        lineClamp: t,
                        shouldShowMyVibeTitle: i,
                        isNonMusic: n,
                        isGenerative: a,
                        withLink: r,
                        hasMultipleArtists: s,
                        mainAlbum: o,
                        entityTitle: l,
                        artists: c,
                        artistsRef: d,
                        isArtistsMenuOpen: _,
                        onArtistsMenuClick: p,
                    } = e,
                    { formatMessage: b } = (0, v.A)();
                if (i)
                    return (0, u.jsx)(S.HL, {
                        variant: 'span',
                        className: (0, m.$)(a7().text, a7().important),
                        lineClamp: 1,
                        'data-test-id': C.Xk.vibe.VIBE_DYNAMIC_TITLE_VIBE,
                        children: b({ id: 'entity-names.my-vibe' }),
                    });
                if (n && o)
                    return (0, u.jsx)(tI.N, {
                        href: o.url,
                        className: (0, m.$)(a7().text, a7().important),
                        'data-test-id': C.Xk.vibe.VIBE_DYNAMIC_TITLE_NON_MUSIC_ENTITY_TITLE,
                        children: (0, u.jsx)(S.HL, { variant: 'span', className: (0, m.$)(a7().text, a7().important), lineClamp: t, children: o.title }),
                    });
                if (a && l)
                    return (0, u.jsx)(S.HL, {
                        variant: 'span',
                        className: (0, m.$)(a7().text, a7().important),
                        lineClamp: t,
                        'data-test-id': C.Xk.vibe.VIBE_DYNAMIC_TITLE_GENERATIVE,
                        children: l,
                    });
                if (c) {
                    let e = (0, u.jsx)(a3.i, {
                        artists: c,
                        captionClassName: (0, m.$)(a7().text, a7().important),
                        linkClassName: (0, m.$)(a7().text, a7().important),
                        className: (0, m.$)(a7().text, a7().important),
                        lineClamp: t,
                        withLink: r,
                        withCustomTooltip: !1,
                        variant: 'breakWord',
                    });
                    return s
                        ? (0, u.jsx)(k.$, {
                              className: a7().button,
                              variant: 'text',
                              'aria-label': b({ id: 'interface-actions.context-menu-artists' }),
                              'aria-haspopup': 'menu',
                              'aria-expanded': _,
                              withRipple: !1,
                              onClick: p,
                              ref: d,
                              'data-test-id': C.Xk.vibe.VIBE_DYNAMIC_TITLE_MULTIPLE_ARTISTS_BUTTON,
                              children: e,
                          })
                        : e;
                }
                return null;
            });
            var rt = i(94345),
                ri = i.n(rt);
            let rn = 'vibe-freemium-block',
                ra = (0, _.PA)((e) => {
                    let { className: t } = e,
                        { user: i } = (0, Y.g)(),
                        [n, a] = (0, E.d)(),
                        {
                            openPaymentWidgetModal: r,
                            isShimmerActive: s,
                            isShimmerVisible: o,
                            mainText: l,
                            mainTextA11y: c,
                            additionText: d,
                        } = (0, U.D)({ storeName: 'music', isEnabled: i.isAuthorized && !i.hasPlus, offerElement: { element: n, intersectionPropertyId: rn } }),
                        _ = (0, j.L)(() =>
                            i.isAuthorized
                                ? (0, u.jsx)(q.b, {
                                      ref: a,
                                      'data-intersection-property-id': rn,
                                      mainText: l,
                                      ariaLabel: c,
                                      additionText: d,
                                      isShimmerActive: s,
                                      isShimmerVisible: o,
                                      onClick: r,
                                      className: ri().button,
                                      mainTextClassName: ri().buttonMainText,
                                      additionTextClassName: ri().buttonAdditionText,
                                      'data-test-id': C.Xk.vibe.VIBE_FREEMIUM_BUTTON,
                                  })
                                : (0, u.jsx)($.H, {
                                      size: 'l',
                                      variant: 'default',
                                      buttonText: (0, u.jsx)(S.HL, {
                                          variant: 'span',
                                          size: 'l',
                                          children: (0, u.jsx)(O.A, { id: 'authorization.enter-and-listen-button' }),
                                      }),
                                      className: ri().button,
                                  }),
                        );
                    return (0, u.jsxs)('div', {
                        className: (0, m.$)(ri().root, t),
                        'data-test-id': C.Xk.vibe.VIBE_FREEMIUM_BLOCK,
                        children: [
                            _,
                            (0, u.jsx)(S.HL, {
                                variant: 'span',
                                size: 'l',
                                className: ri().description,
                                'data-test-id': C.Xk.vibe.VIBE_FREEMIUM_BLOCK_DESCRIPTION,
                                children: (0, u.jsx)(O.A, { id: 'buy-subscription.new-vibe-description', values: { nbsp: ' ' } }),
                            }),
                        ],
                    });
                }),
                rr = (0, _.PA)(() => {
                    var e, t, i, n, a, r, s, o, l, c, d, _, b, g, f, y, E;
                    let { formatMessage: k } = (0, v.A)(),
                        N = (() => {
                            let {
                                    words: { bigCardPanel: e },
                                } = (0, Y.g)(),
                                t = (0, p.useRef)(null),
                                i = (0, p.useRef)(!1),
                                n = (0, p.useRef)(null),
                                { isOpened: a } = e,
                                r = (0, T.c)((t) => {
                                    t || ((i.current = !0), e.close());
                                }),
                                { context: s, refs: o } = (0, nB.useFloating)({ open: a, onOpenChange: r }),
                                l = (0, nB.useDismiss)(s, { escapeKey: !1, outsidePressEvent: 'click' }),
                                { getFloatingProps: c } = (0, nB.useInteractions)([l]),
                                d = (0, T.c)((e) => {
                                    n.current = e.target;
                                }),
                                u = (0, T.c)((t) => {
                                    var i;
                                    let a = n.current;
                                    ((n.current = null),
                                        e.isOpened &&
                                            !t.defaultPrevented &&
                                            0 !== t.detail &&
                                            t.target === a &&
                                            t.target instanceof HTMLElement &&
                                            t.currentTarget.contains(t.target) &&
                                            t.target.hasAttribute('data-words-panel-dismiss') &&
                                            (null == (i = window.getSelection()) ? void 0 : i.isCollapsed) !== !1 &&
                                            e.close());
                                }),
                                m = (0, T.c)((t) => {
                                    t.code === nw.v.ESCAPE &&
                                        !t.defaultPrevented &&
                                        e.isOpened &&
                                        t.currentTarget.contains(document.activeElement) &&
                                        (t.preventDefault(), t.stopPropagation(), e.close());
                                }),
                                _ = (0, T.c)((i) => {
                                    e.isOpened || (t.current = i.target);
                                }),
                                b = (0, T.c)(() => {
                                    var e;
                                    if (i.current) return;
                                    let n = t.current;
                                    (null == n ||
                                        !n.isConnected ||
                                        n.closest('[inert], [aria-hidden="true"]') ||
                                        (n.focus({ preventScroll: !0 }), document.activeElement !== n)) &&
                                        (null == (e = o.floating.current) || e.focus({ preventScroll: !0 }));
                                });
                            return (
                                (0, p.useEffect)(() => {
                                    a && (i.current = !1);
                                }, [a]),
                                {
                                    regionRef: o.setFloating,
                                    regionProps: c({ onKeyDown: m, onPointerDownCapture: d, onClick: u }),
                                    handleFocusCapture: _,
                                    restoreFocus: b,
                                }
                            );
                        })(),
                        {
                            sonataState: P,
                            experiments: I,
                            words: S,
                            lumen: B,
                            settings: { isMobile: w },
                            user: O,
                            paywall: { modal: R },
                            vibe: L,
                        } = (0, Y.g)(),
                        // for PulseSync: BEGIN read wave animation ordering and artist-cover visibility preferences
                        swapVibeAnimationAndWheel = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.swapVibeAnimationAndWheel', false),
                        hideArtistCoverOnNewWave = usePulseSyncWaveSetting('modSettings.vibeAnimationEnhancement.hideArtistCoverOnNewWave', false),
                        // for PulseSync: END read wave animation ordering and artist-cover visibility preferences
                        { screen: V } = (0, M.j)(),
                        W = null == V ? void 0 : V.pageIdForFrom;
                    (0, to.u)();
                    let { resetContext: U } = (0, K.B)({ seeds: [eb.M1], pageIdForFrom: W, blockIdForFrom: ''.concat(x.EntityTypes.MyWave, '-').concat(eW.U.RADIO) }),
                        { isEnabled: G } = (0, tA.e)(),
                        q = I.checkExperiment(X.z.WebNextWaveLikesAndShares, 'on') ? nu : nE,
                        $ = L.isShuffleVibe && P.isVibeContext,
                        Z = (0, tl.OH)($ || null == (e = P.entityMeta) ? void 0 : e.averageColor),
                        {
                            context: J,
                            isContextResetAvailable: Q,
                            shouldShowMyVibeTitle: ee,
                            shouldHideResetButton: et,
                            player: ei,
                            isTrackColors: en,
                            fallbackAppearance: ea,
                        } = ((e) => {
                            let {
                                    experiments: t,
                                    sonataState: i,
                                    user: n,
                                    vibe: a,
                                    settings: { isMobile: r },
                                } = (0, Y.g)(),
                                { formatMessage: s } = (0, v.A)(),
                                { isMyVibeContext: o, isInitialState: l } = (() => {
                                    var e, t;
                                    let i = (0, tf.e)(),
                                        { sonataState: n } = (0, Y.g)(),
                                        a = (0, p.useCallback)(
                                            (e) => {
                                                var t;
                                                return null != (t = null == i ? void 0 : i.state.currentContext.onChange(e)) ? t : () => void 0;
                                            },
                                            [i],
                                        ),
                                        r = (0, p.useSyncExternalStore)(
                                            a,
                                            () => (null == i ? void 0 : i.state.currentContext.value),
                                            () => void 0,
                                        ),
                                        s =
                                            (null == r ? void 0 : r.data.type) === iH.K.Vibe
                                                ? null == (t = r.data.meta.session) || null == (e = t.wave)
                                                    ? void 0
                                                    : e.seeds
                                                : void 0,
                                        o = (null == s ? void 0 : s.length) === 1 ? s[0] : void 0,
                                        l = o === eb.M1 || !!(null == o ? void 0 : o.includes(eb.yx)),
                                        c = null == i ? void 0 : i.state.queueState.currentEntity.value;
                                    return { isMyVibeContext: l, isInitialState: !r && !c && !n.entityMeta };
                                })(),
                                c = (() => {
                                    var e, t, i, n, a, r;
                                    let { sonataState: s } = (0, Y.g)(),
                                        o = (0, tf.e)(),
                                        { formatMessage: l } = (0, v.A)(),
                                        c = null == o ? void 0 : o.state.currentContext.value,
                                        d = null == o ? void 0 : o.state.queueState.currentEntity.value,
                                        u = null == d ? void 0 : d.sourceContext;
                                    if (!(null == c ? void 0 : c.data.type)) return;
                                    let m = (function (e, t) {
                                        switch (t) {
                                            case iz.h.SEARCH:
                                                return e({ id: 'entity-names.search' });
                                            case iz.h.MUSIC_HISTORY:
                                            case iz.h.MUSIC_HISTORY_SEARCH:
                                                return e({ id: 'entity-names.music-history' });
                                            case iz.h.DOWNLOADED_TRACKS:
                                            case iz.h.USER_TRACKS:
                                                return e({ id: 'entity-names.collection' });
                                            case iz.h.ARTIST_FAMILIAR_FROM_WAVE:
                                                return e({ id: 'page.familiar-vibe' });
                                            case iz.h.ARTIST_MY_COLLECTION:
                                                return e({ id: 'page.familiar-collection' });
                                            default:
                                                return;
                                        }
                                    })(l, null == u ? void 0 : u.data.sourceContextType);
                                    if (m) return m;
                                    switch (c.data.type) {
                                        case iH.K.Album:
                                            if (null == (e = s.entityMeta) ? void 0 : e.isPodcast) return l({ id: 'entity-names.podcast' });
                                            if (null == (t = s.entityMeta) ? void 0 : t.isAudiobook) return l({ id: 'entity-names.book' });
                                            if (null == (i = s.entityMeta) ? void 0 : i.isFairyTale) return l({ id: 'entity-names.fairytale' });
                                            return c.data.meta.title;
                                        case iH.K.Playlist:
                                            return c.data.meta.title;
                                        case iH.K.Vibe: {
                                            let e = null == (n = c.data.meta.session) ? void 0 : n.wave;
                                            if (!e) return;
                                            let t = (0, a6.l)(e);
                                            if (1 === t.seeds.length && t.seeds[0] === eb.M1) return l({ id: 'entity-names.my-vibe' });
                                            return l({ id: 'vibe-actions.vibe-context' }, { type: t.type, name: t.title });
                                        }
                                        case iH.K.Artist:
                                            return l({ id: 'entity-names.artist-popular-tracks' });
                                        case iH.K.Various:
                                            return null == (r = s.entityMeta) || null == (a = r.mainAlbum) ? void 0 : a.title;
                                        case iH.K.Generative:
                                            return l({ id: 'entity-names.generative' });
                                        default:
                                            return;
                                    }
                                })(),
                                { isPlaying: d, isVibeContext: u, entityMeta: m } = i,
                                _ = !!(a.isShuffleVibe && u),
                                b = !o,
                                h = s({ id: 'entity-names.my-vibe' }),
                                g = !d && (o || l),
                                x = {
                                    context: o ? h : c,
                                    isContextResetAvailable: b,
                                    shouldShowMyVibeTitle: g,
                                    shouldHideResetButton: g,
                                    player: {
                                        playButtonVariant: r && !m ? 'standalone' : 'inline',
                                        shouldShowTrackInfo: !r || !!m,
                                        shouldShowArtists: g,
                                        shouldShowArtistsWithTrackTitle: !0,
                                        shouldKeepMobileSpacingOnPause: !0,
                                    },
                                    isTrackColors: n.isAuthorized,
                                    fallbackAppearance: { image: n.isAuthorized && _ ? 'reshuffle' : 'default', color: n.isAuthorized && !_ ? e : void 0 },
                                };
                            return t.checkExperiment(X.z.WebNextWavePauseState, 'on')
                                ? x
                                : {
                                      context: c && _ ? h : c,
                                      isContextResetAvailable: b,
                                      shouldShowMyVibeTitle: !d && (u || !m),
                                      shouldHideResetButton: !d && !b,
                                      player: {
                                          playButtonVariant: r && !d ? 'cover' : 'inline',
                                          shouldShowTrackInfo: !0,
                                          shouldShowArtists: !d && u,
                                          shouldShowArtistsWithTrackTitle: !1,
                                          shouldKeepMobileSpacingOnPause: !1,
                                      },
                                      isTrackColors: d || _,
                                      fallbackAppearance: { image: _ ? 'reshuffle' : 'default', blendMode: d && !_ ? 'luminosity' : void 0 },
                                  };
                        })(Z.primary),
                        er = null == (t = P.entityMeta) ? void 0 : t.mainArtist,
                        es = null == (i = P.entityMeta) ? void 0 : i.mainAlbum,
                        eo = null == (n = P.entityMeta) ? void 0 : n.artists,
                        el = !!(null == (a = P.entityMeta) ? void 0 : a.isNonUserGenerated),
                        ec = !!(null == (r = P.entityMeta) ? void 0 : r.isNonMusic),
                        ed = P.isGenerativeContext,
                        eu = null == (o = P.entityMeta) || null == (s = o.cutoutCover) ? void 0 : s.uri,
                        em = ((e) => {
                            let { artistCutoutCoverUri: t, hasMainArtist: i, releaseCutoutCoverUri: n } = e;
                            return i && (null != n ? n : t) ? (void 0 === n ? 'cutout_artist' : 'cutout_release') : 'text';
                        })({ artistCutoutCoverUri: null == er || null == (l = er.cutoutCover) ? void 0 : l.uri, hasMainArtist: !!er, releaseCutoutCoverUri: eu }),
                        // for PulseSync: BEGIN hide the wave artist cover when requested
                        e_ = !hideArtistCoverOnNewWave && !!(null != eu ? eu : null == er || null == (c = er.cutoutCover) ? void 0 : c.uri) && !ee,
                        // for PulseSync: END hide the wave artist cover when requested
                        ep = e_ && er,
                        ev = (0, a1.A)(null != eo ? eo : []) > 1,
                        eh = el && !ev,
                        eg = (0, p.useRef)(null),
                        {
                            isArtistsMenuOpen: ex,
                            artistsMenuPosition: ef,
                            handleArtistsMenuClick: eA,
                            handleArtistsMenuOpenChange: eC,
                        } = ((e) => {
                            let { ref: t } = e,
                                [i, n] = (0, p.useState)(!1),
                                [a, r] = (0, p.useState)(null);
                            return {
                                isArtistsMenuOpen: i,
                                artistsMenuPosition: a,
                                handleArtistsMenuClick: (0, T.c)((e) => {
                                    if (e.detail > 0) {
                                        let { clientX: t, clientY: i } = e;
                                        r({ getBoundingClientRect: () => new DOMRect(t, i, 0, 0) });
                                    } else r(t.current);
                                    n(!0);
                                }),
                                handleArtistsMenuOpenChange: (0, T.c)((e) => {
                                    (n(e), e || r(null));
                                }),
                            };
                        })({ ref: eg });
                    ((e) => {
                        let { albumId: t, displayType: i, trackId: n } = e,
                            a = (0, H.N)(),
                            r = a.get(z.Zf),
                            s = a.get(z.UB),
                            o = (0, p.useRef)(void 0);
                        (0, p.useEffect)(() => {
                            if (!n) {
                                o.current = void 0;
                                return;
                            }
                            let e = ''.concat(n, ':').concat(i);
                            s &&
                                o.current !== e &&
                                ((o.current = e),
                                s
                                    .send(
                                        { name: 'TECH_EVENT_CUTOUT_PHOTO_SHOWN', data: { ...(void 0 === t ? {} : { albumId: String(t) }), displayType: i, trackId: n } },
                                        { topLevelParameter: 'tech-metrics' },
                                    )
                                    .catch((e) => {
                                        r.error(e instanceof Error ? e : String(e));
                                    }));
                        }, [t, i, r, n, s]);
                    })({ albumId: null == (d = P.entityMeta) ? void 0 : d.albumId, displayType: em, trackId: null == (_ = P.entityMeta) ? void 0 : _.id });
                    let ey = !O.hasPlus || !O.isAuthorized,
                        eT = (0, j.L)(() => (ee ? iR : e_ ? iO : iM)),
                        eE = (0, j.L)(() => (ey ? { ...eT, maxFontSize: Math.min(eT.maxFontSize, 72), fallbackMaxLines: 2 } : eT)),
                        ej = O.hasPlus && (I.checkExperiment(X.z.WebNextWaveScreenWordsInWave, 'on') || I.checkExperiment(X.z.WebNextWaveScreenWordsInWave, 'on_with_onyx')),
                        ek = S.isBigCardPanelEnabled && B.isNeededToLoad,
                        eN = S.bigCardPanel.isOpened,
                        eP = eN && w,
                        { solidColor: eI } = (0, nH.x)(),
                        eS = { '--track-color': Z.primary, '--lumen-color': null != eI ? eI : 'transparent' };
                    ((0, p.useEffect)(() => {
                        ek && B.getData();
                    }, [B, ek]),
                        (0, p.useEffect)(() => {
                            ev || eC(!1);
                        }, [eC, ev]));
                    let eB = (0, j.L)(() =>
                            I.checkExperiment(X.z.WebNextShaderFallbackEnabled, 'on')
                                ? (0, u.jsx)(D, { className: a7().vibeAnimation, appearance: ea })
                                : (0, u.jsx)(F, { className: a7().vibeAnimation, averageColor: Z.primary, isTrackColors: en, fallbackAppearance: ea }),
                        ),
                        ew = (0, T.c)(() => {
                            (O.hasPlus || h.$3, U());
                        }),
                        eO = (0, j.L)(() => {
                            let e = P.entityMeta,
                                t = (0, u.jsx)('div', {
                                    className: (0, m.$)(a7().textContainer, { [a7().textContainer_withCover]: e_ && e, [a7().textContainer_playing]: !ee }),
                                    children: (0, u.jsx)(nb, {
                                        textOptions: eE,
                                        children: (0, u.jsx)(re, {
                                            shouldShowMyVibeTitle: ee,
                                            isNonMusic: ec,
                                            isGenerative: ed,
                                            withLink: eh,
                                            hasMultipleArtists: ev,
                                            mainAlbum: es,
                                            entityTitle: null == e ? void 0 : e.title,
                                            artists: eo,
                                            artistsRef: eg,
                                            isArtistsMenuOpen: ex,
                                            onArtistsMenuClick: eA,
                                        }),
                                    }),
                                });
                            return e
                                ? (0, u.jsx)(A.F, {
                                      blockId: x.EntityTypes.MyWave,
                                      blockType: x.EntityTypes.MyWave,
                                      blockPosX: 1,
                                      blockPosY: 1,
                                      objectsCount: 1,
                                      children: (0, u.jsxs)(eQ.B, {
                                          objectType: x.DomainObjectType.Artist,
                                          objectId: e.id,
                                          objectPosX: 1,
                                          objectPosY: 1,
                                          children: [
                                              t,
                                              ep &&
                                                  (0, u.jsx)('div', {
                                                      className: a7().artistCover,
                                                      children: (0, u.jsx)(iD, { artist: er, withLink: eh, onClick: eA, featCoverUri: eu }),
                                                  }),
                                              eo && ev && (0, u.jsx)(a9, { artists: eo, open: ex, onOpenChange: eC, positionElement: ef }),
                                          ],
                                      }),
                                  })
                                : t;
                        });
                    return (0, u.jsxs)(eR.r, {
                        page: eL.l.HOME_SCREEN,
                        places: [eV.R.MY_WAVE],
                        children: [
                            G && (0, u.jsx)(nS, {}),
                            (0, u.jsxs)('div', {
                                className: (0, m.$)(a7().root, a7().bigCardPanel, {
                                    [a7().root_reshuffle]: $,
                                    [a7().root_withoutPlus]: !O.hasPlus,
                                    [a7().bigCardPanel_opened]: eN,
                                }),
                                onFocusCapture: N.handleFocusCapture,
                                // for PulseSync: BEGIN reverse the wave animation and wheel order when requested
                                style: { flexDirection: swapVibeAnimationAndWheel ? 'row-reverse' : 'row' },
                                // for PulseSync: END reverse the wave animation and wheel order when requested
                                children: [
                                    (0, u.jsx)(nj, { inert: eP, className: (0, m.$)(a7().wheel, { [a7().wheel_hidden]: eP }) }),
                                    (0, u.jsxs)('div', {
                                        ...N.regionProps,
                                        ref: N.regionRef,
                                        className: (0, m.$)(a7().meta, { [a7().meta_noPlus]: !O.hasPlus }),
                                        tabIndex: -1,
                                        role: 'region',
                                        'aria-label': k({ id: 'entity-names.my-vibe' }),
                                        'data-test-id': C.Xk.vibe.VIBE_META,
                                        'data-words-panel-dismiss': !0,
                                        children: [
                                            (0, u.jsx)('div', {
                                                className: (0, m.$)(a7().bigCardPanelBackground, { [a7().bigCardPanelBackground_visible]: eN }),
                                                style: eS,
                                                'aria-hidden': !0,
                                            }),
                                            (0, u.jsx)(A.F, {
                                                blockId: x.EntityTypes.Toolbar,
                                                blockType: x.EntityTypes.Toolbar,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: 1,
                                                children: (0, u.jsx)(eQ.B, {
                                                    objectType: x.DomainObjectType.Wave,
                                                    objectId: eb.M1,
                                                    objectPosX: 1,
                                                    objectPosY: 1,
                                                    children: (0, u.jsx)(q, {
                                                        className: (0, m.$)(a7().context, { [a7().context_hidden]: eN, [a7().context_mobile]: w }),
                                                        context: J,
                                                        isResetAvailable: Q,
                                                        isHidden: et || eN,
                                                        onClick: ew,
                                                    }),
                                                }),
                                            }),
                                            (0, u.jsxs)('div', {
                                                className: a7().entityMeta,
                                                'aria-hidden': eN,
                                                inert: eN,
                                                children: [
                                                    eB,
                                                    (0, u.jsx)(
                                                        'div',
                                                        {
                                                            className: (0, m.$)(a7().entityMetaBody, {
                                                                [a7().entityMetaBody_hidden]: eN,
                                                                [a7().entityMetaBody_mobile]: w,
                                                            }),
                                                            children: eO,
                                                        },
                                                        ''.concat(null != (y = null == (b = P.entityMeta) ? void 0 : b.idWithContext) ? y : 'default', '-').concat(ee),
                                                    ),
                                                ],
                                            }),
                                            (0, u.jsxs)('div', {
                                                className: (0, m.$)(a7().playerBlock, {
                                                    [a7().playerBlock_withFreemium]: !O.hasPlus,
                                                    [a7().playerBlock_shifted]: eN && !w,
                                                }),
                                                inert: eP,
                                                'data-words-panel-dismiss': !0,
                                                children: [
                                                    (0, u.jsx)(A.F, {
                                                        blockId: x.EntityTypes.MyWave,
                                                        blockType: x.EntityTypes.MyWave,
                                                        blockPosX: 1,
                                                        blockPosY: 1,
                                                        objectsCount: 1,
                                                        children: (0, u.jsx)(eQ.B, {
                                                            objectType: x.DomainObjectType.Track,
                                                            objectId: null != (E = null == (g = P.entityMeta) ? void 0 : g.id) ? E : '',
                                                            objectPosX: 1,
                                                            objectPosY: 1,
                                                            children: (0, u.jsx)(iw, {
                                                                presentation: ei,
                                                                className: (0, m.$)(a7().player, { [a7().player_hidden]: eP }),
                                                                albumCoverClassName: (0, m.$)(a7().albumCover, { [a7().albumCover_hidden]: eN }),
                                                            }),
                                                        }),
                                                    }),
                                                    ej &&
                                                        (0, u.jsx)('div', {
                                                            className: (0, m.$)(a7().words, { [a7().words_hidden]: eN, [a7().words_mobile]: w }),
                                                            'aria-hidden': eN,
                                                            inert: eN,
                                                            children: (0, u.jsx)(ak, { trackId: null == (f = P.entityMeta) ? void 0 : f.id }),
                                                        }),
                                                    !O.hasPlus && (0, u.jsx)(ra, { className: a7().freemiumBlock }),
                                                ],
                                            }),
                                            (0, u.jsx)(a0, { onRestoreFocus: N.restoreFocus }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    });
                }),
                // for PulseSync: BEGIN measure the wave quality label
                pulseSyncObserveWaveQualityLabel = (label) => {
                    const viewport = label.parentElement;
                    const observer = new ResizeObserver(([{ contentRect }]) => {
                        if (contentRect.width > 0) viewport.style.width = `${contentRect.width}px`;
                    });
                    observer.observe(label);
                    return () => observer.disconnect();
                },
                // for PulseSync: END measure the wave quality label
                // for PulseSync: BEGIN slide wave badges in and out
                PulseSyncWaveSlidingBadge = ({ visible, children }) =>
                    (0, u.jsx)('div', {
                        className: 'PulseSync_waveSlidingBadge',
                        'data-visible': visible,
                        inert: !visible,
                        children: (0, u.jsx)('div', { className: 'PulseSync_waveSlidingBadgeMotion', children }),
                    }),
                // for PulseSync: END slide wave badges in and out
                // for PulseSync: BEGIN select the WASAPI output device from the wave badge
                PulseSyncWaveWasapiDeviceBadge = ({ deviceName }) => {
                    const { notify } = (0, nX.l)();
                    const [lastDeviceName, setLastDeviceName] = (0, p.useState)(deviceName);
                    const [menuOpen, setMenuOpen] = (0, p.useState)(false);
                    const [menuData, setMenuData] = (0, p.useState)(null);
                    const [selecting, setSelecting] = (0, p.useState)(false);
                    const visible = Boolean(deviceName);
                    const open = visible && menuOpen;
                    const label = deviceName || lastDeviceName;
                    (0, p.useLayoutEffect)(() => {
                        if (deviceName) setLastDeviceName(deviceName);
                        else setMenuOpen(false);
                    }, [deviceName]);
                    (0, p.useEffect)(() => {
                        if (!open) return;
                        let current = true;
                        const output = window.nativeAudioOutput;
                        Promise.all([output.listWasapiExclusiveDevices({ includeFormats: false }), output.getSelectedWasapiExclusiveDeviceId()])
                            .then(([devices, selectedDeviceId]) => {
                                if (current) {
                                    setMenuData({
                                        devices: devices.filter((device) => device.state === 'active'),
                                        selectedDeviceId: selectedDeviceId ?? null,
                                    });
                                }
                            })
                            .catch(() => {
                                if (current) setMenuData({ error: true });
                            });
                        return () => {
                            current = false;
                        };
                    }, [open]);
                    const onOpenChange = (nextOpen) => {
                        if (nextOpen) setMenuData(null);
                        setMenuOpen(nextOpen);
                    };
                    const selectDevice = async (id) => {
                        if (selecting || id === menuData.selectedDeviceId) return;
                        setSelecting(true);
                        try {
                            await window.nativeAudioOutput.selectWasapiExclusiveDevice(id);
                        } catch {
                            notify((0, u.jsx)(nG.h, { error: 'Не удалось выбрать устройство вывода WASAPI Exclusive' }), { containerId: nY.u.ERROR });
                        } finally {
                            setSelecting(false);
                        }
                    };
                    return (0, u.jsx)(PulseSyncWaveSlidingBadge, {
                        visible,
                        children:
                            label &&
                            (0, u.jsx)(tR.W1, {
                                className: `${eJ().beta} PulseSync_waveWasapiButton PulseSync_waveWasapiDeviceButton`,
                                placement: 'top-start',
                                offsetOptions: ({ elements, placement }) => {
                                    const labelElement = elements.reference.querySelector('.PulseSync_waveWasapiDeviceLabel');
                                    if (!labelElement || !/^(top|bottom)-start$/.test(placement)) return 10;
                                    return {
                                        mainAxis: 10,
                                        crossAxis: labelElement.getBoundingClientRect().left - elements.reference.getBoundingClientRect().left,
                                    };
                                },
                                shiftPadding: 8,
                                radius: 'xl',
                                size: 'default',
                                withHover: false,
                                open,
                                onOpenChange,
                                disabled: selecting,
                                ariaLabel: `Устройство вывода WASAPI Exclusive: ${label}`,
                                title: label,
                                label: (0, u.jsx)(S.HL, {
                                    className: 'PulseSync_waveWasapiDeviceLabel',
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: label,
                                }),
                                children:
                                    !menuData || menuData.error
                                        ? (0, u.jsx)(tR.Dr, {
                                              disabled: true,
                                              label: menuData ? 'Не удалось загрузить устройства' : 'Загружаем устройства…',
                                          })
                                        : [{ id: null, name: 'По умолчанию' }, ...menuData.devices].map(({ id, name }) =>
                                              (0, u.jsx)(
                                                  tR.Dr,
                                                  {
                                                      role: 'menuitemradio',
                                                      'aria-checked': id === menuData.selectedDeviceId,
                                                      label: name,
                                                      icon: id === menuData.selectedDeviceId ? (0, u.jsx)(Z.I, { variant: 'check', size: 'xxs' }) : null,
                                                      onClick: () => void selectDevice(id),
                                                  },
                                                  id ?? 'default',
                                              ),
                                          ),
                            }),
                    });
                },
                // for PulseSync: END select the WASAPI output device from the wave badge
                rs = (0, _.PA)((e) => {
                    var t, i;
                    let { withVideoModal: n } = e,
                        {
                            main: a,
                            user: r,
                            words: s,
                            experiments: o,
                            releaseNotes: l,
                            // for PulseSync: BEGIN access track quality in the wave header
                            quality: pulseSyncQuality,
                            // for PulseSync: END access track quality in the wave header
                            fullscreenVideoPlayer: c,
                            sonataState: { entityMeta: d },
                            settings: { isMobile: _ },
                        } = (0, Y.g)(),
                        { formatMessage: b } = (0, v.A)(),
                        O = (0, ez.B)(),
                        { contentScrollRef: M, setContentScrollRef: R } = (0, ep.g)(),
                        [L, V] = (0, E.d)(),
                        W = (0, eO.d)(),
                        D = (0, ew.C)(),
                        { theme: F } = (0, eY.W)(),
                        // for PulseSync: BEGIN enable the new wave page variant without server experiment gating
                        U = true,
                        // for PulseSync: END enable the new wave page variant without server experiment gating
                        z = (0, eH.Z)(null != (i = null == (t = a.specialHeader) ? void 0 : t.url) ? i : '');
                    // for PulseSync: BEGIN wave badges for remote playback, WASAPI output and track quality
                    // for PulseSync: BEGIN use the existing remote-device bubble for listening rooms
                    const pulseSyncRoomLabel = pulseSyncControlStatus.L();
                    // for PulseSync: END use the existing remote-device bubble for listening rooms
                    let pulseSyncQualityPlayer = (0, tf.e)(),
                        pulseSyncShowAudioQualityOnNewWaveSettingKey = 'modSettings.vibeAnimationEnhancement.showAudioQualityOnNewWave',
                        [isRemoteDeviceConnected, setIsRemoteDeviceConnected] = (0, p.useState)(window.isRemoteDeviceConnected ?? !1),
                        [remoteDevice, setRemoteDevice] = (0, p.useState)(window.remoteDevice ?? null),
                        [pulseSyncTrackQualityBadge, setPulseSyncTrackQualityBadge] = (0, p.useState)({ label: '', visible: false }),
                        [pulseSyncWasapiBadge, setPulseSyncWasapiBadge] = (0, p.useState)({ active: false, deviceName: null, issue: null }),
                        [pulseSyncShowAudioQualityOnNewWave, setPulseSyncShowAudioQualityOnNewWave] = (0, p.useState)(
                            () => window.nativeSettings?.get?.(pulseSyncShowAudioQualityOnNewWaveSettingKey) !== !1,
                        );
                    (0, p.useEffect)(() => {
                        const updateLabel = (0, t6.A)((label) => {
                            setPulseSyncTrackQualityBadge((previous) => (label ? { label, visible: true } : { label: previous.label, visible: false }));
                        }, 500);
                        let latestLabel;
                        // for PulseSync: BEGIN preserve bitrate through partial updates for the same track and format
                        let lastBitrate;
                        const unsubscribe = window.PulseSyncTrackQuality?.subscribeToCurrentTrack(pulseSyncQualityPlayer, (info, trackId) => {
                            const { quality, codec, bitsPerSample, sampleRate, bitrateKbits } = info ?? {};
                            if (lastBitrate && (lastBitrate.trackId !== trackId || (info && (lastBitrate.quality !== quality || lastBitrate.codec !== codec)))) {
                                lastBitrate = void 0;
                            }
                            if (trackId != null && bitrateKbits != null) lastBitrate = { trackId, quality, codec, value: bitrateKbits };
                            const format = [quality, codec].filter(Boolean).join(': ');
                            const resolution = bitsPerSample && sampleRate ? `${bitsPerSample}/${Math.round(sampleRate / 100) / 10}` : null;
                            const displayedBitrate = info ? (bitrateKbits ?? lastBitrate?.value) : null;
                            const bitrate = displayedBitrate != null ? `${displayedBitrate} kbits/s` : null;
                            const label = [format, resolution, bitrate].filter(Boolean).join(' ');
                            if (label === latestLabel) return;
                            latestLabel = label;
                            updateLabel(label);
                        });
                        // for PulseSync: END preserve bitrate through partial updates for the same track and format
                        return () => {
                            unsubscribe?.();
                            updateLabel.cancel();
                        };
                    }, [pulseSyncQualityPlayer]);
                    (0, p.useEffect)(() => {
                        let current = true;
                        let stateEventReceived = false;
                        let inactiveTimer = null;
                        let lastActiveBadge = null;
                        const clearInactiveTimer = () => {
                            if (inactiveTimer !== null) clearTimeout(inactiveTimer);
                            inactiveTimer = null;
                        };
                        const updatePulseSyncWasapiExclusiveOutputState = (state) => {
                            if (!current) return;
                            const enabled = state?.enabled === true;
                            const session = state?.session;
                            const issue = enabled ? state.outputIssue || (state.lastError ? 'playback-error' : null) : null;
                            const active = enabled && !issue && (state.active === true || session?.state === 'running');
                            if (active) {
                                clearInactiveTimer();
                                lastActiveBadge = {
                                    active: true,
                                    deviceName: session?.rendererState?.deviceName ?? session?.lastRendererServiceState?.deviceName ?? lastActiveBadge?.deviceName,
                                    issue: null,
                                };
                                setPulseSyncWasapiBadge(lastActiveBadge);
                            } else if (enabled && !issue && lastActiveBadge) {
                                if (inactiveTimer === null) {
                                    inactiveTimer = setTimeout(() => {
                                        inactiveTimer = null;
                                        lastActiveBadge = null;
                                        if (current) setPulseSyncWasapiBadge({ active: false, deviceName: null, issue: null });
                                    }, 3000);
                                }
                            } else {
                                clearInactiveTimer();
                                lastActiveBadge = null;
                                setPulseSyncWasapiBadge({ active: false, deviceName: null, issue });
                            }
                        };
                        window?.nativeAudioOutput
                            ?.getWasapiExclusiveStatus?.()
                            ?.then?.((status) => {
                                if (!stateEventReceived) updatePulseSyncWasapiExclusiveOutputState(status?.outputState ?? null);
                            })
                            ?.catch?.(() => {});
                        const unsubscribe = window.musicDesktop?.pulsesync.audio.onWasapiStateChanged?.((state) => {
                            stateEventReceived = true;
                            updatePulseSyncWasapiExclusiveOutputState(state);
                        });
                        return () => {
                            current = false;
                            clearInactiveTimer();
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, []);
                    (0, p.useEffect)(() => {
                        const updatePulseSyncShowAudioQualityOnNewWave = (key, value) => {
                            if (key === pulseSyncShowAudioQualityOnNewWaveSettingKey) {
                                setPulseSyncShowAudioQualityOnNewWave(value !== !1);
                            }
                        };
                        const unsubscribe = window.musicDesktop?.pulsesync.settings.onChange?.(updatePulseSyncShowAudioQualityOnNewWave);
                        return () => {
                            if (typeof unsubscribe === 'function') unsubscribe();
                        };
                    }, []);
                    (0, p.useEffect)(() => {
                        let e = (device_info) => {
                                (setIsRemoteDeviceConnected(!0), setRemoteDevice(device_info), (window.isRemoteDeviceConnected = !0), (window.remoteDevice = device_info));
                            },
                            t = () => {
                                (setIsRemoteDeviceConnected(!1), setRemoteDevice(null), (window.isRemoteDeviceConnected = !1), (window.remoteDevice = null));
                            };
                        return (
                            (window.onRemoteDeviceConnected || (window.onRemoteDeviceConnected = [])).push(e),
                            (window.onRemoteDeviceDisconnected || (window.onRemoteDeviceDisconnected = [])).push(t),
                            () => {
                                ((window.onRemoteDeviceConnected = window.onRemoteDeviceConnected.filter((t) => t !== e)),
                                    (window.onRemoteDeviceDisconnected = window.onRemoteDeviceDisconnected.filter((e) => e !== t)));
                            }
                        );
                    }, []);
                    const deviceTypeMap = {
                            UNSPECIFIED: 'Неизвестного устройства',
                            WEB: 'Сайта',
                            ANDROID: 'Android приложения',
                            IOS: 'IOS приложения',
                            SMART_SPEAKER: 'Умной колонки',
                            WEB_TV: 'ТВ',
                            ANDROID_TV: 'Android ТВ',
                            APPLE_TV: 'Apple ТВ',
                            ANDROID_WEAR: 'Android часов',
                            WEB_DESKTOP: 'ПК приложения',
                        },
                        pulseSyncWasapiIsActive = pulseSyncWasapiBadge.active,
                        pulseSyncWasapiDeviceName = pulseSyncWasapiBadge.deviceName,
                        pulseSyncWasapiLabel =
                            pulseSyncWasapiBadge.issue === 'unsupported-mp3'
                                ? 'WASAPI Exclusive: MP3 не поддерживается'
                                : pulseSyncWasapiBadge.issue
                                  ? 'WASAPI Exclusive: ошибка воспроизведения'
                                  : 'WASAPI Exclusive',
                        pulseSyncWasapiDescription = pulseSyncWasapiBadge.issue ? `${pulseSyncWasapiLabel}. Настройки звука` : 'WASAPI Exclusive активен. Настройки звука',
                        // for PulseSync: BEGIN refresh the existing bubble on listening role changes
                        pulseSyncYnisonBubble = (0, p.useMemo)(() => {
                            // for PulseSync: BEGIN show room text through the remote-device bubble
                            if (!isRemoteDeviceConnected && !pulseSyncRoomLabel) return null;
                            const remoteControlText = pulseSyncRoomLabel ?? `Управление с ${deviceTypeMap?.[remoteDevice?.info?.type] ?? ''}: ${remoteDevice?.info?.title ?? ''}`;
                            // for PulseSync: END show room text through the remote-device bubble
                            return (0, u.jsx)(k.$, {
                                color: 'secondary',
                                radius: 'xl',
                                'aria-label': remoteControlText,
                                // for PulseSync: BEGIN open listening room from the wave badge
                                onClick: pulseSyncRoomLabel ? (event) => window.dispatchEvent(new CustomEvent('pulsesync:listening-room', { detail: { anchor: event.currentTarget } })) : undefined,
                                // for PulseSync: END open listening room from the wave badge
                                className: eJ().beta,
                                style: {
                                    marginInlineEnd: 'var(--ym-spacer-size-xs)',
                                    color: 'white',
                                },
                                // for PulseSync: BEGIN highlight the clickable listening room badge
                                withHover: Boolean(pulseSyncRoomLabel),
                                // for PulseSync: END highlight the clickable listening room badge
                                children: (0, u.jsx)(S.HL, {
                                    variant: 'div',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: remoteControlText,
                                }),
                            });
                        }, [isRemoteDeviceConnected, remoteDevice?.info?.type, remoteDevice?.info?.title, deviceTypeMap, pulseSyncRoomLabel])
                        // for PulseSync: END refresh the existing bubble on listening role changes
                        ,
                        pulseSyncAudioQualityBubble = (0, p.useMemo)(() => {
                            const { label, visible } = pulseSyncTrackQualityBadge;
                            return (0, u.jsx)(PulseSyncWaveSlidingBadge, {
                                visible: visible && (pulseSyncShowAudioQualityOnNewWave || pulseSyncWasapiIsActive),
                                children:
                                    label &&
                                    (0, u.jsx)(k.$, {
                                        color: 'secondary',
                                        radius: 'xl',
                                        type: 'button',
                                        'aria-label': 'Качество трека: '.concat(label),
                                        'aria-haspopup': 'dialog',
                                        title: b({
                                            id: 'player-actions.audio-quality',
                                        }),
                                        onClick: pulseSyncQuality.modal.open,
                                        className: eJ().beta,
                                        style: {
                                            marginInlineEnd: 'var(--ym-spacer-size-xs)',
                                            color: 'white',
                                            cursor: 'pointer',
                                        },
                                        withHover: !1,
                                        // for PulseSync: BEGIN animate updates to the wave quality label
                                        children: (0, u.jsx)(S.HL, {
                                            variant: 'span',
                                            type: 'text',
                                            size: 's',
                                            weight: 'medium',
                                            className: 'PulseSync_waveQualityLabel',
                                            children: (0, u.jsx)('span', { ref: pulseSyncObserveWaveQualityLabel, children: label }),
                                        }),
                                        // for PulseSync: END animate updates to the wave quality label
                                    }),
                            });
                        }, [pulseSyncTrackQualityBadge, pulseSyncShowAudioQualityOnNewWave, pulseSyncWasapiIsActive, pulseSyncQuality.modal.open, b]),
                        pulseSyncWasapiStateBubble = (0, u.jsx)(PulseSyncWaveSlidingBadge, {
                            visible: pulseSyncWasapiIsActive || Boolean(pulseSyncWasapiBadge.issue),
                            children: (0, u.jsx)(k.$, {
                                color: 'secondary',
                                radius: 'xl',
                                'aria-label': pulseSyncWasapiDescription,
                                'aria-haspopup': 'dialog',
                                title: pulseSyncWasapiDescription,
                                onClick: pulseSyncQuality.modal.open,
                                className: `${eJ().beta} PulseSync_waveWasapiButton`,
                                withHover: !1,
                                children: (0, u.jsx)(S.HL, {
                                    variant: 'span',
                                    type: 'text',
                                    size: 's',
                                    weight: 'medium',
                                    children: pulseSyncWasapiLabel,
                                }),
                            }),
                        }),
                        pulseSyncWasapiDeviceBubble = (0, u.jsx)(PulseSyncWaveWasapiDeviceBadge, {
                            deviceName: pulseSyncWasapiIsActive ? pulseSyncWasapiDeviceName : null,
                        });
                    // for PulseSync: END wave badges for remote playback, WASAPI output and track quality
                    ((0, p.useEffect)(() => {
                        var e, t;
                        if (!n || !W) return;
                        let i = (0, eG.j)(),
                            // for PulseSync: BEGIN retain Wave media bindings for native controls
                            pulseSyncMigration_n_26 = null != (e = null == i ? void 0 : i.get(eX.K.IDS)) ? e : null
                            // for PulseSync: END retain Wave media bindings for native controls
                            ,
                            r = null != (t = null == i ? void 0 : i.get(eX.K.ACTIVE_INDEX)) ? t : null,
                            // for PulseSync: BEGIN retain Wave media bindings for native controls
                            { clipIds: s, activeClipIndex: o } = (0, eI.V)(pulseSyncMigration_n_26, r)
                            // for PulseSync: END retain Wave media bindings for native controls
                            ;
                        (D(s, o), c.setOpenedFromMain());
                    }, [n, W, c, D]),
                        (0, p.useEffect)(
                            () => () => {
                                (a.reset(), U || a.landing.reset());
                            },
                            [a, a.landing, U],
                        ),
                        (0, eU.J)(a.landing.isResolved),
                        (() => {
                            let { main: e } = (0, Y.g)(),
                                { entryPoint: t, isNewWaveTabEnabled: i } = e,
                                // for PulseSync: BEGIN retain Wave media bindings for native controls
                                a = t.isEnabled
                                // for PulseSync: END retain Wave media bindings for native controls
                                ,
                                n = t.isNeededToLoad;
                            // for PulseSync: BEGIN retain Wave media bindings for native controls
                            (0, p.useEffect)(() => {
                                i && a && n && t.getData();
                            }, [t, a, n, i]);
                            // for PulseSync: END retain Wave media bindings for native controls

                        })());
                    let H = o.checkExperiment(X.z.WebNextDisableVibe, 'on'),
                        K = (0, T.c)(() => {
                            l.isReady && l.modal.open();
                        }),
                        G = (0, p.useMemo)(() => (H ? { 'margin-block-start': '1vh' } : {}), [H]),
                        q = (0, p.useMemo)(() => {
                            if (o.checkExperiment(X.z.WebNextBetaLabel, 'off')) return null;
                            {
                                let e = o.checkExperiment(X.z.WebNextBetaLabel, 'version'),
                                    t = b({ id: 'desktop.app-version' }, { version: O }),
                                    i = e ? O : 'Beta';
                                return (0, u.jsxs)(I.m_, {
                                    placement: 'left',
                                    offsetOptions: 4,
                                    children: [
                                        (0, u.jsx)(k.$, {
                                            color: 'secondary',
                                            radius: 'xl',
                                            'aria-label': e ? t : 'Beta '.concat(t),
                                            className: (0, m.$)(eJ().beta, { [eJ().beta_withReleaseNotes]: l.isReady }),
                                            onClick: K,
                                            'data-test-id': C.Xk.main.RELEASE_NOTES_BUTTON,
                                            children: (0, u.jsx)(S.HL, { variant: 'div', type: 'text', size: 's', weight: 'medium', children: i }),
                                        }),
                                        (0, u.jsx)(I.ZI, { children: O }),
                                    ],
                                });
                            }
                        }, [o, b, K, l.isReady, O]),
                        $ = (0, m.$)(eJ().betaSlot, { [eJ().betaSlot_newVibe]: U }),
                        Z = (0, p.useMemo)(() => {
                            if (!a.specialHeader) return {};
                            let e = F === eK.S.Light ? a.specialHeader.lightTheme : a.specialHeader.darkTheme;
                            return { '--special-button-background': e.backgroundColor, '--special-button-color': e.textColor };
                        }, [a.specialHeader, F]),
                        J = (0, j.L)(() => {
                            let e = o.checkExperiment(X.z.WebNextRewind2024, 'on');
                            return a.specialHeader
                                ? (0, u.jsxs)('div', {
                                      className: eJ().specialHeaderContainer,
                                      children: [
                                          e &&
                                              (0, u.jsx)(N._V, {
                                                  src: 'avatars.mds.yandex.net/get-music-misc/70683/img.6b0436a44b3103177395f4e2/orig',
                                                  withAvatarReplace: !0,
                                                  className: eJ().specialHeaderImage,
                                                  fit: 'contain',
                                              }),
                                          (0, u.jsx)(k.$, {
                                              color: 'secondary',
                                              size: 'default',
                                              radius: 'xxxl',
                                              role: 'link',
                                              className: eJ().specialHeader,
                                              withHover: !1,
                                              style: Z,
                                              onClick: z,
                                              children: a.specialHeader.title,
                                          }),
                                      ],
                                  })
                                : null;
                        }),
                        Q = (0, j.L)(() =>
                            U
                                ? null
                                : o.checkExperiment(X.z.WebNextFooterDisclaimer, 'on')
                                  ? (0, u.jsx)(eq.w, { className: eJ().footer })
                                  : (0, u.jsx)(e$.A, { children: (0, u.jsx)(eq.w, { className: eJ().footer }) }),
                        ),
                        ee = (0, T.c)(() => {
                            if (!a.landing.isLoaded) return;
                            let e = r.isAuthorized ? y.p.MAIN : y.p.MAIN_NOLOGIN;
                            return a.landing.getSkeleton({ id: e, showWizard: r.settings.showWizard }, { preloadBlocksCount: 2 });
                        }),
                        et = (0, T.c)(() => {
                            if (a.landing.isLoaded) return a.landing.getSkeleton({ id: y.p.WEB_MAIN, showWizard: r.settings.showWizard }, { preloadBlocksCount: 2 });
                        });
                    if (((0, eS.y)(et), a.landing.isNeededToLoad && !U)) {
                        let e = r.isAuthorized ? y.p.MAIN : y.p.MAIN_NOLOGIN,
                            t = [a.landing.getSkeleton({ id: e, showWizard: r.settings.showWizard }, { preloadBlocksCount: 2 }), a.getSpecialHeader()];
                        (0, p.use)(Promise.allSettled(t));
                    }
                    n && !W && (0, g.notFound)();
                    let ei = (0, j.L)(() => {
                        if (U) {
                            var e;
                            return (0, u.jsx)(f.a, {
                                shouldTrackIncomingDeeplink: !n,
                                pageId: x.AppScreen.WaveLandingScreen,
                                pageIdForFrom: eF.b.WAVE_LANDING_SCREEN,
                                mainObjectId: null != (e = null == d ? void 0 : d.id) ? e : '',
                                mainObjectType: d ? x.DomainObjectType.Track : x.DomainObjectType.NonApplicable,
                                children: (0, u.jsxs)('div', {
                                    className: eJ().vibeWidgetContainer,
                                    'data-test-id': C.Xk.main.MAIN_PAGE,
                                    children: [
                                        (0, u.jsxs)('div', {
                                            className: (0, m.$)(eJ().actionsBar, { [eJ().actionsBar_desktop]: h.NN, [eJ().actionsBar_hidden]: s.bigCardPanel.isOpened }),
                                            'aria-hidden': s.bigCardPanel.isOpened,
                                            children: [
                                                _ && (0, u.jsx)(eM.F, { withMeta: !1, variant: 'mobile', className: eJ().userProfile }),
                                                a.withEntryPointButton && (0, u.jsx)(ts, {}),
                                            ],
                                        }),
                                        (0, u.jsx)(rr, {}),
                                        // for PulseSync: BEGIN render remote playback, WASAPI and track quality wave badges
                                        (0, u.jsxs)('div', {
                                            className: $,
                                            children: [pulseSyncYnisonBubble, pulseSyncWasapiStateBubble, pulseSyncWasapiDeviceBubble, pulseSyncAudioQualityBubble, q],
                                        }),
                                        // for PulseSync: END render remote playback, WASAPI and track quality wave badges
                                    ],
                                }),
                            });
                        }
                        return (0, u.jsx)(f.a, {
                            shouldTrackIncomingDeeplink: !n,
                            pageId: x.AppScreen.MainScreen,
                            pageIdForFrom: eF.b.HOME,
                            children: (0, u.jsx)(eB.h, {
                                scrollElement: M,
                                headerElement: L,
                                children: (0, u.jsxs)(P.N, {
                                    className: eJ().root,
                                    containerClassName: eJ().content,
                                    ref: R,
                                    'data-test-id': C.Xk.main.MAIN_PAGE,
                                    children: [
                                        J,
                                        // for PulseSync: BEGIN render WASAPI and track quality wave badges
                                        (0, u.jsxs)('div', {
                                            className: $,
                                            children: [pulseSyncWasapiStateBubble, pulseSyncWasapiDeviceBubble, pulseSyncAudioQualityBubble, q],
                                        }),
                                        // for PulseSync: END render WASAPI and track quality wave badges
                                        !H &&
                                            (0, u.jsx)(A.F, {
                                                blockIdForFrom: eD.h.RUP_MAIN_RADIO,
                                                blockId: eW.U.RUP,
                                                blockType: eW.U.RUP,
                                                blockPosX: 1,
                                                blockPosY: 1,
                                                objectsCount: 0,
                                                children: (0, u.jsx)(eN, { className: eJ().vibe }),
                                            }),
                                        (0, u.jsx)(B.E, {
                                            landing: a.landing,
                                            headerConcealerComponent: (0, u.jsx)('div', { ref: V }),
                                            errorComponent: (0, u.jsx)(w.SomethingWentWrong, { className: eJ().error, withBackwardControl: !1 }),
                                            containerClassName: eJ().landing,
                                            containerStyle: G,
                                            tabWithHeadingTitle: !0,
                                            tabWithCovers: !0,
                                            tabWithSubtitle: !0,
                                        }),
                                        Q,
                                    ],
                                }),
                            }),
                        });
                    });
                    return (0, u.jsxs)(eR.r, { page: eL.l.HOME_SCREEN, places: [eV.R.MY_WAVE], children: [ei, (0, u.jsx)(eP.p, { onFinishSuccess: ee })] });
                });
        },
        22983: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { y: () => n }),
                (function (e) {
                    ((e.DEFAULT = 'default'), (e.MIX = 'mix'), (e.Q2V = 'q2v'), (e.MULTIVIBE = 'multivibe'));
                })(n || (n = {})));
        },
        24190: (e) => {
            e.exports = { root: 'LoadingPhrase_root__0ML0A', 'gradient-sweep': 'LoadingPhrase_gradient-sweep__SncsP', text: 'LoadingPhrase_text__Ne1FD' };
        },
        24337: (e) => {
            e.exports = {
                root: 'VibeSettings_root__ufZlV',
                popover: 'VibeSettings_popover__VKqUc',
                overlay: 'VibeSettings_overlay__pusb4',
                toggleSettingsButton: 'VibeSettings_toggleSettingsButton__j6fIU',
                header: 'VibeSettings_header__OAWe2',
                actions: 'VibeSettings_actions__ckbMt',
                swipeableArea: 'VibeSettings_swipeableArea__Xx0nx',
                ripple: 'VibeSettings_ripple__kmFX6',
            };
        },
        25871: (e) => {
            e.exports = { root: 'WordsCardPopoverDisclaimer_root__yyXMs', description: 'WordsCardPopoverDisclaimer_description__0RhrR' };
        },
        30395: (e, t, i) => {
            'use strict';
            i.d(t, { W: () => d });
            var n = i(53548),
                a = i(3349),
                r = i(92009),
                s = i(90796),
                o = i(19025),
                l = i(58096),
                c = i(84429);
            let d = (0, r.n)({ event: 'AppSettings.Changed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(s.I),
                    { hash: t } = (0, o.g)(),
                    { screen: i } = (0, l.j)();
                return (0, c.c)((n) => {
                    e &&
                        i?.pageId &&
                        t &&
                        (0, a.JT)(e, {
                            hash: t,
                            pageId: i.pageId,
                            propertyKey: n.propertyKey,
                            propertyValueNew: n.propertyValueNew,
                            propertyValueOld: n.propertyValueOld,
                        });
                });
            });
        },
        33355: (e, t, i) => {
            'use strict';
            i.d(t, { e: () => s });
            var n = i(29993),
                a = i(72288),
                r = i(97956);
            let s = () => {
                let { experiments: e, user: t, wizard: i, sonataState: s } = (0, a.g)(),
                    o = i.isAvailable && e.checkExperiment(r.z.WebNextNewWaveWizard, 'on'),
                    l = o && t.hasPlus && t.settings.showWizard && !s.entityMeta,
                    c = (0, n.c)(() => !!l && (i.introModal.open(), !0)),
                    d = (0, n.c)(() => {
                        o && i.introModal.open();
                    });
                return { isEnabled: o, shouldOpenIntroFromPlay: l, openIntroModalFromPlay: c, openWizard: d };
            };
        },
        34375: (e) => {
            e.exports = {
                root: 'VibePage_root__dGvPX',
                root_reshuffle: 'VibePage_root_reshuffle__gz97v',
                root_withoutPlus: 'VibePage_root_withoutPlus__xZ8r4',
                artistCover: 'VibePage_artistCover__RQee1',
                textContainer_withCover: 'VibePage_textContainer_withCover__U2z1l',
                freemiumBlock: 'VibePage_freemiumBlock__uhLoT',
                bigCardPanel: 'VibePage_bigCardPanel__RwmQ5',
                meta: 'VibePage_meta__kWwRE',
                context: 'VibePage_context__CoYut',
                meta_noPlus: 'VibePage_meta_noPlus__YtQX1',
                bigCardPanelBackground: 'VibePage_bigCardPanelBackground__fr_gE',
                bigCardPanelBackground_visible: 'VibePage_bigCardPanelBackground_visible__QbEy5',
                entityMeta: 'VibePage_entityMeta__dhDch',
                entityMetaBody: 'VibePage_entityMetaBody__EITDL',
                'meta-fade-in': 'VibePage_meta-fade-in__H0xeT',
                entityMetaBody_mobile: 'VibePage_entityMetaBody_mobile__xT3M1',
                entityMetaBody_hidden: 'VibePage_entityMetaBody_hidden__4_ZfY',
                vibeAnimation: 'VibePage_vibeAnimation__qQ6ci',
                bigCardPanel_opened: 'VibePage_bigCardPanel_opened__zs_Tl',
                textContainer: 'VibePage_textContainer__odK0M',
                context_mobile: 'VibePage_context_mobile__w0tfB',
                context_hidden: 'VibePage_context_hidden__8NtHL',
                text: 'VibePage_text__sPFhf',
                important: 'VibePage_important__qFvbL',
                button: 'VibePage_button__ZWQxy',
                player_hidden: 'VibePage_player_hidden__pPWGJ',
                player: 'VibePage_player__i4MeM',
                playerBlock: 'VibePage_playerBlock__b6ZRu',
                playerBlock_withFreemium: 'VibePage_playerBlock_withFreemium__8Avmc',
                playerBlock_shifted: 'VibePage_playerBlock_shifted__afwnY',
                albumCover: 'VibePage_albumCover__dHtVi',
                albumCover_hidden: 'VibePage_albumCover_hidden__qcSqu',
                words: 'VibePage_words__39Mii',
                words_mobile: 'VibePage_words_mobile__fxtu0',
                words_hidden: 'VibePage_words_hidden__4_uEt',
                wheel: 'VibePage_wheel__E_p8_',
                wheel_hidden: 'VibePage_wheel_hidden__Yd8xW',
                textContainer_playing: 'VibePage_textContainer_playing__xJphv',
            };
        },
        35948: (e, t, i) => {
            'use strict';
            i.d(t, { x: () => n, y: () => a });
            let n = '(prefers-reduced-motion: reduce)',
                a = () => window.matchMedia(n).matches;
        },
        37880: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelContent_root__X1SOG',
                lumen: 'WordsBigCardPanelContent_lumen__BjuEA',
                lumen_mobile: 'WordsBigCardPanelContent_lumen_mobile__AUxXt',
                contentStack: 'WordsBigCardPanelContent_contentStack__ntqdP',
                contentStack_mobile: 'WordsBigCardPanelContent_contentStack_mobile__UYLbo',
                contentLayer: 'WordsBigCardPanelContent_contentLayer__cdB9J',
                contentLayer_visible: 'WordsBigCardPanelContent_contentLayer_visible__yppQy',
                content: 'WordsBigCardPanelContent_content__GIIoE',
                textContainer: 'WordsBigCardPanelContent_textContainer__R5onX',
                textContainer_hidden: 'WordsBigCardPanelContent_textContainer_hidden__Bz79u',
                contentMotion: 'WordsBigCardPanelContent_contentMotion__ltpFF',
                action: 'WordsBigCardPanelContent_action__qwVs5',
                feedbackButtons: 'WordsBigCardPanelContent_feedbackButtons__kzT5Y',
                feedback: 'WordsBigCardPanelContent_feedback__bAIGa',
                feedbackMessage: 'WordsBigCardPanelContent_feedbackMessage__s2APT',
                controlsMotion: 'WordsBigCardPanelContent_controlsMotion__t1B1D',
                closeIcon: 'WordsBigCardPanelContent_closeIcon__u7C2z',
                closeIcon_mobile: 'WordsBigCardPanelContent_closeIcon_mobile__DcdRR',
                closeButton: 'WordsBigCardPanelContent_closeButton__qgbyc',
                closeButton_mobile: 'WordsBigCardPanelContent_closeButton_mobile__kI2FS',
                sources: 'WordsBigCardPanelContent_sources__rrt5c',
                sources_hidden: 'WordsBigCardPanelContent_sources_hidden__cFbrG',
                contentArea: 'WordsBigCardPanelContent_contentArea__nzOu_',
                contentArea_mobile: 'WordsBigCardPanelContent_contentArea_mobile__hFChP',
                contentArea_feedback: 'WordsBigCardPanelContent_contentArea_feedback__QBVpK',
                cardContent: 'WordsBigCardPanelContent_cardContent__1R3U_',
                shimmer: 'WordsBigCardPanelContent_shimmer__jPakx',
                disclaimer: 'WordsBigCardPanelContent_disclaimer__bWpjy',
                disclaimer_mobile: 'WordsBigCardPanelContent_disclaimer_mobile__zIUTh',
            };
        },
        38035: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => C });
            var n = i(88800),
                a = i(65724),
                r = i(84961),
                s = i(79390),
                o = i(29993),
                l = i(79070),
                c = i(25555),
                d = i(87762),
                u = i(72288),
                m = i(98953),
                _ = i(18130),
                p = i(93091),
                b = i(27817),
                v = i(74064),
                h = i(44988),
                g = i(88943),
                x = i(8413),
                f = i(96295),
                A = i(25883);
            let C = (0, r.PA)((e) => {
                let { album: t, className: i, iconClassName: r, likeActiveClassName: C, shareMenuClassName: y, artistName: T, artistId: E } = e,
                    {
                        user: j,
                        library: k,
                        pinsCollection: N,
                        paywall: P,
                        settings: { isMobile: I },
                        albumCPA: { isPlusCPAEnabled: S },
                    } = (0, u.g)(),
                    { pageAlbumId: B } = (0, d.T)(),
                    w = (0, x.a)(t.type),
                    { shareLink: O, pathname: M } = (0, _.b)('/album/:albumId', { params: { albumId: t.id } }),
                    R = S({ pageAlbumId: B, albumId: t.id, isNonMusic: w }),
                    L = k.isAlbumLiked(t.id),
                    V = (0, c.I)({
                        action: async () => (await k.toggleAlbumLike({ entityId: t.id, userId: j.account.data.uid })) === s.f.OK,
                        notification: (0, n.jsx)(f.T, { album: { ...t, url: M, isLiked: !L } }),
                    }),
                    W = (0, o.c)(() => (R ? void P.openModal() : V())),
                    D = (0, g.i)(t.id),
                    F = N.isPinned(D),
                    U = (0, c.I)({
                        action: async () => !!(await N.toggleAlbumPin({ id: t.id }, D)),
                        notification: (0, n.jsx)(A.l, { album: { ...t, url: M, isPinned: !F } }),
                    }),
                    z = (0, l.L)(() =>
                        w
                            ? (0, n.jsx)(h.U, { className: (0, a.$)(i, L && C), iconClassName: r, onClick: W, isLiked: L, albumType: t.type })
                            : (0, n.jsx)(p.T, { className: (0, a.$)(i, L && C), iconClassName: r, onClick: W, isLiked: L, disabled: !R && !j.isAuthorized }),
                    );
                return (0, n.jsxs)(n.Fragment, {
                    children: [
                        !I && (0, n.jsx)(b.L, { className: i, iconClassName: r, onClick: U, isPinned: F }),
                        z,
                        (0, n.jsx)(v.H, {
                            withNotification: !I,
                            withSubmenu: !I,
                            className: i,
                            iconClassName: r,
                            shareLink: O,
                            menuClassName: y,
                            entityMeta: { variant: m.Y.ALBUM, albumArtistName: T, albumArtistId: E, id: t.id, title: t.title, path: M },
                        }),
                    ],
                });
            });
        },
        42205: (e, t, i) => {
            'use strict';
            i.d(t, { z: () => n });
            let n = (e, t) => {
                let i = Number(t);
                return !Number.isNaN(i) && i > 0 && i < e.length ? i : 0;
            };
        },
        45628: (e, t, i) => {
            'use strict';
            function n(e, t) {
                return (n = Object.setPrototypeOf
                    ? Object.setPrototypeOf.bind()
                    : function (e, t) {
                          return ((e.__proto__ = t), e);
                      })(e, t);
            }
            function a(e, t) {
                ((e.prototype = Object.create(t.prototype)), (e.prototype.constructor = e), n(e, t));
            }
            i.d(t, { A: () => a });
        },
        48404: (e, t, i) => {
            'use strict';
            var n;
            (i.d(t, { a: () => n }),
                (function (e) {
                    ((e.LIKE = 'like'), (e.DISLIKE = 'dislike'), (e.NEUTRAL = 'neutral'));
                })(n || (n = {})));
        },
        50681: (e) => {
            e.exports = {
                scrollingTrackName: 'VibePlayerbarTrackName_scrollingTrackName__CU2P_',
                trackNameText_multiline: 'VibePlayerbarTrackName_trackNameText_multiline__6zrzu',
                trackNameText: 'VibePlayerbarTrackName_trackNameText__lWQBn',
            };
        },
        51147: (e) => {
            e.exports = { divider: 'VibeContextMenu_divider__45urL', item_active: 'VibeContextMenu_item_active__DnFoW' };
        },
        51363: (e) => {
            e.exports = {
                root: 'VibeContext_root__dbiNv',
                context: 'VibeContext_context__Z_82k',
                pinButton: 'VibeContext_pinButton__b6SNF',
                resetButton: 'VibeContext_resetButton__9KK4S',
            };
        },
        51374: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => n });
            var n = function (e) {
                return e.scrollTop;
            };
        },
        51724: (e, t, i) => {
            'use strict';
            i.d(t, { f: () => n });
            let n = (e) => {
                var t, i, n, a, r, s;
                let o = null == (t = e.available) || t,
                    l = null != (i = e.disclaimers) ? i : [];
                return (
                    e.contentRestrictions &&
                        ((o = null == (r = null == (n = e.contentRestrictions) ? void 0 : n.available) || r),
                        (l = null != (s = null == (a = e.contentRestrictions) ? void 0 : a.disclaimers) ? s : [])),
                    { available: o, disclaimers: l }
                );
            };
        },
        53301: (e, t, i) => {
            'use strict';
            i.d(t, { V: () => a });
            var n = i(42205);
            let a = (e, t) => {
                if (!e) return { clipIds: [], activeClipIndex: 0 };
                let i = e
                        .split(',')
                        .map(Number)
                        .filter((e) => e >= 0),
                    a = (0, n.z)(i, t);
                return { clipIds: i, activeClipIndex: a };
            };
        },
        53845: (e) => {
            e.exports = {
                root: 'VibeContextButton_root__v5s9n',
                staticContext: 'VibeContextButton_staticContext__0CMKs',
                triggerContainer: 'VibeContextButton_triggerContainer__WpSRT',
                triggerContainer_hidden: 'VibeContextButton_triggerContainer_hidden___Ul2b',
                trigger: 'VibeContextButton_trigger___2s5g',
                label: 'VibeContextButton_label__4XZl3',
                arrow: 'VibeContextButton_arrow__p7g4L',
                arrow_open: 'VibeContextButton_arrow_open__hatJQ',
                resetButton: 'VibeContextButton_resetButton___AVuW',
                menu: 'VibeContextButton_menu__LBKK7',
                shareMenu: 'VibeContextButton_shareMenu__cSmec',
                menuItem: 'VibeContextButton_menuItem__ZdYMs',
                menuItem_active: 'VibeContextButton_menuItem_active__eVy8T',
                menu_touch: 'VibeContextButton_menu_touch__Z_sBE',
                menuItemIcon: 'VibeContextButton_menuItemIcon__6KW3o',
            };
        },
        53961: (e) => {
            e.exports = {
                root: 'PlayButton_root__nYKdN',
                root_isLoading: 'PlayButton_root_isLoading__925Sa',
                'applying-setting': 'PlayButton_applying-setting__3nbT9',
                icon: 'PlayButton_icon__t_THQ',
            };
        },
        54152: (e, t, i) => {
            'use strict';
            i.d(t, { X: () => n });
            let n = function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ', ';
                return e
                    .map((e) =>
                        e.decomposed
                            ? e.name +
                              e.decomposed
                                  .map((e) => {
                                      var t;
                                      return ''.concat(null != (t = e.separator) ? t : '').concat(e.name);
                                  })
                                  .join('')
                            : e.name,
                    )
                    .join(t);
            };
        },
        55842: (e) => {
            e.exports = { timecode: 'VibePlayerbarTimecodeWithOverlay_timecode__0bGkz', timecode_visible: 'VibePlayerbarTimecodeWithOverlay_timecode_visible__oVrkw' };
        },
        56194: (e) => {
            e.exports = {
                root: 'WordsBigCardPanel_root__sOTFq',
                root_mobile: 'WordsBigCardPanel_root_mobile__G4xsF',
                enter: 'WordsBigCardPanel_enter__etXny',
                enter_active: 'WordsBigCardPanel_enter_active__03VXN',
                exit: 'WordsBigCardPanel_exit__UGMAh',
                exit_active: 'WordsBigCardPanel_exit_active__3eAPR',
            };
        },
        58495: (e, t, i) => {
            'use strict';
            i.d(t, { D: () => n });
            let n = (e, t) => ''.concat(e, ':').concat(t);
        },
        59064: (e) => {
            e.exports = {
                root: 'WizardIntroModal_root__P1uIH',
                root_mobile: 'WizardIntroModal_root_mobile__Ax8HO',
                header: 'WizardIntroModal_header__qtpcO',
                content: 'WizardIntroModal_content__0A1Ox',
                image: 'WizardIntroModal_image__SOJa7',
                text: 'WizardIntroModal_text___yvOo',
                title: 'WizardIntroModal_title__NWQaj',
                description: 'WizardIntroModal_description__rDfHs',
                button: 'WizardIntroModal_button__b9jJT',
            };
        },
        60492: (e) => {
            e.exports = {
                root: 'VibePlayerBar_root__G3MOe',
                progress: 'VibePlayerBar_progress__Cri6E',
                progress_visible: 'VibePlayerBar_progress_visible__EfP1V',
                button: 'VibePlayerBar_button__GLhJ_',
                important: 'VibePlayerBar_important__XGV7k',
                ripple: 'VibePlayerBar_ripple__8YHn7',
                likeButton_mobilePaused: 'VibePlayerBar_likeButton_mobilePaused__ufI2D',
                button_play: 'VibePlayerBar_button_play__vx8Ni',
                button_standalone: 'VibePlayerBar_button_standalone__xaTBg',
                standalonePlayButtonIcon: 'VibePlayerBar_standalonePlayButtonIcon__kvJ9z',
                playButtonIcon: 'VibePlayerBar_playButtonIcon__ShYm1',
                playButton: 'VibePlayerBar_playButton__rzsIr',
                changeVolume: 'VibePlayerBar_changeVolume__x7FHC',
                verticalSlider: 'VibePlayerBar_verticalSlider__JPDlB',
            };
        },
        62571: (e, t, i) => {
            'use strict';
            function n(e, t) {
                if (null == e) return {};
                var i = {};
                for (var n in e)
                    if ({}.hasOwnProperty.call(e, n)) {
                        if (-1 !== t.indexOf(n)) continue;
                        i[n] = e[n];
                    }
                return i;
            }
            i.d(t, { A: () => n });
        },
        62791: (e, t, i) => {
            'use strict';
            i.d(t, { _K: () => _, ns: () => m, ze: () => p, Ay: () => h });
            var n = i(62571),
                a = i(45628),
                r = i(53548),
                s = i(53405);
            let o = { disabled: !1 };
            var l = i(15028),
                c = i(51374),
                d = 'unmounted',
                u = 'exited',
                m = 'entering',
                _ = 'entered',
                p = 'exiting',
                b = (function (e) {
                    function t(t, i) {
                        var n,
                            a = e.call(this, t, i) || this,
                            r = i && !i.isMounting ? t.enter : t.appear;
                        return (
                            (a.appearStatus = null),
                            t.in ? (r ? ((n = u), (a.appearStatus = m)) : (n = _)) : (n = t.unmountOnExit || t.mountOnEnter ? d : u),
                            (a.state = { status: n }),
                            (a.nextCallback = null),
                            a
                        );
                    }
                    ((0, a.A)(t, e),
                        (t.getDerivedStateFromProps = function (e, t) {
                            return e.in && t.status === d ? { status: u } : null;
                        }));
                    var i = t.prototype;
                    return (
                        (i.componentDidMount = function () {
                            this.updateStatus(!0, this.appearStatus);
                        }),
                        (i.componentDidUpdate = function (e) {
                            var t = null;
                            if (e !== this.props) {
                                var i = this.state.status;
                                this.props.in ? i !== m && i !== _ && (t = m) : (i === m || i === _) && (t = p);
                            }
                            this.updateStatus(!1, t);
                        }),
                        (i.componentWillUnmount = function () {
                            this.cancelNextCallback();
                        }),
                        (i.getTimeouts = function () {
                            var e,
                                t,
                                i,
                                n = this.props.timeout;
                            return (
                                (e = t = i = n),
                                null != n && 'number' != typeof n && ((e = n.exit), (t = n.enter), (i = void 0 !== n.appear ? n.appear : t)),
                                { exit: e, enter: t, appear: i }
                            );
                        }),
                        (i.updateStatus = function (e, t) {
                            if ((void 0 === e && (e = !1), null !== t))
                                if ((this.cancelNextCallback(), t === m)) {
                                    if (this.props.unmountOnExit || this.props.mountOnEnter) {
                                        var i = this.props.nodeRef ? this.props.nodeRef.current : s.findDOMNode(this);
                                        i && (0, c.F)(i);
                                    }
                                    this.performEnter(e);
                                } else this.performExit();
                            else this.props.unmountOnExit && this.state.status === u && this.setState({ status: d });
                        }),
                        (i.performEnter = function (e) {
                            var t = this,
                                i = this.props.enter,
                                n = this.context ? this.context.isMounting : e,
                                a = this.props.nodeRef ? [n] : [s.findDOMNode(this), n],
                                r = a[0],
                                l = a[1],
                                c = this.getTimeouts(),
                                d = n ? c.appear : c.enter;
                            if ((!e && !i) || o.disabled)
                                return void this.safeSetState({ status: _ }, function () {
                                    t.props.onEntered(r);
                                });
                            (this.props.onEnter(r, l),
                                this.safeSetState({ status: m }, function () {
                                    (t.props.onEntering(r, l),
                                        t.onTransitionEnd(d, function () {
                                            t.safeSetState({ status: _ }, function () {
                                                t.props.onEntered(r, l);
                                            });
                                        }));
                                }));
                        }),
                        (i.performExit = function () {
                            var e = this,
                                t = this.props.exit,
                                i = this.getTimeouts(),
                                n = this.props.nodeRef ? void 0 : s.findDOMNode(this);
                            if (!t || o.disabled)
                                return void this.safeSetState({ status: u }, function () {
                                    e.props.onExited(n);
                                });
                            (this.props.onExit(n),
                                this.safeSetState({ status: p }, function () {
                                    (e.props.onExiting(n),
                                        e.onTransitionEnd(i.exit, function () {
                                            e.safeSetState({ status: u }, function () {
                                                e.props.onExited(n);
                                            });
                                        }));
                                }));
                        }),
                        (i.cancelNextCallback = function () {
                            null !== this.nextCallback && (this.nextCallback.cancel(), (this.nextCallback = null));
                        }),
                        (i.safeSetState = function (e, t) {
                            ((t = this.setNextCallback(t)), this.setState(e, t));
                        }),
                        (i.setNextCallback = function (e) {
                            var t = this,
                                i = !0;
                            return (
                                (this.nextCallback = function (n) {
                                    i && ((i = !1), (t.nextCallback = null), e(n));
                                }),
                                (this.nextCallback.cancel = function () {
                                    i = !1;
                                }),
                                this.nextCallback
                            );
                        }),
                        (i.onTransitionEnd = function (e, t) {
                            this.setNextCallback(t);
                            var i = this.props.nodeRef ? this.props.nodeRef.current : s.findDOMNode(this),
                                n = null == e && !this.props.addEndListener;
                            if (!i || n) return void setTimeout(this.nextCallback, 0);
                            if (this.props.addEndListener) {
                                var a = this.props.nodeRef ? [this.nextCallback] : [i, this.nextCallback],
                                    r = a[0],
                                    o = a[1];
                                this.props.addEndListener(r, o);
                            }
                            null != e && setTimeout(this.nextCallback, e);
                        }),
                        (i.render = function () {
                            var e = this.state.status;
                            if (e === d) return null;
                            var t = this.props,
                                i = t.children,
                                a =
                                    (t.in,
                                    t.mountOnEnter,
                                    t.unmountOnExit,
                                    t.appear,
                                    t.enter,
                                    t.exit,
                                    t.timeout,
                                    t.addEndListener,
                                    t.onEnter,
                                    t.onEntering,
                                    t.onEntered,
                                    t.onExit,
                                    t.onExiting,
                                    t.onExited,
                                    t.nodeRef,
                                    (0, n.A)(t, [
                                        'children',
                                        'in',
                                        'mountOnEnter',
                                        'unmountOnExit',
                                        'appear',
                                        'enter',
                                        'exit',
                                        'timeout',
                                        'addEndListener',
                                        'onEnter',
                                        'onEntering',
                                        'onEntered',
                                        'onExit',
                                        'onExiting',
                                        'onExited',
                                        'nodeRef',
                                    ]));
                            return r.createElement(l.A.Provider, { value: null }, 'function' == typeof i ? i(e, a) : r.cloneElement(r.Children.only(i), a));
                        }),
                        t
                    );
                })(r.Component);
            function v() {}
            ((b.contextType = l.A),
                (b.propTypes = {}),
                (b.defaultProps = {
                    in: !1,
                    mountOnEnter: !1,
                    unmountOnExit: !1,
                    appear: !1,
                    enter: !0,
                    exit: !0,
                    onEnter: v,
                    onEntering: v,
                    onEntered: v,
                    onExit: v,
                    onExiting: v,
                    onExited: v,
                }),
                (b.UNMOUNTED = d),
                (b.EXITED = u),
                (b.ENTERING = m),
                (b.ENTERED = _),
                (b.EXITING = p));
            let h = b;
        },
        66522: (e) => {
            e.exports = {
                content: 'MainPage_content__kskSM',
                root: 'MainPage_root__STXqc',
                container: 'MainPage_container__CB86l',
                vibe: 'MainPage_vibe__XEBbh',
                landing: 'MainPage_landing___FGNm',
                actionsBar: 'MainPage_actionsBar__agoxp',
                actionsBar_desktop: 'MainPage_actionsBar_desktop__zctj6',
                actionsBar_hidden: 'MainPage_actionsBar_hidden__6ik4S',
                userProfile: 'MainPage_userProfile__8JzS3',
                vibeWidgetContainer: 'MainPage_vibeWidgetContainer__i5T4X',
                beta: 'MainPage_beta__y32vb',
                beta_withReleaseNotes: 'MainPage_beta_withReleaseNotes__WOjUk',
                betaSlot: 'MainPage_betaSlot__JwbmM',
                betaSlot_newVibe: 'MainPage_betaSlot_newVibe__DGtXm',
                specialHeaderContainer: 'MainPage_specialHeaderContainer__L3C6E',
                specialHeader: 'MainPage_specialHeader__aqdvj',
                specialHeaderImage: 'MainPage_specialHeaderImage__4GlXq',
                footer: 'MainPage_footer__2rGy2',
                error: 'MainPage_error__u_UCm',
            };
        },
        67758: (e) => {
            e.exports = {
                root: 'WordsCardFullscreen_root__CiG4W',
                modalContent: 'WordsCardFullscreen_modalContent__1SYUO',
                closeButtonWrapper: 'WordsCardFullscreen_closeButtonWrapper__iH_IT',
                layout: 'WordsCardFullscreen_layout__KJMiD',
                contentArea: 'WordsCardFullscreen_contentArea__CKea4',
                contentArea_withMessageScroll: 'WordsCardFullscreen_contentArea_withMessageScroll__td5cI',
                content: 'WordsCardFullscreen_content__JA2fN',
                messageScroll: 'WordsCardFullscreen_messageScroll__uUYjh',
                message: 'WordsCardFullscreen_message__UmEx9',
                messageScroll_scrollable: 'WordsCardFullscreen_messageScroll_scrollable__CfU_t',
                primaryAction: 'WordsCardFullscreen_primaryAction__HxPI9',
                actions: 'WordsCardFullscreen_actions__cT5Cp',
                sourceItem: 'WordsCardFullscreen_sourceItem__WL48h',
                sourceItem_withoutIcon: 'WordsCardFullscreen_sourceItem_withoutIcon__os6rv',
                sourceIcon: 'WordsCardFullscreen_sourceIcon__IDX9f',
                actionText: 'WordsCardFullscreen_actionText__09dJk',
                feedback: 'WordsCardFullscreen_feedback__E7bsR',
                feedbackButton: 'WordsCardFullscreen_feedbackButton__HwM10',
                feedbackButton_active: 'WordsCardFullscreen_feedbackButton_active__fE5dO',
                feedbackDivider: 'WordsCardFullscreen_feedbackDivider__xBnSf',
                disclaimer: 'WordsCardFullscreen_disclaimer__NTfeR',
            };
        },
        69515: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelText_root__TU85D',
                root_withTopFade: 'WordsBigCardPanelText_root_withTopFade__2ngjw',
                root_withBottomFade: 'WordsBigCardPanelText_root_withBottomFade__OFuZ7',
            };
        },
        69850: (e) => {
            e.exports = {
                root: 'AiBadge_root__EfKG1',
                root_dimmed: 'AiBadge_root_dimmed__XLGvP',
                glow: 'AiBadge_glow__R6cQa',
                icon: 'AiBadge_icon__dhZpE',
                icon_okniks: 'AiBadge_icon_okniks__HM5CC',
                icon_sparkles: 'AiBadge_icon_sparkles__cS_kL',
                sparkles: 'AiBadge_sparkles__Yua7j',
                sparkle: 'AiBadge_sparkle__5EMmQ',
                'sparkle-carousel': 'AiBadge_sparkle-carousel__fMVfW',
            };
        },
        71066: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelSourceButtons_root__RmVWO',
                icon: 'WordsBigCardPanelSourceButtons_icon__kUrTX',
                title: 'WordsBigCardPanelSourceButtons_title__OAZar',
            };
        },
        73171: (e, t, i) => {
            'use strict';
            i.d(t, { mf: () => l });
            var n,
                a = i(53548),
                r = {
                    810: (e) => {
                        e.exports = n || (n = i.t(a, 2));
                    },
                },
                s = {},
                o = {};
            ((() => {
                (Object.defineProperty(o, '__esModule', { value: !0 }), (o.useDynamicText = o.findOptimalFontSize = void 0));
                let e = (function e(t) {
                        var i = s[t];
                        if (void 0 !== i) return i.exports;
                        var n = (s[t] = { exports: {} });
                        return (r[t](n, n.exports, e), n.exports);
                    })(810),
                    t = (e) => {
                        ((e.style.wordBreak = 'keep-all'),
                            (e.style.overflowWrap = 'normal'),
                            (e.style.maxHeight = 'none'),
                            (e.style.height = 'auto'),
                            (e.style.overflow = 'visible'),
                            Array.from(e.children).forEach((e) => {
                                e instanceof HTMLElement && t(e);
                            }));
                    },
                    i = (e, t, i, n, a, r) => {
                        (e.style.setProperty('--dynamic-font-size', ''.concat(n, 'px')), e.style.setProperty('--dynamic-line-height', String(a)));
                        let s = 'number' == typeof r ? e.scrollHeight <= Math.min(r * n * a, i) + 1 : e.scrollHeight <= i + 1,
                            o = e.scrollWidth <= t + 1;
                        return s && o;
                    },
                    n = (e) => {
                        let { container: n, containerWidth: a, containerHeight: r, minFontSize: s, maxFontSize: o, lineHeight: l, maxLines: c, styleVariants: d } = e,
                            u = ((e, i, n) => {
                                let a = e.cloneNode(!0);
                                return (
                                    (a.style.cssText =
                                        '\n        position: absolute !important;\n        visibility: hidden !important;\n        pointer-events: none !important;\n        width: '.concat(
                                            i,
                                            'px !important;\n    ',
                                        )),
                                    t(a),
                                    a.style.setProperty('--dynamic-line-height', String(n)),
                                    document.body.appendChild(a),
                                    a
                                );
                            })(n, a, l);
                        try {
                            if (null == d ? void 0 : d.length) {
                                var m;
                                let e = [...d].sort((e, t) => t.fontSize - e.fontSize),
                                    t = null != (m = e[e.length - 1]) ? m : { fontSize: s, lineHeight: l };
                                for (let t of e) if (i(u, a, r, t.fontSize, t.lineHeight, c)) return { ...t, fits: !0 };
                                return { ...t, fits: !1 };
                            }
                            let e = s,
                                t = o,
                                n = null;
                            for (; e <= t;) {
                                let s = Math.floor((e + t) / 2);
                                i(u, a, r, s, l, c) ? ((n = s), (e = s + 1)) : (t = s - 1);
                            }
                            if (null === n) return { fontSize: s, lineHeight: l, fits: !1 };
                            return { fontSize: Math.max(s, n - 1), lineHeight: l, fits: !0 };
                        } finally {
                            u.remove();
                        }
                    };
                ((o.findOptimalFontSize = (e) => n(e).fontSize),
                    (o.useDynamicText = (t, i, a) => {
                        let { minFontSize: r, maxFontSize: s, lineHeight: o, maxLines: l, fallbackMaxLines: c, styleVariants: d } = i;
                        (0, e.useLayoutEffect)(() => {
                            if (null === t) return;
                            t.style.setProperty('--dynamic-line-height', String(o));
                            let e = () => {
                                    let e = t.clientWidth,
                                        i = t.clientHeight,
                                        u = t.childNodes.length > 0;
                                    if (0 === e || 0 === i || !u) return;
                                    let {
                                        maxLines: m,
                                        fontSize: _,
                                        lineHeight: p,
                                    } = ((e) => {
                                        let { fallbackMaxLines: t, maxLines: i } = e,
                                            a = n({ ...e, maxLines: i });
                                        if (void 0 === t || a.fits) return { maxLines: i, fontSize: a.fontSize, lineHeight: a.lineHeight };
                                        let r = n({ ...e, maxLines: t });
                                        return { maxLines: t, fontSize: r.fontSize, lineHeight: r.lineHeight };
                                    })({
                                        container: t,
                                        containerWidth: e,
                                        containerHeight: i,
                                        minFontSize: r,
                                        maxFontSize: s,
                                        lineHeight: o,
                                        maxLines: l,
                                        fallbackMaxLines: c,
                                        styleVariants: d,
                                    });
                                    (null == a || a(m),
                                        t.style.setProperty('--dynamic-font-size', ''.concat(_, 'px')),
                                        t.style.setProperty('--dynamic-line-height', String(p)));
                                },
                                i = new ResizeObserver(e),
                                u = new MutationObserver(e);
                            return (
                                i.observe(t),
                                u.observe(t, { childList: !0, characterData: !0, subtree: !0 }),
                                document.fonts.ready.then(e),
                                e(),
                                () => {
                                    (i.disconnect(), u.disconnect());
                                }
                            );
                        }, [t, a, c, o, s, l, r, d]);
                    }));
            })(),
                o.__esModule,
                o.findOptimalFontSize);
            var l = o.useDynamicText;
        },
        74567: (e, t, i) => {
            'use strict';
            i.d(t, { F: () => s });
            var n = i(9519),
                a = i(93609),
                r = i(81969);
            class s {
                async openDatabase() {
                    return this.openIdb({ onBlocked: () => this.onBlockedHandler(), onTerminated: () => this.onTerminatedHandler() }).then((e) => {
                        this.idb = Promise.resolve(e);
                    });
                }
                isAvailable() {
                    return this.idbIsAvailable;
                }
                async deleteDatabase() {
                    let { dbName: e } = this.config;
                    return window.indexedDB
                        .databases()
                        .then((t) => (t.find((t) => e === t.name) ? new r.h(e).deleteDB({ onBlocked: a.A }) : Promise.resolve()))
                        .catch(a.A);
                }
                async executeTransaction(e) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    return this.idbIsAvailable && this.idb
                        ? this.idb.then((i) => (i ? e(i) : Promise.resolve(null == t ? void 0 : t.defaultValue)))
                        : Promise.resolve(null == t ? void 0 : t.defaultValue);
                }
                onBlockedHandler() {
                    this.closeConnection(this.idb).then(() => {
                        this.idb = this.openIdb({
                            onBlocked: () => {
                                this.closeConnection(this.idb);
                            },
                            onTerminated: () => this.onTerminatedHandler(),
                        });
                    });
                }
                onTerminatedHandler() {
                    ((this.idbIsAvailable = !1),
                        (this.idb = this.openIdb({
                            onBlocked: () => this.onBlockedHandler(),
                            onTerminated: () => {
                                this.idbIsAvailable = !1;
                            },
                        })));
                }
                async openIdb(e) {
                    let { dbName: t, dbVersion: i, onUpgrade: n } = this.config;
                    try {
                        let a = await new r.h(t).openDB(i, {
                            onBlocked: (t, i, n) => {
                                var a;
                                null == e || null == (a = e.onBlocked) || a.call(e, t, i, n);
                            },
                            onTerminated: () => {
                                var t;
                                null == e || null == (t = e.onTerminated) || t.call(e);
                            },
                            onUpgrade: (e) => {
                                n(e);
                            },
                        });
                        return ((this.idbIsAvailable = !0), a);
                    } catch (e) {
                        this.idbIsAvailable = !1;
                    }
                }
                async closeConnection(e) {
                    return ((this.idbIsAvailable = !1), (this.idb = void 0), e)
                        ? e
                              .then((e) => {
                                  e && e.close();
                              })
                              .catch(a.A)
                        : Promise.resolve();
                }
                constructor(e) {
                    ((0, n._)(this, 'config', void 0),
                        (0, n._)(this, 'idb', void 0),
                        (0, n._)(this, 'idbIsAvailable', void 0),
                        (this.config = e),
                        (this.idbIsAvailable = !1));
                }
            }
        },
        75042: (e) => {
            e.exports = {
                root: 'WordsCard_root__6r3u2',
                root_disabled: 'WordsCard_root_disabled__Kgxb_',
                badge: 'WordsCard_badge__Y5HRe',
                badge_centered: 'WordsCard_badge_centered__7GMKP',
                badge_centeredSparkles: 'WordsCard_badge_centeredSparkles__sebgi',
                badge_loading: 'WordsCard_badge_loading__pDoTb',
                pulse: 'WordsCard_pulse__sKXAl',
                content: 'WordsCard_content__AUDsR',
                content_hidden: 'WordsCard_content_hidden__WhUsT',
                text: 'WordsCard_text__ZquMQ',
                appear: 'WordsCard_appear__AISMP',
                lumenAvatar: 'WordsCard_lumenAvatar__ifelA',
                action: 'WordsCard_action__v4Jp1',
                popoverContent: 'WordsCard_popoverContent__NHYuc',
            };
        },
        76533: (e) => {
            e.exports = { root: 'VibeDynamicArtists_root__Wbigy' };
        },
        78429: (e) => {
            e.exports = {
                vibeAnimation: 'VibeBlock_vibeAnimation__XVEE6',
                controls: 'VibeBlock_controls__BpDFL',
                root: 'VibeBlock_root__z7LtR',
                root_freemium: 'VibeBlock_root_freemium__4i2rV',
                playButton: 'VibeBlock_playButton__6xU55',
                settingsButton: 'VibeBlock_settingsButton__GeMtO',
                subscriptionText: 'VibeBlock_subscriptionText__ODUZN',
                button: 'VibeBlock_button__fWXM_',
            };
        },
        78991: (e) => {
            e.exports = {
                root: 'MainPageEntryPointButton_root__3tLWr',
                caption: 'MainPageEntryPointButton_caption__luOma',
                imageContainer: 'MainPageEntryPointButton_imageContainer__uaNh8',
                imageContent: 'MainPageEntryPointButton_imageContent__Ykq8G',
                image: 'MainPageEntryPointButton_image__0xGtQ',
                animation: 'MainPageEntryPointButton_animation__QDzPe',
            };
        },
        79396: (e) => {
            e.exports = {
                root: 'VibePlayerbarTimecodeContent_root__arFLi',
                trackName: 'VibePlayerbarTimecodeContent_trackName__xElzm',
                'fade-in': 'VibePlayerbarTimecodeContent_fade-in__dpWz8',
                center: 'VibePlayerbarTimecodeContent_center__bHoKj',
                center_active: 'VibePlayerbarTimecodeContent_center_active__66xB0',
                center_withTimecode: 'VibePlayerbarTimecodeContent_center_withTimecode__4cl9j',
                center_withExplicitMark: 'VibePlayerbarTimecodeContent_center_withExplicitMark__6igrT',
                center_withoutExplicitMark: 'VibePlayerbarTimecodeContent_center_withoutExplicitMark__fepYG',
                center_spacious: 'VibePlayerbarTimecodeContent_center_spacious__Gax_U',
                center_playing: 'VibePlayerbarTimecodeContent_center_playing__dwPJn',
                explicitMarkContainer: 'VibePlayerbarTimecodeContent_explicitMarkContainer__4WIrr',
                explicitMark: 'VibePlayerbarTimecodeContent_explicitMark__Jcwcx',
            };
        },
        81933: (e) => {
            e.exports = {
                root: 'WordsCardFullscreenShimmer_root__QYKVQ',
                topGroup: 'WordsCardFullscreenShimmer_topGroup__wA7gB',
                line: 'WordsCardFullscreenShimmer_line__5pJmz',
                topLinePrimary: 'WordsCardFullscreenShimmer_topLinePrimary__EZtz5',
                topLineSecondary: 'WordsCardFullscreenShimmer_topLineSecondary___ov_Y',
                main: 'WordsCardFullscreenShimmer_main__QGRY4',
                mainLine: 'WordsCardFullscreenShimmer_mainLine__alNOP',
                bottom: 'WordsCardFullscreenShimmer_bottom__1YoRA',
                bottomLine: 'WordsCardFullscreenShimmer_bottomLine__jTQt4',
            };
        },
        82194: (e) => {
            e.exports = { root: 'ArtistsMenu_root__j5U2g', menuList: 'ArtistsMenu_menuList__4v6Uo', menuItem: 'ArtistsMenu_menuItem__lievm' };
        },
        83210: (e, t, i) => {
            'use strict';
            function n() {
                var e;
                return null == (e = window.musicDesktop) ? void 0 : e.runtime.version;
            }
            i.d(t, { B: () => n });
        },
        88943: (e, t, i) => {
            'use strict';
            i.d(t, { i: () => a });
            var n = i(42078);
            let a = (e) => ''.concat(n._.ALBUM_ITEM).concat(e);
        },
        90437: (e) => {
            e.exports = {
                root: 'WordsCardPopoverMobile_root__iHBbJ',
                container: 'WordsCardPopoverMobile_container___Eq_i',
                text: 'WordsCardPopoverMobile_text__j52Bl',
                sources: 'WordsCardPopoverMobile_sources__fKNrx',
                sourceItem: 'WordsCardPopoverMobile_sourceItem__XBH1a',
                sourceItem_withoutIcon: 'WordsCardPopoverMobile_sourceItem_withoutIcon__QM7Ht',
                action: 'WordsCardPopoverMobile_action__c_FPQ',
                sourceIcon: 'WordsCardPopoverMobile_sourceIcon__aWdrm',
                feedbackSection: 'WordsCardPopoverMobile_feedbackSection__25RsC',
                feedbackQuestion: 'WordsCardPopoverMobile_feedbackQuestion__NKSto',
                feedbackButtons: 'WordsCardPopoverMobile_feedbackButtons__Cd9Yf',
                feedbackButton: 'WordsCardPopoverMobile_feedbackButton__tejta',
                feedbackButton_active: 'WordsCardPopoverMobile_feedbackButton_active__XJl7S',
            };
        },
        92633: (e) => {
            e.exports = {
                root: 'AlbumCover_root__hkDPz',
                coverContainer: 'AlbumCover_coverContainer__NOd_o',
                link: 'AlbumCover_link__5qqFN',
                cover: 'AlbumCover_cover__bif8b',
                'fade-in': 'AlbumCover_fade-in__5kJy7',
                cover_generative: 'AlbumCover_cover_generative__5siVB',
                cover_hiddenOnCompactPause: 'AlbumCover_cover_hiddenOnCompactPause__2BQxY',
                button: 'AlbumCover_button__mX59n',
                ripple: 'AlbumCover_ripple__q41JO',
                playButtonContainer: 'AlbumCover_playButtonContainer__rC_Wa',
            };
        },
        93135: (e) => {
            e.exports = {
                root: 'PromoButton_root__kDDyz',
                caption: 'PromoButton_caption__p6nwX',
                imageContainer: 'PromoButton_imageContainer__XIwZc',
                image: 'PromoButton_image__S8uoV',
            };
        },
        94345: (e) => {
            e.exports = {
                root: 'VibePageFreemiumBlock_root__HCPuh',
                button: 'VibePageFreemiumBlock_button__ULD2Z',
                description: 'VibePageFreemiumBlock_description__AaZUt',
            };
        },
        95147: (e) => {
            e.exports = {
                root: 'VibePlayerControls_root__qr97B',
                skipButton: 'VibePlayerControls_skipButton__z57B_',
                playButtonIcon: 'VibePlayerControls_playButtonIcon__OXCWN',
                playButton: 'VibePlayerControls_playButton__vnoer',
                // for PulseSync: BEGIN yellow wave play button CSS class binding
                playButton_withYellowPlayButton: 'VibePlayerControls_withYellowPlayButton__vnoer',
                // for PulseSync: END yellow wave play button CSS class binding
                playButton_playing: 'VibePlayerControls_playButton_playing__qPeBv',
            };
        },
        96046: (e) => {
            e.exports = { root: 'SpeedMenuItem_root__7j8VN', icon: 'SpeedMenuItem_icon__EyXPA' };
        },
        98017: (e) => {
            e.exports = { root: 'VibeArtistCover_root__LSPPQ', cover: 'VibeArtistCover_cover__AEtTV' };
        },
        99007: (e, t, i) => {
            'use strict';
            i.d(t, { j: () => n });
            var n = (function (e) {
                return ((e[(e.LIKE = 3)] = 'LIKE'), (e[(e.CHART = 1076)] = 'CHART'), e);
            })({});
        },
        99954: (e) => {
            e.exports = {
                root: 'WordsBigCardPanelFeedbackButtons_root__cwi4d',
                button: 'WordsBigCardPanelFeedbackButtons_button___NrVf',
                button_active: 'WordsBigCardPanelFeedbackButtons_button_active__F5x_N',
                divider: 'WordsBigCardPanelFeedbackButtons_divider__qFjeT',
            };
        },
    },
]);

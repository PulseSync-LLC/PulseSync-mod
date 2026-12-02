(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6602],
    {
        1571: () => {},
        4847: () => {},
        6260: (e, t, r) => {
            'use strict';
            r.d(t, { E: () => a });
            var n = r(53548),
                a = r(41158).O ? n.useLayoutEffect : n.useEffect;
        },
        6782: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { useUserID: () => n.w }));
            var n = r(45390);
        },
        24031: () => {},
        25136: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { lock: () => g, unlock: () => w }));
            var n,
                a = r(41158);
            function o(e) {
                return 'undefined' != typeof window && null != window.navigator && e.test(window.navigator.userAgent);
            }
            function c() {
                return o(/iphone|ipod|ipad/i) || (o(/macintosh/i) && navigator.maxTouchPoints > 1);
            }
            function i(e, t) {
                var r = {};
                for (var n in t) t.hasOwnProperty(n) && (r[n] = e.style[n]);
                for (var n in t) t.hasOwnProperty(n) && (e.style[n] = t[n]);
                return r;
            }
            function s(e) {
                return e === document.body || e === document.documentElement;
            }
            var l = Math.random().toString(36).slice(2),
                u = '__scrollLockState$'.concat(l),
                d = !(function () {
                    var e = !1;
                    if (!a.O) return !1;
                    try {
                        var t = function () {
                            return null;
                        };
                        (window.addEventListener('testPassive', t, {
                            get passive() {
                                e = !0;
                                return;
                            },
                        }),
                            window.removeEventListener('testPassive', t));
                    } catch (e) {}
                    return e;
                })()
                    ? void 0
                    : { passive: !1 },
                f = { count: 0, lastX: 0, lastY: 0, scrollable: null, scrollX: 0, scrollY: 0 };
            function v(e) {
                1 === e.changedTouches.length &&
                    ((f.scrollable = (function (e) {
                        for (var t; e && ((t = getComputedStyle(e)), !/(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY));) e = e.parentElement;
                        return e || document.documentElement;
                    })(e.target)),
                    s(f.scrollable) || ((f.lastX = e.changedTouches[0].pageX), (f.lastY = e.changedTouches[0].pageY)));
            }
            function m(e) {
                var t = f.scrollable,
                    r = f.lastX,
                    n = f.lastY;
                if (!(e.changedTouches.length > 1)) {
                    if (!t || s(t)) return void e.preventDefault();
                    var a = e.changedTouches[0].pageX,
                        o = e.changedTouches[0].pageY,
                        c = Math.abs(n - o) > Math.abs(r - a),
                        i = t.scrollTop,
                        l = t.scrollHeight - t.clientHeight,
                        u = t.scrollLeft,
                        d = t.scrollWidth - t.clientWidth,
                        v = !c && ((u <= 0 && a > r) || (u >= d && a < r));
                    (((c && ((i <= 0 && o > n) || (i >= l && o < n))) || v) && e.preventDefault(), (f.lastX = a), (f.lastY = o));
                }
            }
            function h() {
                f.scrollable && (f.scrollable = null);
            }
            function p(e) {
                return e || document.body;
            }
            function g(e) {
                if (a.O) {
                    var t = p(e);
                    (!(function (e) {
                        var t = e[u];
                        if (t) return t.count++;
                        var r = (function (e) {
                                var t,
                                    r = s(e) && window.innerWidth - document.documentElement.clientWidth > 0,
                                    a = e.scrollHeight > e.clientHeight;
                                if (r || a || ((t = getComputedStyle(e).overflowY), /scroll/.test(t))) {
                                    if ('undefined' == typeof document) return 0;
                                    if (void 0 === n) {
                                        var o = document.createElement('div');
                                        ((o.style.width = '100%'), (o.style.height = '200px'));
                                        var c = document.createElement('div');
                                        ((c.style.position = 'absolute'),
                                            (c.style.top = '0'),
                                            (c.style.left = '0'),
                                            (c.style.pointerEvents = 'none'),
                                            (c.style.visibility = 'hidden'),
                                            (c.style.width = '200px'),
                                            (c.style.height = '150px'),
                                            (c.style.overflow = 'hidden'),
                                            c.appendChild(o),
                                            document.body.appendChild(c));
                                        var i = o.offsetWidth;
                                        c.style.overflow = 'scroll';
                                        var l = o.offsetWidth;
                                        (i === l && (l = c.clientWidth), document.body.removeChild(c), (n = i - l));
                                    }
                                    return n;
                                }
                                return 0;
                            })(e),
                            a = parseInt(getComputedStyle(e).getPropertyValue('padding-right'), 10),
                            o = i(e, { paddingRight: ''.concat(a + r, 'px'), overflow: 'hidden', overflowX: 'hidden', overflowY: 'hidden' });
                        e[u] = { initialStyle: o, count: 1 };
                    })(t),
                        c() &&
                            s(t) &&
                            (f.count++,
                            1 === f.count &&
                                ((f.scrollX = window.pageXOffset),
                                (f.scrollY = window.pageYOffset),
                                document.addEventListener('touchstart', v, d),
                                document.addEventListener('touchmove', m, d),
                                document.addEventListener('touchend', h, d))));
                }
            }
            function w(e) {
                if (a.O) {
                    var t = p(e),
                        r = t[u];
                    (r && (r.count--, 0 === r.count) && (i(t, r.initialStyle), delete t[u]),
                        c() &&
                            s(t) &&
                            0 !== f.count &&
                            (f.count--,
                            0 === f.count &&
                                (document.removeEventListener('touchstart', v),
                                document.removeEventListener('touchmove', m),
                                document.removeEventListener('touchend', h),
                                window.scrollTo(f.scrollX, f.scrollY))));
                }
            }
        },
        28396: (e, t, r) => {
            'use strict';
            t.H = void 0;
            var n = r(88092),
                a = r(53548),
                o = r(72917),
                c = n.__importStar(r(25136));
            t.H = function (e) {
                var t = e.enabled,
                    r = e.containerRef,
                    n = (0, a.useRef)(null),
                    i = (0, a.useRef)(!1);
                ((0, o.useIsomorphicLayoutEffect)(function () {
                    var e = r ? r.current : null;
                    n.current !== e && (t && i.current && (c.unlock(n.current), c.lock(e)), (n.current = e));
                }),
                    (0, o.useIsomorphicLayoutEffect)(
                        function () {
                            if (t)
                                return (
                                    (i.current = !0),
                                    c.lock(n.current),
                                    function () {
                                        ((i.current = !1), c.unlock(n.current));
                                    }
                                );
                        },
                        [t],
                    ));
            };
        },
        28617: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => l });
            var n = r(53548),
                a = r(45002),
                o = r(28396);
            r(24031);
            var c = (0, a.cn)('UserID', 'CloseButton'),
                i = function (e) {
                    var t = e.onClick,
                        r = e.colorScheme;
                    return n.createElement(
                        'button',
                        { className: c({ colorScheme: r }), onClick: t, 'aria-label': 'Закрыть', tabIndex: 1 },
                        n.createElement(
                            'svg',
                            { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', focusable: 'false', 'aria-hidden': 'true' },
                            n.createElement('path', {
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                d: 'M19.207 6.207a1 1 0 0 0-1.414-1.414L12 10.586 6.207 4.793a1 1 0 0 0-1.414 1.414L10.586 12l-5.793 5.793a1 1 0 1 0 1.414 1.414L12 13.414l5.793 5.793a1 1 0 0 0 1.414-1.414L13.414 12l5.793-5.793z',
                                fill: 'currentColor',
                            }),
                        ),
                    );
                };
            r(70009);
            var s = (0, a.cn)('UserWidget', 'Dialog'),
                l = (0, n.forwardRef)(function (e, t) {
                    var r,
                        a,
                        c = e.visible,
                        l = e.loading,
                        u = e.colorScheme,
                        d = e.platform,
                        f = e.onClose,
                        v = e.className;
                    return (
                        (0, o.H)({ enabled: c && 'touch' === d }),
                        (r = { onScroll: f }),
                        ((a = (0, n.useRef)(r)).current = r),
                        (0, n.useEffect)(function () {
                            var e = function () {
                                var e, t;
                                null == (t = (e = a.current).onScroll) || t.call(e);
                            };
                            if (a.current.onScroll)
                                return (
                                    document.addEventListener('scroll', e),
                                    function () {
                                        document.removeEventListener('scroll', e);
                                    }
                                );
                        }, []),
                        n.createElement(
                            'div',
                            {
                                role: 'dialog',
                                'aria-busy': l,
                                'aria-modal': 'true',
                                className: s('Dialog', { visible: c, loading: l, colorScheme: u, platform: d }, [v]),
                                ref: t,
                            },
                            l && n.createElement(i, { colorScheme: u, onClick: f }),
                            e.children,
                        )
                    );
                });
        },
        35355: () => {},
        41158: (e, t, r) => {
            'use strict';
            r.d(t, { O: () => n });
            var n = 'undefined' != typeof window && void 0 !== window.document && void 0 !== window.document.createElement;
        },
        43738: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { Content: () => n.U, cnUserID: () => n.K }));
            var n = r(46671);
        },
        45002: (e, t, r) => {
            'use strict';
            e.exports = r(73841);
        },
        45390: (e, t, r) => {
            'use strict';
            r.d(t, { w: () => L });
            var n,
                a,
                o = r(88092),
                c = r(53548),
                i = r(45954),
                s = r(6260),
                l = [],
                u = null,
                d = null;
            function f() {
                return l[l.length - 1];
            }
            function v(e, t, r) {
                var n,
                    a,
                    o = f();
                o &&
                    o.onClose &&
                    (!r || r === o.closeStrategy) &&
                    (('click' === t &&
                        ((n = o.refs),
                        (a = e.target),
                        n.some(function (e) {
                            return e.current instanceof HTMLElement && e.current.contains(a);
                        }))) ||
                        o.onClose({ nativeEvent: e, source: t }));
            }
            function m(e) {
                var t = e.key;
                ('Escape' === t || 'Esc' === t) && v(e, 'esc');
            }
            function h(e) {
                ((u = e.target), (d = f()), v(e, 'click', 'pressdown'));
            }
            function p(e) {
                var t = u;
                u = null;
                var r = d;
                ((d = null), e.button > 0 || r !== f() || (t === e.target && v(e, 'click', 'pressup')));
            }
            var g = Object.freeze({
                    count: function () {
                        return l.length;
                    },
                    addOverlay: function (e) {
                        (0 === l.length &&
                            (document.addEventListener('keyup', m), document.addEventListener('pointerdown', h, !0), document.addEventListener('click', p, !0)),
                            l.push(e));
                    },
                    removeOverlay: function (e) {
                        (l.splice(l.indexOf(e), 1),
                            0 === l.length &&
                                (document.removeEventListener('keyup', m),
                                document.removeEventListener('pointerdown', h, !0),
                                document.removeEventListener('click', p, !0)));
                    },
                    getTopOverlayOptions: f,
                }),
                w = Date.now(),
                y = 'undefined' != typeof performance ? performance : null;
            (null == (n = null == y ? void 0 : y.timing) ? void 0 : n.navigationStart) &&
                (w = null == (a = null == performance ? void 0 : performance.timing) ? void 0 : a.navigationStart);
            var C =
                    y && 'function' == typeof y.now
                        ? function () {
                              return y.now();
                          }
                        : 'function' == typeof Date.now
                          ? function () {
                                return Date.now() - w;
                            }
                          : function () {
                                return new Date().getTime() - w;
                            },
                E = 'undefined' != typeof window,
                b = function () {
                    return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
                },
                S = function (e) {
                    var t = e.enabled,
                        r = e.onHeightChange,
                        n = (0, o.__read)((0, c.useState)(E ? b() : void 0), 2),
                        a = n[0],
                        i = n[1],
                        l = (0, c.useCallback)(
                            function () {
                                var e = b();
                                a !== e && (i(b()), r(e));
                            },
                            [a, r],
                        );
                    (0, s.E)(
                        function () {
                            if (t)
                                return (
                                    window.addEventListener('resize', l),
                                    function () {
                                        window.removeEventListener('resize', l);
                                    }
                                );
                        },
                        [l, t],
                    );
                },
                _ = function (e) {
                    var t = e.touchBreakpointWidth,
                        r = void 0 === t ? 520 : t,
                        n = e.platform,
                        a = void 0 === n ? 'auto' : n,
                        i = (0, o.__read)((0, c.useState)(), 2),
                        l = i[0],
                        u = i[1];
                    return (
                        (0, c.useEffect)(
                            function () {
                                if ('auto' !== a) return void u(a);
                                E && u(window.matchMedia('(max-width: ' + r + 'px)').matches ? 'touch' : 'desktop');
                            },
                            [r, a],
                        ),
                        (0, s.E)(
                            function () {
                                if (E && 'auto' === a) {
                                    var e = window.matchMedia('(max-width: ' + r + 'px)');
                                    return (
                                        t(e),
                                        e.addEventListener ? e.addEventListener('change', t) : e.addListener(t),
                                        function () {
                                            e.removeEventListener ? e.removeEventListener('change', t) : e.removeListener(t);
                                        }
                                    );
                                }
                                function t(e) {
                                    e.matches ? u('touch') : u('desktop');
                                }
                            },
                            [l, u, r],
                        ),
                        l
                    );
                },
                k = ['tr', 'am', 'ge'],
                I = ['il'];
            function L(e) {
                var t,
                    r,
                    n,
                    a,
                    l,
                    u,
                    d,
                    f,
                    v,
                    m,
                    h,
                    p,
                    w,
                    y,
                    L,
                    x = e.avatarRef,
                    O = e.avatarSize,
                    P = void 0 === O ? [42, 22] : O,
                    R = e.colorScheme,
                    D = void 0 === R ? 'light' : R,
                    N = e.dialogClassName,
                    U = e.dialogRef,
                    M = e.dir,
                    T = void 0 === M ? 'ltr' : M,
                    H = e.env,
                    j = void 0 === H ? 'prod' : H,
                    B = e.essentialRef,
                    W = e.features,
                    A = e.fetchUserData,
                    Y = e.host,
                    X = e.iframeRef,
                    z = e.lang,
                    J = e.onClose,
                    V = e.onLoad,
                    K = e.onMenuItemClick,
                    q = e.onOpen,
                    Z = e.onThemeChange,
                    F = e.onLocaleChange,
                    $ = e.platform,
                    G = e.preload,
                    Q = void 0 !== G && G,
                    ee = e.project,
                    et = e.queryParams,
                    er = e.dynamicParams,
                    en = e.retpath,
                    ea = e.rpcHandlers,
                    eo = e.theme,
                    ec = e.tld,
                    ei = e.touchBreakpointWidth,
                    es = e.userData,
                    el = e.visible,
                    eu = void 0 !== el && el,
                    ed = (0, c.useRef)({}),
                    ef = (0, c.useRef)(null),
                    ev = (0, c.useRef)(null),
                    em = (0, c.useRef)(null),
                    eh =
                        ((t = void 0 === ec ? 'ru' : ec),
                        (0, c.useMemo)(
                            function () {
                                return k.includes(t) ? 'com.' + t : I.includes(t) ? 'co.' + t : t;
                            },
                            [t],
                        ));
                ((0, i.N)(ef, x || (0, c.createRef)()), (ev = null != U ? U : ev), (em = null != X ? X : em));
                var ep = (0, o.__read)((0, c.useState)(!0), 2),
                    eg = ep[0],
                    ew = ep[1],
                    ey = (0, c.useMemo)(
                        function () {
                            return E ? en || location.href : en;
                        },
                        [en],
                    ),
                    eC = (0, o.__read)((0, c.useState)(Q), 2),
                    eE = eC[0],
                    eb = eC[1],
                    eS = (0, c.useRef)({ colorScheme: D, theme: eo, retpath: ey }),
                    e_ = (0, c.useMemo)(
                        function () {
                            if (Y) return 'https://' + Y;
                            if ('prod_yateam' === j) return 'https://user-id.yandex-team.ru';
                            if (E) {
                                var e = new URL(location.href).searchParams.get('user_id_host');
                                if (e) return 'https://' + e;
                            }
                            return 'https://yandex.' + eh;
                        },
                        [Y, eh, j],
                    ),
                    ek = (0, c.useMemo)(
                        function () {
                            eE ||
                                (eS.current.colorScheme === D && eS.current.theme === eo && eS.current.retpath === ey) ||
                                (eS.current = { colorScheme: D, theme: eo, retpath: ey });
                            var e = new URL('user-id', e_);
                            if (
                                (eS.current.retpath && e.searchParams.set('encodedRetpath', encodeURIComponent(eS.current.retpath)),
                                eS.current.colorScheme && e.searchParams.set('colorScheme', eS.current.colorScheme),
                                eS.current.theme && e.searchParams.set('theme', eS.current.theme),
                                z && e.searchParams.set('l10n', z),
                                Array.isArray(W))
                            ) {
                                var t = W.join(',');
                                e.searchParams.set('exp_flags', t);
                            }
                            for (var r in (ee && e.searchParams.set('project', ee), j && e.searchParams.set('env', j), e.searchParams.set('dir', T), et))
                                e.searchParams.set(r, et[r]);
                            for (var r in er) e.searchParams.set(r, er[r]);
                            return e.toString();
                        },
                        [e_, W, ee, et, er, D, eo, ey, eE, j, T, z],
                    );
                (0, c.useEffect)(
                    function () {
                        !eE && (Q || A) && eb(!0);
                    },
                    [eE, Q, A],
                );
                var eI = _({ platform: $, touchBreakpointWidth: ei }),
                    eL = (0, c.useCallback)(
                        function () {
                            eE || eb(!0);
                        },
                        [eE],
                    ),
                    ex = (0, c.useMemo)(
                        function () {
                            return null === P ? null : 'number' == typeof P ? P : 'touch' === eI ? P[1] : P[0];
                        },
                        [eI, P],
                    ),
                    eO = (0, c.useCallback)(
                        function () {
                            var e;
                            (null == (e = ef.current) || e.focus(), null == J || J());
                        },
                        [J],
                    ),
                    eP = (0, o.__read)((0, c.useState)(), 2),
                    eR = eP[0],
                    eD = eP[1],
                    eN = (0, o.__read)((0, c.useState)(es), 2),
                    eU = eN[0],
                    eM = eN[1];
                (0, c.useEffect)(
                    function () {
                        eM(es);
                    },
                    [es],
                );
                var eT = (0, c.useCallback)(
                    function (e) {
                        if (E) {
                            if ('desktop' === eI) return void eD(e);
                            eD(b());
                        }
                    },
                    [eI],
                );
                S({ enabled: 'touch' === eI, onHeightChange: eT });
                var eH = (0, c.useRef)(),
                    ej = ((n = (r = {
                        loading: eg,
                        iframeRef: em,
                        origin: e_,
                        rpcHandler: (0, c.useCallback)(
                            function (e, t) {
                                var r;
                                switch (e.methodCall) {
                                    case 'onInit':
                                        (A && eM(e.params[0]), null == V || V());
                                        break;
                                    case 'onDataLoad':
                                        var n = ed.current;
                                        if ('number' == typeof n.start && 'number' != typeof n.end && eH.current) {
                                            n.end = C();
                                            var a = n.end - n.start;
                                            eH.current({ methodCall: 'onSendTimeToInteractive', params: [{ delta: a }] });
                                        }
                                    case 'updateUserHeight':
                                        (eT(e.params[0].height), ew(!1));
                                        break;
                                    case 'ITEM_CLICK':
                                        var c = e.params[0];
                                        null == K || K(c.item, c, { onClose: eO });
                                        break;
                                    case 'closeUserID':
                                        null == eO || eO();
                                        break;
                                    case 'updateTheme':
                                        var i = e.params[0].theme;
                                        null == Z || Z(i);
                                        break;
                                    case 'updateLocale':
                                        var s = e.params[0].locale;
                                        null == F || F(s);
                                        break;
                                    default:
                                        if (!(null == ea ? void 0 : ea[e.methodCall])) return;
                                        Promise.resolve(
                                            null == (r = null == ea ? void 0 : ea[e.methodCall]) ? void 0 : r.call.apply(r, (0, o.__spread)([ea], e.params)),
                                        ).then(t);
                                }
                            },
                            [ea, K, eO, Z, F, eT, eM, A, V],
                        ),
                    }).loading),
                    (a = r.iframeRef),
                    (l = r.origin),
                    (u = r.rpcHandler),
                    (d = (0, c.useRef)([])),
                    (f = (0, c.useCallback)(
                        function (e) {
                            var t,
                                r,
                                o = JSON.stringify(e);
                            n ? d.current.push(o) : null == (r = null == (t = a.current) ? void 0 : t.contentWindow) || r.postMessage(o, '*');
                        },
                        [n, a],
                    )),
                    (v = (0, c.useCallback)(
                        function (e) {
                            var t;
                            if (e.origin === l) {
                                try {
                                    t = JSON.parse(e.data);
                                } catch (e) {
                                    return;
                                }
                                t.methodCall &&
                                    (null == u ||
                                        u((0, o.__assign)({}, t), function (e) {
                                            var r;
                                            f({
                                                returnCall: !0,
                                                params: [e],
                                                resultCallbackIndex: (null == (r = t.resultCallbackIndex) ? void 0 : r.__callbackId) || -1,
                                            });
                                        }));
                            }
                        },
                        [l, u, f],
                    )),
                    (0, c.useEffect)(
                        function () {
                            return (
                                window.addEventListener('message', v),
                                function () {
                                    window.removeEventListener('message', v);
                                }
                            );
                        },
                        [v],
                    ),
                    (0, c.useEffect)(
                        function () {
                            a &&
                                !n &&
                                0 !== d.current.length &&
                                (d.current.forEach(function (e) {
                                    var t, r;
                                    null == (r = null == (t = a.current) ? void 0 : t.contentWindow) || r.postMessage(e, '*');
                                }),
                                (d.current = []));
                        },
                        [n, a],
                    ),
                    { sendMessage: f }).sendMessage;
                ((eH.current = ej),
                    (0, c.useEffect)(
                        function () {
                            ej({ methodCall: 'updateRetpath', params: [{ retpath: ey }] });
                        },
                        [ey, ej],
                    ),
                    (0, c.useEffect)(
                        function () {
                            ej({ methodCall: 'onParamsChange', params: [(0, o.__assign)({}, er)] });
                        },
                        [er, ej],
                    ),
                    (0, c.useEffect)(
                        function () {
                            ej({ methodCall: 'updateTheme', params: [{ colorScheme: D, theme: eo }] });
                        },
                        [D, ej, eo],
                    ));
                var eB = (0, c.useCallback)(
                        function (e) {
                            ej({ methodCall: 'focusFirst', params: [{ fromKeyboard: e }] });
                        },
                        [ej],
                    ),
                    eW = (0, c.useCallback)(
                        function () {
                            eu ? (eB(!0), eO()) : (eE || eb(!0), eB(!1), null == q || q());
                        },
                        [eB, q, eE, eu, eO],
                    );
                ((h = (m = {
                    visible: eu,
                    onClose: eO,
                    essentialRefs: (0, c.useMemo)(
                        function () {
                            var e = [ev, ef];
                            return (B && e.push(B), e);
                        },
                        [ev, ef, B],
                    ),
                }).visible),
                    (p = m.onClose),
                    (w = m.essentialRefs),
                    (y = m.unsafe_strategy),
                    ((L = (0, c.useRef)({ onClose: p, refs: w, closeStrategy: void 0 === y ? 'pressdown' : y })).current.onClose = p),
                    (L.current.refs = w),
                    (0, c.useEffect)(
                        function () {
                            if (h) {
                                var e = L.current;
                                return (
                                    g.addOverlay(e),
                                    function () {
                                        g.removeOverlay(e);
                                    }
                                );
                            }
                        },
                        [h],
                    ),
                    (0, s.E)(
                        function () {
                            var e;
                            eu && (null != (e = ed.current).start || (e.start = C()));
                        },
                        [eu],
                    ));
                var eA = { colorScheme: D, height: eR, loading: eg, preload: eE, ref: em, src: ek, width: 'desktop' === eI ? 320 : '100%' },
                    eY = { className: N, colorScheme: D, platform: eI, ref: ev, visible: eu, onClose: eO, loading: eg };
                return {
                    avatarProps: { avatarSize: ex, env: j, onClick: eW, onPointerEnter: eL, platform: eI, ref: ef, retpath: ey, userData: eU, visible: eu, tld: eh },
                    contentProps: eA,
                    dialogProps: eY,
                };
            }
        },
        45954: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => a });
            var n = r(53548);
            function a(e, t) {
                (0, n.useImperativeHandle)(t, function () {
                    return e.current;
                });
            }
        },
        46671: (e, t, r) => {
            'use strict';
            r.d(t, { K: () => o, U: () => c });
            var n = r(53548),
                a = r(45002);
            r(35355);
            var o = (0, a.cn)('UserWidget', 'Content'),
                c = n.forwardRef(function (e, t) {
                    var r = e.loading,
                        a = e.preload,
                        c = e.height,
                        i = e.colorScheme,
                        s = e.className,
                        l = e.src,
                        u = e.width;
                    return n.createElement(
                        'div',
                        { className: o({ loading: r, colorScheme: i }, [s]) },
                        a && n.createElement('iframe', { className: 'UserWidget-Iframe', ref: t, width: u, src: l, height: r ? 300 : c }),
                        r && n.createElement('div', { className: 'UserWidget-Spin' }),
                    );
                });
        },
        67531: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { Dialog: () => n.l }));
            var n = r(28617);
        },
        69629: (e) => {
            var t = Object.prototype.hasOwnProperty;
            function r(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function n(e) {
                var n = [];
                return (function e(a) {
                    if (null === a || 'object' != typeof a) return a;
                    if (-1 !== n.indexOf(a)) return '[Circular]';
                    if ((n.push(a), 'function' == typeof a.toJSON))
                        try {
                            var o = e(a.toJSON());
                            return (n.pop(), o);
                        } catch (e) {
                            return r(e);
                        }
                    if (Array.isArray(a)) {
                        var c = a.map(e);
                        return (n.pop(), c);
                    }
                    var i = Object.keys(a).reduce(function (n, o) {
                        return (
                            (n[o] = e(
                                (function (e, n) {
                                    if (t.call(e, n))
                                        try {
                                            return e[n];
                                        } catch (e) {
                                            return r(e);
                                        }
                                    return e[n];
                                })(a, o),
                            )),
                            n
                        );
                    }, {});
                    return (n.pop(), i);
                })(e);
            }
            ((e.exports = function (e, t, r) {
                return JSON.stringify(n(e), t, r);
            }),
                (e.exports.ensureProperties = n));
        },
        69658: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { User: () => m, UserBase: () => f }));
            var n = r(53548),
                a = r(45002),
                o = r(45954),
                c = r(88092),
                i = function (e, t, r) {
                    return (void 0 === t && (t = '0/0-0'), 'prod_yateam' === e)
                        ? 'https://center.yandex-team.ru/api/v1/user/' + ('0/0-0' === t ? '404' : t) + '/avatar/' + (r ? '85' : '42') + '.jpg'
                        : ('test' !== e ? 'https://avatars.mds.yandex.net' : 'https://avatars.mdst.yandex.net') +
                              '/get-yapic/' +
                              t +
                              '/' +
                              (r ? 'islands-retina-middle' : 'islands-middle');
                };
            r(4847);
            var s = (0, a.cn)('UserID', 'Avatar'),
                l = function (e) {
                    var t,
                        r,
                        a,
                        o,
                        l = e.env,
                        u = e.avatarId,
                        d = e.plus,
                        f = e.child,
                        v = e.colorScheme,
                        m = e.className,
                        h = (0, c.__read)((0, n.useState)(!1), 2),
                        p = h[0],
                        g = h[1],
                        w =
                            ((r = (t = { avatarId: u, env: l }).env),
                            (a = t.avatarId),
                            {
                                src: (o = (0, n.useMemo)(
                                    function () {
                                        return i(r, a, !1);
                                    },
                                    [r, a],
                                )),
                                srcSet:
                                    o +
                                    ' 1x, ' +
                                    (0, n.useMemo)(
                                        function () {
                                            return i(r, a, !0);
                                        },
                                        [r, a],
                                    ) +
                                    ' 2x',
                            }),
                        y = w.src,
                        C = w.srcSet,
                        E = (0, n.useRef)(null);
                    return (
                        (0, n.useEffect)(
                            function () {
                                var e = E.current;
                                window && f && e && g(e.getBoundingClientRect().width <= 36);
                            },
                            [f, E],
                        ),
                        n.createElement(
                            'div',
                            { className: s({ child: f, plus: d, small: p, dark: 'dark' === v }, [m]), ref: E },
                            n.createElement('img', { src: y, className: 'UserID-Avatar-Image', srcSet: C }),
                            f &&
                                n.createElement(
                                    'svg',
                                    { className: 'UserID-Avatar-ChildStroke', xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 300 300' },
                                    n.createElement('path', {
                                        fillRule: 'evenodd',
                                        clipRule: 'evenodd',
                                        d: 'M165.9 37.9822L166.068 38.0049C166.221 38.0257 166.442 38.0562 166.726 38.0968C167.295 38.1778 168.118 38.2987 169.162 38.4618C171.249 38.7878 174.224 39.283 177.813 39.9651C184.975 41.3261 194.666 43.4461 204.678 46.4778C214.632 49.492 225.211 53.4982 233.986 58.7338C242.568 63.8543 250.611 70.8545 253.512 80.3646C262.231 108.946 272.638 153.705 267.746 188.864C263.821 217.084 243.295 239.946 214.374 255.633C185.337 271.383 152.717 277.077 132.993 274.341C113.268 271.605 83.4377 257.247 59.8001 234.191C36.2561 211.225 22.7482 183.642 26.674 155.422C33.0239 109.778 55.8032 71.8059 70.7041 51.2431C76.2121 43.6422 85.9125 39.8089 95.3615 37.7283C105.121 35.5793 116.278 34.95 126.593 35.003C136.965 35.0564 146.789 35.8036 153.998 36.5322C157.61 36.8972 160.584 37.2595 162.664 37.5319C163.704 37.6681 164.522 37.782 165.085 37.8627C165.367 37.903 165.585 37.9351 165.736 37.9575L165.9 37.9822ZM210.975 249.385C238.745 234.322 257.19 213.071 260.694 187.886C265.355 154.381 255.388 110.913 246.701 82.4364C238.203 54.5778 164.895 45.0216 164.895 45.0216C164.895 45.0216 92.1316 33.8026 76.4727 55.4113C61.8934 75.5303 39.8488 112.394 33.7267 156.401C30.2229 181.586 42.1687 207.053 64.7756 229.104C87.5594 251.328 116.05 264.812 133.973 267.298C151.895 269.784 182.987 264.566 210.975 249.385Z',
                                    }),
                                ),
                        )
                    );
                };
            ((l.displayName = 'UserIDAvatar'), r(73616));
            var u = function (e) {
                var t = e.children,
                    r = e.fetchMail,
                    a = e.tld,
                    o = e.showCounter,
                    i = e.counterVariant,
                    s = void 0 === i ? 'number' : i,
                    l = e.colorScheme,
                    u = (0, c.__read)((0, n.useState)(0), 2),
                    d = u[0],
                    f = u[1];
                (0, n.useEffect)(
                    function () {
                        r &&
                            o &&
                            fetch('https://mail.yandex.' + a + '/api/v2/userid/counters?silent', { credentials: 'include' })
                                .then(function (e) {
                                    return e.json();
                                })
                                .then(function (e) {
                                    return f(e.counters.unread);
                                })
                                .catch(function (e) {});
                    },
                    [a, r, o],
                );
                var v = r && d > 0 ? Math.min(d, 99) : void 0,
                    m = !!(r && v && d > v),
                    h = v && o ? '' + v + (m ? '+' : '') : null,
                    p = r || o,
                    g = ['UserID-Badge-Dot', 'UserID-Badge-Dot_colorScheme_' + l, 'UserID-Badge-Dot_variant_' + s].join(' ');
                return n.createElement('div', { className: 'UserID-Badge' }, t, p && n.createElement('div', { className: g }, 'number' === s && h));
            };
            ((u.displayName = 'UserIDBadge'), r(1571));
            var d = (0, a.cn)('UserID', 'Wrapper'),
                f = (0, n.forwardRef)(function (e, t) {
                    var r = e.tld,
                        a = e.tabIndex,
                        c = e.children,
                        i = e.env,
                        s = e.colorScheme,
                        f = e.userData,
                        v = e.onClick,
                        m = e.onPointerEnter,
                        h = e.className,
                        p = e.fetchMail,
                        g = e.showCounter,
                        w = e.counterVariant,
                        y = e.visible,
                        C = e.ariaLabel,
                        E = e.avatarSize,
                        b = e.platform,
                        S = e.beforeAvatar,
                        _ = e.afterAvatar,
                        k = f || {},
                        I = k.child,
                        L = k.plus,
                        x = k.avatarId,
                        O = (0, n.useRef)(null);
                    return (
                        (0, o.N)(O, t),
                        n.createElement(
                            'div',
                            { className: d({ child: I, plus: L, default: !L }, [h]), style: null !== E ? { '--user-id-size': (E || 42) + 'px' } : void 0 },
                            n.createElement(
                                'button',
                                {
                                    'aria-expanded': y,
                                    'aria-haspopup': !0,
                                    'aria-label': C || 'Ваш профиль',
                                    className: 'UserID-Account',
                                    ref: O,
                                    role: 'button',
                                    tabIndex: void 0 === a ? 0 : a,
                                    onClick: v,
                                    onPointerEnter: m,
                                },
                                S,
                                n.createElement(
                                    u,
                                    {
                                        fetchMail: p && 'test' !== i,
                                        counterVariant: w,
                                        tld: void 0 === r ? 'ru' : r,
                                        colorScheme: s,
                                        showCounter: 'touch' !== b && (p || !0 === g),
                                    },
                                    n.createElement(l, { env: i, avatarId: x, plus: L, child: I, colorScheme: s }),
                                ),
                                _,
                            ),
                            c,
                        )
                    );
                });
            f.displayName = 'UserBase';
            var v = r(28617),
                m = (0, r(85720).B)(f, v.l);
        },
        70009: () => {},
        72917: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { useIsomorphicLayoutEffect: () => n.E }));
            var n = r(6260);
        },
        73616: () => {},
        73841: (e, t) => {
            'use strict';
            t.cn = (function (e) {
                function t(t, a, o, c) {
                    var i = a ? r + t + e.e + a : r + t,
                        s = i;
                    if (o) {
                        var l = ' ' + s + e.m;
                        for (var u in o)
                            if (o.hasOwnProperty(u)) {
                                var d = o[u];
                                !0 === d ? (s += l + u) : d && (s += l + u + n + d);
                            }
                    }
                    if (void 0 !== c)
                        for (var f = 0, v = c.length; f < v; f++) {
                            var m = c[f];
                            if (m && 'string' == typeof m.valueOf())
                                for (var h = m.valueOf().split(' '), p = 0; p < h.length; p++) {
                                    var g = h[p];
                                    g !== i && (s += ' ' + g);
                                }
                        }
                    return s;
                }
                var r = e.n || '',
                    n = e.v || e.m;
                return function (e, r) {
                    return function (n, a, o) {
                        return 'string' == typeof n ? (Array.isArray(a) ? t(e, n, void 0, a) : t(e, n, a, o)) : t(e, r, n, a);
                    };
                };
            })({ e: '-', m: '_' });
        },
        78025: (e, t) => {
            'use strict';
            Object.defineProperty(t, '__esModule', { value: !0 });
        },
        84256: (e, t, r) => {
            'use strict';
            Object.defineProperty(t, '__esModule', { value: !0 });
            var n = r(88092);
            (n.__exportStar(r(43738), t),
                n.__exportStar(r(67531), t),
                n.__exportStar(r(78025), t),
                n.__exportStar(r(69658), t),
                n.__exportStar(r(6782), t),
                n.__exportStar(r(97993), t));
        },
        85720: (e, t, r) => {
            'use strict';
            r.d(t, { B: () => i });
            var n = r(88092),
                a = r(53548),
                o = r(46671),
                c = r(45390);
            function i(e, t) {
                var r,
                    i = function (r) {
                        var i = r.onOpen,
                            s = r.onClose,
                            l = (0, n.__read)((0, a.useState)(!1), 2),
                            u = l[0],
                            d = l[1],
                            f = (0, a.useCallback)(
                                function () {
                                    (d(!0), null == i || i());
                                },
                                [d, i],
                            ),
                            v = (0, a.useCallback)(
                                function () {
                                    (d(!1), null == s || s());
                                },
                                [d, s],
                            ),
                            m = (0, c.w)((0, n.__assign)((0, n.__assign)({}, r), { visible: u, onOpen: f, onClose: v })),
                            h = m.avatarProps,
                            p = m.contentProps,
                            g = m.dialogProps;
                        return a.createElement(
                            e,
                            (0, n.__assign)({}, r, h),
                            r.children,
                            a.createElement(t, (0, n.__assign)({}, g, { onClose: v }), a.createElement(o.U, (0, n.__assign)({}, p))),
                        );
                    };
                return ((i.displayName = "'withUserID(" + (null != (r = e.displayName) ? r : e) + ")'"), i);
            }
        },
        94159: (e, t, r) => {
            'use strict';
            r.d(t, { I: () => d });
            var n = r(53548),
                a = r(32384),
                o = r(92009),
                c = r(90796),
                i = r(6890),
                s = r(19025),
                l = r(58096),
                u = r(84429);
            let d = (0, o.n)({ event: 'Screen.ActionPerformed', kind: 'hook', requiredScopes: ['screen'] }, () => {
                let e = (0, n.useContext)(c.I),
                    { hash: t } = (0, s.g)(),
                    { screen: r, tab: o } = (0, l.j)();
                return (0, u.c)((n) => {
                    e &&
                        r &&
                        void 0 !== t &&
                        (0, a.rw)(e, {
                            ...n,
                            hash: t,
                            pageId: r.pageId,
                            pageStyle: r.pageStyle,
                            pagePlacement: r.pagePlacement,
                            skeletonId: r.skeletonId,
                            mainObjectType: r.mainObjectType,
                            mainObjectId: r.mainObjectId,
                            ...(o ?? i.Ve),
                        });
                });
            });
        },
        97993: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { withUserID: () => n.B }));
            var n = r(85720);
        },
    },
]);

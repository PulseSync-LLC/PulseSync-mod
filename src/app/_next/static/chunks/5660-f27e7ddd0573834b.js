(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5660],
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
        11668: (e, t, r) => {
            'use strict';
            r.d(t, { y: () => c });
            var n = r(12540),
                a = r(24767),
                o = r(19696),
                s = r(98742),
                l = r(88800),
                i = { root: '_root_c1tm6_5', text: '_text_c1tm6_17', icon: '_icon_c1tm6_22' },
                c = (e) => {
                    let { className: t, children: r, ...c } = e;
                    return (0, l.jsxs)('div', {
                        className: (0, n.t)(i.root, t),
                        ...(0, s.OZ)(c),
                        children: [
                            (0, l.jsx)(o.t, { variant: 'plus', className: i.icon }),
                            (0, l.jsx)(a.t, { variant: 'div', type: 'controls', weight: 'medium', size: 'm', className: i.text, children: r }),
                        ],
                    });
                };
        },
        11719: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { D: () => n }),
                (function (e) {
                    ((e.ALBUM = 'ALBUM'),
                        (e.WAVE = 'WAVE'),
                        (e.PROMO_LINK = 'PROMO_LINK'),
                        (e.SETTING = 'SETTING'),
                        (e.NON_MUSIC = 'NON_MUSIC'),
                        (e.BACK_TO_MY_WAVE = 'BACK_TO_MY_WAVE'));
                })(n || (n = {})));
        },
        24031: () => {},
        25136: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { lock: () => _, unlock: () => g }));
            var n,
                a = r(41158);
            function o(e) {
                return 'undefined' != typeof window && null != window.navigator && e.test(window.navigator.userAgent);
            }
            function s() {
                return o(/iphone|ipod|ipad/i) || (o(/macintosh/i) && navigator.maxTouchPoints > 1);
            }
            function l(e, t) {
                var r = {};
                for (var n in t) t.hasOwnProperty(n) && (r[n] = e.style[n]);
                for (var n in t) t.hasOwnProperty(n) && (e.style[n] = t[n]);
                return r;
            }
            function i(e) {
                return e === document.body || e === document.documentElement;
            }
            var c = Math.random().toString(36).slice(2),
                u = '__scrollLockState$'.concat(c),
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
            function m(e) {
                1 === e.changedTouches.length &&
                    ((f.scrollable = (function (e) {
                        for (var t; e && ((t = getComputedStyle(e)), !/(auto|scroll)/.test(t.overflow + t.overflowX + t.overflowY));) e = e.parentElement;
                        return e || document.documentElement;
                    })(e.target)),
                    i(f.scrollable) || ((f.lastX = e.changedTouches[0].pageX), (f.lastY = e.changedTouches[0].pageY)));
            }
            function v(e) {
                var t = f.scrollable,
                    r = f.lastX,
                    n = f.lastY;
                if (!(e.changedTouches.length > 1)) {
                    if (!t || i(t)) return void e.preventDefault();
                    var a = e.changedTouches[0].pageX,
                        o = e.changedTouches[0].pageY,
                        s = Math.abs(n - o) > Math.abs(r - a),
                        l = t.scrollTop,
                        c = t.scrollHeight - t.clientHeight,
                        u = t.scrollLeft,
                        d = t.scrollWidth - t.clientWidth,
                        m = !s && ((u <= 0 && a > r) || (u >= d && a < r));
                    (((s && ((l <= 0 && o > n) || (l >= c && o < n))) || m) && e.preventDefault(), (f.lastX = a), (f.lastY = o));
                }
            }
            function h() {
                f.scrollable && (f.scrollable = null);
            }
            function p(e) {
                return e || document.body;
            }
            function _(e) {
                if (a.O) {
                    var t = p(e);
                    (!(function (e) {
                        var t = e[u];
                        if (t) return t.count++;
                        var r = (function (e) {
                                var t,
                                    r = i(e) && window.innerWidth - document.documentElement.clientWidth > 0,
                                    a = e.scrollHeight > e.clientHeight;
                                if (r || a || ((t = getComputedStyle(e).overflowY), /scroll/.test(t))) {
                                    if ('undefined' == typeof document) return 0;
                                    if (void 0 === n) {
                                        var o = document.createElement('div');
                                        ((o.style.width = '100%'), (o.style.height = '200px'));
                                        var s = document.createElement('div');
                                        ((s.style.position = 'absolute'),
                                            (s.style.top = '0'),
                                            (s.style.left = '0'),
                                            (s.style.pointerEvents = 'none'),
                                            (s.style.visibility = 'hidden'),
                                            (s.style.width = '200px'),
                                            (s.style.height = '150px'),
                                            (s.style.overflow = 'hidden'),
                                            s.appendChild(o),
                                            document.body.appendChild(s));
                                        var l = o.offsetWidth;
                                        s.style.overflow = 'scroll';
                                        var c = o.offsetWidth;
                                        (l === c && (c = s.clientWidth), document.body.removeChild(s), (n = l - c));
                                    }
                                    return n;
                                }
                                return 0;
                            })(e),
                            a = parseInt(getComputedStyle(e).getPropertyValue('padding-right'), 10),
                            o = l(e, { paddingRight: ''.concat(a + r, 'px'), overflow: 'hidden', overflowX: 'hidden', overflowY: 'hidden' });
                        e[u] = { initialStyle: o, count: 1 };
                    })(t),
                        s() &&
                            i(t) &&
                            (f.count++,
                            1 === f.count &&
                                ((f.scrollX = window.pageXOffset),
                                (f.scrollY = window.pageYOffset),
                                document.addEventListener('touchstart', m, d),
                                document.addEventListener('touchmove', v, d),
                                document.addEventListener('touchend', h, d))));
                }
            }
            function g(e) {
                if (a.O) {
                    var t = p(e),
                        r = t[u];
                    (r && (r.count--, 0 === r.count) && (l(t, r.initialStyle), delete t[u]),
                        s() &&
                            i(t) &&
                            0 !== f.count &&
                            (f.count--,
                            0 === f.count &&
                                (document.removeEventListener('touchstart', m),
                                document.removeEventListener('touchmove', v),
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
                s = n.__importStar(r(25136));
            t.H = function (e) {
                var t = e.enabled,
                    r = e.containerRef,
                    n = (0, a.useRef)(null),
                    l = (0, a.useRef)(!1);
                ((0, o.useIsomorphicLayoutEffect)(function () {
                    var e = r ? r.current : null;
                    n.current !== e && (t && l.current && (s.unlock(n.current), s.lock(e)), (n.current = e));
                }),
                    (0, o.useIsomorphicLayoutEffect)(
                        function () {
                            if (t)
                                return (
                                    (l.current = !0),
                                    s.lock(n.current),
                                    function () {
                                        ((l.current = !1), s.unlock(n.current));
                                    }
                                );
                        },
                        [t],
                    ));
            };
        },
        28617: (e, t, r) => {
            'use strict';
            r.d(t, { l: () => c });
            var n = r(53548),
                a = r(45002),
                o = r(28396);
            r(24031);
            var s = (0, a.cn)('UserID', 'CloseButton'),
                l = function (e) {
                    var t = e.onClick,
                        r = e.colorScheme;
                    return n.createElement(
                        'button',
                        { className: s({ colorScheme: r }), onClick: t, 'aria-label': 'Закрыть', tabIndex: 1 },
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
            var i = (0, a.cn)('UserWidget', 'Dialog'),
                c = (0, n.forwardRef)(function (e, t) {
                    var r,
                        a,
                        s = e.visible,
                        c = e.loading,
                        u = e.colorScheme,
                        d = e.platform,
                        f = e.onClose,
                        m = e.className;
                    return (
                        (0, o.H)({ enabled: s && 'touch' === d }),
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
                                'aria-busy': c,
                                'aria-modal': 'true',
                                className: i('Dialog', { visible: s, loading: c, colorScheme: u, platform: d }, [m]),
                                ref: t,
                            },
                            c && n.createElement(l, { colorScheme: u, onClick: f }),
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
            r.d(t, { w: () => x });
            var n,
                a,
                o = r(88092),
                s = r(53548),
                l = r(45954),
                i = r(6260),
                c = [],
                u = null,
                d = null;
            function f() {
                return c[c.length - 1];
            }
            function m(e, t, r) {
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
            function v(e) {
                var t = e.key;
                ('Escape' === t || 'Esc' === t) && m(e, 'esc');
            }
            function h(e) {
                ((u = e.target), (d = f()), m(e, 'click', 'pressdown'));
            }
            function p(e) {
                var t = u;
                u = null;
                var r = d;
                ((d = null), e.button > 0 || r !== f() || (t === e.target && m(e, 'click', 'pressup')));
            }
            var _ = Object.freeze({
                    count: function () {
                        return c.length;
                    },
                    addOverlay: function (e) {
                        (0 === c.length &&
                            (document.addEventListener('keyup', v), document.addEventListener('pointerdown', h, !0), document.addEventListener('click', p, !0)),
                            c.push(e));
                    },
                    removeOverlay: function (e) {
                        (c.splice(c.indexOf(e), 1),
                            0 === c.length &&
                                (document.removeEventListener('keyup', v),
                                document.removeEventListener('pointerdown', h, !0),
                                document.removeEventListener('click', p, !0)));
                    },
                    getTopOverlayOptions: f,
                }),
                g = Date.now(),
                w = 'undefined' != typeof performance ? performance : null;
            (null == (n = null == w ? void 0 : w.timing) ? void 0 : n.navigationStart) &&
                (g = null == (a = null == performance ? void 0 : performance.timing) ? void 0 : a.navigationStart);
            var C =
                    w && 'function' == typeof w.now
                        ? function () {
                              return w.now();
                          }
                        : 'function' == typeof Date.now
                          ? function () {
                                return Date.now() - g;
                            }
                          : function () {
                                return new Date().getTime() - g;
                            },
                y = 'undefined' != typeof window,
                E = function () {
                    return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
                },
                b = function (e) {
                    var t = e.enabled,
                        r = e.onHeightChange,
                        n = (0, o.__read)((0, s.useState)(y ? E() : void 0), 2),
                        a = n[0],
                        l = n[1],
                        c = (0, s.useCallback)(
                            function () {
                                var e = E();
                                a !== e && (l(E()), r(e));
                            },
                            [a, r],
                        );
                    (0, i.E)(
                        function () {
                            if (t)
                                return (
                                    window.addEventListener('resize', c),
                                    function () {
                                        window.removeEventListener('resize', c);
                                    }
                                );
                        },
                        [c, t],
                    );
                },
                k = function (e) {
                    var t = e.touchBreakpointWidth,
                        r = void 0 === t ? 520 : t,
                        n = e.platform,
                        a = void 0 === n ? 'auto' : n,
                        l = (0, o.__read)((0, s.useState)(), 2),
                        c = l[0],
                        u = l[1];
                    return (
                        (0, s.useEffect)(
                            function () {
                                if ('auto' !== a) return void u(a);
                                y && u(window.matchMedia('(max-width: ' + r + 'px)').matches ? 'touch' : 'desktop');
                            },
                            [r, a],
                        ),
                        (0, i.E)(
                            function () {
                                if (y && 'auto' === a) {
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
                            [c, u, r],
                        ),
                        c
                    );
                },
                S = ['tr', 'am', 'ge'],
                L = ['il'];
            function x(e) {
                var t,
                    r,
                    n,
                    a,
                    c,
                    u,
                    d,
                    f,
                    m,
                    v,
                    h,
                    p,
                    g,
                    w,
                    x,
                    N = e.avatarRef,
                    O = e.avatarSize,
                    I = void 0 === O ? [42, 22] : O,
                    P = e.colorScheme,
                    M = void 0 === P ? 'light' : P,
                    R = e.dialogClassName,
                    D = e.dialogRef,
                    T = e.dir,
                    U = void 0 === T ? 'ltr' : T,
                    B = e.env,
                    A = void 0 === B ? 'prod' : B,
                    H = e.essentialRef,
                    j = e.features,
                    W = e.fetchUserData,
                    z = e.host,
                    X = e.iframeRef,
                    Y = e.lang,
                    V = e.onClose,
                    K = e.onLoad,
                    F = e.onMenuItemClick,
                    G = e.onOpen,
                    Z = e.onThemeChange,
                    J = e.onLocaleChange,
                    $ = e.platform,
                    q = e.preload,
                    Q = void 0 !== q && q,
                    ee = e.project,
                    et = e.queryParams,
                    er = e.dynamicParams,
                    en = e.retpath,
                    ea = e.rpcHandlers,
                    eo = e.theme,
                    es = e.tld,
                    el = e.touchBreakpointWidth,
                    ei = e.userData,
                    ec = e.visible,
                    eu = void 0 !== ec && ec,
                    ed = (0, s.useRef)({}),
                    ef = (0, s.useRef)(null),
                    em = (0, s.useRef)(null),
                    ev = (0, s.useRef)(null),
                    eh =
                        ((t = void 0 === es ? 'ru' : es),
                        (0, s.useMemo)(
                            function () {
                                return S.includes(t) ? 'com.' + t : L.includes(t) ? 'co.' + t : t;
                            },
                            [t],
                        ));
                ((0, l.N)(ef, N || (0, s.createRef)()), (em = null != D ? D : em), (ev = null != X ? X : ev));
                var ep = (0, o.__read)((0, s.useState)(!0), 2),
                    e_ = ep[0],
                    eg = ep[1],
                    ew = (0, s.useMemo)(
                        function () {
                            return y ? en || location.href : en;
                        },
                        [en],
                    ),
                    eC = (0, o.__read)((0, s.useState)(Q), 2),
                    ey = eC[0],
                    eE = eC[1],
                    eb = (0, s.useRef)({ colorScheme: M, theme: eo, retpath: ew }),
                    ek = (0, s.useMemo)(
                        function () {
                            if (z) return 'https://' + z;
                            if ('prod_yateam' === A) return 'https://user-id.yandex-team.ru';
                            if (y) {
                                var e = new URL(location.href).searchParams.get('user_id_host');
                                if (e) return 'https://' + e;
                            }
                            return 'https://yandex.' + eh;
                        },
                        [z, eh, A],
                    ),
                    eS = (0, s.useMemo)(
                        function () {
                            ey ||
                                (eb.current.colorScheme === M && eb.current.theme === eo && eb.current.retpath === ew) ||
                                (eb.current = { colorScheme: M, theme: eo, retpath: ew });
                            var e = new URL('user-id', ek);
                            if (
                                (eb.current.retpath && e.searchParams.set('encodedRetpath', encodeURIComponent(eb.current.retpath)),
                                eb.current.colorScheme && e.searchParams.set('colorScheme', eb.current.colorScheme),
                                eb.current.theme && e.searchParams.set('theme', eb.current.theme),
                                Y && e.searchParams.set('l10n', Y),
                                Array.isArray(j))
                            ) {
                                var t = j.join(',');
                                e.searchParams.set('exp_flags', t);
                            }
                            for (var r in (ee && e.searchParams.set('project', ee), A && e.searchParams.set('env', A), e.searchParams.set('dir', U), et))
                                e.searchParams.set(r, et[r]);
                            for (var r in er) e.searchParams.set(r, er[r]);
                            return e.toString();
                        },
                        [ek, j, ee, et, er, M, eo, ew, ey, A, U, Y],
                    );
                (0, s.useEffect)(
                    function () {
                        !ey && (Q || W) && eE(!0);
                    },
                    [ey, Q, W],
                );
                var eL = k({ platform: $, touchBreakpointWidth: el }),
                    ex = (0, s.useCallback)(
                        function () {
                            ey || eE(!0);
                        },
                        [ey],
                    ),
                    eN = (0, s.useMemo)(
                        function () {
                            return null === I ? null : 'number' == typeof I ? I : 'touch' === eL ? I[1] : I[0];
                        },
                        [eL, I],
                    ),
                    eO = (0, s.useCallback)(
                        function () {
                            var e;
                            (null == (e = ef.current) || e.focus(), null == V || V());
                        },
                        [V],
                    ),
                    eI = (0, o.__read)((0, s.useState)(), 2),
                    eP = eI[0],
                    eM = eI[1],
                    eR = (0, o.__read)((0, s.useState)(ei), 2),
                    eD = eR[0],
                    eT = eR[1];
                (0, s.useEffect)(
                    function () {
                        eT(ei);
                    },
                    [ei],
                );
                var eU = (0, s.useCallback)(
                    function (e) {
                        if (y) {
                            if ('desktop' === eL) return void eM(e);
                            eM(E());
                        }
                    },
                    [eL],
                );
                b({ enabled: 'touch' === eL, onHeightChange: eU });
                var eB = (0, s.useRef)(),
                    eA = ((n = (r = {
                        loading: e_,
                        iframeRef: ev,
                        origin: ek,
                        rpcHandler: (0, s.useCallback)(
                            function (e, t) {
                                var r;
                                switch (e.methodCall) {
                                    case 'onInit':
                                        (W && eT(e.params[0]), null == K || K());
                                        break;
                                    case 'onDataLoad':
                                        var n = ed.current;
                                        if ('number' == typeof n.start && 'number' != typeof n.end && eB.current) {
                                            n.end = C();
                                            var a = n.end - n.start;
                                            eB.current({ methodCall: 'onSendTimeToInteractive', params: [{ delta: a }] });
                                        }
                                    case 'updateUserHeight':
                                        (eU(e.params[0].height), eg(!1));
                                        break;
                                    case 'ITEM_CLICK':
                                        var s = e.params[0];
                                        null == F || F(s.item, s, { onClose: eO });
                                        break;
                                    case 'closeUserID':
                                        null == eO || eO();
                                        break;
                                    case 'updateTheme':
                                        var l = e.params[0].theme;
                                        null == Z || Z(l);
                                        break;
                                    case 'updateLocale':
                                        var i = e.params[0].locale;
                                        null == J || J(i);
                                        break;
                                    default:
                                        if (!(null == ea ? void 0 : ea[e.methodCall])) return;
                                        Promise.resolve(
                                            null == (r = null == ea ? void 0 : ea[e.methodCall]) ? void 0 : r.call.apply(r, (0, o.__spread)([ea], e.params)),
                                        ).then(t);
                                }
                            },
                            [ea, F, eO, Z, J, eU, eT, W, K],
                        ),
                    }).loading),
                    (a = r.iframeRef),
                    (c = r.origin),
                    (u = r.rpcHandler),
                    (d = (0, s.useRef)([])),
                    (f = (0, s.useCallback)(
                        function (e) {
                            var t,
                                r,
                                o = JSON.stringify(e);
                            n ? d.current.push(o) : null == (r = null == (t = a.current) ? void 0 : t.contentWindow) || r.postMessage(o, '*');
                        },
                        [n, a],
                    )),
                    (m = (0, s.useCallback)(
                        function (e) {
                            var t;
                            if (e.origin === c) {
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
                        [c, u, f],
                    )),
                    (0, s.useEffect)(
                        function () {
                            return (
                                window.addEventListener('message', m),
                                function () {
                                    window.removeEventListener('message', m);
                                }
                            );
                        },
                        [m],
                    ),
                    (0, s.useEffect)(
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
                ((eB.current = eA),
                    (0, s.useEffect)(
                        function () {
                            eA({ methodCall: 'updateRetpath', params: [{ retpath: ew }] });
                        },
                        [ew, eA],
                    ),
                    (0, s.useEffect)(
                        function () {
                            eA({ methodCall: 'onParamsChange', params: [(0, o.__assign)({}, er)] });
                        },
                        [er, eA],
                    ),
                    (0, s.useEffect)(
                        function () {
                            eA({ methodCall: 'updateTheme', params: [{ colorScheme: M, theme: eo }] });
                        },
                        [M, eA, eo],
                    ));
                var eH = (0, s.useCallback)(
                        function (e) {
                            eA({ methodCall: 'focusFirst', params: [{ fromKeyboard: e }] });
                        },
                        [eA],
                    ),
                    ej = (0, s.useCallback)(
                        function () {
                            eu ? (eH(!0), eO()) : (ey || eE(!0), eH(!1), null == G || G());
                        },
                        [eH, G, ey, eu, eO],
                    );
                ((h = (v = {
                    visible: eu,
                    onClose: eO,
                    essentialRefs: (0, s.useMemo)(
                        function () {
                            var e = [em, ef];
                            return (H && e.push(H), e);
                        },
                        [em, ef, H],
                    ),
                }).visible),
                    (p = v.onClose),
                    (g = v.essentialRefs),
                    (w = v.unsafe_strategy),
                    ((x = (0, s.useRef)({ onClose: p, refs: g, closeStrategy: void 0 === w ? 'pressdown' : w })).current.onClose = p),
                    (x.current.refs = g),
                    (0, s.useEffect)(
                        function () {
                            if (h) {
                                var e = x.current;
                                return (
                                    _.addOverlay(e),
                                    function () {
                                        _.removeOverlay(e);
                                    }
                                );
                            }
                        },
                        [h],
                    ),
                    (0, i.E)(
                        function () {
                            var e;
                            eu && (null != (e = ed.current).start || (e.start = C()));
                        },
                        [eu],
                    ));
                var eW = { colorScheme: M, height: eP, loading: e_, preload: ey, ref: ev, src: eS, width: 'desktop' === eL ? 320 : '100%' },
                    ez = { className: R, colorScheme: M, platform: eL, ref: em, visible: eu, onClose: eO, loading: e_ };
                return {
                    avatarProps: { avatarSize: eN, env: A, onClick: ej, onPointerEnter: ex, platform: eL, ref: ef, retpath: ew, userData: eD, visible: eu, tld: eh },
                    contentProps: eW,
                    dialogProps: ez,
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
            r.d(t, { K: () => o, U: () => s });
            var n = r(53548),
                a = r(45002);
            r(35355);
            var o = (0, a.cn)('UserWidget', 'Content'),
                s = n.forwardRef(function (e, t) {
                    var r = e.loading,
                        a = e.preload,
                        s = e.height,
                        l = e.colorScheme,
                        i = e.className,
                        c = e.src,
                        u = e.width;
                    return n.createElement(
                        'div',
                        { className: o({ loading: r, colorScheme: l }, [i]) },
                        a && n.createElement('iframe', { className: 'UserWidget-Iframe', ref: t, width: u, src: c, height: r ? 300 : s }),
                        r && n.createElement('div', { className: 'UserWidget-Spin' }),
                    );
                });
        },
        51096: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { y: () => n }),
                (function (e) {
                    ((e.DEFAULT = 'DEFAULT'), (e.CONTROL = 'CONTROL'), (e.CONTROL_ACCENT = 'CONTROL_ACCENT'), (e.MULTIVIBE = 'MULTIVIBE'), (e.PROMO = 'PROMO'));
                })(n || (n = {})));
        },
        67531: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { Dialog: () => n.l }));
            var n = r(28617);
        },
        69658: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { User: () => v, UserBase: () => f }));
            var n = r(53548),
                a = r(45002),
                o = r(45954),
                s = r(88092),
                l = function (e, t, r) {
                    return (void 0 === t && (t = '0/0-0'), 'prod_yateam' === e)
                        ? 'https://center.yandex-team.ru/api/v1/user/' + ('0/0-0' === t ? '404' : t) + '/avatar/' + (r ? '85' : '42') + '.jpg'
                        : ('test' !== e ? 'https://avatars.mds.yandex.net' : 'https://avatars.mdst.yandex.net') +
                              '/get-yapic/' +
                              t +
                              '/' +
                              (r ? 'islands-retina-middle' : 'islands-middle');
                };
            r(4847);
            var i = (0, a.cn)('UserID', 'Avatar'),
                c = function (e) {
                    var t,
                        r,
                        a,
                        o,
                        c = e.env,
                        u = e.avatarId,
                        d = e.plus,
                        f = e.child,
                        m = e.colorScheme,
                        v = e.className,
                        h = (0, s.__read)((0, n.useState)(!1), 2),
                        p = h[0],
                        _ = h[1],
                        g =
                            ((r = (t = { avatarId: u, env: c }).env),
                            (a = t.avatarId),
                            {
                                src: (o = (0, n.useMemo)(
                                    function () {
                                        return l(r, a, !1);
                                    },
                                    [r, a],
                                )),
                                srcSet:
                                    o +
                                    ' 1x, ' +
                                    (0, n.useMemo)(
                                        function () {
                                            return l(r, a, !0);
                                        },
                                        [r, a],
                                    ) +
                                    ' 2x',
                            }),
                        w = g.src,
                        C = g.srcSet,
                        y = (0, n.useRef)(null);
                    return (
                        (0, n.useEffect)(
                            function () {
                                var e = y.current;
                                window && f && e && _(e.getBoundingClientRect().width <= 36);
                            },
                            [f, y],
                        ),
                        n.createElement(
                            'div',
                            { className: i({ child: f, plus: d, small: p, dark: 'dark' === m }, [v]), ref: y },
                            n.createElement('img', { src: w, className: 'UserID-Avatar-Image', srcSet: C }),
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
            ((c.displayName = 'UserIDAvatar'), r(73616));
            var u = function (e) {
                var t = e.children,
                    r = e.fetchMail,
                    a = e.tld,
                    o = e.showCounter,
                    l = e.counterVariant,
                    i = void 0 === l ? 'number' : l,
                    c = e.colorScheme,
                    u = (0, s.__read)((0, n.useState)(0), 2),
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
                var m = r && d > 0 ? Math.min(d, 99) : void 0,
                    v = !!(r && m && d > m),
                    h = m && o ? '' + m + (v ? '+' : '') : null,
                    p = r || o,
                    _ = ['UserID-Badge-Dot', 'UserID-Badge-Dot_colorScheme_' + c, 'UserID-Badge-Dot_variant_' + i].join(' ');
                return n.createElement('div', { className: 'UserID-Badge' }, t, p && n.createElement('div', { className: _ }, 'number' === i && h));
            };
            ((u.displayName = 'UserIDBadge'), r(1571));
            var d = (0, a.cn)('UserID', 'Wrapper'),
                f = (0, n.forwardRef)(function (e, t) {
                    var r = e.tld,
                        a = e.tabIndex,
                        s = e.children,
                        l = e.env,
                        i = e.colorScheme,
                        f = e.userData,
                        m = e.onClick,
                        v = e.onPointerEnter,
                        h = e.className,
                        p = e.fetchMail,
                        _ = e.showCounter,
                        g = e.counterVariant,
                        w = e.visible,
                        C = e.ariaLabel,
                        y = e.avatarSize,
                        E = e.platform,
                        b = e.beforeAvatar,
                        k = e.afterAvatar,
                        S = f || {},
                        L = S.child,
                        x = S.plus,
                        N = S.avatarId,
                        O = (0, n.useRef)(null);
                    return (
                        (0, o.N)(O, t),
                        n.createElement(
                            'div',
                            { className: d({ child: L, plus: x, default: !x }, [h]), style: null !== y ? { '--user-id-size': (y || 42) + 'px' } : void 0 },
                            n.createElement(
                                'button',
                                {
                                    'aria-expanded': w,
                                    'aria-haspopup': !0,
                                    'aria-label': C || 'Ваш профиль',
                                    className: 'UserID-Account',
                                    ref: O,
                                    role: 'button',
                                    tabIndex: void 0 === a ? 0 : a,
                                    onClick: m,
                                    onPointerEnter: v,
                                },
                                b,
                                n.createElement(
                                    u,
                                    {
                                        fetchMail: p && 'test' !== l,
                                        counterVariant: g,
                                        tld: void 0 === r ? 'ru' : r,
                                        colorScheme: i,
                                        showCounter: 'touch' !== E && (p || !0 === _),
                                    },
                                    n.createElement(c, { env: l, avatarId: N, plus: x, child: L, colorScheme: i }),
                                ),
                                k,
                            ),
                            s,
                        )
                    );
                });
            f.displayName = 'UserBase';
            var m = r(28617),
                v = (0, r(85720).B)(f, m.l);
        },
        70009: () => {},
        72917: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { useIsomorphicLayoutEffect: () => n.E }));
            var n = r(6260);
        },
        73123: (e, t, r) => {
            'use strict';
            var n;
            (r.d(t, { Q: () => n }),
                (function (e) {
                    ((e.StreamPause = 'streamPause'), (e.StreamPlay = 'streamPlay'), (e.TimestampLike = 'timestampLike'), (e.TimestampDislike = 'timestampDislike'));
                })(n || (n = {})));
        },
        73616: () => {},
        73841: (e, t) => {
            'use strict';
            t.cn = (function (e) {
                function t(t, a, o, s) {
                    var l = a ? r + t + e.e + a : r + t,
                        i = l;
                    if (o) {
                        var c = ' ' + i + e.m;
                        for (var u in o)
                            if (o.hasOwnProperty(u)) {
                                var d = o[u];
                                !0 === d ? (i += c + u) : d && (i += c + u + n + d);
                            }
                    }
                    if (void 0 !== s)
                        for (var f = 0, m = s.length; f < m; f++) {
                            var v = s[f];
                            if (v && 'string' == typeof v.valueOf())
                                for (var h = v.valueOf().split(' '), p = 0; p < h.length; p++) {
                                    var _ = h[p];
                                    _ !== l && (i += ' ' + _);
                                }
                        }
                    return i;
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
            r.d(t, { B: () => l });
            var n = r(88092),
                a = r(53548),
                o = r(46671),
                s = r(45390);
            function l(e, t) {
                var r,
                    l = function (r) {
                        var l = r.onOpen,
                            i = r.onClose,
                            c = (0, n.__read)((0, a.useState)(!1), 2),
                            u = c[0],
                            d = c[1],
                            f = (0, a.useCallback)(
                                function () {
                                    (d(!0), null == l || l());
                                },
                                [d, l],
                            ),
                            m = (0, a.useCallback)(
                                function () {
                                    (d(!1), null == i || i());
                                },
                                [d, i],
                            ),
                            v = (0, s.w)((0, n.__assign)((0, n.__assign)({}, r), { visible: u, onOpen: f, onClose: m })),
                            h = v.avatarProps,
                            p = v.contentProps,
                            _ = v.dialogProps;
                        return a.createElement(
                            e,
                            (0, n.__assign)({}, r, h),
                            r.children,
                            a.createElement(t, (0, n.__assign)({}, _, { onClose: m }), a.createElement(o.U, (0, n.__assign)({}, p))),
                        );
                    };
                return ((l.displayName = "'withUserID(" + (null != (r = e.displayName) ? r : e) + ")'"), l);
            }
        },
        85873: (e, t, r) => {
            'use strict';
            r.d(t, { a: () => m });
            var n = r(12540),
                a = r(5298),
                o = r(31006),
                s = r(19696),
                l = r(97674),
                i = r(20329),
                c = r(53548),
                u = r(88800),
                d = r(87819),
                f = {
                    root: '_root_kr523_1',
                    root_withBlackShadow: '_root_withBlackShadow_kr523_13',
                    root_placement_default: '_root_placement_default_kr523_16',
                    root_placement_center: '_root_placement_center_kr523_19',
                    root_placement_right: '_root_placement_right_kr523_23',
                    root_size_default: '_root_size_default_kr523_26',
                    root_size_fitContent: '_root_size_fitContent_kr523_26',
                    root_size_fullscreen: '_root_size_fullscreen_kr523_37',
                    overlay: '_overlay_kr523_45',
                    overlay_transparent: '_overlay_transparent_kr523_48',
                    overlay_full: '_overlay_full_kr523_51',
                    header: '_header_kr523_55',
                    title: '_title_kr523_65',
                    closeButton: '_closeButton_kr523_70',
                    content: '_content_kr523_75',
                    content_withHeader: '_content_withHeader_kr523_78',
                },
                m = (e) => {
                    let {
                            initialOpen: t = !1,
                            open: r,
                            onOpenChange: m,
                            children: v,
                            className: h,
                            labelClose: p,
                            onClose: _,
                            placement: g = 'default',
                            size: w = 'default',
                            title: C,
                            header: y,
                            showHeader: E = !0,
                            headerClassName: b,
                            style: k,
                            contentClassName: S,
                            overlayClassName: L,
                            portalNode: x,
                            closeOnOutsidePress: N = !0,
                            withOverlay: O = !0,
                            withAnimation: I = !0,
                            closeButtonProps: P,
                            closeButtonDataTestId: M,
                            containerProps: R,
                            titleDataTestId: D,
                            escapeKey: T = !0,
                            lockScroll: U = !0,
                            overlayColor: B = 'transparent',
                            isMobile: A,
                            disableFocusTrap: H = !1,
                            disableGuards: j = !1,
                            restoreFocus: W = !0,
                            enableSwipe: z = !1,
                            swipableProps: X = {},
                            transitionDuration: Y = 300,
                            customCloseButton: V,
                            ...K
                        } = e,
                        [F, G] = (0, c.useState)(t),
                        Z = (0, c.useRef)(null),
                        J = null != r ? r : F,
                        { context: $, refs: q } = (0, d.we)({ open: J, onOpenChange: null != m ? m : G }),
                        { handlers: Q } = (({ ref: e, swipeableProps: t = {}, onClose: r, disableSwipe: n, placement: a, threshold: o }) => {
                            let s = (0, c.useMemo)(() => {
                                switch (a) {
                                    case 'default':
                                    default:
                                        return i.t.BOTTOM;
                                    case 'right':
                                        return i.t.RIGHT;
                                }
                            }, [a]);
                            return (0, i.n)({ ref: e, swipeableProps: t, onClose: r, disableSwipe: n, placement: s, threshold: o });
                        })({ ref: q.floating, onClose: _, placement: g, disableSwipe: !z || !A || 'center' === g, swipeableProps: { ...X, preventScrollOnSwipe: z } }),
                        ee = (0, d.SV)([q.setFloating, null == Q ? void 0 : Q.ref]),
                        et = (0, d.It)($),
                        er = (0, d.s9)($, { outsidePressEvent: 'mousedown', outsidePress: N, escapeKey: T }),
                        en = (0, d.kp)($),
                        { getFloatingProps: ea } = (0, d.bv)([et, er, en]),
                        { status: eo } = (0, d.$X)($),
                        [es, el] = (() => {
                            switch (g) {
                                case 'default':
                                    return ['translate(-50%, 10%)', 'translate(-50%, 0)'];
                                case 'center':
                                    return ['translate(-50%, -40%)', 'translate(-50%, -50%)'];
                                case 'right':
                                    return 'u' > typeof document && 'rtl' === document.dir ? ['translateX(-5%)', 'translateX(0)'] : ['translateX(5%)', 'translateX(0)'];
                            }
                        })(),
                        { isMounted: ei, styles: ec } = (0, d.DL)($, { initial: { opacity: 0, transform: es }, open: { opacity: 1, transform: el }, duration: Y }),
                        eu = (0, c.useMemo)(() => {
                            var e;
                            return {
                                ...k,
                                '--header-height': Z.current ? ''.concat(null == (e = Z.current) ? void 0 : e.clientHeight, 'px') : 0,
                                ...(I ? ec : {}),
                                ...(A && (J || 'close' === eo) && 'center' !== g ? { insetInline: 0, insetBlockEnd: 0, transform: 'none' } : {}),
                                onMouseDown: null == Q ? void 0 : Q.onMouseDown,
                            };
                        }, [k, I, ec, J, null == Q ? void 0 : Q.onMouseDown, A, eo, g]),
                        ed = (0, c.useCallback)((e) => {
                            e.stopPropagation();
                        }, []);
                    return ei
                        ? (0, u.jsxs)(d.XF, {
                              root: null != x ? x : void 0,
                              children: [
                                  O && (0, u.jsx)(d.zR, { className: (0, n.t)(f.overlay, L, f['overlay_'.concat(B)]), onClick: ed }),
                                  (0, u.jsx)(d.s3, {
                                      context: $,
                                      guards: !j,
                                      modal: !H,
                                      returnFocus: W,
                                      children: (0, u.jsx)(a.t, {
                                          enabled: U && J,
                                          children: (0, u.jsxs)('div', {
                                              ...K,
                                              ref: ee,
                                              ...ea(),
                                              'aria-modal': !H,
                                              style: eu,
                                              className: (0, n.t)(
                                                  f.root,
                                                  f['root_size_'.concat(w)],
                                                  f['root_placement_'.concat(g)],
                                                  { [f.root_withBlackShadow]: O && 'full' === B },
                                                  h,
                                              ),
                                              ...R,
                                              children: [
                                                  E &&
                                                      (0, u.jsxs)('header', {
                                                          className: (0, n.t)(f.header, b),
                                                          ref: Z,
                                                          children: [
                                                              C && (0, u.jsx)(l.t, { className: f.title, variant: 'h3', 'data-test-id': D, children: C }),
                                                              y,
                                                              null != V
                                                                  ? V
                                                                  : (0, u.jsx)(o.t, {
                                                                        radius: 'round',
                                                                        size: 'xxs',
                                                                        icon: (0, u.jsx)(s.t, { variant: 'close', size: 'xxs' }),
                                                                        onClick: _,
                                                                        'aria-label': p,
                                                                        className: f.closeButton,
                                                                        'data-test-id': M,
                                                                        ...P,
                                                                        color: 'secondary',
                                                                    }),
                                                          ],
                                                      }),
                                                  (0, u.jsx)('div', { className: (0, n.t)(f.content, { [f.content_withHeader]: E }, S), children: v }),
                                              ],
                                          }),
                                      }),
                                  }),
                              ],
                          })
                        : null;
                };
        },
        97993: (e, t, r) => {
            'use strict';
            (r.r(t), r.d(t, { withUserID: () => n.B }));
            var n = r(85720);
        },
        // for PulseSync: BEGIN native addon modal host and form fields
        9958931: (e, t, r) => {
            'use strict';
            r.d(t, { AddonModalHost: () => AddonModalHost, NativeField: () => NativeField });
            const React = r(53548);
            const pulseSyncNativeModalStyles = {
                root: 'EditContentModal_root__spGT4',
                modalContent: 'EditContentModal_modalContent__uk5Di',
                header: 'EditContentModal_header__F6BJQ',
                title: 'EditContentModal_title__OFu19',
                content: 'EditContentModal_content__6yEGM',
                field: 'EditContentModal_field__rexIL',
                label: 'EditContentModal_label__Cf3Kp',
                input: 'EditContentModal_input__8O8GH',
                input_error: 'EditContentModal_input_error__fxTOr',
                buttons: 'EditContentModal_buttons__bHzfS',
                button: 'EditContentModal_button__usS1Z',
            };
            function NativeField({ field, value, onChange, id, error }) {
                const css = pulseSyncNativeModalStyles,
                    Caption = r(24767).t;
                const common = {
                    id,
                    disabled: field.disabled,
                    'aria-labelledby': `${id}-label`,
                    'aria-describedby': error ? `${id}-error` : undefined,
                    'aria-invalid': Boolean(error),
                    'aria-required': field.required,
                };
                let control;
                if (field.type === 'text') {
                    control = React.createElement(r(88623).t, {
                        ...common,
                        type: 'text',
                        name: field.name,
                        value,
                        placeholder: field.placeholder,
                        required: field.required,
                        minLength: field.minLength,
                        maxLength: field.maxLength,
                        containerClassName: [css.input, error && css.input_error].filter(Boolean).join(' '),
                        onChange: (event) => onChange(event.target.value),
                    });
                } else if (field.type === 'switch') {
                    control = React.createElement(r(3583).l, {
                        ...common,
                        type: 'button',
                        isChecked: value,
                        onChange,
                    });
                } else if (field.type === 'slider') {
                    const min = field.min ?? 0,
                        max = field.max ?? 100;
                    control = React.createElement(r(41994).A, {
                        ...common,
                        name: field.name,
                        min: 0,
                        maxValue: max - min,
                        step: field.step ?? 1,
                        value: value - min,
                        secondaryValue: max - min,
                        showThumbVariant: 'always',
                        thumbSize: 'm',
                        'aria-valuemin': min,
                        'aria-valuemax': max,
                        'aria-valuenow': value,
                        'aria-valuetext': String(value),
                        onChange: (next) => onChange(Math.min(max, Math.max(min, next + min))),
                    });
                } else if (field.type === 'select') {
                    const dropdown = r(36070),
                        selected = field.options.findIndex((option) => option.value === value);
                    control = React.createElement(dropdown.m, {
                        isDisabled: field.disabled,
                        defaultValue: selected < 0 ? undefined : `${id}-option-${selected}`,
                        onSelect: (option) => onChange(option.value),
                        reference: React.createElement(
                            r(31006).t,
                            {
                                ...common,
                                type: 'button',
                                size: 'm',
                                radius: 'm',
                            },
                            selected < 0 ? 'Выбрать' : field.options[selected].label,
                        ),
                        children: field.options.map((option, index) =>
                            React.createElement(dropdown.c, {
                                key: option.value,
                                id: `${id}-option-${index}`,
                                value: option.value,
                                label: option.label,
                                type: 'button',
                            }),
                        ),
                    });
                }
                const isSwitch = field.type === 'switch',
                    isSlider = field.type === 'slider';
                const label = React.createElement(
                    Caption,
                    {
                        id: `${id}-label`,
                        variant: isSwitch ? 'div' : 'label',
                        htmlFor: isSwitch ? undefined : id,
                        size: 'm',
                        className: css.label,
                        style:
                            isSwitch || isSlider
                                ? {
                                      marginBlockEnd: 0,
                                      overflowWrap: 'anywhere',
                                      minWidth: 0,
                                  }
                                : undefined,
                    },
                    field.label,
                );
                const heading = isSlider
                    ? React.createElement(
                          'div',
                          {
                              style: {
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: 'var(--ym-spacer-size-m)',
                              },
                          },
                          label,
                          React.createElement(
                              Caption,
                              {
                                  variant: 'span',
                                  size: 'm',
                                  className: css.title,
                                  style: {
                                      flexShrink: 0,
                                      fontVariantNumeric: 'tabular-nums',
                                  },
                              },
                              Number(value.toPrecision(12)),
                          ),
                      )
                    : label;
                return React.createElement(
                    'div',
                    {
                        className: css.field,
                        style: isSwitch
                            ? {
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0, 1fr) auto',
                                  alignItems: 'center',
                                  columnGap: 'var(--ym-spacer-size-m)',
                                  rowGap: 'var(--ym-spacer-size-xs)',
                              }
                            : isSlider
                              ? {
                                    display: 'grid',
                                    gap: 'var(--ym-spacer-size-m)',
                                }
                              : undefined,
                    },
                    heading,
                    control,
                    error &&
                        React.createElement(
                            Caption,
                            {
                                id: `${id}-error`,
                                variant: 'div',
                                size: 's',
                                role: 'alert',
                                style: isSwitch
                                    ? {
                                          gridColumn: '1 / -1',
                                      }
                                    : undefined,
                            },
                            error,
                        ),
                );
            }
            function NativeModalTrack({ item }) {
                const Image = r(74402)._,
                    Caption = r(24767).t;
                return React.createElement(
                    'div',
                    {
                        id: `${item.id}-message`,
                        style: {
                            display: 'grid',
                            gridTemplateColumns: '48px minmax(0, 1fr)',
                            alignItems: 'center',
                            gap: 'var(--ym-spacer-size-m)',
                        },
                    },
                    React.createElement(
                        'div',
                        {
                            'aria-hidden': true,
                            style: { inlineSize: 48, blockSize: 48, overflow: 'hidden', borderRadius: 'var(--ym-radius-size-s)' },
                        },
                        React.createElement(Image, {
                            src: item.track.coverUri,
                            size: 100,
                            fit: 'cover',
                            withAvatarReplace: true,
                            fallbackIconSize: 's',
                        }),
                    ),
                    React.createElement(
                        'div',
                        { style: { minWidth: 0, overflowWrap: 'anywhere' } },
                        React.createElement(Caption, { variant: 'div', type: 'text', size: 'm', weight: 'medium', lineClamp: 2 }, item.message),
                        item.track.artists &&
                            React.createElement(
                                Caption,
                                {
                                    variant: 'div',
                                    type: 'text',
                                    size: 's',
                                    lineClamp: 2,
                                    style: { color: 'var(--ym-controls-color-secondary-text-enabled)' },
                                },
                                item.track.artists,
                            ),
                    ),
                );
            }
            function AddonModalHost({ modal }) {
                const previous = React.useRef();
                if (modal) previous.current = modal;
                const item = modal ?? previous.current;
                if (!item) return null;
                const css = pulseSyncNativeModalStyles,
                    Button = r(31006).t,
                    Caption = r(24767).t;
                const close = () => item.respond(false);
                return React.createElement(r(85873).a, {
                    open: Boolean(modal),
                    onOpenChange: (open) => {
                        if (!open) close();
                    },
                    onClose: close,
                    header: React.createElement(
                        r(97674).t,
                        {
                            id: `${item.id}-title`,
                            variant: 'h3',
                            size: 'm',
                            style: { overflowWrap: 'anywhere' },
                        },
                        item.title,
                    ),
                    labelClose: 'Закрыть',
                    className: css.root,
                    headerClassName: css.header,
                    contentClassName: css.modalContent,
                    size: 'fitContent',
                    placement: 'center',
                    overlayColor: 'full',
                    containerProps: {
                        'aria-labelledby': `${item.id}-title`,
                        'aria-describedby': `${item.id}-message`,
                        'data-pulsesync-addon-modal': '',
                    },
                    children: React.createElement(
                        item.kind === 'form' ? 'form' : 'div',
                        {
                            className: css.content,
                            ...(item.kind === 'form'
                                ? {
                                      noValidate: true,
                                      onSubmit: (event) => {
                                          event.preventDefault();
                                          item.respond(true);
                                      },
                                  }
                                : {}),
                        },
                        item.track
                            ? React.createElement(NativeModalTrack, { item })
                            : React.createElement(
                                  Caption,
                                  {
                                      id: `${item.id}-message`,
                                      className: css.field,
                                      variant: 'div',
                                      type: 'text',
                                      size: 'm',
                                      weight: 'normal',
                                      style: {
                                          whiteSpace: 'pre-wrap',
                                          overflowWrap: 'anywhere',
                                      },
                                  },
                                  item.message,
                              ),
                        item.fields?.map((field) =>
                            React.createElement(NativeField, {
                                key: field.name,
                                field,
                                id: `${item.id}-${field.name}`,
                                value: item.values[field.name],
                                error: item.errors?.[field.name],
                                onChange: (value) => item.change(field.name, value),
                            }),
                        ),
                        React.createElement(
                            'div',
                            {
                                className: css.buttons,
                            },
                            item.kind !== 'alert' &&
                                React.createElement(
                                    Button,
                                    {
                                        type: 'button',
                                        radius: 'xxxl',
                                        color: 'secondary',
                                        size: 'm',
                                        className: css.button,
                                        onClick: close,
                                    },
                                    item.cancelLabel,
                                ),
                            React.createElement(
                                Button,
                                {
                                    type: item.kind === 'form' ? 'submit' : 'button',
                                    radius: 'xxxl',
                                    color: 'primary',
                                    size: 'm',
                                    className: css.button,
                                    onClick: item.kind === 'form' ? undefined : () => item.respond(true),
                                },
                                item.confirmLabel,
                            ),
                        ),
                    ),
                });
            }
        },
        // for PulseSync: END native addon modal host and form fields
    },
]);

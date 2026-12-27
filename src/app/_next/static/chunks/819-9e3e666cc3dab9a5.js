'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [819],
    {
        16818: (e, t, r) => {
            r.d(t, { Y: () => i });
            var l = r(53647),
                n = r(4086),
                o = r(41928),
                s = r(65523),
                g = r(57448);
            let i = () => {
                let e = (0, o.N)(),
                    t = e.get(n.oo),
                    r = e.get(n.QG),
                    i = e.get(n.uM),
                    u = e.get(n.ff),
                    a = e.get(n.V4),
                    c = e.get(n.P0),
                    f = (0, g.f)(),
                    h = (0, s.U)(),
                    v = (0, o.N)().get(n.TK),
                    d = e.get(n.ni),
                    p = e.get(n.RD),
                    y = new l.si(),
                    w = new l.fW();
                return {
                    ...f,
                    acqOffers: i,
                    disclaimerDictionary: u,
                    logger: h,
                    modelActionsLogger: v,
                    localStorage: y,
                    sessionStorage: w,
                    containerStorage: t,
                    authorization: r,
                    config: a,
                    clientSafeConfig: c,
                    landingSdk: d,
                    tagSandbox: p,
                };
            };
        },
        53647: (e, t, r) => {
            r.d(t, { V8: () => o, si: () => g, fW: () => f, MJ: () => c, jU: () => v, Bx: () => h });
            var l = r(77451);
            function n(e) {
                if (!e) return null;
                try {
                    return JSON.parse(e);
                } catch (e) {
                    return (console.error(e), null);
                }
            }
            class o {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                    try {
                        let s = (0, l.Jt)(e);
                        if (t) {
                            var r, o;
                            return null != (o = null == (r = n(s)) ? void 0 : r.value) ? o : null;
                        }
                        return null != s ? s : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    let n = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3];
                    try {
                        let o = n ? JSON.stringify({ value: t }) : t;
                        (0, l.hZ)(e, o, r);
                    } catch (e) {
                        console.error(e);
                    }
                }
                has(e) {
                    return null !== this.get(e, !1);
                }
                remove(e) {
                    try {
                        (0, l.TF)(e);
                    } catch (e) {}
                }
            }
            function s(e) {
                try {
                    var t;
                    return null != (t = window[e]) ? t : null;
                } catch (e) {
                    return null;
                }
            }
            class g {
                get(e) {
                    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                        r = s('localStorage');
                    if (!r) return null;
                    try {
                        var l;
                        let o = r.getItem(e) || void 0;
                        if (!t) return o;
                        let s = n(o);
                        if (!s) return null;
                        let g = null != (l = null == s ? void 0 : s.value) ? l : null;
                        if ((null == s ? void 0 : s.expires) && Date.now() > new Date(s.expires).getTime()) return (this.remove(e), null);
                        return g;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t, r) {
                    if ('number' == typeof (null == r ? void 0 : r.expires)) {
                        let e = new Date();
                        (e.setMilliseconds(e.getMilliseconds() + 864e5 * r.expires), (r.expires = e));
                    }
                    let l = s('localStorage');
                    if (l)
                        try {
                            l.setItem(e, JSON.stringify({ value: t, ...r }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = s('localStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            var i = r(9519),
                u = r(39499);
            class a extends u.t {
                constructor(e, t, { code: r = 'E_STORAGE', ...l } = {}) {
                    (super('There is no '.concat(t, ' storage on the ').concat(e, ' platform'), { code: r, ...l }),
                        (0, i._)(this, 'name', 'Storage Exception'),
                        Object.setPrototypeOf(this, a.prototype));
                }
            }
            class c {
                get(e) {
                    throw new a(this.platform, this.type);
                }
                set(e, t, r) {
                    throw new a(this.platform, this.type);
                }
                has(e) {
                    throw new a(this.platform, this.type);
                }
                remove(e) {
                    throw new a(this.platform, this.type);
                }
                constructor(e, t) {
                    ((0, i._)(this, 'platform', ''), (0, i._)(this, 'type', ''), (this.platform = e), (this.type = t));
                }
            }
            class f {
                get(e) {
                    let t = s('sessionStorage');
                    if (!t) return null;
                    try {
                        var r, l, o;
                        let s = null != (l = t.getItem(e)) ? l : void 0;
                        return null != (o = null == (r = n(s)) ? void 0 : r.value) ? o : null;
                    } catch (e) {
                        return null;
                    }
                }
                set(e, t) {
                    let r = s('sessionStorage');
                    if (r)
                        try {
                            r.setItem(e, JSON.stringify({ value: t }));
                        } catch (e) {}
                }
                has(e) {
                    return null !== this.get(e);
                }
                remove(e) {
                    let t = s('sessionStorage');
                    if (t)
                        try {
                            t.removeItem(e);
                        } catch (e) {}
                }
            }
            function h(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                Array.isArray(t) &&
                    t.forEach((t) => {
                        let r = 'object' != typeof t ? t : t.name,
                            l = 'object' != typeof t ? { expires: 365 } : t.options || { expires: 365 },
                            n = e.get(r);
                        null != n && e.set(r, n, l);
                    });
            }
            function v(e) {
                let { name: t, group: r, value: l } = e;
                return l && 0 !== Object.keys(l).length
                    ? l.title
                        ? { [t]: { group: r, value: { ...l, title: r } } }
                        : { [t]: { group: r, value: { title: r, value: l } } }
                    : { [t]: { group: r, value: { title: r } } };
            }
        },
        57448: (e, t, r) => {
            r.d(t, { f: () => o });
            var l = r(4086),
                n = r(41928);
            let o = () => {
                let e = (0, n.N)(),
                    t = e.get(l.$I),
                    r = e.get(l.EN),
                    o = e.get(l.N1),
                    s = e.get(l._1),
                    g = e.get(l.V3),
                    i = e.get(l.Lb),
                    u = e.get(l.wK),
                    a = e.get(l.tz),
                    c = e.get(l.$8),
                    f = e.get(l.Oo),
                    h = e.get(l.X4),
                    v = e.get(l.O9),
                    d = e.get(l.E),
                    p = e.get(l.wH),
                    y = e.get(l.ok),
                    w = e.get(l.X8),
                    m = e.get(l.yq),
                    N = e.get(l.NN),
                    S = e.get(l.qN),
                    E = e.get(l.ro),
                    O = e.get(l.nM),
                    b = e.get(l.Ut),
                    x = e.get(l.K1),
                    k = e.get(l.eu),
                    M = e.get(l.SD),
                    _ = e.get(l.aE),
                    j = e.get(l.ki),
                    D = e.get(l.c9),
                    I = e.get(l.en),
                    J = e.get(l.jQ),
                    L = e.get(l.cZ),
                    P = e.get(l.Zl),
                    T = e.get(l.CN),
                    U = e.get(l.P1),
                    R = e.get(l.zj),
                    $ = e.get(l.re),
                    A = e.get(l.JM),
                    C = e.get(l.Lk),
                    X = e.get(l.$$),
                    Z = e.get(l.sv),
                    z = e.get(l.gd),
                    K = e.get(l.Ez),
                    V = e.get(l.u2),
                    W = e.get(l.TD),
                    q = e.get(l.dh),
                    G = e.get(l.LC),
                    Q = e.get(l.PL),
                    Y = e.get(l.DT);
                return {
                    accountResource: t,
                    afterTrackResource: r,
                    disclaimersResource: o,
                    usersResource: s,
                    landingResource: g,
                    landing3Resource: i,
                    landingBlocksResource: u,
                    albumResource: a,
                    libraryResource: c,
                    tracksResource: f,
                    topResource: h,
                    artistsResource: v,
                    slidesResource: d,
                    redAlertResource: p,
                    rotorResource: y,
                    waveResource: w,
                    searchResource: m,
                    searchPlaylistResource: N,
                    playlistResource: S,
                    playlistsResource: E,
                    pinResource: O,
                    metatagsResource: b,
                    tagResource: x,
                    feedResource: k,
                    wizard3Resource: M,
                    pinsResource: _,
                    musicHistoryResource: j,
                    dynamicPagesResource: D,
                    chartResource: I,
                    clipsResource: J,
                    lyricViewsResource: L,
                    nonMusicResource: P,
                    donationResource: T,
                    loaderResource: U,
                    lumenResource: R,
                    prefixlessResource: $,
                    streamsResource: A,
                    filtersResource: C,
                    ugcResource: X,
                    collectionResource: Z,
                    adsResource: z,
                    personalResource: K,
                    familyResource: V,
                    childrenLandingResource: W,
                    promoResource: q,
                    telemetryResource: G,
                    labelsResource: Q,
                    concertsResource: Y,
                    wordsResource: e.get(l.dA),
                    wheelResource: e.get(l.$Y),
                };
            };
        },
        65523: (e, t, r) => {
            r.d(t, { U: () => g });
            var l = r(4086),
                n = r(41928),
                o = r(44084);
            let s = new WeakMap(),
                g = () =>
                    ((e) => {
                        if (e instanceof o.r) return e;
                        let t = s.get(e);
                        if (t) return t;
                        let r = {
                            log: (t, r) => e.info(t, r),
                            trace: (t, r) => e.trace(t, r),
                            debug: (t, r) => e.debug(t, r),
                            info: (t, r) => e.info(t, r),
                            warn: (t, r) => e.warn(t, r),
                            error: (t, r) => e.error(t, r),
                            fatal: (t, r) => e.fatal(t, r),
                            child: (t) => e.child(t),
                        };
                        return (s.set(e, r), r);
                    })((0, n.N)().get(l.Zf));
        },
        70003: (e, t, r) => {
            r.d(t, { m: () => o });
            var l = r(40753),
                n = r(53548);
            let o = (e) => {
                let { createStore: t, getPendingPatchBatches: r, patchesUpdatedEventName: o } = e,
                    s = (0, n.useRef)([]),
                    [g] = (0, n.useState)(() => {
                        let e = t();
                        for (let t of r()) (0, l.X6)(e, t);
                        return e;
                    });
                return (
                    (0, n.useLayoutEffect)(() => {
                        let e = () => {
                            for (let e of r()) (0, l.X6)(g, e);
                        };
                        return (e(), window.addEventListener(o, e), () => window.removeEventListener(o, e));
                    }, [r, o, g]),
                    { store: g, patchesRef: s }
                );
            };
        },
        89108: (e, t, r) => {
            r.d(t, { O: () => n, s: () => l });
            let l = 'yMusicStatePatchesUpdated',
                n = 'yMusicPageStatePatchesUpdated';
        },
    },
]);

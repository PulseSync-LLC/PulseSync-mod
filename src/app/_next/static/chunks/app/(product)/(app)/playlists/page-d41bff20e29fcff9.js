(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8134],
    {
        39608: (e) => {
            e.exports = { root: 'PlaylistShimmersPage_root__RsNRj', header: 'PlaylistShimmersPage_header__vm4q3' };
        },
        48762: (e, s, t) => {
            Promise.resolve().then(t.bind(t, 93849));
        },
        93849: (e, s, t) => {
            'use strict';
            (t.r(s), t.d(s, { default: () => _ }));
            var a = t(88800),
                r = t(53548),
                l = t(58390),
                i = t(42065),
                n = t(88894),
                u = t(93317),
                h = t(39608),
                c = t.n(h);
            let d = () => (0, a.jsxs)('div', { className: c().root, children: [(0, a.jsx)(u.Y, { className: c().header }), (0, a.jsx)(n.c, { isActive: !0 })] }),
                f = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
                o = /^[a-z]{2}\.$/i,
                _ = () => {
                    let e = (0, l.useSearchParams)().get('playlistUuid');
                    return (
                        (e &&
                            (function (e) {
                                if (!e || (36 !== e.length && 39 !== e.length)) return !1;
                                if (39 === e.length) {
                                    let s = e.substring(0, 3),
                                        t = e.substring(3);
                                    return o.test(s) && f.test(t);
                                }
                                return f.test(e);
                            })(e)) ||
                            (0, l.notFound)(),
                        (0, a.jsxs)(r.Suspense, { fallback: (0, a.jsx)(d, {}), children: [(0, a.jsx)(i.S, { playlistUuid: e }), ';'] })
                    );
                };
        },
    },
    (e) => {
        (e.O(
            0,
            [
                4262, 5887, 3089, 4119, 5926, 3776, 3418, 692, 1191, 7933, 7859, 9609, 3377, 3005, 5389, 1532, 1442, 8454, 5395, 110, 4705, 6706, 4771, 4487, 4454, 4786,
                6389, 4212, 9598, 3450, 7129, 5452, 5854, 2284, 3098, 1924, 9638, 577, 7026, 3345, 7618, 5200, 1424, 3317, 5847, 2591, 3291, 79, 467, 3563, 9110, 6542,
                3502, 8660, 3315, 763, 2670, 7358,
            ],
            () => e((e.s = 48762)),
        ),
            (_N_E = e.O()));
    },
]);

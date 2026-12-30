(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2833],
    {
        4849: (e, s, t) => {
            Promise.resolve().then(t.bind(t, 67657));
        },
        67657: (e, s, t) => {
            'use strict';
            (t.r(s), t.d(s, { default: () => u }));
            var r = t(88800),
                a = t(58390),
                n = t(31777);
            let u = () => {
                let e = (0, a.useSearchParams)().get('artistId');
                return (e || (0, a.notFound)(), (0, r.jsx)(n.SlidesWebView, { consumer: 'artist', entityId: e }));
            };
        },
    },
    (e) => {
        (e.O(0, [4262, 3089, 3418, 6706, 4786, 6389, 4212, 9598, 3450, 5232, 9306, 1019, 6175, 5200, 2940, 1777, 763, 2670, 7358], () => e((e.s = 4849))),
            (_N_E = e.O()));
    },
]);

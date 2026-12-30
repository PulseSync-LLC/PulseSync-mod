(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9953],
    {
        14489: (e, s, t) => {
            Promise.resolve().then(t.bind(t, 52341));
        },
        52341: (e, s, t) => {
            'use strict';
            (t.r(s), t.d(s, { default: () => u }));
            var a = t(88800),
                n = t(58390),
                r = t(31777);
            let u = () => {
                let e = (0, n.useSearchParams)().get('campaignId');
                return (e || (0, n.notFound)(), (0, a.jsx)(r.SlidesWebView, { consumer: 'special', entityId: e }));
            };
        },
    },
    (e) => {
        (e.O(0, [4262, 3089, 3418, 6706, 4786, 6389, 4212, 9598, 3450, 5232, 9306, 1019, 6175, 5200, 2940, 1777, 763, 2670, 7358], () => e((e.s = 14489))),
            (_N_E = e.O()));
    },
]);

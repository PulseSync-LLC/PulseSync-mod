(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2833],
    {
        67657: (e, s, t) => {
            'use strict';
            (t.r(s), t.d(s, { default: () => h }));
            var i = t(88800),
                r = t(58390),
                d = t(57328),
                n = t(4300),
                a = t(68647),
                l = t(50355);
            let h = () => {
                let e = (0, r.useSearchParams)().get('artistId');
                return (
                    e || (0, r.notFound)(),
                    (0, i.jsx)(d.WithAuth, {
                        withRedirectToMainPage: !1,
                        children: (0, i.jsx)(n.WithSlidesWebView, {
                            slidesConsumer: l.z.ARTIST,
                            entityId: e,
                            children: (0, i.jsx)(a.SlidesPage, { slidesConsumer: l.z.ARTIST, artistId: e }),
                        }),
                    })
                );
            };
        },
        80650: (e, s, t) => {
            Promise.resolve().then(t.bind(t, 67657));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                2828, 9904, 8809, 1551, 6580, 6706, 4771, 4487, 2662, 6904, 2112, 987, 4261, 9347, 646, 8614, 9380, 8872, 3270, 7629, 4732, 9087, 1598, 1928, 943, 9124,
                4683, 3492, 8490, 763, 2670, 7358,
            ],
            () => e((e.s = 80650)),
        ),
            (_N_E = e.O()));
    },
]);

'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3760],
    {
        33760: (e, a, t) => {
            let r;
            (t.r(a), t.d(a, { config: () => d, getMocksEnabled: () => u }));
            var s = t(14231),
                n = t(35412),
                l = t(94846),
                c = t(42668),
                i = t(74168),
                o = t(33127);
            let u = () => (0, n.G4)('false'),
                p = (0, s.A)((0, o.Z)(), {
                    metrika: { enabled: (0, n.G4)('true') },
                    resources: { musicExternalApi: { allowCustomPrefixUrl: !0, prefixUrl: l.$ } },
                    player: { overembed: !1, externalDomain: 'music.yandex.ru' },
                    webHost: 'music.yandex.'.concat(c.B),
                    afisha: { host: 'https://widget.afisha.yandex.ru' },
                    payment: { environment: 'production' },
                    mocks: { enabled: u() },
                }),
                d = { ...p, csp: ((r = p.techMetrics.otlp.url), (0, i.$)(r)) };
        },
    },
]);

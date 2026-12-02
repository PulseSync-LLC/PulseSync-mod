'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2623],
    {
        42623: (e, r, t) => {
            t.d(r, { abortSignalAny: () => n.N });
            var n = t(80809);
        },
        80809: (e, r) => {
            r.N = function (e) {
                if (0 === e.length) return new AbortController().signal;
                if (1 === e.length) return e[0];
                for (let r of e) if (r.aborted) return r;
                let r = new AbortController(),
                    t = Array(e.length);
                return (
                    e.forEach((e, n) => {
                        let o = () => {
                            for (let n of (r.abort(e.reason), t)) n();
                        };
                        (e.addEventListener('abort', o), (t[n] = () => e.removeEventListener('abort', o)));
                    }),
                    r.signal
                );
            };
        },
    },
]);

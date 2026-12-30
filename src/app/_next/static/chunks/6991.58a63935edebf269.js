'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6991],
    {
        96991: (e, t, r) => {
            r.d(t, { ObfuscatingLogRecordProcessor: () => u });
            var s = r(85853);
            function a(e, t) {
                let r = e.split('');
                for (let e of t) {
                    let { from: t, len: s } = e.maskPos;
                    if (!(t < 0) && !(s <= 0) && !(t + s > r.length)) for (let e = 0; e < s; e++) r[t + e] = 'X';
                }
                return r.join('');
            }
            var n = class {
                    store;
                    constructor(e) {
                        this.store = e;
                    }
                    search(e) {
                        return this.store.search(e);
                    }
                    mask(e) {
                        let t = this.store.search(e);
                        return 0 === t.length ? { masked: e, secrets: [] } : { masked: a(e, t), secrets: t };
                    }
                    maskAtSecrets(e, t) {
                        return a(e, t);
                    }
                },
                o = class {
                    searchers;
                    patternInfos;
                    preMatcher;
                    constructor(e) {
                        ((this.searchers = e), (this.patternInfos = []), (this.preMatcher = null), this.compileAll());
                    }
                    search(e) {
                        if (!this.preMatcher || !this.preMatcher.test(e)) return [];
                        let t = [],
                            r = new Set();
                        for (let s of this.patternInfos) {
                            let a = `${s.searcherId}:${s.patternId}`;
                            !r.has(a) &&
                                ((s.preRegex.lastIndex = 0),
                                s.preRegex.test(e) && (r.add(a), t.push(...this.searchers[s.searcherId].search({ data: e, keyId: s.patternId }))));
                        }
                        return t;
                    }
                    compileAll() {
                        for (let e = 0; e < this.searchers.length; e++) {
                            let t = this.searchers[e];
                            if (!t.compile()) throw Error(`Failed to compile searcher "${t.name}"`);
                            for (let [r, s] of t.searchPatterns().entries()) {
                                let a;
                                try {
                                    a = RegExp(s, 'i');
                                } catch (e) {
                                    throw Error(`Failed to compile pre-regex for searcher "${t.name}" pattern ${r}: ${e}`);
                                }
                                this.patternInfos.push({ searcherId: e, patternId: r, preRegex: a });
                            }
                        }
                        if (this.patternInfos.length > 0) {
                            let e = this.patternInfos.map((e) => `(?:${e.preRegex.source})`).join('|');
                            try {
                                this.preMatcher = RegExp(e, 'i');
                            } catch {
                                this.preMatcher = /./;
                            }
                        }
                    }
                },
                h = class {
                    store;
                    constructor(e) {
                        this.store = new o(e);
                    }
                    searcher() {
                        return new n(this.store);
                    }
                },
                i = new Set(['$', '(', ')', '*', '+', '-', '.', '/', '?', '[', '\\', ']', '^', '{', '|', '}']);
            function c(e, t) {
                let r = [...e].map((e) => (i.has(e) ? `\\${e}` : e));
                return (r.push(...t), `(?:${r.join('|')})`);
            }
            function l(e, t) {
                if ('string' == typeof e) return t.mask(e).masked;
                if (null == e || 'object' != typeof e || e instanceof Uint8Array) return e;
                if (Array.isArray(e)) {
                    let r = e.map((e) => l(e, t));
                    return r.some((t, r) => t !== e[r]) ? r : e;
                }
                let r = {},
                    s = !1;
                for (let [a, n] of Object.entries(e)) {
                    let e = l(n, t);
                    ((r[a] = e), (s ||= e !== n));
                }
                return s ? r : e;
            }
            (c('!#$&()*%,.\\:;<=>?@[\\]^{|}~\'`" \f\n\r	\v\x1c\x1d\x1e\x1f', ['%[0-9a-fA-F]{2}', '^']),
                c('!#$&()*%,.\\:;<>?@[\\]^{|}~\'`" \f\n\r	\v\x1c\x1d\x1e\x1f', ['$']));
            var u = class {
                searcher;
                isShutdown = !1;
                constructor(e) {
                    this.searcher = new h([...e]).searcher();
                }
                onEmit(e) {
                    if (!this.isShutdown) {
                        try {
                            let t = l(e.body, this.searcher);
                            t !== e.body && e.setBody(t);
                        } catch {
                            s.s.warn('@funtech-int/otel: Failed to mask log body. Original body will be processed unchanged.');
                        }
                        for (let [t, r] of Object.entries(e.attributes))
                            try {
                                let s = l(r, this.searcher);
                                s !== r && e.setAttribute(t, s);
                            } catch {
                                s.s.warn('@funtech-int/otel: Failed to mask log attribute. Original attribute value will be processed unchanged.');
                            }
                    }
                }
                forceFlush() {
                    return Promise.resolve();
                }
                shutdown() {
                    return ((this.isShutdown = !0), Promise.resolve());
                }
            };
        },
    },
]);

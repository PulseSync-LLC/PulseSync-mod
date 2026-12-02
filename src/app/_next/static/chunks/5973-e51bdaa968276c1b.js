(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5973],
    {
        7: (e, t, r) => {
            let { MAX_SAFE_COMPONENT_LENGTH: i, MAX_SAFE_BUILD_LENGTH: n, MAX_LENGTH: s } = r(28179),
                a = r(66489),
                o = ((t = e.exports = {}).re = []),
                l = (t.safeRe = []),
                c = (t.src = []),
                u = (t.t = {}),
                h = 0,
                m = '[a-zA-Z0-9-]',
                d = [
                    ['\\s', 1],
                    ['\\d', s],
                    [m, n],
                ],
                p = (e, t, r) => {
                    let i = ((e) => {
                            for (let [t, r] of d) e = e.split(`${t}*`).join(`${t}{0,${r}}`).split(`${t}+`).join(`${t}{1,${r}}`);
                            return e;
                        })(t),
                        n = h++;
                    (a(e, n, t), (u[e] = n), (c[n] = t), (o[n] = new RegExp(t, r ? 'g' : void 0)), (l[n] = new RegExp(i, r ? 'g' : void 0)));
                };
            (p('NUMERICIDENTIFIER', '0|[1-9]\\d*'),
                p('NUMERICIDENTIFIERLOOSE', '\\d+'),
                p('NONNUMERICIDENTIFIER', `\\d*[a-zA-Z-]${m}*`),
                p('MAINVERSION', `(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`),
                p('MAINVERSIONLOOSE', `(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`),
                p('PRERELEASEIDENTIFIER', `(?:${c[u.NUMERICIDENTIFIER]}|${c[u.NONNUMERICIDENTIFIER]})`),
                p('PRERELEASEIDENTIFIERLOOSE', `(?:${c[u.NUMERICIDENTIFIERLOOSE]}|${c[u.NONNUMERICIDENTIFIER]})`),
                p('PRERELEASE', `(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`),
                p('PRERELEASELOOSE', `(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`),
                p('BUILDIDENTIFIER', `${m}+`),
                p('BUILD', `(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`),
                p('FULLPLAIN', `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`),
                p('FULL', `^${c[u.FULLPLAIN]}$`),
                p('LOOSEPLAIN', `[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`),
                p('LOOSE', `^${c[u.LOOSEPLAIN]}$`),
                p('GTLT', '((?:<|>)?=?)'),
                p('XRANGEIDENTIFIERLOOSE', `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`),
                p('XRANGEIDENTIFIER', `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`),
                p(
                    'XRANGEPLAIN',
                    `[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`,
                ),
                p(
                    'XRANGEPLAINLOOSE',
                    `[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`,
                ),
                p('XRANGE', `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`),
                p('XRANGELOOSE', `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`),
                p('COERCE', `(^|[^\\d])(\\d{1,${i}})(?:\\.(\\d{1,${i}}))?(?:\\.(\\d{1,${i}}))?(?:$|[^\\d])`),
                p('COERCERTL', c[u.COERCE], !0),
                p('LONETILDE', '(?:~>?)'),
                p('TILDETRIM', `(\\s*)${c[u.LONETILDE]}\\s+`, !0),
                (t.tildeTrimReplace = '$1~'),
                p('TILDE', `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`),
                p('TILDELOOSE', `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`),
                p('LONECARET', '(?:\\^)'),
                p('CARETTRIM', `(\\s*)${c[u.LONECARET]}\\s+`, !0),
                (t.caretTrimReplace = '$1^'),
                p('CARET', `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`),
                p('CARETLOOSE', `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`),
                p('COMPARATORLOOSE', `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`),
                p('COMPARATOR', `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`),
                p('COMPARATORTRIM', `(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`, !0),
                (t.comparatorTrimReplace = '$1$2$3'),
                p('HYPHENRANGE', `^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`),
                p('HYPHENRANGELOOSE', `^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`),
                p('STAR', '(<|>)?=?\\s*\\*'),
                p('GTE0', '^\\s*>=\\s*0\\.0\\.0\\s*$'),
                p('GTE0PRE', '^\\s*>=\\s*0\\.0\\.0-0\\s*$'));
        },
        26084: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => T });
            var i = r(88800),
                n = r(53548),
                s = r(54020),
                a = r(61729),
                o = r(7356);
            let l = (e) => 'string' == typeof e && !!e.trim(),
                c = (e) => (l(e.viewUuid) ? [] : ['event.viewUuid']);
            class u {
                client;
                snapshot;
                constructor(e, t) {
                    ((this.client = e), (this.snapshot = t));
                }
                loaded(e) {
                    let t = [...(Number.isInteger(e.objectsCount) && e.objectsCount >= 0 ? [] : ['event.objectsCount']), ...(l(e.viewUuid) ? [] : ['event.viewUuid'])];
                    if (!this.client.validateScopes('LandingBlock.Loaded', this.snapshot, ['screen', 'block'], t)) return !1;
                    let r = {
                            ...this.screenParams,
                            ...this.tabParams,
                            ...this.filterParams,
                            ...this.blockParams,
                            hash: '',
                            objectsCount: e.objectsCount,
                            viewUuid: e.viewUuid,
                        },
                        i = !1;
                    return (
                        (0, a.ZP)(
                            {
                                trackEvent: (e, t) => {
                                    i = this.client.trackEvent(e, t);
                                },
                            },
                            r,
                        ),
                        i
                    );
                }
                showed(e) {
                    if (!this.client.validateScopes('LandingBlock.Showed', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = { ...this.screenParams, ...this.tabParams, ...this.filterParams, ...this.blockParams, ...t, hash: '', viewUuid: e.viewUuid };
                    (0, a.sy)(this.client, r);
                }
                hidden(e) {
                    if (!this.client.validateScopes('LandingBlock.Hidden', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = { ...this.screenParams, ...this.tabParams, ...this.filterParams, ...this.blockParams, ...t, hash: '', viewUuid: e.viewUuid };
                    (0, a.SB)(this.client, r);
                }
                navigated(e) {
                    if (!this.client.validateScopes('LandingBlock.Navigated', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = {
                        ...this.screenParams,
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        objectType: e.objectType ?? t.objectType,
                        deepLink: e.deepLink,
                        from: e.from,
                        hash: '',
                        to: e.to,
                        viewUuid: e.viewUuid,
                    };
                    (0, a.b3)(this.client, r);
                }
                actionPerformed(e) {
                    if (!this.client.validateScopes('LandingBlock.ActionPerformed', this.snapshot, ['screen', 'block', 'object'], c(e))) return;
                    let t = this.objectParams;
                    if (!t) return;
                    let r = {
                        ...this.screenParams,
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        actionType: e.actionType,
                        hash: '',
                        userInteractionType: e.userInteractionType,
                        viewUuid: e.viewUuid,
                    };
                    (0, a.eN)(this.client, r);
                }
                started() {
                    let e = this.landingBlockPageId;
                    if (!this.client.validateScopes('LandingBlock.Started', this.snapshot, ['screen', 'block', 'object'], e ? [] : ['screen.pageId'])) return;
                    let t = this.objectParams;
                    if (!t || !e) return;
                    let r = {
                        ...this.tabParams,
                        ...this.filterParams,
                        ...this.blockParams,
                        ...t,
                        hash: '',
                        mainObjectId: this.snapshot.screen.mainObjectId,
                        mainObjectType: this.snapshot.screen.mainObjectType,
                        pageId: e,
                        skeletonId: this.snapshot.screen.skeletonId,
                    };
                    (0, a.er)(this.client, r);
                }
                get screenParams() {
                    let { screen: e } = this.snapshot;
                    return {
                        displayReasonId: e.displayReasonId,
                        mainObjectId: e.mainObjectId,
                        mainObjectType: e.mainObjectType,
                        pageId: e.pageId,
                        pagePlacement: e.pagePlacement,
                        pageStyle: e.pageStyle,
                        screenViewUuid: e.screenViewUuid,
                        skeletonId: e.skeletonId,
                    };
                }
                get tabParams() {
                    return this.snapshot.tab ? { ...this.snapshot.tab } : { tabId: '', tabPos: 0, isTabSelectedByDefault: !1 };
                }
                get filterParams() {
                    return this.snapshot.filter ? { ...this.snapshot.filter } : {};
                }
                get blockParams() {
                    let { block: e } = this.snapshot;
                    return { entityId: e.blockId, entityPosX: e.blockPosX, entityPosY: e.blockPosY, entityType: e.blockType, objectsCount: e.objectsCount };
                }
                get objectParams() {
                    let e = this.snapshot.object;
                    return e && 'string' == typeof e.objectId ? { ...e, objectId: e.objectId } : null;
                }
                get landingBlockPageId() {
                    let { pageId: e } = this.snapshot.screen;
                    return l(e) ? (Object.values(o.LandingBlockPageID).find((t) => t.toString() === e) ?? null) : null;
                }
            }
            class h {
                createUuid;
                visible = !1;
                viewUuid = null;
                constructor(e) {
                    this.createUuid = e;
                }
                get activeViewUuid() {
                    return this.viewUuid;
                }
                get isVisible() {
                    return this.visible;
                }
                start() {
                    return ((this.viewUuid ??= this.createUuid()), this.viewUuid);
                }
                close() {
                    let e = this.viewUuid;
                    return ((this.visible = !1), (this.viewUuid = null), e);
                }
                show() {
                    return this.visible ? null : ((this.visible = !0), this.start());
                }
                hide() {
                    return this.visible ? this.close() : null;
                }
            }
            class m {
                screenViewUuid;
                constructor(e) {
                    this.screenViewUuid = e();
                }
            }
            class d {
                transport;
                batching;
                onDiagnostic;
                abortController = new AbortController();
                events = [];
                disposed = !1;
                flushPromise = null;
                timer = null;
                constructor(e, t, r) {
                    if (((this.transport = e), (this.batching = t), (this.onDiagnostic = r), !Number.isInteger(t.maxBatchSize) || t.maxBatchSize <= 0))
                        throw RangeError('EvGen maxBatchSize must be a positive integer');
                    if (!Number.isFinite(t.delayMs) || t.delayMs < 0) throw RangeError('EvGen delayMs must be a non-negative finite number');
                }
                enqueue(e) {
                    return this.disposed
                        ? (this.onDiagnostic({ eventId: e.event, kind: 'disposed', message: 'EvGen client is disposed', missingFields: [], scopePath: ['client'] }), !1)
                        : ((this.events.push(e), this.events.length >= this.batching.maxBatchSize) ? this.startFlush() : this.schedule(), !0);
                }
                async flush() {
                    if (this.flushPromise) return void (await this.flushPromise);
                    (this.clearTimer(),
                        (this.flushPromise = this.drain().finally(() => {
                            ((this.flushPromise = null), !this.disposed && this.events.length > 0 && this.schedule());
                        })),
                        await this.flushPromise);
                }
                async dispose() {
                    if (this.disposed) return void (await this.flushPromise);
                    ((this.disposed = !0), this.clearTimer(), await this.flush(), this.abortController.abort());
                }
                drain = async () => {
                    if (0 === this.events.length) return;
                    let e = this.events.splice(0, this.batching.maxBatchSize);
                    try {
                        await this.transport.send(e, this.abortController.signal);
                    } catch {
                        (this.events.unshift(...e),
                            this.onDiagnostic({
                                eventId: 'evgen.transport',
                                kind: 'transport',
                                message: 'EvGen transport failed to send a batch',
                                missingFields: [],
                                scopePath: ['transport'],
                            }));
                        return;
                    }
                    await this.drain();
                };
                schedule() {
                    this.timer ||
                        this.disposed ||
                        (this.timer = setTimeout(() => {
                            ((this.timer = null), this.startFlush());
                        }, this.batching.delayMs));
                }
                startFlush() {
                    this.flush().catch(() => {
                        this.onDiagnostic({
                            eventId: 'evgen.queue',
                            kind: 'transport',
                            message: 'EvGen queue failed to flush',
                            missingFields: [],
                            scopePath: ['transport'],
                        });
                    });
                }
                clearTimer() {
                    this.timer && (clearTimeout(this.timer), (this.timer = null));
                }
            }
            class p extends Error {
                diagnostic;
                constructor(e) {
                    (super(e.message), (this.name = 'EvgenValidationError'), (this.diagnostic = e));
                }
            }
            let f = (e) => 'string' == typeof e && !!e.trim(),
                g = (e, t) => Number.isInteger(e) && e >= t,
                E = new Set([
                    'LandingBlock.ActionPerformed',
                    'LandingBlock.Hidden',
                    'LandingBlock.Loaded',
                    'LandingBlock.Navigated',
                    'LandingBlock.Showed',
                    'LandingBlock.Started',
                ]);
            class b {
                createUuid;
                enrichers;
                onDiagnostic;
                queue;
                validationMode;
                constructor(e) {
                    ((this.createUuid = e.createUuid),
                        (this.enrichers = e.enrichers ?? []),
                        (this.onDiagnostic = e.validation.onDiagnostic ?? (() => void 0)),
                        (this.validationMode = e.validation.mode),
                        (this.queue = new d(e.transport, e.batching, this.onDiagnostic)));
                }
                trackEvent = (e, t) => {
                    let r = { event: e, parameters: t };
                    return (
                        this.enrichers.forEach((e) => {
                            r = { ...r, parameters: { ...r.parameters, ...e(r) } };
                        }),
                        !!this.validateTransportEvent(r) && this.queue.enqueue(r)
                    );
                };
                createScreenSession() {
                    return new m(this.createUuid);
                }
                createScreenScope(e, t) {
                    return { ...e, screenViewUuid: t.screenViewUuid };
                }
                createBlockViewSession() {
                    return new h(this.createUuid);
                }
                createBlockReporter(e) {
                    return new u(this, e);
                }
                validateScopes(e, t, r, i = []) {
                    if (r.includes('object') && t.object && void 0 === t.object.objectId) return !1;
                    if ('off' === this.validationMode) return !0;
                    let n = [
                        ...((e, t) => {
                            let r = [],
                                { screen: i } = e;
                            return (
                                f(i.pageId) || r.push('screen.pageId'),
                                f(i.screenViewUuid) || r.push('screen.screenViewUuid'),
                                i.pageId !== o.AppScreen.DynamicScreen || f(i.skeletonId) || r.push('screen.skeletonId'),
                                ((void 0 !== i.mainObjectId && 'string' != typeof i.mainObjectId) ||
                                    (void 0 !== i.mainObjectType && i.mainObjectType !== o.DomainObjectType.NonApplicable && 'string' != typeof i.mainObjectId) ||
                                    (void 0 === i.mainObjectType && void 0 !== i.mainObjectId)) &&
                                    r.push('screen.mainObjectType', 'screen.mainObjectId'),
                                t.includes('tab') && !e.tab && r.push('tab'),
                                e.tab && ('string' != typeof e.tab.tabId && r.push('tab.tabId'), g(e.tab.tabPos, -1) || r.push('tab.tabPos')),
                                t.includes('filter') && !e.filter && r.push('filter'),
                                e.filter &&
                                    (f(e.filter.filterKey) || r.push('filter.filterKey'),
                                    f(e.filter.filterValue) || r.push('filter.filterValue'),
                                    g(e.filter.filterPos, 1) || r.push('filter.filterPos')),
                                'string' != typeof e.block.blockId && r.push('block.blockId'),
                                'string' != typeof e.block.blockType && r.push('block.blockType'),
                                g(e.block.blockPosX, 0) || r.push('block.blockPosX'),
                                g(e.block.blockPosY, 0) || r.push('block.blockPosY'),
                                g(e.block.objectsCount, 0) || r.push('block.objectsCount'),
                                t.includes('object') && !e.object && r.push('object'),
                                t.includes('object') &&
                                    e.object &&
                                    (f(e.object.objectType) || r.push('object.objectType'),
                                    'string' != typeof e.object.objectId && r.push('object.objectId'),
                                    g(e.object.objectPosX, 0) || r.push('object.objectPosX'),
                                    g(e.object.objectPosY, 0) || r.push('object.objectPosY')),
                                r
                            );
                        })(t, r),
                        ...i,
                    ];
                    return (
                        0 === n.length ||
                        this.handleValidationDiagnostic({
                            eventId: e,
                            kind: 'validation',
                            message: `EvGen event ${e} has invalid or missing scope fields`,
                            missingFields: [...new Set(n)],
                            scopePath: r,
                        })
                    );
                }
                async flush() {
                    await this.queue.flush();
                }
                async dispose() {
                    await this.queue.dispose();
                }
                validateTransportEvent(e) {
                    if ('off' === this.validationMode || !E.has(e.event)) return !0;
                    let t = e.parameters.hash;
                    return (
                        !!('string' == typeof t && t.trim()) ||
                        this.handleValidationDiagnostic({
                            eventId: e.event,
                            kind: 'validation',
                            message: `EvGen event ${e.event} has no navigation hash after enrichment`,
                            missingFields: ['client.hash'],
                            scopePath: ['client'],
                        })
                    );
                }
                handleValidationDiagnostic(e) {
                    if ((this.onDiagnostic(e), 'throw' === this.validationMode)) throw new p(e);
                    return !1;
                }
            }
            var I = r(19025),
                v = r(63543);
            let y = ({ children: e, hash: t }) => {
                let r = (0, n.useRef)(void 0);
                return (void 0 === t && (r.current ??= (0, s.A)()), (0, i.jsx)(v.m, { value: t ?? r.current, children: e }));
            };
            var N = r(90796);
            let R = ({ children: e, client: t }) => (0, i.jsx)(N.I, { value: t, children: e }),
                P = ({ allowAnalyticsLogs: e, children: t, evgenUserParam: r, logger: a, metrika: o }) => {
                    let { hash: l } = (0, I.g)(),
                        c = (0, n.useRef)(e),
                        u = (0, n.useRef)(l),
                        h = (0, n.useRef)(r),
                        m = (0, n.useRef)(a),
                        d = (0, n.useRef)(o);
                    ((c.current = e), (u.current = l), (h.current = r), (m.current = a), (d.current = o));
                    let p = (0, n.useRef)(null),
                        f = (0, n.useRef)(null);
                    return (
                        (p.current ??= new b({
                            batching: { delayMs: 1e3, maxBatchSize: 21 },
                            createUuid: s.A,
                            enrichers: [() => ({ hash: u.current })],
                            transport: {
                                send: async (e) => {
                                    let t = e.map(({ event: e, parameters: t }) => (c.current && m.current.log(e, t), { [e]: t }));
                                    await d.current.count(t, h.current);
                                },
                            },
                            validation: {
                                mode: 'warn',
                                onDiagnostic: ({ eventId: e, kind: t, message: r, missingFields: i, scopePath: n }) => {
                                    c.current && m.current.log('EvGen SDK diagnostic', { eventId: e, kind: t, message: r, missingFields: i, scopePath: n });
                                },
                            },
                        })),
                        (0, n.useEffect)(() => {
                            f.current && (clearTimeout(f.current), (f.current = null));
                            let e = p.current;
                            return () => {
                                f.current = setTimeout(() => {
                                    ((f.current = null), e?.dispose().catch(() => void 0));
                                });
                            };
                        }, []),
                        (0, i.jsx)(R, { client: p.current, children: t })
                    );
                },
                T = ({ hash: e, ...t }) => (0, i.jsx)(y, { hash: e, children: (0, i.jsx)(P, { ...t }) });
        },
        28179: (e) => {
            e.exports = {
                MAX_LENGTH: 256,
                MAX_SAFE_COMPONENT_LENGTH: 16,
                MAX_SAFE_BUILD_LENGTH: 250,
                MAX_SAFE_INTEGER: Number.MAX_SAFE_INTEGER || 0x1fffffffffffff,
                RELEASE_TYPES: ['major', 'premajor', 'minor', 'preminor', 'patch', 'prepatch', 'prerelease'],
                SEMVER_SPEC_VERSION: '2.0.0',
                FLAG_INCLUDE_PRERELEASE: 1,
                FLAG_LOOSE: 2,
            };
        },
        31869: (e, t, r) => {
            let i = r(66489),
                { MAX_LENGTH: n, MAX_SAFE_INTEGER: s } = r(28179),
                { safeRe: a, t: o } = r(7),
                l = r(45242),
                { compareIdentifiers: c } = r(54402);
            class u {
                constructor(e, t) {
                    if (((t = l(t)), e instanceof u))
                        if (!!t.loose === e.loose && !!t.includePrerelease === e.includePrerelease) return e;
                        else e = e.version;
                    else if ('string' != typeof e) throw TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
                    if (e.length > n) throw TypeError(`version is longer than ${n} characters`);
                    (i('SemVer', e, t), (this.options = t), (this.loose = !!t.loose), (this.includePrerelease = !!t.includePrerelease));
                    let r = e.trim().match(t.loose ? a[o.LOOSE] : a[o.FULL]);
                    if (!r) throw TypeError(`Invalid Version: ${e}`);
                    if (((this.raw = e), (this.major = +r[1]), (this.minor = +r[2]), (this.patch = +r[3]), this.major > s || this.major < 0))
                        throw TypeError('Invalid major version');
                    if (this.minor > s || this.minor < 0) throw TypeError('Invalid minor version');
                    if (this.patch > s || this.patch < 0) throw TypeError('Invalid patch version');
                    (r[4]
                        ? (this.prerelease = r[4].split('.').map((e) => {
                              if (/^[0-9]+$/.test(e)) {
                                  let t = +e;
                                  if (t >= 0 && t < s) return t;
                              }
                              return e;
                          }))
                        : (this.prerelease = []),
                        (this.build = r[5] ? r[5].split('.') : []),
                        this.format());
                }
                format() {
                    return (
                        (this.version = `${this.major}.${this.minor}.${this.patch}`),
                        this.prerelease.length && (this.version += `-${this.prerelease.join('.')}`),
                        this.version
                    );
                }
                toString() {
                    return this.version;
                }
                compare(e) {
                    if ((i('SemVer.compare', this.version, this.options, e), !(e instanceof u))) {
                        if ('string' == typeof e && e === this.version) return 0;
                        e = new u(e, this.options);
                    }
                    return e.version === this.version ? 0 : this.compareMain(e) || this.comparePre(e);
                }
                compareMain(e) {
                    return (e instanceof u || (e = new u(e, this.options)), c(this.major, e.major) || c(this.minor, e.minor) || c(this.patch, e.patch));
                }
                comparePre(e) {
                    if ((e instanceof u || (e = new u(e, this.options)), this.prerelease.length && !e.prerelease.length)) return -1;
                    if (!this.prerelease.length && e.prerelease.length) return 1;
                    if (!this.prerelease.length && !e.prerelease.length) return 0;
                    let t = 0;
                    do {
                        let r = this.prerelease[t],
                            n = e.prerelease[t];
                        if ((i('prerelease compare', t, r, n), void 0 === r && void 0 === n)) return 0;
                        if (void 0 === n) return 1;
                        if (void 0 === r) return -1;
                        else if (r === n) continue;
                        else return c(r, n);
                    } while (++t);
                }
                compareBuild(e) {
                    e instanceof u || (e = new u(e, this.options));
                    let t = 0;
                    do {
                        let r = this.build[t],
                            n = e.build[t];
                        if ((i('prerelease compare', t, r, n), void 0 === r && void 0 === n)) return 0;
                        if (void 0 === n) return 1;
                        if (void 0 === r) return -1;
                        else if (r === n) continue;
                        else return c(r, n);
                    } while (++t);
                }
                inc(e, t, r) {
                    switch (e) {
                        case 'premajor':
                            ((this.prerelease.length = 0), (this.patch = 0), (this.minor = 0), this.major++, this.inc('pre', t, r));
                            break;
                        case 'preminor':
                            ((this.prerelease.length = 0), (this.patch = 0), this.minor++, this.inc('pre', t, r));
                            break;
                        case 'prepatch':
                            ((this.prerelease.length = 0), this.inc('patch', t, r), this.inc('pre', t, r));
                            break;
                        case 'prerelease':
                            (0 === this.prerelease.length && this.inc('patch', t, r), this.inc('pre', t, r));
                            break;
                        case 'major':
                            ((0 !== this.minor || 0 !== this.patch || 0 === this.prerelease.length) && this.major++,
                                (this.minor = 0),
                                (this.patch = 0),
                                (this.prerelease = []));
                            break;
                        case 'minor':
                            ((0 !== this.patch || 0 === this.prerelease.length) && this.minor++, (this.patch = 0), (this.prerelease = []));
                            break;
                        case 'patch':
                            (0 === this.prerelease.length && this.patch++, (this.prerelease = []));
                            break;
                        case 'pre': {
                            let e = +!!Number(r);
                            if (!t && !1 === r) throw Error('invalid increment argument: identifier is empty');
                            if (0 === this.prerelease.length) this.prerelease = [e];
                            else {
                                let i = this.prerelease.length;
                                for (; --i >= 0;) 'number' == typeof this.prerelease[i] && (this.prerelease[i]++, (i = -2));
                                if (-1 === i) {
                                    if (t === this.prerelease.join('.') && !1 === r) throw Error('invalid increment argument: identifier already exists');
                                    this.prerelease.push(e);
                                }
                            }
                            if (t) {
                                let i = [t, e];
                                (!1 === r && (i = [t]), 0 === c(this.prerelease[0], t) ? isNaN(this.prerelease[1]) && (this.prerelease = i) : (this.prerelease = i));
                            }
                            break;
                        }
                        default:
                            throw Error(`invalid increment argument: ${e}`);
                    }
                    return ((this.raw = this.format()), this.build.length && (this.raw += `+${this.build.join('.')}`), this);
                }
            }
            e.exports = u;
        },
        42547: (e, t, r) => {
            let i = r(83193);
            e.exports = (e, t, r) => i(t, e, r);
        },
        45242: (e) => {
            let t = Object.freeze({ loose: !0 }),
                r = Object.freeze({});
            e.exports = (e) => (e ? ('object' != typeof e ? t : e) : r);
        },
        54402: (e) => {
            let t = /^[0-9]+$/,
                r = (e, r) => {
                    let i = t.test(e),
                        n = t.test(r);
                    return (i && n && ((e *= 1), (r *= 1)), e === r ? 0 : i && !n ? -1 : n && !i ? 1 : e < r ? -1 : 1);
                };
            e.exports = { compareIdentifiers: r, rcompareIdentifiers: (e, t) => r(t, e) };
        },
        61729: (e, t, r) => {
            'use strict';
            ((t.ZP = function (e, t) {
                let {
                        pageStyle: r = n.PageStyles.Fullscreen,
                        pagePlacement: s = n.PagePlacements.Fullscreen,
                        skeletonId: a = '',
                        mainObjectType: o = n.DomainObjectType.NonApplicable,
                        mainObjectId: l = '',
                        tabId: c = '',
                        tabPos: u = 0,
                        isTabSelectedByDefault: h = !1,
                        entityPosX: m = 1,
                        entityPosY: d = 1,
                        objectsCount: p = 0,
                        displayReasonId: f = '',
                        filterKey: g = '',
                        filterValue: E = '',
                        filterPos: b = 0,
                        loadedViewUuid: I = '',
                    } = t,
                    v = (0, i.makeMetaParams)(3),
                    y = {
                        ...t,
                        pageStyle: r,
                        pagePlacement: s,
                        skeletonId: a,
                        mainObjectType: o,
                        mainObjectId: l,
                        tabId: c,
                        tabPos: u,
                        isTabSelectedByDefault: h,
                        entityPosX: m,
                        entityPosY: d,
                        objectsCount: p,
                        displayReasonId: f,
                        filterKey: g,
                        filterValue: E,
                        filterPos: b,
                        loadedViewUuid: I,
                        _meta: v,
                    };
                e.trackEvent('LandingBlock.Loaded', y);
            }),
                (t.sy = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: s = n.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: h = '',
                            tabPos: m = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: b = '',
                            filterValue: I = '',
                            filterPos: v = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        N = (0, i.makeMetaParams)(3),
                        R = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: h,
                            tabPos: m,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: b,
                            filterValue: I,
                            filterPos: v,
                            loadedViewUuid: y,
                            _meta: N,
                        };
                    e.trackEvent('LandingBlock.Showed', R);
                }),
                (t.SB = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: s = n.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: h = '',
                            tabPos: m = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: b = '',
                            filterValue: I = '',
                            filterPos: v = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        N = (0, i.makeMetaParams)(3),
                        R = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: h,
                            tabPos: m,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: b,
                            filterValue: I,
                            filterPos: v,
                            loadedViewUuid: y,
                            _meta: N,
                        };
                    e.trackEvent('LandingBlock.Hidden', R);
                }),
                (t.QS = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: s = 0,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: m = 1,
                            entityPosY: d = 1,
                            objectsCount: p = 0,
                            displayReasonId: f = '',
                            filterKey: g = '',
                            filterValue: E = '',
                            filterPos: b = 0,
                            deepLink: I = '',
                        } = t,
                        v = (0, i.makeMetaParams)(1),
                        y = {
                            ...t,
                            objectPosX: r,
                            objectPosY: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: h,
                            entityPosX: m,
                            entityPosY: d,
                            objectsCount: p,
                            displayReasonId: f,
                            filterKey: g,
                            filterValue: E,
                            filterPos: b,
                            deepLink: I,
                            _meta: v,
                        };
                    e.trackEvent('LandingBlock.Navigated', y);
                }),
                (t.b3 = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: s = n.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: h = '',
                            tabPos: m = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: b = '',
                            filterValue: I = '',
                            filterPos: v = 0,
                            loadedViewUuid: y = '',
                            deepLink: N = '',
                        } = t,
                        R = (0, i.makeMetaParams)(3),
                        P = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: h,
                            tabPos: m,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: b,
                            filterValue: I,
                            filterPos: v,
                            loadedViewUuid: y,
                            deepLink: N,
                            _meta: R,
                        };
                    e.trackEvent('LandingBlock.Navigated', P);
                }),
                (t.er = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: s = 0,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: m = 1,
                            entityPosY: d = 1,
                            objectsCount: p = 0,
                            displayReasonId: f = '',
                            filterKey: g = '',
                            filterValue: E = '',
                            filterPos: b = 0,
                        } = t,
                        I = (0, i.makeMetaParams)(1),
                        v = {
                            ...t,
                            objectPosX: r,
                            objectPosY: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: h,
                            entityPosX: m,
                            entityPosY: d,
                            objectsCount: p,
                            displayReasonId: f,
                            filterKey: g,
                            filterValue: E,
                            filterPos: b,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.Started', v);
                }),
                (t.h_ = function (e, t) {
                    let {
                            objectPosX: r = 0,
                            objectPosY: s = 0,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            tabId: c = '',
                            tabPos: u = 0,
                            isTabSelectedByDefault: h = !1,
                            entityPosX: m = 1,
                            entityPosY: d = 1,
                            objectsCount: p = 0,
                            displayReasonId: f = '',
                            filterKey: g = '',
                            filterValue: E = '',
                            filterPos: b = 0,
                        } = t,
                        I = (0, i.makeMetaParams)(1),
                        v = {
                            ...t,
                            objectPosX: r,
                            objectPosY: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            tabId: c,
                            tabPos: u,
                            isTabSelectedByDefault: h,
                            entityPosX: m,
                            entityPosY: d,
                            objectsCount: p,
                            displayReasonId: f,
                            filterKey: g,
                            filterValue: E,
                            filterPos: b,
                            _meta: I,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', v);
                }),
                (t.eN = function (e, t) {
                    let {
                            pageStyle: r = n.PageStyles.Fullscreen,
                            pagePlacement: s = n.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: o = n.DomainObjectType.NonApplicable,
                            mainObjectId: l = '',
                            objectPosX: c = 0,
                            objectPosY: u = 0,
                            tabId: h = '',
                            tabPos: m = 0,
                            isTabSelectedByDefault: d = !1,
                            entityPosX: p = 1,
                            entityPosY: f = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: b = '',
                            filterValue: I = '',
                            filterPos: v = 0,
                            loadedViewUuid: y = '',
                        } = t,
                        N = (0, i.makeMetaParams)(3),
                        R = {
                            ...t,
                            pageStyle: r,
                            pagePlacement: s,
                            skeletonId: a,
                            mainObjectType: o,
                            mainObjectId: l,
                            objectPosX: c,
                            objectPosY: u,
                            tabId: h,
                            tabPos: m,
                            isTabSelectedByDefault: d,
                            entityPosX: p,
                            entityPosY: f,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: b,
                            filterValue: I,
                            filterPos: v,
                            loadedViewUuid: y,
                            _meta: N,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', R);
                }));
            let i = r(92420),
                n = r(7356);
        },
        66489: (e, t, r) => {
            var i = r(49124);
            e.exports = 'object' == typeof i && i.env && i.env.NODE_DEBUG && /\bsemver\b/i.test(i.env.NODE_DEBUG) ? (...e) => console.error('SEMVER', ...e) : () => {};
        },
        81730: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => x });
            var i = r(88092),
                n = r(72931),
                s = r(53548),
                a = r(3217),
                o = r(30697),
                l = r(635),
                c = r(4972);
            function u(e, t) {
                return Object.keys(e).reduce(function (r, n) {
                    return ((r[n] = (0, i.__assign)({ timeZone: t }, e[n])), r);
                }, {});
            }
            function h(e, t) {
                return Object.keys((0, i.__assign)((0, i.__assign)({}, e), t)).reduce(function (r, n) {
                    return ((r[n] = (0, i.__assign)((0, i.__assign)({}, e[n] || {}), t[n] || {})), r);
                }, {});
            }
            function m(e, t) {
                if (!t) return e;
                var r = l.S.formats;
                return (0, i.__assign)((0, i.__assign)((0, i.__assign)({}, r), e), {
                    date: h(u(r.date, t), u(e.date || {}, t)),
                    time: h(u(r.time, t), u(e.time || {}, t)),
                });
            }
            var d = function (e, t, r, s, a) {
                    var l = e.locale,
                        u = e.formats,
                        h = e.messages,
                        d = e.defaultLocale,
                        p = e.defaultFormats,
                        f = e.fallbackOnEmptyString,
                        g = e.onError,
                        E = e.timeZone,
                        b = e.defaultRichTextElements;
                    void 0 === r && (r = { id: '' });
                    var I = r.id,
                        v = r.defaultMessage;
                    (0, n.V1)(
                        !!I,
                        '[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.github.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.github.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.github.io/docs/tooling/linter#enforce-id)\nto autofix this issue',
                    );
                    var y = String(I),
                        N = h && Object.prototype.hasOwnProperty.call(h, y) && h[y];
                    if (Array.isArray(N) && 1 === N.length && N[0].type === o.TYPE.literal) return N[0].value;
                    if (!s && N && 'string' == typeof N && !b) return N.replace(/'\{(.*?)\}'/gi, '{$1}');
                    if (((s = (0, i.__assign)((0, i.__assign)({}, b), s || {})), (u = m(u, E)), (p = m(p, E)), !N)) {
                        if (!1 === f && '' === N) return N;
                        if (((!v || (l && l.toLowerCase() !== d.toLowerCase())) && g(new c.sb(r, l)), v))
                            try {
                                var R = t.getMessageFormat(v, d, p, a);
                                return R.format(s);
                            } catch (e) {
                                return (
                                    g(new c.Ho('Error formatting default message for: "'.concat(y, '", rendering default message verbatim'), l, r, e)),
                                    'string' == typeof v ? v : y
                                );
                            }
                        return y;
                    }
                    try {
                        var R = t.getMessageFormat(N, l, u, (0, i.__assign)({ formatters: t }, a || {}));
                        return R.format(s);
                    } catch (e) {
                        g(new c.Ho('Error formatting message: "'.concat(y, '", using ').concat(v ? 'default message' : 'id', ' as fallback.'), l, r, e));
                    }
                    if (v)
                        try {
                            var R = t.getMessageFormat(v, d, p, a);
                            return R.format(s);
                        } catch (e) {
                            g(new c.Ho('Error formatting the default message for: "'.concat(y, '", rendering message verbatim'), l, r, e));
                        }
                    return 'string' == typeof N ? N : 'string' == typeof v ? v : y;
                },
                p = [
                    'formatMatcher',
                    'timeZone',
                    'hour12',
                    'weekday',
                    'era',
                    'year',
                    'month',
                    'day',
                    'hour',
                    'minute',
                    'second',
                    'timeZoneName',
                    'hourCycle',
                    'dateStyle',
                    'timeStyle',
                    'calendar',
                    'numberingSystem',
                    'fractionalSecondDigits',
                ];
            function f(e, t, r, s) {
                var a = e.locale,
                    o = e.formats,
                    l = e.onError,
                    c = e.timeZone;
                void 0 === s && (s = {});
                var u = s.format,
                    h = (0, i.__assign)((0, i.__assign)({}, c && { timeZone: c }), u && (0, n.F3)(o, t, u, l)),
                    m = (0, n.J9)(s, p, h);
                return (
                    'time' !== t ||
                        m.hour ||
                        m.minute ||
                        m.second ||
                        m.timeStyle ||
                        m.dateStyle ||
                        (m = (0, i.__assign)((0, i.__assign)({}, m), { hour: 'numeric', minute: 'numeric' })),
                    r(a, m)
                );
            }
            function g(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = 'string' == typeof n ? new Date(n || 0) : n;
                try {
                    return f(e, 'date', t, void 0 === s ? {} : s).format(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting date.', e.locale, t));
                }
                return String(a);
            }
            function E(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = 'string' == typeof n ? new Date(n || 0) : n;
                try {
                    return f(e, 'time', t, void 0 === s ? {} : s).format(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting time.', e.locale, t));
                }
                return String(a);
            }
            function b(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = r[2],
                    o = 'string' == typeof n ? new Date(n || 0) : n,
                    l = 'string' == typeof s ? new Date(s || 0) : s;
                try {
                    return f(e, 'dateTimeRange', t, void 0 === a ? {} : a).formatRange(o, l);
                } catch (t) {
                    e.onError(new c.pg('Error formatting date time range.', e.locale, t));
                }
                return String(o);
            }
            function I(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = 'string' == typeof n ? new Date(n || 0) : n;
                try {
                    return f(e, 'date', t, void 0 === s ? {} : s).formatToParts(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting date.', e.locale, t));
                }
                return [];
            }
            function v(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = 'string' == typeof n ? new Date(n || 0) : n;
                try {
                    return f(e, 'time', t, void 0 === s ? {} : s).formatToParts(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting time.', e.locale, t));
                }
                return [];
            }
            var y = r(36118),
                N = ['style', 'type', 'fallback', 'languageDisplay'];
            function R(e, t, r, i) {
                var s = e.locale,
                    a = e.onError;
                Intl.DisplayNames ||
                    a(
                        new y.IF(
                            'Intl.DisplayNames is not available in this environment.\nTry polyfilling it using "@formatjs/intl-displaynames"\n',
                            y.O4.MISSING_INTL_API,
                        ),
                    );
                var o = (0, n.J9)(i, N);
                try {
                    return t(s, o).of(r);
                } catch (e) {
                    a(new c.pg('Error formatting display name.', s, e));
                }
            }
            var P = ['type', 'style'],
                T = Date.now();
            function L(e, t, r, i) {
                void 0 === i && (i = {});
                var n = O(e, t, r, i).reduce(function (e, t) {
                    var r = t.value;
                    return ('string' != typeof r ? e.push(r) : 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += r) : e.push(r), e);
                }, []);
                return 1 === n.length ? n[0] : 0 === n.length ? '' : n;
            }
            function O(e, t, r, s) {
                var a = e.locale,
                    o = e.onError;
                (void 0 === s && (s = {}),
                    Intl.ListFormat ||
                        o(
                            new y.IF(
                                'Intl.ListFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-listformat"\n',
                                y.O4.MISSING_INTL_API,
                            ),
                        ));
                var l = (0, n.J9)(s, P);
                try {
                    var u = {},
                        h = r.map(function (e, t) {
                            if ('object' == typeof e) {
                                var r = ''.concat(T, '_').concat(t, '_').concat(T);
                                return ((u[r] = e), r);
                            }
                            return String(e);
                        });
                    return t(a, l)
                        .formatToParts(h)
                        .map(function (e) {
                            return 'literal' === e.type ? e : (0, i.__assign)((0, i.__assign)({}, e), { value: u[e.value] || e.value });
                        });
                } catch (e) {
                    o(new c.pg('Error formatting list.', a, e));
                }
                return r;
            }
            var S = [
                'style',
                'currency',
                'unit',
                'unitDisplay',
                'useGrouping',
                'minimumIntegerDigits',
                'minimumFractionDigits',
                'maximumFractionDigits',
                'minimumSignificantDigits',
                'maximumSignificantDigits',
                'compactDisplay',
                'currencyDisplay',
                'currencySign',
                'notation',
                'signDisplay',
                'unit',
                'unitDisplay',
                'numberingSystem',
                'trailingZeroDisplay',
                'roundingPriority',
                'roundingIncrement',
                'roundingMode',
            ];
            function j(e, t, r) {
                var i = e.locale,
                    s = e.formats,
                    a = e.onError;
                void 0 === r && (r = {});
                var o = r.format,
                    l = (o && (0, n.F3)(s, 'number', o, a)) || {};
                return t(i, (0, n.J9)(r, S, l));
            }
            function w(e, t, r, i) {
                void 0 === i && (i = {});
                try {
                    return j(e, t, i).format(r);
                } catch (t) {
                    e.onError(new c.pg('Error formatting number.', e.locale, t));
                }
                return String(r);
            }
            function k(e, t, r, i) {
                void 0 === i && (i = {});
                try {
                    return j(e, t, i).formatToParts(r);
                } catch (t) {
                    e.onError(new c.pg('Error formatting number.', e.locale, t));
                }
                return [];
            }
            var A = ['type'];
            function D(e, t, r, i) {
                var s = e.locale,
                    a = e.onError;
                (void 0 === i && (i = {}),
                    Intl.PluralRules ||
                        a(
                            new y.IF(
                                'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                y.O4.MISSING_INTL_API,
                            ),
                        ));
                var o = (0, n.J9)(i, A);
                try {
                    return t(s, o).select(r);
                } catch (e) {
                    a(new c.pg('Error formatting plural.', s, e));
                }
                return 'other';
            }
            var $ = ['numeric', 'style'];
            function F(e, t, r, i, s) {
                (void 0 === s && (s = {}),
                    i || (i = 'second'),
                    Intl.RelativeTimeFormat ||
                        e.onError(
                            new y.IF(
                                'Intl.RelativeTimeFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-relativetimeformat"\n',
                                y.O4.MISSING_INTL_API,
                            ),
                        ));
                try {
                    var a, o, l, u, h, m;
                    return ((a = s),
                    (o = e.locale),
                    (l = e.formats),
                    (u = e.onError),
                    void 0 === a && (a = {}),
                    (m = (!!(h = a.format) && (0, n.F3)(l, 'relative', h, u)) || {}),
                    t(o, (0, n.J9)(a, $, m))).format(r, i);
                } catch (t) {
                    e.onError(new c.pg('Error formatting relative time.', e.locale, t));
                }
                return String(r);
            }
            var _ = r(15563);
            function U(e) {
                return e
                    ? Object.keys(e).reduce(function (t, r) {
                          var i = e[r];
                          return ((t[r] = (0, _.RK)(i) ? (0, a.yU)(i) : i), t);
                      }, {})
                    : e;
            }
            var M = function (e, t, r, n) {
                    for (var s = [], o = 4; o < arguments.length; o++) s[o - 4] = arguments[o];
                    var l = U(n),
                        c = d.apply(void 0, (0, i.__spreadArray)([e, t, r, l], s, !1));
                    return Array.isArray(c) ? (0, a.SP)(c) : c;
                },
                C = function (e, t) {
                    var r,
                        s,
                        o,
                        l,
                        u,
                        h,
                        m,
                        p = e.defaultRichTextElements,
                        f = (0, i.__rest)(e, ['defaultRichTextElements']),
                        y = U(p),
                        N =
                            ((r = (0, i.__assign)((0, i.__assign)((0, i.__assign)({}, a.JF), f), { defaultRichTextElements: y })),
                            (s = (0, n.GT)(t)),
                            (l = (o = (0, i.__assign)((0, i.__assign)({}, n.JF), r)).locale),
                            (u = o.defaultLocale),
                            (h = o.onError),
                            l
                                ? !Intl.NumberFormat.supportedLocalesOf(l).length && h
                                    ? h(
                                          new c.hr(
                                              'Missing locale data for locale: "'
                                                  .concat(l, '" in Intl.NumberFormat. Using default locale: "')
                                                  .concat(u, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'),
                                          ),
                                      )
                                    : !Intl.DateTimeFormat.supportedLocalesOf(l).length &&
                                      h &&
                                      h(
                                          new c.hr(
                                              'Missing locale data for locale: "'
                                                  .concat(l, '" in Intl.DateTimeFormat. Using default locale: "')
                                                  .concat(u, '" as fallback. See https://formatjs.github.io/docs/react-intl#runtime-requirements for more details'),
                                          ),
                                      )
                                : (h &&
                                      h(
                                          new c.uo(
                                              '"locale" was not configured, using "'.concat(
                                                  u,
                                                  '" as fallback. See https://formatjs.github.io/docs/react-intl/api#intlshape for more details',
                                              ),
                                          ),
                                      ),
                                  (o.locale = o.defaultLocale || 'en')),
                            o.onWarn &&
                                o.defaultRichTextElements &&
                                'string' == typeof (m = o.messages || {})[Object.keys(m)[0]] &&
                                o.onWarn(
                                    '[@formatjs/intl] "defaultRichTextElements" was specified but "message" was not pre-compiled. \nPlease consider using "@formatjs/cli" to pre-compile your messages for performance.\nFor more details see https://formatjs.github.io/docs/getting-started/message-distribution',
                                ),
                            (0, i.__assign)((0, i.__assign)({}, o), {
                                formatters: s,
                                formatNumber: w.bind(null, o, s.getNumberFormat),
                                formatNumberToParts: k.bind(null, o, s.getNumberFormat),
                                formatRelativeTime: F.bind(null, o, s.getRelativeTimeFormat),
                                formatDate: g.bind(null, o, s.getDateTimeFormat),
                                formatDateToParts: I.bind(null, o, s.getDateTimeFormat),
                                formatTime: E.bind(null, o, s.getDateTimeFormat),
                                formatDateTimeRange: b.bind(null, o, s.getDateTimeFormat),
                                formatTimeToParts: v.bind(null, o, s.getDateTimeFormat),
                                formatPlural: D.bind(null, o, s.getPluralRules),
                                formatMessage: d.bind(null, o, s),
                                $t: d.bind(null, o, s),
                                formatList: L.bind(null, o, s.getListFormat),
                                formatListToParts: O.bind(null, o, s.getListFormat),
                                formatDisplayName: R.bind(null, o, s.getDisplayNames),
                            })),
                        P = {
                            locale: N.locale,
                            timeZone: N.timeZone,
                            fallbackOnEmptyString: N.fallbackOnEmptyString,
                            formats: N.formats,
                            defaultLocale: N.defaultLocale,
                            defaultFormats: N.defaultFormats,
                            messages: N.messages,
                            onError: N.onError,
                            defaultRichTextElements: y,
                        };
                    return (0, i.__assign)((0, i.__assign)({}, N), { formatMessage: M.bind(null, P, N.formatters), $t: M.bind(null, P, N.formatters) });
                },
                G = r(15263);
            function B(e) {
                return {
                    locale: e.locale,
                    timeZone: e.timeZone,
                    fallbackOnEmptyString: e.fallbackOnEmptyString,
                    formats: e.formats,
                    textComponent: e.textComponent,
                    messages: e.messages,
                    defaultLocale: e.defaultLocale,
                    defaultFormats: e.defaultFormats,
                    onError: e.onError,
                    onWarn: e.onWarn,
                    wrapRichTextChunksInFragment: e.wrapRichTextChunksInFragment,
                    defaultRichTextElements: e.defaultRichTextElements,
                };
            }
            let x = (function (e) {
                function t() {
                    var t = (null !== e && e.apply(this, arguments)) || this;
                    return ((t.cache = (0, n.MT)()), (t.state = { cache: t.cache, intl: C(B(t.props), t.cache), prevConfig: B(t.props) }), t);
                }
                return (
                    (0, i.__extends)(t, e),
                    (t.getDerivedStateFromProps = function (e, t) {
                        var r = t.prevConfig,
                            i = t.cache,
                            n = B(e);
                        return (0, a.bN)(r, n) ? null : { intl: C(n, i), prevConfig: n };
                    }),
                    (t.prototype.render = function () {
                        return ((0, a.HM)(this.state.intl), s.createElement(G.Kq, { value: this.state.intl }, this.props.children));
                    }),
                    (t.displayName = 'IntlProvider'),
                    (t.defaultProps = a.JF),
                    t
                );
            })(s.PureComponent);
        },
        83193: (e, t, r) => {
            let i = r(31869);
            e.exports = (e, t, r) => new i(e, r).compare(new i(t, r));
        },
    },
]);

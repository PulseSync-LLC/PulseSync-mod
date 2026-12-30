(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8776],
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
                f = (e, t, r) => {
                    let i = ((e) => {
                            for (let [t, r] of d) e = e.split(`${t}*`).join(`${t}{0,${r}}`).split(`${t}+`).join(`${t}{1,${r}}`);
                            return e;
                        })(t),
                        n = h++;
                    (a(e, n, t), (u[e] = n), (c[n] = t), (o[n] = new RegExp(t, r ? 'g' : void 0)), (l[n] = new RegExp(i, r ? 'g' : void 0)));
                };
            (f('NUMERICIDENTIFIER', '0|[1-9]\\d*'),
                f('NUMERICIDENTIFIERLOOSE', '\\d+'),
                f('NONNUMERICIDENTIFIER', `\\d*[a-zA-Z-]${m}*`),
                f('MAINVERSION', `(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`),
                f('MAINVERSIONLOOSE', `(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`),
                f('PRERELEASEIDENTIFIER', `(?:${c[u.NUMERICIDENTIFIER]}|${c[u.NONNUMERICIDENTIFIER]})`),
                f('PRERELEASEIDENTIFIERLOOSE', `(?:${c[u.NUMERICIDENTIFIERLOOSE]}|${c[u.NONNUMERICIDENTIFIER]})`),
                f('PRERELEASE', `(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`),
                f('PRERELEASELOOSE', `(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`),
                f('BUILDIDENTIFIER', `${m}+`),
                f('BUILD', `(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`),
                f('FULLPLAIN', `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`),
                f('FULL', `^${c[u.FULLPLAIN]}$`),
                f('LOOSEPLAIN', `[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`),
                f('LOOSE', `^${c[u.LOOSEPLAIN]}$`),
                f('GTLT', '((?:<|>)?=?)'),
                f('XRANGEIDENTIFIERLOOSE', `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`),
                f('XRANGEIDENTIFIER', `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`),
                f(
                    'XRANGEPLAIN',
                    `[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`,
                ),
                f(
                    'XRANGEPLAINLOOSE',
                    `[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`,
                ),
                f('XRANGE', `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`),
                f('XRANGELOOSE', `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`),
                f('COERCE', `(^|[^\\d])(\\d{1,${i}})(?:\\.(\\d{1,${i}}))?(?:\\.(\\d{1,${i}}))?(?:$|[^\\d])`),
                f('COERCERTL', c[u.COERCE], !0),
                f('LONETILDE', '(?:~>?)'),
                f('TILDETRIM', `(\\s*)${c[u.LONETILDE]}\\s+`, !0),
                (t.tildeTrimReplace = '$1~'),
                f('TILDE', `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`),
                f('TILDELOOSE', `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`),
                f('LONECARET', '(?:\\^)'),
                f('CARETTRIM', `(\\s*)${c[u.LONECARET]}\\s+`, !0),
                (t.caretTrimReplace = '$1^'),
                f('CARET', `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`),
                f('CARETLOOSE', `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`),
                f('COMPARATORLOOSE', `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`),
                f('COMPARATOR', `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`),
                f('COMPARATORTRIM', `(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`, !0),
                (t.comparatorTrimReplace = '$1$2$3'),
                f('HYPHENRANGE', `^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`),
                f('HYPHENRANGELOOSE', `^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`),
                f('STAR', '(<|>)?=?\\s*\\*'),
                f('GTE0', '^\\s*>=\\s*0\\.0\\.0\\s*$'),
                f('GTE0PRE', '^\\s*>=\\s*0\\.0\\.0-0\\s*$'));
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
        53470: (e, t, r) => {
            'use strict';
            var i;
            (r.d(t, { $: () => i }),
                (function (e) {
                    ((e.RU = 'ru'),
                        (e.EN = 'en'),
                        (e.UK = 'uk'),
                        (e.BE = 'be'),
                        (e.KK = 'kk'),
                        (e.HY = 'hy'),
                        (e.AZ = 'az'),
                        (e.KA = 'ka'),
                        (e.HE = 'he'),
                        (e.UZ = 'uz'),
                        (e.TG = 'tg'),
                        (e.TR = 'tr'),
                        (e.JA = 'ja'),
                        (e.ZH = 'zh'),
                        (e.KO = 'ko'),
                        (e.TH = 'th'),
                        (e.ID = 'id'),
                        (e.DE = 'de'),
                        (e.EL = 'el'),
                        (e.RO = 'ro'),
                        (e.MO = 'mo'),
                        (e.AR = 'ar'));
                })(i || (i = {})));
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
        66489: (e, t, r) => {
            var i = r(24794);
            e.exports = 'object' == typeof i && i.env && i.env.NODE_DEBUG && /\bsemver\b/i.test(i.env.NODE_DEBUG) ? (...e) => console.error('SEMVER', ...e) : () => {};
        },
        72113: (e, t, r) => {
            'use strict';
            r.d(t, { N: () => u });
            var i = r(12540),
                n = r(70767),
                s = r(5332),
                a = r(53548),
                o = r(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: t, className: r, containerClassName: a, children: c, ...u } = e,
                        h = (0, n.y)(t, null),
                        m = (0, s.L)({ listenIsScrolling: !0, elementRef: h });
                    return (0, o.jsx)('div', {
                        className: (0, i.t)(l.root, { [l.root_scrolling]: m, [l.root_notScrolling]: !m }, r),
                        ref: h,
                        ...u,
                        children: (0, o.jsx)('div', { className: (0, i.t)(l.container, a), children: c }),
                    });
                },
                u = (0, a.forwardRef)((e, t) => (0, o.jsx)(c, { forwardRef: t, ...e }));
        },
        78299: (e, t, r) => {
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
                        objectsCount: f = 0,
                        displayReasonId: p = '',
                        filterKey: g = '',
                        filterValue: E = '',
                        filterPos: I = 0,
                        loadedViewUuid: b = '',
                    } = t,
                    v = (0, i.makeMetaParams)(3),
                    _ = {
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
                        objectsCount: f,
                        displayReasonId: p,
                        filterKey: g,
                        filterValue: E,
                        filterPos: I,
                        loadedViewUuid: b,
                        _meta: v,
                    };
                e.trackEvent('LandingBlock.Loaded', _);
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
                            entityPosX: f = 1,
                            entityPosY: p = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: I = '',
                            filterValue: b = '',
                            filterPos: v = 0,
                            loadedViewUuid: _ = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        N = {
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
                            entityPosX: f,
                            entityPosY: p,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: I,
                            filterValue: b,
                            filterPos: v,
                            loadedViewUuid: _,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Showed', N);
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
                            entityPosX: f = 1,
                            entityPosY: p = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: I = '',
                            filterValue: b = '',
                            filterPos: v = 0,
                            loadedViewUuid: _ = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        N = {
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
                            entityPosX: f,
                            entityPosY: p,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: I,
                            filterValue: b,
                            filterPos: v,
                            loadedViewUuid: _,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.Hidden', N);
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
                            objectsCount: f = 0,
                            displayReasonId: p = '',
                            filterKey: g = '',
                            filterValue: E = '',
                            filterPos: I = 0,
                            deepLink: b = '',
                        } = t,
                        v = (0, i.makeMetaParams)(1),
                        _ = {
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
                            objectsCount: f,
                            displayReasonId: p,
                            filterKey: g,
                            filterValue: E,
                            filterPos: I,
                            deepLink: b,
                            _meta: v,
                        };
                    e.trackEvent('LandingBlock.Navigated', _);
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
                            entityPosX: f = 1,
                            entityPosY: p = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: I = '',
                            filterValue: b = '',
                            filterPos: v = 0,
                            loadedViewUuid: _ = '',
                            deepLink: y = '',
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
                            entityPosX: f,
                            entityPosY: p,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: I,
                            filterValue: b,
                            filterPos: v,
                            loadedViewUuid: _,
                            deepLink: y,
                            _meta: N,
                        };
                    e.trackEvent('LandingBlock.Navigated', R);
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
                            objectsCount: f = 0,
                            displayReasonId: p = '',
                            filterKey: g = '',
                            filterValue: E = '',
                            filterPos: I = 0,
                        } = t,
                        b = (0, i.makeMetaParams)(1),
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
                            objectsCount: f,
                            displayReasonId: p,
                            filterKey: g,
                            filterValue: E,
                            filterPos: I,
                            _meta: b,
                        };
                    e.trackEvent('LandingBlock.Started', v);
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
                            entityPosX: f = 1,
                            entityPosY: p = 1,
                            objectsCount: g = 0,
                            displayReasonId: E = '',
                            filterKey: I = '',
                            filterValue: b = '',
                            filterPos: v = 0,
                            loadedViewUuid: _ = '',
                        } = t,
                        y = (0, i.makeMetaParams)(3),
                        N = {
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
                            entityPosX: f,
                            entityPosY: p,
                            objectsCount: g,
                            displayReasonId: E,
                            filterKey: I,
                            filterValue: b,
                            filterPos: v,
                            loadedViewUuid: _,
                            _meta: y,
                        };
                    e.trackEvent('LandingBlock.ActionPerformed', N);
                }));
            let i = r(69194),
                n = r(80822);
        },
        81730: (e, t, r) => {
            'use strict';
            r.d(t, { A: () => B });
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
                        f = e.defaultFormats,
                        p = e.fallbackOnEmptyString,
                        g = e.onError,
                        E = e.timeZone,
                        I = e.defaultRichTextElements;
                    void 0 === r && (r = { id: '' });
                    var b = r.id,
                        v = r.defaultMessage;
                    (0, n.V1)(
                        !!b,
                        '[@formatjs/intl] An `id` must be provided to format a message. You can either:\n1. Configure your build toolchain with [babel-plugin-formatjs](https://formatjs.github.io/docs/tooling/babel-plugin)\nor [@formatjs/ts-transformer](https://formatjs.github.io/docs/tooling/ts-transformer) OR\n2. Configure your `eslint` config to include [eslint-plugin-formatjs](https://formatjs.github.io/docs/tooling/linter#enforce-id)\nto autofix this issue',
                    );
                    var _ = String(b),
                        y = h && Object.prototype.hasOwnProperty.call(h, _) && h[_];
                    if (Array.isArray(y) && 1 === y.length && y[0].type === o.TYPE.literal) return y[0].value;
                    if (!s && y && 'string' == typeof y && !I) return y.replace(/'\{(.*?)\}'/gi, '{$1}');
                    if (((s = (0, i.__assign)((0, i.__assign)({}, I), s || {})), (u = m(u, E)), (f = m(f, E)), !y)) {
                        if (!1 === p && '' === y) return y;
                        if (((!v || (l && l.toLowerCase() !== d.toLowerCase())) && g(new c.sb(r, l)), v))
                            try {
                                var N = t.getMessageFormat(v, d, f, a);
                                return N.format(s);
                            } catch (e) {
                                return (
                                    g(new c.Ho('Error formatting default message for: "'.concat(_, '", rendering default message verbatim'), l, r, e)),
                                    'string' == typeof v ? v : _
                                );
                            }
                        return _;
                    }
                    try {
                        var N = t.getMessageFormat(y, l, u, (0, i.__assign)({ formatters: t }, a || {}));
                        return N.format(s);
                    } catch (e) {
                        g(new c.Ho('Error formatting message: "'.concat(_, '", using ').concat(v ? 'default message' : 'id', ' as fallback.'), l, r, e));
                    }
                    if (v)
                        try {
                            var N = t.getMessageFormat(v, d, f, a);
                            return N.format(s);
                        } catch (e) {
                            g(new c.Ho('Error formatting the default message for: "'.concat(_, '", rendering message verbatim'), l, r, e));
                        }
                    return 'string' == typeof y ? y : 'string' == typeof v ? v : _;
                },
                f = [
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
            function p(e, t, r, s) {
                var a = e.locale,
                    o = e.formats,
                    l = e.onError,
                    c = e.timeZone;
                void 0 === s && (s = {});
                var u = s.format,
                    h = (0, i.__assign)((0, i.__assign)({}, c && { timeZone: c }), u && (0, n.F3)(o, t, u, l)),
                    m = (0, n.J9)(s, f, h);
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
                    return p(e, 'date', t, void 0 === s ? {} : s).format(a);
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
                    return p(e, 'time', t, void 0 === s ? {} : s).format(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting time.', e.locale, t));
                }
                return String(a);
            }
            function I(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = r[2],
                    o = 'string' == typeof n ? new Date(n || 0) : n,
                    l = 'string' == typeof s ? new Date(s || 0) : s;
                try {
                    return p(e, 'dateTimeRange', t, void 0 === a ? {} : a).formatRange(o, l);
                } catch (t) {
                    e.onError(new c.pg('Error formatting date time range.', e.locale, t));
                }
                return String(o);
            }
            function b(e, t) {
                for (var r = [], i = 2; i < arguments.length; i++) r[i - 2] = arguments[i];
                var n = r[0],
                    s = r[1],
                    a = 'string' == typeof n ? new Date(n || 0) : n;
                try {
                    return p(e, 'date', t, void 0 === s ? {} : s).formatToParts(a);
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
                    return p(e, 'time', t, void 0 === s ? {} : s).formatToParts(a);
                } catch (t) {
                    e.onError(new c.pg('Error formatting time.', e.locale, t));
                }
                return [];
            }
            var _ = r(36118),
                y = ['style', 'type', 'fallback', 'languageDisplay'];
            function N(e, t, r, i) {
                var s = e.locale,
                    a = e.onError;
                Intl.DisplayNames ||
                    a(
                        new _.IF(
                            'Intl.DisplayNames is not available in this environment.\nTry polyfilling it using "@formatjs/intl-displaynames"\n',
                            _.O4.MISSING_INTL_API,
                        ),
                    );
                var o = (0, n.J9)(i, y);
                try {
                    return t(s, o).of(r);
                } catch (e) {
                    a(new c.pg('Error formatting display name.', s, e));
                }
            }
            var R = ['type', 'style'],
                L = Date.now();
            function T(e, t, r, i) {
                void 0 === i && (i = {});
                var n = P(e, t, r, i).reduce(function (e, t) {
                    var r = t.value;
                    return ('string' != typeof r ? e.push(r) : 'string' == typeof e[e.length - 1] ? (e[e.length - 1] += r) : e.push(r), e);
                }, []);
                return 1 === n.length ? n[0] : 0 === n.length ? '' : n;
            }
            function P(e, t, r, s) {
                var a = e.locale,
                    o = e.onError;
                (void 0 === s && (s = {}),
                    Intl.ListFormat ||
                        o(
                            new _.IF(
                                'Intl.ListFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-listformat"\n',
                                _.O4.MISSING_INTL_API,
                            ),
                        ));
                var l = (0, n.J9)(s, R);
                try {
                    var u = {},
                        h = r.map(function (e, t) {
                            if ('object' == typeof e) {
                                var r = ''.concat(L, '_').concat(t, '_').concat(L);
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
            var j = [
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
            function O(e, t, r) {
                var i = e.locale,
                    s = e.formats,
                    a = e.onError;
                void 0 === r && (r = {});
                var o = r.format,
                    l = (o && (0, n.F3)(s, 'number', o, a)) || {};
                return t(i, (0, n.J9)(r, j, l));
            }
            function S(e, t, r, i) {
                void 0 === i && (i = {});
                try {
                    return O(e, t, i).format(r);
                } catch (t) {
                    e.onError(new c.pg('Error formatting number.', e.locale, t));
                }
                return String(r);
            }
            function w(e, t, r, i) {
                void 0 === i && (i = {});
                try {
                    return O(e, t, i).formatToParts(r);
                } catch (t) {
                    e.onError(new c.pg('Error formatting number.', e.locale, t));
                }
                return [];
            }
            var k = ['type'];
            function A(e, t, r, i) {
                var s = e.locale,
                    a = e.onError;
                (void 0 === i && (i = {}),
                    Intl.PluralRules ||
                        a(
                            new _.IF(
                                'Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n',
                                _.O4.MISSING_INTL_API,
                            ),
                        ));
                var o = (0, n.J9)(i, k);
                try {
                    return t(s, o).select(r);
                } catch (e) {
                    a(new c.pg('Error formatting plural.', s, e));
                }
                return 'other';
            }
            var D = ['numeric', 'style'];
            function $(e, t, r, i, s) {
                (void 0 === s && (s = {}),
                    i || (i = 'second'),
                    Intl.RelativeTimeFormat ||
                        e.onError(
                            new _.IF(
                                'Intl.RelativeTimeFormat is not available in this environment.\nTry polyfilling it using "@formatjs/intl-relativetimeformat"\n',
                                _.O4.MISSING_INTL_API,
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
                    t(o, (0, n.J9)(a, D, m))).format(r, i);
                } catch (t) {
                    e.onError(new c.pg('Error formatting relative time.', e.locale, t));
                }
                return String(r);
            }
            var F = r(15563);
            function C(e) {
                return e
                    ? Object.keys(e).reduce(function (t, r) {
                          var i = e[r];
                          return ((t[r] = (0, F.RK)(i) ? (0, a.yU)(i) : i), t);
                      }, {})
                    : e;
            }
            var U = function (e, t, r, n) {
                    for (var s = [], o = 4; o < arguments.length; o++) s[o - 4] = arguments[o];
                    var l = C(n),
                        c = d.apply(void 0, (0, i.__spreadArray)([e, t, r, l], s, !1));
                    return Array.isArray(c) ? (0, a.SP)(c) : c;
                },
                x = function (e, t) {
                    var r,
                        s,
                        o,
                        l,
                        u,
                        h,
                        m,
                        f = e.defaultRichTextElements,
                        p = (0, i.__rest)(e, ['defaultRichTextElements']),
                        _ = C(f),
                        y =
                            ((r = (0, i.__assign)((0, i.__assign)((0, i.__assign)({}, a.JF), p), { defaultRichTextElements: _ })),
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
                                formatNumber: S.bind(null, o, s.getNumberFormat),
                                formatNumberToParts: w.bind(null, o, s.getNumberFormat),
                                formatRelativeTime: $.bind(null, o, s.getRelativeTimeFormat),
                                formatDate: g.bind(null, o, s.getDateTimeFormat),
                                formatDateToParts: b.bind(null, o, s.getDateTimeFormat),
                                formatTime: E.bind(null, o, s.getDateTimeFormat),
                                formatDateTimeRange: I.bind(null, o, s.getDateTimeFormat),
                                formatTimeToParts: v.bind(null, o, s.getDateTimeFormat),
                                formatPlural: A.bind(null, o, s.getPluralRules),
                                formatMessage: d.bind(null, o, s),
                                $t: d.bind(null, o, s),
                                formatList: T.bind(null, o, s.getListFormat),
                                formatListToParts: P.bind(null, o, s.getListFormat),
                                formatDisplayName: N.bind(null, o, s.getDisplayNames),
                            })),
                        R = {
                            locale: y.locale,
                            timeZone: y.timeZone,
                            fallbackOnEmptyString: y.fallbackOnEmptyString,
                            formats: y.formats,
                            defaultLocale: y.defaultLocale,
                            defaultFormats: y.defaultFormats,
                            messages: y.messages,
                            onError: y.onError,
                            defaultRichTextElements: _,
                        };
                    return (0, i.__assign)((0, i.__assign)({}, y), { formatMessage: U.bind(null, R, y.formatters), $t: U.bind(null, R, y.formatters) });
                },
                M = r(15263);
            function G(e) {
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
            let B = (function (e) {
                function t() {
                    var t = (null !== e && e.apply(this, arguments)) || this;
                    return ((t.cache = (0, n.MT)()), (t.state = { cache: t.cache, intl: x(G(t.props), t.cache), prevConfig: G(t.props) }), t);
                }
                return (
                    (0, i.__extends)(t, e),
                    (t.getDerivedStateFromProps = function (e, t) {
                        var r = t.prevConfig,
                            i = t.cache,
                            n = G(e);
                        return (0, a.bN)(r, n) ? null : { intl: x(n, i), prevConfig: n };
                    }),
                    (t.prototype.render = function () {
                        return ((0, a.HM)(this.state.intl), s.createElement(M.Kq, { value: this.state.intl }, this.props.children));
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
        84188: (e, t, r) => {
            'use strict';
            r.d(t, { Sz: () => c, gu: () => u });
            var i = r(12540),
                n = r(19696),
                s = r(53548),
                a = r(88800),
                o = {
                    root: '_root_16yje_1',
                    root_center_ru: '_root_center_ru_16yje_9',
                    root_center_en: '_root_center_en_16yje_13',
                    root_left: '_root_left_16yje_17',
                    root_left_ru: '_root_left_ru_16yje_20',
                    root_left_en: '_root_left_en_16yje_24',
                    root_size_xxxs: '_root_size_xxxs_16yje_28',
                    root_size_xxs: '_root_size_xxs_16yje_31',
                    root_size_xs: '_root_size_xs_16yje_34',
                    root_size_s: '_root_size_s_16yje_37',
                    root_size_m: '_root_size_m_16yje_40',
                    root_size_l: '_root_size_l_16yje_43',
                    root_size_xl: '_root_size_xl_16yje_46',
                    root_size_xxl: '_root_size_xxl_16yje_49',
                    leftLogoContainer: '_leftLogoContainer_16yje_53',
                    leftIconContainer: '_leftIconContainer_16yje_59',
                    collapsedIconContainer: '_collapsedIconContainer_16yje_60',
                    leftIconContainer_collapsed: '_leftIconContainer_collapsed_16yje_74',
                    leftIconContainer_collapsed_animate: '_leftIconContainer_collapsed_animate_16yje_79',
                    leftIconContainer_animate: '_leftIconContainer_animate_16yje_89',
                    centerIcon: '_centerIcon_16yje_100',
                    leftIcon: '_leftIcon_16yje_59',
                    collapsedIcon: '_collapsedIcon_16yje_60',
                },
                l = (function (e) {
                    return ((e.LEFT = 'left'), (e.CENTER = 'center'), e);
                })({}),
                c = (function (e) {
                    return ((e.RU = 'Ru'), (e.EN = 'En'), e);
                })({}),
                u = (e) => {
                    let { size: t = 'xl', alignIcon: r = l.LEFT, lang: u = c.RU, collapsed: h, shownAnimation: m, className: d, ...f } = e,
                        p = (0, s.useMemo)(() => {
                            switch (r) {
                                case l.LEFT:
                                    return (0, a.jsxs)('div', {
                                        className: o.leftLogoContainer,
                                        children: [
                                            (0, a.jsx)('div', {
                                                className: (0, i.t)(o.leftIconContainer, { [o.leftIconContainer_collapsed]: h, [o.leftIconContainer_animate]: m }),
                                                children: (0, a.jsx)(n.t, { variant: 'musicLogoLeft'.concat(u), className: o.leftIcon }),
                                            }),
                                            (0, a.jsx)('div', {
                                                className: o.collapsedIconContainer,
                                                children: (0, a.jsx)(n.t, { variant: 'musicLogo', className: o.collapsedIcon }),
                                            }),
                                        ],
                                    });
                                case l.CENTER:
                                    return (0, a.jsx)(n.t, { variant: 'musicLogoCenter'.concat(u), className: o.centerIcon });
                                default:
                                    return;
                            }
                        }, [r, u, h, m]);
                    return (0, a.jsx)('div', {
                        className: (0, i.t)(o.root, o['root_size_'.concat(t)], o['root_'.concat(r)], o['root_'.concat(r, '_').concat(u.toLocaleLowerCase())], d),
                        ...f,
                        children: p,
                    });
                };
        },
        91987: (e, t, r) => {
            'use strict';
            r.d(t, { v: () => L });
            var i = r(88800),
                n = r(53548),
                s = r(54020),
                a = r(78299),
                o = r(80822);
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
            class f extends Error {
                diagnostic;
                constructor(e) {
                    (super(e.message), (this.name = 'EvgenValidationError'), (this.diagnostic = e));
                }
            }
            let p = (e) => 'string' == typeof e && !!e.trim(),
                g = (e, t) => Number.isInteger(e) && e >= t,
                E = new Set([
                    'LandingBlock.ActionPerformed',
                    'LandingBlock.Hidden',
                    'LandingBlock.Loaded',
                    'LandingBlock.Navigated',
                    'LandingBlock.Showed',
                    'LandingBlock.Started',
                ]);
            class I {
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
                                p(i.pageId) || r.push('screen.pageId'),
                                p(i.screenViewUuid) || r.push('screen.screenViewUuid'),
                                i.pageId !== o.AppScreen.DynamicScreen || p(i.skeletonId) || r.push('screen.skeletonId'),
                                ((void 0 !== i.mainObjectId && 'string' != typeof i.mainObjectId) ||
                                    (void 0 !== i.mainObjectType && i.mainObjectType !== o.DomainObjectType.NonApplicable && 'string' != typeof i.mainObjectId) ||
                                    (void 0 === i.mainObjectType && void 0 !== i.mainObjectId)) &&
                                    r.push('screen.mainObjectType', 'screen.mainObjectId'),
                                t.includes('tab') && !e.tab && r.push('tab'),
                                e.tab && ('string' != typeof e.tab.tabId && r.push('tab.tabId'), g(e.tab.tabPos, -1) || r.push('tab.tabPos')),
                                t.includes('filter') && !e.filter && r.push('filter'),
                                e.filter &&
                                    (p(e.filter.filterKey) || r.push('filter.filterKey'),
                                    p(e.filter.filterValue) || r.push('filter.filterValue'),
                                    g(e.filter.filterPos, 1) || r.push('filter.filterPos')),
                                'string' != typeof e.block.blockId && r.push('block.blockId'),
                                'string' != typeof e.block.blockType && r.push('block.blockType'),
                                g(e.block.blockPosX, 0) || r.push('block.blockPosX'),
                                g(e.block.blockPosY, 0) || r.push('block.blockPosY'),
                                g(e.block.objectsCount, 0) || r.push('block.objectsCount'),
                                t.includes('object') && !e.object && r.push('object'),
                                t.includes('object') &&
                                    e.object &&
                                    (p(e.object.objectType) || r.push('object.objectType'),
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
                    if ((this.onDiagnostic(e), 'throw' === this.validationMode)) throw new f(e);
                    return !1;
                }
            }
            var b = r(64179),
                v = r(32237);
            let _ = ({ children: e, hash: t }) => {
                let r = (0, n.useRef)(void 0);
                return (void 0 === t && (r.current ??= (0, s.A)()), (0, i.jsx)(v.m, { value: t ?? r.current, children: e }));
            };
            var y = r(21450);
            let N = ({ children: e, client: t }) => (0, i.jsx)(y.I, { value: t, children: e }),
                R = ({ allowAnalyticsLogs: e, children: t, evgenUserParam: r, logger: a, metrika: o }) => {
                    let { hash: l } = (0, b.g)(),
                        c = (0, n.useRef)(e),
                        u = (0, n.useRef)(l),
                        h = (0, n.useRef)(r),
                        m = (0, n.useRef)(a),
                        d = (0, n.useRef)(o);
                    ((c.current = e), (u.current = l), (h.current = r), (m.current = a), (d.current = o));
                    let f = (0, n.useRef)(null),
                        p = (0, n.useRef)(null);
                    return (
                        (f.current ??= new I({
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
                            p.current && (clearTimeout(p.current), (p.current = null));
                            let e = f.current;
                            return () => {
                                p.current = setTimeout(() => {
                                    ((p.current = null), e?.dispose().catch(() => void 0));
                                });
                            };
                        }, []),
                        (0, i.jsx)(N, { client: f.current, children: t })
                    );
                },
                L = ({ hash: e, ...t }) => (0, i.jsx)(_, { hash: e, children: (0, i.jsx)(R, { ...t }) });
        },
    },
]);

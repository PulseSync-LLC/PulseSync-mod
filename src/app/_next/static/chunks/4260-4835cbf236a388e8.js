(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4260, 6363],
    {
        7628: (e, t, s) => {
            'use strict';
            s.d(t, { H: () => m });
            var i = s(88800),
                a = s(74648),
                r = s(58390),
                n = s(17392),
                o = s(29993),
                l = s(96817),
                c = s(29504),
                d = s(99890),
                u = s(4086),
                _ = s(41928);
            let m = (e) => {
                let { size: t = 'm', variant: s = 'default', color: m = 'primary', withRipple: h = !0, buttonText: p, isBlock: x, key: v, className: g } = e,
                    b = (0, r.useRouter)(),
                    k = (0, _.N)().get(u.QG),
                    y = (0, o.c)(() => {
                        k.authorizationUrl && ((0, d.uV)({ stage: 'attempt-start', trigger: 'user' }), b.push(k.authorizationUrl));
                    });
                return (0, i.jsx)(
                    l.$,
                    {
                        onClick: y,
                        className: g,
                        isBlock: x,
                        color: m,
                        variant: s,
                        size: t,
                        radius: 'xxxl',
                        withRipple: h,
                        'data-test-id': n.S7.UNAUTHORIZED_BUTTON,
                        children: p || (0, i.jsx)(c.HL, { variant: 'div', size: 'l', lineClamp: 1, children: (0, i.jsx)(a.A, { id: 'authorization.enter-button' }) }),
                    },
                    v,
                );
            };
        },
        9184: (e) => {
            e.exports = {
                root: 'SomethingWentWrong_root__d77VJ',
                content: 'SomethingWentWrong_content__8_YkJ',
                content_shrink: 'SomethingWentWrong_content_shrink__GOR_7',
                navigation: 'SomethingWentWrong_navigation__a8eMG',
                navigation_desktop: 'SomethingWentWrong_navigation_desktop__WGGBX',
                icon: 'SomethingWentWrong_icon__f15_y',
                title: 'SomethingWentWrong_title__Kn89B',
                important: 'SomethingWentWrong_important__namIb',
                text: 'SomethingWentWrong_text__KEfGc',
                button: 'SomethingWentWrong_button__dmh7t',
            };
        },
        33932: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'ControlsBar_root__hZQ_Z',
                item: 'ControlsBar_item__Y7iTC',
                item_buttonArrow: 'ControlsBar_item_buttonArrow__y_Ku0',
                controls: 'ControlsBar_controls__yRO8t',
                trailerIcon: 'ControlsBar_trailerIcon__areYT',
                controls_disabled: 'ControlsBar_controls_disabled___S7Rg',
                likeIcon: 'ControlsBar_likeIcon__eJvkI',
            };
        },
        34250: (e) => {
            e.exports = {
                card_root: 'HorizontalCardContainer_root__YoAAP',
                root: 'EntityMeta_root__Zn4Th',
                root_disabled: 'EntityMeta_root_disabled__u3DaR',
                albumLink: 'EntityMeta_albumLink__vxRG7',
                artistCaption: 'EntityMeta_artistCaption__3JqiO',
                artistLink: 'EntityMeta_artistLink__rMKgI',
                description: 'EntityMeta_description__cSa2I',
                explicitMark: 'EntityMeta_explicitMark__wOyns',
                likesCount: 'EntityMeta_likesCount__cw2GN',
                subtitle: 'EntityMeta_subtitle__yE1NK',
                title: 'EntityMeta_title__6_ChR',
                titleContainer: 'EntityMeta_titleContainer__WMe1r',
                version: 'EntityMeta_version__7Z948',
                root_disliked: 'EntityMeta_root_disliked__PhzHW',
                title_withVersion: 'EntityMeta_title_withVersion__rbXWv',
                text: 'EntityMeta_text___lB4k',
                icon: 'EntityMeta_icon__tTxs3',
            };
        },
        42674: (e) => {
            e.exports = {
                root: 'Login_root__VtFg_',
                title: 'Login_title__dqQz1',
                important: 'Login_important__Z8S9I',
                text: 'Login_text__1uju5',
                button: 'Login_button__ZYvZY',
            };
        },
        46811: (e, t, s) => {
            'use strict';
            s.d(t, { M: () => Y });
            var i = s(88800),
                a = s(65724),
                r = s(84961),
                n = s(53548),
                o = s(7356),
                l = s(45149),
                c = s(4638),
                d = s(67618),
                u = s(17392),
                _ = s(18593),
                m = s(29993),
                h = s(79070),
                p = s(52073),
                x = s(29504),
                v = s(60757),
                g = s(29008),
                b = s(13946),
                k = s(5407),
                y = s(84384),
                C = s(4795),
                N = s(78940),
                T = s(55693),
                j = s(39079),
                E = s(72288),
                A = s(62270),
                S = s.n(A),
                f = s(76816),
                I = s(8990),
                M = s(91292),
                w = s(39267),
                L = s(52300),
                z = s(92966),
                q = s(57934),
                R = s(49738),
                H = s(56446),
                U = s(64546),
                W = s(33932),
                B = s.n(W);
            let D = (0, r.PA)((e) => {
                    var t;
                    let { className: s, album: r, likeIconSize: l = 'xxs' } = e,
                        { user: c, trailer: d } = (0, E.g)(),
                        u = (0, k.P)(),
                        { sendLikeSearchFeedback: _ } = (0, T.z)(),
                        h = (0, z.K)(r),
                        [p, x] = (0, n.useState)(!1),
                        v = (0, m.c)(async () => {
                            (p || r.isLiked || (x(!0), null == _ || _()), await h());
                        }),
                        g = (0, q.F)(),
                        b = (0, m.c)((e) => {
                            if ((e.stopPropagation(), u())) return void e.preventDefault();
                            (d.openAlbumTrailer(r.id), g(o.DomainObjectType.Album, String(r.id)));
                        });
                    return (0, i.jsxs)('div', {
                        className: (0, a.$)(B().root, B().controls, s, { [B().controls_disabled]: !r.isAvailable }),
                        children: [
                            r.isAvailable &&
                                (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        (0, i.jsx)(U.WithOffline, {
                                            fallback: (0, i.jsx)(R.c, {
                                                size: 'xs',
                                                iconSize: l,
                                                className: (0, a.$)(B().item, B().likeIcon),
                                                isLiked: r.isLiked,
                                                onClick: v,
                                                disabled: !c.isAuthorized,
                                            }),
                                        }),
                                        (null == (t = r.trailer) ? void 0 : t.isAvailable) &&
                                            (0, i.jsx)(U.WithOffline, {
                                                fallback: (0, i.jsx)(H.k, {
                                                    className: (0, a.$)(B().item, B().trailerIcon),
                                                    iconSize: 'xs',
                                                    variant: 'text',
                                                    onClick: b,
                                                    withRipple: !1,
                                                }),
                                            }),
                                    ],
                                }),
                            (0, i.jsx)('div', {
                                className: (0, a.$)(B().item, B().item_buttonArrow),
                                children: (0, i.jsx)(L.I, { className: S().buttonArrow, variant: 'arrowRight', size: 'xs' }),
                            }),
                        ],
                    });
                }),
                Y = (0, r.PA)((e) => {
                    let { className: t, album: s, pageId: r, coverClassName: A, playButtonIconSize: L, likeIconSize: z, shouldShowReleaseYear: q, description: R } = e,
                        H = (0, g.r)(s.type),
                        U = (0, l.D)(),
                        { from: W } = (0, y.f)({ pageId: r }),
                        [B, Y] = (0, n.useState)(!1),
                        $ = (0, c.g)(),
                        P = (0, N.Z)(s.url),
                        O = (0, k.P)(),
                        { sendNavigateSearchFeedback: Z, sendPlaySearchFeedback: V } = (0, T.z)(),
                        K = (0, d.S)(),
                        {
                            paywall: { modal: F },
                        } = (0, E.g)(),
                        G = (0, C.N)(),
                        {
                            isPlaying: J,
                            isCurrent: Q,
                            togglePlay: X,
                        } = (0, j.D)({ playContextParams: { contextData: { type: _.K.Album, meta: { id: s.id }, from: W }, loadContextMeta: !0 } }),
                        ee = (0, v.c)({ album: s, callback: P }),
                        et = (0, v.c)({ album: s, callback: X }),
                        es = (0, m.c)((e) => {
                            (null == Z || Z(), K({ to: o.AppScreen.AlbumScreen }), ee(e));
                        }),
                        ei = (0, m.c)(() => {
                            if (!O()) {
                                if (G) return void F.open();
                                (B || J || (Y(!0), null == V || V()), et(), J || $());
                            }
                        }),
                        ea = (0, m.c)((e) => {
                            ((0, p.P)(e, S().ripple), es(e));
                        }),
                        er = (0, m.c)((e) => {
                            (e.stopPropagation(), es(e));
                        }),
                        en = (0, n.useCallback)(
                            (e) =>
                                (0, i.jsx)(w.q, {
                                    isAvailable: s.isAvailable,
                                    isDisliked: !1,
                                    coverUri: s.coverUri,
                                    title: s.title,
                                    className: (0, a.$)(S().playButtonCell, A),
                                    alt: ''.concat(H, ' ').concat(s.title),
                                    radius: 'xs',
                                    ...e,
                                }),
                            [s.coverUri, s.isAvailable, s.title, A, H],
                        ),
                        eo = null == en ? void 0 : en({ onPlayButtonClick: ei, isPlaying: J, isCurrent: Q, playButtonIconSize: L }),
                        el = (0, n.useMemo)(
                            () =>
                                s.url && s.isAvailable
                                    ? (0, i.jsx)(M.N, { className: (0, a.$)(S().text, S().titleLink), href: s.url, onClick: er, children: s.title })
                                    : (0, i.jsx)(x.HL, { className: (0, a.$)(S().text, S().titleText), size: 'm', variant: 'div', type: 'text', children: s.title }),
                            [s.isAvailable, s.title, s.url, er],
                        ),
                        ec = (0, n.useCallback)(
                            (e, t) => {
                                var a;
                                return (null == (a = s.artists) ? void 0 : a.length)
                                    ? (0, i.jsx)(b.i, { linkClassName: e, captionClassName: t, artists: s.artists, lineClamp: 1, withLink: s.isAvailable })
                                    : null;
                            },
                            [s.artists, s.isAvailable],
                        ),
                        ed = (0, h.L)(() => [s.artistNames, s.title, s.version].filter(Boolean).join(' '));
                    return (0, i.jsxs)(I.C, {
                        ref: U,
                        className: (0, a.$)(S().root, { [S().root_disabled]: !s.isAvailable }, t),
                        'aria-label': ed,
                        onClick: ea,
                        'data-test-id': u.Kq.album.HORIZONTAL_ALBUM_CARD,
                        children: [
                            eo,
                            (0, i.jsx)(f.r, {
                                isDisabled: !s.isAvailable,
                                version: s.version,
                                title: el,
                                artistsComponent: ec,
                                getDescriptionTexts: s.getDescriptionTexts,
                                explicitMarkVariant: s.explicitDisclaimer,
                                likesCount: s.isNonMusic ? s.actualLikesCount : void 0,
                                isLiked: s.isNonMusic ? s.isLiked : void 0,
                                releaseYear: s.isNonMusic && q ? s.year : void 0,
                                description: R,
                            }),
                            (0, i.jsx)(D, { className: S().controlsBar, album: s, likeIconSize: z }),
                        ],
                    });
                });
        },
        57328: (e, t, s) => {
            'use strict';
            s.d(t, { WithAuth: () => p });
            var i = s(88800),
                a = s(84961),
                r = s(58390),
                n = s(65724),
                o = s(74648),
                l = s(29504),
                c = s(7628),
                d = s(42674),
                u = s.n(d);
            let _ = (0, a.PA)(() =>
                (0, i.jsxs)('div', {
                    className: u().root,
                    children: [
                        (0, i.jsx)(l.DZ, {
                            className: (0, n.$)(u().title, u().important),
                            variant: 'h3',
                            size: 'xs',
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-title' }),
                        }),
                        (0, i.jsx)(l.HL, {
                            className: (0, n.$)(u().text, u().important),
                            variant: 'span',
                            type: 'text',
                            size: 'l',
                            weight: 'normal',
                            children: (0, i.jsx)(o.A, { id: 'authorization.enter-text' }),
                        }),
                        (0, i.jsx)(c.H, { size: 'l', className: u().button }),
                    ],
                }),
            );
            var m = s(4370),
                h = s(72288);
            let p = (0, a.PA)((e) => {
                let { children: t, withRedirectToMainPage: s } = e,
                    { user: a } = (0, h.g)();
                return a.isAuthorized ? t : (s && (0, r.redirect)(m.Z.main.href), (0, i.jsx)(_, {}));
            });
        },
        62270: (e) => {
            e.exports = {
                buttonArrow: 'EntityCard_buttonArrow__ussa7',
                titleLink: 'EntityCard_titleLink__3ucPa',
                titleText: 'EntityCard_titleText___EU9t',
                root: 'EntityCard_root__HNsWx',
                root_disabled: 'EntityCard_root_disabled__qdBaH',
                ripple: 'EntityCard_ripple__iMHNo',
                playButtonCell: 'EntityCard_playButtonCell__AYoR5',
                controlsBarCell: 'EntityCard_controlsBarCell__GpbEX',
                text: 'EntityCard_text__hChwj',
            };
        },
        66363: (e, t, s) => {
            'use strict';
            s.d(t, { NS: () => r, Nh: () => a, xW: () => n });
            var i = s(9519);
            let a = (e) => 'object' == typeof e && null !== e && 'request' in e && null !== e.request;
            class r {
                getHeaders(e) {
                    return e instanceof Headers ? Object.fromEntries(e.entries()) : e;
                }
                getUrl(e) {
                    return new URL(e || 'https://unknown');
                }
                constructor(e) {
                    ((0, i._)(this, 'logger', void 0),
                        (0, i._)(this, 'beforeRequestHook', (e) => {
                            let t = this.getUrl(e.url);
                            this.logger.info('[Resource] Request started '.concat(e.method, ' ').concat(t.origin, ' ').concat(t.pathname).concat(t.search), {
                                request: { method: e.method, url: e.url, headers: this.getHeaders(e.headers), body: e.json },
                            });
                        }),
                        (0, i._)(this, 'beforeRetryHook', (e, t) => {
                            let s = e.cause;
                            if (a(s)) {
                                var i, r, n, o, l, c, d, u, _, m, h, p, x, v;
                                let a = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (i = s.request) ? void 0 : i.method) || (null == (r = s.options) ? void 0 : r.method),
                                        url: (null == (n = s.request) ? void 0 : n.url) || (null == (o = s.options) ? void 0 : o.url),
                                        headers: this.getHeaders((null == (l = s.request) ? void 0 : l.headers) || (null == (c = s.options) ? void 0 : c.headers)),
                                        body: (null == (d = s.request) ? void 0 : d.json) || (null == (u = s.options) ? void 0 : u.json),
                                        retries: t,
                                    },
                                };
                                void 0 !== s.response &&
                                    (a.response = {
                                        statusCode: s.response.statusCode,
                                        headers: this.getHeaders(s.response.headers),
                                        time: null == (v = s.response.timings) || null == (x = v.phases) ? void 0 : x.total,
                                    });
                                let g = this.getUrl((null == (_ = s.request) ? void 0 : _.url) || (null == (m = s.options) ? void 0 : m.url));
                                this.logger.warn(
                                    '[Resource] Retry request '
                                        .concat((null == (h = s.request) ? void 0 : h.method) || (null == (p = s.options) ? void 0 : p.method), ' ')
                                        .concat(g.origin, ' ')
                                        .concat(g.pathname)
                                        .concat(g.search),
                                    a,
                                );
                            } else
                                this.logger.warn('[Resource] Retry request (unknown)', {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                        }),
                        (0, i._)(this, 'afterResponseHook', (e) => {
                            if ((e.statusCode || e.status) >= 200 && 299 >= (e.statusCode || e.status)) {
                                var t, s;
                                let i = this.getUrl(e.url);
                                this.logger.info(
                                    '[Resource] Request resolved '
                                        .concat(e.statusCode, ' ')
                                        .concat(e.request.method, ' ')
                                        .concat(i.origin, ' ')
                                        .concat(i.pathname)
                                        .concat(i.search),
                                    {
                                        request: { method: e.request.method, url: e.url, headers: this.getHeaders(e.request.headers), body: e.request.body },
                                        response: {
                                            statusCode: e.statusCode || e.status,
                                            headers: this.getHeaders(e.headers),
                                            time: null == (s = e.timings) || null == (t = s.phases) ? void 0 : t.total,
                                        },
                                    },
                                );
                            }
                            return e;
                        }),
                        (0, i._)(this, 'beforeErrorHook', (e) => {
                            let t = e.cause;
                            if (a(t)) {
                                var s, i, r, n, o, l, c, d, u, _, m, h, p, x;
                                let a = {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                    request: {
                                        method: (null == (s = t.request) ? void 0 : s.method) || (null == (i = t.options) ? void 0 : i.method),
                                        url: (null == (r = t.request) ? void 0 : r.url) || (null == (n = t.options) ? void 0 : n.url),
                                        headers: this.getHeaders((null == (o = t.request) ? void 0 : o.headers) || (null == (l = t.options) ? void 0 : l.headers)),
                                        body: (null == (c = t.request) ? void 0 : c.json) || (null == (d = t.options) ? void 0 : d.json),
                                    },
                                };
                                void 0 !== t.response &&
                                    (a.response = {
                                        statusCode: t.response.statusCode || t.response.status,
                                        headers: this.getHeaders(t.response.headers),
                                        time: null == (x = t.response.timings) || null == (p = x.phases) ? void 0 : p.total,
                                    });
                                let v = this.getUrl((null == (u = t.request) ? void 0 : u.url) || (null == (_ = t.options) ? void 0 : _.url));
                                this.logger.error(
                                    '[Resource] Request failed '
                                        .concat((null == (m = t.request) ? void 0 : m.method) || (null == (h = t.options) ? void 0 : h.method), ' ')
                                        .concat(v.origin, ' ')
                                        .concat(v.pathname)
                                        .concat(v.search, ', reason: ')
                                        .concat(e.name),
                                    a,
                                );
                            } else
                                this.logger.error('[Resource] Request failed (unknown), reason: '.concat(e.name), {
                                    error: { name: e.name, message: e.message, code: e.code, data: e.data, stack: e.stack },
                                });
                            return e;
                        }),
                        (this.logger = e));
                }
            }
            (s(35412), s(69629));
            let n = [
                'request.headers.cookie',
                'request.headers.x-ya-service-ticket',
                'request.headers.x-ya-user-ticket',
                'request.headers.authorization',
                'request.headers.x-authorization',
                'request.headers.content-security-policy',
                'request.headers.x-ya-balancer-service-ticket',
                'request.headers.x-balancer-tvm-service-ticket',
                'response.headers.set-cookie',
                'response.headers.x-ya-service-ticket',
                'response.headers.x-ya-user-ticket',
                'response.headers.x-ya-balancer-service-ticket',
                'response.headers.x-balancer-tvm-service-ticket',
                'response.headers.x-authorization',
                'response.headers.content-security-policy',
            ];
        },
        70441: (e, t, s) => {
            'use strict';
            s.d(t, { q: () => a });
            var i = s(18593);
            let a = (e, t, s) => {
                let a = { type: i.K.Various, meta: { id: e.id }, from: s || '' };
                return (
                    void 0 !== e.albumId && (a = { type: i.K.Album, meta: { id: e.albumId }, from: s || '' }),
                    { contextData: a, queueParams: { entityId: e.id, index: t }, loadContextMeta: !0 }
                );
            };
        },
        76816: (e, t, s) => {
            'use strict';
            s.d(t, { r: () => m });
            var i = s(88800),
                a = s(65724),
                r = s(50987),
                n = s(17392),
                o = s(79070),
                l = s(52300),
                c = s(29504),
                d = s(90224),
                u = s(34250),
                _ = s.n(u);
            let m = (e) => {
                let {
                        isDisliked: t,
                        isDisabled: s,
                        description: u,
                        getDescriptionTexts: m,
                        explicitMarkVariant: h,
                        className: p,
                        version: x,
                        title: v,
                        artistsComponent: g,
                        likesCount: b,
                        isLiked: k,
                        releaseYear: y,
                        titleLineClamp: C = 1,
                    } = e,
                    { formatMessage: N, formatNumber: T } = (0, r.A)(),
                    j = (0, o.L)(() => {
                        let e = null == g ? void 0 : g((0, a.$)(_().text, _().artistLink), (0, a.$)(_().text, _().artistCaption));
                        if (!e && !b) return;
                        let t = (0, i.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', 'aria-hidden': !0, children: '•' });
                        return (0, i.jsxs)('div', {
                            className: _().subtitle,
                            'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_SUBTITLE,
                            children: [
                                'number' == typeof b &&
                                    b > 0 &&
                                    (0, i.jsxs)('div', {
                                        className: _().likesCount,
                                        'aria-label': N({ id: 'entity-names.likes-counter' }, { counter: b }),
                                        'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT,
                                        children: [
                                            (0, i.jsx)(l.I, {
                                                className: _().icon,
                                                variant: k ? 'likedVariant' : 'likeVariant',
                                                size: 'xxs',
                                                'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_ICON,
                                            }),
                                            (0, i.jsx)(c.HL, {
                                                variant: 'span',
                                                size: 'm',
                                                weight: 'medium',
                                                'aria-hidden': !0,
                                                'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_SUBTITLE_LIKES_COUNT_TEXT,
                                                children: T(b),
                                            }),
                                        ],
                                    }),
                                !!b && e && t,
                                e,
                                !!y && e && t,
                                (0, i.jsx)(c.HL, { variant: 'span', size: 'm', weight: 'medium', children: y }),
                            ],
                        });
                    });
                return (0, i.jsxs)('div', {
                    className: (0, a.$)(_().root, { [_().root_disabled]: s, [_().root_disliked]: t }, p),
                    'data-test-id': n.S7.ENTITY_CARD_ENTITY_META,
                    children: [
                        (0, i.jsxs)('div', {
                            className: _().titleContainer,
                            children: [
                                (0, i.jsxs)(c.HL, {
                                    className: (0, a.$)(_().text, _().title, { [_().title_withVersion]: x }),
                                    size: 'm',
                                    variant: 'div',
                                    lineClamp: C,
                                    type: 'text',
                                    'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_TITLE,
                                    children: [
                                        v,
                                        x &&
                                            (0, i.jsx)(c.HL, {
                                                className: (0, a.$)(_().text, _().version),
                                                size: 'm',
                                                variant: 'div',
                                                type: 'text',
                                                'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_VERSION,
                                                children: ' '.concat(x),
                                            }),
                                    ],
                                }),
                                h && (0, i.jsx)(d.N, { className: _().explicitMark, getDescriptionTexts: m, variant: h }),
                            ],
                        }),
                        u &&
                            (0, i.jsx)(c.HL, {
                                className: (0, a.$)(_().text, _().description),
                                variant: 'span',
                                size: 'm',
                                weight: 'medium',
                                lineClamp: 1,
                                'data-test-id': n.S7.ENTITY_CARD_ENTITY_META_DESCRIPTION,
                                children: u,
                            }),
                        j,
                    ],
                });
            };
        },
        96856: (e) => {
            e.exports = {
                root: 'UnstableMusicScreen_root__YblW2',
                content: 'UnstableMusicScreen_content__VnJFc',
                content_shrink: 'UnstableMusicScreen_content_shrink__0bG5x',
                navigation: 'UnstableMusicScreen_navigation___dOLr',
                navigation_desktop: 'UnstableMusicScreen_navigation_desktop__mM97H',
                image: 'UnstableMusicScreen_image__85q4P',
                message: 'UnstableMusicScreen_message__Z0HNs',
                title: 'UnstableMusicScreen_title__EdP6Y',
                text: 'UnstableMusicScreen_text__Bc7HH',
                button: 'UnstableMusicScreen_button__UQBy2',
                buttonText: 'UnstableMusicScreen_buttonText__kM_WM',
            };
        },
        99279: (e, t, s) => {
            'use strict';
            s.d(t, { SomethingWentWrong: () => f });
            var i = s(88800),
                a = s(65724),
                r = s(84961),
                n = s(53548),
                o = s(74648);
            s(30282);
            var l = s(7356),
                c = s(15816),
                d = s(94159),
                u = s(65338),
                _ = s(96817),
                m = s(52300),
                h = s(29504),
                p = s(44230),
                x = s(4370),
                v = s(72288),
                g = s(97956),
                b = s(56248),
                k = s(90688),
                y = s(78940);
            let C = { src: '/_next/static/media/unstable-music-screen.87f662df.png' };
            var N = s(96856),
                T = s.n(N);
            let j = (0, r.PA)((e) => {
                let { className: t, withBackwardControl: s = !0, onBack: r } = e,
                    { slam: n } = (0, v.g)(),
                    { contentRef: l } = (0, p.g)(),
                    c = (0, y.Z)(x.Z.mymusicDownloadsTracks.href);
                return (0, i.jsxs)('div', {
                    className: (0, a.$)(T().root, t),
                    children: [
                        s &&
                            (0, i.jsx)(b.L, {
                                withBackwardFallback: '/',
                                className: (0, a.$)(T().navigation, { [T().navigation_desktop]: !l }),
                                withForwardControl: !1,
                                onBackwardClick: r,
                            }),
                        (0, i.jsxs)('div', {
                            className: (0, a.$)(T().content, { [T().content_shrink]: !s }),
                            children: [
                                (0, i.jsx)(k._V, { className: T().image, src: C.src, fit: 'contain', withLoadingIndicator: !1, alt: '', 'aria-hidden': !0 }),
                                (0, i.jsxs)('div', {
                                    className: T().message,
                                    children: [
                                        (0, i.jsx)(h.DZ, {
                                            className: T().title,
                                            variant: 'h3',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-title' }),
                                        }),
                                        (0, i.jsx)(h.HL, {
                                            className: T().text,
                                            variant: 'span',
                                            type: 'text',
                                            size: 'l',
                                            weight: 'medium',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.unstable-music-screen-description' }),
                                        }),
                                    ],
                                }),
                                n.hasDownloadedTracks &&
                                    (0, i.jsx)(_.$, {
                                        className: T().button,
                                        onClick: c,
                                        color: 'secondary',
                                        size: 'default',
                                        radius: 'xxxl',
                                        children: (0, i.jsx)(h.HL, {
                                            className: T().buttonText,
                                            type: 'controls',
                                            variant: 'span',
                                            size: 'l',
                                            children: (0, i.jsx)(o.A, { id: 'page-error.listen-downloaded-content' }),
                                        }),
                                    }),
                            ],
                        }),
                    ],
                });
            });
            var E = s(9184),
                A = s.n(E);
            let S = (0, r.PA)((e) => {
                    let { className: t, withBackwardControl: s = !0, onBack: r } = e,
                        u = (0, n.useContext)(v.P),
                        { contentRef: k } = (0, p.g)(),
                        y = null == u ? void 0 : u.experiments.checkExperiment(g.z.WebNextUnstableMusicScreen, 'on');
                    (0, c.u)();
                    let C = (0, d.I)(),
                        N = (0, n.useCallback)(() => {
                            (C({
                                actionType: l.ActionType.Refresh,
                                userInteractionType: l.UserInteractionType.Tap,
                                entityType: l.EntityTypes.Error,
                                entityId: l.EntityTypes.SomethingWrong,
                            }),
                                (window.location.href = x.Z.main.href));
                        }, [C]);
                    return y
                        ? (0, i.jsx)(j, { className: t, withBackwardControl: s, onBack: r })
                        : (0, i.jsxs)('div', {
                              className: (0, a.$)(A().root, t),
                              children: [
                                  s &&
                                      (0, i.jsx)(b.L, {
                                          withBackwardFallback: '/',
                                          className: (0, a.$)(A().navigation, { [A().navigation_desktop]: !k }),
                                          withForwardControl: !1,
                                          onBackwardClick: r,
                                      }),
                                  (0, i.jsxs)('div', {
                                      className: (0, a.$)(A().content, { [A().content_shrink]: !s }),
                                      children: [
                                          (0, i.jsx)(m.I, { className: A().icon, variant: 'attention', size: 'xxl' }),
                                          (0, i.jsx)(h.DZ, {
                                              className: (0, a.$)(A().title, A().important),
                                              variant: 'h3',
                                              size: 'xs',
                                              children: (0, i.jsx)(o.A, { id: 'error-messages.something-went-wrong' }),
                                          }),
                                          (0, i.jsxs)(h.HL, {
                                              className: (0, a.$)(A().text, A().important),
                                              variant: 'span',
                                              type: 'text',
                                              size: 'l',
                                              weight: 'normal',
                                              children: [!1, (0, i.jsx)(o.A, { id: 'page-error.try-to-restart-app' })],
                                          }),
                                          (0, i.jsx)(_.$, {
                                              onClick: N,
                                              className: A().button,
                                              role: 'link',
                                              color: 'secondary',
                                              size: 'l',
                                              radius: 'xxxl',
                                              children: (0, i.jsxs)(h.HL, {
                                                  type: 'controls',
                                                  variant: 'span',
                                                  size: 'm',
                                                  children: [!1, (0, i.jsx)(o.A, { id: 'page-error.restart-app-button' })],
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          });
                }),
                f = (e) =>
                    (0, i.jsx)(u.a, {
                        pageId: l.AppScreen.ErrorScreen,
                        pageStyle: l.PageStyles.Fullscreen,
                        pagePlacement: l.PagePlacements.Fullscreen,
                        mainObjectType: l.DomainObjectType.NonApplicable,
                        mainObjectId: l.DomainObjectType.NonApplicable,
                        shouldTrackIncomingDeeplink: !1,
                        children: (0, i.jsx)(S, { ...e }),
                    });
            f.displayName = 'SomethingWentWrong';
        },
        99890: (e, t, s) => {
            'use strict';
            s.d(t, { C8: () => r, UC: () => n, dM: () => o, uV: () => l });
            var i = s(89916),
                a = s(66363);
            let r = (e) => {
                    if (void 0 === e || '' === e) return 'missing';
                    let t = Number(e);
                    return !Number.isFinite(t) || t < 0 ? 'invalid' : t < 86400 ? 'lt-1d' : t <= 2592e3 ? '1-30d' : 'gt-30d';
                },
                n = (e) => (e.uid ? 'authorized' : 'no-uid'),
                o = (e) => {
                    if (!(e instanceof i.m5) || !(0, a.Nh)(e.cause)) return 'unexpected';
                    let t = ((e) => {
                        if (!(0, a.Nh)(e.cause)) return;
                        let t = e.cause.response;
                        if ('object' == typeof t && null !== t) {
                            if ('statusCode' in t && 'number' == typeof t.statusCode) return t.statusCode;
                            if ('status' in t && 'number' == typeof t.status) return t.status;
                        }
                    })(e);
                    return void 0 === t ? 'transport' : 401 === t ? '401' : t >= 400 && t < 500 ? '4xx' : t >= 500 && t < 600 ? '5xx' : 'unexpected';
                },
                l = (e) => {
                    try {
                        var t;
                        null == (t = window.musicDesktop) || t.authorization.reportDiagnostic(e);
                    } catch (e) {}
                };
        },
    },
]);

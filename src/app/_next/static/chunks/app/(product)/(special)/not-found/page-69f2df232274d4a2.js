(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2717],
    {
        24975: (e, o, t) => {
            'use strict';
            (t.r(o), t.d(o, { NotFound: () => A }));
            var n = t(88800),
                r = t(65724),
                a = t(84961),
                s = t(74648);
            t(30282);
            var i = t(80822),
                l = t(78126),
                c = t(31266),
                _ = t(94394),
                d = t(37848),
                p = t(17392),
                u = t(19696),
                N = t(72113),
                x = t(97674),
                m = t(24767),
                j = t(98427),
                g = t(44230),
                F = t(4370),
                b = t(95210),
                h = t(16689),
                k = t(53548),
                y = t(72288),
                v = t(26827),
                f = t.n(v),
                w = t(7600),
                T = t(18755),
                E = t(31006),
                O = t(78940);
            let P = () => {
                    let e = (0, w.S)(),
                        o = (0, O.Z)(F.Z.main.href),
                        t = (0, T.c)(() => {
                            (e({ to: i.AppScreen.MainScreen }), o());
                        });
                    return (0, n.jsx)(E.t, {
                        onClick: t,
                        className: f().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, n.jsx)(m.t, { type: 'controls', variant: 'span', size: 'm', children: (0, n.jsx)(s.A, { id: 'navigation.page-main' }) }),
                    });
                },
                S = (0, a.PA)((e) => {
                    let { className: o, title: t, description: a, iconVariant: d = 'musicLogo', iconClassName: j, iconSize: v } = e,
                        { contentRef: w, setContentScrollRef: T } = (0, g.g)();
                    return (
                        (0, l.u)(),
                        (0, b.N)(!0),
                        !(function () {
                            let { location: e } = (0, y.g)();
                            (0, k.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, n.jsxs)(N.N, {
                            className: (0, r.$)(f().root, { [f().root_desktop]: !w }, o),
                            containerClassName: f().container,
                            ref: T,
                            'data-test-id': p.e8.notFound.NOT_FOUND,
                            children: [
                                (0, n.jsx)(h.L, { withBackwardFallback: '/', className: f().navigation, withForwardControl: !1 }),
                                (0, n.jsx)(c.F, {
                                    blockId: i.EntityTypes.Error,
                                    blockType: i.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, n.jsxs)('div', {
                                        className: f().content,
                                        children: [
                                            (0, n.jsx)(u.t, { className: (0, r.$)(f().icon, j), variant: d, size: v }),
                                            (0, n.jsx)(x.t, {
                                                className: (0, r.$)(f().title, f().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': p.e8.notFound.NOT_FOUND_TITLE,
                                                children: t || (0, n.jsx)(s.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, n.jsx)(m.t, {
                                                className: (0, r.$)(f().text, f().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: a || (0, n.jsx)(s.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, n.jsx)(_.B, {
                                                objectType: i.DomainObjectType.Link,
                                                objectId: F.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, n.jsx)(P, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                A = (e) =>
                    (0, n.jsx)(d.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: i.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: j.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: i.PageStyles.Fullscreen,
                        pagePlacement: i.PagePlacements.Fullscreen,
                        mainObjectType: i.DomainObjectType.NonApplicable,
                        mainObjectId: i.DomainObjectType.NonApplicable,
                        children: (0, n.jsx)(S, { ...e }),
                    });
        },
        26827: (e) => {
            e.exports = {
                root: 'NotFound_root__47ZX6',
                root_desktop: 'NotFound_root_desktop___QqSb',
                container: 'NotFound_container__h1XeE',
                navigation: 'NotFound_navigation__q8rIW',
                content: 'NotFound_content__3kry_',
                icon: 'NotFound_icon___Wa9y',
                title: 'NotFound_title__akG_o',
                important: 'NotFound_important__z1LWl',
                text: 'NotFound_text__oxDZv',
                button: 'NotFound_button__jF4uH',
            };
        },
        72113: (e, o, t) => {
            'use strict';
            t.d(o, { N: () => _ });
            var n = t(12540),
                r = t(70767),
                a = t(5332),
                s = t(53548),
                i = t(88800),
                l = {
                    root: '_root_1wu9x_1',
                    root_scrolling: '_root_scrolling_1wu9x_7',
                    root_notScrolling: '_root_notScrolling_1wu9x_52',
                    container: '_container_1wu9x_98',
                },
                c = (e) => {
                    let { forwardRef: o, className: t, containerClassName: s, children: c, ..._ } = e,
                        d = (0, r.y)(o, null),
                        p = (0, a.L)({ listenIsScrolling: !0, elementRef: d });
                    return (0, i.jsx)('div', {
                        className: (0, n.t)(l.root, { [l.root_scrolling]: p, [l.root_notScrolling]: !p }, t),
                        ref: d,
                        ..._,
                        children: (0, i.jsx)('div', { className: (0, n.t)(l.container, s), children: c }),
                    });
                },
                _ = (0, s.forwardRef)((e, o) => (0, i.jsx)(c, { forwardRef: o, ...e }));
        },
        99802: (e, o, t) => {
            (Promise.resolve().then(t.bind(t, 40186)), Promise.resolve().then(t.bind(t, 24975)));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                3089, 4262, 1457, 3776, 4301, 692, 3418, 7582, 2142, 4597, 1191, 2968, 140, 5926, 6488, 5442, 6706, 4771, 4487, 4454, 4786, 6389, 4212, 9598, 3450, 7129,
                5452, 5854, 2284, 9638, 577, 3345, 5660, 9314, 6411, 5200, 1424, 5847, 2591, 467, 3502, 7006, 430, 763, 2670, 7358,
            ],
            () => e((e.s = 99802)),
        ),
            (_N_E = e.O()));
    },
]);

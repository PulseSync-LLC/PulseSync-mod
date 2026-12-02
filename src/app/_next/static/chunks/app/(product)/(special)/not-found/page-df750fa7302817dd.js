(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2717],
    {
        24975: (e, t, o) => {
            'use strict';
            (o.r(t), o.d(t, { NotFound: () => I }));
            var n = o(88800),
                a = o(65724),
                s = o(84961),
                i = o(74648);
            o(30282);
            var r = o(7356),
                c = o(15816),
                l = o(19996),
                d = o(23248),
                _ = o(65338),
                p = o(17392),
                N = o(52300),
                u = o(66719),
                m = o(29504),
                x = o(98427),
                j = o(44230),
                F = o(4370),
                b = o(95210),
                h = o(56248),
                g = o(53548),
                k = o(72288),
                y = o(26827),
                v = o.n(y),
                T = o(67618),
                E = o(29993),
                O = o(96817),
                P = o(78940);
            let A = () => {
                    let e = (0, T.S)(),
                        t = (0, P.Z)(F.Z.main.href),
                        o = (0, E.c)(() => {
                            (e({ to: r.AppScreen.MainScreen }), t());
                        });
                    return (0, n.jsx)(O.$, {
                        onClick: o,
                        className: v().button,
                        role: 'link',
                        color: 'secondary',
                        size: 'l',
                        radius: 'xxxl',
                        children: (0, n.jsx)(m.HL, { type: 'controls', variant: 'span', size: 'm', children: (0, n.jsx)(i.A, { id: 'navigation.page-main' }) }),
                    });
                },
                D = (0, s.PA)((e) => {
                    let { className: t, title: o, description: s, iconVariant: _ = 'musicLogo', iconClassName: x, iconSize: y } = e,
                        { contentRef: T, setContentScrollRef: E } = (0, j.g)();
                    return (
                        (0, c.u)(),
                        (0, b.N)(!0),
                        !(function () {
                            let { location: e } = (0, k.g)();
                            (0, g.useEffect)(
                                () => (
                                    e.setNotFound(!0),
                                    () => {
                                        e.setNotFound(!1);
                                    }
                                ),
                                [e],
                            );
                        })(),
                        (0, n.jsxs)(u.N, {
                            className: (0, a.$)(v().root, { [v().root_desktop]: !T }, t),
                            containerClassName: v().container,
                            ref: E,
                            'data-test-id': p.e8.notFound.NOT_FOUND,
                            children: [
                                (0, n.jsx)(h.L, { withBackwardFallback: '/', className: v().navigation, withForwardControl: !1 }),
                                (0, n.jsx)(l.F, {
                                    blockId: r.EntityTypes.Error,
                                    blockType: r.EntityTypes.Error,
                                    blockPosX: 1,
                                    blockPosY: 1,
                                    objectsCount: 1,
                                    children: (0, n.jsxs)('div', {
                                        className: v().content,
                                        children: [
                                            (0, n.jsx)(N.I, { className: (0, a.$)(v().icon, x), variant: _, size: y }),
                                            (0, n.jsx)(m.DZ, {
                                                className: (0, a.$)(v().title, v().important),
                                                variant: 'h3',
                                                size: 'xs',
                                                'data-test-id': p.e8.notFound.NOT_FOUND_TITLE,
                                                children: o || (0, n.jsx)(i.A, { id: 'page-error.page-does-not-exist' }),
                                            }),
                                            (0, n.jsx)(m.HL, {
                                                className: (0, a.$)(v().text, v().important),
                                                variant: 'span',
                                                type: 'text',
                                                size: 'l',
                                                weight: 'normal',
                                                children: s || (0, n.jsx)(i.A, { id: 'page-error.page-does-not-exist-description' }),
                                            }),
                                            (0, n.jsx)(d.B, {
                                                objectType: r.DomainObjectType.Link,
                                                objectId: F.Z.main.href,
                                                objectPosX: 1,
                                                objectPosY: 1,
                                                children: (0, n.jsx)(A, {}),
                                            }),
                                        ],
                                    }),
                                }),
                            ],
                        })
                    );
                }),
                I = (e) =>
                    (0, n.jsx)(_.a, {
                        shouldTrackIncomingDeeplink: !0,
                        pageId: r.AppScreen.PageNotFoundScreen,
                        pageIdForFrom: x.b.PAGE_NOT_FOUND_SCREEN,
                        pageStyle: r.PageStyles.Fullscreen,
                        pagePlacement: r.PagePlacements.Fullscreen,
                        mainObjectType: r.DomainObjectType.NonApplicable,
                        mainObjectId: r.DomainObjectType.NonApplicable,
                        children: (0, n.jsx)(D, { ...e }),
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
        68992: (e, t, o) => {
            (Promise.resolve().then(o.bind(o, 46322)), Promise.resolve().then(o.bind(o, 24975)));
        },
    },
    (e) => {
        (e.O(
            0,
            [
                9904, 2828, 5047, 8809, 8184, 8546, 4829, 7582, 5081, 4597, 8500, 4988, 1191, 1713, 2753, 6488, 5442, 6706, 4771, 4487, 5201, 2662, 6904, 2112, 987, 4261,
                9347, 8614, 8283, 4620, 5214, 6602, 9783, 4732, 9087, 1598, 6719, 1928, 943, 9124, 900, 9934, 7670, 4441, 6374, 8979, 818, 1372, 5638, 2288, 8128, 7371,
                3684, 2797, 763, 2670, 7358,
            ],
            () => e((e.s = 68992)),
        ),
            (_N_E = e.O()));
    },
]);

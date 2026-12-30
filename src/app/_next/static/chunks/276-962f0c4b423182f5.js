(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [276],
    {
        4653: (s, e, t) => {
            'use strict';
            t.d(e, { U: () => o });
            var i = t(95982),
                r = Object.defineProperty,
                n = (s, e, t) => (
                    ((s, e, t) => (e in s ? r(s, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (s[e] = t)))(s, 'symbol' != typeof e ? e + '' : e, t),
                    t
                );
            class o {
                constructor({ brandConfig: s, enableWideLanguageSelectWithBrandLangs: e }) {
                    (n(this, 'brandLangs'),
                        n(this, 'brandDefaultLang'),
                        n(this, 'regionLangs'),
                        n(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = s.langs),
                        (this.brandDefaultLang = s.defaultLang),
                        (this.regionLangs = s.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = e));
                }
                static parseAcceptLanguage(s) {
                    return i.parse(s).map(({ code: s }) => s);
                }
                getLang({ regionIsoName: s, urlLang: e, cookieLang: t, acceptLangs: i }) {
                    var r, n, o;
                    let _ = s ? (null == (r = this.regionLangs) ? void 0 : r[s]) : void 0,
                        a = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (n = null == _ ? void 0 : _.langs) ? n : this.brandLangs,
                        c = null != (o = null == _ ? void 0 : _.defaultLang) ? o : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: a, defaultLang: c, urlLang: e, cookieLang: t, acceptLangs: i });
                }
                intersect(s, e) {
                    let t = new Set(e);
                    return s.filter((s) => t.has(s));
                }
                selectLang({ supportedLangs: s, defaultLang: e, urlLang: t, cookieLang: i, acceptLangs: r }) {
                    if ('string' == typeof t && s.includes(t)) return t;
                    let n = null != r ? r : [],
                        o = i ? [i, ...n] : n,
                        _ = this.intersect(o, s)[0];
                    return void 0 !== _ ? _ : e;
                }
            }
        },
        7865: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => n });
            var i = t(3176),
                r = t(30918);
            let n = function (s) {
                if (!(0, r.A)(s)) return !1;
                var e = (0, i.A)(s);
                return '[object Function]' == e || '[object GeneratorFunction]' == e || '[object AsyncFunction]' == e || '[object Proxy]' == e;
            };
        },
        9330: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => u });
            var i = /\s/;
            let r = function (s) {
                for (var e = s.length; e-- && i.test(s.charAt(e)););
                return e;
            };
            var n = /^\s+/,
                o = t(30918),
                _ = t(44073),
                a = 0 / 0,
                c = /^[-+]0x[0-9a-f]+$/i,
                l = /^0b[01]+$/i,
                p = /^0o[0-7]+$/i,
                x = parseInt;
            let u = function (s) {
                if ('number' == typeof s) return s;
                if ((0, _.A)(s)) return a;
                if ((0, o.A)(s)) {
                    var e,
                        t = 'function' == typeof s.valueOf ? s.valueOf() : s;
                    s = (0, o.A)(t) ? t + '' : t;
                }
                if ('string' != typeof s) return 0 === s ? s : +s;
                s = (e = s) ? e.slice(0, r(e) + 1).replace(n, '') : e;
                var i = l.test(s);
                return i || p.test(s) ? x(s.slice(2), i ? 2 : 8) : c.test(s) ? a : +s;
            };
        },
        11689: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => c });
            var i = t(30918),
                r = t(2374);
            let n = function () {
                return r.A.Date.now();
            };
            var o = t(9330),
                _ = Math.max,
                a = Math.min;
            let c = function (s, e, t) {
                var r,
                    c,
                    l,
                    p,
                    x,
                    u,
                    d = 0,
                    g = !1,
                    v = !1,
                    A = !0;
                if ('function' != typeof s) throw TypeError('Expected a function');
                function f(e) {
                    var t = r,
                        i = c;
                    return ((r = c = void 0), (d = e), (p = s.apply(i, t)));
                }
                function T(s) {
                    var t = s - u,
                        i = s - d;
                    return void 0 === u || t >= e || t < 0 || (v && i >= l);
                }
                function E() {
                    var s,
                        t,
                        i,
                        r = n();
                    if (T(r)) return S(r);
                    x = setTimeout(E, ((s = r - u), (t = r - d), (i = e - s), v ? a(i, l - t) : i));
                }
                function S(s) {
                    return ((x = void 0), A && r) ? f(s) : ((r = c = void 0), p);
                }
                function I() {
                    var s,
                        t = n(),
                        i = T(t);
                    if (((r = arguments), (c = this), (u = t), i)) {
                        if (void 0 === x) return ((d = s = u), (x = setTimeout(E, e)), g ? f(s) : p);
                        if (v) return (clearTimeout(x), (x = setTimeout(E, e)), f(u));
                    }
                    return (void 0 === x && (x = setTimeout(E, e)), p);
                }
                return (
                    (e = (0, o.A)(e) || 0),
                    (0, i.A)(t) && ((g = !!t.leading), (l = (v = 'maxWait' in t) ? _((0, o.A)(t.maxWait) || 0, e) : l), (A = 'trailing' in t ? !!t.trailing : A)),
                    (I.cancel = function () {
                        (void 0 !== x && clearTimeout(x), (d = 0), (r = u = c = x = void 0));
                    }),
                    (I.flush = function () {
                        return void 0 === x ? p : S(n());
                    }),
                    I
                );
            };
        },
        11719: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { D: () => i }),
                (function (s) {
                    ((s.ALBUM = 'ALBUM'),
                        (s.WAVE = 'WAVE'),
                        (s.PROMO_LINK = 'PROMO_LINK'),
                        (s.SETTING = 'SETTING'),
                        (s.NON_MUSIC = 'NON_MUSIC'),
                        (s.BACK_TO_MY_WAVE = 'BACK_TO_MY_WAVE'));
                })(i || (i = {})));
        },
        12284: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function (s, e) {
                return function (t) {
                    return s(e(t));
                };
            };
        },
        12540: (s, e, t) => {
            'use strict';
            function i() {
                for (var s, e, t = 0, i = ''; t < arguments.length;)
                    (s = arguments[t++]) &&
                        (e = (function s(e) {
                            var t,
                                i,
                                r = '';
                            if ('string' == typeof e || 'number' == typeof e) r += e;
                            else if ('object' == typeof e)
                                if (Array.isArray(e)) for (t = 0; t < e.length; t++) e[t] && (i = s(e[t])) && (r && (r += ' '), (r += i));
                                else for (t in e) e[t] && (r && (r += ' '), (r += t));
                            return r;
                        })(s)) &&
                        (i && (i += ' '), (i += e));
                return i;
            }
            t.d(e, { t: () => i });
        },
        12734: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => n });
            var i = t(18354),
                r = t(2374);
            let n = (0, i.A)(r.A, 'Set');
        },
        14351: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => c });
            var i = t(87070),
                r = t(66888),
                n = (0, t(12284).A)(Object.keys, Object),
                o = Object.prototype.hasOwnProperty;
            let _ = function (s) {
                if (!(0, r.A)(s)) return n(s);
                var e = [];
                for (var t in Object(s)) o.call(s, t) && 'constructor' != t && e.push(t);
                return e;
            };
            var a = t(83169);
            let c = function (s) {
                return (0, a.A)(s) ? (0, i.A)(s) : _(s);
            };
        },
        15966: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => _ });
            var i = t(11475),
                r = 'object' == typeof exports && exports && !exports.nodeType && exports,
                n = r && 'object' == typeof module && module && !module.nodeType && module,
                o = n && n.exports === r && i.A.process;
            let _ = (function () {
                try {
                    var s = n && n.require && n.require('util').types;
                    if (s) return s;
                    return o && o.binding && o.binding('util');
                } catch (s) {}
            })();
        },
        18354: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => d });
            var i = t(7865),
                r = t(2374).A['__core-js_shared__'],
                n = (function () {
                    var s = /[^.]+$/.exec((r && r.keys && r.keys.IE_PROTO) || '');
                    return s ? 'Symbol(src)_1.' + s : '';
                })(),
                o = t(30918),
                _ = t(26218),
                a = /^\[object .+?Constructor\]$/,
                c = Object.prototype,
                l = Function.prototype.toString,
                p = c.hasOwnProperty,
                x = RegExp(
                    '^' +
                        l
                            .call(p)
                            .replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
                            .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') +
                        '$',
                );
            let u = function (s) {
                    return !!(0, o.A)(s) && (!n || !(n in s)) && ((0, i.A)(s) ? x : a).test((0, _.A)(s));
                },
                d = function (s, e) {
                    var t = null == s ? void 0 : s[e];
                    return u(t) ? t : void 0;
                };
        },
        19642: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => r });
            var i = /^(?:0|[1-9]\d*)$/;
            let r = function (s, e) {
                var t = typeof s;
                return !!(e = null == e ? 0x1fffffffffffff : e) && ('number' == t || ('symbol' != t && i.test(s))) && s > -1 && s % 1 == 0 && s < e;
            };
        },
        19696: (s, e, t) => {
            'use strict';
            t.d(e, { t: () => c });
            // for PulseSync: BEGIN export native notification icon lookup for addons
            t.d(e, { resolveIcon: () => resolveIcon });
            // for PulseSync: END export native notification icon lookup for addons
            var i = t(12540),
                r = t(53548),
                n = t(88800),
                o = {
                    root_size_xxxs: '_root_size_xxxs_1f9iw_1',
                    root_size_xxs: '_root_size_xxs_1f9iw_5',
                    root_size_xs: '_root_size_xs_1f9iw_9',
                    root_size_s: '_root_size_s_1f9iw_13',
                    root_size_m: '_root_size_m_1f9iw_17',
                    root_size_l: '_root_size_l_1f9iw_21',
                    root_size_xl: '_root_size_xl_1f9iw_25',
                    root_size_xxl: '_root_size_xxl_1f9iw_29',
                    root_size_xxxl: '_root_size_xxxl_1f9iw_33',
                },
                _ = {
                    add_xxxs: '/icons/sprite.svg#add_xxxs',
                    adult_xxxs: '/icons/sprite.svg#adult_xxxs',
                    arrowDown_xxxs: '/icons/sprite.svg#arrowDown_xxxs',
                    arrowRight_xxxs: '/icons/sprite.svg#arrowRight_xxxs',
                    check_xxxs: '/icons/sprite.svg#check_xxxs',
                    close_xxxs: '/icons/sprite.svg#close_xxxs',
                    complain_xxxs: '/icons/sprite.svg#complain_xxxs',
                    donation_xxxs: '/icons/sprite.svg#donation_xxxs',
                    exclamation_xxxs: '/icons/sprite.svg#exclamation_xxxs',
                    explicit_xxxs: '/icons/sprite.svg#explicit_xxxs',
                    listen_xxxs: '/icons/sprite.svg#listen_xxxs',
                    moreOutlined_xxxs: '/icons/sprite.svg#moreOutlined_xxxs',
                    note_xxxs: '/icons/sprite.svg#note_xxxs',
                    play_xxxs: '/icons/sprite.svg#play_xxxs',
                    reset_xxxs: '/icons/sprite.svg#reset_xxxs',
                    ruble_xxxs: '/icons/sprite.svg#ruble_xxxs',
                    users_xxxs: '/icons/sprite.svg#users_xxxs',
                    add_xxs: '/icons/sprite.svg#add_xxs',
                    addToPlaylist_xxs: '/icons/sprite.svg#addToPlaylist_xxs',
                    adult_xxs: '/icons/sprite.svg#adult_xxs',
                    album_xxs: '/icons/sprite.svg#album_xxs',
                    arrowDown_xxs: '/icons/sprite.svg#arrowDown_xxs',
                    arrowLeft_xxs: '/icons/sprite.svg#arrowLeft_xxs',
                    arrowRight_xxs: '/icons/sprite.svg#arrowRight_xxs',
                    artist_xxs: '/icons/sprite.svg#artist_xxs',
                    bucket_xxs: '/icons/sprite.svg#bucket_xxs',
                    chain_xxs: '/icons/sprite.svg#chain_xxs',
                    chartDown_xxs: '/icons/sprite.svg#chartDown_xxs',
                    chartNew_xxs: '/icons/sprite.svg#chartNew_xxs',
                    chartSame_xxs: '/icons/sprite.svg#chartSame_xxs',
                    chartUp_xxs: '/icons/sprite.svg#chartUp_xxs',
                    check_xxs: '/icons/sprite.svg#check_xxs',
                    clip_xxs: '/icons/sprite.svg#clip_xxs',
                    close_xxs: '/icons/sprite.svg#close_xxs',
                    code_xxs: '/icons/sprite.svg#code_xxs',
                    complain_xxs: '/icons/sprite.svg#complain_xxs',
                    crown_xxs: '/icons/sprite.svg#crown_xxs',
                    dislike_xxs: '/icons/sprite.svg#dislike_xxs',
                    disliked_xxs: '/icons/sprite.svg#disliked_xxs',
                    download_xxs: '/icons/sprite.svg#download_xxs',
                    downloaded_xxs: '/icons/sprite.svg#downloaded_xxs',
                    dragDots_xxs: '/icons/sprite.svg#dragDots_xxs',
                    edit_xxs: '/icons/sprite.svg#edit_xxs',
                    exclamation_xxs: '/icons/sprite.svg#exclamation_xxs',
                    explicit_xxs: '/icons/sprite.svg#explicit_xxs',
                    eye_crossed_xxs: '/icons/sprite.svg#eye_crossed_xxs',
                    filter_xxs: '/icons/sprite.svg#filter_xxs',
                    gift_xxs: '/icons/sprite.svg#gift_xxs',
                    info_xxs: '/icons/sprite.svg#info_xxs',
                    lightning_xxs: '/icons/sprite.svg#lightning_xxs',
                    like_xxs: '/icons/sprite.svg#like_xxs',
                    likeVariant_xxs: '/icons/sprite.svg#likeVariant_xxs',
                    liked_xxs: '/icons/sprite.svg#liked_xxs',
                    likedVariant_xxs: '/icons/sprite.svg#likedVariant_xxs',
                    link_xxs: '/icons/sprite.svg#link_xxs',
                    link_rounded_xxs: '/icons/sprite.svg#link_rounded_xxs',
                    lock_xxs: '/icons/sprite.svg#lock_xxs',
                    lyrics_xxs: '/icons/sprite.svg#lyrics_xxs',
                    macos_xxs: '/icons/sprite.svg#macos_xxs',
                    menuArrow_xxs: '/icons/sprite.svg#menuArrow_xxs',
                    more_xxs: '/icons/sprite.svg#more_xxs',
                    moreOutlined_xxs: '/icons/sprite.svg#moreOutlined_xxs',
                    next_xxs: '/icons/sprite.svg#next_xxs',
                    note_xxs: '/icons/sprite.svg#note_xxs',
                    pause_xxs: '/icons/sprite.svg#pause_xxs',
                    pencil_xxs: '/icons/sprite.svg#pencil_xxs',
                    pin_xxs: '/icons/sprite.svg#pin_xxs',
                    pin_filled_xxs: '/icons/sprite.svg#pin_filled_xxs',
                    play_xxs: '/icons/sprite.svg#play_xxs',
                    playLast_xxs: '/icons/sprite.svg#playLast_xxs',
                    playNext_xxs: '/icons/sprite.svg#playNext_xxs',
                    playQueue_xxs: '/icons/sprite.svg#playQueue_xxs',
                    podcasts_xxs: '/icons/sprite.svg#podcasts_xxs',
                    previous_xxs: '/icons/sprite.svg#previous_xxs',
                    repeat_xxs: '/icons/sprite.svg#repeat_xxs',
                    repeat_infinity_xxs: '/icons/sprite.svg#repeat_infinity_xxs',
                    repeat_infinity_one_xxs: '/icons/sprite.svg#repeat_infinity_one_xxs',
                    repeat_one_xxs: '/icons/sprite.svg#repeat_one_xxs',
                    reset_xxs: '/icons/sprite.svg#reset_xxs',
                    rewindBackwards_xxs: '/icons/sprite.svg#rewindBackwards_xxs',
                    rewindForward_xxs: '/icons/sprite.svg#rewindForward_xxs',
                    ruble_xxs: '/icons/sprite.svg#ruble_xxs',
                    settings_xxs: '/icons/sprite.svg#settings_xxs',
                    share_xxs: '/icons/sprite.svg#share_xxs',
                    shuffle_xxs: '/icons/sprite.svg#shuffle_xxs',
                    syncLyrics_xxs: '/icons/sprite.svg#syncLyrics_xxs',
                    thumbDown_xxs: '/icons/sprite.svg#thumbDown_xxs',
                    thumbUp_xxs: '/icons/sprite.svg#thumbUp_xxs',
                    trailer_xxs: '/icons/sprite.svg#trailer_xxs',
                    twoUsers_xxs: '/icons/sprite.svg#twoUsers_xxs',
                    unpin_xxs: '/icons/sprite.svg#unpin_xxs',
                    upload_xxs: '/icons/sprite.svg#upload_xxs',
                    vibe_xxs: '/icons/sprite.svg#vibe_xxs',
                    adult_xs: '/icons/sprite.svg#adult_xs',
                    album_xs: '/icons/sprite.svg#album_xs',
                    arrowDown_xs: '/icons/sprite.svg#arrowDown_xs',
                    arrowLeft_xs: '/icons/sprite.svg#arrowLeft_xs',
                    arrowRight_xs: '/icons/sprite.svg#arrowRight_xs',
                    cast_xs: '/icons/sprite.svg#cast_xs',
                    chain_xs: '/icons/sprite.svg#chain_xs',
                    check_xs: '/icons/sprite.svg#check_xs',
                    close_xs: '/icons/sprite.svg#close_xs',
                    close_filled_xs: '/icons/sprite.svg#close_filled_xs',
                    close_outlined_xs: '/icons/sprite.svg#close_outlined_xs',
                    complain_xs: '/icons/sprite.svg#complain_xs',
                    dislike_xs: '/icons/sprite.svg#dislike_xs',
                    disliked_xs: '/icons/sprite.svg#disliked_xs',
                    exclamation_xs: '/icons/sprite.svg#exclamation_xs',
                    explicit_xs: '/icons/sprite.svg#explicit_xs',
                    filter_xs: '/icons/sprite.svg#filter_xs',
                    fullscreen_xs: '/icons/sprite.svg#fullscreen_xs',
                    infinity_xs: '/icons/sprite.svg#infinity_xs',
                    like_xs: '/icons/sprite.svg#like_xs',
                    liked_xs: '/icons/sprite.svg#liked_xs',
                    liteVersion_xs: '/icons/sprite.svg#liteVersion_xs',
                    lock_xs: '/icons/sprite.svg#lock_xs',
                    more_xs: '/icons/sprite.svg#more_xs',
                    navigationCollection_xs: '/icons/sprite.svg#navigationCollection_xs',
                    navigationCollection_selected_xs: '/icons/sprite.svg#navigationCollection_selected_xs',
                    navigationConcerts_xs: '/icons/sprite.svg#navigationConcerts_xs',
                    navigationConcerts_selected_xs: '/icons/sprite.svg#navigationConcerts_selected_xs',
                    navigationForYouAndTrends_xs: '/icons/sprite.svg#navigationForYouAndTrends_xs',
                    navigationForYouAndTrends_selected_xs: '/icons/sprite.svg#navigationForYouAndTrends_selected_xs',
                    navigationKids_xs: '/icons/sprite.svg#navigationKids_xs',
                    navigationKids_selected_xs: '/icons/sprite.svg#navigationKids_selected_xs',
                    navigationMuzmarket_xs: '/icons/sprite.svg#navigationMuzmarket_xs',
                    navigationMyVibe_xs: '/icons/sprite.svg#navigationMyVibe_xs',
                    navigationMyVibeNDA_xs: '/icons/sprite.svg#navigationMyVibeNDA_xs',
                    navigationNonMusic_xs: '/icons/sprite.svg#navigationNonMusic_xs',
                    navigationNonMusic_selected_xs: '/icons/sprite.svg#navigationNonMusic_selected_xs',
                    navigationPlus_xs: '/icons/sprite.svg#navigationPlus_xs',
                    navigationSearch_xs: '/icons/sprite.svg#navigationSearch_xs',
                    next_xs: '/icons/sprite.svg#next_xs',
                    note_xs: '/icons/sprite.svg#note_xs',
                    pause_xs: '/icons/sprite.svg#pause_xs',
                    pause_filled_xs: '/icons/sprite.svg#pause_filled_xs',
                    picture_xs: '/icons/sprite.svg#picture_xs',
                    pin_xs: '/icons/sprite.svg#pin_xs',
                    pin_filled_xs: '/icons/sprite.svg#pin_filled_xs',
                    play_xs: '/icons/sprite.svg#play_xs',
                    playQueue_xs: '/icons/sprite.svg#playQueue_xs',
                    play_filled_xs: '/icons/sprite.svg#play_filled_xs',
                    playlist_xs: '/icons/sprite.svg#playlist_xs',
                    previous_xs: '/icons/sprite.svg#previous_xs',
                    repeat_xs: '/icons/sprite.svg#repeat_xs',
                    repeat_infinity_xs: '/icons/sprite.svg#repeat_infinity_xs',
                    repeat_infinity_one_xs: '/icons/sprite.svg#repeat_infinity_one_xs',
                    repeat_one_xs: '/icons/sprite.svg#repeat_one_xs',
                    rewindBackwards_xs: '/icons/sprite.svg#rewindBackwards_xs',
                    rewindForward_xs: '/icons/sprite.svg#rewindForward_xs',
                    search_xs: '/icons/sprite.svg#search_xs',
                    settings_xs: '/icons/sprite.svg#settings_xs',
                    // for PulseSync: BEGIN register the settings gear icon
                    settingsGear_xs: '/icons/sprite.svg#settingsGear_xs',
                    // for PulseSync: END register the settings gear icon
                    shuffle_xs: '/icons/sprite.svg#shuffle_xs',
                    site_xs: '/icons/sprite.svg#site_xs',
                    speed_1_25x_centered_xs: '/icons/sprite.svg#speed_1_25x_centered_xs',
                    speed_1_5x_centered_xs: '/icons/sprite.svg#speed_1_5x_centered_xs',
                    speed_1_75x_centered_xs: '/icons/sprite.svg#speed_1_75x_centered_xs',
                    speed_1x_centered_xs: '/icons/sprite.svg#speed_1x_centered_xs',
                    speed_2x_centered_xs: '/icons/sprite.svg#speed_2x_centered_xs',
                    syncLyrics_xs: '/icons/sprite.svg#syncLyrics_xs',
                    thumbDown_xs: '/icons/sprite.svg#thumbDown_xs',
                    thumbUp_xs: '/icons/sprite.svg#thumbUp_xs',
                    trailer_xs: '/icons/sprite.svg#trailer_xs',
                    unavailable_xs: '/icons/sprite.svg#unavailable_xs',
                    volume_xs: '/icons/sprite.svg#volume_xs',
                    volumeOff_xs: '/icons/sprite.svg#volumeOff_xs',
                    windows_xs: '/icons/sprite.svg#windows_xs',
                    adult_s: '/icons/sprite.svg#adult_s',
                    album_s: '/icons/sprite.svg#album_s',
                    complain_s: '/icons/sprite.svg#complain_s',
                    dislike_s: '/icons/sprite.svg#dislike_s',
                    disliked_s: '/icons/sprite.svg#disliked_s',
                    exclamation_s: '/icons/sprite.svg#exclamation_s',
                    explicit_s: '/icons/sprite.svg#explicit_s',
                    likedVariant_s: '/icons/sprite.svg#likedVariant_s',
                    note_s: '/icons/sprite.svg#note_s',
                    pauseVibe_s: '/icons/sprite.svg#pauseVibe_s',
                    picture_s: '/icons/sprite.svg#picture_s',
                    playVibe_s: '/icons/sprite.svg#playVibe_s',
                    playlist_s: '/icons/sprite.svg#playlist_s',
                    collections_m: '/icons/sprite.svg#collections_m',
                    collections_selected_m: '/icons/sprite.svg#collections_selected_m',
                    complain_m: '/icons/sprite.svg#complain_m',
                    history_m: '/icons/sprite.svg#history_m',
                    home_m: '/icons/sprite.svg#home_m',
                    home_selected_m: '/icons/sprite.svg#home_selected_m',
                    kids_m: '/icons/sprite.svg#kids_m',
                    kids_selected_m: '/icons/sprite.svg#kids_selected_m',
                    like_m: '/icons/sprite.svg#like_m',
                    liked_m: '/icons/sprite.svg#liked_m',
                    lock_m: '/icons/sprite.svg#lock_m',
                    more_m: '/icons/sprite.svg#more_m',
                    navigationMuzmarket_m: '/icons/sprite.svg#navigationMuzmarket_m',
                    non_music_m: '/icons/sprite.svg#non_music_m',
                    non_music_selected_m: '/icons/sprite.svg#non_music_selected_m',
                    note_m: '/icons/sprite.svg#note_m',
                    pause_m: '/icons/sprite.svg#pause_m',
                    pause_filled_m: '/icons/sprite.svg#pause_filled_m',
                    play_m: '/icons/sprite.svg#play_m',
                    playQueue_m: '/icons/sprite.svg#playQueue_m',
                    play_filled_m: '/icons/sprite.svg#play_filled_m',
                    plusOutlined_m: '/icons/sprite.svg#plusOutlined_m',
                    ruble_m: '/icons/sprite.svg#ruble_m',
                    search_m: '/icons/sprite.svg#search_m',
                    search_selected_m: '/icons/sprite.svg#search_selected_m',
                    share_m: '/icons/sprite.svg#share_m',
                    speed_1_25x_centered_m: '/icons/sprite.svg#speed_1_25x_centered_m',
                    speed_1_5x_centered_m: '/icons/sprite.svg#speed_1_5x_centered_m',
                    speed_1_75x_centered_m: '/icons/sprite.svg#speed_1_75x_centered_m',
                    speed_1x_centered_m: '/icons/sprite.svg#speed_1x_centered_m',
                    speed_2x_centered_m: '/icons/sprite.svg#speed_2x_centered_m',
                    syncLyrics_m: '/icons/sprite.svg#syncLyrics_m',
                    ticket_m: '/icons/sprite.svg#ticket_m',
                    ticket_selected_m: '/icons/sprite.svg#ticket_selected_m',
                    add_l: '/icons/sprite.svg#add_l',
                    album_l: '/icons/sprite.svg#album_l',
                    complain_l: '/icons/sprite.svg#complain_l',
                    download_l: '/icons/sprite.svg#download_l',
                    like_l: '/icons/sprite.svg#like_l',
                    note_l: '/icons/sprite.svg#note_l',
                    pause_filled_l: '/icons/sprite.svg#pause_filled_l',
                    play_filled_l: '/icons/sprite.svg#play_filled_l',
                    search_l: '/icons/sprite.svg#search_l',
                    speed_1_25x_l: '/icons/sprite.svg#speed_1_25x_l',
                    speed_1_5x_l: '/icons/sprite.svg#speed_1_5x_l',
                    speed_1_75x_l: '/icons/sprite.svg#speed_1_75x_l',
                    speed_1x_l: '/icons/sprite.svg#speed_1x_l',
                    speed_2x_l: '/icons/sprite.svg#speed_2x_l',
                    album_xl: '/icons/sprite.svg#album_xl',
                    clip_xl: '/icons/sprite.svg#clip_xl',
                    complain_xl: '/icons/sprite.svg#complain_xl',
                    note_xl: '/icons/sprite.svg#note_xl',
                    pause_filled_xl: '/icons/sprite.svg#pause_filled_xl',
                    picture_xl: '/icons/sprite.svg#picture_xl',
                    play_filled_xl: '/icons/sprite.svg#play_filled_xl',
                    playlist_xl: '/icons/sprite.svg#playlist_xl',
                    unavailable_xl: '/icons/sprite.svg#unavailable_xl',
                    attention_xxl: '/icons/sprite.svg#attention_xxl',
                    check_xxl: '/icons/sprite.svg#check_xxl',
                    complain_xxl: '/icons/sprite.svg#complain_xxl',
                    next_xxl: '/icons/sprite.svg#next_xxl',
                    offline_xxl: '/icons/sprite.svg#offline_xxl',
                    pause_filled_xxl: '/icons/sprite.svg#pause_filled_xxl',
                    play_filled_xxl: '/icons/sprite.svg#play_filled_xxl',
                    previous_xxl: '/icons/sprite.svg#previous_xxl',
                    search_xxl: '/icons/sprite.svg#search_xxl',
                    attention_xxxl: '/icons/sprite.svg#attention_xxxl',
                    complain_xxxl: '/icons/sprite.svg#complain_xxxl',
                    bandlink: '/icons/sprite.svg#bandlink',
                    googlePlay: '/icons/sprite.svg#googlePlay',
                    huaweiAppGallery: '/icons/sprite.svg#huaweiAppGallery',
                    kinopoiskEn: '/icons/sprite.svg#kinopoiskEn',
                    kinopoiskRu: '/icons/sprite.svg#kinopoiskRu',
                    macos: '/icons/sprite.svg#macos',
                    musicLogo: '/icons/sprite.svg#musicLogo',
                    musicLogoCenterEn: '/icons/sprite.svg#musicLogoCenterEn',
                    musicLogoCenterRu: '/icons/sprite.svg#musicLogoCenterRu',
                    musicLogoLeftEn: '/icons/sprite.svg#musicLogoLeftEn',
                    musicLogoLeftRu: '/icons/sprite.svg#musicLogoLeftRu',
                    pause: '/icons/sprite.svg#pause',
                    play: '/icons/sprite.svg#play',
                    plus: '/icons/sprite.svg#plus',
                    plusBadge: (0, r.forwardRef)((s, e) =>
                        (0, n.jsxs)('svg', {
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            ref: e,
                            ...s,
                            children: [
                                (0, n.jsxs)('g', {
                                    clipPath: 'url(#plusBadge_svg__a)',
                                    children: [
                                        (0, n.jsx)('path', { fill: 'url(#plusBadge_svg__b)', d: 'M0 0h24v24H0z' }),
                                        (0, n.jsx)('path', {
                                            fillRule: 'evenodd',
                                            clipRule: 'evenodd',
                                            d: 'm12.636 16.794 1.559-4.797h5.797a7.996 7.996 0 1 1-5.525-7.606l-1.822 5.607H7.324l-.65 1.999h5.322l-1.56 4.797h2.2Zm2.208-6.796 1.526-4.694a8.004 8.004 0 0 1 3.37 4.694h-4.896Z',
                                            fill: '#fff',
                                        }),
                                    ],
                                }),
                                (0, n.jsxs)('defs', {
                                    children: [
                                        (0, n.jsxs)('linearGradient', {
                                            id: 'plusBadge_svg__b',
                                            x1: 0,
                                            y1: 10.4,
                                            x2: 24,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, n.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, n.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, n.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, n.jsx)('clipPath', { id: 'plusBadge_svg__a', children: (0, n.jsx)('rect', { width: 24, height: 24, rx: 6, fill: '#fff' }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusColor: (0, r.forwardRef)((s, e) =>
                        (0, n.jsxs)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            ref: e,
                            ...s,
                            children: [
                                (0, n.jsxs)('g', {
                                    clipPath: 'url(#plusColor_svg__a)',
                                    children: [
                                        (0, n.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                                        (0, n.jsx)('path', {
                                            fill: 'url(#plusColor_svg__b)',
                                            fillRule: 'evenodd',
                                            d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                            clipRule: 'evenodd',
                                        }),
                                    ],
                                }),
                                (0, n.jsxs)('defs', {
                                    children: [
                                        (0, n.jsxs)('linearGradient', {
                                            id: 'plusColor_svg__b',
                                            x1: 0,
                                            x2: 24,
                                            y1: 10.4,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, n.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, n.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, n.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, n.jsx)('clipPath', { id: 'plusColor_svg__a', children: (0, n.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusOutlined: '/icons/sprite.svg#plusOutlined',
                    windows: '/icons/sprite.svg#windows',
                    yandexBooksEn: '/icons/sprite.svg#yandexBooksEn',
                    yandexBooksRu: '/icons/sprite.svg#yandexBooksRu',
                    yandexPayEn: '/icons/sprite.svg#yandexPayEn',
                    yandexPayRu: '/icons/sprite.svg#yandexPayRu',
                    yandexPlusEn: '/icons/sprite.svg#yandexPlusEn',
                    yandexPlusRu: '/icons/sprite.svg#yandexPlusRu',
                },
                a = ({ 'aria-label': s, className: e, focusable: t = !1, variant: a, size: c, forwardRef: l, ...p }) => {
                    let x = _[c ? `${a}_${c}` : a];
                    if (!x) return null;
                    let u = { className: (0, i.t)(o.root, e, o[`root_size_${c}`]), focusable: t, 'aria-label': s, ...p, 'aria-hidden': !s, ref: l };
                    return 'string' == typeof x ? (0, r.createElement)('svg', u, (0, n.jsx)('use', { xlinkHref: x })) : (0, n.jsx)(x, { ...u });
                },
                c = (0, r.forwardRef)((s, e) => (0, n.jsx)(a, { forwardRef: e, ...s }));
            // for PulseSync: BEGIN resolve addon notification icons from the native icon collection
            function resolveIcon(name) {
                const collection = _;
                for (const size of ['xs', 'xxs', 's', 'm', 'l', 'xl', 'xxl', 'xxxl', 'xxxs']) {
                    if (Object.hasOwn(collection, `${name}_${size}`))
                        return {
                            variant: name,
                            size,
                        };
                }
                if (!Object.hasOwn(collection, name)) return;
                const sized = /^(.*)_(xxxs|xxs|xs|s|m|l|xl|xxl|xxxl)$/.exec(name);
                return sized
                    ? {
                          variant: sized[1],
                          size: sized[2],
                      }
                    : {
                          variant: name,
                      };
            }
            // for PulseSync: END resolve addon notification icons from the native icon collection
        },
        21022: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function (s) {
                return function (e) {
                    return s(e);
                };
            };
        },
        21991: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = t(2374).A.Uint8Array;
        },
        22055: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => h });
            var i = t(18354),
                r = t(2374),
                n = (0, i.A)(r.A, 'DataView'),
                o = t(79712),
                _ = (0, i.A)(r.A, 'Promise'),
                a = t(12734),
                c = (0, i.A)(r.A, 'WeakMap'),
                l = t(3176),
                p = t(26218),
                x = '[object Map]',
                u = '[object Promise]',
                d = '[object Set]',
                g = '[object WeakMap]',
                v = '[object DataView]',
                A = (0, p.A)(n),
                f = (0, p.A)(o.A),
                T = (0, p.A)(_),
                E = (0, p.A)(a.A),
                S = (0, p.A)(c),
                I = l.A;
            ((n && I(new n(new ArrayBuffer(1))) != v) ||
                (o.A && I(new o.A()) != x) ||
                (_ && I(_.resolve()) != u) ||
                (a.A && I(new a.A()) != d) ||
                (c && I(new c()) != g)) &&
                (I = function (s) {
                    var e = (0, l.A)(s),
                        t = '[object Object]' == e ? s.constructor : void 0,
                        i = t ? (0, p.A)(t) : '';
                    if (i)
                        switch (i) {
                            case A:
                                return v;
                            case f:
                                return x;
                            case T:
                                return u;
                            case E:
                                return d;
                            case S:
                                return g;
                        }
                    return e;
                });
            let h = I;
        },
        24954: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function () {
                return [];
            };
        },
        26218: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => r });
            var i = Function.prototype.toString;
            let r = function (s) {
                if (null != s) {
                    try {
                        return i.call(s);
                    } catch (s) {}
                    try {
                        return s + '';
                    } catch (s) {}
                }
                return '';
            };
        },
        28379: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => _ });
            var i = t(91609),
                r = t(79712),
                n = t(69579);
            function o(s) {
                var e = (this.__data__ = new i.A(s));
                this.size = e.size;
            }
            ((o.prototype.clear = function () {
                ((this.__data__ = new i.A()), (this.size = 0));
            }),
                (o.prototype.delete = function (s) {
                    var e = this.__data__,
                        t = e.delete(s);
                    return ((this.size = e.size), t);
                }),
                (o.prototype.get = function (s) {
                    return this.__data__.get(s);
                }),
                (o.prototype.has = function (s) {
                    return this.__data__.has(s);
                }),
                (o.prototype.set = function (s, e) {
                    var t = this.__data__;
                    if (t instanceof i.A) {
                        var o = t.__data__;
                        if (!r.A || o.length < 199) return (o.push([s, e]), (this.size = ++t.size), this);
                        t = this.__data__ = new n.A(o);
                    }
                    return (t.set(s, e), (this.size = t.size), this);
                }));
            let _ = o;
        },
        33781: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => o });
            var i = t(34440),
                r = t(88141),
                n = t(14351);
            let o = function (s) {
                return (0, i.A)(s, n.A, r.A);
            };
        },
        34440: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => n });
            var i = t(86407),
                r = t(88710);
            let n = function (s, e, t) {
                var n = e(s);
                return (0, r.A)(s) ? n : (0, i.A)(n, t(s));
            };
        },
        42824: (s, e, t) => {
            'use strict';
            (t.d(e, { s: () => S }), t(4653));
            function i(s, e, t) {
                return ((e = o(e)) in s ? Object.defineProperty(s, e, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (s[e] = t), s);
            }
            function r(s, e) {
                return (
                    (function (s) {
                        if (Array.isArray(s)) return s;
                    })(s) ||
                    (function (s, e) {
                        var t = null == s ? null : ('undefined' != typeof Symbol && s[Symbol.iterator]) || s['@@iterator'];
                        if (null != t) {
                            var i,
                                r,
                                n,
                                o,
                                _ = [],
                                a = !0,
                                c = !1;
                            try {
                                if (((n = (t = t.call(s)).next), 0 === e)) {
                                    if (Object(t) !== t) return;
                                    a = !1;
                                } else for (; !(a = (i = n.call(t)).done) && (_.push(i.value), _.length !== e); a = !0);
                            } catch (s) {
                                ((c = !0), (r = s));
                            } finally {
                                try {
                                    if (!a && null != t.return && ((o = t.return()), Object(o) !== o)) return;
                                } finally {
                                    if (c) throw r;
                                }
                            }
                            return _;
                        }
                    })(s, e) ||
                    (function (s, e) {
                        if (s) {
                            if ('string' == typeof s) return n(s, e);
                            var t = Object.prototype.toString.call(s).slice(8, -1);
                            if (('Object' === t && s.constructor && (t = s.constructor.name), 'Map' === t || 'Set' === t)) return Array.from(s);
                            if ('Arguments' === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return n(s, e);
                        }
                    })(s, e) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function n(s, e) {
                (null == e || e > s.length) && (e = s.length);
                for (var t = 0, i = Array(e); t < e; t++) i[t] = s[t];
                return i;
            }
            function o(s) {
                var e = (function (s, e) {
                    if ('object' != typeof s || null === s) return s;
                    var t = s[Symbol.toPrimitive];
                    if (void 0 !== t) {
                        var i = t.call(s, e || 'default');
                        if ('object' != typeof i) return i;
                        throw TypeError('@@toPrimitive must return a primitive value.');
                    }
                    return ('string' === e ? String : Number)(s);
                })(s, 'string');
                return 'symbol' == typeof e ? e : String(e);
            }
            function _(s, e) {
                var t,
                    i,
                    r = c(s, e, 'get');
                return ((t = s), (i = r).get ? i.get.call(t) : i.value);
            }
            function a(s, e, t) {
                var i = c(s, e, 'set');
                return (
                    (function (s, e, t) {
                        if (e.set) e.set.call(s, t);
                        else {
                            if (!e.writable) throw TypeError('attempted to set read only private field');
                            e.value = t;
                        }
                    })(s, i, t),
                    t
                );
            }
            function c(s, e, t) {
                if (!e.has(s)) throw TypeError('attempted to ' + t + ' private field on non-instance');
                return e.get(s);
            }
            function l(s, e, t) {
                if (!e.has(s)) throw TypeError('attempted to get private field on non-instance');
                return t;
            }
            function p(s, e) {
                if (e.has(s)) throw TypeError('Cannot initialize the same private elements twice on an object');
            }
            function x(s, e, t) {
                (p(s, e), e.set(s, t));
            }
            function u(s, e) {
                (p(s, e), e.add(s));
            }
            var d = [
                ' daum[ /]',
                ' deusu/',
                ' yadirectfetcher',
                '(?:^| )site',
                '(?:^|[^g])news',
                '@[a-z]',
                '\\(at\\)[a-z]',
                '\\(github\\.com/',
                '\\[at\\][a-z]',
                '^12345',
                '^<',
                '^[\\w \\.\\-\\(\\)]+(/v?\\d+(\\.\\d+)?(\\.\\d{1,10})?)?$',
                '^[^ ]{50,}$',
                '^active',
                '^ad muncher',
                '^amaya',
                '^anglesharp/',
                '^anonymous',
                '^avsdevicesdk/',
                '^axios/',
                '^bidtellect/',
                '^biglotron',
                '^btwebclient/',
                '^castro',
                '^clamav[ /]',
                '^client/',
                '^cobweb/',
                '^coccoc',
                '^custom',
                '^ddg[_-]android',
                '^discourse',
                '^dispatch/\\d',
                '^downcast/',
                '^duckduckgo',
                '^facebook',
                '^fdm[ /]\\d',
                '^getright/',
                '^gozilla/',
                '^hatena',
                '^hobbit',
                '^hotzonu',
                '^hwcdn/',
                '^jeode/',
                '^jetty/',
                '^jigsaw',
                '^linkdex',
                '^lwp[-: ]',
                '^metauri',
                '^microsoft bits',
                '^movabletype',
                '^mozilla/\\d\\.\\d \\(compatible;?\\)$',
                '^mozilla/\\d\\.\\d \\w*$',
                '^navermailapp',
                '^netsurf',
                '^offline explorer',
                '^php',
                '^postman',
                '^postrank',
                '^python',
                '^read',
                '^reed',
                '^restsharp/',
                '^snapchat',
                '^space bison',
                '^svn',
                '^swcd ',
                '^taringa',
                '^test certificate info',
                '^thumbor/',
                '^tumblr/',
                '^user-agent:mozilla',
                '^valid',
                '^venus/fedoraplanet',
                '^w3c',
                '^webbandit/',
                '^webcopier',
                '^wget',
                '^whatsapp',
                '^xenu link sleuth',
                '^yahoo',
                '^yandex',
                '^zdm/\\d',
                '^zoom marketplace/',
                '^{{.*}}$',
                'adbeat\\.com',
                'appinsights',
                'archive',
                'ask jeeves/teoma',
                'bit\\.ly/',
                'bluecoat drtr',
                'bot',
                'browsex',
                'burpcollaborator',
                'capture',
                'catch',
                'check',
                'chrome-lighthouse',
                'chromeframe',
                'cloud',
                'crawl',
                'cryptoapi',
                'dareboost',
                'datanyze',
                'dataprovider',
                'dejaclick',
                'dmbrowser',
                'download',
                'evc-batch/',
                'feed',
                'firephp',
                'freesafeip',
                'gomezagent',
                'google',
                'headlesschrome/',
                'http',
                'httrack',
                'hubspot marketing grader',
                'hydra',
                'ibisbrowser',
                'images',
                'inspect',
                'iplabel',
                'ips-agent',
                'java',
                'library',
                'mail\\.ru/',
                'manager',
                'monitor',
                'morningscore/',
                'neustar wpm',
                'nutch',
                'offbyone',
                'optimize',
                'pageburst',
                'pagespeed',
                'perl',
                'phantom',
                'pingdom',
                'powermarks',
                'preview',
                'proxy',
                'ptst[ /]\\d',
                'reader',
                'rexx;',
                'rigor',
                'rss',
                'scan',
                'scrape',
                'search',
                'serp ?reputation ?management',
                'server',
                'sogou',
                'sparkler/',
                'speedcurve',
                'spider',
                'splash',
                'statuscake',
                'stumbleupon\\.com',
                'supercleaner',
                'synapse',
                'synthetic',
                'torrent',
                'tracemyfile',
                'transcoder',
                'trendsmapresolver',
                'twingly recon',
                'url',
                'virtuoso',
                'wappalyzer',
                'webglance',
                'webkit2png',
                'websitemetadataretriever',
                'whatcms/',
                'wordpress',
                'zgrab',
            ];
            !(function (s) {
                try {
                    RegExp('(?<! cu)bot').test('dangerbot');
                } catch (e) {
                    return s;
                }
                [
                    ['bot', '(?<! cu)bot'],
                    ['google', '(?<! (?:channel/|google/))google(?!(app|/google| pixel))'],
                    ['http', '(?<!(?:lib))http'],
                    ['java', 'java(?!;)'],
                    ['search', '(?<! ya(?:yandex)?)search'],
                ].forEach(function (e) {
                    var t = r(e, 2),
                        i = t[0],
                        n = t[1],
                        o = s.lastIndexOf(i);
                    ~o && s.splice(o, 1, n);
                });
            })(d);
            var g = new WeakMap(),
                v = new WeakMap(),
                A = new WeakSet(),
                f = new WeakSet();
            function T() {
                a(this, v, RegExp(_(this, g).join('|'), 'i'));
            }
            function E(s) {
                return _(this, g).indexOf(s.toLowerCase());
            }
            new ((function () {
                var s;
                function e(s) {
                    var t = this;
                    if (!(this instanceof e)) throw TypeError('Cannot call a class as a function');
                    return (
                        u(this, f),
                        u(this, A),
                        x(this, g, { writable: !0, value: void 0 }),
                        x(this, v, { writable: !0, value: void 0 }),
                        a(this, g, s || d.slice()),
                        l(this, A, T).call(this),
                        Object.defineProperties(
                            function (s) {
                                return t.test(s);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(e.prototype)).reduce(function (s, e) {
                                var n = r(e, 2),
                                    o = n[0],
                                    _ = n[1];
                                return (
                                    'function' == typeof _.value && Object.assign(s, i({}, o, { value: t[o].bind(t) })),
                                    'function' == typeof _.get &&
                                        Object.assign(
                                            s,
                                            i({}, o, {
                                                get: function () {
                                                    return t[o];
                                                },
                                            }),
                                        ),
                                    s
                                );
                            }, {}),
                        )
                    );
                }
                return (
                    (s = [
                        {
                            key: 'pattern',
                            get: function () {
                                return new RegExp(_(this, v));
                            },
                        },
                        {
                            key: 'test',
                            value: function (s) {
                                return !!s && _(this, v).test(s);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    e = s.match(_(this, v));
                                return e && e[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return _(this, g).filter(function (e) {
                                    return RegExp(e, 'i').test(s);
                                });
                            },
                        },
                        {
                            key: 'clear',
                            value: function () {
                                var s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                this.exclude(this.matches(s));
                            },
                        },
                        {
                            key: 'extend',
                            value: function () {
                                var s = this,
                                    e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                                ([].push.apply(
                                    _(this, g),
                                    e
                                        .filter(function (e) {
                                            return -1 === l(s, f, E).call(s, e);
                                        })
                                        .map(function (s) {
                                            return s.toLowerCase();
                                        }),
                                ),
                                    l(this, A, T).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], e = s.length; e--;) {
                                    var t = l(this, f, E).call(this, s[e]);
                                    t > -1 && _(this, g).splice(t, 1);
                                }
                                l(this, A, T).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (s) {
                                return new e(s || _(this, g));
                            },
                        },
                    ]),
                    (function (s, e) {
                        for (var t = 0; t < e.length; t++) {
                            var i = e[t];
                            ((i.enumerable = i.enumerable || !1), (i.configurable = !0), 'value' in i && (i.writable = !0), Object.defineProperty(s, o(i.key), i));
                        }
                    })(e.prototype, s),
                    Object.defineProperty(e, 'prototype', { writable: !1 }),
                    e
                );
            })())();
            let S = 'funtech-lang';
        },
        44815: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function (s, e) {
                return s === e || (s != s && e != e);
            };
        },
        51096: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { y: () => i }),
                (function (s) {
                    ((s.DEFAULT = 'DEFAULT'), (s.CONTROL = 'CONTROL'), (s.CONTROL_ACCENT = 'CONTROL_ACCENT'), (s.MULTIVIBE = 'MULTIVIBE'), (s.PROMO = 'PROMO'));
                })(i || (i = {})));
        },
        54020: (s, e, t) => {
            'use strict';
            let i;
            t.d(e, { A: () => _ });
            let r = { randomUUID: 'undefined' != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto) },
                n = new Uint8Array(16),
                o = [];
            for (let s = 0; s < 256; ++s) o.push((s + 256).toString(16).slice(1));
            let _ = function (s, e, t) {
                if (r.randomUUID && !e && !s) return r.randomUUID();
                let _ =
                    (s = s || {}).random ||
                    (
                        s.rng ||
                        function () {
                            if (!i && !(i = 'undefined' != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto)))
                                throw Error('crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported');
                            return i(n);
                        }
                    )();
                if (((_[6] = (15 & _[6]) | 64), (_[8] = (63 & _[8]) | 128), e)) {
                    t = t || 0;
                    for (let s = 0; s < 16; ++s) e[t + s] = _[s];
                    return e;
                }
                return (function (s, e = 0) {
                    return (
                        o[s[e + 0]] +
                        o[s[e + 1]] +
                        o[s[e + 2]] +
                        o[s[e + 3]] +
                        '-' +
                        o[s[e + 4]] +
                        o[s[e + 5]] +
                        '-' +
                        o[s[e + 6]] +
                        o[s[e + 7]] +
                        '-' +
                        o[s[e + 8]] +
                        o[s[e + 9]] +
                        '-' +
                        o[s[e + 10]] +
                        o[s[e + 11]] +
                        o[s[e + 12]] +
                        o[s[e + 13]] +
                        o[s[e + 14]] +
                        o[s[e + 15]]
                    );
                })(_);
            };
        },
        58522: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { t: () => i }),
                (function (s) {
                    ((s.ALBUM_PROMO = 'ALBUM_PROMO'),
                        (s.ARTIST_RECOMMENDATIONS_PROMO = 'ARTIST_RECOMMENDATIONS_PROMO'),
                        (s.SIMPLE_ARTIST_RECOMMENDATIONS_PROMO = 'SIMPLE_ARTIST_RECOMMENDATIONS_PROMO'),
                        (s.ARTIST_PICK = 'ARTIST_PICK'),
                        (s.ARTIST_CONCERTS = 'ARTIST_CONCERTS'),
                        (s.ARTIST_PLAYLISTS = 'ARTIST_PLAYLISTS'),
                        (s.ARTIST_POPULAR_TRACKS_AND_RELEASES = 'ARTIST_POPULAR_TRACKS_AND_RELEASES'),
                        (s.ARTIST_POPULAR_TRACKS = 'ARTIST_POPULAR_TRACKS'),
                        (s.ARTIST_RELEASE = 'ARTIST_RELEASE'),
                        (s.ARTIST_UPCOMING_RELEASE = 'ARTIST_UPCOMING_RELEASE'),
                        (s.ARTIST_ALBUMS = 'ARTIST_ALBUMS'),
                        (s.ARTIST_COMPILATIONS = 'ARTIST_COMPILATIONS'),
                        (s.ARTIST_CLIPS = 'ARTIST_CLIPS'),
                        (s.ARTIST_STUDIO_ALBUMS = 'ARTIST_STUDIO_ALBUMS'),
                        (s.ARTIST_SIMILAR_ENTITIES = 'ARTIST_SIMILAR_ENTITIES'),
                        (s.FAMILIAR_YOU_AND_ARTIST_PICK = 'FAMILIAR_YOU_AND_ARTIST_PICK'),
                        (s.SIMPLE_ALBUM_PROMO = 'SIMPLE_ALBUM_PROMO'),
                        (s.CHART_ALBUMS = 'CHART_ALBUMS'),
                        (s.CHART_TRACKS = 'CHART_TRACKS'),
                        (s.COLLECTION_ALBUMS = 'COLLECTION_ALBUMS'),
                        (s.COLLECTION_ALBUMS_PRESAVES = 'COLLECTION_ALBUMS_PRESAVES'),
                        (s.COLLECTION_ARTISTS = 'COLLECTION_ARTISTS'),
                        (s.COLLECTION_ARTISTS_AND_TOP = 'COLLECTION_ARTISTS_AND_TOP'),
                        (s.COLLECTION_TOP_ARTISTS = 'COLLECTION_TOP_ARTISTS'),
                        (s.COLLECTION_CLIPS = 'COLLECTION_CLIPS'),
                        (s.COLLECTION_FAVOURITE_PLAYLIST = 'COLLECTION_FAVOURITE_PLAYLIST'),
                        (s.COLLECTION_PLAYLISTS_CREATED = 'COLLECTION_PLAYLISTS_CREATED'),
                        (s.COLLECTION_PLAYLISTS_LIKED = 'COLLECTION_PLAYLISTS_LIKED'),
                        (s.COLLECTION_PLAYLISTS_LIKED_AND_CREATED = 'COLLECTION_PLAYLISTS_LIKED_AND_CREATED'),
                        (s.COLLECTION_PLAYLIST_WITH_LIKES = 'COLLECTION_PLAYLIST_WITH_LIKES'),
                        (s.COLLECTION_KIDS = 'COLLECTION_KIDS'),
                        (s.COLLECTION_WAVE_ROOMS = 'COLLECTION_WAVE_ROOMS'),
                        (s.COLLECTION_WAVES = 'COLLECTION_WAVES'),
                        (s.COLLECTION_SIMILAR_ENTITIES = 'COLLECTION_SIMILAR_ENTITIES'),
                        (s.COLLECTION_WAVE_AGENT = 'COLLECTION_WAVE_AGENT'),
                        (s.CONCERTS_PERSONAL = 'CONCERTS_PERSONAL'),
                        (s.COLLECTION_DOWNLOADED_TRACKS = 'COLLECTION_DOWNLOADED_TRACKS'),
                        (s.CONCERTS_TOP = 'CONCERTS_TOP'),
                        (s.VIEWED_CONCERTS = 'VIEWED_CONCERTS'),
                        (s.EDITORIAL_ARTISTS = 'EDITORIAL_ARTISTS'),
                        (s.EDITORIAL_CONCERTS = 'EDITORIAL_CONCERTS'),
                        (s.EDITORIAL_COMPILATION = 'EDITORIAL_COMPILATION'),
                        (s.EDITORIAL_NEW_RELEASES = 'EDITORIAL_NEW_RELEASES'),
                        (s.EDITORIAL_PROMOTIONS = 'EDITORIAL_PROMOTIONS'),
                        (s.EDITORIAL_WAVES = 'EDITORIAL_WAVES'),
                        (s.EDITORIAL_WAVES_AGENT = 'EDITORIAL_WAVES_AGENT'),
                        (s.META_TAG_WAVE_AGENT = 'META_TAG_WAVE_AGENT'),
                        (s.MICRO_GENRE_WAVE_AGENT = 'MICRO_GENRE_WAVE_AGENT'),
                        (s.MICRO_GENRE_SIMILAR_WAVE_AGENT = 'MICRO_GENRE_SIMILAR_WAVE_AGENT'),
                        (s.META_TAG_SIMILAR_WAVE_AGENT = 'META_TAG_SIMILAR_WAVE_AGENT'),
                        (s.IN_STYLE = 'IN_STYLE'),
                        (s.ITEM_LIST = 'ITEM_LIST'),
                        (s.LIKES_AND_HISTORY = 'LIKES_AND_HISTORY'),
                        (s.META_TAG_ALBUMS = 'META_TAG_ALBUMS'),
                        (s.META_TAG_ARTISTS = 'META_TAG_ARTISTS'),
                        (s.META_TAG_NEW_ALBUMS = 'META_TAG_NEW_ALBUMS'),
                        (s.META_TAG_PLAYLISTS = 'META_TAG_PLAYLISTS'),
                        (s.META_TAG_POPULAR_ARTISTS = 'META_TAG_POPULAR_ARTISTS'),
                        (s.META_TAG_POPULAR_PLAYLISTS = 'META_TAG_POPULAR_PLAYLISTS'),
                        (s.META_TAG_SIMILAR_WAVE = 'META_TAG_SIMILAR_WAVE'),
                        (s.META_TAG_WAVE = 'META_TAG_WAVE'),
                        (s.MICRO_GENRE_ALBUMS = 'MICRO_GENRE_ALBUMS'),
                        (s.MICRO_GENRE_ARTISTS = 'MICRO_GENRE_ARTISTS'),
                        (s.MICRO_GENRE_SIMILAR_WAVE = 'MICRO_GENRE_SIMILAR_WAVE'),
                        (s.MICRO_GENRE_TOP_ARTISTS = 'MICRO_GENRE_TOP_ARTISTS'),
                        (s.MICRO_GENRE_WAVE = 'MICRO_GENRE_WAVE'),
                        (s.MIXES = 'MIXES'),
                        (s.MIXES_GRID = 'MIXES_GRID'),
                        (s.MIXES_MUSIC = 'MIXES_MUSIC'),
                        (s.NEUROMUSIC = 'NEUROMUSIC'),
                        (s.NEW_PLAYLISTS = 'NEW_PLAYLISTS'),
                        (s.NEW_RELEASES = 'NEW_RELEASES'),
                        (s.NEW_STARS_ARTISTS = 'NEW_STARS_ARTISTS'),
                        (s.NON_MUSIC_EDITORIAL_COMPILATION = 'NON_MUSIC_EDITORIAL_COMPILATION'),
                        (s.NON_MUSIC_OPEN_PLAYLIST = 'NON_MUSIC_OPEN_PLAYLIST'),
                        (s.NON_MUSIC_PROMOTIONS = 'NON_MUSIC_PROMOTIONS'),
                        (s.OPEN_PLAYLIST = 'OPEN_PLAYLIST'),
                        (s.OVERVIEW = 'OVERVIEW'),
                        (s.PERSONAL_ARTISTS = 'PERSONAL_ARTISTS'),
                        (s.PERSONAL_PLAYLISTS = 'PERSONAL_PLAYLISTS'),
                        (s.PROMOTIONS = 'PROMOTIONS'),
                        (s.Q2V_SUGGESTIONS = 'Q2V_SUGGESTIONS'),
                        (s.RECENTLY_PLAYED = 'RECENTLY_PLAYED'),
                        (s.RECOMMENDED_PLAYLISTS = 'RECOMMENDED_PLAYLISTS'),
                        (s.REWIND_PLAYLISTS = 'REWIND_PLAYLISTS'),
                        (s.SMART_OPEN_PLAYLIST = 'SMART_OPEN_PLAYLIST'),
                        (s.SPECIAL = 'SPECIAL'),
                        (s.SIMILAR_ARTISTS = 'SIMILAR_ARTISTS'),
                        (s.TABS = 'TABS'),
                        (s.WAVES = 'WAVES'),
                        (s.WAVES_AGENT = 'WAVES_AGENT'),
                        (s.SETS_BY_WAVES_AGENT = 'SETS_BY_WAVES_AGENT'),
                        (s.SETS_BY_WAVES = 'SETS_BY_WAVES'),
                        (s.WIZARD = 'WIZARD'),
                        (s.DONATIONS = 'DONATIONS'),
                        (s.CLIPS = 'CLIPS'),
                        (s.CONTINUE_LISTEN = 'CONTINUE_LISTEN'),
                        (s.DISLIKES = 'DISLIKES'),
                        (s.HISTORY = 'HISTORY'),
                        (s.SEARCH_HISTORY = 'SEARCH_HISTORY'),
                        (s.FAMILIAR_YOU = 'FAMILIAR_YOU'),
                        (s.CONCERT_PLACE = 'CONCERT_PLACE'),
                        (s.COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS = 'COLLECTION_ARTISTS_AND_TOP_WITH_ITEMS'),
                        (s.NON_MUSIC_CATEGORY = 'NON_MUSIC_CATEGORY'),
                        (s.PODCASTS_CHART_ALBUMS = 'PODCASTS_CHART_ALBUMS'));
                })(i || (i = {})));
        },
        61759: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => _ });
            var i = t(2374),
                r = 'object' == typeof exports && exports && !exports.nodeType && exports,
                n = r && 'object' == typeof module && module && !module.nodeType && module,
                o = n && n.exports === r ? i.A.Buffer : void 0;
            let _ =
                (o ? o.isBuffer : void 0) ||
                function () {
                    return !1;
                };
        },
        64664: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => l });
            var i = t(3176),
                r = t(82305),
                n = t(50273),
                o = {};
            ((o['[object Float32Array]'] =
                o['[object Float64Array]'] =
                o['[object Int8Array]'] =
                o['[object Int16Array]'] =
                o['[object Int32Array]'] =
                o['[object Uint8Array]'] =
                o['[object Uint8ClampedArray]'] =
                o['[object Uint16Array]'] =
                o['[object Uint32Array]'] =
                    !0),
                (o['[object Arguments]'] =
                    o['[object Array]'] =
                    o['[object ArrayBuffer]'] =
                    o['[object Boolean]'] =
                    o['[object DataView]'] =
                    o['[object Date]'] =
                    o['[object Error]'] =
                    o['[object Function]'] =
                    o['[object Map]'] =
                    o['[object Number]'] =
                    o['[object Object]'] =
                    o['[object RegExp]'] =
                    o['[object Set]'] =
                    o['[object String]'] =
                    o['[object WeakMap]'] =
                        !1));
            var _ = t(21022),
                a = t(15966),
                c = a.A && a.A.isTypedArray;
            let l = c
                ? (0, _.A)(c)
                : function (s) {
                      return (0, n.A)(s) && (0, r.A)(s.length) && !!o[(0, i.A)(s)];
                  };
        },
        66888: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => r });
            var i = Object.prototype;
            let r = function (s) {
                var e = s && s.constructor;
                return s === (('function' == typeof e && e.prototype) || i);
            };
        },
        69579: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => x });
            var i = (0, t(18354).A)(Object, 'create'),
                r = Object.prototype.hasOwnProperty,
                n = Object.prototype.hasOwnProperty;
            function o(s) {
                var e = -1,
                    t = null == s ? 0 : s.length;
                for (this.clear(); ++e < t;) {
                    var i = s[e];
                    this.set(i[0], i[1]);
                }
            }
            ((o.prototype.clear = function () {
                ((this.__data__ = i ? i(null) : {}), (this.size = 0));
            }),
                (o.prototype.delete = function (s) {
                    var e = this.has(s) && delete this.__data__[s];
                    return ((this.size -= !!e), e);
                }),
                (o.prototype.get = function (s) {
                    var e = this.__data__;
                    if (i) {
                        var t = e[s];
                        return '__lodash_hash_undefined__' === t ? void 0 : t;
                    }
                    return r.call(e, s) ? e[s] : void 0;
                }),
                (o.prototype.has = function (s) {
                    var e = this.__data__;
                    return i ? void 0 !== e[s] : n.call(e, s);
                }),
                (o.prototype.set = function (s, e) {
                    var t = this.__data__;
                    return ((this.size += +!this.has(s)), (t[s] = i && void 0 === e ? '__lodash_hash_undefined__' : e), this);
                }));
            var _ = t(91609),
                a = t(79712);
            let c = function (s) {
                    var e = typeof s;
                    return 'string' == e || 'number' == e || 'symbol' == e || 'boolean' == e ? '__proto__' !== s : null === s;
                },
                l = function (s, e) {
                    var t = s.__data__;
                    return c(e) ? t['string' == typeof e ? 'string' : 'hash'] : t.map;
                };
            function p(s) {
                var e = -1,
                    t = null == s ? 0 : s.length;
                for (this.clear(); ++e < t;) {
                    var i = s[e];
                    this.set(i[0], i[1]);
                }
            }
            ((p.prototype.clear = function () {
                ((this.size = 0), (this.__data__ = { hash: new o(), map: new (a.A || _.A)(), string: new o() }));
            }),
                (p.prototype.delete = function (s) {
                    var e = l(this, s).delete(s);
                    return ((this.size -= !!e), e);
                }),
                (p.prototype.get = function (s) {
                    return l(this, s).get(s);
                }),
                (p.prototype.has = function (s) {
                    return l(this, s).has(s);
                }),
                (p.prototype.set = function (s, e) {
                    var t = l(this, s),
                        i = t.size;
                    return (t.set(s, e), (this.size += +(t.size != i)), this);
                }));
            let x = p;
        },
        79712: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => n });
            var i = t(18354),
                r = t(2374);
            let n = (0, i.A)(r.A, 'Map');
        },
        82305: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function (s) {
                return 'number' == typeof s && s > -1 && s % 1 == 0 && s <= 0x1fffffffffffff;
            };
        },
        83169: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => n });
            var i = t(7865),
                r = t(82305);
            let n = function (s) {
                return null != s && (0, r.A)(s.length) && !(0, i.A)(s);
            };
        },
        84434: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => c });
            var i = t(3176),
                r = t(50273);
            let n = function (s) {
                return (0, r.A)(s) && '[object Arguments]' == (0, i.A)(s);
            };
            var o = Object.prototype,
                _ = o.hasOwnProperty,
                a = o.propertyIsEnumerable;
            let c = n(
                (function () {
                    return arguments;
                })(),
            )
                ? n
                : function (s) {
                      return (0, r.A)(s) && _.call(s, 'callee') && !a.call(s, 'callee');
                  };
        },
        86407: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = function (s, e) {
                for (var t = -1, i = e.length, r = s.length; ++t < i;) s[r + t] = e[t];
                return s;
            };
        },
        87070: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => l });
            let i = function (s, e) {
                for (var t = -1, i = Array(s); ++t < s;) i[t] = e(t);
                return i;
            };
            var r = t(84434),
                n = t(88710),
                o = t(61759),
                _ = t(19642),
                a = t(64664),
                c = Object.prototype.hasOwnProperty;
            let l = function (s, e) {
                var t = (0, n.A)(s),
                    l = !t && (0, r.A)(s),
                    p = !t && !l && (0, o.A)(s),
                    x = !t && !l && !p && (0, a.A)(s),
                    u = t || l || p || x,
                    d = u ? i(s.length, String) : [],
                    g = d.length;
                for (var v in s)
                    (e || c.call(s, v)) &&
                        !(
                            u &&
                            ('length' == v ||
                                (p && ('offset' == v || 'parent' == v)) ||
                                (x && ('buffer' == v || 'byteLength' == v || 'byteOffset' == v)) ||
                                (0, _.A)(v, g))
                        ) &&
                        d.push(v);
                return d;
            };
        },
        88141: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => _ });
            let i = function (s, e) {
                for (var t = -1, i = null == s ? 0 : s.length, r = 0, n = []; ++t < i;) {
                    var o = s[t];
                    e(o, t, s) && (n[r++] = o);
                }
                return n;
            };
            var r = t(24954),
                n = Object.prototype.propertyIsEnumerable,
                o = Object.getOwnPropertySymbols;
            let _ = o
                ? function (s) {
                      return null == s
                          ? []
                          : i(o((s = Object(s))), function (e) {
                                return n.call(s, e);
                            });
                  }
                : r.A;
        },
        88349: (s, e, t) => {
            'use strict';
            t.d(e, { f: () => i });
            let i = (s) => {
                let e = s?.split(':')[0];
                return (e?.includes('.') && e?.split('.').pop()) || '';
            };
        },
        91609: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => _ });
            var i = t(44815);
            let r = function (s, e) {
                for (var t = s.length; t--;) if ((0, i.A)(s[t][0], e)) return t;
                return -1;
            };
            var n = Array.prototype.splice;
            function o(s) {
                var e = -1,
                    t = null == s ? 0 : s.length;
                for (this.clear(); ++e < t;) {
                    var i = s[e];
                    this.set(i[0], i[1]);
                }
            }
            ((o.prototype.clear = function () {
                ((this.__data__ = []), (this.size = 0));
            }),
                (o.prototype.delete = function (s) {
                    var e = this.__data__,
                        t = r(e, s);
                    return !(t < 0) && (t == e.length - 1 ? e.pop() : n.call(e, t, 1), --this.size, !0);
                }),
                (o.prototype.get = function (s) {
                    var e = this.__data__,
                        t = r(e, s);
                    return t < 0 ? void 0 : e[t][1];
                }),
                (o.prototype.has = function (s) {
                    return r(this.__data__, s) > -1;
                }),
                (o.prototype.set = function (s, e) {
                    var t = this.__data__,
                        i = r(t, s);
                    return (i < 0 ? (++this.size, t.push([s, e])) : (t[i][1] = e), this);
                }));
            let _ = o;
        },
        95982: (s) => {
            var e = /((([a-zA-Z]+(-[a-zA-Z0-9]+){0,2})|\*)(;q=[0-1](\.[0-9]+)?)?)*/g;
            function t(s) {
                return (s || '')
                    .match(e)
                    .map(function (s) {
                        if (s) {
                            var e = s.split(';'),
                                t = e[0].split('-'),
                                i = 3 === t.length;
                            return { code: t[0], script: i ? t[1] : null, region: i ? t[2] : t[1], quality: e[1] ? parseFloat(e[1].split('=')[1]) : 1 };
                        }
                    })
                    .filter(function (s) {
                        return s;
                    })
                    .sort(function (s, e) {
                        return e.quality - s.quality;
                    });
            }
            ((s.exports.parse = t),
                (s.exports.pick = function (s, e, i) {
                    if (((i = i || {}), !s || !s.length || !e)) return null;
                    'string' == typeof e && (e = t(e));
                    for (
                        var r = s.map(function (s) {
                                var e = s.split('-'),
                                    t = 3 === e.length;
                                return { code: e[0], script: t ? e[1] : null, region: t ? e[2] : e[1] };
                            }),
                            n = 0;
                        n < e.length;
                        n++
                    )
                        for (
                            var o = e[n],
                                _ = o.code.toLowerCase(),
                                a = o.region ? o.region.toLowerCase() : o.region,
                                c = o.script ? o.script.toLowerCase() : o.script,
                                l = 0;
                            l < r.length;
                            l++
                        ) {
                            var p = r[l].code.toLowerCase(),
                                x = r[l].script ? r[l].script.toLowerCase() : r[l].script,
                                u = r[l].region ? r[l].region.toLowerCase() : r[l].region;
                            if (_ === p && (i.loose || !c || c === x) && (i.loose || !a || a === u)) return s[l];
                        }
                    return null;
                }));
        },
    },
]);

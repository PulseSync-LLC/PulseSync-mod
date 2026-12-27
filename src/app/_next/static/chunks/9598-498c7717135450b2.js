'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9598],
    {
        6244: (s, e, i) => {
            i.d(e, { F: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        9330: (s, e, i) => {
            i.d(e, { A: () => d });
            var t = /\s/;
            let _ = function (s) {
                for (var e = s.length; e-- && t.test(s.charAt(e)););
                return e;
            };
            var o = /^\s+/,
                r = i(30918),
                n = i(44073),
                x = 0 / 0,
                l = /^[-+]0x[0-9a-f]+$/i,
                c = /^0b[01]+$/i,
                a = /^0o[0-7]+$/i,
                p = parseInt;
            let d = function (s) {
                if ('number' == typeof s) return s;
                if ((0, n.A)(s)) return x;
                if ((0, r.A)(s)) {
                    var e,
                        i = 'function' == typeof s.valueOf ? s.valueOf() : s;
                    s = (0, r.A)(i) ? i + '' : i;
                }
                if ('string' != typeof s) return 0 === s ? s : +s;
                s = (e = s) ? e.slice(0, _(e) + 1).replace(o, '') : e;
                var t = c.test(s);
                return t || a.test(s) ? p(s.slice(2), t ? 2 : 8) : l.test(s) ? x : +s;
            };
        },
        11689: (s, e, i) => {
            i.d(e, { A: () => l });
            var t = i(30918),
                _ = i(2374);
            let o = function () {
                return _.A.Date.now();
            };
            var r = i(9330),
                n = Math.max,
                x = Math.min;
            let l = function (s, e, i) {
                var _,
                    l,
                    c,
                    a,
                    p,
                    d,
                    v = 0,
                    g = !1,
                    u = !1,
                    m = !0;
                if ('function' != typeof s) throw TypeError('Expected a function');
                function f(e) {
                    var i = _,
                        t = l;
                    return ((_ = l = void 0), (v = e), (a = s.apply(t, i)));
                }
                function h(s) {
                    var i = s - d,
                        t = s - v;
                    return void 0 === d || i >= e || i < 0 || (u && t >= c);
                }
                function y() {
                    var s,
                        i,
                        t,
                        _ = o();
                    if (h(_)) return b(_);
                    p = setTimeout(y, ((s = _ - d), (i = _ - v), (t = e - s), u ? x(t, c - i) : t));
                }
                function b(s) {
                    return ((p = void 0), m && _) ? f(s) : ((_ = l = void 0), a);
                }
                function w() {
                    var s,
                        i = o(),
                        t = h(i);
                    if (((_ = arguments), (l = this), (d = i), t)) {
                        if (void 0 === p) return ((v = s = d), (p = setTimeout(y, e)), g ? f(s) : a);
                        if (u) return (clearTimeout(p), (p = setTimeout(y, e)), f(d));
                    }
                    return (void 0 === p && (p = setTimeout(y, e)), a);
                }
                return (
                    (e = (0, r.A)(e) || 0),
                    (0, t.A)(i) && ((g = !!i.leading), (c = (u = 'maxWait' in i) ? n((0, r.A)(i.maxWait) || 0, e) : c), (m = 'trailing' in i ? !!i.trailing : m)),
                    (w.cancel = function () {
                        (void 0 !== p && clearTimeout(p), (v = 0), (_ = d = l = p = void 0));
                    }),
                    (w.flush = function () {
                        return void 0 === p ? a : b(o());
                    }),
                    w
                );
            };
        },
        12540: (s, e, i) => {
            i.d(e, { t: () => t });
            function t() {
                for (var s, e, i = 0, t = ''; i < arguments.length;)
                    (s = arguments[i++]) &&
                        (e = (function s(e) {
                            var i,
                                t,
                                _ = '';
                            if ('string' == typeof e || 'number' == typeof e) _ += e;
                            else if ('object' == typeof e)
                                if (Array.isArray(e)) for (i = 0; i < e.length; i++) e[i] && (t = s(e[i])) && (_ && (_ += ' '), (_ += t));
                                else for (i in e) e[i] && (_ && (_ += ' '), (_ += i));
                            return _;
                        })(s)) &&
                        (t && (t += ' '), (t += e));
                return t;
            }
        },
        18755: (s, e, i) => {
            i.d(e, { c: () => _ });
            var t = i(53548);
            function _(s) {
                let e = (0, t.useRef)({ stableFn: (...s) => e.current.callback(...s), callback: s });
                return (
                    (0, t.useInsertionEffect)(() => {
                        e.current.callback = s;
                    }),
                    e.current.stableFn
                );
            }
        },
        19696: (s, e, i) => {
            i.d(e, { t: () => l });
            // for PulseSync: BEGIN export native notification icon lookup for addons
            i.d(e, { resolveIcon: () => resolveIcon });
            // for PulseSync: END export native notification icon lookup for addons
            var t = i(12540),
                _ = i(53548),
                o = i(88800),
                r = {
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
                n = {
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
                    plusBadge: (0, _.forwardRef)((s, e) =>
                        (0, o.jsxs)('svg', {
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            ref: e,
                            ...s,
                            children: [
                                (0, o.jsxs)('g', {
                                    clipPath: 'url(#plusBadge_svg__a)',
                                    children: [
                                        (0, o.jsx)('path', { fill: 'url(#plusBadge_svg__b)', d: 'M0 0h24v24H0z' }),
                                        (0, o.jsx)('path', {
                                            fillRule: 'evenodd',
                                            clipRule: 'evenodd',
                                            d: 'm12.636 16.794 1.559-4.797h5.797a7.996 7.996 0 1 1-5.525-7.606l-1.822 5.607H7.324l-.65 1.999h5.322l-1.56 4.797h2.2Zm2.208-6.796 1.526-4.694a8.004 8.004 0 0 1 3.37 4.694h-4.896Z',
                                            fill: '#fff',
                                        }),
                                    ],
                                }),
                                (0, o.jsxs)('defs', {
                                    children: [
                                        (0, o.jsxs)('linearGradient', {
                                            id: 'plusBadge_svg__b',
                                            x1: 0,
                                            y1: 10.4,
                                            x2: 24,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, o.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, o.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, o.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, o.jsx)('clipPath', { id: 'plusBadge_svg__a', children: (0, o.jsx)('rect', { width: 24, height: 24, rx: 6, fill: '#fff' }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusColor: (0, _.forwardRef)((s, e) =>
                        (0, o.jsxs)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            ref: e,
                            ...s,
                            children: [
                                (0, o.jsxs)('g', {
                                    clipPath: 'url(#plusColor_svg__a)',
                                    children: [
                                        (0, o.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                                        (0, o.jsx)('path', {
                                            fill: 'url(#plusColor_svg__b)',
                                            fillRule: 'evenodd',
                                            d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                            clipRule: 'evenodd',
                                        }),
                                    ],
                                }),
                                (0, o.jsxs)('defs', {
                                    children: [
                                        (0, o.jsxs)('linearGradient', {
                                            id: 'plusColor_svg__b',
                                            x1: 0,
                                            x2: 24,
                                            y1: 10.4,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, o.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, o.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, o.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, o.jsx)('clipPath', { id: 'plusColor_svg__a', children: (0, o.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }) }),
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
                x = ({ 'aria-label': s, className: e, focusable: i = !1, variant: x, size: l, forwardRef: c, ...a }) => {
                    let p = n[l ? `${x}_${l}` : x];
                    if (!p) return null;
                    let d = { className: (0, t.t)(r.root, e, r[`root_size_${l}`]), focusable: i, 'aria-label': s, ...a, 'aria-hidden': !s, ref: c };
                    return 'string' == typeof p ? (0, _.createElement)('svg', d, (0, o.jsx)('use', { xlinkHref: p })) : (0, o.jsx)(p, { ...d });
                },
                l = (0, _.forwardRef)((s, e) => (0, o.jsx)(x, { forwardRef: e, ...s }));
            // for PulseSync: BEGIN resolve addon notification icons from the native icon collection
            function resolveIcon(name) {
                const collection = n;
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
        21450: (s, e, i) => {
            i.d(e, { I: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        21646: (s, e, i) => {
            i.d(e, { j: () => l });
            var t = i(53548),
                _ = i(86722),
                o = i(32395),
                r = i(63930),
                n = i(68573),
                x = i(6244);
            let l = () => {
                let s = (0, t.useContext)(_.p),
                    e = (0, t.useContext)(o.S),
                    i = (0, t.useContext)(r.l),
                    l = (0, t.useContext)(n.k),
                    c = l?.isReady ? l.scope : null,
                    a = (0, t.useContext)(x.F),
                    p = s?.scope ?? null,
                    d = i?.scope ?? null;
                return (0, t.useMemo)(() => ({ block: p, filter: e, object: d, screen: c, tab: a }), [p, e, d, c, a]);
            };
        },
        24767: (s, e, i) => {
            i.d(e, { n: () => l, t: () => a });
            var t = i(12540),
                _ = i(53548),
                o = i(88800),
                r = {
                    root_controls_xxs: '_root_controls_xxs_spj0n_2',
                    root_text_xxs: '_root_text_xxs_spj0n_2',
                    root_entity_xxs: '_root_entity_xxs_spj0n_2',
                    root_controls_xs: '_root_controls_xs_spj0n_10',
                    root_text_xs: '_root_text_xs_spj0n_10',
                    root_entity_xs: '_root_entity_xs_spj0n_10',
                    root_controls_s: '_root_controls_s_spj0n_18',
                    root_text_s: '_root_text_s_spj0n_18',
                    root_entity_s: '_root_entity_s_spj0n_18',
                    root_controls_m: '_root_controls_m_spj0n_26',
                    root_text_m: '_root_text_m_spj0n_26',
                    root_entity_m: '_root_entity_m_spj0n_26',
                    root_controls_l: '_root_controls_l_spj0n_34',
                    root_text_l: '_root_text_l_spj0n_34',
                    root_entity_l: '_root_entity_l_spj0n_34',
                    root_weight_normal: '_root_weight_normal_spj0n_42',
                    root_weight_medium: '_root_weight_medium_spj0n_45',
                    root_weight_bold: '_root_weight_bold_spj0n_48',
                },
                n = {
                    root: '_root_1u21p_2',
                    root_clamp: '_root_clamp_1u21p_6',
                    root_clamp_oneline: '_root_clamp_oneline_1u21p_10',
                    root_clamp_multiline: '_root_clamp_multiline_1u21p_14',
                };
            function x({ forwardRef: s, style: e, className: i, children: _, variant: r, lineClamp: x, ...l }) {
                let c = x && 'string' == typeof _ ? _ : void 0;
                return (0, o.jsx)(r, {
                    style: { ...e, WebkitLineClamp: x },
                    ref: s,
                    title: c,
                    className: (0, t.t)(n.root, { [n.root_clamp]: x && x > 0, [n.root_clamp_oneline]: x && 1 === x, [n.root_clamp_multiline]: x && x > 1 }, i),
                    ...l,
                    children: _,
                });
            }
            var l = (0, _.forwardRef)((s, e) => (0, o.jsx)(x, { forwardRef: e, ...s })),
                c = ({ forwardRef: s, variant: e, type: i = 'text', size: _ = 's', className: n, children: x, weight: c = 'medium', ...a }) =>
                    (0, o.jsx)(l, { variant: e, ref: s, className: (0, t.t)(r.root, r[`root_${i}_${_}`], r[`root_weight_${c}`], n), ...a, children: x }),
                a = (0, _.forwardRef)((s, e) => (0, o.jsx)(c, { forwardRef: e, ...s }));
        },
        31006: (s, e, i) => {
            i.d(e, { t: () => l });
            var t = i(12540),
                _ = i(70471),
                o = i(53548),
                r = i(88800),
                n = {
                    contentContainer: '_contentContainer_2mlxb_2',
                    contentContainer_block: '_contentContainer_block_2mlxb_6',
                    flexIcon: '_flexIcon_2mlxb_9',
                    root: '_root_2mlxb_13',
                    root_withoutBorder: '_root_withoutBorder_2mlxb_20',
                    root_radius_xs: '_root_radius_xs_2mlxb_23',
                    root_radius_s: '_root_radius_s_2mlxb_26',
                    root_radius_m: '_root_radius_m_2mlxb_29',
                    root_radius_l: '_root_radius_l_2mlxb_32',
                    root_radius_xl: '_root_radius_xl_2mlxb_35',
                    root_radius_xxxl: '_root_radius_xxxl_2mlxb_38',
                    root_radius_round: '_root_radius_round_2mlxb_41',
                    root_size: '_root_size_2mlxb_44',
                    root_size_default: '_root_size_default_2mlxb_47',
                    root_size_xxxs: '_root_size_xxxs_2mlxb_53',
                    root_size_xxs: '_root_size_xxs_2mlxb_59',
                    root_size_xs: '_root_size_xs_2mlxb_65',
                    root_size_s: '_root_size_s_2mlxb_71',
                    root_size_m: '_root_size_m_2mlxb_77',
                    root_size_l: '_root_size_l_2mlxb_83',
                    root_icon_left: '_root_icon_left_2mlxb_89',
                    root_icon_right: '_root_icon_right_2mlxb_93',
                    root_primary: '_root_primary_2mlxb_97',
                    root_primary_default: '_root_primary_default_2mlxb_100',
                    ripple: '_ripple_2mlxb_109',
                    root_primary_outline: '_root_primary_outline_2mlxb_133',
                    root_primary_text: '_root_primary_text_2mlxb_168',
                    root_primary_withHover: '_root_primary_withHover_2mlxb_207',
                    root_primary_withHover_default: '_root_primary_withHover_default_2mlxb_210',
                    root_primary_withHover_outline: '_root_primary_withHover_outline_2mlxb_247',
                    root_primary_withHover_text: '_root_primary_withHover_text_2mlxb_287',
                    root_secondary: '_root_secondary_2mlxb_327',
                    root_secondary_default: '_root_secondary_default_2mlxb_330',
                    root_secondary_outline: '_root_secondary_outline_2mlxb_363',
                    root_secondary_text: '_root_secondary_text_2mlxb_398',
                    root_secondary_withHover: '_root_secondary_withHover_2mlxb_437',
                    root_secondary_withHover_default: '_root_secondary_withHover_default_2mlxb_440',
                    root_secondary_withHover_outline: '_root_secondary_withHover_outline_2mlxb_477',
                    root_secondary_withHover_text: '_root_secondary_withHover_text_2mlxb_517',
                    root_plus: '_root_plus_2mlxb_557',
                    root_plus_default: '_root_plus_default_2mlxb_560',
                    root_plus_outline: '_root_plus_outline_2mlxb_593',
                    root_plus_text: '_root_plus_text_2mlxb_628',
                    root_plus_withHover: '_root_plus_withHover_2mlxb_667',
                    root_plus_withHover_default: '_root_plus_withHover_default_2mlxb_670',
                    root_plus_withHover_outline: '_root_plus_withHover_outline_2mlxb_707',
                    root_plus_withHover_text: '_root_plus_withHover_text_2mlxb_747',
                    root_accent: '_root_accent_2mlxb_787',
                    root_accent_default: '_root_accent_default_2mlxb_790',
                    root_accent_outline: '_root_accent_outline_2mlxb_823',
                    root_accent_text: '_root_accent_text_2mlxb_858',
                    root_accent_withHover: '_root_accent_withHover_2mlxb_897',
                    root_accent_withHover_default: '_root_accent_withHover_default_2mlxb_900',
                    root_accent_withHover_outline: '_root_accent_withHover_outline_2mlxb_937',
                    root_accent_withHover_text: '_root_accent_withHover_text_2mlxb_977',
                    root_withActiveSpinner: '_root_withActiveSpinner_2mlxb_1017',
                    block: '_block_2mlxb_1033',
                    icon: '_icon_2mlxb_1038',
                    icon_position_left: '_icon_position_left_2mlxb_1041',
                    icon_position_right: '_icon_position_right_2mlxb_1044',
                    icon_withButtonSize: '_icon_withButtonSize_2mlxb_1047',
                    spinnerContainer: '_spinnerContainer_2mlxb_1052',
                },
                x = ({
                    forwardRef: s,
                    isBlock: e,
                    iconPosition: i = 'left',
                    children: x,
                    className: l,
                    color: c = 'secondary',
                    flexIcon: a,
                    icon: p,
                    spinner: d,
                    role: v,
                    onClick: g,
                    radius: u = 'm',
                    size: m,
                    type: f = 'button',
                    variant: h = 'default',
                    withRipple: y = !0,
                    withHover: b = !0,
                    withBorder: w = !1,
                    disabled: k,
                    focusableWhenDisabled: z,
                    'aria-disabled': C,
                    iconClassName: j,
                    contentContainerClassName: P,
                    ...R
                }) => {
                    let A = (0, o.useId)(),
                        N = !o.Children.toArray(x).filter(Boolean).length,
                        H = 'left' === i,
                        M = null,
                        E = (0, o.isValidElement)(d);
                    p &&
                        (M = (0, o.cloneElement)(p, {
                            className: (0, t.t)(n.icon, { [n[`icon_position_${i}`]]: i && !N, [n.icon_withButtonSize]: !p.props?.size }, p.props?.className, j),
                            key: A,
                        }));
                    let F = (0, o.useMemo)(() => (E ? (0, r.jsx)('div', { className: n.spinnerContainer, children: d }) : null), [E, d]),
                        B = (0, o.useCallback)(
                            (s) => {
                                k ? (s.preventDefault(), s.stopPropagation()) : E || (y && (0, _.P)(s, n.ripple), g?.(s));
                            },
                            [k, E, g, y],
                        );
                    return (0, r.jsx)('button', {
                        ref: s,
                        className: (0, t.t)(
                            n.root,
                            n[`root_${c}_${h}`],
                            n[`root_radius_${u}`],
                            n.root_size,
                            {
                                [n[`root_${c}_withHover_${h}`]]: b && !k && !E,
                                [n[`root_size_${m}`]]: m,
                                [n.root_withoutBorder]: !w,
                                [n.root_withActiveSpinner]: E,
                                [n.block]: e,
                                [n.flexIcon]: a,
                                [n.iconOnly]: N,
                                [n.root_icon_left]: p && !N && H,
                                [n.root_icon_right]: p && !N && !H,
                            },
                            l,
                        ),
                        type: f,
                        role: v,
                        onClick: B,
                        ...R,
                        disabled: k && !z,
                        'aria-disabled': (k && z) || C,
                        'data-disabled': k || void 0,
                        'aria-live': E ? 'polite' : 'off',
                        'aria-busy': E,
                        children:
                            p || E
                                ? (0, r.jsxs)('span', {
                                      className: (0, t.t)(n.contentContainer, { [n.contentContainer_block]: e }, P),
                                      children: [p && H && M, !N && x, p && !H && M, F],
                                  })
                                : x,
                    });
                },
                l = (0, o.forwardRef)((s, e) => (0, r.jsx)(x, { forwardRef: e, ...s }));
        },
        32237: (s, e, i) => {
            i.d(e, { m: () => t });
            let t = (0, i(53548).createContext)(void 0);
        },
        32395: (s, e, i) => {
            i.d(e, { S: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        51360: (s, e, i) => {
            i.d(e, { N: () => o });
            var t = i(53548),
                _ = i(21450);
            let o = () => {
                let s = (0, t.useContext)(_.I);
                if (!s) throw Error('AnalyticsProvider is required');
                return s;
            };
        },
        58779: (s, e, i) => {
            i.d(e, { B: () => _, n: () => t });
            let t = (s, e) => Object.assign(e, { analyticsCoverageMetadata: s }),
                _ = (s, e) => Object.assign(e, { analyticsCoverageMetadata: s });
        },
        61647: (s, e, i) => {
            i.d(e, { c: () => _ });
            var t = i(53548);
            function _(s) {
                let e = (0, t.useRef)({ stableFn: (...s) => e.current.callback(...s), callback: s });
                return (
                    (0, t.useInsertionEffect)(() => {
                        e.current.callback = s;
                    }),
                    e.current.stableFn
                );
            }
        },
        63930: (s, e, i) => {
            i.d(e, { l: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        64179: (s, e, i) => {
            i.d(e, { g: () => o });
            var t = i(53548),
                _ = i(32237);
            let o = () => ({ hash: (0, t.useContext)(_.m) });
        },
        65724: (s, e, i) => {
            i.d(e, { $: () => t });
            function t() {
                for (var s, e, i = 0, t = ''; i < arguments.length;)
                    (s = arguments[i++]) &&
                        (e = (function s(e) {
                            var i,
                                t,
                                _ = '';
                            if ('string' == typeof e || 'number' == typeof e) _ += e;
                            else if ('object' == typeof e)
                                if (Array.isArray(e)) for (i = 0; i < e.length; i++) e[i] && (t = s(e[i])) && (_ && (_ += ' '), (_ += t));
                                else for (i in e) e[i] && (_ && (_ += ' '), (_ += i));
                            return _;
                        })(s)) &&
                        (t && (t += ' '), (t += e));
                return t;
            }
        },
        68573: (s, e, i) => {
            i.d(e, { k: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        69194: (s, e) => {
            var i;
            (Object.defineProperty(e, '__esModule', { value: !0 }),
                (e.MiniappConfig = void 0),
                (e.makeMetaParams = function (s) {
                    return { event: { version: s } };
                }),
                (e.createEvgenAnalytics = function (s, e, i) {
                    return {
                        trackEvent: (t, _) => {
                            let o = { ..._, ...e.getGlobalParams(), ...i.getPlatformParams() };
                            s.trackEvent(t, o);
                        },
                    };
                }),
                !(function (s) {
                    ((s.Music = 'music'), (s.NotApplicable = 'not_applicable'));
                })(i || (e.MiniappConfig = i = {})));
        },
        70471: (s, e, i) => {
            i.d(e, { P: () => t });
            function t(s, e, i) {
                let t = i ?? s.currentTarget,
                    _ = document.createElement('span'),
                    o = Math.max(t.clientWidth, t.clientHeight),
                    r = o / 2,
                    n = t.getBoundingClientRect(),
                    x = 0 === s.clientX ? Math.round(n.width / 2) : s.clientX - n.left,
                    l = 0 === s.clientY ? Math.round(n.height / 2) : s.clientY - n.top;
                ((_.style.width = `${o}px`),
                    (_.style.height = `${o}px`),
                    (_.style.left = 0 === s.clientX ? '0px' : `${x - r}px`),
                    (_.style.top = `${l - r}px`),
                    _.classList.add(e));
                let c = t.getElementsByClassName(e)[0];
                (c && c.remove(), t.insertBefore(_, t.firstChild));
            }
        },
        70767: (s, e, i) => {
            i.d(e, { y: () => _ });
            var t = i(53548);
            function _(s, e) {
                let i = (0, t.useRef)(e);
                return (
                    (0, t.useEffect)(() => {
                        s && ('function' == typeof s ? s(i.current) : (s.current = i.current));
                    }, [s]),
                    i
                );
            }
        },
        74648: (s, e, i) => {
            i.d(e, { A: () => l });
            var t = i(88092),
                _ = i(53548),
                o = i(3217),
                r = i(50987);
            function n(s) {
                var e = (0, r.A)(),
                    i = e.formatMessage,
                    t = e.textComponent,
                    o = void 0 === t ? _.Fragment : t,
                    n = s.id,
                    x = s.description,
                    l = s.defaultMessage,
                    c = s.values,
                    a = s.children,
                    p = s.tagName,
                    d = void 0 === p ? o : p,
                    v = i({ id: n, description: x, defaultMessage: l }, c, { ignoreTag: s.ignoreTag });
                return 'function' == typeof a ? a(Array.isArray(v) ? v : [v]) : d ? _.createElement(d, null, v) : _.createElement(_.Fragment, null, v);
            }
            n.displayName = 'FormattedMessage';
            var x = _.memo(n, function (s, e) {
                var i = s.values,
                    _ = (0, t.__rest)(s, ['values']),
                    r = e.values,
                    n = (0, t.__rest)(e, ['values']);
                return (0, o.bN)(r, i) && (0, o.bN)(_, n);
            });
            x.displayName = 'MemoizedFormattedMessage';
            let l = x;
        },
        86722: (s, e, i) => {
            i.d(e, { p: () => t });
            let t = (0, i(53548).createContext)(null);
        },
        97342: (s, e, i) => {
            ((e.Fn = function (s, e) {
                let {
                        pageStyle: i = _.PageStyles.Fullscreen,
                        pagePlacement: o = _.PagePlacements.Fullscreen,
                        skeletonId: r = '',
                        mainObjectType: n = _.DomainObjectType.NonApplicable,
                        mainObjectId: x = '',
                        tabId: l = '',
                        tabPos: c = 0,
                        isTabSelectedByDefault: a = !1,
                        viewUuid: p = '',
                    } = e,
                    d = (0, t.makeMetaParams)(3),
                    v = {
                        ...e,
                        pageStyle: i,
                        pagePlacement: o,
                        skeletonId: r,
                        mainObjectType: n,
                        mainObjectId: x,
                        tabId: l,
                        tabPos: c,
                        isTabSelectedByDefault: a,
                        viewUuid: p,
                        _meta: d,
                    };
                s.trackEvent('Screen.Opened', v);
            }),
                (e.PO = function (s, e) {
                    let {
                            pageStyle: i = _.PageStyles.Fullscreen,
                            pagePlacement: o = _.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: n = _.DomainObjectType.NonApplicable,
                            mainObjectId: x = '',
                            tabId: l = '',
                            tabPos: c = 0,
                            isTabSelectedByDefault: a = !1,
                            viewUuid: p = '',
                        } = e,
                        d = (0, t.makeMetaParams)(4),
                        v = {
                            ...e,
                            pageStyle: i,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: n,
                            mainObjectId: x,
                            tabId: l,
                            tabPos: c,
                            isTabSelectedByDefault: a,
                            viewUuid: p,
                            _meta: d,
                        };
                    s.trackEvent('Screen.Closed', v);
                }),
                (e.BP = function (s, e) {
                    let {
                            entityPosX: i = 1,
                            entityPosY: o = 1,
                            objectPosX: r = 0,
                            objectPosY: n = 0,
                            streamStartTrigger: x = _.StreamStartTriggers.UserAction,
                            pageStyle: l = _.PageStyles.Fullscreen,
                            pagePlacement: c = _.PagePlacements.Fullscreen,
                            skeletonId: a = '',
                            mainObjectType: p = _.DomainObjectType.NonApplicable,
                            mainObjectId: d = '',
                            tabId: v = '',
                            tabPos: g = 0,
                            isTabSelectedByDefault: u = !1,
                        } = e,
                        m = (0, t.makeMetaParams)(5),
                        f = {
                            ...e,
                            entityPosX: i,
                            entityPosY: o,
                            objectPosX: r,
                            objectPosY: n,
                            streamStartTrigger: x,
                            pageStyle: l,
                            pagePlacement: c,
                            skeletonId: a,
                            mainObjectType: p,
                            mainObjectId: d,
                            tabId: v,
                            tabPos: g,
                            isTabSelectedByDefault: u,
                            _meta: m,
                        };
                    s.trackEvent('Screen.Started', f);
                }),
                (e.Mu = function (s, e) {
                    let {
                            skeletonId: i = '',
                            mainObjectType: o = _.DomainObjectType.NonApplicable,
                            mainObjectId: r = '',
                            tabId: n = '',
                            tabPos: x = 0,
                            isTabSelectedByDefault: l = !1,
                        } = e,
                        c = (0, t.makeMetaParams)(1),
                        a = { ...e, skeletonId: i, mainObjectType: o, mainObjectId: r, tabId: n, tabPos: x, isTabSelectedByDefault: l, _meta: c };
                    s.trackEvent('Screen.Navigated', a);
                }),
                (e.ID = function (s, e) {
                    let {
                            pageStyle: i = _.PageStyles.Fullscreen,
                            pagePlacement: o = _.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: n = _.DomainObjectType.NonApplicable,
                            mainObjectId: x = '',
                            tabId: l = '',
                            tabPos: c = 0,
                            isTabSelectedByDefault: a = !1,
                            deepLink: p = '',
                        } = e,
                        d = (0, t.makeMetaParams)(4),
                        v = {
                            ...e,
                            pageStyle: i,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: n,
                            mainObjectId: x,
                            tabId: l,
                            tabPos: c,
                            isTabSelectedByDefault: a,
                            deepLink: p,
                            _meta: d,
                        };
                    s.trackEvent('Screen.Navigated', v);
                }),
                (e.rw = function (s, e) {
                    let {
                            pageStyle: i = _.PageStyles.Fullscreen,
                            pagePlacement: o = _.PagePlacements.Fullscreen,
                            skeletonId: r = '',
                            mainObjectType: n = _.DomainObjectType.NonApplicable,
                            mainObjectId: x = '',
                            tabId: l = '',
                            tabPos: c = 0,
                            isTabSelectedByDefault: a = !1,
                        } = e,
                        p = (0, t.makeMetaParams)(4),
                        d = {
                            ...e,
                            pageStyle: i,
                            pagePlacement: o,
                            skeletonId: r,
                            mainObjectType: n,
                            mainObjectId: x,
                            tabId: l,
                            tabPos: c,
                            isTabSelectedByDefault: a,
                            _meta: p,
                        };
                    s.trackEvent('Screen.ActionPerformed', d);
                }));
            let t = i(69194),
                _ = i(80822);
        },
        97674: (s, e, i) => {
            i.d(e, { t: () => l });
            var t = i(12540),
                _ = i(24767),
                o = i(53548),
                r = i(88800),
                n = {
                    root_size_xs: '_root_size_xs_zio45_2',
                    root_size_s: '_root_size_s_zio45_10',
                    root_size_m: '_root_size_m_zio45_18',
                    root_size_l: '_root_size_l_zio45_26',
                    root_size_xl: '_root_size_xl_zio45_34',
                    root_size_xxl: '_root_size_xxl_zio45_42',
                    root_size_xxxl: '_root_size_xxxl_zio45_50',
                    root_size_xxxxl: '_root_size_xxxxl_zio45_58',
                    root_size_xxxxxl: '_root_size_xxxxxl_zio45_66',
                    root_weight_bold: '_root_weight_bold_zio45_74',
                    root_weight_black: '_root_weight_black_zio45_77',
                },
                x = ({ forwardRef: s, variant: e, weight: i = 'bold', size: o = 's', className: x, children: l, ...c }) =>
                    (0, r.jsx)(_.n, { variant: e, ref: s, className: (0, t.t)(n.root, n[`root_size_${o}`], n[`root_weight_${i}`], x), ...c, children: l }),
                l = (0, o.forwardRef)((s, e) => (0, r.jsx)(x, { forwardRef: e, ...s }));
        },
        98504: (s, e, i) => {
            i.d(e, { Ve: () => r, Vn: () => _, p6: () => o, w: () => t });
            let t = '',
                _ = 0,
                o = !1,
                r = Object.freeze({ tabId: t, tabPos: 0, isTabSelectedByDefault: !1 });
        },
    },
]);

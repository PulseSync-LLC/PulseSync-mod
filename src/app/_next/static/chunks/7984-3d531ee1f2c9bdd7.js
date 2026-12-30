(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [458, 2363, 4162, 5220, 7984, 8077, 8516],
    {
        1812: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => i });
            let i = (0, t(12284).A)(Object.getPrototypeOf, Object);
        },
        10285: (s, e, t) => {
            'use strict';
            t.d(e, { r: () => i });
            let i = (s, e, t) => s.replace(t, e);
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
                                o = '';
                            if ('string' == typeof e || 'number' == typeof e) o += e;
                            else if ('object' == typeof e)
                                if (Array.isArray(e)) for (t = 0; t < e.length; t++) e[t] && (i = s(e[t])) && (o && (o += ' '), (o += i));
                                else for (t in e) e[t] && (o && (o += ' '), (o += t));
                            return o;
                        })(s)) &&
                        (i && (i += ' '), (i += e));
                return i;
            }
            t.d(e, { t: () => i });
        },
        16992: (s, e, t) => {
            'use strict';
            t.d(e, { $: () => l });
            var i = t(95958),
                o = t(3176),
                r = t(50273),
                _ = t(57276);
            let n = function (s) {
                if (!(0, r.A)(s)) return !1;
                var e = (0, o.A)(s);
                return '[object Error]' == e || '[object DOMException]' == e || ('string' == typeof s.message && 'string' == typeof s.name && !(0, _.A)(s));
            };
            function l(s, e) {
                let t = ((s) => {
                        try {
                            return n(s) ? s : Error(String(s));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(e),
                    o = { [i.R8]: t.message };
                return ('code' in t && ('string' == typeof t.code || 'number' == typeof t.code) && (o[i.Vj] = t.code), [{ name: t.name, message: s, stack: t.stack }, o]);
            }
        },
        17017: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { Z: () => i }),
                (function (s) {
                    ((s.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (s.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (s.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (s.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (s.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(i || (i = {})));
        },
        18755: (s, e, t) => {
            'use strict';
            t.d(e, { c: () => o });
            var i = t(53548);
            function o(s) {
                let e = (0, i.useRef)({ stableFn: (...s) => e.current.callback(...s), callback: s });
                return (
                    (0, i.useInsertionEffect)(() => {
                        e.current.callback = s;
                    }),
                    e.current.stableFn
                );
            }
        },
        19696: (s, e, t) => {
            'use strict';
            t.d(e, { t: () => x });
            // for PulseSync: BEGIN export native notification icon lookup for addons
            t.d(e, { resolveIcon: () => resolveIcon });
            // for PulseSync: END export native notification icon lookup for addons
            var i = t(12540),
                o = t(53548),
                r = t(88800),
                _ = {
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
                    plusBadge: (0, o.forwardRef)((s, e) =>
                        (0, r.jsxs)('svg', {
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            ref: e,
                            ...s,
                            children: [
                                (0, r.jsxs)('g', {
                                    clipPath: 'url(#plusBadge_svg__a)',
                                    children: [
                                        (0, r.jsx)('path', { fill: 'url(#plusBadge_svg__b)', d: 'M0 0h24v24H0z' }),
                                        (0, r.jsx)('path', {
                                            fillRule: 'evenodd',
                                            clipRule: 'evenodd',
                                            d: 'm12.636 16.794 1.559-4.797h5.797a7.996 7.996 0 1 1-5.525-7.606l-1.822 5.607H7.324l-.65 1.999h5.322l-1.56 4.797h2.2Zm2.208-6.796 1.526-4.694a8.004 8.004 0 0 1 3.37 4.694h-4.896Z',
                                            fill: '#fff',
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)('defs', {
                                    children: [
                                        (0, r.jsxs)('linearGradient', {
                                            id: 'plusBadge_svg__b',
                                            x1: 0,
                                            y1: 10.4,
                                            x2: 24,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, r.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, r.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, r.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, r.jsx)('clipPath', { id: 'plusBadge_svg__a', children: (0, r.jsx)('rect', { width: 24, height: 24, rx: 6, fill: '#fff' }) }),
                                    ],
                                }),
                            ],
                        }),
                    ),
                    plusColor: (0, o.forwardRef)((s, e) =>
                        (0, r.jsxs)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            ref: e,
                            ...s,
                            children: [
                                (0, r.jsxs)('g', {
                                    clipPath: 'url(#plusColor_svg__a)',
                                    children: [
                                        (0, r.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }),
                                        (0, r.jsx)('path', {
                                            fill: 'url(#plusColor_svg__b)',
                                            fillRule: 'evenodd',
                                            d: 'M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0c1.295 0 2.542.205 3.71.585L12.977 9H4.989l-.976 3H12l-2.34 7.2h3.3L15.3 12H24Zm-.378-3h-7.346l2.29-7.046A12.019 12.019 0 0 1 23.622 9Z',
                                            clipRule: 'evenodd',
                                        }),
                                    ],
                                }),
                                (0, r.jsxs)('defs', {
                                    children: [
                                        (0, r.jsxs)('linearGradient', {
                                            id: 'plusColor_svg__b',
                                            x1: 0,
                                            x2: 24,
                                            y1: 10.4,
                                            y2: 10.4,
                                            gradientUnits: 'userSpaceOnUse',
                                            children: [
                                                (0, r.jsx)('stop', { stopColor: '#FF5C4D' }),
                                                (0, r.jsx)('stop', { offset: 0.4, stopColor: '#EB469F' }),
                                                (0, r.jsx)('stop', { offset: 1, stopColor: '#8341EF' }),
                                            ],
                                        }),
                                        (0, r.jsx)('clipPath', { id: 'plusColor_svg__a', children: (0, r.jsx)('rect', { width: 24, height: 24, fill: '#fff', rx: 12 }) }),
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
                l = ({ 'aria-label': s, className: e, focusable: t = !1, variant: l, size: x, forwardRef: c, ...a }) => {
                    let p = n[x ? `${l}_${x}` : l];
                    if (!p) return null;
                    let u = { className: (0, i.t)(_.root, e, _[`root_size_${x}`]), focusable: t, 'aria-label': s, ...a, 'aria-hidden': !s, ref: c };
                    return 'string' == typeof p ? (0, o.createElement)('svg', u, (0, r.jsx)('use', { xlinkHref: p })) : (0, r.jsx)(p, { ...u });
                },
                x = (0, o.forwardRef)((s, e) => (0, r.jsx)(l, { forwardRef: e, ...s }));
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
        19840: (s, e, t) => {
            'use strict';
            (t.d(e, { G: () => o }), t(46606));
            var i = t(91136);
            class o extends i.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(s, e) {
                    (super(s, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: e.cause }),
                        (this.statusCode = e.statusCode),
                        Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        21377: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { z: () => i }),
                (function (s) {
                    ((s.NOT_FOUND = 'NOT_FOUND'),
                        (s.INVALID_SEEDS = 'INVALID_SEEDS'),
                        (s.ROOM_DUPLICATION = 'ROOM_DUPLICATION'),
                        (s.ROOM_NOT_FOUND = 'ROOM_NOT_FOUND'),
                        (s.ROOM_LIMIT_EXCEEDED = 'ROOM_LIMIT_EXCEEDED'));
                })(i || (i = {})));
        },
        24767: (s, e, t) => {
            'use strict';
            t.d(e, { n: () => x, t: () => a });
            var i = t(12540),
                o = t(53548),
                r = t(88800),
                _ = {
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
            function l({ forwardRef: s, style: e, className: t, children: o, variant: _, lineClamp: l, ...x }) {
                let c = l && 'string' == typeof o ? o : void 0;
                return (0, r.jsx)(_, {
                    style: { ...e, WebkitLineClamp: l },
                    ref: s,
                    title: c,
                    className: (0, i.t)(n.root, { [n.root_clamp]: l && l > 0, [n.root_clamp_oneline]: l && 1 === l, [n.root_clamp_multiline]: l && l > 1 }, t),
                    ...x,
                    children: o,
                });
            }
            var x = (0, o.forwardRef)((s, e) => (0, r.jsx)(l, { forwardRef: e, ...s })),
                c = ({ forwardRef: s, variant: e, type: t = 'text', size: o = 's', className: n, children: l, weight: c = 'medium', ...a }) =>
                    (0, r.jsx)(x, { variant: e, ref: s, className: (0, i.t)(_.root, _[`root_${t}_${o}`], _[`root_weight_${c}`], n), ...a, children: l }),
                a = (0, o.forwardRef)((s, e) => (0, r.jsx)(c, { forwardRef: e, ...s }));
        },
        29408: (s, e, t) => {
            'use strict';
            var i = t(53548),
                o =
                    'function' == typeof Object.is
                        ? Object.is
                        : function (s, e) {
                              return (s === e && (0 !== s || 1 / s == 1 / e)) || (s != s && e != e);
                          },
                r = i.useState,
                _ = i.useEffect,
                n = i.useLayoutEffect,
                l = i.useDebugValue;
            function x(s) {
                var e = s.getSnapshot;
                s = s.value;
                try {
                    var t = e();
                    return !o(s, t);
                } catch (s) {
                    return !0;
                }
            }
            var c =
                'undefined' == typeof window || void 0 === window.document || void 0 === window.document.createElement
                    ? function (s, e) {
                          return e();
                      }
                    : function (s, e) {
                          var t = e(),
                              i = r({ inst: { value: t, getSnapshot: e } }),
                              o = i[0].inst,
                              c = i[1];
                          return (
                              n(
                                  function () {
                                      ((o.value = t), (o.getSnapshot = e), x(o) && c({ inst: o }));
                                  },
                                  [s, t, e],
                              ),
                              _(
                                  function () {
                                      return (
                                          x(o) && c({ inst: o }),
                                          s(function () {
                                              x(o) && c({ inst: o });
                                          })
                                      );
                                  },
                                  [s],
                              ),
                              l(t),
                              t
                          );
                      };
            e.useSyncExternalStore = void 0 !== i.useSyncExternalStore ? i.useSyncExternalStore : c;
        },
        31006: (s, e, t) => {
            'use strict';
            t.d(e, { t: () => x });
            var i = t(12540),
                o = t(70471),
                r = t(53548),
                _ = t(88800),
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
                l = ({
                    forwardRef: s,
                    isBlock: e,
                    iconPosition: t = 'left',
                    children: l,
                    className: x,
                    color: c = 'secondary',
                    flexIcon: a,
                    icon: p,
                    spinner: u,
                    role: d,
                    onClick: v,
                    radius: g = 'm',
                    size: m,
                    type: f = 'button',
                    variant: h = 'default',
                    withRipple: y = !0,
                    withHover: b = !0,
                    withBorder: w = !1,
                    disabled: E,
                    focusableWhenDisabled: k,
                    'aria-disabled': O,
                    iconClassName: z,
                    contentContainerClassName: j,
                    ...N
                }) => {
                    let R = (0, r.useId)(),
                        T = !r.Children.toArray(l).filter(Boolean).length,
                        S = 'left' === t,
                        C = null,
                        A = (0, r.isValidElement)(u);
                    p &&
                        (C = (0, r.cloneElement)(p, {
                            className: (0, i.t)(n.icon, { [n[`icon_position_${t}`]]: t && !T, [n.icon_withButtonSize]: !p.props?.size }, p.props?.className, z),
                            key: R,
                        }));
                    let P = (0, r.useMemo)(() => (A ? (0, _.jsx)('div', { className: n.spinnerContainer, children: u }) : null), [A, u]),
                        D = (0, r.useCallback)(
                            (s) => {
                                E ? (s.preventDefault(), s.stopPropagation()) : A || (y && (0, o.P)(s, n.ripple), v?.(s));
                            },
                            [E, A, v, y],
                        );
                    return (0, _.jsx)('button', {
                        ref: s,
                        className: (0, i.t)(
                            n.root,
                            n[`root_${c}_${h}`],
                            n[`root_radius_${g}`],
                            n.root_size,
                            {
                                [n[`root_${c}_withHover_${h}`]]: b && !E && !A,
                                [n[`root_size_${m}`]]: m,
                                [n.root_withoutBorder]: !w,
                                [n.root_withActiveSpinner]: A,
                                [n.block]: e,
                                [n.flexIcon]: a,
                                [n.iconOnly]: T,
                                [n.root_icon_left]: p && !T && S,
                                [n.root_icon_right]: p && !T && !S,
                            },
                            x,
                        ),
                        type: f,
                        role: d,
                        onClick: D,
                        ...N,
                        disabled: E && !k,
                        'aria-disabled': (E && k) || O,
                        'data-disabled': E || void 0,
                        'aria-live': A ? 'polite' : 'off',
                        'aria-busy': A,
                        children:
                            p || A
                                ? (0, _.jsxs)('span', {
                                      className: (0, i.t)(n.contentContainer, { [n.contentContainer_block]: e }, j),
                                      children: [p && S && C, !T && l, p && !S && C, P],
                                  })
                                : l,
                    });
                },
                x = (0, r.forwardRef)((s, e) => (0, _.jsx)(l, { forwardRef: e, ...s }));
        },
        39499: (s, e, t) => {
            'use strict';
            t.d(e, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(s, e = {}) {
                    let { code: t = 'E_INTERNAL', data: o = {}, ...r } = e,
                        _ = s || 'Internal error';
                    (super(_, r), (this.message = _), (this.code = t), (this.data = o), (this.stack = Error(_).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        42668: (s, e, t) => {
            'use strict';
            t.d(e, { B: () => i });
            let i = '{tld}';
        },
        45621: (s, e, t) => {
            'use strict';
            s.exports = t(29408);
        },
        46606: (s, e, t) => {
            'use strict';
            var i;
            (t.d(e, { X: () => i }),
                (function (s) {
                    ((s[(s.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (s[(s.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (s[(s.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (s[(s.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (s[(s.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (s[(s.TEAPOT = 418)] = 'TEAPOT'));
                })(i || (i = {})));
        },
        57276: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => c });
            var i = t(3176),
                o = t(1812),
                r = t(50273),
                _ = Object.prototype,
                n = Function.prototype.toString,
                l = _.hasOwnProperty,
                x = n.call(Object);
            let c = function (s) {
                if (!(0, r.A)(s) || '[object Object]' != (0, i.A)(s)) return !1;
                var e = (0, o.A)(s);
                if (null === e) return !0;
                var t = l.call(e, 'constructor') && e.constructor;
                return 'function' == typeof t && t instanceof t && n.call(t) == x;
            };
        },
        58390: (s, e, t) => {
            'use strict';
            var i = t(12458);
            (t.o(i, 'ServerInsertedHTMLContext') &&
                t.d(e, {
                    ServerInsertedHTMLContext: function () {
                        return i.ServerInsertedHTMLContext;
                    },
                }),
                t.o(i, 'notFound') &&
                    t.d(e, {
                        notFound: function () {
                            return i.notFound;
                        },
                    }),
                t.o(i, 'redirect') &&
                    t.d(e, {
                        redirect: function () {
                            return i.redirect;
                        },
                    }),
                t.o(i, 'usePathname') &&
                    t.d(e, {
                        usePathname: function () {
                            return i.usePathname;
                        },
                    }),
                t.o(i, 'useRouter') &&
                    t.d(e, {
                        useRouter: function () {
                            return i.useRouter;
                        },
                    }),
                t.o(i, 'useSearchParams') &&
                    t.d(e, {
                        useSearchParams: function () {
                            return i.useSearchParams;
                        },
                    }),
                t.o(i, 'useServerInsertedHTML') &&
                    t.d(e, {
                        useServerInsertedHTML: function () {
                            return i.useServerInsertedHTML;
                        },
                    }));
        },
        65724: (s, e, t) => {
            'use strict';
            function i() {
                for (var s, e, t = 0, i = ''; t < arguments.length;)
                    (s = arguments[t++]) &&
                        (e = (function s(e) {
                            var t,
                                i,
                                o = '';
                            if ('string' == typeof e || 'number' == typeof e) o += e;
                            else if ('object' == typeof e)
                                if (Array.isArray(e)) for (t = 0; t < e.length; t++) e[t] && (i = s(e[t])) && (o && (o += ' '), (o += i));
                                else for (t in e) e[t] && (o && (o += ' '), (o += t));
                            return o;
                        })(s)) &&
                        (i && (i += ' '), (i += e));
                return i;
            }
            t.d(e, { $: () => i });
        },
        69629: (s) => {
            var e = Object.prototype.hasOwnProperty;
            function t(s) {
                return '[Throws: ' + (s ? s.message : '?') + ']';
            }
            function i(s) {
                var i = [];
                return (function s(o) {
                    if (null === o || 'object' != typeof o) return o;
                    if (-1 !== i.indexOf(o)) return '[Circular]';
                    if ((i.push(o), 'function' == typeof o.toJSON))
                        try {
                            var r = s(o.toJSON());
                            return (i.pop(), r);
                        } catch (s) {
                            return t(s);
                        }
                    if (Array.isArray(o)) {
                        var _ = o.map(s);
                        return (i.pop(), _);
                    }
                    var n = Object.keys(o).reduce(function (i, r) {
                        return (
                            (i[r] = s(
                                (function (s, i) {
                                    if (e.call(s, i))
                                        try {
                                            return s[i];
                                        } catch (s) {
                                            return t(s);
                                        }
                                    return s[i];
                                })(o, r),
                            )),
                            i
                        );
                    }, {});
                    return (i.pop(), n);
                })(s);
            }
            ((s.exports = function (s, e, t) {
                return JSON.stringify(i(s), e, t);
            }),
                (s.exports.ensureProperties = i));
        },
        70471: (s, e, t) => {
            'use strict';
            function i(s, e, t) {
                let i = t ?? s.currentTarget,
                    o = document.createElement('span'),
                    r = Math.max(i.clientWidth, i.clientHeight),
                    _ = r / 2,
                    n = i.getBoundingClientRect(),
                    l = 0 === s.clientX ? Math.round(n.width / 2) : s.clientX - n.left,
                    x = 0 === s.clientY ? Math.round(n.height / 2) : s.clientY - n.top;
                ((o.style.width = `${r}px`),
                    (o.style.height = `${r}px`),
                    (o.style.left = 0 === s.clientX ? '0px' : `${l - _}px`),
                    (o.style.top = `${x - _}px`),
                    o.classList.add(e));
                let c = i.getElementsByClassName(e)[0];
                (c && c.remove(), i.insertBefore(o, i.firstChild));
            }
            t.d(e, { P: () => i });
        },
        74648: (s, e, t) => {
            'use strict';
            t.d(e, { A: () => x });
            var i = t(88092),
                o = t(53548),
                r = t(3217),
                _ = t(50987);
            function n(s) {
                var e = (0, _.A)(),
                    t = e.formatMessage,
                    i = e.textComponent,
                    r = void 0 === i ? o.Fragment : i,
                    n = s.id,
                    l = s.description,
                    x = s.defaultMessage,
                    c = s.values,
                    a = s.children,
                    p = s.tagName,
                    u = void 0 === p ? r : p,
                    d = t({ id: n, description: l, defaultMessage: x }, c, { ignoreTag: s.ignoreTag });
                return 'function' == typeof a ? a(Array.isArray(d) ? d : [d]) : u ? o.createElement(u, null, d) : o.createElement(o.Fragment, null, d);
            }
            n.displayName = 'FormattedMessage';
            var l = o.memo(n, function (s, e) {
                var t = s.values,
                    o = (0, i.__rest)(s, ['values']),
                    _ = e.values,
                    n = (0, i.__rest)(e, ['values']);
                return (0, r.bN)(_, t) && (0, r.bN)(o, n);
            });
            l.displayName = 'MemoizedFormattedMessage';
            let x = l;
        },
        84961: (s, e, t) => {
            'use strict';
            t.d(e, { eO: () => a, PA: () => y });
            var i,
                o,
                r = t(96706),
                _ = t(53548);
            if (!_.useState) throw Error('mobx-react-lite requires React with Hooks support');
            if (!r.Gn) throw Error('mobx-react-lite@3 requires mobx at least version 6 to be available');
            var n = t(53405);
            function l(s) {
                s();
            }
            function x(s) {
                return (0, r.yl)(s);
            }
            var c = !1;
            function a(s) {
                c = s;
            }
            var p = (function () {
                    function s(s) {
                        var e = this;
                        (Object.defineProperty(this, 'finalize', { enumerable: !0, configurable: !0, writable: !0, value: s }),
                            Object.defineProperty(this, 'registrations', { enumerable: !0, configurable: !0, writable: !0, value: new Map() }),
                            Object.defineProperty(this, 'sweepTimeout', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                            Object.defineProperty(this, 'sweep', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function (s) {
                                    (void 0 === s && (s = 1e4), clearTimeout(e.sweepTimeout), (e.sweepTimeout = void 0));
                                    var t = Date.now();
                                    (e.registrations.forEach(function (i, o) {
                                        t - i.registeredAt >= s && (e.finalize(i.value), e.registrations.delete(o));
                                    }),
                                        e.registrations.size > 0 && e.scheduleSweep());
                                },
                            }),
                            Object.defineProperty(this, 'finalizeAllImmediately', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function () {
                                    e.sweep(0);
                                },
                            }));
                    }
                    return (
                        Object.defineProperty(s.prototype, 'register', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (s, e, t) {
                                (this.registrations.set(t, { value: e, registeredAt: Date.now() }), this.scheduleSweep());
                            },
                        }),
                        Object.defineProperty(s.prototype, 'unregister', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (s) {
                                this.registrations.delete(s);
                            },
                        }),
                        Object.defineProperty(s.prototype, 'scheduleSweep', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function () {
                                void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
                            },
                        }),
                        s
                    );
                })(),
                u = new ('undefined' != typeof FinalizationRegistry ? FinalizationRegistry : p)(function (s) {
                    var e;
                    (null == (e = s.reaction) || e.dispose(), (s.reaction = null));
                }),
                d = t(45621);
            function v(s) {
                s.reaction = new r.qT('observer'.concat(s.name), function () {
                    var e;
                    ((s.stateVersion = Symbol()), null == (e = s.onStoreChange) || e.call(s));
                });
            }
            var g = 'function' == typeof Symbol && Symbol.for,
                m = null != (o = null == (i = Object.getOwnPropertyDescriptor(function () {}, 'name')) ? void 0 : i.configurable) && o,
                f = g
                    ? Symbol.for('react.forward_ref')
                    : 'function' == typeof _.forwardRef &&
                      (0, _.forwardRef)(function (s) {
                          return null;
                      }).$$typeof,
                h = g
                    ? Symbol.for('react.memo')
                    : 'function' == typeof _.memo &&
                      (0, _.memo)(function (s) {
                          return null;
                      }).$$typeof;
            function y(s, e) {
                if (h && s.$$typeof === h)
                    throw Error(
                        "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
                    );
                if (c) return s;
                var t,
                    i,
                    o,
                    r = null != (o = null == e ? void 0 : e.forwardRef) && o,
                    n = s,
                    l = s.displayName || s.name;
                if (f && s.$$typeof === f && ((r = !0), 'function' != typeof (n = s.render)))
                    throw Error('[mobx-react-lite] `render` property of ForwardRef was not a function');
                var a = function (s, e) {
                    return (function (s, e) {
                        if ((void 0 === e && (e = 'observed'), c)) return s();
                        var t,
                            i,
                            o = _.useRef(null);
                        if (!o.current) {
                            var r = {
                                reaction: null,
                                onStoreChange: null,
                                stateVersion: Symbol(),
                                name: e,
                                subscribe: function (s) {
                                    return (
                                        u.unregister(r),
                                        (r.onStoreChange = s),
                                        r.reaction || (v(r), (r.stateVersion = Symbol())),
                                        function () {
                                            var s;
                                            ((r.onStoreChange = null), null == (s = r.reaction) || s.dispose(), (r.reaction = null));
                                        }
                                    );
                                },
                                getSnapshot: function () {
                                    return r.stateVersion;
                                },
                            };
                            o.current = r;
                        }
                        var n = o.current;
                        if (
                            (n.reaction || (v(n), u.register(o, n, n)),
                            _.useDebugValue(n.reaction, x),
                            (0, d.useSyncExternalStore)(n.subscribe, n.getSnapshot, n.getSnapshot),
                            n.reaction.track(function () {
                                try {
                                    t = s();
                                } catch (s) {
                                    i = s;
                                }
                            }),
                            i)
                        )
                            throw i;
                        return t;
                    })(function () {
                        return n(s, e);
                    }, l);
                };
                return (
                    (a.displayName = s.displayName),
                    m && Object.defineProperty(a, 'name', { value: s.name, writable: !0, configurable: !0 }),
                    s.contextTypes && (a.contextTypes = s.contextTypes),
                    r && (a = (0, _.forwardRef)(a)),
                    (t = s),
                    (i = a = (0, _.memo)(a)),
                    Object.keys(t).forEach(function (s) {
                        b[s] || Object.defineProperty(i, s, Object.getOwnPropertyDescriptor(t, s));
                    }),
                    a
                );
            }
            var b = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
            (!(function (s) {
                (s || (s = l), (0, r.jK)({ reactionScheduler: s }));
            })(n.unstable_batchedUpdates),
                u.finalizeAllImmediately);
        },
        89916: (s, e, t) => {
            'use strict';
            t.d(e, { GX: () => r.G, X1: () => i.X, m5: () => o.m });
            var i = t(46606),
                o = t(91136),
                r = t(19840);
            t(17017);
        },
        91136: (s, e, t) => {
            'use strict';
            t.d(e, { m: () => o });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(s, e = {}) {
                    let { code: t = 'E_INTERNAL', data: o = {}, ...r } = e,
                        _ = s || 'Internal error';
                    (super(_, r), (this.message = _), (this.code = t), (this.data = o), (this.stack = Error(_).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class o extends i {
                name = 'HttpException';
                constructor(s = 'Http Client error', { code: e = 'E_HTTP_CLIENT', ...t } = {}) {
                    (super(s, { code: e, ...t }), Object.setPrototypeOf(this, o.prototype));
                }
            }
        },
        95958: (s, e, t) => {
            'use strict';
            t.d(e, { J9: () => n, NU: () => r, R8: () => c, U_: () => o, VT: () => _, Vj: () => a, n4: () => x, uU: () => i, z9: () => l });
            var i = 'http.method',
                o = 'http.url',
                r = 'http.url.query',
                _ = 'http.request.headers',
                n = 'http.response.headers',
                l = 'http.status_code',
                x = 'http.response.duration',
                c = 'exception.message',
                a = 'exception.code';
        },
        97674: (s, e, t) => {
            'use strict';
            t.d(e, { t: () => x });
            var i = t(12540),
                o = t(24767),
                r = t(53548),
                _ = t(88800),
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
                l = ({ forwardRef: s, variant: e, weight: t = 'bold', size: r = 's', className: l, children: x, ...c }) =>
                    (0, _.jsx)(o.n, { variant: e, ref: s, className: (0, i.t)(n.root, n[`root_size_${r}`], n[`root_weight_${t}`], l), ...c, children: x }),
                x = (0, r.forwardRef)((s, e) => (0, _.jsx)(l, { forwardRef: e, ...s }));
        },
        98331: (s, e, t) => {
            'use strict';
            function i({ component: s, status: e, method: t, path: i, host: o }) {
                let r = o ? `${o} ` : '';
                return `[${s}] Request ${e} ${t} ${r}${i}`;
            }
            t.d(e, { n: () => i });
        },
    },
]);

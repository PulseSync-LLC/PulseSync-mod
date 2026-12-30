(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [458, 2363, 4162, 5220, 8077, 8516, 9392],
    {
        1812: (e, s, t) => {
            'use strict';
            t.d(s, { A: () => i });
            let i = (0, t(12284).A)(Object.getPrototypeOf, Object);
        },
        4653: (e, s, t) => {
            'use strict';
            t.d(s, { U: () => o });
            var i = t(95982),
                r = Object.defineProperty,
                n = (e, s, t) => (
                    ((e, s, t) => (s in e ? r(e, s, { enumerable: !0, configurable: !0, writable: !0, value: t }) : (e[s] = t)))(e, 'symbol' != typeof s ? s + '' : s, t),
                    t
                );
            class o {
                constructor({ brandConfig: e, enableWideLanguageSelectWithBrandLangs: s }) {
                    (n(this, 'brandLangs'),
                        n(this, 'brandDefaultLang'),
                        n(this, 'regionLangs'),
                        n(this, 'enableWideLanguageSelectWithBrandLangs'),
                        (this.brandLangs = e.langs),
                        (this.brandDefaultLang = e.defaultLang),
                        (this.regionLangs = e.regionLangs),
                        (this.enableWideLanguageSelectWithBrandLangs = s));
                }
                static parseAcceptLanguage(e) {
                    return i.parse(e).map(({ code: e }) => e);
                }
                getLang({ regionIsoName: e, urlLang: s, cookieLang: t, acceptLangs: i }) {
                    var r, n, o;
                    let a = e ? (null == (r = this.regionLangs) ? void 0 : r[e]) : void 0,
                        c = this.enableWideLanguageSelectWithBrandLangs ? this.brandLangs : null != (n = null == a ? void 0 : a.langs) ? n : this.brandLangs,
                        l = null != (o = null == a ? void 0 : a.defaultLang) ? o : this.brandDefaultLang;
                    return this.selectLang({ supportedLangs: c, defaultLang: l, urlLang: s, cookieLang: t, acceptLangs: i });
                }
                intersect(e, s) {
                    let t = new Set(s);
                    return e.filter((e) => t.has(e));
                }
                selectLang({ supportedLangs: e, defaultLang: s, urlLang: t, cookieLang: i, acceptLangs: r }) {
                    if ('string' == typeof t && e.includes(t)) return t;
                    let n = null != r ? r : [],
                        o = i ? [i, ...n] : n,
                        a = this.intersect(o, e)[0];
                    return void 0 !== a ? a : s;
                }
            }
        },
        10285: (e, s, t) => {
            'use strict';
            t.d(s, { r: () => i });
            let i = (e, s, t) => e.replace(t, s);
        },
        12284: (e, s, t) => {
            'use strict';
            t.d(s, { A: () => i });
            let i = function (e, s) {
                return function (t) {
                    return e(s(t));
                };
            };
        },
        12540: (e, s, t) => {
            'use strict';
            function i() {
                for (var e, s, t = 0, i = ''; t < arguments.length;)
                    (e = arguments[t++]) &&
                        (s = (function e(s) {
                            var t,
                                i,
                                r = '';
                            if ('string' == typeof s || 'number' == typeof s) r += s;
                            else if ('object' == typeof s)
                                if (Array.isArray(s)) for (t = 0; t < s.length; t++) s[t] && (i = e(s[t])) && (r && (r += ' '), (r += i));
                                else for (t in s) s[t] && (r && (r += ' '), (r += t));
                            return r;
                        })(e)) &&
                        (i && (i += ' '), (i += s));
                return i;
            }
            t.d(s, { t: () => i });
        },
        16992: (e, s, t) => {
            'use strict';
            t.d(s, { $: () => c });
            var i = t(95958),
                r = t(3176),
                n = t(50273),
                o = t(57276);
            let a = function (e) {
                if (!(0, n.A)(e)) return !1;
                var s = (0, r.A)(e);
                return '[object Error]' == s || '[object DOMException]' == s || ('string' == typeof e.message && 'string' == typeof e.name && !(0, o.A)(e));
            };
            function c(e, s) {
                let t = ((e) => {
                        try {
                            return a(e) ? e : Error(String(e));
                        } catch {
                            return Error('Unknown error');
                        }
                    })(s),
                    r = { [i.R8]: t.message };
                return ('code' in t && ('string' == typeof t.code || 'number' == typeof t.code) && (r[i.Vj] = t.code), [{ name: t.name, message: e, stack: t.stack }, r]);
            }
        },
        17017: (e, s, t) => {
            'use strict';
            var i;
            (t.d(s, { Z: () => i }),
                (function (e) {
                    ((e.METHOD_NOT_SUPPORTED = 'E_BEACON_METHOD_NOT_SUPPORTED'),
                        (e.NOT_AVAILABLE = 'E_BEACON_NOT_AVAILABLE'),
                        (e.QUEUE_FAILED = 'E_BEACON_QUEUE_FAILED'),
                        (e.NO_RESPONSE_DATA = 'E_BEACON_NO_RESPONSE_DATA'),
                        (e.RETRY_EXHAUSTED = 'E_BEACON_RETRY_EXHAUSTED'));
                })(i || (i = {})));
        },
        19696: (e, s, t) => {
            'use strict';
            t.d(s, { t: () => l });
            // for PulseSync: BEGIN export native notification icon lookup for addons
            t.d(s, { resolveIcon: () => resolveIcon });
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
                a = {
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
                    plusBadge: (0, r.forwardRef)((e, s) =>
                        (0, n.jsxs)('svg', {
                            fill: 'none',
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            ref: s,
                            ...e,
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
                    plusColor: (0, r.forwardRef)((e, s) =>
                        (0, n.jsxs)('svg', {
                            xmlns: 'http://www.w3.org/2000/svg',
                            viewBox: '0 0 24 24',
                            fill: 'none',
                            ref: s,
                            ...e,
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
                c = ({ 'aria-label': e, className: s, focusable: t = !1, variant: c, size: l, forwardRef: p, ...x }) => {
                    let _ = a[l ? `${c}_${l}` : c];
                    if (!_) return null;
                    let u = { className: (0, i.t)(o.root, s, o[`root_size_${l}`]), focusable: t, 'aria-label': e, ...x, 'aria-hidden': !e, ref: p };
                    return 'string' == typeof _ ? (0, r.createElement)('svg', u, (0, n.jsx)('use', { xlinkHref: _ })) : (0, n.jsx)(_, { ...u });
                },
                l = (0, r.forwardRef)((e, s) => (0, n.jsx)(c, { forwardRef: s, ...e }));
            // for PulseSync: BEGIN resolve addon notification icons from the native icon collection
            function resolveIcon(name) {
                const collection = a;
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
        19840: (e, s, t) => {
            'use strict';
            (t.d(s, { G: () => r }), t(46606));
            var i = t(91136);
            class r extends i.m {
                name = 'HttpErrorException';
                statusCode;
                constructor(e, s) {
                    (super(e, { code: 'E_HTTP_CLIENT_NON_2XX_3XX_RESPONSE', cause: s.cause }),
                        (this.statusCode = s.statusCode),
                        Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        29408: (e, s, t) => {
            'use strict';
            var i = t(53548),
                r =
                    'function' == typeof Object.is
                        ? Object.is
                        : function (e, s) {
                              return (e === s && (0 !== e || 1 / e == 1 / s)) || (e != e && s != s);
                          },
                n = i.useState,
                o = i.useEffect,
                a = i.useLayoutEffect,
                c = i.useDebugValue;
            function l(e) {
                var s = e.getSnapshot;
                e = e.value;
                try {
                    var t = s();
                    return !r(e, t);
                } catch (e) {
                    return !0;
                }
            }
            var p =
                'undefined' == typeof window || void 0 === window.document || void 0 === window.document.createElement
                    ? function (e, s) {
                          return s();
                      }
                    : function (e, s) {
                          var t = s(),
                              i = n({ inst: { value: t, getSnapshot: s } }),
                              r = i[0].inst,
                              p = i[1];
                          return (
                              a(
                                  function () {
                                      ((r.value = t), (r.getSnapshot = s), l(r) && p({ inst: r }));
                                  },
                                  [e, t, s],
                              ),
                              o(
                                  function () {
                                      return (
                                          l(r) && p({ inst: r }),
                                          e(function () {
                                              l(r) && p({ inst: r });
                                          })
                                      );
                                  },
                                  [e],
                              ),
                              c(t),
                              t
                          );
                      };
            s.useSyncExternalStore = void 0 !== i.useSyncExternalStore ? i.useSyncExternalStore : p;
        },
        39499: (e, s, t) => {
            'use strict';
            t.d(s, { t: () => i });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, s = {}) {
                    let { code: t = 'E_INTERNAL', data: r = {}, ...n } = s,
                        o = e || 'Internal error';
                    (super(o, n), (this.message = o), (this.code = t), (this.data = r), (this.stack = Error(o).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
        },
        42668: (e, s, t) => {
            'use strict';
            t.d(s, { B: () => i });
            let i = '{tld}';
        },
        42824: (e, s, t) => {
            'use strict';
            (t.d(s, { s: () => b }), t(4653));
            function i(e, s, t) {
                return ((s = o(s)) in e ? Object.defineProperty(e, s, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : (e[s] = t), e);
            }
            function r(e, s) {
                return (
                    (function (e) {
                        if (Array.isArray(e)) return e;
                    })(e) ||
                    (function (e, s) {
                        var t = null == e ? null : ('undefined' != typeof Symbol && e[Symbol.iterator]) || e['@@iterator'];
                        if (null != t) {
                            var i,
                                r,
                                n,
                                o,
                                a = [],
                                c = !0,
                                l = !1;
                            try {
                                if (((n = (t = t.call(e)).next), 0 === s)) {
                                    if (Object(t) !== t) return;
                                    c = !1;
                                } else for (; !(c = (i = n.call(t)).done) && (a.push(i.value), a.length !== s); c = !0);
                            } catch (e) {
                                ((l = !0), (r = e));
                            } finally {
                                try {
                                    if (!c && null != t.return && ((o = t.return()), Object(o) !== o)) return;
                                } finally {
                                    if (l) throw r;
                                }
                            }
                            return a;
                        }
                    })(e, s) ||
                    (function (e, s) {
                        if (e) {
                            if ('string' == typeof e) return n(e, s);
                            var t = Object.prototype.toString.call(e).slice(8, -1);
                            if (('Object' === t && e.constructor && (t = e.constructor.name), 'Map' === t || 'Set' === t)) return Array.from(e);
                            if ('Arguments' === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return n(e, s);
                        }
                    })(e, s) ||
                    (function () {
                        throw TypeError(
                            'Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.',
                        );
                    })()
                );
            }
            function n(e, s) {
                (null == s || s > e.length) && (s = e.length);
                for (var t = 0, i = Array(s); t < s; t++) i[t] = e[t];
                return i;
            }
            function o(e) {
                var s = (function (e, s) {
                    if ('object' != typeof e || null === e) return e;
                    var t = e[Symbol.toPrimitive];
                    if (void 0 !== t) {
                        var i = t.call(e, s || 'default');
                        if ('object' != typeof i) return i;
                        throw TypeError('@@toPrimitive must return a primitive value.');
                    }
                    return ('string' === s ? String : Number)(e);
                })(e, 'string');
                return 'symbol' == typeof s ? s : String(s);
            }
            function a(e, s) {
                var t,
                    i,
                    r = l(e, s, 'get');
                return ((t = e), (i = r).get ? i.get.call(t) : i.value);
            }
            function c(e, s, t) {
                var i = l(e, s, 'set');
                return (
                    (function (e, s, t) {
                        if (s.set) s.set.call(e, t);
                        else {
                            if (!s.writable) throw TypeError('attempted to set read only private field');
                            s.value = t;
                        }
                    })(e, i, t),
                    t
                );
            }
            function l(e, s, t) {
                if (!s.has(e)) throw TypeError('attempted to ' + t + ' private field on non-instance');
                return s.get(e);
            }
            function p(e, s, t) {
                if (!s.has(e)) throw TypeError('attempted to get private field on non-instance');
                return t;
            }
            function x(e, s) {
                if (s.has(e)) throw TypeError('Cannot initialize the same private elements twice on an object');
            }
            function _(e, s, t) {
                (x(e, s), s.set(e, t));
            }
            function u(e, s) {
                (x(e, s), s.add(e));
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
            !(function (e) {
                try {
                    RegExp('(?<! cu)bot').test('dangerbot');
                } catch (s) {
                    return e;
                }
                [
                    ['bot', '(?<! cu)bot'],
                    ['google', '(?<! (?:channel/|google/))google(?!(app|/google| pixel))'],
                    ['http', '(?<!(?:lib))http'],
                    ['java', 'java(?!;)'],
                    ['search', '(?<! ya(?:yandex)?)search'],
                ].forEach(function (s) {
                    var t = r(s, 2),
                        i = t[0],
                        n = t[1],
                        o = e.lastIndexOf(i);
                    ~o && e.splice(o, 1, n);
                });
            })(d);
            var g = new WeakMap(),
                v = new WeakMap(),
                f = new WeakSet(),
                m = new WeakSet();
            function h() {
                c(this, v, RegExp(a(this, g).join('|'), 'i'));
            }
            function y(e) {
                return a(this, g).indexOf(e.toLowerCase());
            }
            new ((function () {
                var e;
                function s(e) {
                    var t = this;
                    if (!(this instanceof s)) throw TypeError('Cannot call a class as a function');
                    return (
                        u(this, m),
                        u(this, f),
                        _(this, g, { writable: !0, value: void 0 }),
                        _(this, v, { writable: !0, value: void 0 }),
                        c(this, g, e || d.slice()),
                        p(this, f, h).call(this),
                        Object.defineProperties(
                            function (e) {
                                return t.test(e);
                            },
                            Object.entries(Object.getOwnPropertyDescriptors(s.prototype)).reduce(function (e, s) {
                                var n = r(s, 2),
                                    o = n[0],
                                    a = n[1];
                                return (
                                    'function' == typeof a.value && Object.assign(e, i({}, o, { value: t[o].bind(t) })),
                                    'function' == typeof a.get &&
                                        Object.assign(
                                            e,
                                            i({}, o, {
                                                get: function () {
                                                    return t[o];
                                                },
                                            }),
                                        ),
                                    e
                                );
                            }, {}),
                        )
                    );
                }
                return (
                    (e = [
                        {
                            key: 'pattern',
                            get: function () {
                                return new RegExp(a(this, v));
                            },
                        },
                        {
                            key: 'test',
                            value: function (e) {
                                return !!e && a(this, v).test(e);
                            },
                        },
                        {
                            key: 'find',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '',
                                    s = e.match(a(this, v));
                                return s && s[0];
                            },
                        },
                        {
                            key: 'matches',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                return a(this, g).filter(function (s) {
                                    return RegExp(s, 'i').test(e);
                                });
                            },
                        },
                        {
                            key: 'clear',
                            value: function () {
                                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : '';
                                this.exclude(this.matches(e));
                            },
                        },
                        {
                            key: 'extend',
                            value: function () {
                                var e = this,
                                    s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                                ([].push.apply(
                                    a(this, g),
                                    s
                                        .filter(function (s) {
                                            return -1 === p(e, m, y).call(e, s);
                                        })
                                        .map(function (e) {
                                            return e.toLowerCase();
                                        }),
                                ),
                                    p(this, f, h).call(this));
                            },
                        },
                        {
                            key: 'exclude',
                            value: function () {
                                for (var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [], s = e.length; s--;) {
                                    var t = p(this, m, y).call(this, e[s]);
                                    t > -1 && a(this, g).splice(t, 1);
                                }
                                p(this, f, h).call(this);
                            },
                        },
                        {
                            key: 'spawn',
                            value: function (e) {
                                return new s(e || a(this, g));
                            },
                        },
                    ]),
                    (function (e, s) {
                        for (var t = 0; t < s.length; t++) {
                            var i = s[t];
                            ((i.enumerable = i.enumerable || !1), (i.configurable = !0), 'value' in i && (i.writable = !0), Object.defineProperty(e, o(i.key), i));
                        }
                    })(s.prototype, e),
                    Object.defineProperty(s, 'prototype', { writable: !1 }),
                    s
                );
            })())();
            let b = 'funtech-lang';
        },
        45621: (e, s, t) => {
            'use strict';
            e.exports = t(29408);
        },
        46606: (e, s, t) => {
            'use strict';
            var i;
            (t.d(s, { X: () => i }),
                (function (e) {
                    ((e[(e.NOT_MODIFIED = 304)] = 'NOT_MODIFIED'),
                        (e[(e.NOT_FOUND = 404)] = 'NOT_FOUND'),
                        (e[(e.BAD_REQUEST = 400)] = 'BAD_REQUEST'),
                        (e[(e.REQUEST_TIMEOUT = 408)] = 'REQUEST_TIMEOUT'),
                        (e[(e.PRECONDITION_FAILED = 412)] = 'PRECONDITION_FAILED'),
                        (e[(e.TEAPOT = 418)] = 'TEAPOT'));
                })(i || (i = {})));
        },
        57276: (e, s, t) => {
            'use strict';
            t.d(s, { A: () => p });
            var i = t(3176),
                r = t(1812),
                n = t(50273),
                o = Object.prototype,
                a = Function.prototype.toString,
                c = o.hasOwnProperty,
                l = a.call(Object);
            let p = function (e) {
                if (!(0, n.A)(e) || '[object Object]' != (0, i.A)(e)) return !1;
                var s = (0, r.A)(e);
                if (null === s) return !0;
                var t = c.call(s, 'constructor') && s.constructor;
                return 'function' == typeof t && t instanceof t && a.call(t) == l;
            };
        },
        58390: (e, s, t) => {
            'use strict';
            var i = t(12458);
            (t.o(i, 'ServerInsertedHTMLContext') &&
                t.d(s, {
                    ServerInsertedHTMLContext: function () {
                        return i.ServerInsertedHTMLContext;
                    },
                }),
                t.o(i, 'notFound') &&
                    t.d(s, {
                        notFound: function () {
                            return i.notFound;
                        },
                    }),
                t.o(i, 'redirect') &&
                    t.d(s, {
                        redirect: function () {
                            return i.redirect;
                        },
                    }),
                t.o(i, 'usePathname') &&
                    t.d(s, {
                        usePathname: function () {
                            return i.usePathname;
                        },
                    }),
                t.o(i, 'useRouter') &&
                    t.d(s, {
                        useRouter: function () {
                            return i.useRouter;
                        },
                    }),
                t.o(i, 'useSearchParams') &&
                    t.d(s, {
                        useSearchParams: function () {
                            return i.useSearchParams;
                        },
                    }),
                t.o(i, 'useServerInsertedHTML') &&
                    t.d(s, {
                        useServerInsertedHTML: function () {
                            return i.useServerInsertedHTML;
                        },
                    }));
        },
        69629: (e) => {
            var s = Object.prototype.hasOwnProperty;
            function t(e) {
                return '[Throws: ' + (e ? e.message : '?') + ']';
            }
            function i(e) {
                var i = [];
                return (function e(r) {
                    if (null === r || 'object' != typeof r) return r;
                    if (-1 !== i.indexOf(r)) return '[Circular]';
                    if ((i.push(r), 'function' == typeof r.toJSON))
                        try {
                            var n = e(r.toJSON());
                            return (i.pop(), n);
                        } catch (e) {
                            return t(e);
                        }
                    if (Array.isArray(r)) {
                        var o = r.map(e);
                        return (i.pop(), o);
                    }
                    var a = Object.keys(r).reduce(function (i, n) {
                        return (
                            (i[n] = e(
                                (function (e, i) {
                                    if (s.call(e, i))
                                        try {
                                            return e[i];
                                        } catch (e) {
                                            return t(e);
                                        }
                                    return e[i];
                                })(r, n),
                            )),
                            i
                        );
                    }, {});
                    return (i.pop(), a);
                })(e);
            }
            ((e.exports = function (e, s, t) {
                return JSON.stringify(i(e), s, t);
            }),
                (e.exports.ensureProperties = i));
        },
        84961: (e, s, t) => {
            'use strict';
            t.d(s, { eO: () => x, PA: () => y });
            var i,
                r,
                n = t(96706),
                o = t(53548);
            if (!o.useState) throw Error('mobx-react-lite requires React with Hooks support');
            if (!n.Gn) throw Error('mobx-react-lite@3 requires mobx at least version 6 to be available');
            var a = t(53405);
            function c(e) {
                e();
            }
            function l(e) {
                return (0, n.yl)(e);
            }
            var p = !1;
            function x(e) {
                p = e;
            }
            var _ = (function () {
                    function e(e) {
                        var s = this;
                        (Object.defineProperty(this, 'finalize', { enumerable: !0, configurable: !0, writable: !0, value: e }),
                            Object.defineProperty(this, 'registrations', { enumerable: !0, configurable: !0, writable: !0, value: new Map() }),
                            Object.defineProperty(this, 'sweepTimeout', { enumerable: !0, configurable: !0, writable: !0, value: void 0 }),
                            Object.defineProperty(this, 'sweep', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function (e) {
                                    (void 0 === e && (e = 1e4), clearTimeout(s.sweepTimeout), (s.sweepTimeout = void 0));
                                    var t = Date.now();
                                    (s.registrations.forEach(function (i, r) {
                                        t - i.registeredAt >= e && (s.finalize(i.value), s.registrations.delete(r));
                                    }),
                                        s.registrations.size > 0 && s.scheduleSweep());
                                },
                            }),
                            Object.defineProperty(this, 'finalizeAllImmediately', {
                                enumerable: !0,
                                configurable: !0,
                                writable: !0,
                                value: function () {
                                    s.sweep(0);
                                },
                            }));
                    }
                    return (
                        Object.defineProperty(e.prototype, 'register', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (e, s, t) {
                                (this.registrations.set(t, { value: s, registeredAt: Date.now() }), this.scheduleSweep());
                            },
                        }),
                        Object.defineProperty(e.prototype, 'unregister', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function (e) {
                                this.registrations.delete(e);
                            },
                        }),
                        Object.defineProperty(e.prototype, 'scheduleSweep', {
                            enumerable: !1,
                            configurable: !0,
                            writable: !0,
                            value: function () {
                                void 0 === this.sweepTimeout && (this.sweepTimeout = setTimeout(this.sweep, 1e4));
                            },
                        }),
                        e
                    );
                })(),
                u = new ('undefined' != typeof FinalizationRegistry ? FinalizationRegistry : _)(function (e) {
                    var s;
                    (null == (s = e.reaction) || s.dispose(), (e.reaction = null));
                }),
                d = t(45621);
            function g(e) {
                e.reaction = new n.qT('observer'.concat(e.name), function () {
                    var s;
                    ((e.stateVersion = Symbol()), null == (s = e.onStoreChange) || s.call(e));
                });
            }
            var v = 'function' == typeof Symbol && Symbol.for,
                f = null != (r = null == (i = Object.getOwnPropertyDescriptor(function () {}, 'name')) ? void 0 : i.configurable) && r,
                m = v
                    ? Symbol.for('react.forward_ref')
                    : 'function' == typeof o.forwardRef &&
                      (0, o.forwardRef)(function (e) {
                          return null;
                      }).$$typeof,
                h = v
                    ? Symbol.for('react.memo')
                    : 'function' == typeof o.memo &&
                      (0, o.memo)(function (e) {
                          return null;
                      }).$$typeof;
            function y(e, s) {
                if (h && e.$$typeof === h)
                    throw Error(
                        "[mobx-react-lite] You are trying to use `observer` on a function component wrapped in either another `observer` or `React.memo`. The observer already applies 'React.memo' for you.",
                    );
                if (p) return e;
                var t,
                    i,
                    r,
                    n = null != (r = null == s ? void 0 : s.forwardRef) && r,
                    a = e,
                    c = e.displayName || e.name;
                if (m && e.$$typeof === m && ((n = !0), 'function' != typeof (a = e.render)))
                    throw Error('[mobx-react-lite] `render` property of ForwardRef was not a function');
                var x = function (e, s) {
                    return (function (e, s) {
                        if ((void 0 === s && (s = 'observed'), p)) return e();
                        var t,
                            i,
                            r = o.useRef(null);
                        if (!r.current) {
                            var n = {
                                reaction: null,
                                onStoreChange: null,
                                stateVersion: Symbol(),
                                name: s,
                                subscribe: function (e) {
                                    return (
                                        u.unregister(n),
                                        (n.onStoreChange = e),
                                        n.reaction || (g(n), (n.stateVersion = Symbol())),
                                        function () {
                                            var e;
                                            ((n.onStoreChange = null), null == (e = n.reaction) || e.dispose(), (n.reaction = null));
                                        }
                                    );
                                },
                                getSnapshot: function () {
                                    return n.stateVersion;
                                },
                            };
                            r.current = n;
                        }
                        var a = r.current;
                        if (
                            (a.reaction || (g(a), u.register(r, a, a)),
                            o.useDebugValue(a.reaction, l),
                            (0, d.useSyncExternalStore)(a.subscribe, a.getSnapshot, a.getSnapshot),
                            a.reaction.track(function () {
                                try {
                                    t = e();
                                } catch (e) {
                                    i = e;
                                }
                            }),
                            i)
                        )
                            throw i;
                        return t;
                    })(function () {
                        return a(e, s);
                    }, c);
                };
                return (
                    (x.displayName = e.displayName),
                    f && Object.defineProperty(x, 'name', { value: e.name, writable: !0, configurable: !0 }),
                    e.contextTypes && (x.contextTypes = e.contextTypes),
                    n && (x = (0, o.forwardRef)(x)),
                    (t = e),
                    (i = x = (0, o.memo)(x)),
                    Object.keys(t).forEach(function (e) {
                        b[e] || Object.defineProperty(i, e, Object.getOwnPropertyDescriptor(t, e));
                    }),
                    x
                );
            }
            var b = { $$typeof: !0, render: !0, compare: !0, type: !0, displayName: !0 };
            (!(function (e) {
                (e || (e = c), (0, n.jK)({ reactionScheduler: e }));
            })(a.unstable_batchedUpdates),
                u.finalizeAllImmediately);
        },
        86072: (e, s, t) => {
            'use strict';
            t.d(s, { A: () => n });
            let i = (e, s) => s.some((s) => (s instanceof RegExp ? s.test(e) : s === e)),
                r = new Set(['https:', 'http:', 'file:']);
            function n(e, s) {
                if (
                    ('string' !=
                        typeof (s = {
                            defaultProtocol: 'http',
                            normalizeProtocol: !0,
                            forceHttp: !1,
                            forceHttps: !1,
                            stripAuthentication: !0,
                            stripHash: !1,
                            stripTextFragment: !0,
                            stripWWW: !0,
                            removeQueryParameters: [/^utm_\w+/i],
                            removeTrailingSlash: !0,
                            removeSingleSlash: !0,
                            removeDirectoryIndex: !1,
                            removeExplicitPort: !1,
                            sortQueryParameters: !0,
                            ...s,
                        }).defaultProtocol ||
                        s.defaultProtocol.endsWith(':') ||
                        (s.defaultProtocol = `${s.defaultProtocol}:`),
                    (e = e.trim()),
                    /^data:/i.test(e))
                )
                    return ((e, { stripHash: s }) => {
                        let t = /^data:(?<type>[^,]*?),(?<data>[^#]*?)(?:#(?<hash>.*))?$/.exec(e);
                        if (!t) throw Error(`Invalid URL: ${e}`);
                        let { type: i, data: r, hash: n } = t.groups,
                            o = i.split(';');
                        n = s ? '' : n;
                        let a = !1;
                        'base64' === o[o.length - 1] && (o.pop(), (a = !0));
                        let c = o.shift()?.toLowerCase() ?? '',
                            l = [
                                ...o
                                    .map((e) => {
                                        let [s, t = ''] = e.split('=').map((e) => e.trim());
                                        return 'charset' === s && 'us-ascii' === (t = t.toLowerCase()) ? '' : `${s}${t ? `=${t}` : ''}`;
                                    })
                                    .filter(Boolean),
                            ];
                        return (
                            a && l.push('base64'),
                            (l.length > 0 || (c && 'text/plain' !== c)) && l.unshift(c),
                            `data:${l.join(';')},${a ? r.trim() : r}${n ? `#${n}` : ''}`
                        );
                    })(e, s);
                if (
                    ((e) => {
                        try {
                            let { protocol: s } = new URL(e);
                            return s.endsWith(':') && !s.includes('.') && !r.has(s);
                        } catch {
                            return !1;
                        }
                    })(e)
                )
                    return e;
                let t = e.startsWith('//');
                (!t && /^\.*\//.test(e)) || (e = e.replace(/^(?!(?:\w+:)?\/\/)|^\/\//, s.defaultProtocol));
                let n = new URL(e);
                if (s.forceHttp && s.forceHttps) throw Error('The `forceHttp` and `forceHttps` options cannot be used together');
                if (
                    (s.forceHttp && 'https:' === n.protocol && (n.protocol = 'http:'),
                    s.forceHttps && 'http:' === n.protocol && (n.protocol = 'https:'),
                    s.stripAuthentication && ((n.username = ''), (n.password = '')),
                    s.stripHash ? (n.hash = '') : s.stripTextFragment && (n.hash = n.hash.replace(/#?:~:text.*?$/i, '')),
                    n.pathname)
                ) {
                    let e = /\b[a-z][a-z\d+\-.]{1,50}:\/\//g,
                        s = 0,
                        t = '';
                    for (;;) {
                        let i = e.exec(n.pathname);
                        if (!i) break;
                        let r = i[0],
                            o = i.index;
                        ((t += n.pathname.slice(s, o).replace(/\/{2,}/g, '/')), (t += r), (s = o + r.length));
                    }
                    ((t += n.pathname.slice(s, n.pathname.length).replace(/\/{2,}/g, '/')), (n.pathname = t));
                }
                if (n.pathname)
                    try {
                        n.pathname = decodeURI(n.pathname).replace(/\\/g, '%5C');
                    } catch {}
                if (
                    (!0 === s.removeDirectoryIndex && (s.removeDirectoryIndex = [/^index\.[a-z]+$/]),
                    Array.isArray(s.removeDirectoryIndex) && s.removeDirectoryIndex.length > 0)
                ) {
                    let e = n.pathname.split('/');
                    i(e[e.length - 1], s.removeDirectoryIndex) && (n.pathname = (e = e.slice(0, -1)).slice(1).join('/') + '/');
                }
                if (
                    (n.hostname &&
                        ((n.hostname = n.hostname.replace(/\.$/, '')),
                        s.stripWWW && /^www\.(?!www\.)[a-z\-\d]{1,63}\.[a-z.\-\d]{2,63}$/.test(n.hostname) && (n.hostname = n.hostname.replace(/^www\./, ''))),
                    Array.isArray(s.removeQueryParameters))
                )
                    for (let e of [...n.searchParams.keys()]) i(e, s.removeQueryParameters) && n.searchParams.delete(e);
                if (
                    (Array.isArray(s.keepQueryParameters) || !0 !== s.removeQueryParameters || (n.search = ''),
                    Array.isArray(s.keepQueryParameters) && s.keepQueryParameters.length > 0)
                )
                    for (let e of [...n.searchParams.keys()]) i(e, s.keepQueryParameters) || n.searchParams.delete(e);
                if (s.sortQueryParameters) {
                    n.searchParams.sort();
                    try {
                        n.search = decodeURIComponent(n.search);
                    } catch {}
                }
                (s.removeTrailingSlash && (n.pathname = n.pathname.replace(/\/$/, '')), s.removeExplicitPort && n.port && (n.port = ''));
                let o = e;
                return (
                    (e = n.toString()),
                    s.removeSingleSlash || '/' !== n.pathname || o.endsWith('/') || '' !== n.hash || (e = e.replace(/\/$/, '')),
                    (s.removeTrailingSlash || '/' === n.pathname) && '' === n.hash && s.removeSingleSlash && (e = e.replace(/\/$/, '')),
                    t && !s.normalizeProtocol && (e = e.replace(/^http:\/\//, '//')),
                    s.stripProtocol && (e = e.replace(/^(?:https?:)?\/\//, '')),
                    e
                );
            }
        },
        89916: (e, s, t) => {
            'use strict';
            t.d(s, { GX: () => n.G, X1: () => i.X, m5: () => r.m });
            var i = t(46606),
                r = t(91136),
                n = t(19840);
            t(17017);
        },
        91136: (e, s, t) => {
            'use strict';
            t.d(s, { m: () => r });
            class i extends Error {
                name = 'BaseException';
                message;
                code;
                data;
                stack;
                constructor(e, s = {}) {
                    let { code: t = 'E_INTERNAL', data: r = {}, ...n } = s,
                        o = e || 'Internal error';
                    (super(o, n), (this.message = o), (this.code = t), (this.data = r), (this.stack = Error(o).stack), Object.setPrototypeOf(this, i.prototype));
                }
            }
            class r extends i {
                name = 'HttpException';
                constructor(e = 'Http Client error', { code: s = 'E_HTTP_CLIENT', ...t } = {}) {
                    (super(e, { code: s, ...t }), Object.setPrototypeOf(this, r.prototype));
                }
            }
        },
        95958: (e, s, t) => {
            'use strict';
            t.d(s, { J9: () => a, NU: () => n, R8: () => p, U_: () => r, VT: () => o, Vj: () => x, n4: () => l, uU: () => i, z9: () => c });
            var i = 'http.method',
                r = 'http.url',
                n = 'http.url.query',
                o = 'http.request.headers',
                a = 'http.response.headers',
                c = 'http.status_code',
                l = 'http.response.duration',
                p = 'exception.message',
                x = 'exception.code';
        },
        95982: (e) => {
            var s = /((([a-zA-Z]+(-[a-zA-Z0-9]+){0,2})|\*)(;q=[0-1](\.[0-9]+)?)?)*/g;
            function t(e) {
                return (e || '')
                    .match(s)
                    .map(function (e) {
                        if (e) {
                            var s = e.split(';'),
                                t = s[0].split('-'),
                                i = 3 === t.length;
                            return { code: t[0], script: i ? t[1] : null, region: i ? t[2] : t[1], quality: s[1] ? parseFloat(s[1].split('=')[1]) : 1 };
                        }
                    })
                    .filter(function (e) {
                        return e;
                    })
                    .sort(function (e, s) {
                        return s.quality - e.quality;
                    });
            }
            ((e.exports.parse = t),
                (e.exports.pick = function (e, s, i) {
                    if (((i = i || {}), !e || !e.length || !s)) return null;
                    'string' == typeof s && (s = t(s));
                    for (
                        var r = e.map(function (e) {
                                var s = e.split('-'),
                                    t = 3 === s.length;
                                return { code: s[0], script: t ? s[1] : null, region: t ? s[2] : s[1] };
                            }),
                            n = 0;
                        n < s.length;
                        n++
                    )
                        for (
                            var o = s[n],
                                a = o.code.toLowerCase(),
                                c = o.region ? o.region.toLowerCase() : o.region,
                                l = o.script ? o.script.toLowerCase() : o.script,
                                p = 0;
                            p < r.length;
                            p++
                        ) {
                            var x = r[p].code.toLowerCase(),
                                _ = r[p].script ? r[p].script.toLowerCase() : r[p].script,
                                u = r[p].region ? r[p].region.toLowerCase() : r[p].region;
                            if (a === x && (i.loose || !l || l === _) && (i.loose || !c || c === u)) return e[p];
                        }
                    return null;
                }));
        },
        98331: (e, s, t) => {
            'use strict';
            function i({ component: e, status: s, method: t, path: i, host: r }) {
                let n = r ? `${r} ` : '';
                return `[${e}] Request ${s} ${t} ${n}${i}`;
            }
            t.d(s, { n: () => i });
        },
    },
]);

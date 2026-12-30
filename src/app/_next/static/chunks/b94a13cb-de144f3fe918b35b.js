'use strict';
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4454],
    {
        1280: (t, e, n) => {
            let i;
            function r(t) {
                return (r =
                    'function' == typeof Symbol && 'symbol' == typeof Symbol.iterator
                        ? function (t) {
                              return typeof t;
                          }
                        : function (t) {
                              return t && 'function' == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? 'symbol' : typeof t;
                          })(t);
            }
            function s(t, e, n) {
                var i;
                return (
                    ((i = (function (t, e) {
                        if ('object' != r(t) || !t) return t;
                        var n = t[Symbol.toPrimitive];
                        if (void 0 !== n) {
                            var i = n.call(t, e || 'default');
                            if ('object' != r(i)) return i;
                            throw TypeError('@@toPrimitive must return a primitive value.');
                        }
                        return ('string' === e ? String : Number)(t);
                    })(e, 'string')),
                    (e = 'symbol' == r(i) ? i : i + '') in t)
                        ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 })
                        : (t[e] = n),
                    t
                );
            }
            n.d(e, { T: () => td, j: () => X });
            var a = class {
                    requestAnimationFrame(t) {
                        return requestAnimationFrame(t);
                    }
                    cancelAnimationFrame(t) {
                        cancelAnimationFrame(t);
                    }
                },
                o = class {
                    constructor() {
                        (s(this, '_lastHandleId', 0), s(this, '_lastImmediate', null));
                    }
                    requestAnimationFrame(t) {
                        return (
                            this._lastHandleId >= 0x20000000000000 - 1 && (this._lastHandleId = 0),
                            (this._lastHandleId += 1),
                            (this._lastImmediate = setImmediate(() => {
                                t(performance.now());
                            })),
                            this._lastHandleId
                        );
                    }
                    cancelAnimationFrame(t) {
                        this._lastImmediate && clearImmediate(this._lastImmediate);
                    }
                },
                _ = class {
                    constructor() {
                        (s(this, '_strategy', void 0), (this._strategy = 'function' == typeof requestAnimationFrame ? new a() : new o()));
                    }
                    requestAnimationFrame(t) {
                        return this._strategy.requestAnimationFrame(t);
                    }
                    cancelAnimationFrame(t) {
                        this._strategy.cancelAnimationFrame(t);
                    }
                };
            let d = 'u' > typeof window && void 0 !== window.document,
                l = new Uint8Array([80, 75, 3, 4]),
                h = ['v', 'ip', 'op', 'layers', 'fr', 'w', 'h'],
                c = Array(128).fill(void 0);
            c.push(void 0, null, !0, !1);
            let u = c.length;
            function p(t) {
                u === c.length && c.push(c.length + 1);
                let e = u;
                return ((u = c[e]), (c[e] = t), e);
            }
            function g(t, e) {
                try {
                    return t.apply(this, e);
                } catch (t) {
                    i.__wbindgen_export_0(p(t));
                }
            }
            let m = 0,
                w = null;
            function f() {
                return ((null === w || 0 === w.byteLength) && (w = new Uint8Array(i.memory.buffer)), w);
            }
            let b =
                    'u' > typeof TextEncoder
                        ? new TextEncoder('utf-8')
                        : {
                              encode: () => {
                                  throw Error('TextEncoder not available');
                              },
                          },
                v =
                    'function' == typeof b.encodeInto
                        ? function (t, e) {
                              return b.encodeInto(t, e);
                          }
                        : function (t, e) {
                              let n = b.encode(t);
                              return (e.set(n), { read: t.length, written: n.length });
                          };
            function y(t, e, n) {
                if (void 0 === n) {
                    let n = b.encode(t),
                        i = e(n.length, 1) >>> 0;
                    return (
                        f()
                            .subarray(i, i + n.length)
                            .set(n),
                        (m = n.length),
                        i
                    );
                }
                let i = t.length,
                    r = e(i, 1) >>> 0,
                    s = f(),
                    a = 0;
                for (; a < i; a++) {
                    let e = t.charCodeAt(a);
                    if (e > 127) break;
                    s[r + a] = e;
                }
                if (a !== i) {
                    (0 !== a && (t = t.slice(a)), (r = n(r, i, (i = a + 3 * t.length), 1) >>> 0));
                    let e = v(t, f().subarray(r + a, r + i));
                    ((a += e.written), (r = n(r, i, a, 1) >>> 0));
                }
                return ((m = a), r);
            }
            let L = null;
            function C() {
                return (
                    (null === L || !0 === L.buffer.detached || (void 0 === L.buffer.detached && L.buffer !== i.memory.buffer)) && (L = new DataView(i.memory.buffer)), L
                );
            }
            let I =
                'u' > typeof TextDecoder
                    ? new TextDecoder('utf-8', { ignoreBOM: !0, fatal: !0 })
                    : {
                          decode: () => {
                              throw Error('TextDecoder not available');
                          },
                      };
            function M(t, e) {
                return ((t >>>= 0), I.decode(f().subarray(t, t + e)));
            }
            function S(t) {
                let e = c[t];
                return (t < 132 || ((c[t] = u), (u = t)), e);
            }
            'u' > typeof TextDecoder && I.decode();
            function E(t, e) {
                let n = e(+t.length, 1) >>> 0;
                return (f().set(t, n / 1), (m = t.length), n);
            }
            let x = null;
            function k(t, e) {
                let n = e(4 * t.length, 4) >>> 0;
                return (((null === x || 0 === x.byteLength) && (x = new Float32Array(i.memory.buffer)), x).set(t, n / 4), (m = t.length), n);
            }
            let P = Object.freeze({ Forward: 0, 0: 'Forward', Reverse: 1, 1: 'Reverse', Bounce: 2, 2: 'Bounce', ReverseBounce: 3, 3: 'ReverseBounce' }),
                O = Object.freeze({ Idle: 0, 0: 'Idle', Playing: 1, 1: 'Playing', Paused: 2, 2: 'Paused', Stopped: 3, 3: 'Stopped', Tweening: 4, 4: 'Tweening' }),
                A =
                    typeof FinalizationRegistry > 'u'
                        ? { register: () => {}, unregister: () => {} }
                        : new FinalizationRegistry((t) => i.__wbg_dotlottieplayerwasm_free(t >>> 0, 1));
            var F = class {
                __destroy_into_raw() {
                    let t = this.__wbg_ptr;
                    return ((this.__wbg_ptr = 0), A.unregister(this), t);
                }
                free() {
                    let t = this.__destroy_into_raw();
                    i.__wbg_dotlottieplayerwasm_free(t, 0);
                }
                clear_slot(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_clear_slot(this.__wbg_ptr, e, n);
                }
                layout_fit() {
                    let t, e;
                    try {
                        let s = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_layout_fit(s, this.__wbg_ptr);
                        var n = C().getInt32(s + 0, !0),
                            r = C().getInt32(s + 4, !0);
                        return ((t = n), (e = r), M(n, r));
                    } finally {
                        (i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t, e, 1));
                    }
                }
                loop_count() {
                    return i.dotlottieplayerwasm_loop_count(this.__wbg_ptr) >>> 0;
                }
                poll_event() {
                    return S(i.dotlottieplayerwasm_poll_event(this.__wbg_ptr));
                }
                reset_slot(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_reset_slot(this.__wbg_ptr, e, n);
                }
                set_layout(t, e, n) {
                    let r = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        s = m;
                    return 0 !== i.dotlottieplayerwasm_set_layout(this.__wbg_ptr, r, s, e, n);
                }
                set_marker(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    i.dotlottieplayerwasm_set_marker(this.__wbg_ptr, e, n);
                }
                clear_slots() {
                    return 0 !== i.dotlottieplayerwasm_clear_slots(this.__wbg_ptr);
                }
                is_complete() {
                    return 0 !== i.dotlottieplayerwasm_is_complete(this.__wbg_ptr);
                }
                reset_slots() {
                    return 0 !== i.dotlottieplayerwasm_reset_slots(this.__wbg_ptr);
                }
                reset_theme() {
                    return 0 !== i.dotlottieplayerwasm_reset_theme(this.__wbg_ptr);
                }
                segment_end() {
                    return i.dotlottieplayerwasm_segment_end(this.__wbg_ptr);
                }
                set_quality(t) {
                    return 0 !== i.dotlottieplayerwasm_set_quality(this.__wbg_ptr, t);
                }
                set_segment(t, e) {
                    return 0 !== i.dotlottieplayerwasm_set_segment(this.__wbg_ptr, t, e);
                }
                sm_set_seed(t) {
                    return 0 !== i.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr, t);
                }
                static unload_font(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_unload_font(e, n);
                }
                animation_id() {
                    try {
                        let n,
                            r = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_animation_id(r, this.__wbg_ptr);
                        var t = C().getInt32(r + 0, !0),
                            e = C().getInt32(r + 4, !0);
                        return (0 !== t && ((n = M(t, e).slice()), i.__wbindgen_export_3(t, +e, 1)), n);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                audio_volume() {
                    return i.dotlottieplayerwasm_audio_volume(this.__wbg_ptr);
                }
                background_a() {
                    return i.dotlottieplayerwasm_background_a(this.__wbg_ptr);
                }
                background_b() {
                    return i.dotlottieplayerwasm_background_b(this.__wbg_ptr);
                }
                background_g() {
                    return i.dotlottieplayerwasm_background_g(this.__wbg_ptr);
                }
                background_r() {
                    return i.dotlottieplayerwasm_background_r(this.__wbg_ptr);
                }
                clear_marker() {
                    i.dotlottieplayerwasm_clear_marker(this.__wbg_ptr);
                }
                emit_on_loop() {
                    i.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr);
                }
                get_slot_ids() {
                    return S(i.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr));
                }
                get_slot_str(t) {
                    try {
                        let r,
                            s = i.__wbindgen_add_to_stack_pointer(-16),
                            a = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            o = m;
                        i.dotlottieplayerwasm_get_slot_str(s, this.__wbg_ptr, a, o);
                        var e = C().getInt32(s + 0, !0),
                            n = C().getInt32(s + 4, !0);
                        return (0 !== e && ((r = M(e, n).slice()), i.__wbindgen_export_3(e, +n, 1)), r);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                marker_names() {
                    return S(i.dotlottieplayerwasm_marker_names(this.__wbg_ptr));
                }
                set_autoplay(t) {
                    i.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr, t);
                }
                set_slot_str(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m,
                        s = y(e, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr, n, r, s, a);
                }
                set_viewport(t, e, n, r) {
                    return 0 !== i.dotlottieplayerwasm_set_viewport(this.__wbg_ptr, t, e, n, r);
                }
                total_frames() {
                    return i.dotlottieplayerwasm_total_frames(this.__wbg_ptr);
                }
                clear_segment() {
                    return 0 !== i.dotlottieplayerwasm_clear_segment(this.__wbg_ptr);
                }
                current_frame() {
                    return i.dotlottieplayerwasm_current_frame(this.__wbg_ptr);
                }
                get_slot_type(t) {
                    try {
                        let r,
                            s = i.__wbindgen_add_to_stack_pointer(-16),
                            a = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            o = m;
                        i.dotlottieplayerwasm_get_slot_type(s, this.__wbg_ptr, a, o);
                        var e = C().getInt32(s + 0, !0),
                            n = C().getInt32(s + 4, !0);
                        return (0 !== e && ((r = M(e, n).slice()), i.__wbindgen_export_3(e, +n, 1)), r);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                get_slots_str() {
                    let t, e;
                    try {
                        let s = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_get_slots_str(s, this.__wbg_ptr);
                        var n = C().getInt32(s + 0, !0),
                            r = C().getInt32(s + 4, !0);
                        return ((t = n), (e = r), M(n, r));
                    } finally {
                        (i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t, e, 1));
                    }
                }
                get_transform() {
                    return S(i.dotlottieplayerwasm_get_transform(this.__wbg_ptr));
                }
                segment_start() {
                    return i.dotlottieplayerwasm_segment_start(this.__wbg_ptr);
                }
                set_slots_str(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr, e, n);
                }
                set_text_slot(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m,
                        s = y(e, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr, n, r, s, a);
                }
                set_transform(t) {
                    let e = k(t, i.__wbindgen_export_1),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_set_transform(this.__wbg_ptr, e, n);
                }
                sm_get_inputs() {
                    return S(i.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr));
                }
                sm_poll_event() {
                    return S(i.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr));
                }
                sm_post_click(t, e) {
                    i.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr, t, e);
                }
                animation_size() {
                    return S(i.dotlottieplayerwasm_animation_size(this.__wbg_ptr));
                }
                current_marker() {
                    try {
                        let n,
                            r = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_current_marker(r, this.__wbg_ptr);
                        var t = C().getInt32(r + 0, !0),
                            e = C().getInt32(r + 4, !0);
                        return (0 !== t && ((n = M(t, e).slice()), i.__wbindgen_export_3(t, +e, 1)), n);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                layout_align_x() {
                    return i.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr);
                }
                layout_align_y() {
                    return i.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr);
                }
                load_animation(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_load_animation(this.__wbg_ptr, e, n);
                }
                loop_animation() {
                    return 0 !== i.dotlottieplayerwasm_loop_animation(this.__wbg_ptr);
                }
                set_background(t, e, n, r) {
                    return 0 !== i.dotlottieplayerwasm_set_background(this.__wbg_ptr, t, e, n, r);
                }
                set_color_slot(t, e, n, r) {
                    let s = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr, s, a, e, n, r);
                }
                set_image_slot(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m,
                        s = y(e, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr, n, r, s, a);
                }
                set_loop_count(t) {
                    i.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr, t);
                }
                set_theme_data(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr, e, n);
                }
                sm_reset_input(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    i.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr, e, n);
                }
                manifest_string() {
                    let t, e;
                    try {
                        let s = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_manifest_string(s, this.__wbg_ptr);
                        var n = C().getInt32(s + 0, !0),
                            r = C().getInt32(s + 4, !0);
                        return ((t = n), (e = r), M(n, r));
                    } finally {
                        (i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t, e, 1));
                    }
                }
                set_scalar_slot(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m;
                    return 0 !== i.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr, n, r, e);
                }
                set_vector_slot(t, e, n) {
                    let r = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        s = m;
                    return 0 !== i.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr, r, s, e, n);
                }
                setup_sw_target(t, e) {
                    return 0 !== i.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr, t, e);
                }
                get_pixel_buffer() {
                    return S(i.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr));
                }
                set_audio_volume(t) {
                    i.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr, t);
                }
                sm_current_state() {
                    let t, e;
                    try {
                        let s = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_sm_current_state(s, this.__wbg_ptr);
                        var n = C().getInt32(s + 0, !0),
                            r = C().getInt32(s + 4, !0);
                        return ((t = n), (e = r), M(n, r));
                    } finally {
                        (i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t, e, 1));
                    }
                }
                state_machine_id() {
                    try {
                        let n,
                            r = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_state_machine_id(r, this.__wbg_ptr);
                        var t = C().getInt32(r + 0, !0),
                            e = C().getInt32(r + 4, !0);
                        return (0 !== t && ((n = M(t, e).slice()), i.__wbindgen_export_3(t, +e, 1)), n);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                get_state_machine(t) {
                    try {
                        let r,
                            s = i.__wbindgen_add_to_stack_pointer(-16),
                            a = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            o = m;
                        i.dotlottieplayerwasm_get_state_machine(s, this.__wbg_ptr, a, o);
                        var e = C().getInt32(s + 0, !0),
                            n = C().getInt32(s + 4, !0);
                        return (0 !== e && ((r = M(e, n).slice()), i.__wbindgen_export_3(e, +n, 1)), r);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                set_position_slot(t, e, n) {
                    let r = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        s = m;
                    return 0 !== i.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr, r, s, e, n);
                }
                current_loop_count() {
                    return i.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr) >>> 0;
                }
                set_asset_resolver(t) {
                    i.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr, null == t ? 0 : p(t));
                }
                sm_framework_setup() {
                    return S(i.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr));
                }
                sm_post_pointer_up(t, e) {
                    i.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr, t, e);
                }
                state_machine_load(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr, e, n);
                }
                load_dotlottie_data(t) {
                    let e = E(t, i.__wbindgen_export_1),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr, e, n);
                }
                sm_get_string_input(t) {
                    try {
                        let r,
                            s = i.__wbindgen_add_to_stack_pointer(-16),
                            a = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            o = m;
                        i.dotlottieplayerwasm_sm_get_string_input(s, this.__wbg_ptr, a, o);
                        var e = C().getInt32(s + 0, !0),
                            n = C().getInt32(s + 4, !0);
                        return (0 !== e && ((r = M(e, n).slice()), i.__wbindgen_export_3(e, +n, 1)), r);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                sm_set_string_input(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m,
                        s = y(e, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr, n, r, s, a);
                }
                set_bezier_path_slot(t, e, n, r, s) {
                    let a = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        o = m,
                        _ = k(e, i.__wbindgen_export_1),
                        d = m;
                    var l = null == r ? 0 : k(r, i.__wbindgen_export_1),
                        h = m,
                        c = null == s ? 0 : k(s, i.__wbindgen_export_1),
                        u = m;
                    return 0 !== i.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr, a, o, _, d, n, l, h, c, u);
                }
                sm_get_boolean_input(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m,
                        r = i.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr, e, n);
                    return 0xffffff === r ? void 0 : 0 !== r;
                }
                sm_get_numeric_input(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m,
                        r = i.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr, e, n);
                    return 0x100000001 === r ? void 0 : r;
                }
                sm_post_pointer_down(t, e) {
                    i.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr, t, e);
                }
                sm_post_pointer_exit(t, e) {
                    i.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr, t, e);
                }
                sm_post_pointer_move(t, e) {
                    i.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr, t, e);
                }
                sm_set_boolean_input(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m;
                    return 0 !== i.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr, n, r, e);
                }
                sm_set_numeric_input(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m;
                    return 0 !== i.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr, n, r, e);
                }
                state_machine_unload() {
                    i.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr);
                }
                sm_post_pointer_enter(t, e) {
                    i.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr, t, e);
                }
                load_animation_from_id(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr, e, n);
                }
                sm_poll_internal_event() {
                    return S(i.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr));
                }
                use_frame_interpolation() {
                    return 0 !== i.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr);
                }
                reset_current_loop_count() {
                    i.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr);
                }
                sm_override_current_state(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m;
                    return 0 !== i.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr, n, r, e);
                }
                state_machine_load_from_id(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr, e, n);
                }
                set_use_frame_interpolation(t) {
                    i.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr, t);
                }
                constructor() {
                    let t = i.dotlottieplayerwasm_new();
                    return ((this.__wbg_ptr = t >>> 0), A.register(this, this.__wbg_ptr, this), this);
                }
                mode() {
                    return i.dotlottieplayerwasm_mode(this.__wbg_ptr);
                }
                play() {
                    return 0 !== i.dotlottieplayerwasm_play(this.__wbg_ptr);
                }
                stop() {
                    return 0 !== i.dotlottieplayerwasm_stop(this.__wbg_ptr);
                }
                tick(t) {
                    return 0 !== i.dotlottieplayerwasm_tick(this.__wbg_ptr, t);
                }
                pause() {
                    return 0 !== i.dotlottieplayerwasm_pause(this.__wbg_ptr);
                }
                speed() {
                    return i.dotlottieplayerwasm_speed(this.__wbg_ptr);
                }
                width() {
                    return i.dotlottieplayerwasm_width(this.__wbg_ptr) >>> 0;
                }
                height() {
                    return i.dotlottieplayerwasm_height(this.__wbg_ptr) >>> 0;
                }
                render() {
                    return 0 !== i.dotlottieplayerwasm_render(this.__wbg_ptr);
                }
                status() {
                    return i.dotlottieplayerwasm_status(this.__wbg_ptr);
                }
                markers() {
                    return S(i.dotlottieplayerwasm_markers(this.__wbg_ptr));
                }
                sm_fire(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_sm_fire(this.__wbg_ptr, e, n);
                }
                sm_stop() {
                    return 0 !== i.dotlottieplayerwasm_sm_stop(this.__wbg_ptr);
                }
                sm_tick(t) {
                    return 0 !== i.dotlottieplayerwasm_sm_tick(this.__wbg_ptr, t);
                }
                autoplay() {
                    return 0 !== i.dotlottieplayerwasm_autoplay(this.__wbg_ptr);
                }
                duration() {
                    return i.dotlottieplayerwasm_duration(this.__wbg_ptr);
                }
                set_loop(t) {
                    i.dotlottieplayerwasm_set_loop(this.__wbg_ptr, t);
                }
                set_mode(t) {
                    i.dotlottieplayerwasm_set_mode(this.__wbg_ptr, t);
                }
                sm_start(t, e) {
                    let n = (function (t, e) {
                            let n = e(4 * t.length, 4) >>> 0,
                                i = C();
                            for (let e = 0; e < t.length; e++) i.setUint32(n + 4 * e, p(t[e]), !0);
                            return ((m = t.length), n);
                        })(e, i.__wbindgen_export_1),
                        r = m;
                    return 0 !== i.dotlottieplayerwasm_sm_start(this.__wbg_ptr, t, n, r);
                }
                theme_id() {
                    try {
                        let n,
                            r = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_theme_id(r, this.__wbg_ptr);
                        var t = C().getInt32(r + 0, !0),
                            e = C().getInt32(r + 4, !0);
                        return (0 !== t && ((n = M(t, e).slice()), i.__wbindgen_export_3(t, +e, 1)), n);
                    } finally {
                        i.__wbindgen_add_to_stack_pointer(16);
                    }
                }
                load_font(t, e) {
                    let n = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        r = m,
                        s = E(e, i.__wbindgen_export_1),
                        a = m;
                    return 0 !== i.dotlottieplayerwasm_load_font(this.__wbg_ptr, n, r, s, a);
                }
                set_frame(t) {
                    return 0 !== i.dotlottieplayerwasm_set_frame(this.__wbg_ptr, t);
                }
                set_speed(t) {
                    i.dotlottieplayerwasm_set_speed(this.__wbg_ptr, t);
                }
                set_theme(t) {
                    let e = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2),
                        n = m;
                    return 0 !== i.dotlottieplayerwasm_set_theme(this.__wbg_ptr, e, n);
                }
                sm_status() {
                    let t, e;
                    try {
                        let s = i.__wbindgen_add_to_stack_pointer(-16);
                        i.dotlottieplayerwasm_sm_status(s, this.__wbg_ptr);
                        var n = C().getInt32(s + 0, !0),
                            r = C().getInt32(s + 4, !0);
                        return ((t = n), (e = r), M(n, r));
                    } finally {
                        (i.__wbindgen_add_to_stack_pointer(16), i.__wbindgen_export_3(t, e, 1));
                    }
                }
            };
            async function R(t, e) {
                if ('function' == typeof Response && t instanceof Response) {
                    if ('function' == typeof WebAssembly.instantiateStreaming)
                        try {
                            return await WebAssembly.instantiateStreaming(t, e);
                        } catch (e) {
                            if ('application/wasm' != t.headers.get('Content-Type'))
                                console.warn(
                                    '`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n',
                                    e,
                                );
                            else throw e;
                        }
                    let n = await t.arrayBuffer();
                    return await WebAssembly.instantiate(n, e);
                }
                {
                    let n = await WebAssembly.instantiate(t, e);
                    return n instanceof WebAssembly.Instance ? { instance: n, module: t } : n;
                }
            }
            async function T(t) {
                let e;
                if (void 0 !== i) return i;
                if (
                    (void 0 !== t &&
                        (Object.getPrototypeOf(t) === Object.prototype
                            ? ({ module_or_path: t } = t)
                            : console.warn('using deprecated parameters for the initialization function; pass a single object instead')),
                    void 0 === t)
                )
                    throw Error('WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().');
                let n =
                    (((e = {}).wbg = {}),
                    (e.wbg.__wbg_buffer_609cc3eee51ed158 = function (t) {
                        return p(c[t].buffer);
                    }),
                    (e.wbg.__wbg_call_7cccdd69e0791ae2 = function () {
                        return g(function (t, e, n) {
                            return p(c[t].call(c[e], c[n]));
                        }, arguments);
                    }),
                    (e.wbg.__wbg_createObjectURL_6e98d2f9c7bd9764 = function () {
                        return g(function (t, e) {
                            let n = y(URL.createObjectURL(c[e]), i.__wbindgen_export_1, i.__wbindgen_export_2),
                                r = m;
                            (C().setInt32(t + 4, r, !0), C().setInt32(t + 0, n, !0));
                        }, arguments);
                    }),
                    (e.wbg.__wbg_error_7534b8e9a36f1ab4 = function (t, e) {
                        let n, r;
                        try {
                            ((n = t), (r = e), console.error(M(t, e)));
                        } finally {
                            i.__wbindgen_export_3(n, r, 1);
                        }
                    }),
                    (e.wbg.__wbg_length_a446193dc22c12f8 = function (t) {
                        return c[t].length;
                    }),
                    (e.wbg.__wbg_new_405e22f390576ce2 = function () {
                        return p({});
                    }),
                    (e.wbg.__wbg_new_78feb108b6472713 = function () {
                        return p([]);
                    }),
                    (e.wbg.__wbg_new_8a6f238a6ece86ea = function () {
                        return p(Error());
                    }),
                    (e.wbg.__wbg_new_a12002a7f91c75be = function (t) {
                        return p(new Uint8Array(c[t]));
                    }),
                    (e.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a = function (t, e, n) {
                        return p(new Uint8Array(c[t], e >>> 0, n >>> 0));
                    }),
                    (e.wbg.__wbg_newwithlength_5a5efe313cfd59f1 = function (t) {
                        return p(new Float32Array(t >>> 0));
                    }),
                    (e.wbg.__wbg_newwithsrc_20307ca7e8762a81 = function () {
                        return g(function (t, e) {
                            return p(new Audio(M(t, e)));
                        }, arguments);
                    }),
                    (e.wbg.__wbg_newwithu8arraysequenceandoptions_068570c487f69127 = function () {
                        return g(function (t, e) {
                            return p(new Blob(c[t], c[e]));
                        }, arguments);
                    }),
                    (e.wbg.__wbg_pause_b74c96d69f769518 = function () {
                        return g(function (t) {
                            c[t].pause();
                        }, arguments);
                    }),
                    (e.wbg.__wbg_play_f6ec5fc4e84b0d26 = function () {
                        return g(function (t) {
                            return p(c[t].play());
                        }, arguments);
                    }),
                    (e.wbg.__wbg_push_737cfc8c1432c2c6 = function (t, e) {
                        return c[t].push(c[e]);
                    }),
                    (e.wbg.__wbg_revokeObjectURL_27267efebeb457c7 = function () {
                        return g(function (t, e) {
                            URL.revokeObjectURL(M(t, e));
                        }, arguments);
                    }),
                    (e.wbg.__wbg_set_65595bdd868b3009 = function (t, e, n) {
                        c[t].set(c[e], n >>> 0);
                    }),
                    (e.wbg.__wbg_set_bb8cecf6a62b9f46 = function () {
                        return g(function (t, e, n) {
                            return Reflect.set(c[t], c[e], c[n]);
                        }, arguments);
                    }),
                    (e.wbg.__wbg_setcurrentTime_64727eddd3966512 = function (t, e) {
                        c[t].currentTime = e;
                    }),
                    (e.wbg.__wbg_setindex_4e73afdcd9bb95cd = function (t, e, n) {
                        c[t][e >>> 0] = n;
                    }),
                    (e.wbg.__wbg_setmuted_e93fc48340c43e67 = function (t, e) {
                        c[t].muted = 0 !== e;
                    }),
                    (e.wbg.__wbg_setplaybackRate_f5c3b8896f82425e = function (t, e) {
                        c[t].playbackRate = e;
                    }),
                    (e.wbg.__wbg_settype_39ed370d3edd403c = function (t, e, n) {
                        c[t].type = M(e, n);
                    }),
                    (e.wbg.__wbg_setvolume_3895e06a030ca4f7 = function (t, e) {
                        c[t].volume = e;
                    }),
                    (e.wbg.__wbg_stack_0ed75d68575b0f3c = function (t, e) {
                        let n = y(c[e].stack, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            r = m;
                        (C().setInt32(t + 4, r, !0), C().setInt32(t + 0, n, !0));
                    }),
                    (e.wbg.__wbindgen_is_null = function (t) {
                        return null === c[t];
                    }),
                    (e.wbg.__wbindgen_is_undefined = function (t) {
                        return void 0 === c[t];
                    }),
                    (e.wbg.__wbindgen_memory = function () {
                        return p(i.memory);
                    }),
                    (e.wbg.__wbindgen_number_new = function (t) {
                        return p(t);
                    }),
                    (e.wbg.__wbindgen_object_drop_ref = function (t) {
                        S(t);
                    }),
                    (e.wbg.__wbindgen_string_get = function (t, e) {
                        let n = c[e],
                            r = 'string' == typeof n ? n : void 0;
                        var s = null == r ? 0 : y(r, i.__wbindgen_export_1, i.__wbindgen_export_2),
                            a = m;
                        (C().setInt32(t + 4, a, !0), C().setInt32(t + 0, s, !0));
                    }),
                    (e.wbg.__wbindgen_string_new = function (t, e) {
                        return p(M(t, e));
                    }),
                    (e.wbg.__wbindgen_throw = function (t, e) {
                        throw Error(M(t, e));
                    }),
                    e);
                ('string' == typeof t || ('function' == typeof Request && t instanceof Request) || ('function' == typeof URL && t instanceof URL)) && (t = fetch(t));
                let { instance: r, module: s } = await R(await t, n);
                return ((i = r.exports), (T.__wbindgen_wasm_module = s), (L = null), (x = null), (w = null), i);
            }
            var D = class {
                    constructor() {
                        s(this, '_eventListeners', new Map());
                    }
                    addEventListener(t, e) {
                        let n = this._eventListeners.get(t);
                        (n || ((n = new Set()), this._eventListeners.set(t, n)), n.add(e));
                    }
                    removeEventListener(t, e) {
                        let n = this._eventListeners.get(t);
                        n && (e ? (n.delete(e), 0 === n.size && this._eventListeners.delete(t)) : this._eventListeners.delete(t));
                    }
                    dispatch(t) {
                        this._eventListeners.get(t.type)?.forEach((e) => e(t));
                    }
                    removeAllEventListeners() {
                        this._eventListeners.clear();
                    }
                },
                z = class t {
                    static _initializeObserver() {
                        t._observer ||
                            (t._observer = new IntersectionObserver(
                                (e) => {
                                    e.forEach((e) => {
                                        let n = t._observedCanvases.get(e.target);
                                        n && (e.isIntersecting ? n.unfreeze() : n.freeze());
                                    });
                                },
                                { threshold: 0 },
                            ));
                    }
                    static observe(e, n) {
                        (t._initializeObserver(), t._observedCanvases.has(e) || (t._observedCanvases.set(e, n), t._observer?.observe(e)));
                    }
                    static unobserve(e) {
                        (t._observer?.unobserve(e), t._observedCanvases.delete(e), 0 === t._observedCanvases.size && (t._observer?.disconnect(), (t._observer = null)));
                    }
                };
            (s(z, '_observer', null), s(z, '_observedCanvases', new Map()));
            var $ = class t {
                static _initializeObserver() {
                    t._observer ||
                        (t._observer = new ResizeObserver((e) => {
                            e.forEach((e) => {
                                let n = t._observedCanvases.get(e.target);
                                if (!n) return;
                                let [i, r] = n;
                                clearTimeout(r);
                                let s = setTimeout(() => {
                                    i.resize();
                                }, 100);
                                t._observedCanvases.set(e.target, [i, s]);
                            });
                        }));
                }
                static observe(e, n) {
                    (t._initializeObserver(), t._observedCanvases.has(e) || (t._observedCanvases.set(e, [n, 0]), t._observer?.observe(e)));
                }
                static unobserve(e) {
                    let n = t._observedCanvases.get(e);
                    if (n) {
                        let t = n[1];
                        t && clearTimeout(t);
                    }
                    (t._observer?.unobserve(e),
                        t._observedCanvases.delete(e),
                        !t._observedCanvases.size && t._observer && (t._observer.disconnect(), (t._observer = null)));
                }
            };
            function U(t) {
                if (t.byteLength < 4) return !1;
                let e = new Uint8Array(t.slice(0, l.byteLength));
                for (let t = 0; t < l.length; t += 1) if (l[t] !== e[t]) return !1;
                return !0;
            }
            function B(t) {
                return 'string' == typeof t ? /^\s*\{/u.test(t) && /\}\s*$/u.test(t) : h.every((e) => Object.hasOwn(t, e));
            }
            function N() {
                return 1 + ((d ? window.devicePixelRatio : 1) - 1) * 0.75;
            }
            function W(t) {
                if ('function' == typeof t.checkVisibility && !t.checkVisibility()) return !1;
                let e = t.getBoundingClientRect(),
                    n = window.innerHeight || document.documentElement.clientHeight,
                    i = window.innerWidth || document.documentElement.clientWidth;
                return !(e.bottom < 0 || e.top > n || e.right < 0 || e.left > i);
            }
            function H(t) {
                let e = t.target;
                if (e instanceof HTMLCanvasElement) {
                    let n = e.getBoundingClientRect();
                    if (0 === n.width || 0 === n.height || 0 === e.width || 0 === e.height) return null;
                    let i = e.width / n.width,
                        r = e.height / n.height,
                        s = (t.clientX - n.left) * i,
                        a = (t.clientY - n.top) * r;
                    return !Number.isFinite(s) || !Number.isFinite(a) || Number.isNaN(s) || Number.isNaN(a) ? null : { x: s, y: a };
                }
                return null;
            }
            async function q(t) {
                var e;
                if (!/^https?:\/\//i.test(t)) return t;
                let n = await fetch(t);
                if (!n.ok) throw Error(`Failed to fetch image slot source from URL: ${t}. ${n.status}: ${n.statusText}`);
                return (
                    (e = await n.blob()),
                    new Promise((t, n) => {
                        let i = new FileReader();
                        ((i.onerror = () => n(i.error ?? Error('Failed to read image slot source'))), (i.onload = () => t(i.result)), i.readAsDataURL(e));
                    })
                );
            }
            function V(t) {
                let e = t.replace('OpenUrl: ', ''),
                    n = e.indexOf(' | Target: '),
                    i,
                    r;
                (-1 === n ? ((i = e), (r = '_blank')) : ((i = e.substring(0, n)), (r = e.substring(n + 11))), window.open(i, r));
            }
            (s($, '_observer', null), s($, '_observedCanvases', new Map()));
            let G = null;
            function j() {
                return (
                    G ??
                        (G = (function (t, e, n) {
                            let i = null,
                                r = e,
                                s = n;
                            async function a(e) {
                                await t({ module_or_path: e });
                            }
                            async function o(e) {
                                let n = await fetch(e);
                                if (!n.ok) throw Error(`fetch ${e} responded with ${n.status} ${n.statusText}`);
                                await t({ module_or_path: await n.arrayBuffer() });
                            }
                            async function _(t, e) {
                                try {
                                    return (await t(e), null);
                                } catch (t) {
                                    return t;
                                }
                            }
                            return {
                                load() {
                                    if (!i) {
                                        let t = r,
                                            e = null;
                                        i = e = (async () => {
                                            let n = await _(a, t);
                                            if (!n) return;
                                            console.warn(`Primary WASM load failed from ${t}: ${n.message}`);
                                            let r = null;
                                            if (null !== s) {
                                                if ((console.warn(`Attempting to load WASM from backup URL: ${s}`), !(r = await _(a, s)))) return;
                                                console.warn(`Backup WASM load failed from ${s}: ${r.message}`);
                                            }
                                            console.warn('Retrying WASM load with buffered instantiation');
                                            let d = await _(o, t);
                                            if (d && (console.warn(`Buffered WASM load from ${t} failed: ${d.message}`), !(null !== s && !(d = await _(o, s)))))
                                                throw (
                                                    console.error(`Primary WASM URL failed: ${n.message}`),
                                                    r && console.error(`Backup WASM URL failed: ${r.message}`),
                                                    console.error(`Buffered fallback failed: ${d.message}`),
                                                    i === e && (i = null),
                                                    Error('WASM loading failed from all sources.')
                                                );
                                        })();
                                    }
                                    return i;
                                },
                                setWasmUrl(t) {
                                    if ('string' != typeof t || '' === t.trim()) throw TypeError('setWasmUrl() expects a non-empty URL string');
                                    ((s = null), t !== r && ((r = t), (i = null)));
                                },
                            };
                        })(
                            T,
                            'https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.83.2/dist/dotlottie-player.wasm',
                            'https://unpkg.com/@lottiefiles/dotlottie-web@0.83.2/dist/dotlottie-player.wasm',
                        )),
                    G
                );
            }
            let J = (t) => {
                    switch (t) {
                        case 'reverse':
                            return P.Reverse;
                        case 'bounce':
                            return P.Bounce;
                        case 'reverse-bounce':
                            return P.ReverseBounce;
                        default:
                            return P.Forward;
                    }
                },
                K = (t) => {
                    switch (t) {
                        case P.Reverse:
                            return 'reverse';
                        case P.Bounce:
                            return 'bounce';
                        case P.ReverseBounce:
                            return 'reverse-bounce';
                        default:
                            return 'forward';
                    }
                };
            var X = class {
                    constructor(t) {
                        (s(this, '_canvas', null),
                            s(this, '_pendingLoad', null),
                            s(this, '_srcFetchAbort', null),
                            s(this, '_context', null),
                            s(this, '_eventManager', void 0),
                            s(this, '_animationFrameId', null),
                            s(this, '_frameManager', void 0),
                            s(this, '_boundAnimationLoop', void 0),
                            s(this, '_dotLottieCore', null),
                            s(this, '_stateMachineId', ''),
                            s(this, '_themeId', ''),
                            s(this, '_animationId', ''),
                            s(this, '_stateMachineConfig', null),
                            s(this, '_isStateMachineRunning', !1),
                            s(this, '_renderConfig', {}),
                            s(this, '_isFrozen', !1),
                            s(this, '_backgroundColor', null),
                            s(this, '_volume', 1),
                            s(this, '_lastFrameTime', null),
                            s(this, '_boundOnClick', null),
                            s(this, '_boundOnPointerUp', null),
                            s(this, '_boundOnPointerDown', null),
                            s(this, '_boundOnPointerMove', null),
                            s(this, '_boundOnPointerEnter', null),
                            s(this, '_boundOnPointerLeave', null),
                            s(this, '_bufferMismatchCount', 0),
                            s(this, '_lastExpectedBufferSize', 0),
                            s(this, '_cachedImageData', null),
                            s(this, '_cachedImageDataBuffer', null),
                            s(this, '_cachedImageDataByteOffset', 0),
                            s(this, '_marker', ''),
                            s(this, '_segment', null),
                            (this._canvas = t.canvas ?? null),
                            (this._eventManager = new D()),
                            (this._frameManager = new _()),
                            (this._boundAnimationLoop = this._animationLoop.bind(this)),
                            (this._renderConfig = {
                                ...t.renderConfig,
                                devicePixelRatio: t.renderConfig?.devicePixelRatio || N(),
                                freezeOnOffscreen: t.renderConfig?.freezeOnOffscreen ?? !0,
                            }),
                            void 0 !== t.volume && this.setVolume(t.volume));
                        let e = null;
                        (t.src && !t.data && ((this._srcFetchAbort = new AbortController()), (e = this._fetchData(t.src, this._srcFetchAbort.signal)).catch(() => {})),
                            this._initWasm()
                                .then(() => {
                                    ((this._dotLottieCore = this._createCore()),
                                        this._dotLottieCore.set_autoplay(t.autoplay ?? !1),
                                        this._dotLottieCore.set_loop(t.loop ?? !1),
                                        this._dotLottieCore.set_loop_count(t.loopCount ?? 0),
                                        this._dotLottieCore.set_mode(J(t.mode ?? 'forward')),
                                        this._dotLottieCore.set_speed(t.speed ?? 1),
                                        this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation ?? !0),
                                        t.segment &&
                                            2 === t.segment.length &&
                                            ((this._segment = [t.segment[0], t.segment[1]]), this._dotLottieCore.set_segment(this._segment[0], this._segment[1])),
                                        (this._marker = t.marker ?? ''),
                                        this._marker && this._dotLottieCore.set_marker(this._marker),
                                        this._dotLottieCore.set_layout(t.layout?.fit ?? 'contain', t.layout?.align?.[0] ?? 0.5, t.layout?.align?.[1] ?? 0.5),
                                        this._applyAssetResolver(t.assetResolver ?? null),
                                        (this._stateMachineId = t.stateMachineId ?? ''),
                                        (this._themeId = t.themeId ?? ''),
                                        (this._animationId = t.animationId ?? ''),
                                        (this._stateMachineConfig = t.stateMachineConfig ?? null),
                                        this._onCoreCreated(),
                                        this._eventManager.dispatch({ type: 'ready' }),
                                        t.data
                                            ? this._canvas
                                                ? this._loadFromData(t.data)
                                                : (this._pendingLoad = { data: t.data })
                                            : t.src && (this._canvas ? this._loadFromSrc(t.src, e) : (this._pendingLoad = { src: t.src, dataPromise: e })),
                                        t.backgroundColor && this.setBackgroundColor(t.backgroundColor));
                                })
                                .catch((t) => {
                                    (this._srcFetchAbort?.abort(),
                                        console.error('[dotlottie-web] Initialization failed:', t),
                                        this._eventManager.dispatch({ type: 'loadError', error: Error(`Failed to load wasm module: ${t}`) }));
                                }));
                    }
                    async _initWasm() {
                        return j().load();
                    }
                    _createCore() {
                        return new F();
                    }
                    _onCoreCreated() {}
                    _setupTarget(t, e) {
                        return !!this._dotLottieCore && this._dotLottieCore.setup_sw_target(t, e);
                    }
                    _drainPlayerEvents({ skipFrame: t = !1 } = {}) {
                        if (this._dotLottieCore)
                            for (;;) {
                                let e = this._dotLottieCore.poll_event();
                                if (null == e) break;
                                switch (e.type) {
                                    case 'Load':
                                        (this._dotLottieCore.set_audio_volume(this._volume), setTimeout(() => this._eventManager.dispatch({ type: 'load' }), 0));
                                        break;
                                    case 'LoadError':
                                        setTimeout(() => this._eventManager.dispatch({ type: 'loadError', error: Error('failed to load') }), 0);
                                        break;
                                    case 'Play':
                                        queueMicrotask(() => this._eventManager.dispatch({ type: 'play' }));
                                        break;
                                    case 'Pause':
                                        queueMicrotask(() => this._eventManager.dispatch({ type: 'pause' }));
                                        break;
                                    case 'Stop':
                                        queueMicrotask(() => this._eventManager.dispatch({ type: 'stop' }));
                                        break;
                                    case 'Frame': {
                                        let n = e.frameNo ?? 0;
                                        t || queueMicrotask(() => this._eventManager.dispatch({ type: 'frame', currentFrame: n }));
                                        break;
                                    }
                                    case 'Render': {
                                        let n = e.frameNo ?? 0;
                                        t || queueMicrotask(() => this._eventManager.dispatch({ type: 'render', currentFrame: n }));
                                        break;
                                    }
                                    case 'Loop': {
                                        let t = e.loopCount ?? 0;
                                        queueMicrotask(() => this._eventManager.dispatch({ type: 'loop', loopCount: t }));
                                        break;
                                    }
                                    case 'Complete':
                                        queueMicrotask(() => this._eventManager.dispatch({ type: 'complete' }));
                                }
                            }
                    }
                    _discardPlayerEvents() {
                        for (; this._dotLottieCore?.poll_event() != null;);
                    }
                    _drainSmEvents() {
                        if (this._dotLottieCore) {
                            for (;;) {
                                let t = this._dotLottieCore.sm_poll_event();
                                if (null == t) break;
                                switch (t.type) {
                                    case 'Start':
                                        queueMicrotask(() => {
                                            ((this._isStateMachineRunning = !0), this._eventManager.dispatch({ type: 'stateMachineStart' }), this._startAnimationLoop());
                                        });
                                        break;
                                    case 'Stop':
                                        queueMicrotask(() => {
                                            ((this._isStateMachineRunning = !1),
                                                this._eventManager.dispatch({ type: 'stateMachineStop' }),
                                                this._dotLottieCore?.status() !== O.Playing && this._stopAnimationLoop());
                                        });
                                        break;
                                    case 'CustomEvent':
                                        this._eventManager.dispatch({ type: 'stateMachineCustomEvent', eventName: t.message ?? '' });
                                        break;
                                    case 'BooleanInputChange':
                                        this._eventManager.dispatch({
                                            type: 'stateMachineBooleanInputValueChange',
                                            inputName: t.name ?? '',
                                            newValue: t.newValue,
                                            oldValue: t.oldValue,
                                        });
                                        break;
                                    case 'NumericInputChange':
                                        this._eventManager.dispatch({
                                            type: 'stateMachineNumericInputValueChange',
                                            inputName: t.name ?? '',
                                            newValue: t.newValue,
                                            oldValue: t.oldValue,
                                        });
                                        break;
                                    case 'StringInputChange':
                                        this._eventManager.dispatch({
                                            type: 'stateMachineStringInputValueChange',
                                            inputName: t.name ?? '',
                                            newValue: t.newValue,
                                            oldValue: t.oldValue,
                                        });
                                        break;
                                    case 'InputFired':
                                        this._eventManager.dispatch({ type: 'stateMachineInputFired', inputName: t.name ?? '' });
                                        break;
                                    case 'Transition':
                                        this._eventManager.dispatch({ type: 'stateMachineTransition', fromState: t.previousState ?? '', toState: t.newState ?? '' });
                                        break;
                                    case 'StateEntered':
                                        this._eventManager.dispatch({ type: 'stateMachineStateEntered', state: t.state ?? '' });
                                        break;
                                    case 'StateExit':
                                        this._eventManager.dispatch({ type: 'stateMachineStateExit', state: t.state ?? '' });
                                        break;
                                    case 'Error':
                                        this._eventManager.dispatch({ type: 'stateMachineError', error: t.message ?? '' });
                                }
                            }
                            for (;;) {
                                let t = this._dotLottieCore.sm_poll_internal_event();
                                if (null == t) break;
                                if ('Message' === t.type) {
                                    let e = t.message ?? '';
                                    d && e.startsWith('OpenUrl: ') ? V(e) : this._eventManager.dispatch({ type: 'stateMachineInternalMessage', message: e });
                                }
                            }
                        }
                    }
                    _dispatchError(t) {
                        (console.error(t), this._eventManager.dispatch({ type: 'loadError', error: Error(t) }));
                    }
                    async _fetchData(t, e = null) {
                        let n = await fetch(t, { signal: e });
                        if (!n.ok) throw Error(`Failed to fetch animation data from URL: ${t}. ${n.status}: ${n.statusText}`);
                        let i = await n.arrayBuffer();
                        return U(i) ? i : new TextDecoder().decode(i);
                    }
                    _loadFromData(t) {
                        if (null === this._dotLottieCore) return;
                        if (!this._canvas) return void console.warn('[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.');
                        (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height));
                        let e = !1;
                        if ('string' == typeof t) {
                            if (!(e = this._dotLottieCore.load_animation(t)) && !B(t)) {
                                (this._discardPlayerEvents(),
                                    this._dispatchError('Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format.'));
                                return;
                            }
                        } else if (t instanceof ArrayBuffer) {
                            if (!U(t))
                                return void this._dispatchError('Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format.');
                            (e = this._dotLottieCore.load_dotlottie_data(new Uint8Array(t))) &&
                                this._animationId &&
                                this._dotLottieCore.animation_id() !== this._animationId &&
                                (this._discardPlayerEvents(), (e = this._dotLottieCore.load_animation_from_id(this._animationId)));
                        } else {
                            if ('object' != typeof t)
                                return void this._dispatchError(`Unsupported data type for animation data. Expected:
          - string (Lottie JSON),
          - ArrayBuffer (dotLottie),
          - object (Lottie JSON).
          Received: ${typeof t}`);
                            if (!B(t)) return void this._dispatchError('Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format.');
                            e = this._dotLottieCore.load_animation(JSON.stringify(t));
                        }
                        if (e) {
                            if (
                                (void 0 !== this._renderConfig.quality && this._dotLottieCore.set_quality(this._renderConfig.quality),
                                this._themeId && this._dotLottieCore.set_theme(this._themeId),
                                this._drainPlayerEvents({ skipFrame: !!this._marker || !!this._segment }),
                                this._marker && this._dotLottieCore.set_marker(this._marker),
                                this._segment)
                            ) {
                                this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
                                let t = K(this._dotLottieCore.mode()),
                                    e = 'reverse' === t || 'reverse-bounce' === t ? this._segment[1] : this._segment[0];
                                this._dotLottieCore.set_frame(e);
                            }
                            (setTimeout(() => {
                                this._eventManager.dispatch({ type: 'frame', currentFrame: this.currentFrame });
                            }, 0),
                                this._dotLottieCore.render(),
                                this._drainPlayerEvents(),
                                this._draw(),
                                this._stateMachineId
                                    ? this.stateMachineLoad(this._stateMachineId) && this.stateMachineStart() && this._startAnimationLoop()
                                    : this._dotLottieCore.status() === O.Playing && this._startAnimationLoop(),
                                d &&
                                    this._canvas instanceof HTMLCanvasElement &&
                                    (this._renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || this.freeze()),
                                    this._renderConfig.autoResize && $.observe(this._canvas, this)));
                        } else this._drainPlayerEvents();
                    }
                    _loadFromSrc(t, e) {
                        (e ?? this._fetchData(t))
                            .then((t) => this._loadFromData(t))
                            .catch((e) => this._dispatchError(`Failed to load animation data from URL: ${t}. ${e}`));
                    }
                    get buffer() {
                        return this._dotLottieCore ? this._dotLottieCore.get_pixel_buffer() : null;
                    }
                    get activeAnimationId() {
                        return this._dotLottieCore?.animation_id() ?? void 0;
                    }
                    get activeThemeId() {
                        return this._dotLottieCore?.theme_id() ?? void 0;
                    }
                    get layout() {
                        if (this._dotLottieCore)
                            return {
                                align: [this._dotLottieCore.layout_align_x(), this._dotLottieCore.layout_align_y()],
                                fit: ((t) => {
                                    switch (t) {
                                        case 'contain':
                                        default:
                                            return 'contain';
                                        case 'cover':
                                            return 'cover';
                                        case 'fill':
                                            return 'fill';
                                        case 'fit-height':
                                            return 'fit-height';
                                        case 'fit-width':
                                            return 'fit-width';
                                        case 'none':
                                            return 'none';
                                    }
                                })(this._dotLottieCore.layout_fit()),
                            };
                    }
                    get marker() {
                        return this._dotLottieCore?.current_marker() ?? '';
                    }
                    get manifest() {
                        try {
                            let t = this._dotLottieCore?.manifest_string();
                            if (null === this._dotLottieCore || !t) return null;
                            let e = JSON.parse(t);
                            return 0 === Object.keys(e).length ? null : e;
                        } catch {
                            return null;
                        }
                    }
                    get renderConfig() {
                        return this._renderConfig;
                    }
                    get segment() {
                        if (this._dotLottieCore) return [this._dotLottieCore.segment_start(), this._dotLottieCore.segment_end()];
                    }
                    get loop() {
                        return this._dotLottieCore?.loop_animation() ?? !1;
                    }
                    get mode() {
                        return this._dotLottieCore ? K(this._dotLottieCore.mode()) : 'forward';
                    }
                    get isFrozen() {
                        return this._isFrozen;
                    }
                    get isStateMachineRunning() {
                        return this._isStateMachineRunning;
                    }
                    get backgroundColor() {
                        return this._backgroundColor ?? '';
                    }
                    get autoplay() {
                        return this._dotLottieCore?.autoplay() ?? !1;
                    }
                    get useFrameInterpolation() {
                        return this._dotLottieCore?.use_frame_interpolation() ?? !1;
                    }
                    get speed() {
                        return this._dotLottieCore?.speed() ?? 0;
                    }
                    get volume() {
                        return this._volume;
                    }
                    get isReady() {
                        return null !== this._dotLottieCore;
                    }
                    get isLoaded() {
                        return (this._dotLottieCore?.status() ?? O.Idle) !== O.Idle;
                    }
                    get isPlaying() {
                        return this._dotLottieCore?.status() === O.Playing;
                    }
                    get isPaused() {
                        return this._dotLottieCore?.status() === O.Paused;
                    }
                    get isStopped() {
                        return this._dotLottieCore?.status() === O.Stopped;
                    }
                    get currentFrame() {
                        return this._dotLottieCore ? Math.round(100 * this._dotLottieCore.current_frame()) / 100 : 0;
                    }
                    get loopCount() {
                        return this._dotLottieCore?.current_loop_count() ?? 0;
                    }
                    get totalFrames() {
                        return this._dotLottieCore?.total_frames() ?? 0;
                    }
                    get duration() {
                        return (this._dotLottieCore?.duration() ?? 0) / 1e3;
                    }
                    get canvas() {
                        return this._canvas;
                    }
                    load(t) {
                        null !== this._dotLottieCore &&
                            (this._stopAnimationLoop(),
                            this._cleanupCanvas(),
                            (this._isFrozen = !1),
                            this._dotLottieCore.set_autoplay(t.autoplay ?? !1),
                            this._dotLottieCore.set_loop(t.loop ?? !1),
                            this._dotLottieCore.set_loop_count(t.loopCount ?? 0),
                            this._dotLottieCore.set_mode(J(t.mode ?? 'forward')),
                            this._dotLottieCore.set_speed(t.speed ?? 1),
                            this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation ?? !0),
                            t.segment && 2 === t.segment.length
                                ? ((this._segment = [t.segment[0], t.segment[1]]), this._dotLottieCore.set_segment(this._segment[0], this._segment[1]))
                                : ((this._segment = null), this._dotLottieCore.clear_segment()),
                            (this._marker = t.marker ?? ''),
                            this._marker ? this._dotLottieCore.set_marker(this._marker) : this._dotLottieCore.clear_marker(),
                            (this._themeId = t.themeId ?? ''),
                            (this._animationId = t.animationId ?? ''),
                            this._dotLottieCore.set_layout(t.layout?.fit ?? 'contain', t.layout?.align?.[0] ?? 0.5, t.layout?.align?.[1] ?? 0.5),
                            this._applyAssetResolver(t.assetResolver ?? null),
                            t.data
                                ? this._canvas
                                    ? this._loadFromData(t.data)
                                    : (this._pendingLoad = { data: t.data })
                                : t.src && (this._canvas ? this._loadFromSrc(t.src) : (this._pendingLoad = { src: t.src })),
                            t.backgroundColor && this.setBackgroundColor(t.backgroundColor));
                    }
                    _draw() {
                        if (
                            null === this._dotLottieCore ||
                            null === this._canvas ||
                            (!this._context &&
                                'getContext' in this._canvas &&
                                'function' == typeof this._canvas.getContext &&
                                (!d ||
                                    ('u' > typeof HTMLCanvasElement && this._canvas instanceof HTMLCanvasElement) ||
                                    ('u' > typeof OffscreenCanvas && this._canvas instanceof OffscreenCanvas)) &&
                                (this._context = this._canvas.getContext('2d')),
                            !this._context)
                        )
                            return;
                        let t = this._dotLottieCore.get_pixel_buffer(),
                            e = this._canvas.width,
                            n = this._canvas.height,
                            i = e * n * 4;
                        if (t.byteLength !== i) {
                            (this._lastExpectedBufferSize === i
                                ? (this._bufferMismatchCount += 1)
                                : ((this._bufferMismatchCount = 1), (this._lastExpectedBufferSize = i)),
                                10 === this._bufferMismatchCount &&
                                    console.warn(
                                        `[dotlottie-web] Persistent buffer size mismatch detected. Expected ${i} bytes for canvas ${e}x${n}, but got ${t.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`,
                                    ));
                            return;
                        }
                        ((this._bufferMismatchCount = 0), (this._lastExpectedBufferSize = i));
                        let r = this._cachedImageData;
                        if (
                            null === r ||
                            r.width !== e ||
                            r.height !== n ||
                            r.data.byteLength !== i ||
                            this._cachedImageDataBuffer !== t.buffer ||
                            this._cachedImageDataByteOffset !== t.byteOffset
                        ) {
                            if (typeof ImageData > 'u') this._cachedImageData = this._context.createImageData(e, n);
                            else {
                                let i = new Uint8ClampedArray(t.buffer, t.byteOffset, t.byteLength);
                                this._cachedImageData = new ImageData(i, e, n);
                            }
                            ((this._cachedImageDataBuffer = t.buffer), (this._cachedImageDataByteOffset = t.byteOffset));
                        }
                        if (typeof ImageData > 'u') {
                            let e = new Uint8ClampedArray(t.buffer, t.byteOffset, t.byteLength);
                            this._cachedImageData.data.set(e);
                        }
                        this._context.putImageData(this._cachedImageData, 0, 0);
                    }
                    _cleanupCanvas() {
                        this._canvas &&
                            d &&
                            this._canvas instanceof HTMLCanvasElement &&
                            (z.unobserve(this._canvas), $.unobserve(this._canvas), this._cleanupStateMachineListeners());
                    }
                    _initializeCanvas() {
                        (this._setupRendererOnCanvas(),
                            this._canvas &&
                                d &&
                                this._canvas instanceof HTMLCanvasElement &&
                                this.isLoaded &&
                                (this._renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || this.freeze()),
                                this._renderConfig.autoResize && $.observe(this._canvas, this),
                                this._isStateMachineRunning && this._setupStateMachineListeners()),
                            this._canvas &&
                                this._dotLottieCore &&
                                this.isLoaded &&
                                this._setupTarget(this._canvas.width, this._canvas.height) &&
                                (this._dotLottieCore.render(), this._draw()));
                    }
                    _setupRendererOnCanvas() {
                        this._context = null;
                    }
                    _stopAnimationLoop() {
                        (null !== this._animationFrameId && (this._frameManager.cancelAnimationFrame(this._animationFrameId), (this._animationFrameId = null)),
                            (this._lastFrameTime = null));
                    }
                    _startAnimationLoop() {
                        null === this._animationFrameId &&
                            this._dotLottieCore &&
                            !this._isFrozen &&
                            (this._dotLottieCore.status() === O.Playing || this._isStateMachineRunning) &&
                            (this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop));
                    }
                    _animationLoop(t) {
                        if (null === this._dotLottieCore || (this._dotLottieCore.status() !== O.Playing && !this._isStateMachineRunning))
                            return void this._stopAnimationLoop();
                        try {
                            let e = null === this._lastFrameTime ? 0 : t - this._lastFrameTime;
                            this._lastFrameTime = t;
                            let n = this._isStateMachineRunning ? this._dotLottieCore.sm_tick(e) : this._dotLottieCore.tick(e);
                            (this._isStateMachineRunning ? this._drainSmEvents() : this._drainPlayerEvents(),
                                n && this._draw(),
                                (this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop)));
                        } catch (t) {
                            (console.error('Error in animation frame:', t),
                                this._eventManager.dispatch({ type: 'renderError', error: t }),
                                t instanceof WebAssembly.RuntimeError && this.destroy());
                        }
                    }
                    play() {
                        if (null === this._dotLottieCore || !this.isLoaded) return;
                        this._stopAnimationLoop();
                        let t = this._dotLottieCore.play();
                        (this._drainPlayerEvents(),
                            (t || this._dotLottieCore.status() === O.Playing) && ((this._isFrozen = !1), this._startAnimationLoop()),
                            this._canvas && d && this._canvas instanceof HTMLCanvasElement && this._renderConfig.freezeOnOffscreen && !W(this._canvas) && this.freeze());
                    }
                    pause() {
                        null !== this._dotLottieCore && (this._dotLottieCore.pause(), this._drainPlayerEvents(), this._stopAnimationLoop());
                    }
                    stop() {
                        if (null === this._dotLottieCore) return;
                        let t = this._dotLottieCore.stop();
                        (this._drainPlayerEvents(),
                            this._stopAnimationLoop(),
                            t && (this._eventManager.dispatch({ type: 'frame', currentFrame: this.currentFrame }), this._dotLottieCore.render(), this._draw()));
                    }
                    setFrame(t) {
                        if (null !== this._dotLottieCore && this._dotLottieCore.set_frame(t)) {
                            let t = this._dotLottieCore.render();
                            (this._drainPlayerEvents(), t && this._draw());
                        }
                    }
                    setSpeed(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_speed(t);
                    }
                    setVolume(t) {
                        Number.isNaN(t) || ((this._volume = Math.min(Math.max(t, 0), 1)), this._dotLottieCore?.set_audio_volume(this._volume));
                    }
                    setBackgroundColor(t) {
                        if (null !== this._dotLottieCore) {
                            if (d && this._canvas instanceof HTMLCanvasElement) this._canvas.style.backgroundColor = t;
                            else {
                                let [e, n, i, r] = (function (t) {
                                    if (!/^#([\da-f]{6}|[\da-f]{8})$/iu.test(t)) return [0, 0, 0, 0];
                                    let e = t.replace('#', '');
                                    return [
                                        parseInt((e = 6 === e.length ? `${e}ff` : e).slice(0, 2), 16) / 255,
                                        parseInt(e.slice(2, 4), 16) / 255,
                                        parseInt(e.slice(4, 6), 16) / 255,
                                        parseInt(e.slice(6, 8), 16) / 255,
                                    ];
                                })(t);
                                this._dotLottieCore.set_background(e, n, i, r);
                            }
                            this._backgroundColor = t;
                        }
                    }
                    setLoop(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_loop(t);
                    }
                    setLoopCount(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_loop_count(t);
                    }
                    setUseFrameInterpolation(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_use_frame_interpolation(t);
                    }
                    _applyAssetResolver(t) {
                        if (null !== this._dotLottieCore) {
                            if (null === t) return void this._dotLottieCore.set_asset_resolver(null);
                            this._dotLottieCore.set_asset_resolver((e) => {
                                try {
                                    return t(e) ?? null;
                                } catch (t) {
                                    return (console.error(`[dotlottie-web] assetResolver threw for "${e}":`, t), null);
                                }
                            });
                        }
                    }
                    addEventListener(t, e) {
                        this._eventManager.addEventListener(t, e);
                    }
                    removeEventListener(t, e) {
                        this._eventManager.removeEventListener(t, e);
                    }
                    destroy() {
                        (this._stopAnimationLoop(),
                            (this._isStateMachineRunning = !1),
                            this._cleanupCanvas(),
                            this._srcFetchAbort?.abort(),
                            (this._srcFetchAbort = null),
                            (this._pendingLoad = null));
                        let t = this._dotLottieCore;
                        if (((this._dotLottieCore = null), (this._context = null), t))
                            try {
                                t.free();
                            } catch (t) {
                                console.warn('[dotlottie-web] Error freeing wasm core during destroy:', t);
                            }
                        (this._eventManager.dispatch({ type: 'destroy' }), this._eventManager.removeAllEventListeners(), this._cleanupStateMachineListeners());
                    }
                    freeze() {
                        null !== this._animationFrameId && (this._stopAnimationLoop(), (this._isFrozen = !0), this._eventManager.dispatch({ type: 'freeze' }));
                    }
                    unfreeze() {
                        null === this._animationFrameId && ((this._isFrozen = !1), this._eventManager.dispatch({ type: 'unfreeze' }), this._startAnimationLoop());
                    }
                    _syncCanvasSize() {
                        if (!(d && this._canvas instanceof HTMLCanvasElement)) return;
                        let t = this._renderConfig.devicePixelRatio || window.devicePixelRatio || 1,
                            { height: e, width: n } = this._canvas.getBoundingClientRect();
                        0 !== e && 0 !== n && ((this._canvas.width = n * t), (this._canvas.height = e * t));
                    }
                    resize() {
                        this._dotLottieCore &&
                            this.isLoaded &&
                            this._canvas &&
                            (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height) && (this._dotLottieCore.render(), this._draw()));
                    }
                    setCanvas(t) {
                        if (!(!t || this._canvas === t) && (this._canvas && this._cleanupCanvas(), (this._canvas = t), this._initializeCanvas(), this._pendingLoad)) {
                            let t = this._pendingLoad;
                            ((this._pendingLoad = null), t.data ? this._loadFromData(t.data) : t.src && this._loadFromSrc(t.src, t.dataPromise));
                        }
                    }
                    setTransform(t) {
                        if (!this._dotLottieCore) return !1;
                        let e = this._dotLottieCore.set_transform(new Float32Array(t));
                        return (e && this._dotLottieCore.render() && this._draw(), e);
                    }
                    getTransform() {
                        if (this._dotLottieCore) return Array.from(this._dotLottieCore.get_transform());
                    }
                    setSegment(t, e) {
                        null !== this._dotLottieCore && ((this._segment = [t, e]), this._dotLottieCore.set_segment(t, e));
                    }
                    resetSegment() {
                        null !== this._dotLottieCore && ((this._segment = null), this._dotLottieCore.clear_segment());
                    }
                    setMode(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_mode(J(t));
                    }
                    setRenderConfig(t) {
                        let { devicePixelRatio: e, freezeOnOffscreen: n, quality: i, ...r } = t;
                        ((this._renderConfig = {
                            ...this._renderConfig,
                            ...r,
                            devicePixelRatio: e || N(),
                            freezeOnOffscreen: n ?? !0,
                            ...(void 0 !== i && { quality: i }),
                        }),
                            void 0 !== i && this._dotLottieCore && this._dotLottieCore.set_quality(i),
                            d &&
                                this._canvas instanceof HTMLCanvasElement &&
                                (this._renderConfig.autoResize ? $.observe(this._canvas, this) : $.unobserve(this._canvas),
                                this._renderConfig.freezeOnOffscreen
                                    ? (z.observe(this._canvas, this), W(this._canvas) || this.freeze())
                                    : (z.unobserve(this._canvas), this._isFrozen && this.unfreeze())));
                    }
                    loadAnimation(t) {
                        null !== this._dotLottieCore &&
                            this._dotLottieCore.animation_id() !== t &&
                            this._canvas &&
                            (this._syncCanvasSize(),
                            this._setupTarget(this._canvas.width, this._canvas.height),
                            this._dotLottieCore.load_animation_from_id(t)
                                ? (void 0 !== this._renderConfig.quality && this._dotLottieCore.set_quality(this._renderConfig.quality),
                                  this._drainPlayerEvents(),
                                  this._dotLottieCore.render(),
                                  this._draw())
                                : this._dispatchError(`Failed to load animation with id: ${t}`));
                    }
                    setMarker(t) {
                        null !== this._dotLottieCore &&
                            (this.markers().some((e) => e.name === t)
                                ? ((this._marker = t), this._dotLottieCore.set_marker(t))
                                : ((this._marker = ''), (this._segment = null), this._dotLottieCore.clear_marker(), this._dotLottieCore.clear_segment()));
                    }
                    markers() {
                        let t = this._dotLottieCore?.markers();
                        return t && Array.isArray(t) ? t : [];
                    }
                    setTheme(t) {
                        if (null === this._dotLottieCore) return !1;
                        let e = this._dotLottieCore.set_theme(t);
                        return (e && (this._dotLottieCore.render(), this._draw()), e);
                    }
                    resetTheme() {
                        if (null === this._dotLottieCore) return !1;
                        let t = this._dotLottieCore.reset_theme();
                        return (t && (this._dotLottieCore.render(), this._draw()), t);
                    }
                    setThemeData(t) {
                        if (null === this._dotLottieCore) return !1;
                        let e = 'string' == typeof t ? t : JSON.stringify(t),
                            n = this._dotLottieCore.set_theme_data(e);
                        return (n && (this._dotLottieCore.render(), this._draw()), n);
                    }
                    setSlots(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_slots_str(JSON.stringify(t)) && (this._dotLottieCore.render(), this._draw());
                    }
                    _isKeyframeArray(t) {
                        return Array.isArray(t) && t.length > 0 && 'object' == typeof t[0] && null !== t[0] && 't' in t[0] && 's' in t[0];
                    }
                    getSlotIds() {
                        if (!this._dotLottieCore) return [];
                        let t = this._dotLottieCore.get_slot_ids();
                        return Array.isArray(t) ? t : [];
                    }
                    getSlotType(t) {
                        if (!this._dotLottieCore) return;
                        let e = this._dotLottieCore.get_slot_type(t);
                        if (e) return e;
                    }
                    getSlot(t) {
                        if (!this._dotLottieCore) return;
                        let e = this._dotLottieCore.get_slot_str(t);
                        if (e)
                            try {
                                return JSON.parse(e);
                            } catch {
                                return;
                            }
                    }
                    getSlots() {
                        if (!this._dotLottieCore) return {};
                        try {
                            return JSON.parse(this._dotLottieCore.get_slots_str());
                        } catch {
                            return {};
                        }
                    }
                    setColorSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = JSON.stringify({ a: +!!this._isKeyframeArray(e), k: e }),
                            i = this._dotLottieCore.set_slot_str(t, n);
                        return (this._dotLottieCore.render(), this._draw(), i);
                    }
                    setScalarSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = JSON.stringify({ a: +('number' != typeof e), k: e }),
                            i = this._dotLottieCore.set_slot_str(t, n);
                        return (this._dotLottieCore.render(), this._draw(), i);
                    }
                    setVectorSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = JSON.stringify({ a: +!!this._isKeyframeArray(e), k: e }),
                            i = this._dotLottieCore.set_slot_str(t, n);
                        return (this._dotLottieCore.render(), this._draw(), i);
                    }
                    setGradientSlot(t, e, n) {
                        if (null === this._dotLottieCore) return !1;
                        let i = JSON.stringify({ k: { a: +!!this._isKeyframeArray(e), k: e }, p: n }),
                            r = this._dotLottieCore.set_slot_str(t, i);
                        return (this._dotLottieCore.render(), this._draw(), r);
                    }
                    setBezierPathSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = (t) => {
                                let e = t.v.map(() => [0, 0]);
                                return { i: t.i ?? e, o: t.o ?? e, v: t.v, c: t.c ?? !1 };
                            },
                            i = JSON.stringify(Array.isArray(e) ? { a: 1, k: e.map((t) => ({ ...t, s: [n(t.s)] })) } : { a: 0, k: n(e) }),
                            r = this._dotLottieCore.set_slot_str(t, i);
                        return (this._dotLottieCore.render(), this._draw(), r);
                    }
                    setTextSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = this._dotLottieCore.get_slot_str(t),
                            i = e;
                        if (n) {
                            let t = JSON.parse(n);
                            if (t && 'k' in t && Array.isArray(t.k)) {
                                let n = t.k[0];
                                's' in n && 'object' == typeof n.s && (i = { ...n.s, ...e });
                            }
                        }
                        let r = JSON.stringify({ a: 0, k: [{ t: 0, s: i }] }),
                            s = this._dotLottieCore.set_slot_str(t, r);
                        return (this._dotLottieCore.render(), this._draw(), s);
                    }
                    async setImageSlot(t, e) {
                        if (null === this._dotLottieCore) return !1;
                        let n = await q(e);
                        if (null === this._dotLottieCore) return !1;
                        let i = this._dotLottieCore.set_image_slot(t, n);
                        return (this._dotLottieCore.render(), this._draw(), i);
                    }
                    resetSlot(t) {
                        if (null === this._dotLottieCore) return !1;
                        let e = this._dotLottieCore.reset_slot(t);
                        return (this._dotLottieCore.render(), this._draw(), e);
                    }
                    clearSlot(t) {
                        if (null === this._dotLottieCore) return !1;
                        let e = this._dotLottieCore.clear_slot(t);
                        return (this._dotLottieCore.render(), this._draw(), e);
                    }
                    resetSlots() {
                        if (null === this._dotLottieCore) return !1;
                        let t = this._dotLottieCore.reset_slots();
                        return (this._dotLottieCore.render(), this._draw(), t);
                    }
                    clearSlots() {
                        if (null === this._dotLottieCore) return !1;
                        let t = this._dotLottieCore.clear_slots();
                        return (this._dotLottieCore.render(), this._draw(), t);
                    }
                    setLayout(t) {
                        null !== this._dotLottieCore && this._dotLottieCore.set_layout(t.fit ?? 'contain', t.align?.[0] ?? 0.5, t.align?.[1] ?? 0.5);
                    }
                    setViewport(t, e, n, i) {
                        return null !== this._dotLottieCore && this._dotLottieCore.set_viewport(t, e, n, i);
                    }
                    static setWasmUrl(t) {
                        j().setWasmUrl(t);
                    }
                    static preload() {
                        return j().load();
                    }
                    static async registerFont(t, e) {
                        try {
                            var n;
                            let r, s, a, o, _;
                            if ((await j().load(), 'string' == typeof e)) {
                                let t = await fetch(e);
                                if (!t.ok) return (console.error(`Failed to fetch font from URL: ${e}. Status: ${t.status}`), !1);
                                r = new Uint8Array(await t.arrayBuffer());
                            } else r = e instanceof Uint8Array ? e : new Uint8Array(e);
                            let d =
                                ((n = r),
                                (s = y(t, i.__wbindgen_export_1, i.__wbindgen_export_2)),
                                (a = m),
                                (o = E(n, i.__wbindgen_export_1)),
                                (_ = m),
                                0 !== i.register_font(s, a, o, _));
                            return (d || console.error(`Failed to register font "${t}". Font data may be invalid.`), d);
                        } catch (e) {
                            return (console.error(`Error registering font "${t}":`, e), !1);
                        }
                    }
                    animationSize() {
                        let t = this._dotLottieCore?.animation_size();
                        return { width: t?.[0] ?? 0, height: t?.[1] ?? 0 };
                    }
                    stateMachineLoad(t) {
                        return !!this._dotLottieCore && this._dotLottieCore.state_machine_load_from_id(t);
                    }
                    stateMachineLoadData(t) {
                        return !!this._dotLottieCore && this._dotLottieCore.state_machine_load(t);
                    }
                    stateMachineSetConfig(t) {
                        this._stateMachineConfig = t;
                    }
                    stateMachineStart() {
                        if (null === this._dotLottieCore) return !1;
                        let t = this._dotLottieCore.sm_start(
                            this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction ?? !0,
                            this._stateMachineConfig?.openUrlPolicy?.whitelist ?? [],
                        );
                        return (this._drainSmEvents(), t && ((this._isStateMachineRunning = !0), this._setupStateMachineListeners(), this._startAnimationLoop()), t);
                    }
                    stateMachineStop() {
                        if (!this._dotLottieCore) return !1;
                        let t = this._dotLottieCore.sm_stop();
                        return (
                            this._drainSmEvents(),
                            t &&
                                ((this._isStateMachineRunning = !1),
                                this._cleanupStateMachineListeners(),
                                this._dotLottieCore.status() !== O.Playing && this._stopAnimationLoop()),
                            t
                        );
                    }
                    stateMachineGetStatus() {
                        return this._dotLottieCore?.sm_status() ?? '';
                    }
                    stateMachineGetCurrentState() {
                        return this._dotLottieCore?.sm_current_state() ?? '';
                    }
                    stateMachineGetActiveId() {
                        return this._dotLottieCore?.state_machine_id() ?? '';
                    }
                    stateMachineOverrideState(t, e = !1) {
                        return this._dotLottieCore?.sm_override_current_state(t, e) ?? !1;
                    }
                    stateMachineSetSeed(t) {
                        return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(t))) ?? !1;
                    }
                    stateMachineGet(t) {
                        return this._dotLottieCore?.get_state_machine(t) ?? '';
                    }
                    stateMachineGetListeners() {
                        if (!this._dotLottieCore) return [];
                        let t = this._dotLottieCore.sm_framework_setup();
                        return Array.isArray(t) ? t : [];
                    }
                    stateMachineSetBooleanInput(t, e) {
                        return this._dotLottieCore?.sm_set_boolean_input(t, e) ?? !1;
                    }
                    stateMachineSetNumericInput(t, e) {
                        return this._dotLottieCore?.sm_set_numeric_input(t, e) ?? !1;
                    }
                    stateMachineSetStringInput(t, e) {
                        return this._dotLottieCore?.sm_set_string_input(t, e) ?? !1;
                    }
                    stateMachineGetBooleanInput(t) {
                        return this._dotLottieCore?.sm_get_boolean_input(t) ?? void 0;
                    }
                    stateMachineGetNumericInput(t) {
                        return this._dotLottieCore?.sm_get_numeric_input(t) ?? void 0;
                    }
                    stateMachineGetStringInput(t) {
                        return this._dotLottieCore?.sm_get_string_input(t) ?? void 0;
                    }
                    stateMachineGetInputs() {
                        if (!this._dotLottieCore) return [];
                        let t = this._dotLottieCore.sm_get_inputs();
                        return Array.isArray(t) ? t : [];
                    }
                    stateMachineResetInput(t) {
                        this._dotLottieCore?.sm_reset_input(t);
                    }
                    stateMachineFireEvent(t) {
                        this._dotLottieCore?.sm_fire(t);
                    }
                    stateMachinePostClickEvent(t, e) {
                        this._dotLottieCore?.sm_post_click(t, e);
                    }
                    stateMachinePostPointerUpEvent(t, e) {
                        this._dotLottieCore?.sm_post_pointer_up(t, e);
                    }
                    stateMachinePostPointerDownEvent(t, e) {
                        this._dotLottieCore?.sm_post_pointer_down(t, e);
                    }
                    stateMachinePostPointerMoveEvent(t, e) {
                        this._dotLottieCore?.sm_post_pointer_move(t, e);
                    }
                    stateMachinePostPointerEnterEvent(t, e) {
                        this._dotLottieCore?.sm_post_pointer_enter(t, e);
                    }
                    stateMachinePostPointerExitEvent(t, e) {
                        this._dotLottieCore?.sm_post_pointer_exit(t, e);
                    }
                    _onClick(t) {
                        let e = H(t);
                        e && this.stateMachinePostClickEvent(e.x, e.y);
                    }
                    _onPointerUp(t) {
                        let e = H(t);
                        e && this.stateMachinePostPointerUpEvent(e.x, e.y);
                    }
                    _onPointerDown(t) {
                        let e = H(t);
                        e && this.stateMachinePostPointerDownEvent(e.x, e.y);
                    }
                    _onPointerMove(t) {
                        let e = H(t);
                        e && this.stateMachinePostPointerMoveEvent(e.x, e.y);
                    }
                    _onPointerEnter(t) {
                        let e = H(t);
                        e && this.stateMachinePostPointerEnterEvent(e.x, e.y);
                    }
                    _onPointerLeave(t) {
                        let e = H(t);
                        e && this.stateMachinePostPointerExitEvent(e.x, e.y);
                    }
                    _setupStateMachineListeners() {
                        if (d && this._canvas instanceof HTMLCanvasElement && null !== this._dotLottieCore && this.isLoaded) {
                            let t = this.stateMachineGetListeners();
                            (this._cleanupStateMachineListeners(),
                                t.includes('Click') && ((this._boundOnClick = this._onClick.bind(this)), this._canvas.addEventListener('click', this._boundOnClick)),
                                t.includes('PointerUp') &&
                                    ((this._boundOnPointerUp = this._onPointerUp.bind(this)), this._canvas.addEventListener('pointerup', this._boundOnPointerUp)),
                                t.includes('PointerDown') &&
                                    ((this._boundOnPointerDown = this._onPointerDown.bind(this)), this._canvas.addEventListener('pointerdown', this._boundOnPointerDown)),
                                t.includes('PointerMove') &&
                                    ((this._boundOnPointerMove = this._onPointerMove.bind(this)), this._canvas.addEventListener('pointermove', this._boundOnPointerMove)),
                                t.includes('PointerEnter') &&
                                    ((this._boundOnPointerEnter = this._onPointerEnter.bind(this)),
                                    this._canvas.addEventListener('pointerenter', this._boundOnPointerEnter)),
                                t.includes('PointerExit') &&
                                    ((this._boundOnPointerLeave = this._onPointerLeave.bind(this)),
                                    this._canvas.addEventListener('pointerleave', this._boundOnPointerLeave)));
                        }
                    }
                    _cleanupStateMachineListeners() {
                        d &&
                            this._canvas instanceof HTMLCanvasElement &&
                            (this._boundOnClick && (this._canvas.removeEventListener('click', this._boundOnClick), (this._boundOnClick = null)),
                            this._boundOnPointerUp && (this._canvas.removeEventListener('pointerup', this._boundOnPointerUp), (this._boundOnPointerUp = null)),
                            this._boundOnPointerDown && (this._canvas.removeEventListener('pointerdown', this._boundOnPointerDown), (this._boundOnPointerDown = null)),
                            this._boundOnPointerMove && (this._canvas.removeEventListener('pointermove', this._boundOnPointerMove), (this._boundOnPointerMove = null)),
                            this._boundOnPointerEnter &&
                                (this._canvas.removeEventListener('pointerenter', this._boundOnPointerEnter), (this._boundOnPointerEnter = null)),
                            this._boundOnPointerLeave &&
                                (this._canvas.removeEventListener('pointerleave', this._boundOnPointerLeave), (this._boundOnPointerLeave = null)));
                    }
                },
                Y = class {
                    constructor() {
                        if (typeof Worker > 'u') throw Error('Worker is not supported in this environment.');
                        let t = 'u' > typeof globalThis && globalThis.__dotLottieWorkerUrl;
                        if (t) return new Worker(t);
                        let e = new Blob(
                                [
                                    '"use strict";(()=>{var vt=Object.defineProperty;var bt=(n,t,e)=>t in n?vt(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var l=(n,t,e)=>bt(n,typeof t!="symbol"?t+"":t,e);var Y=class{requestAnimationFrame(t){return requestAnimationFrame(t)}cancelAnimationFrame(t){cancelAnimationFrame(t)}},X=class{constructor(){l(this,"_lastHandleId",0);l(this,"_lastImmediate",null)}requestAnimationFrame(t){return this._lastHandleId>=Number.MAX_SAFE_INTEGER&&(this._lastHandleId=0),this._lastHandleId+=1,this._lastImmediate=setImmediate(()=>{t(performance.now())}),this._lastHandleId}cancelAnimationFrame(t){this._lastImmediate&&clearImmediate(this._lastImmediate)}},U=class{constructor(){l(this,"_strategy");this._strategy=typeof requestAnimationFrame=="function"?new Y:new X}requestAnimationFrame(t){return this._strategy.requestAnimationFrame(t)}cancelAnimationFrame(t){this._strategy.cancelAnimationFrame(t)}};var y=typeof window<"u"&&typeof window.document<"u";var N=new Uint8Array([80,75,3,4]),ot=["v","ip","op","layers","fr","w","h"],Z="0.83.2",Q="@lottiefiles/dotlottie-web",it=.75,at=4;var s,L=new Array(128).fill(void 0);L.push(void 0,null,!0,!1);function h(n){return L[n]}var $=L.length;function w(n){$===L.length&&L.push(L.length+1);let t=$;return $=L[t],L[t]=n,t}function S(n,t){try{return n.apply(this,t)}catch(e){s.__wbindgen_export_0(w(e))}}var c=0,B=null;function D(){return(B===null||B.byteLength===0)&&(B=new Uint8Array(s.memory.buffer)),B}var G=typeof TextEncoder<"u"?new TextEncoder("utf-8"):{encode:()=>{throw Error("TextEncoder not available")}},yt=typeof G.encodeInto=="function"?function(n,t){return G.encodeInto(n,t)}:function(n,t){let e=G.encode(n);return t.set(e),{read:n.length,written:e.length}};function p(n,t,e){if(e===void 0){let d=G.encode(n),v=t(d.length,1)>>>0;return D().subarray(v,v+d.length).set(d),c=d.length,v}let r=n.length,o=t(r,1)>>>0,i=D(),_=0;for(;_<r;_++){let d=n.charCodeAt(_);if(d>127)break;i[o+_]=d}if(_!==r){_!==0&&(n=n.slice(_)),o=e(o,r,r=_+n.length*3,1)>>>0;let d=D().subarray(o+_,o+r),v=yt(n,d);_+=v.written,o=e(o,r,_,1)>>>0}return c=_,o}var A=null;function u(){return(A===null||A.buffer.detached===!0||A.buffer.detached===void 0&&A.buffer!==s.memory.buffer)&&(A=new DataView(s.memory.buffer)),A}var ct=typeof TextDecoder<"u"?new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}):{decode:()=>{throw Error("TextDecoder not available")}};typeof TextDecoder<"u"&&ct.decode();function m(n,t){return n=n>>>0,ct.decode(D().subarray(n,n+t))}function Et(n){n<132||(L[n]=$,$=n)}function M(n){let t=h(n);return Et(n),t}function H(n){return n==null}function q(n,t){let e=t(n.length*1,1)>>>0;return D().set(n,e/1),c=n.length,e}function dt(n,t){let e=p(n,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=q(t,s.__wbindgen_export_1),i=c;return s.register_font(e,r,o,i)!==0}var z=null;function Mt(){return(z===null||z.byteLength===0)&&(z=new Float32Array(s.memory.buffer)),z}function W(n,t){let e=t(n.length*4,4)>>>0;return Mt().set(n,e/4),c=n.length,e}function Ct(n,t){let e=t(n.length*4,4)>>>0,r=u();for(let o=0;o<n.length;o++)r.setUint32(e+4*o,w(n[o]),!0);return c=n.length,e}var x=Object.freeze({Forward:0,0:"Forward",Reverse:1,1:"Reverse",Bounce:2,2:"Bounce",ReverseBounce:3,3:"ReverseBounce"}),C=Object.freeze({Idle:0,0:"Idle",Playing:1,1:"Playing",Paused:2,2:"Paused",Stopped:3,3:"Stopped",Tweening:4,4:"Tweening"}),_t=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>s.__wbg_dotlottieplayerwasm_free(n>>>0,1)),J=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,_t.unregister(this),t}free(){let t=this.__destroy_into_raw();s.__wbg_dotlottieplayerwasm_free(t,0)}clear_slot(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_clear_slot(this.__wbg_ptr,e,r)!==0}layout_fit(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_layout_fit(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}loop_count(){return s.dotlottieplayerwasm_loop_count(this.__wbg_ptr)>>>0}poll_event(){let t=s.dotlottieplayerwasm_poll_event(this.__wbg_ptr);return M(t)}reset_slot(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_reset_slot(this.__wbg_ptr,e,r)!==0}set_layout(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_layout(this.__wbg_ptr,o,i,e,r)!==0}set_marker(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;s.dotlottieplayerwasm_set_marker(this.__wbg_ptr,e,r)}clear_slots(){return s.dotlottieplayerwasm_clear_slots(this.__wbg_ptr)!==0}is_complete(){return s.dotlottieplayerwasm_is_complete(this.__wbg_ptr)!==0}reset_slots(){return s.dotlottieplayerwasm_reset_slots(this.__wbg_ptr)!==0}reset_theme(){return s.dotlottieplayerwasm_reset_theme(this.__wbg_ptr)!==0}segment_end(){return s.dotlottieplayerwasm_segment_end(this.__wbg_ptr)}set_quality(t){return s.dotlottieplayerwasm_set_quality(this.__wbg_ptr,t)!==0}set_segment(t,e){return s.dotlottieplayerwasm_set_segment(this.__wbg_ptr,t,e)!==0}sm_set_seed(t){return s.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr,t)!==0}static unload_font(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_unload_font(e,r)!==0}animation_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_animation_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}audio_volume(){return s.dotlottieplayerwasm_audio_volume(this.__wbg_ptr)}background_a(){return s.dotlottieplayerwasm_background_a(this.__wbg_ptr)}background_b(){return s.dotlottieplayerwasm_background_b(this.__wbg_ptr)}background_g(){return s.dotlottieplayerwasm_background_g(this.__wbg_ptr)}background_r(){return s.dotlottieplayerwasm_background_r(this.__wbg_ptr)}clear_marker(){s.dotlottieplayerwasm_clear_marker(this.__wbg_ptr)}emit_on_loop(){s.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr)}get_slot_ids(){let t=s.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr);return M(t)}get_slot_str(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_slot_str(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}marker_names(){let t=s.dotlottieplayerwasm_marker_names(this.__wbg_ptr);return M(t)}set_autoplay(t){s.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr,t)}set_slot_str(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr,r,o,i,_)!==0}set_viewport(t,e,r,o){return s.dotlottieplayerwasm_set_viewport(this.__wbg_ptr,t,e,r,o)!==0}total_frames(){return s.dotlottieplayerwasm_total_frames(this.__wbg_ptr)}clear_segment(){return s.dotlottieplayerwasm_clear_segment(this.__wbg_ptr)!==0}current_frame(){return s.dotlottieplayerwasm_current_frame(this.__wbg_ptr)}get_slot_type(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_slot_type(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}get_slots_str(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_get_slots_str(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}get_transform(){let t=s.dotlottieplayerwasm_get_transform(this.__wbg_ptr);return M(t)}segment_start(){return s.dotlottieplayerwasm_segment_start(this.__wbg_ptr)}set_slots_str(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr,e,r)!==0}set_text_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr,r,o,i,_)!==0}set_transform(t){let e=W(t,s.__wbindgen_export_1),r=c;return s.dotlottieplayerwasm_set_transform(this.__wbg_ptr,e,r)!==0}sm_get_inputs(){let t=s.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr);return M(t)}sm_poll_event(){let t=s.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr);return M(t)}sm_post_click(t,e){s.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr,t,e)}animation_size(){let t=s.dotlottieplayerwasm_animation_size(this.__wbg_ptr);return M(t)}current_marker(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_current_marker(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}layout_align_x(){return s.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr)}layout_align_y(){return s.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr)}load_animation(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_load_animation(this.__wbg_ptr,e,r)!==0}loop_animation(){return s.dotlottieplayerwasm_loop_animation(this.__wbg_ptr)!==0}set_background(t,e,r,o){return s.dotlottieplayerwasm_set_background(this.__wbg_ptr,t,e,r,o)!==0}set_color_slot(t,e,r,o){let i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr,i,_,e,r,o)!==0}set_image_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr,r,o,i,_)!==0}set_loop_count(t){s.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr,t)}set_theme_data(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr,e,r)!==0}sm_reset_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;s.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr,e,r)}manifest_string(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_manifest_string(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}set_scalar_slot(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr,r,o,e)!==0}set_vector_slot(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr,o,i,e,r)!==0}setup_sw_target(t,e){return s.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr,t,e)!==0}get_pixel_buffer(){let t=s.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr);return M(t)}set_audio_volume(t){s.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr,t)}sm_current_state(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_sm_current_state(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}state_machine_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_state_machine_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}get_state_machine(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_get_state_machine(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}set_position_slot(t,e,r){let o=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;return s.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr,o,i,e,r)!==0}current_loop_count(){return s.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr)>>>0}set_asset_resolver(t){s.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr,H(t)?0:w(t))}sm_framework_setup(){let t=s.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr);return M(t)}sm_post_pointer_up(t,e){s.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr,t,e)}state_machine_load(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr,e,r)!==0}load_dotlottie_data(t){let e=q(t,s.__wbindgen_export_1),r=c;return s.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr,e,r)!==0}sm_get_string_input(t){try{let o=s.__wbindgen_add_to_stack_pointer(-16),i=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;s.dotlottieplayerwasm_sm_get_string_input(o,this.__wbg_ptr,i,_);var e=u().getInt32(o+0,!0),r=u().getInt32(o+4,!0);let d;return e!==0&&(d=m(e,r).slice(),s.__wbindgen_export_3(e,r*1,1)),d}finally{s.__wbindgen_add_to_stack_pointer(16)}}sm_set_string_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=p(e,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;return s.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr,r,o,i,_)!==0}set_bezier_path_slot(t,e,r,o,i){let _=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),d=c,v=W(e,s.__wbindgen_export_1),f=c;var E=H(o)?0:W(o,s.__wbindgen_export_1),I=c,P=H(i)?0:W(i,s.__wbindgen_export_1),T=c;return s.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr,_,d,v,f,r,E,I,P,T)!==0}sm_get_boolean_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=s.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr,e,r);return o===16777215?void 0:o!==0}sm_get_numeric_input(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c,o=s.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr,e,r);return o===4294967297?void 0:o}sm_post_pointer_down(t,e){s.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr,t,e)}sm_post_pointer_exit(t,e){s.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr,t,e)}sm_post_pointer_move(t,e){s.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr,t,e)}sm_set_boolean_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr,r,o,e)!==0}sm_set_numeric_input(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr,r,o,e)!==0}state_machine_unload(){s.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr)}sm_post_pointer_enter(t,e){s.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr,t,e)}load_animation_from_id(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr,e,r)!==0}sm_poll_internal_event(){let t=s.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr);return M(t)}use_frame_interpolation(){return s.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr)!==0}reset_current_loop_count(){s.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr)}sm_override_current_state(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c;return s.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr,r,o,e)!==0}state_machine_load_from_id(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr,e,r)!==0}set_use_frame_interpolation(t){s.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr,t)}constructor(){let t=s.dotlottieplayerwasm_new();return this.__wbg_ptr=t>>>0,_t.register(this,this.__wbg_ptr,this),this}mode(){return s.dotlottieplayerwasm_mode(this.__wbg_ptr)}play(){return s.dotlottieplayerwasm_play(this.__wbg_ptr)!==0}stop(){return s.dotlottieplayerwasm_stop(this.__wbg_ptr)!==0}tick(t){return s.dotlottieplayerwasm_tick(this.__wbg_ptr,t)!==0}pause(){return s.dotlottieplayerwasm_pause(this.__wbg_ptr)!==0}speed(){return s.dotlottieplayerwasm_speed(this.__wbg_ptr)}width(){return s.dotlottieplayerwasm_width(this.__wbg_ptr)>>>0}height(){return s.dotlottieplayerwasm_height(this.__wbg_ptr)>>>0}render(){return s.dotlottieplayerwasm_render(this.__wbg_ptr)!==0}status(){return s.dotlottieplayerwasm_status(this.__wbg_ptr)}markers(){let t=s.dotlottieplayerwasm_markers(this.__wbg_ptr);return M(t)}sm_fire(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_sm_fire(this.__wbg_ptr,e,r)!==0}sm_stop(){return s.dotlottieplayerwasm_sm_stop(this.__wbg_ptr)!==0}sm_tick(t){return s.dotlottieplayerwasm_sm_tick(this.__wbg_ptr,t)!==0}autoplay(){return s.dotlottieplayerwasm_autoplay(this.__wbg_ptr)!==0}duration(){return s.dotlottieplayerwasm_duration(this.__wbg_ptr)}set_loop(t){s.dotlottieplayerwasm_set_loop(this.__wbg_ptr,t)}set_mode(t){s.dotlottieplayerwasm_set_mode(this.__wbg_ptr,t)}sm_start(t,e){let r=Ct(e,s.__wbindgen_export_1),o=c;return s.dotlottieplayerwasm_sm_start(this.__wbg_ptr,t,r,o)!==0}theme_id(){try{let r=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_theme_id(r,this.__wbg_ptr);var t=u().getInt32(r+0,!0),e=u().getInt32(r+4,!0);let o;return t!==0&&(o=m(t,e).slice(),s.__wbindgen_export_3(t,e*1,1)),o}finally{s.__wbindgen_add_to_stack_pointer(16)}}load_font(t,e){let r=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),o=c,i=q(e,s.__wbindgen_export_1),_=c;return s.dotlottieplayerwasm_load_font(this.__wbg_ptr,r,o,i,_)!==0}set_frame(t){return s.dotlottieplayerwasm_set_frame(this.__wbg_ptr,t)!==0}set_speed(t){s.dotlottieplayerwasm_set_speed(this.__wbg_ptr,t)}set_theme(t){let e=p(t,s.__wbindgen_export_1,s.__wbindgen_export_2),r=c;return s.dotlottieplayerwasm_set_theme(this.__wbg_ptr,e,r)!==0}sm_status(){let t,e;try{let i=s.__wbindgen_add_to_stack_pointer(-16);s.dotlottieplayerwasm_sm_status(i,this.__wbg_ptr);var r=u().getInt32(i+0,!0),o=u().getInt32(i+4,!0);return t=r,e=o,m(r,o)}finally{s.__wbindgen_add_to_stack_pointer(16),s.__wbindgen_export_3(t,e,1)}}};async function It(n,t){if(typeof Response=="function"&&n instanceof Response){if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,t)}catch(r){if(n.headers.get("Content-Type")!="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",r);else throw r}let e=await n.arrayBuffer();return await WebAssembly.instantiate(e,t)}else{let e=await WebAssembly.instantiate(n,t);return e instanceof WebAssembly.Instance?{instance:e,module:n}:e}}function Lt(){let n={};return n.wbg={},n.wbg.__wbg_buffer_609cc3eee51ed158=function(t){let e=h(t).buffer;return w(e)},n.wbg.__wbg_call_7cccdd69e0791ae2=function(){return S(function(t,e,r){let o=h(t).call(h(e),h(r));return w(o)},arguments)},n.wbg.__wbg_createObjectURL_6e98d2f9c7bd9764=function(){return S(function(t,e){let r=URL.createObjectURL(h(e)),o=p(r,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;u().setInt32(t+4,i,!0),u().setInt32(t+0,o,!0)},arguments)},n.wbg.__wbg_error_7534b8e9a36f1ab4=function(t,e){let r,o;try{r=t,o=e,console.error(m(t,e))}finally{s.__wbindgen_export_3(r,o,1)}},n.wbg.__wbg_length_a446193dc22c12f8=function(t){return h(t).length},n.wbg.__wbg_new_405e22f390576ce2=function(){let t=new Object;return w(t)},n.wbg.__wbg_new_78feb108b6472713=function(){let t=new Array;return w(t)},n.wbg.__wbg_new_8a6f238a6ece86ea=function(){let t=new Error;return w(t)},n.wbg.__wbg_new_a12002a7f91c75be=function(t){let e=new Uint8Array(h(t));return w(e)},n.wbg.__wbg_newwithbyteoffsetandlength_d97e637ebe145a9a=function(t,e,r){let o=new Uint8Array(h(t),e>>>0,r>>>0);return w(o)},n.wbg.__wbg_newwithlength_5a5efe313cfd59f1=function(t){let e=new Float32Array(t>>>0);return w(e)},n.wbg.__wbg_newwithsrc_20307ca7e8762a81=function(){return S(function(t,e){let r=new Audio(m(t,e));return w(r)},arguments)},n.wbg.__wbg_newwithu8arraysequenceandoptions_068570c487f69127=function(){return S(function(t,e){let r=new Blob(h(t),h(e));return w(r)},arguments)},n.wbg.__wbg_pause_b74c96d69f769518=function(){return S(function(t){h(t).pause()},arguments)},n.wbg.__wbg_play_f6ec5fc4e84b0d26=function(){return S(function(t){let e=h(t).play();return w(e)},arguments)},n.wbg.__wbg_push_737cfc8c1432c2c6=function(t,e){return h(t).push(h(e))},n.wbg.__wbg_revokeObjectURL_27267efebeb457c7=function(){return S(function(t,e){URL.revokeObjectURL(m(t,e))},arguments)},n.wbg.__wbg_set_65595bdd868b3009=function(t,e,r){h(t).set(h(e),r>>>0)},n.wbg.__wbg_set_bb8cecf6a62b9f46=function(){return S(function(t,e,r){return Reflect.set(h(t),h(e),h(r))},arguments)},n.wbg.__wbg_setcurrentTime_64727eddd3966512=function(t,e){h(t).currentTime=e},n.wbg.__wbg_setindex_4e73afdcd9bb95cd=function(t,e,r){h(t)[e>>>0]=r},n.wbg.__wbg_setmuted_e93fc48340c43e67=function(t,e){h(t).muted=e!==0},n.wbg.__wbg_setplaybackRate_f5c3b8896f82425e=function(t,e){h(t).playbackRate=e},n.wbg.__wbg_settype_39ed370d3edd403c=function(t,e,r){h(t).type=m(e,r)},n.wbg.__wbg_setvolume_3895e06a030ca4f7=function(t,e){h(t).volume=e},n.wbg.__wbg_stack_0ed75d68575b0f3c=function(t,e){let r=h(e).stack,o=p(r,s.__wbindgen_export_1,s.__wbindgen_export_2),i=c;u().setInt32(t+4,i,!0),u().setInt32(t+0,o,!0)},n.wbg.__wbindgen_is_null=function(t){return h(t)===null},n.wbg.__wbindgen_is_undefined=function(t){return h(t)===void 0},n.wbg.__wbindgen_memory=function(){let t=s.memory;return w(t)},n.wbg.__wbindgen_number_new=function(t){return w(t)},n.wbg.__wbindgen_object_drop_ref=function(t){M(t)},n.wbg.__wbindgen_string_get=function(t,e){let r=h(e),o=typeof r=="string"?r:void 0;var i=H(o)?0:p(o,s.__wbindgen_export_1,s.__wbindgen_export_2),_=c;u().setInt32(t+4,_,!0),u().setInt32(t+0,i,!0)},n.wbg.__wbindgen_string_new=function(t,e){let r=m(t,e);return w(r)},n.wbg.__wbindgen_throw=function(t,e){throw new Error(m(t,e))},n}function St(n,t){return s=n.exports,lt.__wbindgen_wasm_module=t,A=null,z=null,B=null,s}async function lt(n){if(s!==void 0)return s;if(typeof n<"u"&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),typeof n>"u")throw new Error("WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().");let t=Lt();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));let{instance:e,module:r}=await It(await n,t);return St(e,r)}var pt=lt;var j=class{constructor(){l(this,"_eventListeners",new Map)}addEventListener(t,e){let r=this._eventListeners.get(t);r||(r=new Set,this._eventListeners.set(t,r)),r.add(e)}removeEventListener(t,e){let r=this._eventListeners.get(t);r&&(e?(r.delete(e),r.size===0&&this._eventListeners.delete(t)):this._eventListeners.delete(t))}dispatch(t){this._eventListeners.get(t.type)?.forEach(r=>r(t))}removeAllEventListeners(){this._eventListeners.clear()}};var b=class b{static _initializeObserver(){if(b._observer)return;let t=e=>{e.forEach(r=>{let o=b._observedCanvases.get(r.target);o&&(r.isIntersecting?o.unfreeze():o.freeze())})};b._observer=new IntersectionObserver(t,{threshold:0})}static observe(t,e){b._initializeObserver(),!b._observedCanvases.has(t)&&(b._observedCanvases.set(t,e),b._observer?.observe(t))}static unobserve(t){b._observer?.unobserve(t),b._observedCanvases.delete(t),b._observedCanvases.size===0&&(b._observer?.disconnect(),b._observer=null)}};l(b,"_observer",null),l(b,"_observedCanvases",new Map);var k=b;var g=class g{static _initializeObserver(){if(g._observer)return;let t=e=>{e.forEach(r=>{let o=g._observedCanvases.get(r.target);if(!o)return;let[i,_]=o;clearTimeout(_);let d=setTimeout(()=>{i.resize()},100);g._observedCanvases.set(r.target,[i,d])})};g._observer=new ResizeObserver(t)}static observe(t,e){g._initializeObserver(),!g._observedCanvases.has(t)&&(g._observedCanvases.set(t,[e,0]),g._observer?.observe(t))}static unobserve(t){let e=g._observedCanvases.get(t);if(e){let r=e[1];r&&clearTimeout(r)}g._observer?.unobserve(t),g._observedCanvases.delete(t),!g._observedCanvases.size&&g._observer&&(g._observer.disconnect(),g._observer=null)}};l(g,"_observer",null),l(g,"_observedCanvases",new Map);var R=g;function xt(n){return/^#([\\da-f]{6}|[\\da-f]{8})$/iu.test(n)}function ut(n){if(!xt(n))return[0,0,0,0];let t=n.replace("#","");t=t.length===6?`${t}ff`:t;let e=parseInt(t.slice(0,2),16)/255,r=parseInt(t.slice(2,4),16)/255,o=parseInt(t.slice(4,6),16)/255,i=parseInt(t.slice(6,8),16)/255;return[e,r,o,i]}function tt(n){if(n.byteLength<4)return!1;let t=new Uint8Array(n.slice(0,N.byteLength));for(let e=0;e<N.length;e+=1)if(N[e]!==t[e])return!1;return!0}function kt(n){return ot.every(t=>Object.hasOwn(n,t))}function et(n){return typeof n=="string"?/^\\s*\\{/u.test(n)&&/\\}\\s*$/u.test(n):kt(n)}function nt(){return 1+((y?window.devicePixelRatio:1)-1)*it}function V(n){if(typeof n.checkVisibility=="function"&&!n.checkVisibility())return!1;let t=n.getBoundingClientRect(),e=window.innerHeight||document.documentElement.clientHeight,r=window.innerWidth||document.documentElement.clientWidth;return!(t.bottom<0||t.top>e||t.right<0||t.left>r)}function F(n){let t=n.target;if(t instanceof HTMLCanvasElement){let e=t.getBoundingClientRect();if(e.width===0||e.height===0||t.width===0||t.height===0)return null;let r=t.width/e.width,o=t.height/e.height,i=(n.clientX-e.left)*r,_=(n.clientY-e.top)*o;return!Number.isFinite(i)||!Number.isFinite(_)||Number.isNaN(i)||Number.isNaN(_)?null:{x:i,y:_}}return null}function Rt(n){return new Promise((t,e)=>{let r=new FileReader;r.onerror=()=>e(r.error??new Error("Failed to read image slot source")),r.onload=()=>t(r.result),r.readAsDataURL(n)})}async function ht(n){if(!/^https?:\\/\\//i.test(n))return n;let t=await fetch(n);if(!t.ok)throw new Error(`Failed to fetch image slot source from URL: ${n}. ${t.status}: ${t.statusText}`);return Rt(await t.blob())}function mt(n){let t=n.replace("OpenUrl: ",""),e=t.indexOf(" | Target: "),r,o;e===-1?(r=t,o="_blank"):(r=t.substring(0,e),o=t.substring(e+11)),window.open(r,o)}function gt(n,t,e){let r=null,o=t,i=e;async function _(f){await n({module_or_path:f})}async function d(f){let E=await fetch(f);if(!E.ok)throw new Error(`fetch ${f} responded with ${E.status} ${E.statusText}`);let I=await E.arrayBuffer();await n({module_or_path:I})}async function v(f,E){try{return await f(E),null}catch(I){return I}}return{load(){if(!r){let f=o,E=null;E=(async()=>{let I=await v(_,f);if(!I)return;console.warn(`Primary WASM load failed from ${f}: ${I.message}`);let P=null;if(i!==null){if(console.warn(`Attempting to load WASM from backup URL: ${i}`),P=await v(_,i),!P)return;console.warn(`Backup WASM load failed from ${i}: ${P.message}`)}console.warn("Retrying WASM load with buffered instantiation");let T=await v(d,f);if(T&&(console.warn(`Buffered WASM load from ${f} failed: ${T.message}`),!(i!==null&&(T=await v(d,i),!T))))throw console.error(`Primary WASM URL failed: ${I.message}`),P&&console.error(`Backup WASM URL failed: ${P.message}`),console.error(`Buffered fallback failed: ${T.message}`),r===E&&(r=null),new Error("WASM loading failed from all sources.")})(),r=E}return r},setWasmUrl(f){if(typeof f!="string"||f.trim()==="")throw new TypeError("setWasmUrl() expects a non-empty URL string");i=null,f!==o&&(o=f,r=null)}}}var ft=null;function K(){return ft??(ft=gt(pt,`https://cdn.jsdelivr.net/npm/${Q}@${Z}/dist/dotlottie-player.wasm`,`https://unpkg.com/${Q}@${Z}/dist/dotlottie-player.wasm`)),ft}var rt=n=>{switch(n){case"reverse":return x.Reverse;case"bounce":return x.Bounce;case"reverse-bounce":return x.ReverseBounce;default:return x.Forward}},wt=n=>{switch(n){case x.Reverse:return"reverse";case x.Bounce:return"bounce";case x.ReverseBounce:return"reverse-bounce";default:return"forward"}},Pt=n=>{switch(n){case"contain":return"contain";case"cover":return"cover";case"fill":return"fill";case"fit-height":return"fit-height";case"fit-width":return"fit-width";case"none":return"none";default:return"contain"}},O=class{constructor(t){l(this,"_canvas",null);l(this,"_pendingLoad",null);l(this,"_srcFetchAbort",null);l(this,"_context",null);l(this,"_eventManager");l(this,"_animationFrameId",null);l(this,"_frameManager");l(this,"_boundAnimationLoop");l(this,"_dotLottieCore",null);l(this,"_stateMachineId","");l(this,"_themeId","");l(this,"_animationId","");l(this,"_stateMachineConfig",null);l(this,"_isStateMachineRunning",!1);l(this,"_renderConfig",{});l(this,"_isFrozen",!1);l(this,"_backgroundColor",null);l(this,"_volume",1);l(this,"_lastFrameTime",null);l(this,"_boundOnClick",null);l(this,"_boundOnPointerUp",null);l(this,"_boundOnPointerDown",null);l(this,"_boundOnPointerMove",null);l(this,"_boundOnPointerEnter",null);l(this,"_boundOnPointerLeave",null);l(this,"_bufferMismatchCount",0);l(this,"_lastExpectedBufferSize",0);l(this,"_cachedImageData",null);l(this,"_cachedImageDataBuffer",null);l(this,"_cachedImageDataByteOffset",0);l(this,"_marker","");l(this,"_segment",null);this._canvas=t.canvas??null,this._eventManager=new j,this._frameManager=new U,this._boundAnimationLoop=this._animationLoop.bind(this),this._renderConfig={...t.renderConfig,devicePixelRatio:t.renderConfig?.devicePixelRatio||nt(),freezeOnOffscreen:t.renderConfig?.freezeOnOffscreen??!0},t.volume!==void 0&&this.setVolume(t.volume);let e=null;t.src&&!t.data&&(this._srcFetchAbort=new AbortController,e=this._fetchData(t.src,this._srcFetchAbort.signal),e.catch(()=>{})),this._initWasm().then(()=>{this._dotLottieCore=this._createCore(),this._dotLottieCore.set_autoplay(t.autoplay??!1),this._dotLottieCore.set_loop(t.loop??!1),this._dotLottieCore.set_loop_count(t.loopCount??0),this._dotLottieCore.set_mode(rt(t.mode??"forward")),this._dotLottieCore.set_speed(t.speed??1),this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation??!0),t.segment&&t.segment.length===2&&(this._segment=[t.segment[0],t.segment[1]],this._dotLottieCore.set_segment(this._segment[0],this._segment[1])),this._marker=t.marker??"",this._marker&&this._dotLottieCore.set_marker(this._marker),this._dotLottieCore.set_layout(t.layout?.fit??"contain",t.layout?.align?.[0]??.5,t.layout?.align?.[1]??.5),this._applyAssetResolver(t.assetResolver??null),this._stateMachineId=t.stateMachineId??"",this._themeId=t.themeId??"",this._animationId=t.animationId??"",this._stateMachineConfig=t.stateMachineConfig??null,this._onCoreCreated(),this._eventManager.dispatch({type:"ready"}),t.data?this._canvas?this._loadFromData(t.data):this._pendingLoad={data:t.data}:t.src&&(this._canvas?this._loadFromSrc(t.src,e):this._pendingLoad={src:t.src,dataPromise:e}),t.backgroundColor&&this.setBackgroundColor(t.backgroundColor)}).catch(r=>{this._srcFetchAbort?.abort(),console.error("[dotlottie-web] Initialization failed:",r),this._eventManager.dispatch({type:"loadError",error:new Error(`Failed to load wasm module: ${r}`)})})}async _initWasm(){return K().load()}_createCore(){return new J}_onCoreCreated(){}_setupTarget(t,e){return this._dotLottieCore?this._dotLottieCore.setup_sw_target(t,e):!1}_drainPlayerEvents({skipFrame:t=!1}={}){if(this._dotLottieCore)for(;;){let e=this._dotLottieCore.poll_event();if(e==null)break;switch(e.type){case"Load":this._dotLottieCore.set_audio_volume(this._volume),setTimeout(()=>this._eventManager.dispatch({type:"load"}),0);break;case"LoadError":setTimeout(()=>this._eventManager.dispatch({type:"loadError",error:new Error("failed to load")}),0);break;case"Play":queueMicrotask(()=>this._eventManager.dispatch({type:"play"}));break;case"Pause":queueMicrotask(()=>this._eventManager.dispatch({type:"pause"}));break;case"Stop":queueMicrotask(()=>this._eventManager.dispatch({type:"stop"}));break;case"Frame":{let r=e.frameNo??0;t||queueMicrotask(()=>this._eventManager.dispatch({type:"frame",currentFrame:r}));break}case"Render":{let r=e.frameNo??0;t||queueMicrotask(()=>this._eventManager.dispatch({type:"render",currentFrame:r}));break}case"Loop":{let r=e.loopCount??0;queueMicrotask(()=>this._eventManager.dispatch({type:"loop",loopCount:r}));break}case"Complete":queueMicrotask(()=>this._eventManager.dispatch({type:"complete"}));break;default:break}}}_discardPlayerEvents(){for(;this._dotLottieCore?.poll_event()!=null;);}_drainSmEvents(){if(this._dotLottieCore){for(;;){let t=this._dotLottieCore.sm_poll_event();if(t==null)break;switch(t.type){case"Start":queueMicrotask(()=>{this._isStateMachineRunning=!0,this._eventManager.dispatch({type:"stateMachineStart"}),this._startAnimationLoop()});break;case"Stop":queueMicrotask(()=>{this._isStateMachineRunning=!1,this._eventManager.dispatch({type:"stateMachineStop"}),this._dotLottieCore?.status()!==C.Playing&&this._stopAnimationLoop()});break;case"CustomEvent":this._eventManager.dispatch({type:"stateMachineCustomEvent",eventName:t.message??""});break;case"BooleanInputChange":this._eventManager.dispatch({type:"stateMachineBooleanInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"NumericInputChange":this._eventManager.dispatch({type:"stateMachineNumericInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"StringInputChange":this._eventManager.dispatch({type:"stateMachineStringInputValueChange",inputName:t.name??"",newValue:t.newValue,oldValue:t.oldValue});break;case"InputFired":this._eventManager.dispatch({type:"stateMachineInputFired",inputName:t.name??""});break;case"Transition":this._eventManager.dispatch({type:"stateMachineTransition",fromState:t.previousState??"",toState:t.newState??""});break;case"StateEntered":this._eventManager.dispatch({type:"stateMachineStateEntered",state:t.state??""});break;case"StateExit":this._eventManager.dispatch({type:"stateMachineStateExit",state:t.state??""});break;case"Error":this._eventManager.dispatch({type:"stateMachineError",error:t.message??""});break;default:break}}for(;;){let t=this._dotLottieCore.sm_poll_internal_event();if(t==null)break;if(t.type==="Message"){let e=t.message??"";y&&e.startsWith("OpenUrl: ")?mt(e):this._eventManager.dispatch({type:"stateMachineInternalMessage",message:e})}}}}_dispatchError(t){console.error(t),this._eventManager.dispatch({type:"loadError",error:new Error(t)})}async _fetchData(t,e=null){let r=await fetch(t,{signal:e});if(!r.ok)throw new Error(`Failed to fetch animation data from URL: ${t}. ${r.status}: ${r.statusText}`);let o=await r.arrayBuffer();return tt(o)?o:new TextDecoder().decode(o)}_loadFromData(t){if(this._dotLottieCore===null)return;if(!this._canvas){console.warn("[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.");return}this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height);let e=!1;if(typeof t=="string"){if(e=this._dotLottieCore.load_animation(t),!e&&!et(t)){this._discardPlayerEvents(),this._dispatchError("Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format.");return}}else if(t instanceof ArrayBuffer){if(!tt(t)){this._dispatchError("Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format.");return}e=this._dotLottieCore.load_dotlottie_data(new Uint8Array(t)),e&&this._animationId&&this._dotLottieCore.animation_id()!==this._animationId&&(this._discardPlayerEvents(),e=this._dotLottieCore.load_animation_from_id(this._animationId))}else if(typeof t=="object"){if(!et(t)){this._dispatchError("Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format.");return}e=this._dotLottieCore.load_animation(JSON.stringify(t))}else{this._dispatchError(`Unsupported data type for animation data. Expected:\n          - string (Lottie JSON),\n          - ArrayBuffer (dotLottie),\n          - object (Lottie JSON).\n          Received: ${typeof t}`);return}if(e){if(this._renderConfig.quality!==void 0&&this._dotLottieCore.set_quality(this._renderConfig.quality),this._themeId&&this._dotLottieCore.set_theme(this._themeId),this._drainPlayerEvents({skipFrame:!!this._marker||!!this._segment}),this._marker&&this._dotLottieCore.set_marker(this._marker),this._segment){this._dotLottieCore.set_segment(this._segment[0],this._segment[1]);let r=wt(this._dotLottieCore.mode()),o=r==="reverse"||r==="reverse-bounce"?this._segment[1]:this._segment[0];this._dotLottieCore.set_frame(o)}setTimeout(()=>{this._eventManager.dispatch({type:"frame",currentFrame:this.currentFrame})},0),this._dotLottieCore.render(),this._drainPlayerEvents(),this._draw(),this._stateMachineId?this.stateMachineLoad(this._stateMachineId)&&this.stateMachineStart()&&this._startAnimationLoop():this._dotLottieCore.status()===C.Playing&&this._startAnimationLoop(),y&&this._canvas instanceof HTMLCanvasElement&&(this._renderConfig.freezeOnOffscreen&&(k.observe(this._canvas,this),V(this._canvas)||this.freeze()),this._renderConfig.autoResize&&R.observe(this._canvas,this))}else this._drainPlayerEvents()}_loadFromSrc(t,e){(e??this._fetchData(t)).then(r=>this._loadFromData(r)).catch(r=>this._dispatchError(`Failed to load animation data from URL: ${t}. ${r}`))}get buffer(){return this._dotLottieCore?this._dotLottieCore.get_pixel_buffer():null}get activeAnimationId(){return this._dotLottieCore?.animation_id()??void 0}get activeThemeId(){return this._dotLottieCore?.theme_id()??void 0}get layout(){if(this._dotLottieCore)return{align:[this._dotLottieCore.layout_align_x(),this._dotLottieCore.layout_align_y()],fit:Pt(this._dotLottieCore.layout_fit())}}get marker(){return this._dotLottieCore?.current_marker()??""}get manifest(){try{let t=this._dotLottieCore?.manifest_string();if(this._dotLottieCore===null||!t)return null;let e=JSON.parse(t);return Object.keys(e).length===0?null:e}catch{return null}}get renderConfig(){return this._renderConfig}get segment(){if(this._dotLottieCore)return[this._dotLottieCore.segment_start(),this._dotLottieCore.segment_end()]}get loop(){return this._dotLottieCore?.loop_animation()??!1}get mode(){return this._dotLottieCore?wt(this._dotLottieCore.mode()):"forward"}get isFrozen(){return this._isFrozen}get isStateMachineRunning(){return this._isStateMachineRunning}get backgroundColor(){return this._backgroundColor??""}get autoplay(){return this._dotLottieCore?.autoplay()??!1}get useFrameInterpolation(){return this._dotLottieCore?.use_frame_interpolation()??!1}get speed(){return this._dotLottieCore?.speed()??0}get volume(){return this._volume}get isReady(){return this._dotLottieCore!==null}get isLoaded(){return(this._dotLottieCore?.status()??C.Idle)!==C.Idle}get isPlaying(){return this._dotLottieCore?.status()===C.Playing}get isPaused(){return this._dotLottieCore?.status()===C.Paused}get isStopped(){return this._dotLottieCore?.status()===C.Stopped}get currentFrame(){return this._dotLottieCore?Math.round(this._dotLottieCore.current_frame()*100)/100:0}get loopCount(){return this._dotLottieCore?.current_loop_count()??0}get totalFrames(){return this._dotLottieCore?.total_frames()??0}get duration(){return(this._dotLottieCore?.duration()??0)/1e3}get canvas(){return this._canvas}load(t){this._dotLottieCore!==null&&(this._stopAnimationLoop(),this._cleanupCanvas(),this._isFrozen=!1,this._dotLottieCore.set_autoplay(t.autoplay??!1),this._dotLottieCore.set_loop(t.loop??!1),this._dotLottieCore.set_loop_count(t.loopCount??0),this._dotLottieCore.set_mode(rt(t.mode??"forward")),this._dotLottieCore.set_speed(t.speed??1),this._dotLottieCore.set_use_frame_interpolation(t.useFrameInterpolation??!0),t.segment&&t.segment.length===2?(this._segment=[t.segment[0],t.segment[1]],this._dotLottieCore.set_segment(this._segment[0],this._segment[1])):(this._segment=null,this._dotLottieCore.clear_segment()),this._marker=t.marker??"",this._marker?this._dotLottieCore.set_marker(this._marker):this._dotLottieCore.clear_marker(),this._themeId=t.themeId??"",this._animationId=t.animationId??"",this._dotLottieCore.set_layout(t.layout?.fit??"contain",t.layout?.align?.[0]??.5,t.layout?.align?.[1]??.5),this._applyAssetResolver(t.assetResolver??null),t.data?this._canvas?this._loadFromData(t.data):this._pendingLoad={data:t.data}:t.src&&(this._canvas?this._loadFromSrc(t.src):this._pendingLoad={src:t.src}),t.backgroundColor&&this.setBackgroundColor(t.backgroundColor))}_draw(){if(this._dotLottieCore===null||this._canvas===null||(!this._context&&"getContext"in this._canvas&&typeof this._canvas.getContext=="function"&&(!y||typeof HTMLCanvasElement<"u"&&this._canvas instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&this._canvas instanceof OffscreenCanvas)&&(this._context=this._canvas.getContext("2d")),!this._context))return;let t=this._dotLottieCore.get_pixel_buffer(),e=this._canvas.width,r=this._canvas.height,o=e*r*at;if(t.byteLength!==o){this._lastExpectedBufferSize===o?this._bufferMismatchCount+=1:(this._bufferMismatchCount=1,this._lastExpectedBufferSize=o),this._bufferMismatchCount===10&&console.warn(`[dotlottie-web] Persistent buffer size mismatch detected. Expected ${o} bytes for canvas ${e}x${r}, but got ${t.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`);return}this._bufferMismatchCount=0,this._lastExpectedBufferSize=o;let i=this._cachedImageData;if(!(i!==null&&i.width===e&&i.height===r&&i.data.byteLength===o&&this._cachedImageDataBuffer===t.buffer&&this._cachedImageDataByteOffset===t.byteOffset)){if(typeof ImageData>"u")this._cachedImageData=this._context.createImageData(e,r);else{let d=new Uint8ClampedArray(t.buffer,t.byteOffset,t.byteLength);this._cachedImageData=new ImageData(d,e,r)}this._cachedImageDataBuffer=t.buffer,this._cachedImageDataByteOffset=t.byteOffset}if(typeof ImageData>"u"){let d=new Uint8ClampedArray(t.buffer,t.byteOffset,t.byteLength);this._cachedImageData.data.set(d)}this._context.putImageData(this._cachedImageData,0,0)}_cleanupCanvas(){this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&(k.unobserve(this._canvas),R.unobserve(this._canvas),this._cleanupStateMachineListeners())}_initializeCanvas(){this._setupRendererOnCanvas(),this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&this.isLoaded&&(this._renderConfig.freezeOnOffscreen&&(k.observe(this._canvas,this),V(this._canvas)||this.freeze()),this._renderConfig.autoResize&&R.observe(this._canvas,this),this._isStateMachineRunning&&this._setupStateMachineListeners()),this._canvas&&this._dotLottieCore&&this.isLoaded&&this._setupTarget(this._canvas.width,this._canvas.height)&&(this._dotLottieCore.render(),this._draw())}_setupRendererOnCanvas(){this._context=null}_stopAnimationLoop(){this._animationFrameId!==null&&(this._frameManager.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null),this._lastFrameTime=null}_startAnimationLoop(){this._animationFrameId===null&&this._dotLottieCore&&!this._isFrozen&&(this._dotLottieCore.status()===C.Playing||this._isStateMachineRunning)&&(this._animationFrameId=this._frameManager.requestAnimationFrame(this._boundAnimationLoop))}_animationLoop(t){if(this._dotLottieCore===null){this._stopAnimationLoop();return}if(this._dotLottieCore.status()!==C.Playing&&!this._isStateMachineRunning){this._stopAnimationLoop();return}try{let e=this._lastFrameTime!==null?t-this._lastFrameTime:0;this._lastFrameTime=t;let r=this._isStateMachineRunning?this._dotLottieCore.sm_tick(e):this._dotLottieCore.tick(e);this._isStateMachineRunning?this._drainSmEvents():this._drainPlayerEvents(),r&&this._draw(),this._animationFrameId=this._frameManager.requestAnimationFrame(this._boundAnimationLoop)}catch(e){console.error("Error in animation frame:",e),this._eventManager.dispatch({type:"renderError",error:e}),e instanceof WebAssembly.RuntimeError&&this.destroy()}}play(){if(this._dotLottieCore===null||!this.isLoaded)return;this._stopAnimationLoop();let t=this._dotLottieCore.play();this._drainPlayerEvents(),(t||this._dotLottieCore.status()===C.Playing)&&(this._isFrozen=!1,this._startAnimationLoop()),this._canvas&&y&&this._canvas instanceof HTMLCanvasElement&&this._renderConfig.freezeOnOffscreen&&!V(this._canvas)&&this.freeze()}pause(){this._dotLottieCore!==null&&(this._dotLottieCore.pause(),this._drainPlayerEvents(),this._stopAnimationLoop())}stop(){if(this._dotLottieCore===null)return;let t=this._dotLottieCore.stop();this._drainPlayerEvents(),this._stopAnimationLoop(),t&&(this._eventManager.dispatch({type:"frame",currentFrame:this.currentFrame}),this._dotLottieCore.render(),this._draw())}setFrame(t){if(this._dotLottieCore===null)return;if(this._dotLottieCore.set_frame(t)){let r=this._dotLottieCore.render();this._drainPlayerEvents(),r&&this._draw()}}setSpeed(t){this._dotLottieCore!==null&&this._dotLottieCore.set_speed(t)}setVolume(t){Number.isNaN(t)||(this._volume=Math.min(Math.max(t,0),1),this._dotLottieCore?.set_audio_volume(this._volume))}setBackgroundColor(t){if(this._dotLottieCore!==null){if(y&&this._canvas instanceof HTMLCanvasElement)this._canvas.style.backgroundColor=t;else{let[e,r,o,i]=ut(t);this._dotLottieCore.set_background(e,r,o,i)}this._backgroundColor=t}}setLoop(t){this._dotLottieCore!==null&&this._dotLottieCore.set_loop(t)}setLoopCount(t){this._dotLottieCore!==null&&this._dotLottieCore.set_loop_count(t)}setUseFrameInterpolation(t){this._dotLottieCore!==null&&this._dotLottieCore.set_use_frame_interpolation(t)}_applyAssetResolver(t){if(this._dotLottieCore!==null){if(t===null){this._dotLottieCore.set_asset_resolver(null);return}this._dotLottieCore.set_asset_resolver(e=>{try{return t(e)??null}catch(r){return console.error(`[dotlottie-web] assetResolver threw for "${e}":`,r),null}})}}addEventListener(t,e){this._eventManager.addEventListener(t,e)}removeEventListener(t,e){this._eventManager.removeEventListener(t,e)}destroy(){this._stopAnimationLoop(),this._isStateMachineRunning=!1,this._cleanupCanvas(),this._srcFetchAbort?.abort(),this._srcFetchAbort=null,this._pendingLoad=null;let t=this._dotLottieCore;if(this._dotLottieCore=null,this._context=null,t)try{t.free()}catch(e){console.warn("[dotlottie-web] Error freeing wasm core during destroy:",e)}this._eventManager.dispatch({type:"destroy"}),this._eventManager.removeAllEventListeners(),this._cleanupStateMachineListeners()}freeze(){this._animationFrameId!==null&&(this._stopAnimationLoop(),this._isFrozen=!0,this._eventManager.dispatch({type:"freeze"}))}unfreeze(){this._animationFrameId===null&&(this._isFrozen=!1,this._eventManager.dispatch({type:"unfreeze"}),this._startAnimationLoop())}_syncCanvasSize(){if(!(y&&this._canvas instanceof HTMLCanvasElement))return;let t=this._renderConfig.devicePixelRatio||window.devicePixelRatio||1,{height:e,width:r}=this._canvas.getBoundingClientRect();e!==0&&r!==0&&(this._canvas.width=r*t,this._canvas.height=e*t)}resize(){if(!this._dotLottieCore||!this.isLoaded||!this._canvas)return;this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height)&&(this._dotLottieCore.render(),this._draw())}setCanvas(t){if(!(!t||this._canvas===t)&&(this._canvas&&this._cleanupCanvas(),this._canvas=t,this._initializeCanvas(),this._pendingLoad)){let e=this._pendingLoad;this._pendingLoad=null,e.data?this._loadFromData(e.data):e.src&&this._loadFromSrc(e.src,e.dataPromise)}}setTransform(t){if(!this._dotLottieCore)return!1;let e=this._dotLottieCore.set_transform(new Float32Array(t));return e&&this._dotLottieCore.render()&&this._draw(),e}getTransform(){if(!this._dotLottieCore)return;let t=this._dotLottieCore.get_transform();return Array.from(t)}setSegment(t,e){this._dotLottieCore!==null&&(this._segment=[t,e],this._dotLottieCore.set_segment(t,e))}resetSegment(){this._dotLottieCore!==null&&(this._segment=null,this._dotLottieCore.clear_segment())}setMode(t){this._dotLottieCore!==null&&this._dotLottieCore.set_mode(rt(t))}setRenderConfig(t){let{devicePixelRatio:e,freezeOnOffscreen:r,quality:o,...i}=t;this._renderConfig={...this._renderConfig,...i,devicePixelRatio:e||nt(),freezeOnOffscreen:r??!0,...o!==void 0&&{quality:o}},o!==void 0&&this._dotLottieCore&&this._dotLottieCore.set_quality(o),y&&this._canvas instanceof HTMLCanvasElement&&(this._renderConfig.autoResize?R.observe(this._canvas,this):R.unobserve(this._canvas),this._renderConfig.freezeOnOffscreen?(k.observe(this._canvas,this),V(this._canvas)||this.freeze()):(k.unobserve(this._canvas),this._isFrozen&&this.unfreeze()))}loadAnimation(t){if(this._dotLottieCore===null||this._dotLottieCore.animation_id()===t||!this._canvas)return;this._syncCanvasSize(),this._setupTarget(this._canvas.width,this._canvas.height),this._dotLottieCore.load_animation_from_id(t)?(this._renderConfig.quality!==void 0&&this._dotLottieCore.set_quality(this._renderConfig.quality),this._drainPlayerEvents(),this._dotLottieCore.render(),this._draw()):this._dispatchError(`Failed to load animation with id: ${t}`)}setMarker(t){if(this._dotLottieCore===null)return;this.markers().some(o=>o.name===t)?(this._marker=t,this._dotLottieCore.set_marker(t)):(this._marker="",this._segment=null,this._dotLottieCore.clear_marker(),this._dotLottieCore.clear_segment())}markers(){let t=this._dotLottieCore?.markers();return t&&Array.isArray(t)?t:[]}setTheme(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.set_theme(t);return e&&(this._dotLottieCore.render(),this._draw()),e}resetTheme(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.reset_theme();return t&&(this._dotLottieCore.render(),this._draw()),t}setThemeData(t){if(this._dotLottieCore===null)return!1;let e=typeof t=="string"?t:JSON.stringify(t),r=this._dotLottieCore.set_theme_data(e);return r&&(this._dotLottieCore.render(),this._draw()),r}setSlots(t){this._dotLottieCore!==null&&this._dotLottieCore.set_slots_str(JSON.stringify(t))&&(this._dotLottieCore.render(),this._draw())}_isKeyframeArray(t){return Array.isArray(t)&&t.length>0&&typeof t[0]=="object"&&t[0]!==null&&"t"in t[0]&&"s"in t[0]}getSlotIds(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.get_slot_ids();return Array.isArray(t)?t:[]}getSlotType(t){if(!this._dotLottieCore)return;let e=this._dotLottieCore.get_slot_type(t);if(e)return e}getSlot(t){if(!this._dotLottieCore)return;let e=this._dotLottieCore.get_slot_str(t);if(e)try{return JSON.parse(e)}catch{return}}getSlots(){if(!this._dotLottieCore)return{};try{return JSON.parse(this._dotLottieCore.get_slots_str())}catch{return{}}}setColorSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._isKeyframeArray(e),o=JSON.stringify({a:r?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setScalarSlot(t,e){if(this._dotLottieCore===null)return!1;let o=JSON.stringify({a:typeof e!="number"?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setVectorSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._isKeyframeArray(e),o=JSON.stringify({a:r?1:0,k:e}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setGradientSlot(t,e,r){if(this._dotLottieCore===null)return!1;let o=this._isKeyframeArray(e),i=JSON.stringify({k:{a:o?1:0,k:e},p:r}),_=this._dotLottieCore.set_slot_str(t,i);return this._dotLottieCore.render(),this._draw(),_}setBezierPathSlot(t,e){if(this._dotLottieCore===null)return!1;let r=_=>{let d=_.v.map(()=>[0,0]);return{i:_.i??d,o:_.o??d,v:_.v,c:_.c??!1}},o=Array.isArray(e)?JSON.stringify({a:1,k:e.map(_=>({..._,s:[r(_.s)]}))}):JSON.stringify({a:0,k:r(e)}),i=this._dotLottieCore.set_slot_str(t,o);return this._dotLottieCore.render(),this._draw(),i}setTextSlot(t,e){if(this._dotLottieCore===null)return!1;let r=this._dotLottieCore.get_slot_str(t),o=e;if(r){let d=JSON.parse(r);if(d&&"k"in d&&Array.isArray(d.k)){let v=d.k[0];"s"in v&&typeof v.s=="object"&&(o={...v.s,...e})}}let i=JSON.stringify({a:0,k:[{t:0,s:o}]}),_=this._dotLottieCore.set_slot_str(t,i);return this._dotLottieCore.render(),this._draw(),_}async setImageSlot(t,e){if(this._dotLottieCore===null)return!1;let r=await ht(e);if(this._dotLottieCore===null)return!1;let o=this._dotLottieCore.set_image_slot(t,r);return this._dotLottieCore.render(),this._draw(),o}resetSlot(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.reset_slot(t);return this._dotLottieCore.render(),this._draw(),e}clearSlot(t){if(this._dotLottieCore===null)return!1;let e=this._dotLottieCore.clear_slot(t);return this._dotLottieCore.render(),this._draw(),e}resetSlots(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.reset_slots();return this._dotLottieCore.render(),this._draw(),t}clearSlots(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.clear_slots();return this._dotLottieCore.render(),this._draw(),t}setLayout(t){this._dotLottieCore!==null&&this._dotLottieCore.set_layout(t.fit??"contain",t.align?.[0]??.5,t.align?.[1]??.5)}setViewport(t,e,r,o){return this._dotLottieCore===null?!1:this._dotLottieCore.set_viewport(t,e,r,o)}static setWasmUrl(t){K().setWasmUrl(t)}static preload(){return K().load()}static async registerFont(t,e){try{await K().load();let r;if(typeof e=="string"){let i=await fetch(e);if(!i.ok)return console.error(`Failed to fetch font from URL: ${e}. Status: ${i.status}`),!1;r=new Uint8Array(await i.arrayBuffer())}else e instanceof Uint8Array?r=e:r=new Uint8Array(e);let o=dt(t,r);return o||console.error(`Failed to register font "${t}". Font data may be invalid.`),o}catch(r){return console.error(`Error registering font "${t}":`,r),!1}}animationSize(){let t=this._dotLottieCore?.animation_size();return{width:t?.[0]??0,height:t?.[1]??0}}stateMachineLoad(t){return this._dotLottieCore?this._dotLottieCore.state_machine_load_from_id(t):!1}stateMachineLoadData(t){return this._dotLottieCore?this._dotLottieCore.state_machine_load(t):!1}stateMachineSetConfig(t){this._stateMachineConfig=t}stateMachineStart(){if(this._dotLottieCore===null)return!1;let t=this._dotLottieCore.sm_start(this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction??!0,this._stateMachineConfig?.openUrlPolicy?.whitelist??[]);return this._drainSmEvents(),t&&(this._isStateMachineRunning=!0,this._setupStateMachineListeners(),this._startAnimationLoop()),t}stateMachineStop(){if(!this._dotLottieCore)return!1;let t=this._dotLottieCore.sm_stop();return this._drainSmEvents(),t&&(this._isStateMachineRunning=!1,this._cleanupStateMachineListeners(),this._dotLottieCore.status()!==C.Playing&&this._stopAnimationLoop()),t}stateMachineGetStatus(){return this._dotLottieCore?.sm_status()??""}stateMachineGetCurrentState(){return this._dotLottieCore?.sm_current_state()??""}stateMachineGetActiveId(){return this._dotLottieCore?.state_machine_id()??""}stateMachineOverrideState(t,e=!1){return this._dotLottieCore?.sm_override_current_state(t,e)??!1}stateMachineSetSeed(t){return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(t)))??!1}stateMachineGet(t){return this._dotLottieCore?.get_state_machine(t)??""}stateMachineGetListeners(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.sm_framework_setup();return Array.isArray(t)?t:[]}stateMachineSetBooleanInput(t,e){return this._dotLottieCore?.sm_set_boolean_input(t,e)??!1}stateMachineSetNumericInput(t,e){return this._dotLottieCore?.sm_set_numeric_input(t,e)??!1}stateMachineSetStringInput(t,e){return this._dotLottieCore?.sm_set_string_input(t,e)??!1}stateMachineGetBooleanInput(t){return this._dotLottieCore?.sm_get_boolean_input(t)??void 0}stateMachineGetNumericInput(t){return this._dotLottieCore?.sm_get_numeric_input(t)??void 0}stateMachineGetStringInput(t){return this._dotLottieCore?.sm_get_string_input(t)??void 0}stateMachineGetInputs(){if(!this._dotLottieCore)return[];let t=this._dotLottieCore.sm_get_inputs();return Array.isArray(t)?t:[]}stateMachineResetInput(t){this._dotLottieCore?.sm_reset_input(t)}stateMachineFireEvent(t){this._dotLottieCore?.sm_fire(t)}stateMachinePostClickEvent(t,e){this._dotLottieCore?.sm_post_click(t,e)}stateMachinePostPointerUpEvent(t,e){this._dotLottieCore?.sm_post_pointer_up(t,e)}stateMachinePostPointerDownEvent(t,e){this._dotLottieCore?.sm_post_pointer_down(t,e)}stateMachinePostPointerMoveEvent(t,e){this._dotLottieCore?.sm_post_pointer_move(t,e)}stateMachinePostPointerEnterEvent(t,e){this._dotLottieCore?.sm_post_pointer_enter(t,e)}stateMachinePostPointerExitEvent(t,e){this._dotLottieCore?.sm_post_pointer_exit(t,e)}_onClick(t){let e=F(t);e&&this.stateMachinePostClickEvent(e.x,e.y)}_onPointerUp(t){let e=F(t);e&&this.stateMachinePostPointerUpEvent(e.x,e.y)}_onPointerDown(t){let e=F(t);e&&this.stateMachinePostPointerDownEvent(e.x,e.y)}_onPointerMove(t){let e=F(t);e&&this.stateMachinePostPointerMoveEvent(e.x,e.y)}_onPointerEnter(t){let e=F(t);e&&this.stateMachinePostPointerEnterEvent(e.x,e.y)}_onPointerLeave(t){let e=F(t);e&&this.stateMachinePostPointerExitEvent(e.x,e.y)}_setupStateMachineListeners(){if(y&&this._canvas instanceof HTMLCanvasElement&&this._dotLottieCore!==null&&this.isLoaded){let t=this.stateMachineGetListeners();this._cleanupStateMachineListeners(),t.includes("Click")&&(this._boundOnClick=this._onClick.bind(this),this._canvas.addEventListener("click",this._boundOnClick)),t.includes("PointerUp")&&(this._boundOnPointerUp=this._onPointerUp.bind(this),this._canvas.addEventListener("pointerup",this._boundOnPointerUp)),t.includes("PointerDown")&&(this._boundOnPointerDown=this._onPointerDown.bind(this),this._canvas.addEventListener("pointerdown",this._boundOnPointerDown)),t.includes("PointerMove")&&(this._boundOnPointerMove=this._onPointerMove.bind(this),this._canvas.addEventListener("pointermove",this._boundOnPointerMove)),t.includes("PointerEnter")&&(this._boundOnPointerEnter=this._onPointerEnter.bind(this),this._canvas.addEventListener("pointerenter",this._boundOnPointerEnter)),t.includes("PointerExit")&&(this._boundOnPointerLeave=this._onPointerLeave.bind(this),this._canvas.addEventListener("pointerleave",this._boundOnPointerLeave))}}_cleanupStateMachineListeners(){y&&this._canvas instanceof HTMLCanvasElement&&(this._boundOnClick&&(this._canvas.removeEventListener("click",this._boundOnClick),this._boundOnClick=null),this._boundOnPointerUp&&(this._canvas.removeEventListener("pointerup",this._boundOnPointerUp),this._boundOnPointerUp=null),this._boundOnPointerDown&&(this._canvas.removeEventListener("pointerdown",this._boundOnPointerDown),this._boundOnPointerDown=null),this._boundOnPointerMove&&(this._canvas.removeEventListener("pointermove",this._boundOnPointerMove),this._boundOnPointerMove=null),this._boundOnPointerEnter&&(this._canvas.removeEventListener("pointerenter",this._boundOnPointerEnter),this._boundOnPointerEnter=null),this._boundOnPointerLeave&&(this._canvas.removeEventListener("pointerleave",this._boundOnPointerLeave),this._boundOnPointerLeave=null))}};var a=new Map,Tt={ready:n=>t=>{let e={id:"",method:"onReady",result:{instanceId:n,event:t}};self.postMessage(e)},complete:n=>t=>{let e={id:"",method:"onComplete",result:{instanceId:n,event:t}};self.postMessage(e)},load:n=>t=>{let r={id:"",method:"onLoad",result:{instanceId:n,event:t}};self.postMessage(r)},loadError:n=>t=>{let r={id:"",method:"onLoadError",result:{instanceId:n,event:t}};self.postMessage(r)},renderError:n=>t=>{let r={id:"",method:"onRenderError",result:{instanceId:n,event:t}};self.postMessage(r)},loop:n=>t=>{let r={id:"",method:"onLoop",result:{instanceId:n,event:t}};self.postMessage(r)},play:n=>t=>{let r={id:"",method:"onPlay",result:{instanceId:n,event:t}};self.postMessage(r)},pause:n=>t=>{let r={id:"",method:"onPause",result:{instanceId:n,event:t}};self.postMessage(r)},stop:n=>t=>{let r={id:"",method:"onStop",result:{instanceId:n,event:t}};self.postMessage(r)},frame:n=>t=>{let r={id:"",method:"onFrame",result:{instanceId:n,event:t}};self.postMessage(r)},render:n=>t=>{let r={id:"",method:"onRender",result:{instanceId:n,event:t}};self.postMessage(r)},freeze:n=>t=>{let r={id:"",method:"onFreeze",result:{instanceId:n,event:t}};self.postMessage(r)},unfreeze:n=>t=>{let r={id:"",method:"onUnfreeze",result:{instanceId:n,event:t}};self.postMessage(r)},destroy:n=>t=>{let r={id:"",method:"onDestroy",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStart:n=>t=>{let r={id:"",method:"onStateMachineStart",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStop:n=>t=>{let r={id:"",method:"onStateMachineStop",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineTransition:n=>t=>{let r={id:"",method:"onStateMachineTransition",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStateEntered:n=>t=>{let r={id:"",method:"onStateMachineStateEntered",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStateExit:n=>t=>{let r={id:"",method:"onStateMachineStateExit",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineCustomEvent:n=>t=>{let r={id:"",method:"onStateMachineCustomEvent",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineError:n=>t=>{let r={id:"",method:"onStateMachineError",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineBooleanInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineBooleanInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineNumericInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineNumericInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineStringInputValueChange:n=>t=>{let r={id:"",method:"onStateMachineStringInputValueChange",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineInputFired:n=>t=>{let r={id:"",method:"onStateMachineInputFired",result:{instanceId:n,event:t}};self.postMessage(r)},stateMachineInternalMessage:n=>t=>{let r={id:"",method:"onStateMachineInternalMessage",result:{instanceId:n,event:t}};self.postMessage(r)}},st={setTransform(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setTransform(n.params.transform)},getTransform(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getTransform()},getDotLottieInstanceState(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return{state:{loopCount:e.loopCount,isLoaded:e.isLoaded,isPaused:e.isPaused,isPlaying:e.isPlaying,isStopped:e.isStopped,isFrozen:e.isFrozen,loop:e.loop,mode:e.mode,speed:e.speed,volume:e.volume,currentFrame:e.currentFrame,totalFrames:e.totalFrames,duration:e.duration,useFrameInterpolation:e.useFrameInterpolation,renderConfig:e.renderConfig,marker:e.marker,backgroundColor:e.backgroundColor,markers:e.markers(),activeAnimationId:e.activeAnimationId,activeThemeId:e.activeThemeId,autoplay:e.autoplay,segment:e.segment,layout:e.layout,isReady:e.isReady,manifest:e.manifest}}},setLayout(n){let t=n.params.instanceId,e=n.params.layout,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLayout(e)},stateMachineGetListeners(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetListeners()},stateMachineStart(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineStart()},stateMachineStop(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineStop()},stateMachineLoad(n){let t=n.params.instanceId,e=n.params.stateMachineId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineLoad(e)},stateMachineLoadData(n){let t=n.params.instanceId,e=n.params.stateMachineData,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineLoadData(e)},stateMachinePostClickEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostClickEvent(e,r)},stateMachinePostPointerUpEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerUpEvent(e,r)},stateMachinePostPointerDownEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerDownEvent(e,r)},stateMachinePostPointerMoveEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerMoveEvent(e,r)},stateMachinePostPointerEnterEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerEnterEvent(e,r)},stateMachinePostPointerExitEvent(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachinePostPointerExitEvent(e,r)},stateMachineSetNumericInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetNumericInput(e,r)},stateMachineSetBooleanInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetBooleanInput(e,r)},stateMachineSetConfig:n=>{let t=n.params.instanceId,e=n.params.config,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.stateMachineSetConfig(e)},stateMachineSetStringInput:n=>{let t=n.params.instanceId,e=n.params.name,r=n.params.value,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineSetStringInput(e,r)},stateMachineGetNumericInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetNumericInput(e)},stateMachineGetBooleanInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetBooleanInput(e)},stateMachineGetStringInput:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGetStringInput(e)},stateMachineGetInputs:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetInputs()},stateMachineFireEvent:n=>{let t=n.params.instanceId,e=n.params.name,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineFireEvent(e)},stateMachineGetStatus:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetStatus()},stateMachineGetCurrentState:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetCurrentState()},stateMachineGetActiveId:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.stateMachineGetActiveId()},stateMachineOverrideState:n=>{let t=n.params.instanceId,e=n.params.state,r=n.params.immediate,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);return o.stateMachineOverrideState(e,r)},stateMachineResetInput:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.stateMachineResetInput(n.params.name)},stateMachineSetSeed:n=>{let t=n.params.instanceId,e=n.params.seed,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineSetSeed(e)},stateMachineGet:n=>{let t=n.params.instanceId,e=n.params.stateMachineId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.stateMachineGet(e)},create:n=>{let t=n.params.instanceId,e=n.params.config,r=n.params.width,o=n.params.height;if(a.has(t))throw new Error(`Instance with id ${t} already exists.`);let i=new O(e);return i.canvas&&(i.canvas.height=o,i.canvas.width=r),a.set(t,i),["complete","frame","load","loadError","renderError","loop","pause","play","stop","destroy","freeze","unfreeze","render","ready","stateMachineStart","stateMachineStop","stateMachineTransition","stateMachineStateEntered","stateMachineStateExit","stateMachineCustomEvent","stateMachineError","stateMachineBooleanInputValueChange","stateMachineNumericInputValueChange","stateMachineStringInputValueChange","stateMachineInputFired","stateMachineInternalMessage"].forEach(d=>{i.addEventListener(d,Tt[d](t))}),{instanceId:t}},destroy:n=>{let t=n.params.instanceId,e=a.get(t);e&&(e.destroy(),a.delete(t))},freeze:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.freeze()},load:n=>{let t=n.params.instanceId,e=n.params.config,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.load(e)},loadAnimation:n=>{let t=n.params.instanceId,e=n.params.animationId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.loadAnimation(e)},setTheme:n=>{let t=n.params.instanceId,e=n.params.themeId,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.setTheme(e)},setThemeData:n=>{let t=n.params.instanceId,e=n.params.themeData,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);return r.setThemeData(e)},pause:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.pause()},play:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.play()},registerFont:async n=>{let{fontName:t,fontSource:e}=n.params;return O.registerFont(t,e)},resize:n=>{let t=n.params.instanceId,e=n.params.width,r=n.params.height,o=a.get(t);if(!o)throw new Error(`Instance with id ${t} does not exist.`);o.canvas&&(o.canvas.height=r,o.canvas.width=e),o.resize()},setBackgroundColor:n=>{let t=n.params.instanceId,e=n.params.backgroundColor,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setBackgroundColor(e)},setSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.setSlots(n.params.slots)},getSlotIds:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlotIds()},getSlotType:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlotType(n.params.slotId)},getSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlot(n.params.slotId)},getSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.getSlots()},setColorSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setColorSlot(n.params.slotId,n.params.value)},setScalarSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setScalarSlot(n.params.slotId,n.params.value)},setVectorSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setVectorSlot(n.params.slotId,n.params.value)},setGradientSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setGradientSlot(n.params.slotId,n.params.value,n.params.colorStopCount)},setBezierPathSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setBezierPathSlot(n.params.slotId,n.params.value)},setTextSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setTextSlot(n.params.slotId,n.params.value)},setImageSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.setImageSlot(n.params.slotId,n.params.src)},resetSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.resetSlot(n.params.slotId)},clearSlot:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.clearSlot(n.params.slotId)},resetSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.resetSlots()},clearSlots:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);return e.clearSlots()},setFrame:n=>{let t=n.params.instanceId,e=n.params.frame,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setFrame(e)},setMode:n=>{let t=n.params.instanceId,e=n.params.mode,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setMode(e)},setRenderConfig:n=>{let t=n.params.instanceId,e=n.params.renderConfig,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setRenderConfig(e)},setSegment:n=>{let t=n.params.instanceId,e=n.params.segment,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setSegment(e[0],e[1])},resetSegment:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.resetSegment()},setSpeed:n=>{let t=n.params.instanceId,e=n.params.speed,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setSpeed(e)},setVolume:n=>{let t=n.params.instanceId,e=n.params.volume,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setVolume(e)},setUseFrameInterpolation:n=>{let t=n.params.instanceId,e=n.params.useFrameInterpolation,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setUseFrameInterpolation(e)},setWasmUrl:n=>{O.setWasmUrl(n.params.url)},stop:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.stop()},unfreeze:n=>{let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);e.unfreeze()},setViewport(n){let t=n.params.instanceId,e=n.params.x,r=n.params.y,o=n.params.width,i=n.params.height,_=a.get(t);if(!_)throw new Error(`Instance with id ${t} does not exist.`);return _.setViewport(e,r,o,i)},animationSize(n){let t=n.params.instanceId,e=a.get(t);if(!e)throw new Error(`Instance with id ${t} does not exist.`);let{height:r,width:o}=e.animationSize();return{height:r,width:o}},setMarker(n){let t=n.params.instanceId,e=n.params.marker,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setMarker(e)},setLoop(n){let t=n.params.instanceId,e=n.params.loop,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLoop(e)},setLoopCount(n){let t=n.params.instanceId,e=n.params.loopCount,r=a.get(t);if(!r)throw new Error(`Instance with id ${t} does not exist.`);r.setLoopCount(e)}};function At(n){let t=n.method;if(Object.hasOwn(st,t)&&typeof st[t]=="function")return st[t](n);throw new Error(`Method ${String(t)} is not implemented in commands.`)}self.onmessage=async n=>{try{let t=await At(n.data),e={id:n.data.id,method:n.data.method,result:t};self.postMessage(e)}catch(t){let e={id:n.data.id,method:n.data.method,error:t.message};self.postMessage(e)}};var Ft="",ae=Ft;})();\n',
                                ],
                                { type: 'application/javascript' },
                            ),
                            n = URL.createObjectURL(e),
                            i = new Worker(n);
                        return (URL.revokeObjectURL(n), i);
                    }
                },
                Q = class {
                    constructor() {
                        (s(this, '_workers', new Map()),
                            s(this, '_animationWorkerMap', new Map()),
                            s(this, '_eventHandlers', new Map()),
                            s(this, '_rpcHandlers', new Map()),
                            s(this, '_routeMessage', (t) => {
                                let e = t.data;
                                if (e.id) {
                                    let n = this._rpcHandlers.get(e.id);
                                    n && n(t);
                                    return;
                                }
                                let n = e.result?.instanceId;
                                if (n) {
                                    let e = this._eventHandlers.get(n);
                                    e && e(t);
                                }
                            }));
                    }
                    getWorker(t) {
                        let e = this._workers.get(t);
                        return (e || ((e = new Y()).addEventListener('message', this._routeMessage), this._workers.set(t, e)), e);
                    }
                    assignAnimationToWorker(t, e) {
                        this._animationWorkerMap.set(t, e);
                    }
                    unassignAnimationFromWorker(t) {
                        this._animationWorkerMap.delete(t);
                    }
                    sendMessage(t, e, n) {
                        this.getWorker(t).postMessage(e, n || []);
                    }
                    broadcastMessage(t, e) {
                        this._workers.forEach((n) => {
                            n.postMessage(t, e || []);
                        });
                    }
                    terminateWorker(t) {
                        let e = this._workers.get(t);
                        e && (e.removeEventListener('message', this._routeMessage), e.terminate(), this._workers.delete(t));
                    }
                    registerEventHandler(t, e) {
                        this._eventHandlers.set(t, e);
                    }
                    unregisterEventHandler(t) {
                        this._eventHandlers.delete(t);
                    }
                    registerRpcReplyHandler(t, e) {
                        this._rpcHandlers.set(t, e);
                    }
                    unregisterRpcReplyHandler(t) {
                        this._rpcHandlers.delete(t);
                    }
                };
            function Z(t, e) {
                if ('u' > typeof HTMLCanvasElement && t instanceof HTMLCanvasElement) {
                    let { height: n, width: i } = t.getBoundingClientRect();
                    if (0 !== n && 0 !== i) return { width: i * e, height: n * e };
                }
                return { width: t.width, height: t.height };
            }
            function tt() {
                return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
            }
            let te = null;
            function tn() {
                return (te ?? (te = new Q()), te);
            }
            function ti(t, e) {
                return { id: `dotlottie-request-${tt()}`, method: t, params: e };
            }
            let tr = '',
                ts = new Map(),
                ta = !1;
            function to(t) {
                if (typeof document > 'u') return t;
                try {
                    return new URL(t, document.baseURI).href;
                } catch {
                    return t;
                }
            }
            function t_(t) {
                let { assetResolver: e, ...n } = t;
                return (
                    void 0 === e ||
                        ta ||
                        ((ta = !0),
                        console.warn(
                            '[dotlottie-web] `assetResolver` is not supported by DotLottieWorker and has been ignored: a resolver must run synchronously, which is not possible across the worker boundary. Use `DotLottie` instead if the animation references assets it does not embed.',
                        )),
                    'string' == typeof n.src ? { ...n, src: to(n.src) } : n
                );
            }
            var td = class {
                constructor(t) {
                    if (
                        (s(this, '_eventManager', new D()),
                        s(this, '_id', void 0),
                        s(this, '_workerId', void 0),
                        s(this, '_worker', void 0),
                        s(this, '_canvas', void 0),
                        s(this, '_dotLottieInstanceState', {
                            loopCount: 0,
                            markers: [],
                            autoplay: !1,
                            backgroundColor: '',
                            currentFrame: 0,
                            duration: 0,
                            loop: !1,
                            mode: 'forward',
                            segment: [0, 0],
                            speed: 1,
                            volume: 1,
                            totalFrames: 0,
                            isLoaded: !1,
                            isPlaying: !1,
                            isPaused: !1,
                            isStopped: !0,
                            isFrozen: !1,
                            useFrameInterpolation: !1,
                            renderConfig: { devicePixelRatio: N() },
                            activeAnimationId: '',
                            activeThemeId: '',
                            layout: void 0,
                            marker: '',
                            isReady: !1,
                            manifest: null,
                        }),
                        s(this, '_created', !1),
                        s(this, '_retired', !1),
                        s(this, '_boundOnClick', null),
                        s(this, '_boundOnPointerUp', null),
                        s(this, '_boundOnPointerDown', null),
                        s(this, '_boundOnPointerMove', null),
                        s(this, '_boundOnPointerEnter', null),
                        s(this, '_boundOnPointerLeave', null),
                        s(this, '_pendingConfig', null),
                        t.canvas)
                    ) {
                        let e = 'u' > typeof HTMLCanvasElement && t.canvas instanceof HTMLCanvasElement,
                            n = 'u' > typeof OffscreenCanvas && t.canvas instanceof OffscreenCanvas;
                        if (!e && !n) throw Error('Worker-based DotLottie requires HTMLCanvasElement or OffscreenCanvas');
                    }
                    ((this._canvas = t.canvas ?? null),
                        (this._id = `dotlottie-${tt()}`),
                        (this._workerId = t.workerId || 'defaultWorker'),
                        (this._worker = tn().getWorker(this._workerId)),
                        tn().assignAnimationToWorker(this._id, this._workerId),
                        tr && this._sendMessage('setWasmUrl', { url: tr }));
                    let e = {
                        ...t,
                        renderConfig: {
                            ...t.renderConfig,
                            devicePixelRatio: t.renderConfig?.devicePixelRatio || N(),
                            freezeOnOffscreen: t.renderConfig?.freezeOnOffscreen ?? !0,
                        },
                    };
                    ((this._pendingConfig = e),
                        this._canvas && (this._create(e), (this._pendingConfig = null)),
                        tn().registerEventHandler(this._id, this._handleWorkerEvent.bind(this)));
                }
                async _handleWorkerEvent(t) {
                    let e = t.data;
                    if (
                        !e.id &&
                        ('onLoad' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(),
                            this._eventManager.dispatch(e.result.event),
                            d &&
                                this._canvas instanceof HTMLCanvasElement &&
                                (this._dotLottieInstanceState.renderConfig.freezeOnOffscreen && (z.observe(this._canvas, this), W(this._canvas) || (await this.freeze())),
                                this._dotLottieInstanceState.renderConfig.autoResize && $.observe(this._canvas, this))),
                        'onComplete' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onDestroy' === e.method && e.result.instanceId === this._id && this._eventManager.dispatch(e.result.event),
                        'onUnfreeze' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), (this._dotLottieInstanceState.isFrozen = !1), this._eventManager.dispatch(e.result.event)),
                        'onFrame' === e.method &&
                            e.result.instanceId === this._id &&
                            ((this._dotLottieInstanceState.currentFrame = e.result.event.currentFrame), this._eventManager.dispatch(e.result.event)),
                        'onRender' === e.method && e.result.instanceId === this._id && this._eventManager.dispatch(e.result.event),
                        'onFreeze' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onPause' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onPlay' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStop' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onLoadError' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onRenderError' === e.method && e.result.instanceId === this._id && this._eventManager.dispatch(e.result.event),
                        'onReady' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onLoop' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineStart' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._setupStateMachineListeners(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineStop' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._cleanupStateMachineListeners(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineTransition' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineStateEntered' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineStateExit' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineCustomEvent' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineError' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineBooleanInputValueChange' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineNumericInputValueChange' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineStringInputValueChange' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineInputFired' === e.method &&
                            e.result.instanceId === this._id &&
                            (await this._updateDotLottieInstanceState(), this._eventManager.dispatch(e.result.event)),
                        'onStateMachineInternalMessage' === e.method && e.result.instanceId === this._id)
                    ) {
                        await this._updateDotLottieInstanceState();
                        let t = e.result.event;
                        t.message.startsWith('OpenUrl: ') && V(t.message);
                    }
                }
                async _create(t) {
                    let e;
                    if (!this._canvas) return;
                    if (this._canvas instanceof HTMLCanvasElement) {
                        let n = ts.get(this._canvas);
                        if (n && n.workerId === this._workerId) return void (await this._adopt(n, t));
                        ((e = this._canvas.transferControlToOffscreen()),
                            ts.set(this._canvas, { destroyTimer: null, facade: this, instanceId: this._id, workerId: this._workerId }));
                    } else e = this._canvas;
                    let { instanceId: n } = await this._sendMessage(
                        'create',
                        { instanceId: this._id, config: { ...t_(t), canvas: e }, ...Z(this._canvas, t.renderConfig?.devicePixelRatio || N()) },
                        [e],
                    );
                    if (n !== this._id) throw Error('Instance ID mismatch');
                    this._retired || ((this._created = !0), await this._updateDotLottieInstanceState());
                }
                async _adopt(t, e) {
                    (null === t.destroyTimer ? t.facade._retire() : (clearTimeout(t.destroyTimer), (t.destroyTimer = null)),
                        tn().unassignAnimationFromWorker(this._id),
                        (this._id = t.instanceId),
                        tn().assignAnimationToWorker(this._id, this._workerId),
                        (t.facade = this),
                        (this._created = !0));
                    let { canvas: n, ...i } = t_(e);
                    (await this._sendMessage('load', { config: i, instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                _retire() {
                    ((this._retired = !0),
                        this._created &&
                            ((this._created = !1),
                            this._cleanupStateMachineListeners(),
                            this._eventManager.dispatch({ type: 'destroy' }),
                            this._eventManager.removeAllEventListeners(),
                            d && this._canvas instanceof HTMLCanvasElement && (z.unobserve(this._canvas), $.unobserve(this._canvas))));
                }
                get loopCount() {
                    return this._dotLottieInstanceState.loopCount;
                }
                get isLoaded() {
                    return this._dotLottieInstanceState.isLoaded;
                }
                get isPlaying() {
                    return this._dotLottieInstanceState.isPlaying;
                }
                get isPaused() {
                    return this._dotLottieInstanceState.isPaused;
                }
                get isStopped() {
                    return this._dotLottieInstanceState.isStopped;
                }
                get currentFrame() {
                    return this._dotLottieInstanceState.currentFrame;
                }
                get isFrozen() {
                    return this._dotLottieInstanceState.isFrozen;
                }
                get totalFrames() {
                    return this._dotLottieInstanceState.totalFrames;
                }
                get segment() {
                    return this._dotLottieInstanceState.segment;
                }
                get speed() {
                    return this._dotLottieInstanceState.speed;
                }
                get volume() {
                    return this._dotLottieInstanceState.volume;
                }
                get duration() {
                    return this._dotLottieInstanceState.duration;
                }
                get isReady() {
                    return this._dotLottieInstanceState.isReady;
                }
                get mode() {
                    return this._dotLottieInstanceState.mode;
                }
                get canvas() {
                    return this._canvas;
                }
                async setCanvas(t) {
                    let e = 'u' > typeof HTMLCanvasElement && t instanceof HTMLCanvasElement,
                        n = 'u' > typeof OffscreenCanvas && t instanceof OffscreenCanvas;
                    if (!e && !n) throw Error('Worker-based DotLottie requires HTMLCanvasElement or OffscreenCanvas');
                    if (this._canvas !== t) {
                        if (this._created && null !== this._canvas) throw Error('Cannot change canvas after worker instance is already created with a different canvas.');
                        ((this._canvas = t), !this._created && this._pendingConfig && (await this._create(this._pendingConfig), (this._pendingConfig = null)));
                    }
                }
                get autoplay() {
                    return this._dotLottieInstanceState.autoplay;
                }
                get backgroundColor() {
                    return this._dotLottieInstanceState.backgroundColor;
                }
                get loop() {
                    return this._dotLottieInstanceState.loop;
                }
                get useFrameInterpolation() {
                    return this._dotLottieInstanceState.useFrameInterpolation;
                }
                get renderConfig() {
                    return this._dotLottieInstanceState.renderConfig;
                }
                get manifest() {
                    return this._dotLottieInstanceState.manifest;
                }
                get activeAnimationId() {
                    return this._dotLottieInstanceState.activeAnimationId;
                }
                get marker() {
                    return this._dotLottieInstanceState.marker;
                }
                get activeThemeId() {
                    return this._dotLottieInstanceState.activeThemeId;
                }
                get layout() {
                    return this._dotLottieInstanceState.layout;
                }
                async play() {
                    this._created &&
                        (await this._sendMessage('play', { instanceId: this._id }),
                        await this._updateDotLottieInstanceState(),
                        d &&
                            this._canvas instanceof HTMLCanvasElement &&
                            this._dotLottieInstanceState.renderConfig.freezeOnOffscreen &&
                            !W(this._canvas) &&
                            (await this.freeze()));
                }
                async pause() {
                    this._created && (await this._sendMessage('pause', { instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async stop() {
                    this._created && (await this._sendMessage('stop', { instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setSpeed(t) {
                    this._created && (await this._sendMessage('setSpeed', { instanceId: this._id, speed: t }), await this._updateDotLottieInstanceState());
                }
                async setVolume(t) {
                    this._created && (await this._sendMessage('setVolume', { instanceId: this._id, volume: t }), await this._updateDotLottieInstanceState());
                }
                async setMode(t) {
                    this._created && (await this._sendMessage('setMode', { instanceId: this._id, mode: t }), await this._updateDotLottieInstanceState());
                }
                async setFrame(t) {
                    this._created && (await this._sendMessage('setFrame', { frame: t, instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setSegment(t, e) {
                    this._created && (await this._sendMessage('setSegment', { instanceId: this._id, segment: [t, e] }), await this._updateDotLottieInstanceState());
                }
                async resetSegment() {
                    this._created && (await this._sendMessage('resetSegment', { instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setRenderConfig(t) {
                    if (!this._created) return;
                    let { devicePixelRatio: e, freezeOnOffscreen: n, quality: i, ...r } = t;
                    (await this._sendMessage('setRenderConfig', {
                        instanceId: this._id,
                        renderConfig: {
                            ...this._dotLottieInstanceState.renderConfig,
                            ...r,
                            devicePixelRatio: e || N(),
                            freezeOnOffscreen: n ?? !0,
                            ...(void 0 !== i && { quality: i }),
                        },
                    }),
                        await this._updateDotLottieInstanceState(),
                        d &&
                            this._canvas instanceof HTMLCanvasElement &&
                            (this._dotLottieInstanceState.renderConfig.autoResize ? $.observe(this._canvas, this) : $.unobserve(this._canvas),
                            this._dotLottieInstanceState.renderConfig.freezeOnOffscreen
                                ? (z.observe(this._canvas, this), W(this._canvas) || (await this.freeze()))
                                : (z.unobserve(this._canvas), this._dotLottieInstanceState.isFrozen && (await this.unfreeze()))));
                }
                async setUseFrameInterpolation(t) {
                    this._created &&
                        (await this._sendMessage('setUseFrameInterpolation', { instanceId: this._id, useFrameInterpolation: t }),
                        await this._updateDotLottieInstanceState());
                }
                async setTheme(t) {
                    if (!this._created) return !1;
                    let e = await this._sendMessage('setTheme', { instanceId: this._id, themeId: t });
                    return (await this._updateDotLottieInstanceState(), e);
                }
                async load(t) {
                    if (!this._created) {
                        this._pendingConfig && (this._pendingConfig = { ...this._pendingConfig, ...t });
                        return;
                    }
                    (await this._sendMessage('load', { config: t_(t), instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setLoop(t) {
                    this._created && (await this._sendMessage('setLoop', { instanceId: this._id, loop: t }), await this._updateDotLottieInstanceState());
                }
                async setLoopCount(t) {
                    this._created && (await this._sendMessage('setLoopCount', { instanceId: this._id, loopCount: t }), await this._updateDotLottieInstanceState());
                }
                async resize() {
                    if (!this._created || !this._canvas) return;
                    let { height: t, width: e } = Z(this._canvas, this._dotLottieInstanceState.renderConfig.devicePixelRatio || N());
                    (await this._sendMessage('resize', { height: t, instanceId: this._id, width: e }), await this._updateDotLottieInstanceState());
                }
                async destroy() {
                    if (!this._created) return;
                    let t = this._canvas,
                        e = t instanceof HTMLCanvasElement ? ts.get(t) : void 0;
                    (this._retire(),
                        e && e.facade === this
                            ? (e.destroyTimer = setTimeout(() => {
                                  (ts.delete(t), this._finalizeDestroy());
                              }, 0))
                            : await this._finalizeDestroy());
                }
                async _finalizeDestroy() {
                    (tn().unregisterEventHandler(this._id), tn().unassignAnimationFromWorker(this._id), await this._sendMessage('destroy', { instanceId: this._id }));
                }
                async freeze() {
                    this._created && (await this._sendMessage('freeze', { instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async unfreeze() {
                    this._created && (await this._sendMessage('unfreeze', { instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setBackgroundColor(t) {
                    this._created &&
                        (await this._sendMessage('setBackgroundColor', { instanceId: this._id, backgroundColor: t }), await this._updateDotLottieInstanceState());
                }
                async loadAnimation(t) {
                    this._created && (await this._sendMessage('loadAnimation', { animationId: t, instanceId: this._id }), await this._updateDotLottieInstanceState());
                }
                async setLayout(t) {
                    this._created && (await this._sendMessage('setLayout', { instanceId: this._id, layout: t }), await this._updateDotLottieInstanceState());
                }
                async setSlots(t) {
                    this._created && (await this._sendMessage('setSlots', { instanceId: this._id, slots: t }));
                }
                async getSlotIds() {
                    return this._created ? this._sendMessage('getSlotIds', { instanceId: this._id }) : [];
                }
                async getSlotType(t) {
                    if (this._created) return this._sendMessage('getSlotType', { instanceId: this._id, slotId: t });
                }
                async getSlot(t) {
                    if (this._created) return this._sendMessage('getSlot', { instanceId: this._id, slotId: t });
                }
                async getSlots() {
                    return this._created ? this._sendMessage('getSlots', { instanceId: this._id }) : {};
                }
                async setColorSlot(t, e) {
                    return !!this._created && this._sendMessage('setColorSlot', { instanceId: this._id, slotId: t, value: e });
                }
                async setScalarSlot(t, e) {
                    return !!this._created && this._sendMessage('setScalarSlot', { instanceId: this._id, slotId: t, value: e });
                }
                async setVectorSlot(t, e) {
                    return !!this._created && this._sendMessage('setVectorSlot', { instanceId: this._id, slotId: t, value: e });
                }
                async setGradientSlot(t, e, n) {
                    return !!this._created && this._sendMessage('setGradientSlot', { instanceId: this._id, slotId: t, value: e, colorStopCount: n });
                }
                async setBezierPathSlot(t, e) {
                    return !!this._created && this._sendMessage('setBezierPathSlot', { instanceId: this._id, slotId: t, value: e });
                }
                async setTextSlot(t, e) {
                    return !!this._created && this._sendMessage('setTextSlot', { instanceId: this._id, slotId: t, value: e });
                }
                async setImageSlot(t, e) {
                    if (!this._created) return !1;
                    let n = await q(e);
                    return this._sendMessage('setImageSlot', { instanceId: this._id, slotId: t, src: n });
                }
                async resetSlot(t) {
                    return !!this._created && this._sendMessage('resetSlot', { instanceId: this._id, slotId: t });
                }
                async clearSlot(t) {
                    return !!this._created && this._sendMessage('clearSlot', { instanceId: this._id, slotId: t });
                }
                async resetSlots() {
                    return !!this._created && this._sendMessage('resetSlots', { instanceId: this._id });
                }
                async clearSlots() {
                    return !!this._created && this._sendMessage('clearSlots', { instanceId: this._id });
                }
                async _updateDotLottieInstanceState() {
                    if (!this._created) return;
                    let t = await this._sendMessage('getDotLottieInstanceState', { instanceId: this._id });
                    this._dotLottieInstanceState = t.state;
                }
                markers() {
                    return this._dotLottieInstanceState.markers;
                }
                async setMarker(t) {
                    this._created && (await this._sendMessage('setMarker', { instanceId: this._id, marker: t }), await this._updateDotLottieInstanceState());
                }
                async setThemeData(t) {
                    if (!this._created) return !1;
                    let e = await this._sendMessage('setThemeData', { instanceId: this._id, themeData: t });
                    return (await this._updateDotLottieInstanceState(), e);
                }
                async setViewport(t, e, n, i) {
                    return !!this._created && this._sendMessage('setViewport', { x: t, y: e, width: n, height: i, instanceId: this._id });
                }
                async animationSize() {
                    return this._created ? this._sendMessage('animationSize', { instanceId: this._id }) : { height: 0, width: 0 };
                }
                async setTransform(t) {
                    return !!this._created && this._sendMessage('setTransform', { instanceId: this._id, transform: t });
                }
                async getTransform() {
                    if (this._created) return this._sendMessage('getTransform', { instanceId: this._id });
                }
                async _sendMessage(t, e, n) {
                    let i = ti(t, e);
                    return new Promise((e, r) => {
                        (tn().registerRpcReplyHandler(i.id, (n) => {
                            tn().unregisterRpcReplyHandler(i.id);
                            let s = n.data;
                            s.error ? r(Error(`Failed to execute method ${t}: ${s.error}`)) : e(s.result);
                        }),
                            this._worker.postMessage(i, n || []));
                    });
                }
                addEventListener(t, e) {
                    this._eventManager.addEventListener(t, e);
                }
                removeEventListener(t, e) {
                    this._eventManager.removeEventListener(t, e);
                }
                static setWasmUrl(t) {
                    if ('string' != typeof t || '' === t.trim()) throw TypeError('setWasmUrl() expects a non-empty URL string');
                    ((tr = to(t)), tn().broadcastMessage(ti('setWasmUrl', { url: tr })));
                }
                static setWorkerUrl(t) {
                    if ('string' != typeof t || '' === t.trim()) throw TypeError('setWorkerUrl() expects a non-empty URL string');
                    globalThis.__dotLottieWorkerUrl = t;
                }
                static async registerFont(t, e) {
                    try {
                        return (tn().broadcastMessage(ti('registerFont', { fontName: t, fontSource: e })), !0);
                    } catch (e) {
                        return (console.error(`Error broadcasting registerFont for "${t}":`, e), !1);
                    }
                }
                async stateMachineLoad(t) {
                    if (!this._created) return !1;
                    let e = await this._sendMessage('stateMachineLoad', { instanceId: this._id, stateMachineId: t });
                    return (await this._updateDotLottieInstanceState(), e);
                }
                async stateMachineLoadData(t) {
                    if (!this._created) return !1;
                    let e = await this._sendMessage('stateMachineLoadData', { instanceId: this._id, stateMachineData: t });
                    return (await this._updateDotLottieInstanceState(), e);
                }
                async stateMachineStart() {
                    if (!this._created) return !1;
                    let t = await this._sendMessage('stateMachineStart', { instanceId: this._id });
                    return (t && (this._setupStateMachineListeners(), await this._updateDotLottieInstanceState()), t);
                }
                async stateMachineStop() {
                    return !!this._created && (this._cleanupStateMachineListeners(), this._sendMessage('stateMachineStop', { instanceId: this._id }));
                }
                async stateMachineSetNumericInput(t, e) {
                    return !!this._created && this._sendMessage('stateMachineSetNumericInput', { instanceId: this._id, name: t, value: e });
                }
                async stateMachineSetBooleanInput(t, e) {
                    return !!this._created && this._sendMessage('stateMachineSetBooleanInput', { instanceId: this._id, name: t, value: e });
                }
                async stateMachineSetConfig(t) {
                    this._created && this._sendMessage('stateMachineSetConfig', { instanceId: this._id, config: t });
                }
                async stateMachineSetStringInput(t, e) {
                    return !!this._created && this._sendMessage('stateMachineSetStringInput', { instanceId: this._id, name: t, value: e });
                }
                async stateMachineGetNumericInput(t) {
                    if (this._created) return this._sendMessage('stateMachineGetNumericInput', { instanceId: this._id, name: t });
                }
                async stateMachineGetBooleanInput(t) {
                    if (this._created) return this._sendMessage('stateMachineGetBooleanInput', { instanceId: this._id, name: t });
                }
                async stateMachineGetStringInput(t) {
                    if (this._created) return this._sendMessage('stateMachineGetStringInput', { instanceId: this._id, name: t });
                }
                async stateMachineGetInputs() {
                    if (this._created) return this._sendMessage('stateMachineGetInputs', { instanceId: this._id });
                }
                async stateMachineFireEvent(t) {
                    this._created && this._sendMessage('stateMachineFireEvent', { instanceId: this._id, name: t });
                }
                async stateMachineGetStatus() {
                    return this._created ? this._sendMessage('stateMachineGetStatus', { instanceId: this._id }) : '';
                }
                async stateMachineGetCurrentState() {
                    return this._created ? this._sendMessage('stateMachineGetCurrentState', { instanceId: this._id }) : '';
                }
                async stateMachineGetActiveId() {
                    return this._created ? this._sendMessage('stateMachineGetActiveId', { instanceId: this._id }) : '';
                }
                async stateMachineOverrideState(t, e = !1) {
                    return !!this._created && this._sendMessage('stateMachineOverrideState', { instanceId: this._id, state: t, immediate: e });
                }
                async stateMachineResetInput(t) {
                    this._created && (await this._sendMessage('stateMachineResetInput', { instanceId: this._id, name: t }));
                }
                async stateMachineSetSeed(t) {
                    return !!this._created && this._sendMessage('stateMachineSetSeed', { instanceId: this._id, seed: t });
                }
                async stateMachineGet(t) {
                    return this._created ? this._sendMessage('stateMachineGet', { instanceId: this._id, stateMachineId: t }) : '';
                }
                async stateMachineGetListeners() {
                    return this._created ? this._sendMessage('stateMachineGetListeners', { instanceId: this._id }) : [];
                }
                async stateMachinePostClickEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostClickEvent', { instanceId: this._id, x: t, y: e });
                }
                async stateMachinePostPointerUpEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostPointerUpEvent', { instanceId: this._id, x: t, y: e });
                }
                async stateMachinePostPointerDownEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostPointerDownEvent', { instanceId: this._id, x: t, y: e });
                }
                async stateMachinePostPointerMoveEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostPointerMoveEvent', { instanceId: this._id, x: t, y: e });
                }
                async stateMachinePostPointerEnterEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostPointerEnterEvent', { instanceId: this._id, x: t, y: e });
                }
                async stateMachinePostPointerExitEvent(t, e) {
                    if (this._created) return this._sendMessage('stateMachinePostPointerExitEvent', { instanceId: this._id, x: t, y: e });
                }
                _onClick(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostClickEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                _onPointerUp(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostPointerUpEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                _onPointerDown(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostPointerDownEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                _onPointerMove(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostPointerMoveEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                _onPointerEnter(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostPointerEnterEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                _onPointerLeave(t) {
                    let e = H(t);
                    e && this._sendMessage('stateMachinePostPointerExitEvent', { instanceId: this._id, x: e.x, y: e.y });
                }
                async _setupStateMachineListeners() {
                    if (d && this._canvas instanceof HTMLCanvasElement && this.isLoaded) {
                        let t = await this._sendMessage('stateMachineGetListeners', { instanceId: this._id });
                        0 !== t.length &&
                            (this._cleanupStateMachineListeners(),
                            t.includes('Click') && ((this._boundOnClick = this._onClick.bind(this)), this._canvas.addEventListener('click', this._boundOnClick)),
                            t.includes('PointerUp') &&
                                ((this._boundOnPointerUp = this._onPointerUp.bind(this)), this._canvas.addEventListener('pointerup', this._boundOnPointerUp)),
                            t.includes('PointerDown') &&
                                ((this._boundOnPointerDown = this._onPointerDown.bind(this)), this._canvas.addEventListener('pointerdown', this._boundOnPointerDown)),
                            t.includes('PointerMove') &&
                                ((this._boundOnPointerMove = this._onPointerMove.bind(this)), this._canvas.addEventListener('pointermove', this._boundOnPointerMove)),
                            t.includes('PointerEnter') &&
                                ((this._boundOnPointerEnter = this._onPointerEnter.bind(this)), this._canvas.addEventListener('pointerenter', this._boundOnPointerEnter)),
                            t.includes('PointerExit') &&
                                ((this._boundOnPointerLeave = this._onPointerLeave.bind(this)),
                                this._canvas.addEventListener('pointerleave', this._boundOnPointerLeave)));
                    }
                }
                _cleanupStateMachineListeners() {
                    d &&
                        this._canvas instanceof HTMLCanvasElement &&
                        (this._boundOnClick && (this._canvas.removeEventListener('click', this._boundOnClick), (this._boundOnClick = null)),
                        this._boundOnPointerUp && (this._canvas.removeEventListener('pointerup', this._boundOnPointerUp), (this._boundOnPointerUp = null)),
                        this._boundOnPointerDown && (this._canvas.removeEventListener('pointerdown', this._boundOnPointerDown), (this._boundOnPointerDown = null)),
                        this._boundOnPointerMove && (this._canvas.removeEventListener('pointermove', this._boundOnPointerMove), (this._boundOnPointerMove = null)),
                        this._boundOnPointerEnter && (this._canvas.removeEventListener('pointerenter', this._boundOnPointerEnter), (this._boundOnPointerEnter = null)),
                        this._boundOnPointerLeave && (this._canvas.removeEventListener('pointerleave', this._boundOnPointerLeave), (this._boundOnPointerLeave = null)));
                }
            };
        },
    },
]);
